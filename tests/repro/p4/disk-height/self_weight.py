# 自分の重みの割合 a を、回転の速さだけから解く(縦の数は使わない)。重み 1/r と 1/r²・源の回り 2 通り。
# 使い方: OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p4/disk-height/self_weight.py   → 横の self_weight.json を書く。
import json, os
from disklib import *
H = os.path.dirname(os.path.abspath(__file__)); out = {}
g0, g1 = grid(), grid(2e-5, 2400, 480)
for q in (milkyway(), ngc3198(.5), ngc3198(.58)):
    o = {'R_kpc': q.R0, 'V_km_s': float(q.V(np.array(q.R0))), 'V_visible_km_s': float(q.vN), 'surface_density_Msun_pc2': {k: float(q.surf[k](np.array(q.R0))) / 1e6 for k in q.surf}}
    for p in (1, 2):
        w = field(q, p, g0); o['1/r^%d' % p] = {k: {'roots': v, 'a': max(v)} for k, v in alphas(q, w).items()}
        if q.name == '天の川':
            for v in (168., 186.):
                for k, r in alphas(q, w, v).items(): o['1/r^%d' % p][k]['a_if_V_visible_%g' % v] = max(r)
            for k, r in alphas(q, field(q, p, g1)).items(): o['1/r^%d' % p][k]['a_on_finer_grid'] = max(r)
    out[q.name] = o
json.dump(out, open(os.path.join(H, 'self_weight.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for n, o in out.items(): print(n, '・'.join('1/r^%d %s %.3f' % (p, k, v['a']) for p in (1, 2) for k, v in o['1/r^%d' % p].items()))
