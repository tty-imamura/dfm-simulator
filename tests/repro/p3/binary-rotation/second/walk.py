# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/binary-rotation/second/walk.py > tests/repro/p3/binary-rotation/second/walk.txt(横の walk.json も書き直す)
# 別の書き方。2 つの天体を別々に、時間で積む(G = M = 1・4 段の積み方・1 周 1600 歩・5 周)。1/c² を 2 通り走らせて 0 へ延ばし、回りの在り無しでの、近点の比と、周期と長半径の係数 k を読む。
# 土台: 〈主〉= 1PN の式(2 体それぞれの加速度・調和座標)。〈対照〉= それに、係数 4 の運びと、相手の決定力だけの局所重力を足した列。回りの係数は 4。J0737−3039 の質量比と離心率。
import json, math, os
from concurrent.futures import ProcessPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); PI = math.pi; ETA, ECC = .249702, .087777036; K = 4
def run(ep, base, mode, share, N=5, ns=1600):
    m2 = .5 * (1 - math.sqrt(1 - 4 * ETA)); m1 = 1 - m2; carry = base == '対照'
    def rhs(y):
        X1, Y1, X2, Y2, a1, b1, a2, b2 = y; X = X1 - X2; Y = Y1 - Y2; r2 = X * X + Y * Y; r = math.sqrt(r2); u = a1 - a2; w = b1 - b2; U1 = ep * m2 / r; U2 = ep * m1 / r
        q = K if carry else 0; F1 = (math.exp(-4 * U1) if carry else 1) / r ** 3; F2 = (math.exp(-4 * U2) if carry else 1) / r ** 3
        vx1 = a1 - q * U1 * u; vy1 = b1 - q * U1 * w; vx2 = a2 + q * U2 * u; vy2 = b2 + q * U2 * w; ax1 = -m2 * X * F1; ay1 = -m2 * Y * F1; ax2 = m1 * X * F2; ay2 = m1 * Y * F2
        v11 = a1 * a1 + b1 * b1; v22 = a2 * a2 + b2 * b2; v12 = a1 * a2 + b1 * b2; n1 = (X * a1 + Y * b1) / r; n2 = (X * a2 + Y * b2) / r
        A = v11 + 2 * v22 - 4 * v12 - 1.5 * n2 * n2 - 5 * m1 / r - 4 * m2 / r; C = 4 * n1 - 3 * n2; ax1 += ep * m2 / r2 * (-X / r * A + C * u); ay1 += ep * m2 / r2 * (-Y / r * A + C * w)
        A = v22 + 2 * v11 - 4 * v12 - 1.5 * n1 * n1 - 5 * m2 / r - 4 * m1 / r; C = 4 * n2 - 3 * n1; ax2 += ep * m1 / r2 * (X / r * A + C * u); ay2 += ep * m1 / r2 * (Y / r * A + C * w)
        if mode == '割合':
            s = (X * w - Y * u) / r2; vx1 -= K * U1 * share * s * Y; vy1 += K * U1 * share * s * X; vx2 += K * U2 * share * s * Y; vy2 -= K * U2 * share * s * X
        elif mode:
            O1 = K / 2 * ep * m2 * (-(X * b2 - Y * a2)) / r ** 3; O2 = K / 2 * ep * m1 * (X * b1 - Y * a1) / r ** 3
            if '重心' in mode: vx1 -= O1 * Y1; vy1 += O1 * X1; vx2 -= O2 * Y2; vy2 += O2 * X2
            if '相手' in mode: vx1 -= O1 * Y; vy1 += O1 * X; vx2 += O2 * Y; vy2 -= O2 * X
            if '向き' in mode: ax1 -= O1 * b1; ay1 += O1 * a1; ax2 -= O2 * b2; ay2 += O2 * a2
        return vx1, vy1, vx2, vy2, ax1, ay1, ax2, ay2
    r0 = 1 - ECC; v0 = math.sqrt((1 + ECC) / (1 - ECC)); y = [m2 * r0, 0, -m1 * r0, 0, 0, m2 * v0, 0, -m1 * v0]; h = 2 * PI / ns
    def rate(y): q = rhs(y); return (y[0] - y[2]) * (q[0] - q[2]) + (y[1] - y[3]) * (q[1] - q[3])
    def step(y, h):
        a = rhs(y); b = rhs([p + h / 2 * k for p, k in zip(y, a)]); c = rhs([p + h / 2 * k for p, k in zip(y, b)]); d = rhs([p + h * k for p, k in zip(y, c)]); return [p + h / 6 * (q + 2 * s + 2 * t + z) for p, q, s, t, z in zip(y, a, b, c, d)]
    near = []; far = []; t = 0; last = None
    for k in range(int((N + .8) * ns)):
        z = step(y, h); now = rate(z)
        if last is not None and k > ns / 8 and last * now < 0:
            lo, hi, gl, gh = 0, h, last, now
            for _ in range(8):
                mi = lo - gl * (hi - lo) / (gh - gl); gm = rate(step(y, mi))
                if abs(gm) < 1e-17: break
                if gm * gl > 0: lo, gl = mi, gm
                else: hi, gh = mi, gm
            q = step(y, mi); X = q[0] - q[2]; Y = q[1] - q[3]; (near if last < 0 else far).append((t + mi, math.hypot(X, Y), math.atan2(Y, X)))
        y = z; last = now; t += h
    n = len(near) - 1; T = (near[-1][0] - near[0][0]) / n; w = near[-1][2] - near[0][2]; w -= 2 * PI * round(w / 2 / PI); w /= n
    a = (sum(p[1] for p in near) / len(near) + sum(p[1] for p in far) / len(far)) / 2; return w, a, (2 * PI + w) ** 2 / T ** 2 * a ** 3 - 1
def measure(q, E=2e-6):
    base, mode, share = q; z = run(0, base, None, 0); R = []
    for ep in (E, 2 * E): v = run(ep, base, mode, share); R.append(((v[0] - z[0]) / (6 * PI * ep / (v[1] * (1 - ECC ** 2))), (v[2] - z[2]) / (ep / v[1])))
    return 2 * R[0][0] - R[1][0], 2 * R[0][1] - R[1][1]
ROWS = [(b, m, f) for b in ('主', '対照') for m, f in ((None, 0), ('割合', ETA), ('割合', 1.), ('重心', 0), ('相手', 0), ('重心+向き', 0), ('相手+向き', 0), ('向き', 0))]
NAME = {None: '回りなし', '重心': '位置だけ・重心が中心', '相手': '位置だけ・相手が中心', '重心+向き': '位置と向き・重心が中心', '相手+向き': '位置と向き・相手が中心', '向き': '向きだけ'}
if __name__ == '__main__':
    with ProcessPoolExecutor(2) as pool: got = list(pool.map(measure, ROWS))
    out = []; print('土台 | 回り | 近点 ÷ 1PN の式 | 周期と長半径の係数 k')
    for (b, m, f), (p, k) in zip(ROWS, got): lab = NAME.get(m) or '割合 f = %.4f(相手が中心)' % f; out.append(dict(base=b, rotation=lab, advance=p, k=k)); print('%s | %s | %.5f | %.4f' % (b, lab, p, k))
    json.dump(out, open(os.path.join(HERE, 'walk.json'), 'w'), ensure_ascii=False, indent=1)
