# adiabatic_box.c を組み、runs.jsonl の中の代表の 3 点を走らせ直して、記録と比べる。
# 使い方: python3 tests/repro/p5/adiabatic/rerun.py [--flags "-O2"] [--names 名,名 | --names all] [--out 書き出す JSON]
# 走らせる前に決めた 3 点: 間隔 30R・種 1 の、戻る道 0.1 の定常/戻る道 0.3 の圧縮(力を数える範囲を間隔と一緒に縮める)/同(範囲を長さで止める)。
#   = 定常を 1 本と、圧縮の指数を分ける 2 つの範囲の決め方を 1 本ずつ。
# 走らせる前に決めた線: 同じ組み方(下の FLAGS)で、標準出力の全部(sha256)が同じ。違えば、最後の行の数の相対の差を並べる(線は 1e-12)。
#   名に FIXCUT か cut2.8 の無い走りの記録は、範囲の引数 2 つを足す前の台本で取った(式は同じ・字の並びが違う)ので、組んだ物の丸めが違い得る。
# ほかの組み方(--flags)は、粒の道が乱れて別れるので、線を置かず、差を並べるだけ。
import hashlib, json, os, shlex, subprocess, sys, tempfile, time
sys.dont_write_bytecode = True
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from summary import read
FLAGS = '-O3 -march=native -ffast-math'; PICK = ('a_g0.1_s1', 'c_g0.3_I3.771_s1', 'c_g0.3_I3.771_s1_FIXCUT')
def opt(n, d): return sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
flags = opt('--flags', FLAGS); names = opt('--names', None)
rows = [json.loads(l) for l in open(os.path.join(H, 'runs.jsonl'), encoding='utf-8')]
names = PICK if names is None else [o['name'] for o in rows] if names == 'all' else names.split(',')
res = []
with tempfile.TemporaryDirectory() as W:
    exe = os.path.join(W, 'adiabatic_box')
    subprocess.run(['gcc', *shlex.split(flags), os.path.join(H, 'adiabatic_box.c'), '-o', exe, '-lm'], check=True)
    for o in rows:
        if o['name'] not in names: continue
        t = time.time(); q = subprocess.run([exe, *o['args']], capture_output=True, check=True); sec = time.time() - t
        same = hashlib.sha256(q.stdout).hexdigest() == o['stdout_sha256']; text = q.stdout.decode(); new = read(text)
        last = [float(x) for x in text.rstrip().split('\n')[-1].split()]
        diff = max(0.0 if a == b else abs(a - b) / max(abs(a), abs(b)) for a, b in zip(o['last'], last))
        res.append({'name': o['name'], 'sec': round(sec, 1), 'same_output': same, 'last_line_max_relative_difference': diff, 'record': o['result'], 'new': new})
        print(o['name'], *o['args'], '| 出力の全部が同じ' if same else '| 出力が違う・最後の行の差の最大 %.3g' % diff, '| %.1f 秒' % sec, '' if same else '| ' + ' '.join('%s %.4f→%.4f' % (k, o['result'][k], new[k]) for k in new if k != 'ledger'), flush=True)
out = opt('--out', None)
if out: json.dump({'flags': flags, 'runs': res}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
ok = len(res) == len(names) and all(r['same_output'] or r['last_line_max_relative_difference'] <= 1e-12 for r in res)
print('組み方 %s | 線: %s' % (flags, '内' if ok else '外')); sys.exit(0 if ok else 1)
