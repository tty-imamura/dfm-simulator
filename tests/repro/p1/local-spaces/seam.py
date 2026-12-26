# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p1/local-spaces/seam.py > tests/repro/p1/local-spaces/seam.txt
# 地面を、一緒に進むが回らない区画に分け、区画ごとに空間が在ると置く(候補)。境で波面をどう移すかを 2 通りで比べる。
#   継ぎ目なし = 波面をそのまま運ぶ・継ぎ目 = 速度差の分だけ、境の時刻をずらす(波面も傾く)
# 環・光行差の像・運んだ時計・速いイオン・流れる水に当てる。一次の式。横の seam.json を書き直す。
import json, os
import numpy as np
from math import pi, radians, cos, sin, tan, sqrt
HERE = os.path.dirname(os.path.abspath(__file__))
OM = 7.292115e-5; R = 6371008.8; C = 299792458.; AS = 206264.806
rng = np.random.default_rng(5); OUT = dict(ring=[], image=[])

def ring(Lx, Ly, lat, s, N=40000):
    """接平面の長方形の環。大きさ s の升ごとに、升の中心の地面の速さで空間が動く。(継ぎ目なし, 継ぎ目) ÷ 満額"""
    On = OM * sin(radians(lat)); v0 = OM * R * cos(radians(lat)); per = 2 * (Lx + Ly); d = np.mod(np.arange(N + 1) / N * per, per)
    x = np.where(d < Lx, d, np.where(d < Lx + Ly, Lx, np.where(d < 2 * Lx + Ly, 2 * Lx + Ly - d, 0)))
    y = np.where(d < Lx, 0, np.where(d < Lx + Ly, d - Lx, np.where(d < 2 * Lx + Ly, Ly, per - d)))
    p = np.stack([x, y], 1); dl = p[1:] - p[:-1]; mid = (p[1:] + p[:-1]) / 2; off = rng.uniform(0, s, 2)
    v = lambda q: np.stack([v0 - On * q[:, 1], On * q[:, 0]], 1)
    U = v((np.floor((mid + off) / s) + .5) * s - off); full = (v(mid) * dl).sum(); a = full - (U * dl).sum()
    return a / full, (a - ((U - np.roll(U, 1, 0)) * p[:-1]).sum()) / full
print('(1) 環の読み ÷ 満額。区画の置き方 20 通りの、平均 ± 散らばり')
for name, Lx, Ly, lat in (('1 m² の環(緯度 43.6)', 1., 1., 43.6), ('4 m の環(緯度 49.1)', 4., 4., 49.144), ('1925 年の環 612.6 × 339.2 m', 612.6, 339.2, 41.767), ('5 × 4 km の環', 5000., 4000., 51.), ('1000 × 1000 km の環', 1e6, 1e6, 50.)):
    for s in (.3, 30., 3e3, 3e4, 1e6):
        if s < max(Lx, Ly) / 3000: continue
        a = np.array([ring(Lx, Ly, lat, s) for _ in range(20)])
        OUT['ring'].append(dict(ring=name, cell=s, plain=[a[:, 0].mean(), a[:, 0].std(), a[:, 0].min(), a[:, 0].max()], seam=[round(float(a[:, 1].mean()), 8), 'spread below 1e-8' if a[:, 1].std() < 1e-8 else a[:, 1].std()]))
        print('  %s 区画 %g m: 継ぎ目なし %.3f ± %.3f(%.2f〜%.2f)・継ぎ目 %.9f(散らばり 1e-8 未満: %s)' % (name, s, a[:, 0].mean(), a[:, 0].std(), a[:, 0].min(), a[:, 0].max(), a[:, 1].mean(), 'はい' if a[:, 1].std() < 1e-8 else 'いいえ'))

def across(kt, n, U, w):
    """境に沿う成分 kt を保ち、境の向こうの分散の式 w = c|k| + U·k を満たす k。"""
    a = w / C
    for _ in range(60):
        k = kt + a * n; a -= (C * np.linalg.norm(k) + U @ k - w) / (C * (k @ n) / np.linalg.norm(k) + U @ n)
    return kt + a * n
def image(spaces, tube, seam, normals):
    k = np.array([0, 0, 1.]) / (C + spaces[0][2])
    for i, n in enumerate(normals):
        q = k - (spaces[i + 1] - spaces[i]) / C ** 2 if seam else k; k = across(q - (q @ n) * n, n, spaces[i + 1], 1.)
    h = k / np.linalg.norm(k); return -(h - (tube - spaces[-1]) / C)[0] * AS, -((C * h + spaces[-1] - tube) / C)[0] * AS
