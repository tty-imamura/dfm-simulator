# 〈縦の揺れの作用を留める〉列を、別の解き方で: 散らばりを a^(2/3) 倍と置かずに、作用 ∮ v dz を留めた分布関数で、天の川の 4 成分とバルジのまま解く。
# 使い方: OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p4/disk-height/second/action.py   → 横の action.json を書く。
import json, os
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); G = 4.300917e-6; nb = G * 8.88e9 / 8.2 ** 3
S = np.array([8.95679e8 * np.exp(-8.2 / 2.49955), 1.83444e8 * np.exp(-8.2 / 3.02134), 5.31319e7 * np.exp(-8.2 / 7 - 4 / 8.2), 2.17995e9 * np.exp(-8.2 / 1.5 - 12 / 8.2)]); sg = np.array([20, 38, 9, 4.])
z = np.linspace(0, 1, 700) ** 2 * 10; dz = np.diff(z); cum = lambda y: np.r_[0, np.cumsum((y[1:] + y[:-1]) / 2 * dz)]; k = (z > .3) & (z < 1)
Phi = lambda rh: cum(4 * np.pi * G * cum(rh) + nb * z); mix = lambda a, b, w=.4: [(1 - w) * x + w * y for x, y in zip(a, b)]
meas = lambda rh: [[float(S[j] / 2 / rh[j][0] * 1e3), float(-1e3 / np.polyfit(z[k], np.log(rh[j][k]), 1)[0])] for j in (0, 1)]
rh = [S[j] * np.exp(-z / .3) / .6 for j in range(4)]
for _ in range(400):
    P = Phi(sum(rh)); rh = mix(rh, [S[j] / 2 * (y := np.exp(-P / sg[j] ** 2)) / cum(y)[-1] for j in range(4)])
P0 = P; E = np.geomspace(.05, 3e4, 900)


def action(P, a):
    J = []
    for e in E:
        zm = np.interp(e, P, z); t = (np.arange(300) + .5) / 300; J.append(4 * np.sum(np.sqrt(np.maximum(2 * (e - np.interp(zm * (1 - t * t), z, P)), 0) / a) * 2 * t * zm) / 300)
    return np.array(J)


J0 = action(P0, 1.); out = {'引きずり無し': {'thin_pc': meas(rh)[0], 'thick_pc': meas(rh)[1]}}
for a in (1., .849, .795, .701):
    r = rh
    for _ in range(60):
        P = Phi(sum(r)); J = action(P, a); new = []; vis = []
        for j in range(4):
            u = (np.arange(400) + .5) / 400 * 7 * sg[j] / a ** .5; e0 = np.interp(np.interp(a * u ** 2 / 2 + P[:, None], E, J), J0, E); f = np.exp(-e0 / sg[j] ** 2)
            s = f.sum(1); new.append(s * (S[j] / 2 / cum(s)[-1])); vis.append(a * np.sqrt(cum((f * u * u).sum(1))[-1] / cum(s)[-1]))
        d = max(abs(x - y).max() / y.max() for x, y in zip(r, new)); r = mix(r, new, .6)
        if d < 1e-4: break
    m = meas(r); out['a = %g' % a] = {'thin_pc': m[0], 'thick_pc': m[1], 'visible_dispersion_km_s': float(vis[0]), 'dispersion_if_power_2_3': 20 * a ** (2 / 3), 'residual': float(d)}
    print('a = %g 高さ %.0f / %.0f pc・見えている散らばり %.1f km/s' % (a, *m[0], vis[0]), flush=True)
json.dump(out, open(os.path.join(H, 'action.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
