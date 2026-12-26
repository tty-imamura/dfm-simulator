# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p3/node-coefficient4/second/direct.py > tests/repro/p3/node-coefficient4/second/direct.txt(横の direct.json も書き直す)
# 別の書き方。摂動の式を使わず、軌道を時間で 10 周積んで、昇交点の回りを読む。周回するジャイロの軸の回りも並べる。
# 流れ u = k Z×x/r^p。源の部分が進むだけの形は p = 3、部分の回転も運ぶ形は p = 1(比べる列)。流れの大きさは係数に比例するので、係数 1 あたりを出して 10 と 4 を掛ける。
# 一般相対性理論の、源の自転から出る分 = 1。慣性の係数 0.3307・半径 6371 km は、置いた値。
import json, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); K = .3307; SD = float(np.hypot(.002, .05))
E = np.array([[0, -1, 0], [1, 0, 0], [0, 0, 0.]]); MODES = ['位置だけ', '向きも回す(渦度の半分)', '向きも回す(流れの角速度)']; SAT = (('LAGEOS', 109.84, .0045, 12271.), ('LAGEOS 2', 52.64, .0135, 12163.), ('LARES', 69.5, .0008, 7828.))
def nodes(p, eps=1e-5, orbits=10, steps=2000, om=.7):
    """(衛星, 数え方, 向き ±) を 1 度に積む。"""
    key = [(i, e, m, s) for _, i, e, _ in SAT for m in range(3) for s in (1, -1)]; y = []
    for i, e, m, s in key:
        i = np.radians(i); P = np.array([np.cos(om), np.sin(om) * np.cos(i), np.sin(om) * np.sin(i)]); Q = np.array([-np.sin(om), np.cos(om) * np.cos(i), np.cos(om) * np.sin(i)]); y.append(np.r_[(1 - e) * P, np.sqrt((1 + e) / (1 - e)) * Q])
    y = np.array(y); g = np.array([eps * s for *_, s in key])[:, None]; half = np.array([m == 1 for _, _, m, _ in key])[:, None]; whole = np.array([m == 2 for _, _, m, _ in key])[:, None]
    def rhs(y):
        x, v = y[:, :3], y[:, 3:]; r2 = (x * x).sum(1)[:, None]; r = np.sqrt(r2); u = x @ E.T / r ** p
        # 勾配 G = E/r^p − p (E x)(x)/r^(p+2)。渦度の半分が速さに掛ける分 = (G − Gᵀ)v/2
        Gv = v @ E.T / r ** p - p * u * (x * v).sum(1)[:, None] / r2; Gt = v @ E / r ** p - p * x * (u * v).sum(1)[:, None] / r2
        return np.hstack([v + g * u, -x / r ** 3 + g * (half * .5 * (Gv - Gt) + whole * (v @ E.T) / r ** p)])
    h = 2 * np.pi / steps
    for _ in range(orbits * steps):
        a = rhs(y); b = rhs(y + h / 2 * a); q = rhs(y + h / 2 * b); d = rhs(y + h * q); y = y + h / 6 * (a + 2 * b + 2 * q + d)
    L = np.cross(y[:, :3], y[:, 3:]); w = np.arctan2(L[:, 0], -L[:, 1]) / (2 * np.pi * orbits); return ((w[::2] - w[1::2]) / (2 * eps)).reshape(3, 3)
out = dict(node=[], gyro=[])
print('昇交点 ÷ 一般相対性理論の、源の自転から出る分')
for p, lab in ((3, '部分が進むだけ'), (1, '部分の回転も運ぶ(比べる列)')):
    N = nodes(p)
    for (name, _, e, a), row in zip(SAT, N):
        k = .5 if p == 3 else (a / 6371.) ** 2 / K; r = row * k * (1 - e * e) ** 1.5 / 2
        for coef in (10, 4):
            out['node'].append(dict(flow=lab, satellite=name, coefficient=coef, ratio=dict(zip(MODES, (coef * r).tolist())))); print(lab, '|', name, '| 係数', coef, '|', ' '.join('%s %.4f' % (m, coef * z) for m, z in zip(MODES, r)))
print('周回するジャイロ(極を通る円・半径 7027 km の平均)÷ 一般相対性理論。測りの比 0.949 ± 0.184(文献の値・原典は未照合)')
for p, lab, k in ((3, '部分が進むだけ', .5), (1, '部分の回転も運ぶ(比べる列)', (7027. / 6371) ** 2 / K)):
    t = np.linspace(0, 2 * np.pi, 720, endpoint=False); z2 = np.cos(t) ** 2; s2 = np.sin(t) ** 2
    half = k * np.mean((2 - p * s2) / 2); whole = k; gr = np.mean(3 * z2 - 1)   # 半径 1 での、渦度の半分・流れの角速度・一般相対性理論の、極の向きの成分
    for coef in (10, 4): out['gyro'].append(dict(flow=lab, coefficient=coef, halfVorticity=coef * half / gr, angularSpeed=coef * whole / gr)); print(lab, '| 係数', coef, '| 渦度の半分 %.4f 流れの角速度 %.4f' % (coef * half / gr, coef * whole / gr))
json.dump(out, open(os.path.join(HERE, 'direct.json'), 'w'), ensure_ascii=False, indent=1)
