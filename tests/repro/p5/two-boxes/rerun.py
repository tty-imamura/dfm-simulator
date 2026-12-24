# two_boxes.c を組み、runs.jsonl の中の代表の 3 点を走らせ直して、記録と比べる。
# 使い方: python3 tests/repro/p5/two-boxes/rerun.py [--flags "-O2"] [--names 名,名 | --names all] [--out 書き出す JSON]
# 走らせる前に決めた 3 点(種 1): D2(戻る道の強さが違う 2 箱・道を混ぜる)/D8s(密度が違う 2 箱・対の力と戻る道だけ)/D6(I が違う 2 箱・受け渡しだけ)。
#   = 違える物(戻る道・密度・I)と、道の混ぜ方が、1 本ずつ替わる組。
# 走らせる前に決めた線: 同じ組み方(下の FLAGS)で、標準出力の全部(sha256)が同じ。違えば、最後の行の数の相対の差を並べる(線は 1e-12。帳簿の外れの列は除く)。
# ほかの組み方(--flags)は、粒の道が乱れて別れるので、線を置かず、差を並べるだけ。
import hashlib, json, os, shlex, subprocess, sys, tempfile, time
sys.dont_write_bytecode = True
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from summary import read
FLAGS = '-O3 -march=native -ffast-math'; PICK = ('D2.1', 'D8s.1', 'D6.1')
def opt(n, d): return sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
flags = opt('--flags', FLAGS); names = opt('--names', None)
rows = [json.loads(l) for l in open(os.path.join(H, 'runs.jsonl'), encoding='utf-8')]
names = PICK if names is None else [o['name'] for o in rows] if names == 'all' else names.split(',')
res = []
with tempfile.TemporaryDirectory() as W:
    exe = os.path.join(W, 'two_boxes')
    subprocess.run(['gcc', *shlex.split(flags), os.path.join(H, 'two_boxes.c'), '-o', exe, '-lm'], check=True)
    for o in rows:
        if o['name'] not in names: continue
        t = time.time(); q = subprocess.run([exe, *o['args']], capture_output=True, check=True); sec = time.time() - t
        same = hashlib.sha256(q.stdout).hexdigest() == o['stdout_sha256']; text = q.stdout.decode(); new = read(text)
        last = [float(x) for x in text.rstrip().split('\n')[-1].split(',')]
        diff = max(0.0 if a == b else abs(a - b) / max(abs(a), abs(b)) for a, b in zip(o['last'][:-1], last[:-1]))
        res.append({'name': o['name'], 'sec': round(sec, 1), 'same_output': same, 'last_line_max_relative_difference': diff, 'record': o['result'], 'new': new})
        print(o['name'], *o['args'], '| 出力の全部が同じ' if same else '| 出力が違う・最後の行の差の最大 %.3g' % diff, '| %.1f 秒' % sec, '' if same else '| ' + ' '.join('%s %.4f→%.4f' % (k, o['result']['ratio'][k], new['ratio'][k]) for k in new['ratio']), flush=True)
out = opt('--out', None)
if out: json.dump({'flags': flags, 'runs': res}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
ok = len(res) == len(names) and all(r['same_output'] or r['last_line_max_relative_difference'] <= 1e-12 for r in res)
print('組み方 %s | 線: %s' % (flags, '内' if ok else '外')); sys.exit(0 if ok else 1)
