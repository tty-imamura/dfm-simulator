# 同じ釣り合いの解の、薄い層に指数の関数を当てる。当てる高さの範囲を替えると、片側の高さがどれだけ動くか。
#   範囲は、ここで置いた物で、観測の星の選びと範囲には合わせていない。密度の対数に、等しい高さの刻みで最小 2 乗(重みは、等しい/密度の 2 通り)。
# 使い方: OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p4/disk-height/fit_range.py   → 横の fit_range.json を書く。
import json, os
from disklib import *
H = os.path.dirname(os.path.abspath(__file__)); M = milkyway(); nb = G * M.Mb / SUN ** 3; V0 = float(M.V(np.array(SUN))); Om = V0 / SUN
RANGES = [(.1, .6), (.1, 1.), (.3, 1.), (.1, 2.5), (.3, 2.5)]


def fit(y, a, b, by_density=False):
    zz = np.linspace(a, b, 200); l = np.log(np.interp(zz, Z, y) + 1e-300)
    return float(-1e3 / (np.polyfit(zz, l, 1, w=np.exp((l - l.max()) / 2)) if by_density else np.polyfit(zz, l, 1))[0])


CASES = [('引きずり無し', 1., 1., 0.)] + [('運ぶ・見えている散らばりを留める a = %g' % a, a, 1., 0.) for a in (.849, .701)] + [('運ぶ・縦の揺れの作用を留める a = %g' % a, a, a ** (2 / 3), 0.) for a in (.849, .701)]
CASES += [('戻す加速 e = %g' % e, 1., 1., -e * Om ** 2 * Z) for e in (.151, 1.)]
CASES += [('速さが高さに比例する場(渦の半分の書き方)e = 0.151', 1., 1., np.where(Z > 0, -.5 * .151 * V0 * Om, 0)), ('速さが高さに比例する場(変分の書き方)e = 0.402', 1., 1., np.where(Z > 0, -.402 * V0 * Om, 0))]
out = {'ranges_kpc': RANGES, 'rows': []}
for nm, al, f, az in CASES:
    r = {'name': nm}
    for s in (15., 20., 25.):
        L = layers(M, s, 38., f); y = balance(L, nb, al, az, 1e-7, 4000)[0][0]
        r['%g km/s' % s] = {'surface_density_over_2rho0_pc': float(L[0][0] / 2 / y[0] * 1e3), 'equal_weight_pc': [fit(y, *q) for q in RANGES], 'density_weight_pc': [fit(y, *q, True) for q in RANGES]}
    out['rows'].append(r); print(nm, '| 0.1〜1 kpc', *['%.0f' % r['%d km/s' % s]['equal_weight_pc'][1] for s in (15, 20, 25)], '| 0.1〜2.5 kpc', *['%.0f' % r['%d km/s' % s]['equal_weight_pc'][3] for s in (15, 20, 25)], flush=True)
json.dump(out, open(os.path.join(H, 'fit_range.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
