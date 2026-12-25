# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/binary-rotation/spin.py > tests/repro/p3/binary-rotation/spin.txt(横の spin.json も書き直す)
# 比べる列。2 つの星の自転の流れが、部分の回転ごと、距離に反比例して届くと置いた時の、二重パルサーの軌道。採った形ではない。
# 位置だけを運び、流れの速さが距離に依らない時、E と C =(公転の勢い)+ k r が保たれ、道は、質量が 1 + kC 倍のケプラーの楕円に成る(k = 流れの速さ ÷ 公転の速さ)。
# 閉じた式と、時間で積んだ数を並べる。星の自転・質量は、文献の値・原典は未照合。
import json, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
G, c, MS = 6.674e-11, 299792458., 1.98847e30; m1, m2 = 1.338185, 1.248868; Pb, e = 8834.53472328, .087777036; s1, s2 = 2 * math.pi / .022699, 2 * math.pi / 2.7735; n = 2 * math.pi / Pb; a = (G * (m1 + m2) * MS / n ** 2) ** (1 / 3); g = math.sqrt(1 - e * e)
def rhs(y, k): x, z, u, w = y; r = math.hypot(x, z); q = k / r; return (u - q * z, w + q * x, -x / r ** 3, -z / r ** 3)
def step(y, h, k):
    A = rhs(y, k); B = rhs([p + h / 2 * q for p, q in zip(y, A)], k); C = rhs([p + h / 2 * q for p, q in zip(y, B)], k); D = rhs([p + h * q for p, q in zip(y, C)], k); return [p + h / 6 * (q + 2 * r + 2 * s + t) for p, q, r, s, t in zip(y, A, B, C, D)]
def seen(k, side, N=8000, orbits=3):
    """始めから 3 周。戻り: 見える質量の倍率 = 長半径³ × (2π ÷ 周期)²(近点から近点まで)。side = −1 近点から・+1 遠点から。"""
    r0 = 1 + side * e; y = [r0, 0., 0., g / r0]; h = 2 * math.pi / N; dot = lambda y: y[0] * y[2] + y[1] * y[3]; near = []; far = []; t = 0.; last = 0.; start = True
    while len(near) < orbits + 1 or len(far) < orbits:
        z = step(y, h, k); now = dot(z)
        if last * now < 0 and not start:
            lo, hi = 0., h
            for _ in range(50):
                m = (lo + hi) / 2
                if dot(step(y, m, k)) * last > 0: lo = m
                else: hi = m
            q = step(y, lo, k); (near if last < 0 else far).append((t + lo, math.hypot(q[0], q[1])))
        start = False; y = z; last = now; t += h
    T = (near[orbits][0] - near[0][0]) / orbits; A = (near[orbits][1] + far[orbits - 1][1]) / 2; return A ** 3 * (2 * math.pi / T) ** 2
out = []
for K in (10, 4):
    k = K * G * MS * (m1 * s1 + m2 * s2) / (c * c * a) / n; x = 1.
    for _ in range(300): x = (1 + k * g * x * x) ** (1 / 3)
    d = 1.
    for _ in range(300): d = (1 + k * d * d) ** (1 / 3)
    form = [1 + k * (g + k * (1 - e)), 1 + k * (g + k * (1 + e))]; got = [seen(k, -1), seen(k, 1)]
    out.append(dict(coefficient=K, flowOverOrbit=k, distanceCircle=d, distanceEccentric=x, massFormula=form, massIntegrated=got))
    print('係数 %d | 流れ ÷ 公転 %.4g | 周期を留めた時の距離 円の式 %.4f 離心率入り %.4f 倍 | 見える質量 式 近点から %.4f 遠点から %.4f・積んだ数 %.4f %.4f' % (K, k, d, x, *form, *got))
json.dump(out, open(os.path.join(HERE, 'spin.json'), 'w'), ensure_ascii=False, indent=1)
