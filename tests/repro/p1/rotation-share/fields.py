# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p1/rotation-share/fields.py > tests/repro/p1/rotation-share/fields.txt
# (A) 重みの平均で、地球の自転が占める割合。(B) 地面に固定した 2 本の腕の差 ÷ 文献の限界。(C) 空間を 1 つの速度の場 u = q(r) Ω×r と置く時の、腕・環・日周の像・地球を一周する信号。(D) 軸のまわりの 1/ρ の流れ。
# 横の fields.json を書き直す。質量・距離・密度・限界は、文献の値・原典は未照合。
import json, os
import numpy as np
from math import pi, sqrt, radians, cos, sin
HERE = os.path.dirname(os.path.abspath(__file__))
OM = 7.292115e-5; R = 6371008.8; RQ = 6378137.; C = 299792458.; GN = 6.6743e-11
OUT = {}

print('(A) 源ごとの、重みの大きさ(質量 ÷ 距離^n。kg/m^n)')
SRC = dict(地球=(5.972e24, R), 月=(7.342e22, 3.844e8), 太陽=(1.98841e30, 1.495979e11), 銀河=(2e41, 2.5e20))
for n in (1, 2):
    w = OUT['weights_n%d' % n] = {k: m / r ** n for k, (m, r) in SRC.items()}
    print('  n = %d ' % n, '・'.join('%s %.3e' % z for z in w.items()))
RHO, RH = 2.7e-27, 1.32e26                                  # 遠方の宇宙: 止まった一様な球の密度と半径
F1, F2 = 2 * pi * RHO * RH ** 2, 4 * pi * RHO * RH
OUT['far'] = dict(n1=F1, n2=F2, c2_over_G=C * C / GN); print('  遠方の宇宙(密度 2.7e-27・半径 1.32e26 m): n = 1 で %.2e・n = 2 で %.2e。c²/G = %.2e' % (F1, F2, C * C / GN))
e1, m1, s1, g1 = OUT['weights_n1'].values(); acc = 0
for name, tot in (('地球・太陽・月まで', e1 + s1 + m1), ('+ 銀河', e1 + s1 + m1 + g1), ('+ 遠方の宇宙', e1 + s1 + m1 + g1 + F1), ('和を c²/G と置く', C * C / GN)):
    k = e1 / tot; OUT['share_n1|' + name] = k
    print('  n = 1 %s: 地球の自転の割合 %.3e・環の読み ÷ 満額 %.6f・1925 年の環 %.4f 縞(観測との差は、書かれた幅の %.1f 倍)' % (name, k, 1 - k, .2363 * (1 - k), (.2363 * (1 - k) - .230) / .005))
e2 = 5.972e24 / R ** 2; s2 = 1.98841e30 / 1.495979e11 ** 2; m2 = 7.342e22 / 3.844e8 ** 2
OUT['n2'] = dict(earth=e2 / (e2 + s2 + m2), leftover=s2 / (e2 + s2 + m2) * 29784.7, far=F2 / e2)
print('  n = 2: 地球の割合 %.5f・太陽の側が残す速さ %.2f m/s・遠方の宇宙 ÷ 地球 %.1e' % tuple(OUT['n2'].values()))

LAYERS = [(0, 1221.5, 12.9), (1221.5, 3480, 10.9), (3480, 5701, 4.9), (5701, 6346.6, 3.65), (6346.6, 6371, 2.75)]
def share(r, layers=LAYERS, N=40000):
    """地球を要素ごとに 質量 ÷ 距離² で足した時、半径 r で、空間が自転に付いて回る割合 q。要素は進むだけ(回転はしない)。"""
    A = B = 0
    for a0, a1, d in layers:
        a = (np.arange(N) + .5) / N * (a1 - a0) * 1e3 + a0 * 1e3; h = (a1 - a0) * 1e3 / N
        I0 = np.log((r + a) ** 2 / np.maximum((r - a) ** 2, 1e-6)) / (2 * r * a); I1 = ((r * r + a * a) * I0 - 2) / (2 * r * a)
        A += np.sum(d * a ** 3 * I1) * h; B += np.sum(d * a ** 2 * I0) * h
    return float(A / B / r), float(B * 2 * pi * 1e3)

print('(B) 地面に固定した腕。緯度の所の、地面の速さ v')
ZZ = 2 / 3 * (OM * RQ / C) ** 2; OUT['ZZ'] = ZZ; print('  自転の分の係数 (2/3)(ΩR/c)² = %.4e' % ZZ)
qu = share(6371e3 + 1, [(0, 6371, 5.5)])[0]; q2, w = share(6371e3 + 1); OUT.update(q_uniform=qu, q_layers=q2)
print('  要素ごとの q(地面): 一様な球 %.4f・5 層の球 %.4f(要素の和 ÷ 1 点の M/R² = %.3f)' % (qu, q2, w / (5.972e24 / 6371e3 ** 2)))
for h in (1e2, 1e4, 4e5, 2.02e7):
    OUT['q_layers|%g' % h] = share(6371e3 + h)[0]; print('    高さ %.0e m: 5 層 %.4f' % (h, OUT['q_layers|%g' % h]))
