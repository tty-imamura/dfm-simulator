# 理想気体からの外れの、密度の冪: 同じ力の形でも、粒の並び方で替わる事を見る積分。
# 力の外れの形 h = q^n/(1+q^n)、q = 粒の長さ ÷ 距離。相手の距離 y(間隔の倍)の分布 ~ y^(2+p)・y < 1.5。
#   shrinks: 並びが間隔と一緒に縮む(距離は間隔に比例)→ n/3 乗。p = 0: 粒が互いに独立に散る → 大きい n で 1 乗。p > 0: 近い対が少ない
# 間隔 = 粒の長さの約 26 倍(比 0.038)から、密度を 1/10 にした時の冪。
# 使い方: python3 tests/repro/p5/thin-limit/packing.py [出力の JSON(既定 = 横の packing.json と比べるだけ)]
import json, os, sys
import numpy as np
def h(q, n): return q ** n / (1 + q ** n)
def deviation(n, a, p):
    y = np.exp(np.linspace(np.log(1e-7), np.log(1.5), 400001)); w = y ** (3 + p)
    return np.trapezoid(w * h(a / y, n), np.log(y)) / np.trapezoid(w, np.log(y))
out = {}; a1, a2 = .038, .038 / 10 ** (1 / 3)
for p in (0, .5, 1.5, 7, None):
    out['shrinks' if p is None else 'p=%g' % p] = {'n=%d' % n: float(np.log10(h(a1, n) / h(a2, n) if p is None else deviation(n, a1, p) / deviation(n, a2, p))) for n in (1, 2, 3, 4, 6, 12)}
if len(sys.argv) > 1: open(sys.argv[1], 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
else:
    old = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'packing.json'), encoding='utf-8'))
    d = max(abs(out[k][n] / old[k][n] - 1) for k in out for n in out[k]); print('packing.json との相対の差の最大 %.2g' % d); sys.exit(0 if d <= 1e-12 else 1)
