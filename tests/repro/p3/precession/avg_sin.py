# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p3/precession/avg_sin.py > tests/repro/p3/precession/avg_sin.txt
# 太陽の側の軸引きずりを、公転の 1 周で時間平均して、背景(銀河の側)と足す。計算の核と同じ因子 sinθ を入れた式。
#   Ω = −(A/r³) sinθ (ŝ − k (n·ŝ) n)、sinθ = |ŝ × n|(ŝ = 太陽の自転軸・n = 太陽から惑星への向き)
# 前の式(avg.py)は sinθ が無く、末の桁が違う。前の記録として、そのまま残してある。
# omega_app.json(初めの位置)から係数 A と k を当て、orbit_points.json(核を道の 24 点で走らせた値)と、式を通さずに比べる。横の avg_sin.json を書き直す。
# 背景の大きさは、金星の、サンプルの初めの位置の近くで、太陽の側と等しくなる様に〈置いた〉値で、計算の結果ではない。
import json, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
read = lambda f: json.load(open(os.path.join(HERE, f), encoding='utf8'))
A = read('omega_app.json'); CORE = read('orbit_points.json')
norm = np.linalg.norm
unit = lambda a: np.asarray(a) / norm(a)
angle = lambda a, b: float(np.degrees(np.arctan2(norm(np.cross(a, b)), np.dot(a, b))))
st, s0, sp = (np.array(A['none'][q]) for q in ('st', 's0', 'sp'))
S = unit(s0[0] * np.sign(sp[0])); G = 6.674
back = np.array(A['main']['W'][2]) - np.array(A['none']['W'][2]); K = norm(back); g = back / K
FAMILY = {'水星': [1], '金星': [2], '地球': [3, 4], '火星': [5], '木星': [6, 7, 8, 9, 10], '土星': [11, 12], '天王星': [13], '海王星': [14, 15]}

def shape(n, k=2.0, p=1):
    """向きの形。n は (N,3) の単位ベクトル。p = 0 で sinθ を外す。"""
    mu = n @ S
    return -(np.maximum(1 - mu * mu, 0) ** (p / 2))[:, None] * (S - k * mu[:, None] * n)

def orbit(ids, N=20000):
    """衛星ごとの重心の楕円。離心近点角で刻み、時間の重みを返す。"""
    m = st[ids, 6]; x = (st[ids, :3] * m[:, None]).sum(0) / m.sum() - st[0, :3]; v = (st[ids, 3:6] * m[:, None]).sum(0) / m.sum() - st[0, 3:6]
    mu = G * (st[0, 6] + m.sum()); H = np.cross(x, v); a = 1 / (2 / norm(x) - v @ v / mu); ev = np.cross(v, H) / mu - unit(x); e = norm(ev); p = unit(H)
    E = (np.arange(N) + .5) * 2 * np.pi / N; P = ev / e; Q = np.cross(p, P)
    return a * ((np.cos(E) - e)[:, None] * P + np.sqrt(1 - e * e) * np.sin(E)[:, None] * Q), (1 - e * np.cos(E)) / N, p, e

def coef(i, p=1):
    """初めの位置の核の値から、係数 A と k を当てる。"""
    d = st[i, :3] - st[0, :3]; r = norm(d); n = d / r; W = np.array(A['sunonly']['W'][i]); sn = norm(np.cross(S, n)) ** p
    M = np.array([-S, (n @ S) * n]).T * sn / r ** 3; (a, b), *_ = np.linalg.lstsq(M, W, rcond=None)
    return a, b / a, norm(M @ [a, b] - W) / norm(W)

def average(name, p=1):
    X, w, pole, _ = orbit(FAMILY[name]); r = norm(X, axis=1); A_, k, err = coef(FAMILY[name][0], p)
    F = A_ * shape(X / r[:, None], k, p) / r[:, None] ** 3 / K
    return w @ F, pole, A_, k, err

def core_average(name):
    """核の 24 点の時間平均(真近点角で等分なので、重みは r²。r は、楕円の上の重心の距離)。式は使わない。"""
    ids = FAMILY[name]; W = np.array([q[name]['W'] for q in CORE['points'][1:]]); e = orbit(ids, 8)[3]
    f = 2 * np.pi * (np.arange(CORE['N']) + .5) / CORE['N']; w = (1 + e * np.cos(f)) ** -2.
    return (W * w[:, None]).sum(0) / w.sum() / K

if __name__ == '__main__':
    print('公転で平均した太陽の側と、合成(背景の大きさ = 1・式に sinθ を入れた)。括弧は、sinθ の無い式。核 = 計算の核を道の 24 点で走らせた平均')
    print('太陽   太陽の側 0      合成 1.0000  公転に 逆'); out = {}
    for nm, ids in FAMILY.items():
        av, pole, A_, k, err = average(nm); a0 = average(nm, 0)[0]; C = av + g; sg = np.sign(sp[ids[0]]) * s0[ids[0]]; ca = core_average(nm)
        o = out[nm] = dict(A=A_, k=k, fitErr=err, avgLoc=norm(av), avgComp=norm(C), ang_avgLoc_minusP=angle(av, -pole), proj=float(-C @ pole),
                           orbitSense='同じ' if -C @ pole > 0 else '逆', spinSense='同じ' if -C @ sg > 0 else '逆',
                           noSin=dict(avgLoc=norm(a0), avgComp=norm(a0 + g)), core24=dict(avgLoc=norm(ca), avgComp=norm(ca + g)))
        print('%-4s 太陽の側 %.5g 合成 %.4f 公転に %s 自転に %s  平均と −p の角 %.4f 度  A %.5e k %.5f  (%.5g %.4f)  核 %.5g %.4f'
              % (nm, o['avgLoc'], o['avgComp'], o['orbitSense'], o['spinSense'], o['ang_avgLoc_minusP'], A_, k, norm(a0), norm(a0 + g), norm(ca), norm(ca + g)))
    print('(金星の合成の向きは、置いた大きさで替わるので、〈定まらない〉と読む)')
    a = [out[n]['A'] for n in out]; b = [coef(FAMILY[n][0], 0)[0] for n in out]
    print('係数 A の、8 惑星での散り(最大 ÷ 最小 − 1): sinθ 有り %.1e・無し %.1e' % (max(a) / min(a) - 1, max(b) / min(b) - 1))
    json.dump(out, open(os.path.join(HERE, 'avg_sin.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
