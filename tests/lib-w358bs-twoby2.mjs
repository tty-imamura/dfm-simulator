// w358bs: 押し返しの冪(12・9)× 引き合いの形(これまで・6 乗)の 2 × 2 の表と、原子 1 個の形にした水素(1 つの中心の粒)を数える口。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bj-hroute.mjs・lib-w358bi-r6.mjs・lib-w358bh-quantum.mjs・lib-w361a-r96he.mjs・lib-w360e-softgasq.mjs・lib-w358bo-rot2.mjs)を
//   import して口を借り、本文は変えない。ファイルを読まない(読むのは器)。乱数を使わない。
//
// ■ 形の 4 つの角(同じ種の原子の対の u —— 長さの単位は ℓ)
//   主の候補(押し返し 12 乗 + これまでの引き合い): mkForm('old', E, ε, 12) = E r^{−12} − E r_c^{−12} − ε(1/r − 1/r_c)(r < r_c = 4)
//   9 乗 + これまでの引き合い: mkForm('old', E, ε, 9)(同じ口に冪 9 を渡す —— 4 で切る形はそのまま)
//   12 乗 + 6 乗: mkForm('r6', E, C, 12) = E r^{−12} − C r^{−6}(切らない)
//   9 乗 + 6 乗の列: mkForm('r6', E, C, 9) = E r^{−9} − C r^{−6}(切らない)
//   どの角も、当てる数は気体ごとに 2 つ(E と、ε か C)・的は 2 つ(これまでと同じ)。
//
// ■ 1 つの中心の粒の口(ヘリウムの口に、質量と的を渡す形)
//   (B) 高い方の的は展開(古典 + 1 次 + 2 次・R_m 6 —— L.BexpG)。低い方の的と、行の B は、位相のずれの和(ボース粒子・スピン 0 —— 偶の l・入れ替えの項つき)
//       + 束縛の状態の項 Σ(e^{−βE_b} − 1)(束縛の状態は boundMatch2 の口 —— 偶の l 0・2・4)。R_m 5 で切った u の位相 + R_m の外の古典の尾(切らない形)。
//       位相の表の k の上の端は、低い方の的の温度の e^{−30}(当ての表)と、500 K の e^{−30}(高い温度の行)。
//   (H1) 原子 1 個の形にした水素: 質量は水素の分子の質量 2 m_H・中心は 1 つ(向きも、回転も無い —— パラとオルトの別も無い)。統計はヘリウムの口のまま(ボース粒子・スピン 0)。
//   (Fit) 当て: (ln E, ln c) のニュートン(L.solve2)。始めの点は、2 つの的を展開(1 次 + 2 次)だけで当てた点(段 0)。
//
// ■ 2 個つないだ水素(道 D2・道 A —— 前の lib の口のまま)
//   低い方の的(98.15 K)は道 D2(回転の準位 パラ j 0, 2/オルト j 1, 3 の基底で対角にした曲線ごとの、区別できる粒の位相のずれの和)・高い方の的(298.15 K)は道 A
//   (向きを線に対して止めた形の位相のずれの和 —— 古典と回転は 8x8・量子の差は 2x2)。当ては固定点(量子の差を止めて内側で解く —— 前の器と同じ止め方)。
//
// ■ 効き方(C): 当てた数のまま、押し返しの強さ E だけ・引き合いの強さ(ε か C)だけを (1 ± δ) 倍にした B の中心の差分 ÷ (100δ)(cm³/mol ÷ 1%)。
// ■ 物差し(D): 量子の度合い Λ = h ÷ (r_min √(m w))(h = 2π√q0 —— q0 = ħ² の器の単位・m は粒の質量・r_min と w は井戸の底の距離と深さ)・換算の温度 T ÷ w。
export const LIB_VERSION = 'w358bs-twoby2-lib-1';
import * as J from './lib-w358bj-hroute.mjs';
const L = J.L, Q = J.Q, F = J.F, V = J.V, toT = J.toT;
export { J, L, Q, F, V, toT };
export const MASS = Object.freeze({ He: Q.MASS.He, H2: J.mH2 });

