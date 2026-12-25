# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/binary-rotation/advance.py > tests/repro/p3/binary-rotation/advance.txt(横の advance.json も書き直す)
# 連星の作る空間が、遠方に対して回ると置いた時の、近点の進み ÷ 1PN の式。離心率ベクトルの一次の変わりを、1 周で足す(時間では積まない)。
# 土台: 〈主〉= 1PN の式。〈対照〉= 1PN の式に、相手の決定力だけの局所重力と、係数 4 の運びを足した列。〈前〉= 係数 10 の運びと、同じ局所重力。
# 回りの速さ = c × (係数/2) × η × h/r³ の形(渦度の半分・源の速さ)。何を中心に回すか(重心・相手)と、何を運ぶか(位置・向き)で並べる。どれを採るかは、開いている。
import json, math, os
HERE = os.path.dirname(os.path.abspath(__file__)); PI = math.pi; ZERO = (0., 0.)
dot = lambda a, b: a[0] * b[0] + a[1] * b[1]; turn = lambda v: (-v[1], v[0]); mul = lambda k, v: (k * v[0], k * v[1]); add = lambda a, b: (a[0] + b[0], a[1] + b[1])
def advance(e, change, N=4000):
    """change(r, x, w, h) = (位置の率の足し, 加速度の足し)。戻りは、近点の進み ÷ 1PN の式。"""
    h = math.sqrt(1 - e * e); total = 0
    for i in range(N):
        f = 2 * PI * (i + .5) / N; r = (1 - e * e) / (1 + e * math.cos(f)); x = (r * math.cos(f), r * math.sin(f)); w = (-math.sin(f) / h, (e + math.cos(f)) / h); dv, da = change(r, x, w, h)
        total += ((dot(w, w) - 1 / r) * dv[1] + dot(x, dv) / r ** 3 * x[1] - dot(dv, w) * w[1] + 2 * dot(w, da) * x[1] - dot(x, da) * w[1] - dot(x, w) * da[1]) * r * r / h * 2 * PI / N
    return total / e / (6 * PI / (1 - e * e))
def carry(K, eta): return lambda r, x, w, h: (mul(-K / r, w), mul(4 * (1 - 2 * eta) / r ** 4, x))
def pn(eta):
    def P(r, x, w, h):
        rd = dot(x, w) / r; A = -2 * (2 + eta) / r + (1 + 3 * eta) * dot(w, w) - 1.5 * eta * rd * rd; return ZERO, add(mul(-A / r ** 3, x), mul(2 * (2 - eta) * rd / r ** 2, w))
    return P
def rotations(K, eta):
    O = lambda c: (lambda r, h: c * K / 2 * eta * h / r ** 3); one, two = O(1), O(2)
    return {'位置だけ・重心が中心': lambda r, x, w, h: (mul(one(r, h), turn(x)), ZERO), '位置だけ・相手が中心': lambda r, x, w, h: (mul(two(r, h), turn(x)), ZERO),
            '位置と向き・重心が中心': lambda r, x, w, h: (mul(one(r, h), turn(x)), mul(one(r, h), turn(w))), '位置と向き・相手が中心': lambda r, x, w, h: (mul(two(r, h), turn(x)), mul(one(r, h), turn(w))),
            '向きだけ': lambda r, x, w, h: (ZERO, mul(one(r, h), turn(w))), '遠心力だけを弱める': lambda r, x, w, h: (ZERO, mul(-2 * one(r, h) * h / r ** 2, x))}
def wider(K, eta):
    # 並べ方を広げた 4 つ(位置だけ)。渦度の全部を使う・源の速さでなく相対の速さで数える
    O = lambda c: (lambda r, h: c * K / 2 * h / r ** 3); P = lambda g: (lambda r, x, w, h: (mul(g(r, h), turn(x)), ZERO))
    return {'渦度の全部・重心が中心': P(O(2 * eta)), '渦度の全部・相手が中心': P(O(4 * eta)), '相対の速さ・重心が中心': P(O(1 - 2 * eta)), '相対の速さ・相手が中心': P(O(1))}
SYSTEM = {'J0737−3039': (1.338185, 1.248868, .087777036, 16.897, '度/年'), 'B1534+12': (1.333, 1.3455, .2736775, 1.756, '度/年'), '水星': (1., 1.6601e-7, .20563, 42.981, '秒角/世紀')}  # 質量・離心率・1PN の進み = 文献の値・原典は未照合
out = {}
for name, (m1, m2, e, unit, u) in SYSTEM.items():
    eta = m1 * m2 / (m1 + m2) ** 2; one = advance(e, pn(eta)); base = {'前(係数 10)': (10, advance(e, carry(10, eta))), '対照(係数 4)': (4, advance(e, carry(4, eta)) + one), '主(1PN の式・回りは係数 4)': (4, one)}
    print('==', name, 'η %.6f' % eta); out[name] = dict(eta=eta, columns={})
    for lab, (K, p0) in base.items():
        slope = advance(e, lambda r, x, w, h: (mul(K * h / r ** 3, turn(x)), ZERO)); need = (p0 - 1) / -slope; R, W = ({k: p0 + advance(e, q) for k, q in f(K, eta).items()} for f in (rotations, wider))
        out[name]['columns'][lab] = dict(noRotation=p0, slopePerF=slope, neededF=need, sameAsOrbit=p0 + slope, readings=R, wider=W)
        print(lab, '| 回りなし %.5f(%.3f %s)| f あたり %.5f | 1 倍に要る f %.4f | 公転と同じ回り %.5f(%.2f)' % (p0, p0 * unit, u, slope, need, p0 + slope, (p0 + slope) * unit)); print('   ', ' '.join('%s %.5f(%.2f)' % (k, v, v * unit) for k, v in R.items()))
        if name != '水星': print('    広げた並べ方:', ' '.join('%s %.5f(%.2f)' % (k, v, v * unit) for k, v in W.items()))
    if name == '水星': print('相手の側の回りが η 倍の時の足し: 係数 4 で %.2e 秒角/世紀・係数 10 で %.2e' % (-4 / 3 * eta * unit, -10 / 3 * eta * unit))
json.dump(out, open(os.path.join(HERE, 'advance.json'), 'w'), ensure_ascii=False, indent=1)