SITES = [('ベルリン(2005 年の限界)', 52.5, 1.23e-14), ('デュッセルドルフ(2008 年)', 51.2, 5.6e-15), ('パース(2009 年の値を当てる)', -31.95, 1.2e-16), ('ベルリン(2009 年のもう 1 つの値)', 52.5, 3.5e-17), ('武漢(2021 年)', 30.5, 1.37e-16)]
for nm, la, lim in SITES:
    v = OM * R * cos(radians(la)); ok = v * sqrt(lim / ZZ)
    r = OUT['arm|' + nm] = dict(v=v, diff=.5 * (v / C) ** 2, q0=ZZ / lim, q_layers=ZZ * (1 - q2) ** 2 / lim, allowed=ok, island_km=ok / (OM * abs(sin(radians(la)))) / 1e3)
    print('  %s 限界 %.3g: v %.1f m/s・東西と南北の差 %.2e・限界の何倍か q=0 で %.3g/要素ごとの q で %.3g・残って良い速さ %.2f m/s・渦 0 の島の半径 %.0f km まで' % (nm, lim, *r.values()))

print('(C) 1 つの速度の場 u = q(r) Ω×r。環は水平の物と、立てた東西の物(高さ 10 m で、上下 5 m の差。立てた環の値は、読む高さで動く)')
def standing(f, r=6371e3 + 10, d=5.): return 1 - ((r + d) ** 2 * f(r + d) - (r - d) ** 2 * f(r - d)) / (2 * d) / r / 2
def around(f, sites=((40., 0.), (35., 120.), (50., 240.)), rs=2.656e7):
    """地面 3 点と衛星 3 つを交互に結ぶ一周。(読む q, 満額 ns)"""
    Rg = 6371e3; pts = []
    at = lambda r, la, lo: r * np.array([cos(la) * cos(lo), cos(la) * sin(lo), sin(la)])
    for i in range(3):
        la, lo = map(radians, sites[i]); pts.append(at(Rg, la, lo)); pts.append(at(rs, radians((sites[i][0] + sites[(i + 1) % 3][0]) / 2), radians(sites[i][1] + 60)))
    full = part = 0; rr = np.linspace(Rg * .6, rs, 400); ff = np.array([f(max(x, Rg + 1)) for x in rr])
    for a, b in zip(pts, pts[1:] + pts[:1]):
        t = (np.arange(4000) + .5) / 4000; x = a + (b - a) * t[:, None]; r = np.linalg.norm(x, axis=1); d = (b - a) / 4000
        s = (OM * np.stack([-x[:, 1], x[:, 0], 0 * r], 1) * d).sum(1); full += s.sum(); part += (s * np.interp(r, rr, ff)).sum()
    return float(part / full), float(full / C ** 2 * 1e9)
FIELDS = {'付いて回らない(q = 0)': lambda r: 0., '要素ごと・質量 ÷ 距離²(5 層)': lambda r: share(r, N=6000)[0], '外へ 1/r で落ちる': lambda r: (6371e3 / r) ** 2, '外へ 1/r² で落ちる': lambda r: (6371e3 / r) ** 3, '地面ごと回る(q = 1)': lambda r: 1.}
for nm, f in FIELDS.items():
    q = f(6371e3 + 1); l, ns = around(f); o = OUT['field|' + nm] = dict(q=q, arm2005=ZZ * (1 - q) ** 2 / 1.23e-14, arm2009=ZZ * (1 - q) ** 2 / 1.2e-16, ring=1 - q, ring_standing=standing(f), fringe1925=.2363 * (1 - q), around=l)
    print('  %s: 地面の q %.4f・腕 ÷ 2005 年の限界 %.3g・÷ 2009 年の限界 %.3g・水平の環と日周の像 ÷ 満額 %.4f・立てた環 %.4f・1925 年 %.4f 縞(%.1f 幅)・一周の信号で読む q %.4f' % (nm, q, o['arm2005'], o['arm2009'], 1 - q, o['ring_standing'], o['fringe1925'], (o['fringe1925'] - .23) / .005, l))
OUT['around_full_ns'] = ns; print('  一周の信号の満額 %.1f ns' % ns)

print('(D) 自転の軸のまわりの流れ u = k Ω R² ÷ (軸からの距離)。緯度ごとに合う k = cos² 緯度')
print('  ' + '・'.join('%s %.3f' % (nm, cos(radians(la)) ** 2) for nm, la, _ in SITES))
ls = [(cos(radians(la)), lim) for _, la, lim in SITES]; best = min((max(ZZ * (1 - k / cc ** 2) ** 2 / L for cc, L in ls), k) for k in np.linspace(0, 1, 2001))
OUT['axis_flow'] = dict(k=float(best[1]), worst=float(best[0])); print('  1 つの k で最も良い所(k = %.3f)でも、限界の %.3g 倍が残る' % (best[1], best[0]))
json.dump(OUT, open(os.path.join(HERE, 'fields.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
