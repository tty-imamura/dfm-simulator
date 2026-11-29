// 第359便bd: 力の形 u(r) = E_X (1/r)^ν + これまでの引き合い を、与えられた値(文献の値・未照合)の的で当て直し、ν 10・11・12 を並べる口。診断だけ。
//   前の枝の lib(tests/lib-w358ba-force.mjs・tests/lib-w358bb-forcebox.mjs)を import して口を借り、本文は変えない。
//
// ■ 式の 1 枚(走行の前に書いた)
// (V) 力の形は前の lib のまま: u(r) = E (1/r)^ν − E r_c^{−ν} − ε (1/r − 1/r_c)(r < r_c = 4)。H₂ は長さ固定の一対・端の原子どうし 4 対の和。
// (F) 当て直し: 前の lib の solveEF をそのまま(範囲: 300 K の正面の折り返し 0.3〜3・ε は主の列の値の 0〜5 倍・収まり 1e-7 器・始めの点 3 つ)。
//       的だけを替える(気体ごとに 2 つ —— cm³/mol):
//         He: B(293.153 K) = 11.863・B(23.2 K) = 0/通常の水素: B(298.15 K) = 14.38・B(98.15 K) = −2.98。ν 10・11・12 とも同じ的。
// (B) He の B は台形 4 万点(乱数なし —— 誤差 0)。H₂ の B は向きの組の表(前の lib の tableHf —— 種 2・K 8000・nR 960)・誤差は向きの半分ずつの差の ½。
//       低い温度の量子の効きは入れない(古典の配置の積分のまま)。
// (K) 粘性・自己拡散: 前の lib の etaDiffF をそのまま(重み・乱数の引き方・道の積み方 c_N 0.02・c_F 0.05)。
// (C) 違う種の対: 前の lib の B2cross(H₂ の 2 つの端の和・向きはガウス–ルジャンドル 48 点・乱数なし)。
//       置き方 (ア) E_HM = √(E_He E_H)・ε_HM = √(ε_He ε_H)/(イ) 300 K の正面の折り返しが 2 つの気体の算術平均に成る E_HM・ε_HM は (ア)。2 つの気体は同じ ν。
//       前の lib の crossRule は ν 12 と前の当ての値に固定 —— ここでは値と ν を引数に取る crossRuleP を置く(同じ入力で同じ数に成る零試験を器に置く)。
export const LIB_VERSION = 'w358bd-refit-lib-1';
import * as F from './lib-w358ba-force.mjs';
import * as G from './lib-w358bb-forcebox.mjs';
export { F, G };

export const TARGETS_NEW = Object.freeze({ M: [[293.153, 11.863], [23.2, 0]], H: [[298.15, 14.38], [98.15, -2.98]] });
export const NU_LIST = Object.freeze([10, 11, 12]);
export const T_ETA4 = F.T_ETA; // 100・200・300・500 K(傾き —— 前の枝と同じ 4 点)
export const T_ETA5 = Object.freeze([100, 200, 300, 400, 500]);
export const T_BM = Object.freeze([5, 10, 15, 20, 23, 24, 100, 200, 300, 400, 500]);
export const T_BH = Object.freeze([50, 75, 80, 98.15, 100, 103.15, 113.15, 198.15, 200, 273.15, 298.15, 300, 323.15, 398.15, 400, 423.15, 500]);
export const T_BHM = Object.freeze([50, 90, 100, 200, 298.2, 300, 323.2, 348.2, 373.5, 400, 500]);

