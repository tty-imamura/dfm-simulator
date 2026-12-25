# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p3/binary-rotation/masses.py > tests/repro/p3/binary-rotation/masses.txt(横の masses.json も書き直す)
# 二重パルサー J0737−3039 の、2 つの質量と、空間の回りの割合 f を、1 度に解く。f = 空間の回りの速さ ÷ 公転の速さ。
# 近点の進み = 1PN の式 × (1 − 4f/3)。質量比 R・形 s・大きさ r・時計の項 γ には、1PN の式を借りた(回りが効くかは、見ていない)。
# 観測の値は、全部、文献の値・原典は未照合。同じ解の中の量だが、相関の値が手元に無いので、幅は独立と置いた。測りを見た後の計算で、確かめに数えない。
import json, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
T = 4.925490947e-6; DAY = 86400.; YR = 365.25 * DAY; Pb = .1022515592972 * DAY; e = .087777036; xA = 1.415028299; n = 2 * np.pi / Pb
NAMES = ['進み', '質量比', 's', 'γ', 'r']; OBS = np.array([16.899321, 1.0714, .9999369, .384045, 6.163]); SIG = np.array([3.7e-5, .0011, 4.85e-6, 9.4e-5, .016])
def model(q):
    M, R, f = q; mB = M / (1 + R); mA = M - mB
    return np.array([np.degrees(3 * n ** (5 / 3) * (T * M) ** (2 / 3) / (1 - e * e)) * YR * (1 - 4 * f / 3), R, xA * n ** (2 / 3) * T ** (-1 / 3) * M ** (2 / 3) / mB,
                     1e3 * e * n ** (-1 / 3) * T ** (2 / 3) * M ** (-4 / 3) * mB * (mA + 2 * mB), 1e6 * T * mB])
def fit(use, held=None):
    """held が在れば、f をその値に留めて、質量だけを解く。"""
    q = np.array([2.587, 1.0714, 0.]) if held is None else np.array([2.587, 1.0714]); full = (lambda q: q) if held is None else (lambda q: np.r_[q, held]); F = lambda q: ((model(full(q)) - OBS) / SIG)[use]
    for _ in range(60):
        J = np.array([(F(q + d) - F(q - d)) / 2e-6 for d in np.eye(len(q)) * 1e-6]).T; step = np.linalg.lstsq(J, -F(q), rcond=None)[0]; q = q + step
        if abs(step).max() < 1e-13: break
    r = F(q); return q, np.linalg.inv(J.T @ J), float(r @ r)
def edge(use, best, chi, level):
    lo, hi = best, best + .02
    for _ in range(45):
        m = (lo + hi) / 2; lo, hi = (m, hi) if fit(use, m)[2] - chi < level else (lo, m)
    return lo
SETS = (('5 つの量', [0, 1, 2, 3, 4]), ('γ を使わない', [0, 1, 2, 4]), ('進み・質量比・s', [0, 1, 2]), ('進み・質量比・γ', [0, 1, 3]), ('進み・γ・s', [0, 2, 3]), ('進み・r・s', [0, 2, 4]))
rows = []; print('使った量 | f | 幅(1σ)| 中心 + 3σ | χ² の断面で読んだ 3σ の上の端 | 質量の和 | χ²')
for lab, use in SETS:
    q, C, chi = fit(use); s = float(C[2, 2] ** .5); up = edge(use, q[2], chi, 9.)
    rows.append(dict(use=[NAMES[i] for i in use], label=lab, f=float(q[2]), sigma=s, upper3sigma=float(q[2] + 3 * s), upperProfile=float(up), totalMass=float(q[0]), massRatio=float(q[1]), chi2=chi))
    print('%s | %.5f | %.5f | %.4f | %.4f | %.5f | %.2f' % (lab, q[2], s, q[2] + 3 * s, up, q[0], chi))
s5 = rows[0]['sigma']; print('一様な宇宙の回りの割合(約 1e-6〜6e-5)÷ 5 つの量の 1σ: %.1e〜%.2f 倍' % (1e-6 / s5, 6e-5 / s5))
json.dump(dict(rows=rows, uniformBackgroundOverSigma=[1e-6 / s5, 6e-5 / s5]), open(os.path.join(HERE, 'masses.json'), 'w'), ensure_ascii=False, indent=1)
