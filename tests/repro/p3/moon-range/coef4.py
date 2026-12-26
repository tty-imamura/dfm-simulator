# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p3/moon-range/coef4.py > tests/repro/p3/moon-range/coef4.txt(横の coef4.json も書き直す)
# 引きずりの係数を 10 から 4 に替えた時の、地球の中心と月の中心の間の光の往復の、残り。main.py と同じ 3 体・同じ 8 年の弧・同じ決め直し(全部の数と、一定のずれ)。
# 係数 10 の列は、同じ台本で main_8.txt の数に戻る事を見る為に置いた。相手は 1PN の 3 体の式。
# 係数 4 の運びだけの列には、1PN の式の、速さの 2 乗の項が無い。1PN の式そのものを置いた列は、差が 0 に成る(置いた事から出る)ので、走らせない。
import json, os
import numpy as np
import lib
NAME = {1: '運び + 局所重力(相手の決定力だけ・次数 2)', 2: '運び + 局所重力(2 つの和・次数 4)', 4: '運びだけ'}
s, gm = lib.base(); J = lib.jac(s, gm, 8, 1.0); out = []
print('係数 | 列 | 光 | 残りの二乗平均の根 [m] | 最大 [m] | GM の動き(太陽・地球と月・月)')
for q in (10., 4.):
    for mode in (1, 2, 4):
        for opt in (0, 1):
            f = lib.fit(mode, opt, 8, 1.0, free='all', J=J, bias=True, q=q, iters=12); d = [float(z) for z in f['p'][12:] / gm - 1]
            out.append(dict(coefficient=q, column=NAME[mode], light='BE'[opt], rmsM=f['rms'], maxM=float(np.abs(f['res']).max()), dGM=d, history=f['hist'][-3:]))
            print('%g | %s | %s | %.3f | %.2f | %.1e %.1e %.1e' % (q, NAME[mode], 'BE'[opt], f['rms'], np.abs(f['res']).max(), *d), flush=True)
json.dump(out, open(os.path.join(lib.HERE, 'coef4.json'), 'w'), ensure_ascii=False, indent=1)
