# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/arm-ring-counts/counts.py > tests/repro/p1/arm-ring-counts/counts.txt
# 直交する 2 本の腕と、回る環を、1 つの入力から、5 つの量で数える。波の山を、場の中で 1 つずつ運ぶ(十進 40 桁)。横の counts.json を書き直す。
#   反射 = 片道の終わりの時刻(環では半周の印)・受光 = 戻る時刻・発光 = 同じ時刻に受ける光の、発光体の時計での位相
#   (a) = 場の中で進んだ距離 ÷ (c/f1)・(b) = 区間ごとに、場の中で測った隣の山の間隔で割った和
# 90 度回す・逆に回すと符号が反転するのは、式で決まる事で、裏付けには数えない。
import json, os
from decimal import Decimal as D, getcontext
getcontext().prec = 40
HERE = os.path.dirname(os.path.abspath(__file__))
PI = D('3.1415926535897932384626433832795028841971693993751')
TINY = D('1e-12')

def cs(deg):
    """度 → (余弦, 正弦)。級数を 40 桁まで足す。"""
    x = D(deg) * PI / 180; out = []
    for start in (D(1), x):
        t = s = start; k = 1 if start == 1 and start is not x else 2
        while abs(t) > D('1e-45'):
            t = -t * x * x / (k * (k + 1)); s += t; k += 2
        out.append(s)
    return out

dot = lambda a, b: a[0] * b[0] + a[1] * b[1]
add = lambda a, b, k=1: (a[0] + k * b[0], a[1] + k * b[1])
size = lambda a: dot(a, a).sqrt()

def root(f, a, b):
    """割線法。"""
    fa, fb = f(a), f(b)
    for _ in range(60):
        if fb == fa or abs(b - a) < D('1e-36') * max(1, abs(b)): break
        a, b, fa = b, b - fb * (b - a) / (fb - fa), fb
        fb = f(b)
    return b

def arrive(P, t, W, X):
    """時刻 t に P を出た光(速さ 1)が、X + W t' で動く点に着く時刻。"""
    d = add(add(X, W, t), P, -1); A = 1 - dot(W, W); B = dot(d, W)
    return t + (B + (B * B + A * dot(d, d)).sqrt()) / A

def walk(points, t, W):
    P = add(points[0], W, t); out = [(t, P)]
    for X in points[1:]:
        t = arrive(P, t, W, X); P = add(X, W, t); out.append((t, P))
    return out

def crests(points, W, f):
    """1 本の道の (a) と (b)。2 つめの山は 1e-12 周期だけ後に出し、間隔は後で戻す。"""
    g = (1 - dot(W, W)).sqrt(); one = walk(points, D(0), W); two = walk(points, TINY / (f * g), W); a = b = D(0)
    for (t1, p1), (t2, p2), (s1, q1) in zip(one, one[1:], two):
        v = add(p2, p1, -1); L = size(v); gap = ((s1 - t1) - dot(add(q1, p1, -1), v) / L) / TINY
        a += L * f; b += L / gap
    return one, a, b

def emission(points, W, f, T=D(1000)):
    span = walk(points, D(0), W)[-1][0]
    return root(lambda x: walk(points, x, W)[-1][0] - T, T - span - 1, T - span + 1) * (1 - dot(W, W)).sqrt() * f

def difference(r):
    d = {k: r[0][k] - r[1][k] for k in r[0]}; d['emit'] = -d['emit']      # 先に出た方を正に数える
    return d

def arms(beta, deg, L=D(6), f=D(1)):
    W = (D(beta), D(0)); c, s = cs(deg); r = []
    for u in ((c, s), (-s, c)):
        pts = [(D(0), D(0)), (L * u[0], L * u[1]), (D(0), D(0))]; one, a, b = crests(pts, W, f)
        r.append(dict(reflect=one[1][0], receive=one[2][0], emit=emission(pts, W, f), a=a, b=b))
    return r, difference(r)

