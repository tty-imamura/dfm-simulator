# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/ring-band/band.py > tests/repro/p1/ring-band/band.txt
# 1925 年の地表の環: 2 つの数え方の線 ΔN(q) = (1 − q) ΔN(0) と、観測の帯、合う q。別の 2 つの測り(電波で地球を一周・東西へ運んだ時計)が読む q と、その幅。
#   ΔN(0) = 4 S Ω sinφ ÷ (λ c)。(a) = c/f1 で割る・(b) = 発光体の波長 λ0 で割る(2 倍)。横の band.json を書き直す。
# 寸法・緯度・波長・自転・観測は、文献の値・原典は未照合。± が標準偏差か確率誤差かは、照らしていない。
import json, os
from math import sin, radians, hypot, pi
HERE = os.path.dirname(os.path.abspath(__file__))
C = 299792458.; OM = 7.292115e-5; FT = .3048; S = 2010 * 1113 * FT ** 2; PHI = radians(41 + 46 / 60); LAM = 5700e-10; OBS, WID = .230, .005
OUT = dict(area_m2=S, band=[OBS - WID, OBS + WID], rows={}, lines={}); print('面積 %.1f m²・観測の帯 %.3f〜%.3f 縞' % (S, OBS - WID, OBS + WID))
N = 4 * S * OM * sin(PHI) / (LAM * C)
for name, k in (('(a) c/f1', 1), ('(b) λ0', 2)):
    n = k * N; q = 1 - OBS / n; w = WID / n; OUT['rows'][name] = dict(q0=n, times=(n - OBS) / WID, q=q, width=w, enters=[q - w, q + w])
    OUT['lines'][name] = [[i / 10, (1 - i / 10) * n] for i in range(11)]
    print('%s: q = 0 で %.4f 縞(差は、書かれた幅の %.1f 倍)・合う q = %.3f ± %.3f・線が帯に入る q %.4f〜%.4f' % (name, n, (n - OBS) / WID, q, w, q - w, q + w))
print('線の点(q・(a)・(b)):', ' '.join('%.1f/%.4f/%.4f' % (a[0], a[1], b[1]) for a, b in zip(*OUT['lines'].values())))
OUT['wavelength_width'] = 50 / 5700 * N; print('波長の幅 ± 50 Å が (a) へ与える幅 %.4f 縞' % OUT['wavelength_width'])
lo, hi = 5 / 350, 5 / 240; OUT['radio'] = [lo, hi]; print('電波で地球を一周: 残りの平均 5 ns ÷ 補正 240〜350 ns = %.3f〜%.3f(標準偏差ではない)。q = 1/2 は、その %.0f〜%.0f 倍' % (lo, hi, .5 / hi, .5 / lo))
# 運んだ時計: 東西の差の、回りの項だけが q で縮む(飛行機の高さまで q が変わらないと置く)。回りの項は、公開の運動の予測 −184・+96 ns を、速さの項と分けた値
R = 6378137.
T = OM * 2 * pi * R * R / C ** 2 * 1e9; K = (2 * pi * R) ** 2 / (2 * C * C) * 1e9; cE, cW = 184 / (T + K / (41.2 * 3600)), 96 / (T - K / (48.6 * 3600)); turn = T * (cE + cW)
pred = (179 + 96) - (144 - 184); meas = 273 - (-59); q = (pred - meas) / turn; narrow = hypot(10, 7) / turn; wide = hypot(10, 7, 14, 18, 18, 10) / turn
OUT['clocks'] = dict(difference_pred=pred, difference_meas=meas, turning_ns=turn, q=q, width_measured_only=narrow, width=wide, half_away=(.5 - q) / wide)
print('東西へ運んだ時計: 差の予測 %.0f・測り %.0f ± %.1f ns・回りの項 %.1f ns → q = %.3f ± %.3f(測りの幅だけ)・± %.3f(予測の重力 14・18 と運動 18・10 ns の幅も、独立と置いて 2 乗で足す)。q = 1/2 は、後の幅の %.1f 倍' % (pred, meas, hypot(10, 7), turn, q, narrow, wide, (.5 - q) / wide))
json.dump(OUT, open(os.path.join(HERE, 'band.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
