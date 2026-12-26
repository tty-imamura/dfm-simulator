# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p1/rotation-share/signal_path.py > tests/repro/p1/rotation-share/signal_path.txt
# 回転の基準の読みごとに、空間が地球の自転に付いて回る割合 q を、緯度 3 つ・高さ 3 つで出し、地球を一周する電波の道に沿って足す。横の signal_path.json を書き直す。
#   重み 質量 ÷ 距離。割る和に、(1) 遠方の宇宙も入れる/(2) 太陽と月まで/(2′) 銀河まで。(3) は、地球を要素ごとに 質量 ÷ 距離² で足す。
# 局と衛星の位置は〈置いた形〉で、実際の測りの配置ではない。質量・距離・密度は、文献の値・原典は未照合。
import json, os
import numpy as np
from math import pi, sin, cos, asin, log, radians, degrees
HERE = os.path.dirname(os.path.abspath(__file__))
G = 6.6743e-11; C = 2.99792458e8; ME = 5.972e24; R = 6.371e6; OM = 7.292115e-5; AU = 1.495979e11; MS = 1.98841e30; PC = 3.0857e16; MM = 7.346e22; DM = 3.844e8
H0 = 67.4e3 / (1e6 * PC); RC = 3 * H0 ** 2 / (8 * pi * G); RH = C / H0; RO = 46.5e9 * 9.4607e15
galaxy = lambda M: M * MS / (8.2e3 * PC)
NEAR = MS / AU + MM / DM; FAR = [2 * pi * RC * d * r * r for d in (1, .315, .049) for r in (RH, RO)]
REST = {'(1) 遠方の宇宙・最小': NEAR + galaxy(6.64e10) + min(FAR), '(1) 遠方の宇宙・最大': NEAR + galaxy(6.64e10) + max(FAR), '(2) 太陽と月まで': NEAR, '(2′) 銀河 6.64e10 太陽質量': NEAR + galaxy(6.64e10), '(2′) 銀河 1e11 太陽質量': NEAR + galaxy(1e11)}
q = lambda r, S: (ME / r) / (ME / r + S)
HEIGHT = {'地面': 0, '飛行機 10 km': 1e4, '衛星 20184 km': 2.0184e7}; LAT = (15, 41 + 46 / 60, 75); OUT = {}
SA = 2010 * 1113 * .3048 ** 2; LAM = 570e-9
print('環: 水平・1925 年の環の面積と波長。満額[縞] 緯度 ' + '・'.join('%.2f 度 %.4f' % (l, 4 * SA * OM * sin(radians(l)) / (LAM * C)) for l in LAT))
for n, S in REST.items():
    for h, z in HEIGHT.items():
        lack = []
        for l in LAT:                                    # 別の道: u = q(r) Ω×r を、水平の環に沿って足し、地面の回りの分で割る
            p = radians(l); a = 100e3; t = np.linspace(0, 2 * pi, 721)[:-1]; E1 = np.array([0, 1., 0]); E2 = np.array([-sin(p), 0, cos(p)])
            P = (R + z) * np.array([cos(p), 0, sin(p)]) + a * (np.outer(np.cos(t), E1) + np.outer(np.sin(t), E2)); dP = a * (np.outer(-np.sin(t), E1) + np.outer(np.cos(t), E2))
            w = np.sum(np.cross([0, 0, 1.], P) * dP, 1); lack.append(float(np.sum(q(np.linalg.norm(P, axis=1), S) * w) / np.sum(w)))
        x = q(R + z, S); OUT[n + '|' + h] = dict(q=x, ring_lack=lack); print('  %s・%s: q = %.4g・環の欠け(線積分・緯度 3 つ) %s' % (n, h, x, ' '.join('%.4g' % b for b in lack)))
OUT['standing_over_q'] = {n: 1 + .5 * ((log(q(R + 1, S)) - log(q(R, S))) / (log(R + 1) - log(R))) for n, S in REST.items()}
print('立てた東西の環の欠け ÷ q(渦と読む時):', '・'.join('%s %.5f' % z for z in OUT['standing_over_q'].items()))
OUT['clock_ns'] = [4 * pi * (R + 1e4) ** 2 * cos(radians(l)) ** 2 * OM / C ** 2 * 1e9 for l in LAT]
print('東西へ運んだ時計の差(q = 0・高さ 10 km・緯度の円)[ns]:', '・'.join('%.1f' % x for x in OUT['clock_ns']))

