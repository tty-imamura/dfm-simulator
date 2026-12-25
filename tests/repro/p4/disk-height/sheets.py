# 縦の揺れの作用が留まる時の冪(散らばりは a の 2/3 乗・高さは a の 1/3 乗)を、面 4000 枚を動かして見る。
#   自分の重力だけの、1 次元の層(単位: 全質量の加速 2πGΣ = 1・始めの散らばり = 1)。a を 1 から、ゆっくり下げる。乱数の種 1・刻み 0.02。
# 使い方: OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p4/disk-height/sheets.py   → 横の sheets.json を書く。
import json, os
import numpy as np
H = os.path.dirname(os.path.abspath(__file__))


def run(a, T, n=4000, dt=.02):
    r = np.random.default_rng(1); x = 2 * np.arctanh(np.clip(2 * r.random(n) - 1, -.99999, .99999)); v = r.normal(0, 1., n); out = []; m = int(T / dt)
    def acc(x): f = np.empty(n); f[np.argsort(x)] = 1 - (2 * np.arange(n) + 1) / n; return f
    for i in range(m + 1):
        s = a(i * dt)
        if i % m == 0: out.append((float(np.median(abs(x - np.median(x)))), float((s * v).std())))
        v += dt / 2 * acc(x); x += dt * (s * v); v += dt / 2 * acc(x); x -= x.mean(); v -= v.mean()
    return {'height': [o[0] for o in out], 'dispersion': [o[1] for o in out], 'height_ratio': out[1][0] / out[0][0], 'dispersion_ratio': out[1][1] / out[0][1]}


out = {'a を 1 のまま(揺れの大きさ)': run(lambda t: 1., 120.)}
for e in (.85, .6): out['a を 1 から %g へ' % e] = {**run(lambda t: 1 - (1 - e) * min(t / 160, 1), 240.), 'height_power_law': e ** (1 / 3), 'dispersion_power_law': e ** (2 / 3)}
json.dump(out, open(os.path.join(H, 'sheets.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for k, o in out.items(): print(k, '高さ %.3f 倍・散らばり %.3f 倍' % (o['height_ratio'], o['dispersion_ratio']))
