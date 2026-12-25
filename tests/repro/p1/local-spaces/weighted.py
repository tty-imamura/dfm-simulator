# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p1/local-spaces/weighted.py > tests/repro/p1/local-spaces/weighted.txt
# 空間の動きを、重み(質量 ÷ 距離^n)の平均に置いたまま、点から点へ移る時の継ぎ目の時刻(波面の傾き)を、道に沿って足す。環の 1 日の揺れと、年周の像。
# 継ぎ目の満額に対する割合を x と書く。x = 1 で、環は次数に依らず満額・像は 20.4926 秒角に成る。これは作りから出る事で、確かめには数えない。
# 場の式は、隣の題 p1/daily-part の ring_daily.py を読む(源 = 太陽・月・銀河の中心)。横の weighted.json を書き直す。
import json, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', 'daily-part'))
import ring_daily as rd
OUT = {}
def ring(lat, nv, L, n, N, t):
    """1 辺 L の正方形を点で刻む。(満額, 空間の動きの分, 継ぎ目の分) ÷ L²。場は、環の中心での値を引いた傾きで持つ。"""
    la = np.radians(lat); th = rd.Om * t; up, E, Nn = rd.dirs(la, th); nrm = nv[0] * E + nv[1] * Nn + nv[2] * up
    a = np.cross(nrm, E if abs(nv[0]) < .9 else Nn); a /= np.linalg.norm(a); b = np.cross(nrm, a); p0 = rd.pos(la, th); q = np.linspace(0, 1, N + 1)[:-1]
    X = np.concatenate([np.outer(q - .5, a) - .5 * b, .5 * a + np.outer(q - .5, b), np.outer(.5 - q, a) + .5 * b, -.5 * a + np.outer(.5 - q, b)]) * L
    Y = np.roll(X, -1, 0); dl = Y - X; mid = (X + Y) / 2; h = 1e4; f = lambda p: rd.field(p, t, n, True, rd.pt)[0]
    J = np.array([(f(p0 + h * e) - f(p0 - h * e)) / (2 * h) for e in np.eye(3)]).T; du = mid @ J.T
    return np.array([(np.cross(np.array([0, 0, rd.Om]), mid) * dl).sum(), (du * dl).sum(), -((du - np.roll(du, 1, 0)) * X).sum()]) / L ** 2
print('(1) 1 辺 4 m の環。30 分ごと・年の 4 時期の 1 日ずつ。満額に対する、固定のずれと、1 日の揺れの半幅')
s, c = np.sin(np.radians(70.5288)), np.cos(np.radians(70.5288))
for name, lat, nv in (('水平・緯度 49.144', 49.144, (0, 0, 1)), ('鉛直・法線が北・緯度 48.16', 48.16, (0, 1, 0)), ('四面体の傾いた面・緯度 48.16', 48.16, (0, s, c))):
    for n in (1, 2, 3):
        o = [np.array([ring(lat, nv, 4., n, 40, t) for t in t0 * 86400 + np.arange(0, 48) * 1800.]) for t0 in (0, 91, 182, 274)]; full = o[0][0][0]; e = OUT['ring|%s|n%d' % (name, n)] = {}
        for x in (0, .99, 1):
            z = [(-r[:, 1] + x * r[:, 2]) / full for r in o]; e['x%g' % x] = [float(np.mean([q.mean() for q in z])), float(max((q.max() - q.min()) / 2 for q in z))]
        print('  %s 1/r^%d: 継ぎ目 0 固定 %+.2e 揺れ %.2e・0.99 倍 揺れ %.1e・1 倍 固定も揺れも 1e-15 未満: %s' % (name, n, *e['x0'], e['x0.99'][1], 'はい' if max(map(abs, e['x1'])) < 1e-15 else 'いいえ'))
        if max(map(abs, e['x1'])) < 1e-15: e['x1'] = 'below 1e-15'
