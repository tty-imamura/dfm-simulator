# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/two-body/coef4.py > tests/repro/p3/two-body/coef4.txt(横の coef4.json も書き直す)
# 引きずりの係数を 10 から 4 に替えた時の、2 体の近点の比 p(1PN の式 = 1)と、周期と長半径の係数 k。規則そのものの積分と、閉じた式を並べる。
# 積分の台本は mercury-coefficients/twobody_kc.c(gcc で一時の階に組む)。係数 10 の列は、同じ台本で前の数に戻る事を見る為に置いた。
# 〈試験粒子の 1PN と同じ組〉の行が 1 に成るのは、その係数を置いた事から出る。確かめに数えない。質量比が 0 でない時の k は、1PN の式と η だけ違う。
import json, os, subprocess, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
EXE = os.path.join(tempfile.mkdtemp(), 'tb')
subprocess.run(['gcc', '-O2', '-o', EXE, os.path.join(HERE, '../mercury-coefficients/twobody_kc.c'), '-lm'], check=True)
# 名・置き方(0 = 相手の決定力だけ・1 = 2 つの和)・運びの係数・局所重力の係数・速さの 2 乗の係数
COLUMNS = [('係数 10・局所重力 相手だけ', 0, 10, 4, 0), ('係数 10・局所重力 和', 1, 10, 4, 0), ('係数 4・運びだけ', 0, 4, 0, 0),
           ('係数 4・局所重力 相手だけ', 0, 4, 4, 0), ('係数 4・局所重力 和', 1, 4, 4, 0), ('係数 4・試験粒子の 1PN と同じ組', 1, 4, 0, 1)]
def form(t, q, C, mu, eta, e):
    c = C * (1 - 2 * eta) if t == 0 else C; p = (-(q + c) + 2 * q + 2 * mu) / 6
    return p, 6 * p / (1 - e * e) - (2 * q + mu)
keys = [(n, t, q, C, mu, mr, e) for n, t, q, C, mu in COLUMNS for mr in (0., .1, 1 / 3, 1.) for e in (.2, .5)]
text = '\n'.join(f'{t} {q!r} {C!r} {mu!r} 0.0 {mr!r} {e!r}' for _, t, q, C, mu, mr, e in keys)
got = [tuple(map(float, l.split())) for l in subprocess.run([EXE], input=text, text=True, capture_output=True, check=True).stdout.splitlines() if l]
rows = []; worst = [0, 0]
print('列 | 質量比 | 離心率 | 近点の比 p 積分(式) | k 積分(式)')
for (n, t, q, C, mu, mr, e), (p, k) in zip(keys, got):
    eta = mr / (1 + mr) ** 2; fp, fk = form(t, q, C, mu, eta, e)
    worst = [max(worst[0], abs(p - fp)), max(worst[1], abs(k - fk))]
    rows.append(dict(column=n, massRatio=mr, e=e, p=p, pFormula=fp, k=k, kFormula=fk)); print(f'{n} | {mr:.4f} | {e} | {p:.5f} ({fp:.5f}) | {k:.4f} ({fk:.4f})')
print('式と積分の最大の差: 近点 %.1e・k %.1e' % tuple(worst))
json.dump(dict(rows=rows, maxDiff=worst), open(os.path.join(HERE, 'coef4.json'), 'w'), ensure_ascii=False, indent=1)
