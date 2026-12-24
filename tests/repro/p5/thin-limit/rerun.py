# thin_limit.cpp を組み、runs.jsonl の中の代表の 3 点を走らせ直して、記録と比べる。
# 使い方: python3 tests/repro/p5/thin-limit/rerun.py [--flags "-O2"] [--names 名,名 | --names all] [--keep 出力を残す階] [--out 書き出す JSON]
#   --names all --keep <階> の後に、analyze.py <階>/fixed <JSON>・analyze.py <階>/recal <JSON> で、2 つの要約が作り直せる。
# 走らせる前に決めた 3 点: 粒の長さ 0・戻る道 0.3・範囲 2.8 の定常/同じ箱で、I を同じ範囲で取り直した(3.8633)断熱の圧縮/間隔 30R・戻る道 0.1 の横の波。どれも種 1。
#   = 主に読む量(PV/U・断熱の指数・粘り)ごとに 1 本。
# 走らせる前に決めた線: 同じ組み方(下の FLAGS)で、標準出力の全部(sha256)が同じ。違えば、最後の行の数の相対の差を並べる(線は 1e-12)。
# ほかの組み方(--flags)は、粒の道が乱れて別れるので、線を置かず、差を並べるだけ。
import hashlib, json, os, shlex, subprocess, sys, tempfile, time
H = os.path.dirname(os.path.abspath(__file__)); FLAGS = '-O3 -march=native -ffast-math'
PICK = ('E_g.3_ainf_c2.8_s1', 'A_g.3_ainf_c2.8_I3.8633_s1', 'B_g.1_a30_s1')
def opt(n, d): return sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
flags = opt('--flags', FLAGS); keep = opt('--keep', None); names = opt('--names', None)
rows = [json.loads(l) for l in open(os.path.join(H, 'runs.jsonl'), encoding='utf-8')]
names = PICK if names is None else [o['name'] for o in rows] if names == 'all' else names.split(',')
res = []
with tempfile.TemporaryDirectory() as W:
    exe = os.path.join(W, 'thin_limit')
    subprocess.run(['g++', *shlex.split(flags), os.path.join(H, 'thin_limit.cpp'), '-o', exe], check=True)
    for o in rows:
        if o['name'] not in names: continue
        t = time.time(); q = subprocess.run([exe, *o['args']], capture_output=True, check=True); sec = time.time() - t
        if keep:
            d = os.path.join(keep, o['set']); os.makedirs(d, exist_ok=True)
            open(os.path.join(d, o['name'] + '.dat'), 'wb').write(q.stdout); open(os.path.join(d, o['name'] + '.err'), 'wb').write(q.stderr)
        same = hashlib.sha256(q.stdout).hexdigest() == o['stdout_sha256']
        last = [float(x) for x in q.stdout.decode().rstrip().split('\n')[-1].split()]
        diff = max(0.0 if a == b else abs(a - b) / max(abs(a), abs(b)) for a, b in zip(o['last'], last))
        res.append({'name': o['name'], 'sec': round(sec, 1), 'same_output': same, 'last_line_max_relative_difference': diff, 'last': last})
        print(o['name'], *o['args'], '| 出力の全部が同じ' if same else '| 出力が違う・最後の行の差の最大 %.3g' % diff, '| %.1f 秒' % sec, flush=True)
out = opt('--out', None)
if out: json.dump({'flags': flags, 'runs': res}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
ok = len(res) == len(names) and all(r['same_output'] or r['last_line_max_relative_difference'] <= 1e-12 for r in res)
print('組み方 %s | 線: %s' % (flags, '内' if ok else '外')); sys.exit(0 if ok else 1)
