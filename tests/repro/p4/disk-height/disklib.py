# 銀河の円盤の高さの計算の、共通の入力・重みの場・縦の釣り合い。ほかの台本が読む。
# 単位: 長さ kpc・質量は太陽の質量・速さ km/s。文献の値は、どれも原典とは照らしていない。
import csv, json, os, re
import numpy as np
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))
G = 4.300917e-6; C = 299792.458; PI = np.pi
# 天の川の円盤の 4 成分: 面密度の中心の値・尺度の長さ・中の穴の長さ・縦の尺度の長さ・縦の形(e = 指数・s = sech²)。文献の値
DISK = {'薄い円盤': (8.95679e8, 2.49955, 0, .3, 'e'), '厚い円盤': (1.83444e8, 3.02134, 0, .9, 'e'), '原子の気体': (5.31319e7, 7, 4, .085, 's'), '分子の気体': (2.17995e9, 1.5, 12, .045, 's')}
SUN = 8.2   # 太陽の所の半径


class Galaxy: pass


def milkyway():
    q = Galaxy(); q.name = '天の川'; q.R0 = SUN
    q.surf = {k: (lambda r, k=k: np.where(r < 48, DISK[k][0] * np.exp(-r / DISK[k][1] - DISK[k][2] / np.maximum(r, 1e-6)), 0)) for k in DISK}
    q.shape = {k: (DISK[k][3], DISK[k][4]) for k in DISK}
    line = lambda R: 229.0 - 1.7 * (R - 8.122)            # 観測の速さの直線(文献の値)
    q.V = lambda r: np.where(r < 4, line(4) * r / 4, line(r))  # 4 kpc より内は、剛体の様に回ると置いた
    q.vN = float(np.interp(SUN, [5, 8.122, 10], [185.8, 177.4, 167.6]))   # 見える質量だけの速さ
    # バルジ: 軸の比 0.5 の楕円の殻。点を撒いて表す
    rng = np.random.default_rng(3); s = np.geomspace(1e-5, 12, 4000); w = (1 + s / .075) ** -1.8 * np.exp(-(s / 2.1) ** 2) * s * s * np.gradient(s)
    q.Mb = 9.84e10 * 4 * PI * .5 * w.sum(); cw = np.cumsum(w) / w.sum(); n = 60000
    ss = np.interp(rng.random(n), cw, s); mu = rng.uniform(-1, 1, n); ph = rng.uniform(0, 2 * PI, n); rc = ss * np.sqrt(1 - mu * mu)
    q.bulge = (rc * np.cos(ph), rc * np.sin(ph), .5 * ss * mu, rc)
    return q


def ngc3198(Y):
    """NGC 3198。Y は星の質量と光の比。縦の尺度の長さは、天の川の値を借りた(置いた)"""
    rw = json.load(open(os.path.join(ROOT, 'tests/fixtures/ngc3198-rotmod-w329b.json')))['rows']; g = lambda k: np.array([x[k] for x in rw], float)
    rN, Vo, Vg, Vd, SB = map(g, ('R', 'Vobs', 'Vgas', 'Vdisk', 'SBdisk'))
    hi = [(float(m[1]), float(l[2]) * 1.33e6) for l in csv.reader(open(os.path.join(ROOT, 'paper/data/cluster-galaxy-observations.csv'))) if l and l[0] == 'NGC 3198' and (m := re.match(r'sigma_hi\(r=([\d.]+) kpc\)', l[1]))]
    hx, hy = map(np.array, zip(*hi)); q = Galaxy(); q.name = 'NGC 3198(質量と光の比 %g)' % Y; q.R0 = 10.04; q.Mb = 0.; q.bulge = None
    q.surf = {'星': lambda r: np.where(r < 46, Y * 1e6 * np.interp(r, rN, SB), 0), '気体': lambda r: np.where(r < 46, np.interp(r, hx, hy), 0)}
    q.shape = {'星': (.3, 'e'), '気体': (.1, 's')}
    q.V = lambda r: np.interp(r, np.r_[0, rN], np.r_[0, Vo]); i = np.argmin(abs(rN - 10.04)); q.vN = np.sqrt(Vg[i] * abs(Vg[i]) + Y * Vd[i] ** 2)
    return q


def grid(lo=1e-4, n=900, m=180):
    """受け手を中心にした、面の中の升"""
    sg = np.r_[0, np.geomspace(lo, 60, n)]
    return (sg[1:] + sg[:-1]) / 2, np.diff(sg), (np.arange(m) + .5) * 2 * PI / m


