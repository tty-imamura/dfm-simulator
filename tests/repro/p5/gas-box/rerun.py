# gas_box.c を組み、記録(runs.jsonl)の中の代表の 3 点を走らせ直して、記録と比べる。
# 使い方: python3 tests/repro/p5/gas-box/rerun.py [--flags "-O2"] [--rows 10,16,62 | --rows all] [--out 書き出す JSON]
# 走らせる前に決めた 3 点(行は 0 から): 間隔 100R・戻る道 0.3・種 1 の、周期の箱(定常)・断熱で体積を半分・両端に壁の箱。
#   = 主の条件を、器の 3 つの使い方で 1 本ずつ。
# 走らせる前に決めた線: 同じ組み方(下の FLAGS)で、記録の全部の数(5〜7 桁に丸めて印字した物)と相対 1e-12 の内。
# ほかの組み方(--flags)は、粒の道が乱れて別れるので、線を置かず、差を並べるだけ。
import json, os, shlex, subprocess, sys, tempfile, time
H = os.path.dirname(os.path.abspath(__file__)); FLAGS = '-O3 -march=native -ffast-math'
PICK = (('box', 100, .3, 1), ('adi', 100, .3, 1), ('wall', 100, .3, 1))
def opt(n, d): return sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
flags = opt('--flags', FLAGS); rows = [json.loads(l) for l in open(os.path.join(H, 'runs.jsonl'), encoding='utf-8')]
pick = [next(i for i, o in enumerate(rows) if (o['a'][0], o['a'][1], o['a'][2], o['a'][9]) == p and o['a'][12] == 1) for p in PICK]
r = opt('--rows', None)
if r: pick = list(range(len(rows))) if r == 'all' else [int(x) for x in r.split(',')]
def diff(a, b): return 0.0 if a == b else abs(a - b) / max(abs(a), abs(b))
res = []
with tempfile.TemporaryDirectory() as W:
    exe = os.path.join(W, 'gas_box')
    subprocess.run(['gcc', *shlex.split(flags), os.path.join(H, 'gas_box.c'), '-o', exe, '-lm'], check=True)
    for i in pick:
        t = time.time(); o = rows[i]
        q = subprocess.run([exe, *map(str, o['a'])], capture_output=True, text=True, check=True)
        new = [json.loads(l) for l in q.stdout.split('\n') if l.startswith('{')]
        if len(new) != len(o['r']): raise SystemExit('行の数が違う: %d' % i)
        d = max((diff(x[k], y[k]), k, x[k], y[k]) for x, y in zip(o['r'], new) for k in x if k != 'st')
        res.append({'row': i, 'tag': o['tag'], 'a': o['a'], 'sec': round(time.time() - t, 1), 'max_relative_difference': d[0], 'worst': None if d[0] == 0 else {'name': d[1], 'record': d[2], 'new': d[3]}, 'last': new[-1]})
        print(i, o['tag'], *o['a'], '| 差の最大 %.3g' % d[0], '' if d[0] == 0 else '%s 記録 %r 今 %r' % d[1:], '| %.1f 秒' % (time.time() - t), flush=True)
out = opt('--out', None)
if out: json.dump({'flags': flags, 'rows': res}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
worst = max(x['max_relative_difference'] for x in res)
print('組み方 %s | 差の最大 %.3g | 線 1e-12: %s' % (flags, worst, '内' if worst <= 1e-12 else '外')); sys.exit(0 if worst <= 1e-12 else 1)
