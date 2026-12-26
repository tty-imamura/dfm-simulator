# 実の気体の、理想気体からの外れに、知られたソアベの形の状態式を採る —— 温度を保って体積を 1/4 に縮めた圧力の比と、第 2・第 3 の係数
#   P = RT/(V-b) - a f(T)/[V(V+b)],  f(T) = [1 + m(1 - √(T/Tc))]²
#   a = 0.42748 (R Tc)²/Pc,  b = 0.08664 R Tc/Pc,  m = 0.480 + 1.574 ω - 0.176 ω²
# 採った式で、模型の力から出した式ではない。気体ごとに 3 つの数(臨界点の温度 Tc と圧力 Pc・偏心因子 ω)を合わせて入れる。
# 比べる列: ファンデルワールスの式・レドリッヒ–クウォンの式・粒の体積だけを引く形(半径 130 pm)・主から引き合いの項を外した計算・ω を 0 と置いた計算。
# 使い方: python3 -B tests/repro/p5/soave-form/soave.py   → 横の soave.json を書く。python の標準の道具だけ。
import json, math, os
H = os.path.dirname(os.path.abspath(__file__))
R = 8.314462618; ATM = 101325.0; NA = 6.02214076e23; T0 = 300.0
GAS = ('He', 'Ne', 'H2', 'N2', 'Ar')
# 文献の値・原典は未照合。Tc[K]・Pc[Pa]・ω
CRIT = {'He': (5.195, .2283e6, -.3835), 'Ne': (44.400, 2.6616e6, -.0355), 'H2': (33.144, 1.2964e6, -.2190), 'N2': (126.192, 3.3958e6, .0372), 'Ar': (150.687, 4.8630e6, -.0022)}
# 比べる側(文献の値・原典は未照合)。300 K の第 2 の係数 [cm³/mol]・300 K の第 3 の係数 [cm⁶/mol²]・第 2 の係数の符号が替わる温度 [K]
#   後の 2 つは、臨界点と同じライブラリの値なので、独立の出どころとは数えない
B300 = {'He': 11.80, 'Ne': 11.6, 'H2': 14.43, 'N2': -4.47, 'Ar': -15.2}
C300 = {'He': 107, 'Ne': 204, 'H2': 278, 'N2': 1410, 'Ar': 1056}
TB0 = {'He': 23.6, 'Ne': 119.3, 'H2': 106.7, 'N2': 326.3, 'Ar': 408.5}
CV = {'He': 1.5, 'Ne': 1.5, 'H2': 2.470, 'N2': 2.5, 'Ar': 1.5}   # 体積を保つ比熱 ÷ R(置いた値)
LINE = 0.2   # この比べの前に決めた線: |比 - 文献の比| ÷ |文献の比 - 1|


class Eq:
    """P = RT/(V-b) - A(T)/(V² + u b V)。u = 0 はファンデルワールス、1 はソアベとレドリッヒ–クウォン"""
    def __init__(s, b, A, u): s.b, s.A, s.u = b, A, u
    def P(s, V, T): return R * T / (V - s.b) - s.A(T) / (V * V + s.u * V * s.b)
    def B(s, T): return s.b - s.A(T) / (R * T)
    def C(s, T): return s.b ** 2 + s.u * s.b * s.A(T) / (R * T)
    def Ures(s, V, T):
        """内部のエネルギーの、理想気体からの差"""
        h = T * 1e-5; I = 1 / V if s.u == 0 else math.log(1 + s.b / V) / s.b
        return -(s.A(T) - T * (s.A(T + h) - s.A(T - h)) / (2 * h)) * I


def mfac(w): return .480 + 1.574 * w - .176 * w * w
def factor(m, Tc): return lambda T: (1 + m * (1 - math.sqrt(T / Tc))) ** 2
def soave(c):
    Tc, Pc, w = c; a = .42748 * (R * Tc) ** 2 / Pc; f = factor(mfac(w), Tc)
    return Eq(.08664 * R * Tc / Pc, lambda T: a * f(T), 1)
def soave_w0(c): return soave((c[0], c[1], 0.))
def soave_norep(c): return Eq(soave(c).b, lambda T: 0., 0)
def vdw(c): Tc, Pc, _ = c; a = 27 / 64 * (R * Tc) ** 2 / Pc; return Eq(R * Tc / 8 / Pc, lambda T: a, 0)
def rk(c): Tc, Pc, _ = c; a = .42748 * (R * Tc) ** 2 / Pc; return Eq(.08664 * R * Tc / Pc, lambda T: a * math.sqrt(Tc / T), 1)
def vol130(_): return Eq(4 * NA * 4 / 3 * math.pi * (130 * 1e-12) ** 3, lambda T: 0., 0)


def root(f, a, b):
    fa = f(a); fb = f(b)
    if fa * fb > 0: return float('nan')
    for _ in range(200):
        m = (a + b) / 2; fm = f(m)
        if fa * fm <= 0: b = m
        else: a, fa = m, fm
    return (a + b) / 2


def ratio(P, V=None, T=T0, p0=ATM):
    """温度を保って体積を 1/4 に縮めた圧力 ÷(始めの圧力の 4 倍)と、始めの体積"""
    if V is None: V = root(lambda v: P(v, T) - p0, .6 * R * T / p0, 1.6 * R * T / p0)
    return P(V / 4, T) / (4 * P(V, T)), V


def fromB(B): return lambda V, T: R * T / V * (1 + B / V)
def bzero(c): m = mfac(c[2]); return c[0] * ((1 + m) / (math.sqrt(.08664 / .42748) + m)) ** 2   # ソアベの形の、第 2 の係数の符号が替わる温度(閉じた式)


