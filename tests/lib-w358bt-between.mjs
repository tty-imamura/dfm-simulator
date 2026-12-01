// w358bt: 主の候補(押し返し 12 乗 + これまでの引き合い)と 9 乗 + 6 乗の列の「間」を、混ぜた形(冪 ν・割合 a)の格子で数える口。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bs-twoby2.mjs・lib-w358bo-rot2.mjs・lib-w358bj-hroute.mjs・lib-w361a-r96he.mjs)を import して口を借り、本文は変えない。
//   ファイルを読まない(読むのは器)。乱数を使わない。
//
// ■ 式の 1 枚(走行の前に固定 —— 動かさない)
// (M) 混ぜた形(冪 ν・割合 a): 同じ種の原子の対の位置のエネルギー
//       u(r) = (1 − a) U_old(r; E, S, ν) + a U_6(r; E, n₆ S, ν)
//       U_old = E r^{−ν} − E r_c^{−ν} − S(1/r − 1/r_c)(r < r_c = 4・外は 0)
//       U_6   = E r^{−ν} − (n₆ S) r^{−6}(切らない)
//     n₆ は、2 つの引き合いが、距離 r₀ = 1.3 で同じ大きさに成る数: S(1/r₀ − 1/r_c) = n₆ S r₀^{−6} → n₆ = r₀⁶ (1/r₀ − 1/r_c)(当てない)。
//     a = 0 は「ν 乗 + これまでの引き合い」(前の lib の formOld そのものを使う)・a = 1 は「ν 乗 + 6 乗」(C = n₆ S)。
//     r < r_c: u = E r^{−ν} − (1 − a)E r_c^{−ν} − (1 − a)S(1/r − 1/r_c) − a n₆ S r^{−6}
//     r ≥ r_c: u = a E r^{−ν} − a n₆ S r^{−6}(r_c で u は続く —— 傾きは続かない。これまでの形と同じ)
// (R) a > 0 の形は、前の lib の「切らない形」(kind 'r6')の口に乗せる: 掛ける数を E′ = a E・C′ = a n₆ S と置き、
//     基 b = [r^{−ν}/a − ((1 − a)/a) r_c^{−ν}, −((1 − a)/(a n₆))(1/r − 1/r_c) − r^{−6}](r < r_c)・[r^{−ν}, −r^{−6}](r ≥ r_c)とする。
//     u = E′ b₀ + C′ b₁。r_c の外は E′ r^{−ν} − C′ r^{−6} だけなので、前の lib の解析の尾(tailB —— 掛ける数 E′・C′・冪 ν)がそのまま使える。
//     当ては (ln E, ln S) で(E′・C′ は形から読む)。
// (He) ヘリウムの口(前の lib の 1 つの中心の粒の口): 293.153 K は展開(古典 + 1 次 + 2 次・R_m 6)・23.2 K は位相のずれの和
//     (ボース粒子・偶の l・R_m 5・束縛の項 boundMatch2 —— 偶の l 0・2・4)。当ての表の k の上の端は 23.2 K の e^{−30}。
//     行の B(5・10 K)は 50 K の e^{−30} の表(探索の記録の B の列と同じ端)・粘性は前の lib の etaRows(500 K の表・ボース粒子)。
// (H2) 2 個つないだ水素(道 D2・道 A —— 前の器の数え方のまま): 低い方の的(98.15 K)は道 D2(基底 パラ j 0, 2/オルト j 1, 3)・
//     高い方の的(298.15 K)は道 A(古典と回転 8x8・量子の差 2x2)。当ては固定点(量子の差を止めて内側で解く)。
export const LIB_VERSION = 'w358bt-between-lib-1';
import * as S from './lib-w358bs-twoby2.mjs';
const { J, L, Q, F, V, toT } = S;
export { S, J, L, Q, F, V, toT };

export const RC = 4;
export const R0 = 1.3;
export const n6Of = (r0 = R0, rc = RC) => Math.pow(r0, 6) * (1 / r0 - 1 / rc);
export const N6 = n6Of();
export const NU_GRID = Object.freeze([9, 10, 11, 12]);
export const A_GRID = Object.freeze([0, 0.25, 0.5, 0.75, 1]);

