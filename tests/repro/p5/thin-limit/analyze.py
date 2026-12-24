# thin_limit の出力(名前.dat = 標準出力・名前.err = 標準エラー)を読んで、条件ごとの要約の JSON を作る。numpy を使う。
# 使い方: python3 tests/repro/p5/thin-limit/analyze.py <出力の階> <書き出す JSON>
# 名の頭: E = 定常・A = 断熱で体積を半分・B = 横の波(粘り。B10・B40 は波長 10・40 間隔、ほかは 20)・C = 縦の波。
#   g = 戻る道・a30 / a300 / ainf = 間隔が粒の長さの 30 倍・300 倍・無限大(a = 0)・c = 力を数える範囲・I = 取り直した I・half = 半分の刻み・s = 種
import glob, json, re, sys
from collections import defaultdict
import numpy as np
def window(a, t0, t1): return a[(a[:, 0] >= t0) & (a[:, 0] < t1)].mean(0)
def stat(x):                                             # 種の平均と、平均の誤差
    x = np.array(x, float); return {'mean': float(np.mean(x, 0)), 'se': float(x.std(ddof=1) / len(x) ** .5) if len(x) > 1 else None}
def table(rows, names): return dict({n: stat(c) for n, c in zip(names, np.array(rows).T)}, runs=len(rows))
def lsq(f, t, y, p):                                     # 最小二乗(レーベンバーグ・マーカート)
    p = np.array(p, float); lam = 1e-2; c = ((y - f(t, p)) ** 2).sum()
    for _ in range(400):
        r = y - f(t, p); JJ = np.array([(f(t, p + d) - f(t, p - d)) / 2e-5 for d in np.eye(len(p)) * 1e-5]).T
        q = p + np.linalg.solve(JJ.T @ JJ + lam * np.diag(np.diag(JJ.T @ JJ) + 1e-12), JJ.T @ r); c2 = ((y - f(t, q)) ** 2).sum()
        if c2 < c:
            if c - c2 < 1e-13 * c: p = q; break
            p, c, lam = q, c2, lam / 5
        else:
            lam *= 4
            if lam > 1e12: break
    return p
def jackknife(L, fn):                                    # 種で平均した波に当てた値と、1 つ抜きの誤差
    x = fn(L)
    if len(L) < 2: return {'value': float(x), 'jackknife_se': None, 'runs': len(L)}
    j = np.array([fn(L[:i] + L[i + 1:]) for i in range(len(L))]); n = len(L)
    return {'value': float(x), 'jackknife_se': float(((n - 1) / n * ((j - j.mean()) ** 2).sum()) ** .5), 'runs': n}
def average(L): n = min(map(len, L)); return np.mean([a[:n] for a in L], 0)
def viscosity(L, wavelength):                            # 横の波の消え方から、動粘り ÷ (間隔 × 自転の速さ)
    q = 2 * np.pi / wavelength; A = average(L); s = A[:, 0] > 30.05
    return lsq(lambda t, p: p[0] * np.exp(-p[1] * t), A[s, 0] - 30, (A[s, 6] + A[s, 7]) / 2, (.25, .4 * q * q))[1] / q ** 2
def wave_speed(L, amp):                                  # 縦の波の速さ ÷ √((1 + PV/U) PV)
    q = 2 * np.pi / 20; A = average(L); s = A[:, 0] > 30.05; w = window(A, 15, 30); PV = w[3] + w[4]
    p = lsq(lambda t, p: p[0] * np.exp(-p[1] * t) * np.cos(p[2] * t + p[3]), A[s, 0] - 30, A[s, 8], (amp, .03, 1.45 * q, 0))
    return np.hypot(p[1], p[2]) / q / np.sqrt((1 + PV / (w[1] + w[2])) * PV)
def main(D, out):
    E, C, W, J = defaultdict(list), defaultdict(list), defaultdict(list), {}
    for f in sorted(glob.glob(D + '/*.dat')):
        n = f.split('/')[-1][:-4]; k = re.sub(r'_s\d$', '', n); a = np.loadtxt(f)
        if n[0] == 'E':
            q = window(a, 40, a[-1, 0] + 1); u = q[1] + q[2]; E[k].append(((q[3] + q[4]) / u, q[3] / q[2], q[1] / u, 3 * q[3] / (2 * q[2] / 3.771)))
        elif n[0] == 'A':
            p, z = window(a, 15, 30), window(a, 55, 81); u0, u1 = p[1] + p[2], z[1] + z[2]; P0, P1 = p[3] + p[4], z[3] + z[4]
            C[k].append((1 + np.log2(P1 / P0), 1 + np.log2(u1 / u0), P0 / u0, P1 / u1))
        else: W[k].append(a)
    J['steady'] = {k: table(v, ('PV_over_U', 'force_PV_over_spin_store', 'translation_share', 'I_for_two_thirds')) for k, v in E.items()}
    J['halving'] = {k: table(v, ('pressure_exponent', 'energy_exponent', 'PV_over_U_before', 'PV_over_U_after')) for k, v in C.items()}
    J['viscosity'] = {k: jackknife(L, lambda L, w={'B1': 10, 'B4': 40}.get(k[:2], 20): viscosity(L, w)) for k, L in W.items() if k[0] == 'B'}
    J['wave_speed_ratio'] = {k: jackknife(L, lambda L, A=float(re.search(r'_A([\d.]+)', k)[1]): wave_speed(L, A)) for k, L in W.items() if k[0] == 'C'}
    J['viscosity_density_exponent'] = {}
    for g in ('.1', '.3'):                               # 30 倍と 300 倍の間隔から: 粘り(動粘り × 密度)の、密度に対する冪
        a, b = (J['viscosity'].get('B_g%s_a%s' % (g, s)) for s in ('30', '300'))
        if a and b and a['jackknife_se'] and b['jackknife_se']: J['viscosity_density_exponent']['g' + g] = {'value': float(2 / 3 - np.log(b['value'] / a['value']) / (3 * np.log(10))),
            'se': float(np.hypot(b['jackknife_se'] / b['value'], a['jackknife_se'] / a['value']) / (3 * np.log(10)))}
    J['close_pairs'] = {}                                # 近い対の分布 ~ (距離)^p(0.2〜0.5 間隔で読む)と、いちばん近い対(間隔の倍)
    for f in sorted(glob.glob(D + '/E_*c2.2_s1.err')):
        t = open(f).read().split('\n'); g = np.array([float(z) for z in t[2].split()[1:]]); r = (np.arange(70) + .5) * .02
        s = (r > .2) & (r < .5) & (g > 3); p = np.polyfit(np.log(r[s]), np.log((g / r ** 2)[s]), 1, w=np.sqrt(g[s]))[0]
        J['close_pairs'][f.split('/')[-1][:-4]] = {'power': float(p), 'closest': float(r[np.nonzero(g)[0][0]]), 'ledger': float(t[0].split()[1])}
    open(out, 'w', encoding='utf-8').write(json.dumps({k: v for k, v in J.items() if v}, ensure_ascii=False, indent=1) + '\n')
if __name__ == '__main__': main(*sys.argv[1:3])