GX, GW = np.polynomial.legendre.leggauss(300)
def around(qf, lg, ls, hs=2.0184e7):
    """地上局 3(120 度おき)と、間の経度の衛星 3 を結ぶ一周。(読む q, 満額 ns, 仰角 度)。地面の近くを細かく取る。"""
    def at(r, la, lo): la, lo = radians(la), radians(lo); return r * np.array([cos(la) * cos(lo), cos(la) * sin(lo), sin(la)])
    P = [x for k in range(3) for x in (at(R, lg, 120 * k), at(R + hs, ls, 120 * k + 60))]; P.append(P[0]); a = b = 0
    for A, B in zip(P, P[1:]):
        u = (GX + 1) / 2; sg = 1
        if np.linalg.norm(A) > np.linalg.norm(B): A, B, sg = B, A, -1
        X = A + np.outer(u * u, B - A); k = sg * (A[0] * B[1] - A[1] * B[0])
        a += np.sum(GW / 2 * 2 * u * np.array([qf(max(np.linalg.norm(x), R + 1e-3)) for x in X])) * k; b += k
    d = at(R + hs, ls, 60) - at(R, lg, 0); return float(a / b), b * OM / C ** 2 * 1e9, degrees(asin(d @ at(1, lg, 0) / np.linalg.norm(d)))
GEO = [(0, 0), (41 + 46 / 60, 41 + 46 / 60), (41 + 46 / 60, 55), (60, 55), (30, 20)]

def uniform(r):
    """(3) 一様な球。殻の積分を、近い側を細かく。"""
    A, B = log(max(r - R, 1e-3)), log(r - 1e-3); u = (GX + 1) / 2 * (B - A) + A; s = r - np.exp(u); w = GW * (B - A) / 2 * np.exp(u) * s * s
    lg = np.log((r + s) / (r - s)); return float(np.sum(w * (((r * r + s * s) * lg - 2 * r * s) / (2 * r) / (2 * r * s))) / np.sum(w * lg / (2 * r * s)) / r)
L6 = [(0, 1.2215e6, 12.89), (1.2215e6, 3.48e6, 10.9), (3.48e6, 5.701e6, 4.9), (5.701e6, 5.971e6, 3.9), (5.971e6, 6.336e6, 3.4), (6.336e6, R, 2.75)]
def layers(r):
    """(3) 6 層の球。"""
    N = D = 0
    for a, b, d in L6:
        A, B = log(max(r - b, 1e-3)), log(r - a if a > 0 else r - 1e-3); cut = np.linspace(A, B, 5)
        for e0, e1 in zip(cut[:-1], cut[1:]):
            u = (GX + 1) / 2 * (e1 - e0) + e0; s = r - np.exp(u); w = GW * (e1 - e0) / 2 * np.exp(u) * s * s * d; lg = np.log((r + s) / (r - s))
            D += np.sum(w * lg / (2 * r * s)); N += np.sum(w * ((r * r + s * s) * lg - 2 * r * s) / (2 * r) / (2 * r * s))
    return float(N / D / r)
READ = {n: (lambda r, S=S: q(r, S)) for n, S in REST.items()}
READ.update({'(3) 一様な球': uniform, '(3) 6 層の球': layers, '対照 q = 1 ÷ (1 + r/R)': lambda r: 1 / (1 + r / R), '対照 q = R ÷ (2r)': lambda r: R / (2 * r), '対照 q = 1/2 で一定': lambda r: .5})
full = OUT['around_full'] = [around(lambda r: 0, *g)[1:] for g in GEO]
print('地球を一周する電波。局の緯度と衛星の緯度(度)・満額[ns]・仰角(度):', '・'.join('%.1f と %.1f・%.0f・%.1f' % (*g, *f) for g, f in zip(GEO, full)))
print('  比 = 読む q ÷ (残りの平均 5 ns ÷ 補正 240〜350 ns)。5 ns は、90 日の残りの平均で、標準偏差ではない')
for n, f in READ.items():
    v = [around(f, *g)[0] for g in GEO]; OUT['around|' + n] = v
    print('  %s: 地面 %.4g・10 km %.4g・衛星 %.4g | 道に沿って足した q %s | 比 %.2g〜%.2g' % (n, f(R + 1), f(R + 1e4), f(R + 2.0184e7), ' '.join('%.4g' % x for x in v), min(v) * 48, max(v) * 70))
print('  (2) の地面の値 %.4f の比 %.2g〜%.2g' % (q(R, NEAR), q(R, NEAR) * 48, q(R, NEAR) * 70))
json.dump(OUT, open(os.path.join(HERE, 'signal_path.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