C, AU, V, AS = rd.c, rd.AU, rd.V, 206264.806
def image(n, lat, tilt, x, obs=6.371e6, b=2e5, f=1e6, N=6000):
    """星 → 口径の両端 → 1 つの集まる所。V·b/c − (1/c)∮u·dl から像の向き。年の 24 点で、満額の成分 K・位相のずれた成分 S・残り(秒角)と、二次の分(μ秒角)"""
    k = np.array([np.cos(lat), 0, np.sin(lat)]); e1 = np.array([0, 1., 0]); e2 = np.cross(k, e1); out = []; sec = []; ph = np.linspace(0, 2 * np.pi, 25)[:-1]
    s = np.concatenate([[0], np.geomspace(1e3, 1e17, N)]); ob = obs * np.array([np.cos(tilt) * k[0], np.sin(tilt), k[2] * np.cos(tilt)])
    for p in ph:
        rE = AU * np.array([np.cos(p), np.sin(p), 0]); v = V * np.array([-np.sin(p), np.cos(p), 0])
        for e in (e1, e2):
            T = []; Q = []
            for sg in (1, -1):
                a0 = ob + sg * b / 2 * e; F = ob - f * k; X = np.concatenate([(a0 + np.outer(s, k))[::-1], a0 + (F - a0) * np.linspace(0, 1, 201)[1:, None]]); m = (X[1:] + X[:-1]) / 2; dl = X[1:] - X[:-1]
                w = 1 / (1 + (np.linalg.norm(m, axis=1) / np.linalg.norm(m + rE, axis=1)) ** n * 332946.); A = w * (dl @ v); jump = (np.diff(np.concatenate([[0], w])) * (X[:-1] @ v)).sum()
                T.append(A.sum() + x * (jump - w[-1] * (F @ v))); Q.append(-(A[:N] ** 2 / np.linalg.norm(dl[:N], axis=1)).sum() / 2 / C)
            out.append((v @ e / C + (T[0] - T[1]) / b / C) * AS); sec.append((Q[0] - Q[1]) / b / C * AS * 1e6)
    out = np.array(out); sec = np.array(sec).reshape(24, 2); base = lambda a, d: np.array([[g @ e for e in (e1, e2)] for g in np.array([a, d, 0 * a]).T]).ravel()
    M = np.array([base(-np.sin(ph), np.cos(ph)), base(-np.cos(ph), -np.sin(ph)), np.tile([1, 0], 24), np.tile([0, 1], 24)]).T; z = np.linalg.lstsq(M, out, rcond=None)[0]
    return z[0], z[1], np.abs(out - M @ z).max(), np.abs(sec - sec.mean(0)).max()
print('(2) 年周の像(秒角。満額 %.4f)。星の黄緯 5・35・75 度、筒の傾き 3 つ。K = 満額と同じ位相の成分・S = 位相のずれた成分' % (V / C * AS))
for n in (1, 2, 3):
    for x in (0, .9, 1):
        r = np.array([image(n, np.radians(la), tl, x) for la in (5, 35, 75) for tl in (0, .8, -1.2)]); e = OUT['image|n%d|x%g' % (n, x)] = dict(K=[r[:, 0].min(), r[:, 0].max()], S=np.abs(r[:, 1]).max(), rest=r[:, 2].max())
        if x == 1: e['second_uas'] = r[:, 3].max(); e['rest'] = e['S'] = 'below 1e-6' if max(e['rest'], e['S']) < 1e-6 else [e['S'], e['rest']]
        print('  1/r^%d 継ぎ目 %.1f 倍: K %.4f〜%.4f' % (n, x, *e['K']) + ('・S と残り %s・二次の分(地面の観測者・時計の割を持つ形)の揺れ %.0f マイクロ秒角' % ('1e-6 未満' if e['S'] == 'below 1e-6' else e['S'], e['second_uas']) if x == 1 else '・S %.4f・残り %.1e' % (e['S'], e['rest'])))
json.dump(OUT, open(os.path.join(HERE, 'weighted.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1, default=float)