/** 形(P = { kind: 'old' | 'r6', nu, E, c })*/
export const formOf = (P) => J.mkForm(P.kind, P.E, P.c, P.nu);
export const kmaxAt = (K, m, f = 30) => Math.sqrt(f * toT(K) / (Q.Q0 / m));
/** 偶の l の位相の表(R_m 5 で切った u)—— ks を渡すと、その k の列 */
export function tabEven(fm, m, kmax, o = {}) { return L.phaseTableG(fm, m, o.ks ? { ks: o.ks, parity: 'even', Rm: 5 } : { kmax, parity: 'even', Rm: 5 }); }
/** 束縛の状態(偶の l 0・2・4): way 'match' = boundMatch2(κ の上の端は井戸の深さから)/'nodes' = 前の lib の boundStates(r_c で数える) */
export function boundEven(fm, tab, way = 'match', ls = [0, 2, 4]) {
  if (way === 'nodes') return ls.map((l) => Object.assign({ l }, Q.boundStates(l, (r) => fm.uD(r)[0] / tab.A, Q.RC, tab.A)));
  const Rr = tab.Rr ?? 5, A = tab.A, uO = (r) => (r < Rr ? fm.uD(r)[0] : 0) / A;
  let um = 0; for (let r = 0.3; r < Rr; r += 0.001) { const v = uO(r); if (v < um) um = v; }
  const kmx = Math.max(6, 1.05 * Math.sqrt(-um) + 0.5);
  return ls.map((l) => { const b = J.boundMatch2(l, uO, Rr, A, { h: 0.002, kmax: kmx }); return { l, n: b.n, E: b.E }; });
}
/** 展開の B(cm³/mol —— 古典・1 次・2 次・和)*/
export function expB(fm, m, K) { const e = L.BexpG(toT(K), fm, m, { Rm: 6 }); return { cl: e.Bc * V, q1: e.B1 * V, q2: e.B2 * V, exp12: (e.Bc + e.B1 + e.B2) * V }; }
/** 位相のずれの和の B(cm³/mol —— ボース粒子。束縛の項を足す/足さない)*/
export function phaseB(fm, K, tab, bound) { const b = L.BphaseG(toT(K), fm, tab, 'bose', bound); return { withBound: b.withBound * V, noBound: b.noBound * V }; }