print('(2) 光行差(秒角)。境の傾きを 60 度まで乱数で 200 通り。像 = 波面に直角の向き・光線 = 光の進む向き')
X = lambda v: np.array([v, 0, 0]); Z = np.zeros(3)
for name, spaces, tube in (('年周: 太陽の空間 → 地球の空間(筒は地球の空間に静止)', [Z, X(29784.7)], 29784.7), ('日周・赤道: 地球の中心の空間 → 地面の空間', [Z, X(464.58)], 464.58), ('年周と日周: 空間 3 つ', [Z, X(29784.7), X(29784.7 + 464.58)], 30249.28),
                           ('低い軌道の筒 7.6 km/s(筒が自分の空間を持つ)', [Z, X(7600.)], 7600.), ('同(筒は地球の空間の中を動く)', [Z, Z], 7600.)):
    for seam in (False, True):
        r = []
        for _ in range(200):
            nd = []
            for _ in spaces[1:]:
                th = rng.uniform(0, radians(60)); ph = rng.uniform(0, 2 * pi); nd.append(np.array([sin(th) * cos(ph), sin(th) * sin(ph), cos(th)]))
            r.append(image(spaces, X(tube), seam, nd))
        r = np.array(r); r0 = image(spaces, X(tube), seam, [np.array([0, 0, 1.])] * (len(spaces) - 1))
        OUT['image'].append(dict(case=name, seam=seam, full=tube / C * AS, flat=round(r0[0], 8) + 0., image=[round(x, 8) + 0. for x in (r[:, 0].min(), r[:, 0].max())], ray=[round(x, 8) + 0. for x in (r[:, 1].min(), r[:, 1].max())]))
        print('  %s・%s: 満額 %.4f 像 %.4f(傾いた境で %.4f〜%.4f)光線 %.4f〜%.4f' % (name, '継ぎ目' if seam else '継ぎ目なし', tube / C * AS, round(r0[0], 8) + 0., *(x + 0. if abs(x) > 5e-5 else 0. for x in (r[:, 0].min(), r[:, 0].max(), r[:, 1].min(), r[:, 1].max()))))
print('(3) 東西へ運んだ時計の、向きで符号の変わる分(緯度の円を 1 周・ns)')
for lat in (0., 35.):
    x = OM * 2 * pi * (R * cos(radians(lat))) ** 2 / C ** 2 * 1e9; OUT['clock_lat%g' % lat] = x
    print('  緯度 %g 度: 地球の中心の側で数えれば ∓%.1f・地面の空間で数えて継ぎ目なしなら 0・継ぎ目の時刻も足せば ∓%.1f' % (lat, x, x))
x = (OM * 6378137 / C) ** 2 / 2; OUT['equator_pole'] = [x, x * 86400e9]
print('  赤道と極の地面の時計(その場所の空間で数え、時刻を区画の中心で毎回合わせ直す時): 相対 %.2e = %.1f ns/日。段を細かくして動きの変わりも数えると、second/steps.py の (3)' % (x, x * 86400e9))
w = OM * R * cos(radians(50)) / C; V = .338
def product(cp, ca, W): f = sqrt((1 - w * w) / (1 - W * W)); return (cp - W) / (cp - w) * f * (ca + W) / (ca + w) * f - 1
OUT['ion'] = [product(1 + w, 1 - w, V + w), product(1, 1, (V + w) / (1 + V * w))]
print('(4) 速いイオン(0.338 c・緯度 50 度・東西の管)の、2 つの振動数の積 − 1: 継ぎ目なし %.3e・継ぎ目 %.3e(幅 2.3e-9。文献の値・未照合)' % tuple(OUT['ion']))
n = 1.3334; U = 7.; c0 = C / n
def drag(seam): t = 1 / (c0 + U) + (U / C ** 2 if seam else 0); return (1 / t - c0) / U
OUT['water'] = [drag(False), drag(True), 1 - 1 / n ** 2]
print('(5) 流れる水が自分の空間を持つ時の、引きずりの係数: 継ぎ目なし %.4f・継ぎ目 %.4f(式 1 − 1/n² = %.4f。観測 0.434 ± 0.02 は文献の値・未照合)' % tuple(OUT['water']))
print('(6) 継ぎ目なし: 緯度 50 度・東西 1000 km の繊維で消える片道の差 %.2f ns' % (OM * R * cos(radians(50)) * 1e6 / C ** 2 * 1e9)); OUT['height'] = {}
for H in (1e4, 1e5, 3e5, 1e6):
    e = 6 * H / tan(radians(30)) * OM * R * cos(radians(40)) / C ** 2 * 1e9; OUT['height']['%g' % H] = e / 396.1
    print('    区画の高さ %.0e m・仰角 30 度・地面の端 6 本を全部東西と置く: 地球を一周する信号の %.4f が消える' % (H, e / 396.1))
json.dump(OUT, open(os.path.join(HERE, 'seam.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1, default=float)
