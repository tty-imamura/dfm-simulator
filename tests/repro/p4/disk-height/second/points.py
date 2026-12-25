# 自分の重みの割合 a を、別の場の計算で解き直す: 円盤の点を撒き(半分は中心の座標で一様・半分は受け手の近くへ集めて)、割合は 2 次式の根で解く。
#   入力(円盤の成分・速さの直線・バルジの回り)は、disklib.py と同じ物を、別に書いた。乱数の種 71。
# 使い方: OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p4/disk-height/second/points.py   → 横の points.json を書く。
import json, os
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); R0 = 8.2; rg = np.random.default_rng(71)
D = [(8.95679e8, 2.49955, 0, .3, 'e'), (1.83444e8, 3.02134, 0, .9, 'e'), (5.31319e7, 7, 4, .085, 's'), (2.17995e9, 1.5, 12, .045, 's')]
V4 = 229 - 1.7 * (4 - 8.122); V = lambda r: np.where(r < 4, V4 * r / 4, 229 - 1.7 * (r - 8.122)); dV = lambda r: np.where(r < 4, V4 / 4, -1.7)
V0 = float(V(np.array(R0))); vN = np.interp(8.2, [5, 8.122, 10], [185.8, 177.4, 167.6])
P = []; n = 3000000
for S0, L, hole, h, t in D:
    a = 48 * np.sqrt(rg.random(n)); p = rg.random(n) * 2 * np.pi; x1 = a * np.cos(p); y1 = a * np.sin(p)
    s = 10 ** rg.uniform(-4, 1, n); p = rg.random(n) * 2 * np.pi; x = np.r_[x1, R0 + s * np.cos(p)]; y = np.r_[y1, s * np.sin(p)]; r = np.hypot(x, y); d = np.hypot(x - R0, y)
    q = .5 * (r < 48) / (np.pi * 48 ** 2) + .5 * ((d > 1e-4) & (d < 10)) / (d * np.log(10) * 5 * 2 * np.pi * d)   # 混ぜた撒き方の密度
    w = np.where(r < 48, S0 * np.exp(-r / L - hole / np.maximum(r, 1e-6)), 0) / q / (2 * n); u = rg.random(2 * n)
    z = (-h * np.log(1 - u) if t == 'e' else 2 * h * np.arctanh(u)) * rg.choice([-1, 1], 2 * n); P.append((w, x, y, z, V(r), r, .5 * (V(r) / r + dV(r))))
s = np.geomspace(1e-4, 12, 500); sm = np.sqrt(s[1:] * s[:-1]); m = (np.arange(40) + .5) / 20 - 1; f = (np.arange(60) + .5) * 2 * np.pi / 60   # バルジ(軸の比 0.5 の楕円の殻)
S, Mu, F = np.meshgrid(sm, m, f, indexing='ij'); W = 9.84e10 * .5 * (1 + S / .075) ** -1.8 * np.exp(-(S / 2.1) ** 2) * S ** 2 * np.diff(s)[:, None, None] * (2 / 40) * (2 * np.pi / 60); r = S * np.sqrt(1 - Mu * Mu)
P.append(tuple(q.ravel() for q in (W, r * np.cos(F), r * np.sin(F), .5 * S * Mu, np.minimum(r, 1) * 150, r, np.where(r < 1, 150., 75 / r))))


def share(U, om, v):
    """(V - x U)(V - x R om) = (1-x) v² の根 x = 1-a"""
    A = U * R0 * om; B = V0 * (U + R0 * om); c = np.roots([A, -B + v ** 2, V0 ** 2 - v ** 2]); c = c[np.isreal(c)].real
    return float(max(1 - x for x in c if 0 < x < 1 and V0 - x * U > 0))


out = {}
for p in (1, 2):
    T = np.zeros(4)
    for w, x, y, z, v, r, hv in P:
        k = w * ((x - R0) ** 2 + y ** 2 + z * z) ** (-p / 2); T += [k.sum(), (k * v / r).sum(), (k * (v * x / r + hv * (R0 - x))).sum(), (k * hv).sum()]
    o, ch, oh = T[1:] / T[0]
    out['1/r^%d' % p] = {nm: {'a': share(U, om, vN), 'a_if_V_visible_168': share(U, om, 168.), 'a_if_V_visible_186': share(U, om, 186.)} for nm, U, om in (('公転の回り', o * R0, o), ('渦の半分の回り', ch, oh))}
json.dump(out, open(os.path.join(H, 'points.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for k, v in out.items(): print(k, '・'.join('%s %.3f' % (n, q['a']) for n, q in v.items()))
