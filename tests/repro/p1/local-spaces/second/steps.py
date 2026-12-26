# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p1/local-spaces/second/steps.py > tests/repro/p1/local-spaces/second/steps.txt
# 空間の境を 1 回で跳ぶ代わりに、同じ一次の決まり(時刻のずれだけ。長さの縮みは足さない)を、小さい速度差に割って N 段で重ねる。二次の余りが、段の数でどう減るか。
# 段を限り無く細かくした先は、特殊相対論の変換(ローレンツ変換)と同じ形に成る。だから、少しずつ変わる形は、二次の往復・光行差・時計では試されない。横の steps.json を書き直す。
import json, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
C = 299792458.; V = 29785.; OUT = {}; b = 1e-3; STEPS = (1, 2, 4, 10, 100)
def out(T, X, u, k): t = (T + u @ X) / (1 - k * (u @ u)); return t, X + u * t
print('(1) 空間の中心から境の外へ出る光の、余った時間 ÷ (広さ × β²)。向き 0・45・90 度')
for spread in (0, .5):
    for k in (0, .5):
        for N in STEPS:
            o = []
            for al in (0, np.pi / 4, np.pi / 2):
                T = 0.; X = np.zeros(2); n = np.array([np.cos(al), np.sin(al)]); u = np.array([b / N, 0.])
                for r in np.linspace(1 - spread, 1, N):
                    B = X @ n; s = -B + np.sqrt(B * B - X @ X + r * r); X = X + n * s; T += s
                    T, X = out(T, X, u, k); t, x = out(1., n, u, k); n = x / t; n /= np.linalg.norm(n)
                o.append(round((T - np.linalg.norm(X)) / b ** 2, 6) + 0.)
            OUT['excess|%s|%g|%d' % ('spread' if spread else 'thin', k, N)] = o
            print('  段を%s・時計の割%s・%3d 段: %+.4f %+.4f %+.4f' % ('半径の 0.5〜1 に散らす' if spread else '境の所に重ねる', '在り' if k else '無し', N, *o))
print('(2) 等速の空間に止まった時計の、外に対する遅れと、動く向きの長さの縮み ÷ β²(1 段の決まりには、どちらも入れていない)')
for N in STEPS + (1000,):
    e = b / N; M = np.linalg.matrix_power(np.array([[1 + e * e, -e], [-e, 1.]]), N); o = OUT['clock|%d' % N] = [round((1 - 1 / np.linalg.inv(M)[0, 0]) / b ** 2, 6), round((1 - 1 / M[1, 1]) / b ** 2, 6)]; print('  %4d 段: 遅れ %.4f・縮み %.4f' % (N, *o))
w = 7.292115e-5 * 6378137. / C
print('(3) 極から赤道まで、同じ経線に区画を N 枚。赤道の時計 − 極の時計の、運動の分(ns/日)。行き先 −Ω²a²/2c² = %.2f' % (-w * w / 2 * 86400e9))
for N in (1, 10, 100, 1000):
    e = w / N; M = np.eye(2); S = np.array([[1 + e * e, -e], [-e, 1.]]); s = 0.
    for j in range(N): s += np.log((M @ np.array([1, (j + 1) * e]))[0] / (M @ np.array([1, j * e]))[0]); M = S @ M
    OUT['equator_pole|%d' % N] = round(s * 86400e9, 3) + 0.; print('  %4d 枚: 動きの変わりも段で数える %.2f・時刻を区画の中心で毎回合わせ直す 0(定義)' % (N, OUT['equator_pole|%d' % N]))
print('(4) 二次の光行差の外れの最大(特殊相対論の式から)')
for N in STEPS:
    m = 0
    for al in np.linspace(0, np.pi, 37):
        n = np.array([np.cos(al), np.sin(al)]); f = 1.; k = n.copy(); u = np.array([b / N, 0])
        for _ in range(N): f, k = f - k @ u, k - u * (f - k @ u)
        g = 1 / np.sqrt(1 - b * b); m = max(m, abs(np.arctan2(k[1], k[0]) - np.arctan2(n[1], g * (n[0] - b))))
    OUT['aberration|%d' % N] = round(m / b ** 2, 6); print('  %3d 段: ÷ β² %.4f = %.3f ミリ秒角' % (N, m / b ** 2, m / b ** 2 * (V / C) ** 2 * 206264806))
print('(5) 腕: 空間に対して w で動く腕の、向きによる往復の差 ÷ 長さ。腕が縮まない時')
for w in (350., 18.):
    x = (w / C) ** 2; OUT['arm|%g' % w] = x / 2; print('  w = %g m/s: %.2e(腕も同じ割で縮むと置けば 0)' % (w, x / 2))
json.dump(OUT, open(os.path.join(HERE, 'steps.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1, default=float)
