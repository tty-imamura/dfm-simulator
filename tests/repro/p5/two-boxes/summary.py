# two_boxes の出力(CSV)を読んで、走りごとの値を出す/runs.jsonl の値から、組ごとの要約(種の平均と幅)を作る。標準の書き方だけ。
# 使い方: python3 tests/repro/p5/two-boxes/summary.py [出力の JSON(既定 = 横の summary.json と比べるだけ)]
# 比は、箱 A ÷ 箱 B の 1 粒あたりの値。最後の 1/4 の平均と、その前の 1/4 からの変わり。
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
def read(text):
    r = [[float(x) for x in l.split(',')] for l in text.split('\n') if l]; t0 = r[0][0]; Te = r[-1][0] - t0
    def m(a, b): q = [x for x in r if a * Te <= x[0] - t0 <= b * Te]; return [sum(c) / len(q) for c in zip(*q)]
    def ratios(m): return {'spin_store': m[2] / m[6], 'spin2': m[3] / m[7], 'translation': m[1] / m[5], 'energy': (m[1] + m[2]) / (m[5] + m[6]), 'PV': m[4] / m[8]}
    a, b = ratios(m(.5, .75)), ratios(m(.75, 1))
    return {'ratio': b, 'change_percent': {k: 100 * (b[k] / a[k] - 1) for k in b}, 'ledger': max(abs(x[12]) for x in r), 'contact_time': Te}
def main():
    G = {}
    for l in open(os.path.join(H, 'runs.jsonl'), encoding='utf-8'):
        o = json.loads(l); k = json.dumps([o['name'].split('.')[0], [a for a in o['args'] if not a.startswith('seed=')]]); G.setdefault(k, []).append(o)
    out = []
    for k, L in G.items():
        n, a = json.loads(k); e = {'name': n, 'args': a, 'seeds': len(L)}
        for q in L[0]['result']['ratio']:
            x = [o['result']['ratio'][q] for o in L]; e[q] = {'mean': sum(x) / len(x), 'min': min(x), 'max': max(x)}
        e['spin_store_change_percent'] = [o['result']['change_percent']['spin_store'] for o in L]; e['ledger_max'] = max(o['result']['ledger'] for o in L); out.append(e)
    s = json.dumps(out, ensure_ascii=False, indent=1) + '\n'
    if len(sys.argv) > 1: open(sys.argv[1], 'w', encoding='utf-8').write(s)
    else:
        same = open(os.path.join(H, 'summary.json'), encoding='utf-8').read() == s
        print('summary.json と', '同じ' if same else '違う'); sys.exit(0 if same else 1)
if __name__ == '__main__': main()