def field(q, p, gr):
    """円盤の面の上の受け手に届く、重み 1/r^p の和と、重みつきの平均: 和・公転の回りの移動・渦の半分の回りの移動・2 つの回りの速さ"""
    sm, ds, ps = gr; R = q.R0; x = R + sm[:, None] * np.cos(ps); y = sm[:, None] * np.sin(ps); r = np.hypot(x, y); V = q.V(r); Om = V / np.maximum(r, 1e-6); e = 1e-3
    hv = .5 * (Om + (q.V(r + e) - q.V(np.maximum(r - e, 1e-9))) / (2 * e))
    cols = [Om * 0 + 1, Om * R, V * x / r + hv * (R - x), Om, hv]; out = np.zeros(len(cols))
    for k in q.surf:
        h, t = q.shape[k]; u = (np.arange(300) + .5) / 300; l = -h * np.log(1 - u) if t == 'e' else 2 * h * np.arctanh(u); l = np.r_[l, -l]; Sx = q.surf[k](r)
        av = np.array([(Sx * a).mean(1) * 2 * PI * sm * ds for a in cols]); out += av @ ((sm[:, None] ** 2 + (0. - l) ** 2) ** (-p / 2)).mean(1)
    if q.Mb:   # バルジは、1 kpc まで剛体・その先は 150 km/s で回ると置いた
        xb, yb, zb, rb = q.bulge; V = np.minimum(rb, 1) * 150.; Om = V / np.maximum(rb, 1e-9); hv = np.where(rb < 1, 150., 75. / np.maximum(rb, 1e-9))
        K = ((R - xb) ** 2 + yb ** 2 + (0. - zb) ** 2) ** (-p / 2)
        out += [q.Mb * (K * a).mean() for a in (1 + 0 * rb, Om * R, V * xb / np.maximum(rb, 1e-9) + hv * (R - xb), Om, hv)]
    W = out[0]; out = out / W; out[0] = W
    return out


def alphas(q, w, vN=None):
    """自分の重みの割合 a を、回転の速さだけから解く: (V - (1-a)U)(V - (1-a) R w̄) = a vN²。根を全部返す(縦の計算には、大きい方を使う)"""
    vN = q.vN if vN is None else vN; V0 = float(q.V(np.array(q.R0))); r = {}
    for nm, U, om in (('公転の回り', w[1], w[3]), ('渦の半分の回り', w[2], w[4])):
        f = lambda t: (V0 - (1 - t) * U) * (V0 - (1 - t) * q.R0 * om) - t * vN ** 2
        a = np.linspace(1e-6, 1, 4001); y = np.array([f(t) for t in a])
        r[nm] = [float(a[i] - y[i] * (a[i + 1] - a[i]) / (y[i + 1] - y[i])) for i in np.where(y[1:] * y[:-1] < 0)[0]]
    return r


# ---- 縦の釣り合い(傾きの項を無視した 1 次元の板)
Z = np.linspace(0, 1, 5001) ** 2 * 12.; DZ = np.diff(Z)
def cum(y): return np.r_[0, np.cumsum((y[1:] + y[:-1]) / 2 * DZ)]


def layers(M, s1, s2=38., f=1.):
    """太陽の所の 4 つの層と、見えている縦の散らばり: 薄い s1・厚い s2・気体 9 と 4 km/s(概数・出どころは照らしていない)"""
    S = [float(M.surf[k](SUN)) for k in DISK]
    return [(S[0], s1 * f), (S[1], s2 * f), (S[2], 9. * f), (S[3], 4. * f)]


def balance(L, nu2=0., al=1., az=0., tol=1e-6, nmax=3000):
    """L = [(面密度, 見えている散らばり)]。縦の加速 = al ×(重力)+ az。各層の密度と、留まったか(遠くで密度が落ちたか)"""
    rh = [s * np.exp(-Z / .3) / .6 for s, _ in L]; ok = False
    for _ in range(nmax):
        P = cum(al * (-4 * PI * G * cum(sum(rh)) - nu2 * Z) + az); new = []
        for s, sg in L:
            q = P / sg ** 2; y = np.exp(q - q.max()); new.append(y * s / 2 / cum(y)[-1])
        d = max(np.max(np.abs(a - b)) / b.max() for a, b in zip(rh, new)); rh = [.6 * a + .4 * b for a, b in zip(rh, new)]
        if d < tol: ok = True; break
    return rh, bool(ok and rh[0][-1] / rh[0][0] < 1e-3)


def heights(L, rh):
    """各層の、片側の高さ 2 通り [pc]: 面密度 ÷(2 × 面の密度)・300〜1000 pc の、密度の対数の傾きから"""
    k = (Z > .3) & (Z < 1.)
    return [[float(s / 2 / y[0] * 1e3), float(-1e3 / np.polyfit(Z[k], np.log(y[k] + 1e-300), 1)[0])] for (s, _), y in zip(L, rh)]