/** 1 つの中心の粒の当て: targets = [[K1, b1](展開), [K2, b2](位相 + 束縛)]。start = { kind, nu, E, c } */
export function fitOne(start, m, targets, o = {}) {
  const [[K1, b1], [K2, b2]] = targets, kmax = kmaxAt(K2, m), mk = (y) => J.mkForm(start.kind, Math.exp(y[0]), Math.exp(y[1]), start.nu), log = o.log ?? (() => {});
  let nEval = 0;
  // 段 0: 2 つの的を展開(1 次 + 2 次)だけで
  const F0 = (y) => { const fm = mk(y); return [expB(fm, m, K1).exp12 - b1, expB(fm, m, K2).exp12 - b2]; };
  const s0 = o.skip0 ? { E: start.E, C: start.c, status: 'skipped', it: 0 } : L.solve2(F0, [Math.log(start.E), Math.log(start.c)], { tol: 1e-6, h: 1e-5 });
  log('stage0', s0.status, s0.E, s0.C);
  // 段 1: 低い方の的は位相のずれの和 + 束縛の項
  const F1 = (y) => { nEval++; const fm = mk(y), tab = tabEven(fm, m, kmax), bd = boundEven(fm, tab); const r = [expB(fm, m, K1).exp12 - b1, phaseB(fm, K2, tab, bd).withBound - b2]; log('eval', nEval, Math.exp(y[0]), Math.exp(y[1]), r); return r; };
  const s1 = L.solve2(F1, [Math.log(s0.E), Math.log(s0.C)], { tol: o.tol ?? 1e-7, h: o.h ?? 1e-5, maxIt: o.maxIt ?? 12 });
  return { stage0: { E: s0.E, C: s0.C, status: s0.status, it: s0.it }, E: s1.E, c: s1.C, f: s1.f, status: s1.status, it: s1.it, nEval, hist: s1.hist.map((h) => ({ it: h.it, E: h.E, c: h.C, f: h.f })) };
}
/** 1 つの中心の粒の B の行: Ks の列を 2 枚の表(低い方の的の温度の端・500 K の端)で。split より下は低い表 */
export function oneRows(P, m, Ks, o = {}) {
  const fm = formOf(P), Klo = o.Klo, split = o.split ?? 150, out = { lo: null, hi: null, rows: [] };
  const need = (lo) => Ks.some((K) => (lo ? K < split : K >= split));
  if (need(true)) { const tab = tabEven(fm, m, kmaxAt(Klo, m)), bd = boundEven(fm, tab); out.lo = { kmax: tab.ks[tab.ks.length - 1], nk: tab.ks.length, bound: bd.map((b) => ({ l: b.l, n: b.n, EK: b.E.map((e) => e * F.UNITS.tau) })), tab, bd }; }
  if (need(false)) { const tab = tabEven(fm, m, kmaxAt(500, m)), bd = boundEven(fm, tab); out.hi = { kmax: tab.ks[tab.ks.length - 1], nk: tab.ks.length, bound: bd.map((b) => ({ l: b.l, n: b.n, EK: b.E.map((e) => e * F.UNITS.tau) })), tab, bd }; }
  for (const K of Ks) { const T = K < split ? out.lo : out.hi, p = phaseB(fm, K, T.tab, T.bd), e = expB(fm, m, K); out.rows.push({ K, B: p.withBound, noBound: p.noBound, exp12: e.exp12, cl: e.cl, table: K < split ? 'lo' : 'hi' }); }
  delete out.lo?.tab; delete out.lo?.bd; delete out.hi?.tab; delete out.hi?.bd;
  return out;
}
/** 井戸の姿(0 を横切る距離・底の距離・底の深さ —— 1 つの対の u。数え直す: r 0.5〜4 の刻み 1e-5 の後、黄金分割で底を詰める)*/
export function wellOf(fm) {
  const u = (r) => fm.uD(r)[0]; let r0 = null, rm = 0.5, um = Infinity;
  for (let r = 0.5; r < 3.99; r += 1e-4) { const v = u(r); if (v < um) { um = v; rm = r; } if (r0 === null && v < 0) { let a = r - 1e-4, b = r; for (let i = 0; i < 80; i++) { const c = 0.5 * (a + b); if (u(c) > 0) a = c; else b = c; } r0 = 0.5 * (a + b); } }
  let a = rm - 2e-4, b = rm + 2e-4; const g = (Math.sqrt(5) - 1) / 2; for (let i = 0; i < 100; i++) { const c = b - g * (b - a), d = a + g * (b - a); if (u(c) < u(d)) b = d; else a = c; }
  const rmin = 0.5 * (a + b), w = -u(rmin); return { r0, rmin, w, wK: w * F.UNITS.tau };
}
/** 量子の度合い Λ = 2π√q0 ÷ (r_min √(m w)) */
export const lambdaQ = (rmin, m, w) => 2 * Math.PI * Math.sqrt(Q.Q0) / (rmin * Math.sqrt(m * w));
/** 効き方: f(P) の (1 ± δ) の中心の差分 ÷ (100δ)。which = 'E' | 'c' */
export const scaleP = (P, which, s) => Object.assign({}, P, which === 'E' ? { E: P.E * s } : { c: P.c * s });
export const centralPer1 = (fp, fm, delta) => (fp - fm) / (2 * 100 * delta);
/** 読み方の決め(1 行): open = ||d9| − |dM||。open < width なら「分けない」・そうでなければ差の大きさが小さい方 */
export function readRow(dMain, d96, width) { const a = Math.abs(dMain), b = Math.abs(d96), open = Math.abs(a - b); return { open, width, verdict: open < width ? 'none' : (b < a ? 'r6nu9' : 'old12') }; }
/** 読み方の決め(行の列): 残りの行の多い方 */
export function readAll(rows) { const n9 = rows.filter((r) => r.verdict === 'r6nu9').length, nM = rows.filter((r) => r.verdict === 'old12').length, n0 = rows.filter((r) => r.verdict === 'none').length;
  const conclusion = n9 > nM ? 'heliumSide' : nM > n9 ? 'hydrogenSide' : 'cannotSeparate'; return { n9, nM, n0, conclusion }; }