// 与えられた値(文献の値・未照合)—— 出典の名は、照合の後に書く(いまは、種別だけ)
export const GIVEN = Object.freeze({
  etaM: { src: '文献の値・未照合(計算値)', K: [100, 200, 300, 400, 500], v: [9.558, 15.137, 19.919, 24.272, 28.344] },
  etaH: { src: '文献の値・未照合', K: [100, 200, 300, 400, 500], v: [4.134, 6.758, 8.946, 10.919, 12.757] },
  slope: { M: 0.6750, H: 0.6999, note: '4 点(100・200・300・500 K)の ln η の直線の傾き' },
  rDeM: [{ v: 1.388, src: '文献の値・未照合(D の計算値と η から)' }, { v: 1.45, src: '文献の値・未照合(D の測定の当てはめから)' }],
  rDeH: { v: 1.22, src: '文献の値・未照合(D の測定の当てはめの外挿から)' },
  BM: { src1: '文献の値 1・未照合(計算値)', src2: '文献の値 2・未照合', src3: '文献の値 3・未照合(音速の測定から)',
    rows: { 5: [-64.566, -64.298, null], 10: [-23.285, -23.123, -23.64], 15: [null, -9.490, null], 20: [-2.842, -2.745, -1.96], 23: [-0.227, -0.1395, null], 24: [0.494, 0.579, null],
      100: [11.640, null, null], 200: [12.140, null, null], 300: [11.799, 11.819, null], 400: [11.383, null, null], 500: [10.991, null, null] }, Tzero: 23.2, extra: { 223.152: 12.091, 293.153: 11.863 } },
  BHn_calc: { src: '文献の値・未照合(通常の水素・計算値)', rows: { 50: [-33.6, 0.5], 75: [-12.2, 0.3], 100: [-2.3, 0.3] } },
  BHn_meas: { src: '文献の値・未照合(通常の水素・密度の測定から)', rows: { 98.15: -2.98, 103.15: -1.65, 113.15: 0.28, 198.15: 10.99, 273.15: 13.76, 298.15: 14.38, 323.15: 14.85, 398.15: 15.73, 423.15: 15.92 } },
  BHpara: { src: '文献の値・未照合(パラ水素)', rows: { 100: [-2.52], 80: [-10.42, -9.88], 50: [-33.85, -33.39] }, note: '50 K・80 K は 2 通りの表の読み(どちらとも決めない)' },
  BHall: { src: '文献の値・未照合(組成を分けない計算値)', rows: { 100: [-2.18, 0.26], 200: [10.99, 0.16], 300: [14.43, 0.11], 400: [15.69, 0.09], 500: [16.19, 0.09] } },
  BHM_calc: { src: '文献の値・未照合(計算値)', rows: { 50: [7.33, 0.14], 100: [14.47, 0.08], 200: [16.61, 0.05], 300: [16.59, 0.04], 400: [16.21, 0.03], 500: [15.77, 0.02] }, rigid300: 16.52 },
  BHM_meas: { src: '文献の値・未照合(測った値から)', rows: { 90: 12.8, 298.2: 15.60, 323.2: 15.66, 348.2: 15.24, 373.5: 15.61 } },
});

/** 当て直し(的だけを替えた solveEF) */
export function refit(kind, nu, ctx, targets = TARGETS_NEW[kind]) { return F.solveEF(kind, nu, ctx, { targets }); }
/** 文脈(H₂ は向きの表) */
export function ctxOf(kind, nu) { return kind === 'H' ? { nu, tab: F.tableHf(nu, { K: 8000, nR: 960, seed: 2 }) } : { nu }; }
/** B(cm³/mol)と誤差 */
export function Bcm3(kind, K, E, eps, ctx) { const b = F.Bf(kind, F.toT(K), E, eps, ctx); return { K, B: b.B * F.UNITS.vol, err: b.err * F.UNITS.vol }; }
/** B が 0 に成る温度(二分 —— lo〜hi K) */
export function Tzero(kind, E, eps, ctx, lo = 10, hi = 200) { const f = (K) => F.Bf(kind, F.toT(K), E, eps, ctx).B; if (!(f(lo) < 0 && f(hi) > 0)) return null; for (let i = 0; i < 60; i++) { const m = 0.5 * (lo + hi); if (f(m) < 0) lo = m; else hi = m; } return 0.5 * (lo + hi); }
/** 置き方 ア・イ(値と ν を引数に) */
export function crossRuleP(rule, PM, PH, nu, T = F.toT(300)) {
  const eps = Math.sqrt(PM.eps * PH.eps);
  if (rule === 'a') return { E: Math.sqrt(PM.E * PH.E), eps, nu };
  const rt = (E) => F.rTurn(E, nu, 2 * T), rHM = 0.5 * (rt(PM.E) + rt(PH.E)); return { E: 2 * T * Math.pow(rHM, nu), eps, nu, rt: [rt(PM.E), rt(PH.E), rHM] };
}
export function BHMcm3(K, cr) { return G.B2cross(F.toT(K), cr.E, cr.nu, cr.eps, 0.5 * F.UNITS.d) * F.UNITS.vol; }
