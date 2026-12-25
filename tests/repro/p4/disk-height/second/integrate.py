# 縦の釣り合いを、別の解き方で: 面から外へ 4 次の刻みで積み、面の密度を、面密度に合うまで直す(height.py は、密度を置いて積み直す)。
# 後の半分は、板に無い項を足す: 円盤の面密度が、中心から外へ減る分の縦の力(板は、太陽の所の面密度が、どこまでも続くと見ている)。
# 使い方: OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p4/disk-height/second/integrate.py   → 横の integrate.json を書く。
import json, os
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); G = 4.300917e-6; Om = (229 - 1.7 * (8.2 - 8.122)) / 8.2; V0 = Om * 8.2
D = [(8.95679e8, 2.49955, 0, .3, 'e'), (1.83444e8, 3.02134, 0, .9, 'e'), (5.31319e7, 7, 4, .085, 's'), (2.17995e9, 1.5, 12, .045, 's')]
S0 = [S * np.exp(-8.2 / L - hole / 8.2) for S, L, hole, _h, _t in D]; nb = G * 8.88e9 / 8.2 ** 3


def solve(sg, al=1., ext=lambda z: 0 * z, S=S0, nu=nb, zm=14.):
    """縦の加速 = -al(4πG ∫ρ + nu z) - ext(z)。返り: 層ごとの(面密度 ÷(2 × 面の密度)・300〜1000 pc の傾き)[pc] と、面密度の合いの残り"""
    z = np.r_[np.linspace(0, 3, 601), np.linspace(3, zm, 441)[1:]]; S = np.array(S, float); sg = np.array(sg, float); n = len(S); r0 = S / .6 * np.ones(n)
    Ez = [ext(np.array(t)) for t in z]; Em = [ext(np.array((a + b) / 2)) for a, b in zip(z[:-1], z[1:])]
    for _ in range(80):
        M = 0.; q = np.zeros(n); Q = [q]; Cc = np.zeros(n)
        for i in range(len(z) - 1):
            h = z[i + 1] - z[i]
            def f(M, q, e, zz): r = r0 * np.exp(q); return r.sum(), -(al * (4 * np.pi * G * M + nu * zz) + e) / sg ** 2, r
            zc = (z[i] + z[i + 1]) / 2; k1 = f(M, q, Ez[i], z[i]); k2 = f(M + h / 2 * k1[0], q + h / 2 * k1[1], Em[i], zc); k3 = f(M + h / 2 * k2[0], q + h / 2 * k2[1], Em[i], zc); k4 = f(M + h * k3[0], q + h * k3[1], Ez[i + 1], z[i + 1])
            Cc = Cc + h / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]); M = M + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); q = q + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); Q.append(q)
        g = S / 2 / Cc
        if abs(g - 1).max() < 1e-5: break
        r0 = r0 * g ** .8
    Q = np.array(Q); k = (z > .3) & (z < 1.)
    return S / 2 / r0 * 1e3, [-1e3 / np.polyfit(z[k], Q[k, j], 1)[0] for j in range(n)], abs(g - 1).max()


def falloff(zz):
    """太陽の所での、円盤の縦の力(円盤の全部を足した分)と、板の分の差"""
    s = np.sinh(np.linspace(0, 12, 6000)) * 3e-4; s = s[s < 55]; ds = np.gradient(s); ph = (np.arange(240) + .5) * np.pi / 240; r = np.hypot(8.2 + s[:, None] * np.cos(ph), s[:, None] * np.sin(ph)); d = 0
    for S_, L, hole, h, t in D:
        sb = np.where(r < 48, S_ * np.exp(-r / L - hole / np.maximum(r, 1e-6)), 0).mean(1); u = (np.arange(400) + .5) / 400; l = -h * np.log(1 - u) if t == 'e' else 2 * h * np.arctanh(u); q = zz - np.r_[l, -l]
        d += G * 2 * np.pi * (sb[:, None] * s[:, None] * ds[:, None] * q / (s[:, None] ** 2 + q ** 2) ** 1.5).sum(0).mean() - 2 * np.pi * G * S_ * np.exp(-8.2 / L - hole / 8.2) * np.sign(q).mean()
    return d


out = {'check_one_layer_pc': float(solve([20.], S=[50e6], nu=0)[0][0]), 'slab': {}, 'slab_plus_falloff': {}}


def rows(to, nm, f=1., **k):
    o = to[nm] = {}
    for s in (15, 20, 25):
        h, sl, e = solve([s * f, 38 * f, 9 * f, 4 * f], **k); o['%d km/s' % s] = {'thin_pc': [float(h[0]), float(sl[0])], 'thick_at_38_pc': [float(h[1]), float(sl[1])], 'surface_density_residual': float(e)}
    print(nm, '%.0f / %.0f' % tuple(o['20 km/s']['thin_pc']), flush=True)


fB = 1 - (177.0 / V0) ** 2; fA = 1 - 177.0 / V0
rows(out['slab'], '引きずり無し')
for a in (.849, .795, .701): rows(out['slab'], '戻す力が a 倍: a = %g' % a, al=a)
for e in (1., fB, fA, .151): rows(out['slab'], '戻す加速: e = %.3f' % e, ext=lambda z: e * Om ** 2 * z)
for e in (fB, fA, .151):
    for w, nm in ((1, '変分'), (.5, '渦の半分')): rows(out['slab'], '速さが高さに比例する場(%s): e = %.3f' % (nm, e), ext=lambda z: w * e * V0 * Om * (z > 0))
zs = np.array([0, .15, .3, .6, 1.1, 2, 4, 8, 14.]); ex = np.array([0] + [falloff(t) for t in zs[1:]]); X = lambda t: np.interp(t, zs, ex)
rows(out['slab_plus_falloff'], '引きずり無し', ext=X)
for a in (.849, .701): rows(out['slab_plus_falloff'], '戻す力が a 倍: a = %g' % a, al=a, ext=lambda t: a * X(t))
rows(out['slab_plus_falloff'], '戻す加速: e = %.3f' % fB, ext=lambda t: X(t) + fB * Om ** 2 * t)
json.dump(out, open(os.path.join(H, 'integrate.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