/** 混ぜた形の u・u′・u″(式そのもの —— 零試験 z1 の比べの相手)*/
export function mixU(r, nu, a, E, Sx, n6 = N6, rc = RC) {
  const ir = 1 / r, rn = E * Math.pow(ir, nu), i6 = Math.pow(ir, 6), C = a * n6 * Sx;
  if (r < rc) { const b = 1 - a, xr = E * Math.pow(1 / rc, nu);
    return [rn - b * xr - b * Sx * (ir - 1 / rc) - C * i6, -nu * rn * ir + b * Sx * ir * ir + 6 * C * i6 * ir, nu * (nu + 1) * rn * ir * ir - 2 * b * Sx * ir * ir * ir - 42 * C * i6 * ir * ir]; }
  return [a * rn - C * i6, -nu * a * rn * ir + 6 * C * i6 * ir, nu * (nu + 1) * a * rn * ir * ir - 42 * C * i6 * ir * ir];
}
/** 混ぜた形(a > 0 —— 切らない形の口に乗せる。式 (R))*/
export function mixGeneral(nu, a, E, Sx, n6 = N6, rc = RC) {
  if (!(a > 0)) throw new Error('mixGeneral: a > 0 だけ');
  const Ep = a * E, Cp = a * n6 * Sx, xr = Math.pow(1 / rc, nu), b = 1 - a;
  const uD = (r) => mixU(r, nu, a, E, Sx, n6, rc);
  return { kind: 'r6', mix: true, nu, a, n6, rc, Eraw: E, S: Sx, E: Ep, C: Cp, c: Cp, reach: Infinity, uD,
    uf: (r) => { const d = uD(r); return [d[0], -d[1]]; },
    b: (r) => { const ir = 1 / r; return r < rc ? [Math.pow(ir, nu) / a - (b / a) * xr, -(b / (a * n6)) * (ir - 1 / rc) - Math.pow(ir, 6)] : [Math.pow(ir, nu), -Math.pow(ir, 6)]; },
    bf: (r) => { const ir = 1 / r; return r < rc ? [(nu / a) * Math.pow(ir, nu + 1), -(b / (a * n6)) * ir * ir - 6 * Math.pow(ir, 7)] : [nu * Math.pow(ir, nu + 1), -6 * Math.pow(ir, 7)]; } };
}
/** 混ぜた形の口(a = 0 は前の lib の formOld —— ν 乗 + これまでの引き合い。a > 0 は mixGeneral)。P = { nu, a, E, S } */
export const mixForm = (P) => (P.a === 0 ? J.mkForm('old', P.E, P.S, P.nu) : mixGeneral(P.nu, P.a, P.E, P.S));
/** 基だけの形(道 D2 の表 —— 掛ける数 1・1。曲線は curvesX(SX, fm.E, fm.c) で)*/
export const mixForm0 = (P) => (P.a === 0 ? J.mkForm('old', 1, 1, P.nu) : (() => { const f = mixGeneral(P.nu, P.a, 1, 1); return f; })());

