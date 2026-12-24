# 大きさの代数: 300 K・1 気圧のヘリウムで、器の数を物理の単位に直すと、どの大きさか。標準の書き方だけ。
# 使い方: python3 tests/repro/p5/thin-limit/forms.py [出力の JSON(既定 = 横の forms.json と比べるだけ)]
import json, math, os, sys
k, hbar, Rg = 1.380649e-23, 1.054571817e-34, 8.314462618
P, T = 101325., 300.
# 文献の値・原典は未照合: ヘリウムの原子量・粘り 1.99e-5 Pa s・第 2 ビリアル係数(cm^3/mol)・ヘリウムの原子の半径 130 pm・原子核の半径 1.68 fm
MASS_U, ETA_OBS, B2, RADIUS = 4.002602, 1.99e-5, {'He': 11.80, 'H2': 14.43, 'N2': -4.4726}, {'atom_130pm': 130e-12, 'nucleus_1.68fm': 1.68e-15}
I = 3.771                                                  # 合わせた数(m R^2 の倍)
G = (.31, .41, .97, 1.07)                                  # 動粘り ÷ (間隔 × 自転の速さ): 戻る道 0.1 の下と上・0.3 の下と上(先に別に書いた計算の数)
d0 = (k * T / P) ** (1 / 3); m = MASS_U * 1.66053907e-27
sR = math.sqrt(3 * k * T / (I * m))                        # PV = N k T と PV = (2/3)(自転の蔵) から
eta = [m * sR / d0 ** 2 * g for g in G]
out = {'spacing_nm': d0 * 1e9, 'spin_surface_speed_m_per_s': sR,
       'viscosity': [{'G': g, 'eta_Pa_s': e, 'literature_over_model': ETA_OBS / e} for g, e in zip(G, eta)],
       'literature_deviation_of_PV_percent': {n: 100 * b * 1e-6 * P / (Rg * T) for n, b in B2.items()},
       'spin_angular_momentum_over_hbar': {n: I * m * r * r * (sR / r) / hbar for n, r in RADIUS.items()},
       'viscosity_power_of_temperature': {'constant_density': .5, 'constant_pressure': .5 + 2 / 3 * (-1)}}
s = json.dumps(out, ensure_ascii=False, indent=1) + '\n'
if len(sys.argv) > 1: open(sys.argv[1], 'w', encoding='utf-8').write(s)
else:
    same = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'forms.json'), encoding='utf-8').read() == s
    print('forms.json と', '同じ' if same else '違う'); sys.exit(0 if same else 1)
