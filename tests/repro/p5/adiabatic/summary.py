# adiabatic_box の出力(名前.dat)を読んで、走りごとの値を出す/runs.jsonl の値から、条件ごとの要約を作る。標準の書き方だけ。
# 使い方: python3 tests/repro/p5/adiabatic/summary.py [出力の JSON(既定 = 横の summary.json と比べるだけ)]
# 窓: 定常は後ろ半分。圧縮(時刻 800〜1400)は、前 533.4〜799.9・後 1550〜2000(もう 1 つの読みは 1700〜2000)。
import json, math, os, re, sys
H = os.path.dirname(os.path.abspath(__file__))
def read(text):
    A = [[float(q) for q in l.split()] for l in text.split('\n') if len(l.split()) == 7]
    PV = lambda r: r[3] + r[4]; U = lambda r: r[1] + r[2]
    def m(b, h): z = [h(r) for r in A if b[0] <= r[0] <= b[1]]; return sum(z) / len(z)
    if A[-1][5] == A[0][5]:                                # 箱の大きさが変わらない = 定常
        w = (A[-1][0] / 2, A[-1][0])
        r = {'phi': m(w, lambda r: r[1] / U(r)), 'PV_Es': m(w, lambda r: PV(r) / r[2]), 'PV_U': m(w, lambda r: PV(r) / U(r)), 'ff': m(w, lambda r: r[3] / PV(r))}
    else:
        a, b = (533.4, 799.9), (1550, 2000)
        r = {'phi0': m(a, lambda r: r[1] / U(r)), 'PV_Es': m(a, lambda r: PV(r) / r[2]), 'PV_U': m(a, lambda r: PV(r) / U(r))}
        for k, q in (('gamP_1550', b), ('gamP_1700', (1700, 2000))): r[k] = 1 + math.log2(m(q, PV) / m(a, PV))
        r['gamU'] = 1 + math.log2(m(b, U) / m(a, U))
        r['spin_part_of_work'] = (m(b, lambda r: r[2]) - m(a, lambda r: r[2])) / (m(b, U) - m(a, U))
    r['ledger'] = max(q[6] for q in A); return r
def main():
    rows = [json.loads(l) for l in open(os.path.join(H, 'runs.jsonl'), encoding='utf-8')]
    P = ('d0', 'I', 'g', 'T', 'seed', 'n', 'start', 'halving', 'step', 'kappa', 'range', 'range_fixed_in_length'); G = {}
    for o in rows:
        a = [float(x) for x in o['args']] + [2.2, 0][len(o['args']) - 10:]
        k = tuple(v for q, v in zip(P, a) if q not in ('seed', 'start')); G.setdefault(k, []).append((o['name'], o['result']))
    out = []
    for k, L in G.items():
        e = dict(zip([q for q in P if q not in ('seed', 'start')], k)); e['runs'] = [n for n, _ in L]
        for q in L[0][1]:
            x = [r[q] for _, r in L]; m = sum(x) / len(x)
            e[q] = max(x) if q == 'ledger' else {'mean': m, 'sd': math.sqrt(sum((v - m) ** 2 for v in x) / (len(x) - 1)) if len(x) > 1 else None}
        out.append(e)
    s = json.dumps(out, ensure_ascii=False, indent=1) + '\n'
    if len(sys.argv) > 1: open(sys.argv[1], 'w', encoding='utf-8').write(s)
    else:
        same = open(os.path.join(H, 'summary.json'), encoding='utf-8').read() == s
        print('summary.json と', '同じ' if same else '違う'); sys.exit(0 if same else 1)
if __name__ == '__main__': main()