COLS = {'ソアベの形(主)': soave, '主から、引き合いの項を外した計算': soave_norep, 'ファンデルワールスの式': vdw, 'レドリッヒ–クウォンの式': rk, '粒の体積だけを引く(130 pm)': vol130, 'ソアベの形で、偏心因子を 0 と置く': soave_w0}


def main():
    out = {'about': '300 K・1 気圧から、温度を保って体積を 1/4 に縮めた圧力 ÷ 4。理想気体は 1。採った式の値で、測った圧力ではない。文献の値は、原典とは照らしていない',
           'input': {g: {'Tc_K': CRIT[g][0], 'Pc_MPa': CRIT[g][1] / 1e6, 'omega': CRIT[g][2]} for g in GAS}, 'line': LINE}
    lit = {g: ratio(fromB(B300[g] * 1e-6))[0] for g in GAS}
    out['ratio_from_literature_B'] = lit
    out['ratio'] = {}
    for n, f in COLS.items():
        out['ratio'][n] = {}
        for g in GAS:
            q = ratio(f(CRIT[g]).P)[0]
            out['ratio'][n][g] = {'ratio': q, 'deviation_over_literature': (q - 1) / (lit[g] - 1), 'miss_over_literature': abs(q - lit[g]) / abs(lit[g] - 1), 'inside_line': abs(q - lit[g]) / abs(lit[g] - 1) <= LINE}
    V13 = NA * (13e-9) ** 3
    out['coefficients'] = {}
    for g in GAS:
        e, v = soave(CRIT[g]), vdw(CRIT[g]); m = mfac(CRIT[g][2]); f = factor(m, CRIT[g][0])
        out['coefficients'][g] = {
            'b_cm3_per_mol': e.b * 1e6, 'm': m, 'factor_100_300_1000K': [f(t) for t in (100, 300, 1000)],
            'attraction_part_of_B_100_300_1000K_cm3_per_mol': [e.A(t) / (R * t) * 1e6 for t in (100, 300, 1000)],
            'B300_cm3_per_mol': e.B(300) * 1e6, 'B300_literature': B300[g],
            'B_zero_K': bzero(CRIT[g]), 'B_zero_K_vdw': 27 * CRIT[g][0] / 8, 'B_zero_K_literature': TB0[g],
            'C300_cm6_per_mol2': e.C(300) * 1e12, 'C300_over_literature': e.C(300) * 1e12 / C300[g], 'C300_over_literature_vdw': v.C(300) * 1e12 / C300[g], 'C300_literature': C300[g],
            'Tc_where_300K_changes_sign_K': 300 / bzero((1., 1., CRIT[g][2]))}
    out['from_13nm_spacing'] = {g: {'ratio': ratio(soave(CRIT[g]).P, V=V13)[0], 'from_literature_B': ratio(fromB(B300[g] * 1e-6), V=V13)[0]} for g in GAS}
    out['power_of_density'] = {}
    for g in GAS:
        q, V = ratio(soave(CRIT[g]).P); out['power_of_density'][g] = math.log((q - 1) / (ratio(soave(CRIT[g]).P, V=V13)[0] - 1)) / math.log(V13 / V)
    out['energy_kept'] = {}
    for g in GAS:
        o = {}
        for n, f in (('ソアベの形(主)', soave), ('ファンデルワールスの式', vdw)):
            e = f(CRIT[g]); V = ratio(e.P)[1]; cv = CV[g] * R; U0 = cv * T0 + e.Ures(V, T0)
            T2 = root(lambda t: cv * t + e.Ures(V / 4, t) - U0, 250, 350); o[n] = {'ratio': e.P(V / 4, T2) / (4 * ATM), 'dT_K': T2 - T0}
        out['energy_kept'][g] = o
    out['sensitivity'] = {}
    for g in GAS:
        Tc, Pc, w = CRIT[g]; o = {}
        for n, c in (('omega-0.01', (Tc, Pc, w - .01)), ('omega+0.01', (Tc, Pc, w + .01)), ('Tc-1%', (Tc * .99, Pc, w)), ('Tc+1%', (Tc * 1.01, Pc, w)), ('Pc-1%', (Tc, Pc * .99, w)), ('Pc+1%', (Tc, Pc * 1.01, w))):
            q = ratio(soave(c).P)[0]; o[n] = {'ratio': q, 'deviation_over_literature': (q - 1) / (lit[g] - 1)}
        out['sensitivity'][g] = o
    Tc, Pc, w = CRIT['N2']; edge = 300 / bzero((1., 1., w))
    V100 = root(lambda v: soave(CRIT['N2']).P(v, T0) - 100 * ATM, .6 * R * T0 / (100 * ATM), 1.6 * R * T0 / (100 * ATM))
    out['nitrogen'] = {'omega_where_300K_changes_sign': root(lambda x: bzero((Tc, Pc, x)) - 300, -.1, .3), 'Tc_edge_K': edge, 'Tc_over_edge': Tc / edge,
                       'excluded_volume_part_cm3_per_mol': soave(CRIT['N2']).b * 1e6, 'attraction_part_cm3_per_mol': -soave(CRIT['N2']).A(300) / (R * 300) * 1e6,
                       'PV_over_RT_minus_1_at_100atm_percent': 100 * (100 * ATM * V100 / (R * T0) - 1), 'same_from_literature_percent': 0.56}
    json.dump(out, open(os.path.join(H, 'soave.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('ソアベの形: ' + '・'.join('%s %.4f(文献の係数から %.4f)' % (g, out['ratio']['ソアベの形(主)'][g]['ratio'], lit[g]) for g in GAS))


if __name__ == '__main__': main()
