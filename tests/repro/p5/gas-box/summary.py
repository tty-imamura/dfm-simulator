# runs.jsonl(1 行 = 1 本)から、条件ごとの要約を作る。標準の書き方だけ。
# 使い方: python3 tests/repro/p5/gas-box/summary.py [出力の JSON(既定 = 横の summary.json と比べるだけ)]
import json, math, os, sys
H = os.path.dirname(os.path.abspath(__file__))
rows = [json.loads(l) for l in open(os.path.join(H, 'runs.jsonl'), encoding='utf-8')]
P = ('mode', 'd0', 'g', 'I', 'kappa', 'n', 'rcut', 'fixcut', 'start', 'seed', 'T', 'factor', 'dtf')
def mean(x): return sum(x) / len(x)
def key(a): return tuple(a[i] for i in range(13) if i != 9)          # 種のほかが同じ物をまとめる
G = {}
for o in rows: G.setdefault(key(o['a']), []).append(o)
out = {'box': [], 'density_exponent': [], 'change': [], 'wall': []}
for k, L in G.items():
    a = dict(zip(P, L[0]['a'])); base = {q: a[q] for q in P if q not in ('mode', 'seed')}; base['seeds'] = [o['a'][9] for o in L]
    if a['mode'] == 'box':
        r = [o['r'][0] for o in L]
        pvu = [q['PVU'] for q in r]
        out['box'].append(dict(base, PV_per_N=mean([q['PVN'] for q in r]), PV_over_U=mean(pvu),
            PV_over_U_minus_two_thirds_percent=[150 * v - 100 for v in pvu], force_share=mean([q['pf'] / q['PVN'] for q in r]),
            translation_share=mean([q['phi'] for q in r]), links=mean([q['z'] for q in r]), ledger_max=max(o['r'][1]['led'] for o in L)))
    elif a['mode'] == 'wall':
        for o in L:                                                  # 壁の力積 ÷ 中の圧力(壁に直交する向き)。漏れの無い区切りと、漏れの在る区切りを分ける
            def ms(q):
                if not q: return None
                m = mean(q); s = math.sqrt(sum((v - m) ** 2 for v in q) / (len(q) - 1) / len(q)) if len(q) > 1 else None
                return {'mean': m, 'se': s, 'blocks': len(q)}
            b = o['r']
            e = dict(base, seeds=[o['a'][9]])
            for name, f in (('no_leak', lambda q: q['nout'] == 0), ('leak', lambda q: q['nout'] > 0)):
                e[name] = {'wall_over_normal': ms([q['w'] / q['N'] for q in b if f(q)]), 'wall_over_mean': ms([q['w'] / ((q['N'] + 2 * q['T']) / 3) for q in b if f(q)]),
                           'grains_outside': mean([q['nout'] for q in b if f(q)]) if any(f(q) for q in b) else None}
            out['wall'].append(e)
    else:
        f = a['factor']; ideal = {'adi': f ** (-5 / 3), 'iso': 1 / f, 'heat': f}[a['mode']]
        out['change'].append(dict(base, mode=a['mode'], pressure_ratio=[o['r'][2]['P'] for o in L], compared_with=ideal,
            difference_percent=[100 * o['r'][2]['P'] / ideal - 100 for o in L], pressure_exponent=[o['r'][2]['expP'] for o in L] if a['mode'] != 'heat' else None,
            energy_ratio=[o['r'][2]['Urat'] for o in L], spin2_ratio=[o['r'][2]['s2rat'] for o in L], ledger_max=max(abs(o['r'][2]['led']) for o in L)))
# 密度に対する指数: 同じ U/N・同じ範囲で、隣の間隔どうし
D = {(b['g'], b['d0']): b for b in out['box'] if b['T'] == 90 and b['n'] == 6 and b['start'] == 1 and b['kappa'] == .05}
for g in (.1, .3):
    ds = sorted(d for q, d in D if q == g)
    for d1, d2 in zip(ds, ds[1:]):
        out['density_exponent'].append(dict(g=g, from_d0=d1, to_d0=d2, exponent=1 + math.log(D[g, d1]['PV_per_N'] / D[g, d2]['PV_per_N']) / (3 * math.log(d2 / d1))))
out['runs'] = len(rows); out['ledger_max_all'] = max(abs(q['led']) for o in rows for q in o['r'] if 'led' in q)
out['seconds_recorded'] = round(sum(o.get('sec', 0) for o in rows), 1)
s = json.dumps(out, ensure_ascii=False, indent=1) + '\n'
if len(sys.argv) > 1: open(sys.argv[1], 'w', encoding='utf-8').write(s)
else:
    same = open(os.path.join(H, 'summary.json'), encoding='utf-8').read() == s
    print('summary.json と', '同じ' if same else '違う'); sys.exit(0 if same else 1)
