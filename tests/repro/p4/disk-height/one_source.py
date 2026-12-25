# 引きずりの源と見た列: 引きずり半径 R_d = k G M/(C₁ c²) が円盤の高さを決める、と仮定し、源を 1 点に集めた時の長さ。
# あわせて、バルジを星の集まりと見た時の、赤道面からの平均の高さ(形を入れて、形を返した物で、引きずりの計算ではない)。
#   k = 4 が今の置き方、k = 10 は〈前の置き方〉。長さは、どれも片側。
# 使い方: python3 -B tests/repro/p4/disk-height/one_source.py   → 横の one_source.json を書く。
import json, os
import numpy as np
from disklib import DISK, C
H = os.path.dirname(os.path.abspath(__file__)); G = 4.30091e-6   # ここだけ、終わりの桁を落とした値(記録を作った時のまま。比は 2×10⁻⁶ しか動かない)
C1 = 6 * (np.sqrt(3) / 2 * np.log(2 + np.sqrt(3)) - 1)
Rd = lambda M, k: k * G * M / (C1 * C * C) * 1e3   # pc
dr = .02; A = (np.arange(2400) + .5) * dr
Md = sum(np.sum(2 * np.pi * A * dr * (S * np.exp(-A / L - hole / A))) for S, L, hole, _h, _t in DISK.values())
n = 300; x = (np.arange(n) + .5) / n; Rb = 6 * x ** 2; dRb = 12 * x / n; u = (np.arange(300) + .5) / 300; Zb = 5 * u ** 2; dZb = 10 * u / 300
rr = np.sqrt(Rb[:, None] ** 2 + (Zb[None] / .5) ** 2); MB = 2 * 9.84e10 * (1 + rr / .075) ** -1.8 * np.exp(-(rr / 2.1) ** 2) * 2 * np.pi * Rb[:, None] * dRb[:, None] * dZb[None]
Mb = MB.sum(); mz = MB.sum(0); mean = (mz * Zb).sum() / mz.sum() * 1e3; rms = np.sqrt((mz * Zb ** 2).sum() / mz.sum()) * 1e3
out = {'C1': float(C1), 'mass_Msun': {'バルジの全体': float(Mb), '見える質量の全部': float(Md + Mb), '見えない分も含む全質量(置いた値)': 1e12}, 'one_side_pc': {}, 'times_short_of_300pc': {}}
for nm, M in out['mass_Msun'].items():
    out['one_side_pc'][nm] = {'k=4': float(Rd(M, 4)), 'k=10(前の置き方)': float(Rd(M, 10))}; out['times_short_of_300pc'][nm] = {'k=4': float(300 / Rd(M, 4)), 'k=10(前の置き方)': float(300 / Rd(M, 10))}
out['mass_needed_for_300pc_Msun'] = {'k=4': float(300 / Rd(1., 4))}
out['bulge_as_stars_pc'] = {'mean_height': float(mean), 'rms_height': float(rms), 'mean_over_exponential_disk_of_300pc': float(mean / 300), 'rms_over_exponential_disk_of_300pc': float(rms / (300 * np.sqrt(2)))}
json.dump(out, open(os.path.join(H, 'one_source.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for nm, v in out['one_side_pc'].items(): print(nm, '%.3g pc(%.3g 倍 足りない)' % (v['k=4'], out['times_short_of_300pc'][nm]['k=4']))