/* ───────── ヘリウム(1 つの中心の粒の口)───────── */
export const mHe = S.MASS.He, mH2 = S.MASS.H2;
export const HE_T = Object.freeze([[293.153, 11.863], [23.2, 0]]);
export const KLO_FIT = 23.2, KLO_ROWS = 50;
/** 当て(段 0 = 展開だけで 2 つの的 → 段 1 = 23.2 K を位相 + 束縛)—— lib-w358bs の fitOne と同じ止め方。y = (ln E, ln S) */
export function fitHe(P0, o = {}) {
  const [[K1, b1], [K2, b2]] = HE_T, kmax = S.kmaxAt(K2, mHe), mk = (y) => mixForm({ nu: P0.nu, a: P0.a, E: Math.exp(y[0]), S: Math.exp(y[1]) }), log = o.log ?? (() => {});
  let nEval = 0;
  const F0 = (y) => { const fm = mk(y); return [S.expB(fm, mHe, K1).exp12 - b1, S.expB(fm, mHe, K2).exp12 - b2]; };
  const s0 = L.solve2(F0, [Math.log(P0.E), Math.log(P0.S)], { tol: 1e-6, h: 1e-5 }); log('stage0', s0.status, s0.E, s0.C);
  const F1 = (y) => { nEval++; const fm = mk(y), tab = S.tabEven(fm, mHe, kmax), bd = S.boundEven(fm, tab); const r = [S.expB(fm, mHe, K1).exp12 - b1, S.phaseB(fm, K2, tab, bd).withBound - b2]; log('eval', nEval, Math.exp(y[0]), Math.exp(y[1]), r); return r; };
  const s1 = L.solve2(F1, [Math.log(s0.E), Math.log(s0.C)], { tol: o.tol ?? 1e-7, h: o.h ?? 1e-5, maxIt: o.maxIt ?? 12 });
  return { stage0: { E: s0.E, S: s0.C, status: s0.status, it: s0.it }, E: s1.E, S: s1.C, f: s1.f, status: s1.status, it: s1.it, nEval, hist: s1.hist.map((h) => ({ it: h.it, E: h.E, S: h.C, f: h.f })) };
}
/** 行の B(5・10 K …)—— 50 K の e^{−30} の表・束縛の項(boundMatch2)*/
export function heRows(fm, Ks = [5, 10]) {
  const tab = S.tabEven(fm, mHe, S.kmaxAt(KLO_ROWS, mHe)), bd = S.boundEven(fm, tab);
  return { kmax: tab.ks[tab.ks.length - 1], nk: tab.ks.length, bound: bd.map((b) => ({ l: b.l, n: b.n, EK: b.E.map((e) => e * F.UNITS.tau) })), rows: Ks.map((K) => { const p = S.phaseB(fm, K, tab, bd); return { K, B: p.withBound, noBound: p.noBound }; }) };
}

/* ───────── 鍵の 7 行(走行の前に固定)───────── */
export const GIVEN_KEY = Object.freeze({ He5: -64.566, He10: -23.285, eta300: 19.919, slope: 0.675, H50: -33.6, H500: 16.19, para50: -33.39 });
export const KEY_ROWS = Object.freeze(['He5', 'He10', 'eta300', 'slope', 'H50', 'H500', 'para50']);
/** 1.1 倍の数(2 つの形の差の大きさの小さい方 × 1.1 —— 決めの表の数のまま)*/
export const LIMIT = Object.freeze({ He5: 6.03, He10: 1.73, eta300: 1.10, slope: 0.0030, H50: 0.408, H500: 0.193, para50: 0.298 });
export const HE_KEYS = Object.freeze(['He5', 'He10', 'eta300', 'slope']);
export const H_KEYS = Object.freeze(['H50', 'H500', 'para50']);
/** ヘリウムの鍵の 4 行の差(B 5・10 K は cm³/mol・粘性は %・傾きは与えられた値との差)*/
export function heKey(B5, B10, eta300, slope) { return { He5: B5 - GIVEN_KEY.He5, He10: B10 - GIVEN_KEY.He10, eta300: 100 * (eta300 / GIVEN_KEY.eta300 - 1), slope: slope - GIVEN_KEY.slope }; }
export function hKey(B50, B500, pp50) { return { H50: B50 - GIVEN_KEY.H50, H500: B500 - GIVEN_KEY.H500, para50: pp50 - GIVEN_KEY.para50 }; }
/** 外れの度合い(差の大きさ ÷ 1.1 倍の数 の最大)と、決めの内の行の数 */
export function degree(d, keys) { let mx = -Infinity, nIn = 0; const per = {}; for (const k of keys) { if (d[k] == null || !Number.isFinite(d[k])) continue; const q = Math.abs(d[k]) / LIMIT[k]; per[k] = q; if (q > mx) mx = q; if (Math.abs(d[k]) <= LIMIT[k]) nIn++; } return { max: mx, nIn, per }; }
/** 水素を数える点の選び: 角でない点を、ヘリウムの外れの度合いの小さい順(同じなら冪の大きい方・割合の小さい方を先)*/
export function pickOrder(pts) { return pts.slice().sort((p, q) => (p.heMax - q.heMax) || (q.nu - p.nu) || (p.a - q.a)); }
export const isCorner = (nu, a) => (nu === 9 || nu === 12) && (a === 0 || a === 1);
