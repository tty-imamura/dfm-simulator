# 円盤の片側の高さ: 見える質量だけの縦の釣り合い(引きずりを使わない)と、円盤引きずりを縦に当てた試し。
#   縦の散らばりは、どの行でも入力。高さは 2 通りの定義で並べる(面密度 ÷(2 × 面の密度)/300〜1000 pc の傾き)。
# 使い方: OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p4/disk-height/height.py   → 横の self_weight.json を読み、height.json を書く。
import json, os
from disklib import *
H = os.path.dirname(os.path.abspath(__file__)); A = json.load(open(os.path.join(H, 'self_weight.json'), encoding='utf-8'))
M = milkyway(); nb = G * M.Mb / SUN ** 3; V0 = float(M.V(np.array(SUN))); Om = V0 / SUN; fA = 1 - M.vN / V0; fB = 1 - (M.vN / V0) ** 2
rows = []


def row(kind, name, fn, **kw):
    r = {'kind': kind, 'name': name, **kw}
    for s in (15., 20., 25.):
        L, k = fn(s); rh, ok = balance(L, nb, **k); h = heights(L, rh)
        r['%g km/s' % s] = {'bound': ok, 'thin_pc': h[0] if ok else None, 'thick_at_38_pc': h[1] if ok else None}
    rows.append(r); m = r['20 km/s']; print('%-60s %s' % (name, '%.0f / %.0f' % tuple(m['thin_pc']) if m['bound'] else '留まらない'), flush=True)


row('無し', '引きずり無し', lambda s: (layers(M, s), {}))
for p in (1, 2):
    for k in ('公転の回り', '渦の半分の回り'):
        a = A['天の川']['1/r^%d' % p][k]['a']
        row('運ぶ・見えている散らばりを留める', '戻す力が a 倍: 1/r^%d %s' % (p, k), lambda s: (layers(M, s), {'al': a}), a=a)
for a in (.849, .701):
    row('運ぶ・縦の揺れの作用を留める', '戻す力が a 倍・散らばりが a^(2/3) 倍: a = %g' % a, lambda s: (layers(M, s, 38., a ** (2 / 3)), {'al': a}), a=a)
row('運ぶ・慣性の分の散らばりを留める', '戻す力が a 倍・見えている散らばりが a 倍: a = 0.849', lambda s: (layers(M, s, 38., .849), {'al': .849}), a=.849)
EPS = (1., fB, fA, .151)
for e in EPS: row('高さに比例・戻す加速', '戻す加速 e(V²/R)(z/R): e = %.3f' % e, lambda s: (layers(M, s), {'az': -e * Om ** 2 * Z}), e=float(e))
for e in EPS[1:]:
    for w, nm in ((1., '変分の書き方'), (.5, '渦の半分の書き方')):
        row('高さに比例・速さの場', '速さが e V z/R で増す場(%s): e = %.3f' % (nm, e), lambda s: (layers(M, s), {'az': np.where(Z > 0, -w * e * V0 * Om, 0)}), e=float(e))
for e in EPS[:3]: row('高さに比例・面へ寄せる流れ', '面へ寄せる流れ(変分の書き方。戻す力が弱まる): e = %.3f' % e, lambda s: (layers(M, s), {'az': (e * Om) ** 2 * Z}), e=float(e))


def need(tgt, i, j=0, **k):
    """高さ tgt に要る、見えている散らばり。j = 0 は薄い円盤、1 は厚い円盤(薄い側は 18 km/s と置く)"""
    lo, hi = 4., 60.
    for _ in range(22):
        m = (lo + hi) / 2; L = layers(M, m, max(38, 1.2 * m)) if j == 0 else layers(M, 18., m); rh, _ok = balance(L, nb, **k)
        lo, hi = (m, hi) if heights(L, rh)[j][i] < tgt else (lo, m)
    return m


N = {'引きずり無し・薄い円盤 300 pc': [need(300, i) for i in (0, 1)], '戻す力 0.849 倍・薄い円盤 300 pc': [need(300, i, al=.849) for i in (0, 1)], '引きずり無し・厚い円盤 900 pc': [need(900, i, 1) for i in (0, 1)]}
# NGC 3198 は、星の散らばり 15 km/s・気体 9 km/s と置いた時の、引きずり無しに対する倍率だけ(高さそのものは、置いた散らばりの物なので使わない)
X = {}
for q in (ngc3198(.5), ngc3198(.58)):
    L = [(float(q.surf['星'](q.R0)), 15.), (float(q.surf['気体'](q.R0)), 9.)]; h0 = heights(L, balance(L)[0])[0][0]
    X[q.name] = {'1/r^%d %s' % (p, k): {'a': (a := A[q.name]['1/r^%d' % p][k]['a']), 'height_over_no_drag': heights(L, balance(L, al=a)[0])[0][0] / h0} for p in (1, 2) for k in ('公転の回り', '渦の半分の回り')}
one = [(50e6, 20.)]
json.dump({'definitions': ['面密度 ÷(2 × 面の密度)', '300〜1000 pc の、密度の対数の傾き'], 'check_one_layer': {'pc': heights(one, balance(one)[0])[0][0], 'closed_form_pc': 400 / (PI * G * 50e6) * 1e3},
           'rows': rows, 'dispersion_needed_km_s': N, 'NGC3198_ratio': X}, open(os.path.join(H, 'height.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('要る散らばり [km/s](2 つの定義):', '・'.join('%s %.1f / %.1f' % (k, *v) for k, v in N.items()))
