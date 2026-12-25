# soave.py と同じ問いを、別の書き方で数える: 体積は 3 次式の根(numpy)・第 3 の係数は薄い 2 点からの延ばし・内部のエネルギーは数の積分。
# 入れる数(臨界点・偏心因子)と比べる側の値は、soave.py と同じ物なので、入れた値の正しさは見ていない。
# 使い方: python3 -B tests/repro/p5/soave-form/second/cubic.py   → 横の cubic.json を書く。
import json, os, sys
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(H))
from soave import CRIT, B300, C300, CV, GAS
R = 8.314462618; ATM = 101325.0


def par(c, kind='soave'):
    Tc, Pc, w = c
    if kind == 'vdw': return 27 * (R * Tc) ** 2 / 64 / Pc, R * Tc / 8 / Pc, lambda T: 1.0
    a = .42748 * (R * Tc) ** 2 / Pc; b = .08664 * R * Tc / Pc
    if kind == 'rk': return a, b, lambda T: (Tc / T) ** .5
    m = .480 + 1.574 * w - .176 * w ** 2
    return a, b, lambda T: (1 + m * (1 - (T / Tc) ** .5)) ** 2


def press(V, T, p, kind): a, b, f = p; return R * T / (V - b) - a * f(T) / (V * V if kind == 'vdw' else V * (V + b))
def vol(P, T, p, kind):
    """Z = PV/RT の 3 次式の、いちばん大きい実の根"""
    a, b, f = p; A = a * f(T) * P / (R * T) ** 2; B = b * P / R / T
    z = np.roots([1, -(1 + B), A, -A * B] if kind == 'vdw' else [1, -1, A - B - B * B, -A * B]); z = z[abs(z.imag) < 1e-9].real
    return z.max() * R * T / P
def ratio(p, kind, T=300., P=ATM): return press(vol(P, T, p, kind) / 4, T, p, kind) / P / 4
def litratio(B, T=300., P=ATM): B = B * 1e-6; V = (1 + np.sqrt(1 + 4 * B * P / R / T)) / 2 * R * T / P; return (1 + 4 * B / V) / (1 + B / V)
def Bv(T, p): return (p[1] - p[0] * p[2](T) / R / T) * 1e6
def bisect(f, lo, hi):
    s = np.sign(f(lo))
    for _ in range(100):
        c = (lo + hi) / 2
        if np.sign(f(c)) == s: lo = c
        else: hi = c
    return (lo + hi) / 2
def Udep(V, T, p, kind, n=4000):
    u = (np.arange(n) + .5) / n / V; v = 1 / u; h = .01
    g = T * (press(v, T + h, p, kind) - press(v, T - h, p, kind)) / (2 * h) - press(v, T, p, kind)
    return -np.sum(g * v * v) / n / V


out = {}
for g in GAS:
    lit = litratio(B300[g]); o = {'ratio_from_literature_B': float(lit)}
    for kind in ('soave', 'vdw', 'rk'):
        q = ratio(par(CRIT[g], kind), kind); o[kind] = {'ratio': float(q), 'deviation_over_literature': float((q - 1) / (lit - 1))}
    for kind in ('soave', 'vdw'):
        p = par(CRIT[g], kind); V = np.array([.02, .04])
        y = [((press(v, 300., p, kind) * v / R / 300 - 1) * v - Bv(300., p) * 1e-6) * v for v in V]; C = (2 * y[1] - y[0]) * 1e12
        V1 = vol(ATM, 300., p, kind); cv = CV[g]; U0 = cv * R * 300 + Udep(V1, 300., p, kind)
        T2 = bisect(lambda T: cv * R * T + Udep(V1 / 4, T, p, kind) - U0, 290., 310.)
        o[kind].update(B_zero_K=float(bisect(lambda T: Bv(T, p), 5, 480 if g == 'Ne' and kind == 'soave' else 900)), B300_cm3_per_mol=float(Bv(300., p)), C300_cm6_per_mol2=float(C), C300_over_literature=float(C / C300[g]), energy_kept_ratio=float(press(V1 / 4, T2, p, kind) / 4 / ATM))
    out[g] = o
json.dump(out, open(os.path.join(H, 'cubic.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('3 次式の根: ' + '・'.join('%s %.5f' % (g, out[g]['soave']['ratio']) for g in GAS))
