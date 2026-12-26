# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p1/local-spaces/second_order.py > tests/repro/p1/local-spaces/second_order.txt
# 空間が場所ごとに在り、1 回で切り替わると置く時の、二次(速さの比の 2 乗)の分の粗い見積もり。
#   (1) 太陽の縁を通る電波の遅延 (2) 月までの往復 (3) 光行差 (4) 腕に残る太陽の側の速さ (5) 地面の速さに付く割合の下の限り
# 段に分けて少しずつ変わる形では、余りは段の数に反比例して減る(second/steps.py)。横の second_order.json を書き直す。
# 〈時計の割〉= 空間の時計が (1 − β²/2) 倍で進むと置く形。質量・距離・限界は、文献の値・原典は未照合。
import json, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
C = 299792458.; AU = 1.495978707e11; GS = 1.32712440018e20; V = 29785.; B = V / C; UAS = 206264806.; OUT = {}
print('(1) 遅延の係数 γ へ混ざる分(地球の空間だけ・時計の割を持つ形・直線の近似)')
for R, nm in ((2.593e8, '1/r²'), (2.158e9, '1/r³')):
    for days, rq, kind in ((25, 1.52, '時間・火星の距離'), (15, 8.43, '振動数・土星の距離')):
        t = np.linspace(-days, days, 601) * 86400; vb = V * rq / (1 + rq); b = np.hypot(1.6 * 6.957e8, vb * t)
        y = 4 * GS / C ** 2 * np.log(4 * rq * AU ** 2 / b ** 2); z = -R * B ** 2 * np.sin(np.arctan2(vb * t, AU)) ** 2
        if kind[0] == '振': y, z = np.gradient(y, t), np.gradient(z, t)
        A = np.array([y / 2, np.ones(t.size), t]).T; g = np.linalg.lstsq(A / np.abs(A).max(0), z, rcond=None)[0][0] / np.abs(A[:, 0]).max()
        OUT['gamma|%s|%s' % (nm, kind)] = g; print('  重み %s・%s: %.2e(粗い線 %s)' % (nm, kind, g, '2.3e-5' if kind[0] == '振' else '2e-3'))
print('(2) 月までの、1 か月に 2 回の揺れの、片道の振幅(比べる相手は、地球の空間の中で等方)')
s = np.linspace(6.4e6, 3.844e8 - 1.7e6, 200001)
for n in (2, 3):
    we = 1 / 332946. / s ** n; wm = 1 / (332946 * 81.3) / (3.844e8 - s) ** n; ws = 1 / AU ** n
    for nm, chi in (('1 回で切り替わる', (np.maximum(we, wm) > ws) * 1.), ('重みの平均の速さで 1 回で移る', (we + wm) / (we + wm + ws))):
        I = np.trapezoid(1 - chi ** 2, s); OUT['moon|n%d|%s' % (n, nm)] = [I, I * B ** 2 / 4 * 1e3]; print('  重み 1/r^%d・%s: 空間の外の長さ %.3e m・振幅 %.1f mm' % (n, nm, *OUT['moon|n%d|%s' % (n, nm)]))
print('(3) 二次の光行差: 1 回で切り替わる時の波面の向き − 特殊相対論の式')
ph = np.linspace(0, 2 * np.pi, 721)[:-1]; unit = lambda q: q / np.linalg.norm(q)
def relativity(n, b): g = 1 / np.sqrt(1 - b @ b); return unit((n / g - b + g / (g + 1) * (n @ b) * b) / (1 - n @ b))
for lat in (0, 30, 60):
    c, z = np.cos(np.radians(lat)), np.sin(np.radians(lat)); n = np.array([c, 0, z])
    d = np.array([(unit(n - b + b * (n @ b)) - relativity(n, b)) * UAS for b in B * np.array([-np.sin(ph), np.cos(ph), 0 * ph]).T])
    o = OUT['aberration|%d' % lat] = [abs(d[:, 1] - d[:, 1].mean()).max(), abs(d @ np.array([-z, 0, c])).max()]; print('  黄緯 %2d 度: 黄経の向き 最大 %.3f・黄緯の向き 最大 %.3f ミリ秒角' % (lat, *(x + 0. for x in o)))
OUT['beta2_over_4_mas'] = B * B / 4 * UAS; print('  β²/4 = %.3f ミリ秒角(6000 km 離れた 2 つの口径で %.0f ps)' % (B * B / 4 * UAS, B * B / 4 * 6e6 / C * 1e12))
b = np.array([0., 1e-3, 0]); BB = 1e-3
def phase(X, T, n, contracted):
    """外の位相 t − n·x を、空間の座標 (X, T) で書く。contracted = 長さの縮みと時計の遅れも入れる(ローレンツ変換)。"""
    if contracted: g = 1 / np.sqrt(1 - BB * BB); u = b / BB; t = g * (T + b @ X); x = X + (g - 1) * (X @ u) * u + g * b * T
    else: t = T + b @ X; x = X + b * t
    return t - n @ x
for lat, lon in ((0, .7), (.6, 1.1), (1.2, 2.)):       # 位相から直に
    n = np.array([np.cos(lat) * np.cos(lon), np.cos(lat) * np.sin(lon), np.sin(lat)]); r = []
    for z in (False, True): k = -np.array([phase(e, 0., n, z) for e in np.eye(3)]); w = phase(np.zeros(3), 1., n, z); r.append((unit(k), (np.linalg.norm(k) / w - 1) / BB ** 2))
    o = OUT['phase|%g|%g' % (lat, lon)] = [np.linalg.norm(r[0][0] - r[1][0]) / BB ** 2, np.linalg.norm((b - (n @ b) * n) * (n @ b)) / 2 / BB ** 2, r[0][1]]
    print('  位相から直に(β = 0.001): 向きの差 ÷ β² %.4f・式 |β⊥(n·β)|/2 ÷ β² %.4f・波の速さのずれ ÷ β² %.3f' % tuple(o)); OUT['phase|%g|%g' % (lat, lon)] = [round(x, 6) for x in o]
print('(4) 腕: 地面の速さは満額で付いて回り、太陽の側が残す速さ u だけが残る時。係数 9.144e-16 × (u/17.98)²(1 年の平均)')
for nm, u in (('地球 1 点・1/r²', 17.98), ('6 層の球・1/r²', 13.07), ('一様な球・1/r²', 11.98), ('1/r³', .0008), ('その場所の地面の空間だけ(前提で 0)', 0.)):
    k = 9.144e-16 * (u / 17.98) ** 2; OUT['arm|' + nm] = [k / L for L in (1.23e-14, 1.2e-16, 3.5e-17)] + [.10 * u / 17.98]
    print('  %s: u %.4g m/s・固定の係数 %.2e = 2005 年の限界の %.3f 倍・2009 年の %.2f 倍・2009 年のもう 1 つの値の %.1f 倍' % (nm, u, k, *OUT['arm|' + nm][:3]))
for L, nm in ((1.23e-14, '2005 年'), (1.2e-16, '2009 年'), (3.5e-17, '2009 年のもう 1 つの値')):
    u = 17.98 * np.sqrt(L / 9.144e-16); OUT['allowed|' + nm] = [u, u / V, np.sqrt(L / 1.605e-12)]; print('  %s: 残って良い速さ %.1f m/s = 太陽の側の割合 %.1e まで(1/r² の地表は 4.4e-4〜6.0e-4)・(5) 地面の速さに付かない割合 1 − q は %.4f まで' % (nm, *OUT['allowed|' + nm]))
json.dump(OUT, open(os.path.join(HERE, 'second_order.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1, default=float)
