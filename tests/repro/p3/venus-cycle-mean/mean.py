# 走らせ方(公開の木の根から): OPENBLAS_NUM_THREADS=1 python3 -B tests/repro/p3/venus-cycle-mean/mean.py > tests/repro/p3/venus-cycle-mean/mean.txt
# 背景(銀河の側)の軸引きずりの大きさを、〈金星で、公転の 1 周の平均の太陽の側と等しい〉と置いた時の、軸の歳差の表と、金星の残り。
#   今の置き方 = 金星の、サンプルの初めの位置の近くで等しい。平均の置き方 = 1 周の平均のベクトルの大きさで等しい。どちらも〈置いた〉大きさで、計算の結果ではない。
# 隣の題 p3/precession の式(avg_sin.py。計算の核と同じ因子 sinθ 入り)と、核を道の 24 点で走らせた記録(orbit_points.json)を読む。横の mean.json を書き直す。
import json, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', 'precession'))
import avg_sin as a
norm = np.linalg.norm; g = a.g; av, pole, A_, k_, _ = a.average('金星'); K = float(norm(av)); FAC10 = 4.553319910754148e-12; YEAR = 365.25 * 86400
LAM = FAC10 * .4 * .16        # 係数 10 → 4 の読み替え: 天体の分 0.4³ = 0.064 倍
OUT = dict(K=K, factor=dict(now=LAM, mean=LAM * K)); prec = a.read('prec.json'); gm = prec['Omega_gal_rad_s'] * .064
print('置く大きさ(今の置き方 = 1): 平均の置き方 %.5f' % K)
for nm, x in (('今の置き方', 1.), ('平均の置き方', K)):
    w = gm * x; OUT['rate|' + nm] = dict(rad_s=w, arcsec_century=prec['gal_arcsec_cy'] * .064 * x, turn_years=2 * np.pi / w / YEAR)
    print('  %s: 銀河の公転の %.4e 倍・%.4e rad/s・%.3e 秒角/世紀・1 回り %.3e 年' % (nm, LAM * x, w, OUT['rate|' + nm]['arcsec_century'], OUT['rate|' + nm]['turn_years']))
print('表: 太陽の側/合成(背景 = 1)。今の置き方 → 平均の置き方。核 = 計算の核を道の 24 点で走らせた平均から'); OUT['table'] = {}
caK = norm(a.core_average('金星'))
for nm, ids in a.FAMILY.items():
    v, p, *_ = a.average(nm); c = a.core_average(nm); r = [norm(v), norm(v + g), norm(v) / K, norm(v / K + g), norm(c) / caK, norm(c / caK + g)]; OUT['table'][nm] = dict(zip(('sun_now', 'sum_now', 'sun_mean', 'sum_mean', 'core_sun_mean', 'core_sum_mean'), map(float, r)))
    q = v / K + g; OUT['table'][nm]['orbitSense_mean'] = '定まらない' if nm == '金星' else '同じ' if -q @ p > 0 else '逆'
    print('  %s %.5g/%.4f → %.5g/%.4f(核 %.5g/%.4f)・合成は公転に%s' % (nm, *r, OUT['table'][nm]['orbitSense_mean']))
tilt = float(np.degrees(np.arctan2(norm(np.cross(pole, -g)), abs(pole @ g)))); left = float(norm(av / K + g)); OUT['venus'] = dict(tilt=tilt, left=left, chord=2 * np.sin(np.radians(tilt / 2)), left_now=float(norm(av + g)), zero_projection=float(-(av @ pole) / (g @ pole)))
z = OUT['venus']; print('金星の残り: 今の置き方 %.3f %%・平均の置き方 %.3f %%(= 2 sin(%.4f 度 ÷ 2) = %.3f %%。金星の公転の軸と、銀河の公転の軸の、向きの差だけが残る)' % (100 * z['left_now'], 100 * left, tilt, 100 * z['chord']))
print('  公転の軸への射影が 0 に成るのは、今の大きさから %.2f %% 下げた所(平均の置き方の %.4f 倍)' % (100 * (1 - z['zero_projection']), z['zero_projection'] / K)); z['zero_over_mean'] = z['zero_projection'] / K
X, w, _, _ = a.orbit(a.FAMILY['金星']); r = norm(X, axis=1); m = norm(A_ * a.shape(X / r[:, None], k_), axis=1) / r ** 3 / a.K
OUT['start_day'] = [float(m.min()), float(m.max())]; print('今の置き方は、走りを始める日で動く: 大きさ %.4f〜%.4f(幅 %.4f)・その時の残り %.4f〜%.4f' % (m.min(), m.max(), np.ptp(m), *(lambda s: (min(s), max(s)))([norm(av / q + g) for q in m[::100]])))
def other(kk): f = A_ * a.shape(X / r[:, None], kk) / r[:, None] ** 3; return w @ f
print('平均で等しいと置く時の残り。双極子の係数 k: ' + '・'.join('%g で %.4f' % (q, norm(other(q) / norm(other(q)) + g)) for q in (1, 2, 3))); OUT['left_by_k'] = {'%g' % q: float(norm(other(q) / norm(other(q)) + g)) for q in (1, 2, 3)}
mean = dict(vector=K, size=float(w @ m), galaxy_axis=float(-(av @ g)), pole=z['zero_projection']); OUT['readings'] = mean
print('平均の取り方で置く大きさ: 平均のベクトル %.5f・大きさの時間平均 %.5f・銀河の公転の軸への射影 %.5f・金星の公転の軸への射影 %.5f(幅 %.4f)' % (*mean.values(), max(mean.values()) - min(mean.values())))
json.dump(OUT, open(os.path.join(HERE, 'mean.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
