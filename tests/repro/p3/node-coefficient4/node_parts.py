# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p3/node-coefficient4/node_parts.py > tests/repro/p3/node-coefficient4/node_parts.txt(横の node_parts.json も書き直す)
# 引きずりの係数を 4 とした時の、人工衛星の昇交点と近地点の回り。源の自転から出る分だけを、一般相対性理論の同じ分で割る。
# 地球を一様な球と置き、部分ごとの和をそのまま取る(遠くで展開しない)。軌道の平均は、摂動の式(ガウスの式)を離心近点角で足す。
#   位置だけ     = 流れが、位置だけを運ぶ
#   向きの回し   = 流れの渦度の半分が、速さの向きも回す、その分だけ
#   速さの因子   = 速さの 2 乗の因子を、源の部分ごとの相対の速さで数えた時に、余分に入る分(交差の項)
import json, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
GM = 3.986004418e14; c = 299792458.; RE = 6.371e6; SPIN = 7.292115e-5; COEF = 4
SAT = (('LAGEOS', 109.84, .0045, 12271e3), ('LAGEOS 2', 52.64, .0135, 12163e3), ('LARES', 69.5, .0008, 7828e3))  # 傾き・離心率・長半径 = 文献の値・原典は未照合
def ball(nr, nt, nf):
    a, wa = np.polynomial.legendre.leggauss(nr); t, wt = np.polynomial.legendre.leggauss(nt); a = (a + 1) / 2 * RE
    A, T, F = np.meshgrid(a, t, 2 * np.pi * (np.arange(nf) + .5) / nf, indexing='ij'); s = np.sqrt(1 - T * T)
    X = np.stack([A * s * np.cos(F), A * s * np.sin(F), A * T], -1).reshape(-1, 3); m = np.ravel(wa[:, None, None] * A ** 2 * wt[None, :, None] * np.ones_like(A)); return X, m / m.sum()
def rates(grid):
    X, m = ball(*grid); U = SPIN * np.stack([-X[:, 1], X[:, 0], 0 * X[:, 0]], -1); GJ = GM * (m * (X[:, 0] * U[:, 1] - X[:, 1] * U[:, 0])).sum()
    def gradA(x):
        d = x - X; r = np.sqrt((d * d).sum(1)); return np.einsum('ki,kj->ij', U, -(GM * m / r ** 3)[:, None] * d)
    def turn(x, v):
        g = gradA(x); return COEF / 2 * np.cross([g[2, 1] - g[1, 2], g[0, 2] - g[2, 0], g[1, 0] - g[0, 1]], v) / c ** 2
    def factor(x, v):
        d = X - x; return -2 * (d * (GM * m / ((d * d).sum(1)) ** 1.5 * (U @ v))[:, None]).sum(0) / c ** 2
    terms = {'位置だけ': lambda x, v: COEF * gradA(x) @ v / c ** 2, '向きの回し': turn, '速さの因子': factor}; rows = []
    for name, inc, e, a in SAT:
        i = np.radians(inc); om = .7; ci, si = np.cos(i), np.sin(i); p = a * (1 - e * e); h = np.sqrt(GM * p); gr = 2 * GJ / (c * c * a ** 3 * (1 - e * e) ** 1.5)
        for key, fn in terms.items():
            node = peri = 0; N = 48
            for E in 2 * np.pi * (np.arange(N) + .5) / N:
                f = 2 * np.arctan2(np.sqrt(1 + e) * np.sin(E / 2), np.sqrt(1 - e) * np.cos(E / 2)); r = a * (1 - e * np.cos(E)); w = (1 - e * np.cos(E)) / N; q = om + f
                er = np.array([np.cos(q), np.sin(q) * ci, np.sin(q) * si]); et = np.array([-np.sin(q), np.cos(q) * ci, np.cos(q) * si]); en = np.array([0, -si, ci])
                v = np.sqrt(GM / p) * (e * np.sin(f) * er + (1 + e * np.cos(f)) * et); acc = fn(r * er, v)
                n = r * np.sin(q) * (acc @ en) / (h * si); node += w * n; peri += w * ((-p * np.cos(f) * (acc @ er) + (p + r) * np.sin(f) * (acc @ et)) / (h * e) - ci * n)
            rows.append(dict(satellite=name, term=key, node=node / gr, perigee=peri / (-3 * ci * gr)))
    return rows
out = []
for grid in ((6, 16, 32), (10, 32, 64)):
    rows = rates(grid); out.append(dict(grid=grid, rows=rows)); print('球の分け方(半径・緯度・経度)', grid)
    for name, *_ in SAT:
        z = {r['term']: r for r in rows if r['satellite'] == name}; a, b, f = z['位置だけ'], z['向きの回し'], z['速さの因子']
        print(name, '| 位置だけ 昇交点 %.5f 近地点 %.5f | 向きも回す %.5f %.5f | さらに速さの因子を部分ごとに %.5f %.5f' % (a['node'], a['perigee'], a['node'] + b['node'], a['perigee'] + b['perigee'], a['node'] + b['node'] + f['node'], a['perigee'] + b['perigee'] + f['perigee']))
MU, SD = .994, float(np.hypot(.002, .05))   # 文献の値・原典は未照合
print('測りの比 0.994 ± 0.002 ± 0.05(文献の値・原典は未照合)からの離れ:', ' '.join('%.2f 倍 → 幅の %.1f 倍' % (q, abs(q - MU) / SD) for q in (.5, .75, 1., 1.25)))
json.dump(out, open(os.path.join(HERE, 'node_parts.json'), 'w'), ensure_ascii=False, indent=1)
