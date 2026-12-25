# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p1/annual-clock/clocks.py > tests/repro/p1/annual-clock/clocks.txt
# 時計の速さの、運動の分(v²/2c²)を、どの空間に対して数えるか。地球の公転の楕円で 1 年に 1 回揺れる分・緯度の違う地面の時計・東西へ運んだ時計・測位の衛星。
#   甲 = その場所の空間に対して数える(空間に止まった時計は、運動の分が 0)
#   甲′ = 甲に、空間から空間への継ぎ目の時刻(−V·x/c²)も足す
#   乙 = 地球の中心(年の揺れでは太陽)の側で数える
# 横の clocks.json を書き直す。測りと重力の値は、文献の値・原典は未照合。
import json, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
C = 299792458.; GM = 3.986004418e14; OM = 7.292115e-5; A = 6378137.; B = 6356752.3142; DAY = 86400e9; OUT = {}
print('(1) 1 年に 1 回の揺れ(楕円の軌道・離心率 0.0167086)。半幅[ms]。遠くの脈を打つ星の時計と比べる形')
e = .0167086; AU = 1.495978707e11; GS = 1.32712440018e20; n = np.sqrt(GS / AU ** 3); E = np.linspace(0, 2 * np.pi, 20001); T = (E - e * np.sin(E)) / n
r = AU * (1 - e * np.cos(E)); x, y = AU * (np.cos(E) - e), AU * np.sqrt(1 - e * e) * np.sin(E); Ed = n / (1 - e * np.cos(E)); vx, vy = -AU * np.sin(E) * Ed, AU * np.sqrt(1 - e * e) * np.cos(E) * Ed
def swing(rate):
    s = np.concatenate([[0], np.cumsum((rate[1:] + rate[:-1]) / 2 * np.diff(T))]); s -= s[-1] * T / T[-1]; return (s.max() - s.min()) / 2 * 1e3, s
g, _ = swing(-GS / r / C ** 2); k, sk = swing(-(vx ** 2 + vy ** 2) / 2 / C ** 2); J = -(x * vx + y * vy) / C ** 2; d = sk - J; left = np.abs(d - d.mean()).max() * 1e3
OUT['annual_ms'] = dict(gravity=g, motion=k, seam=(J.max() - J.min()) / 2 * 1e3, closed=e * np.sqrt(GS * AU) / C ** 2 * 1e3, left='below 1e-8' if left < 1e-8 else left, light_km=k * 1e-6 * C, arcsec=k * 1e-3 * C / AU * 206264.8)
o = OUT['annual_ms']; print('  重力の分 %.4f・運動の分 %.4f・継ぎ目の時刻 −V·x/c²(原点 = 太陽)%.4f・式 e√(GM a)/c² = %.4f・運動の分 − 継ぎ目の残り 1e-8 未満: %s' % (g, k, o['seam'], o['closed'], 'はい' if left < 1e-8 else 'いいえ'))
print('  時刻のずれの原点が地球と一緒に動く(甲): 運動の分 %.3f ms が欠ける。光の道で %.0f km = 1 天文単位の上の角 %.3f 秒角' % (k, o['light_km'], o['arcsec']))
print('  継ぎ目の時刻(原点 = 太陽)は、この欠けと丁度同じ大きさで、余りではなく、要る物')
print('(2) 緯度の違う地面の時計(回る楕円体の上。極との差 ns/日)')
def potential(lat):
    be = np.arctan(B / A * np.tan(lat)); X, Z = A * np.cos(be), B * np.sin(be); q = np.hypot(X, Z); s = Z / q
    P2, P4, P6 = (3 * s ** 2 - 1) / 2, (35 * s ** 4 - 30 * s ** 2 + 3) / 8, (231 * s ** 6 - 315 * s ** 4 + 105 * s ** 2 - 5) / 16
    return GM / q * (1 - 1.08263e-3 * (A / q) ** 2 * P2 + 2.37091e-6 * (A / q) ** 4 * P4 - 6.08347e-9 * (A / q) ** 6 * P6), (OM * X) ** 2 / 2