def ring(beta, sense, L=D(12), f=D(1), T=D(1000)):
    v = D(beta); g = (1 - v * v).sqrt(); r = []
    for d in (sense, -sense):
        t1 = root(lambda t: t - (L + d * v * t), L, L + 1); half = root(lambda t: t - (L / 2 + d * v * t), L / 2, L / 2 + 1)
        dt = TINY / (f * g); gap = (dt - d * v * dt) / TINY
        te = root(lambda x: (T - x) - (L + d * v * (T - x)), T - L, T - L - 1)
        r.append(dict(reflect=half, receive=t1, emit=te * g * f, a=t1 * f, b=t1 / gap))
    return r, difference(r)

def loop(beta, deg):
    """回さずに、一様に運ぶ、形のいびつな閉じた道(両向きの差)。"""
    c, s = cs(deg); P = [(D(x) * c - D(y) * s, D(x) * s + D(y) * c) for x, y in ((0, 0), (4, '0.3'), ('3.1', '2.2'), ('0.4', '1.7'))]
    W = (D(beta), D(0)); o = []
    for way in (P + P[:1], P[:1] + P[1:][::-1] + P[:1]):
        one, a, b = crests(way, W, D(1)); o.append((one[-1][0], emission(way, W, D(1)), a, b))
    return [float(x - y) for x, y in zip(*o)]

KEYS = ('reflect', 'receive', 'emit', 'a', 'b')
num = lambda d: {k: float('%.15g' % v) if abs(v) > D('1e-24') else 0.0 for k, v in d.items()}
show = lambda d: ' '.join('%14.9g' % num(d)[k] for k in KEYS)
if __name__ == '__main__':
    out = dict(arms={}, ring={})
    print('入力: 光の速さ 1・振動数 1・腕 6・環の周 12。列 = 反射 受光 発光の位相 (a) (b)。1e-24 より小さい差は 0 と印字')
    for b in ('0', '0.5', '-0.5', '0.0001'):
        for deg in (0, 90, 45, 30, 180):
            r, d = arms(b, deg); out['arms']['%s|%s' % (b, deg)] = dict(arm1=num(r[0]), arm2=num(r[1]), diff=num(d))
            print('腕 β %s 向き %s 度\n  腕 1 %s\n  腕 2 %s\n  差   %s' % (b, deg, show(r[0]), show(r[1]), show(d)))
    for b in ('0', '0.5', '-0.5', '0.1', '0.0001'):
        for s in (1, -1):
            r, d = ring(b, s); out['ring']['%s|%s' % (b, s)] = dict(way1=num(r[0]), way2=num(r[1]), diff=num(d))
            print('環 β %s 向き %+d\n  道 1 %s\n  道 2 %s\n  差   %s' % (b, s, show(r[0]), show(r[1]), show(d)))
    d = ring('0.1', 1, 2 * PI, D(20))[1]; out['ring_radius1_f20'] = num(d); print('環 半径 1・振動数 20・β 0.1 の差', show(d))
    out['uniform_loop'] = {'%s|%s' % (b, g): loop(b, g) for b in ('0.5', '0.1') for g in (0, 37, 90)}
    print('一様に運ぶ閉じた道の、両向きの差の最大(受光・発光・(a)・(b) の全部で) %.1e' % max(abs(x) for v in out['uniform_loop'].values() for x in v))
    q = D('0.75').sqrt(); A = 12 / D('0.75') - 12 / q
    closed = out['closed_form_beta0.5'] = dict(arm_a=float(A), arm_emit=float(A * q), ring_a=float(12 / D('0.75')), ring_b=float(24 / q ** 3), ring_emit=float(12 / q))
    print('閉じた式(β = 0.5): 腕 (a) %.12g 発光 %.12g / 環 (a) %.12g (b) %.12g 発光 %.12g' % tuple(closed.values()))
    json.dump(out, open(os.path.join(HERE, 'counts.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
