# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p3/planet-table-range/coef4.py > tests/repro/p3/planet-table-range/coef4.txt(横の coef4.json も書き直す)
# 引きずりの係数を 10 から 4 に替えた時の、測距の模擬の残り。rangefit3d.py の部品を読み、〈今の計算 − 1PN の式〉の強制項だけを替える。
# 係数の組 (Λ, B, μ): 1PN の式 = (−4, 4, 1)。係数 4 の運びだけ = (−4, 4, 0)・それに局所重力(次数 2)= (−8, 4, 0)・さらに速さの 2 乗の項 = (−8, 4, 1)。
# 1PN の式と同じ組なら、差は 0 で、残りも 0(置いた事から出る)。だから、その列は走らせない。
import json, os
import numpy as np
import rangefit3d as R
COLUMNS = [('係数 10・局所重力(前の列)', (-10, 6, -1)), ('係数 4・運びだけ', (0, 0, -1)), ('係数 4・局所重力', (-4, 0, -1)), ('係数 4・局所重力・速さの 2 乗の項', (-4, 0, 0))]
base = R.force; NULL = R.COL.index('null')
def with_term(L, B, mu):
    def force(x, v):
        F = base(x, v); r = np.linalg.norm(x, axis=1)[:, None]; n = x / r; rd = (n * v).sum(1)[:, None]; v2 = (v * v).sum(1)[:, None]
        F[:, :, NULL - 6] = R.rg / r ** 2 * (-n * (L * R.GM / r + mu * v2) + B * rd * v); return F
    return force
SETS = [['mer4y'], ['ven'], ['mars'], ['mer4y', 'ven', 'mars']]; out = []
print('列(1PN の式との差)| 惑星 | 残りの二乗平均の根 [m] | 最大 [m] | 太陽の GM の動き(相対)')
for name, term in COLUMNS:
    R.force = with_term(*term); den = R.Dense(R.yr(1999.), R.yr(2021.2), .25)
    for s in SETS:
        o = R.solve(den, sets=s, target='null'); out.append(dict(column=name, minus1PN=term, sets=s, rmsM=o['rmsKm'] * 1e3, maxM=o['maxKm'] * 1e3, dlnGM=o['dlnGM']))
        print(name, term, '|', '+'.join(s), '| %.2f | %.2f | %+.3e' % (o['rmsKm'] * 1e3, o['maxKm'] * 1e3, o['dlnGM']), flush=True)
json.dump(out, open(os.path.join(R.HERE, 'coef4.json'), 'w'), ensure_ascii=False, indent=1)