v0 = potential(np.pi / 2 - 1e-9)[0]
for l in (0, 15, 30.5, 38.8, 45, 48.84, 52.3, 60, 75):
    v, m = potential(np.radians(l)); a, b = -(v - v0) / C ** 2 * DAY, -m / C ** 2 * DAY; OUT['latitude|%g' % l] = [a, b, 'below 1e-4' if abs(a + b) < 1e-4 else a + b]
    print('  緯度 %5.2f 度: 重力の分 %+8.3f・甲の計 %+8.3f(相対 %.2e)・乙の計 %s' % (l, a, a, a / DAY, '1e-4 未満' if abs(a + b) < 1e-4 else '%+.4f' % (a + b)))
OUT['two_labs'] = (potential(np.radians(52.3))[0] - potential(np.radians(48.84))[0]) / C ** 2; print('  甲の、緯度 48.84 度と 52.30 度の差(相対)%.3e' % OUT['two_labs'])
print('(3) 1971 年の、東西へ運んだ時計(ns)。重力 144 ± 14・179 ± 18、測り −59 ± 10・+273 ± 7')
TE, TW = 41.2 * 3600, 48.6 * 3600; S = OM * 2 * np.pi * A * A / C ** 2 * 1e9; K = (2 * np.pi * A) ** 2 / (2 * C * C) * 1e9
cE, cW = 184 / (S + K / TE), 96 / (S - K / TW); sE, sW = K * cE / TE, K * cW / TW; obs = np.array([-59, 273.]); w = np.hypot([10, 7], [14, 18])
print('  運動の予測 −184・+96 を、回りの項(東 %.1f・西 %.1f)と、速さの項(東 %.1f・西 %.1f)に分ける。緯度の余弦の 2 乗の平均 %.3f・%.3f' % (S * cE, S * cW, sE, sW, cE, cW))
for nm, kin in (('甲・飛行機が自分の空間を持つ', (0, 0)), ('甲・飛行機は下の地面の空間を動く', (-sE, -sW)), ('甲′・下の地面の空間 + 継ぎ目の時刻', (-sE - S * cE, -sW + S * cW)), ('乙・地球の中心の側', (-184, 96)), ('甲′・飛行機の空間 + 継ぎ目の時刻(道の足し算)', (-2 * sE - S * cE, -2 * sW + S * cW))):
    q = np.array([144, 179]) + kin; z = abs(q - obs) / w; OUT['carried|' + nm] = [*q, *z]; print('  %s: 東 %+.0f・西 %+.0f。外れ ÷(測りと重力の幅) %.1f・%.1f' % (nm, *q, *z))
print('(4) 測位の衛星(μs/日)')
r = 2.65618e7; v = np.sqrt(GM / r); inc = np.radians(55); t = np.linspace(0, 43082 * 2, 20001); gr = (62636856.0 - GM / r) / C ** 2; kn = -v * v / 2 / C ** 2
OUT['satellite'] = dict(net=(gr + kn) * 86400e6, ground=gr * 86400e6, motion=kn * 86400e6); print('  乙: 正味 %+.4f(重力と地面 %+.4f・運動 %+.4f)' % tuple(OUT['satellite'].values()))
for l in (0, 38.8, 90):
    a = (potential(np.radians(l))[0] - GM / r) / C ** 2; OUT['satellite|%g' % l] = [(a + kn) * 86400e6, (a - gr) * DAY, a * 86400e6]
    print('  緯度 %.1f 度の地面と比べる甲: 衛星は地球の中心の空間 %+.4f(乙との差 %+.1f ns/日)・衛星が自分の空間 %+.4f' % (l, *OUT['satellite|%g' % l]))
rate = -(v * v - 2 * OM * r * v * np.cos(inc) + (OM * r) ** 2 * (1 - np.sin(inc) ** 2 * np.sin(v / r * t) ** 2)) / 2 / C ** 2; p = np.cumsum(rate - rate.mean()) * (t[1] - t[0]) * 1e9
OUT['satellite_corotating'] = [rate.mean() * 86400e6, (p.max() - p.min()) / 2]; print('  衛星の所の空間が、地球と一緒に回る時: 運動 %+.4f・6 時間の揺れの半幅 %.2f ns' % tuple(OUT['satellite_corotating']))
json.dump(OUT, open(os.path.join(HERE, 'clocks.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1, default=float)
