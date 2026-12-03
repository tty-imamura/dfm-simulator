// w358bu: 混ぜた形の割合 a = 1(押し返し ν 乗 + 6 乗の引き合い・切らない)の線の上で、冪 ν を端数にした点を数える口。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bt-between.mjs —— 混ぜた形・ヘリウムの当てと行・鍵の 7 行・1.1 倍の数)を import して口を借り、本文は変えない。
//   2 個つないだ水素の口(道 D2・道 A)は、前の器 tests/exp-w358bt-between.mjs の中の関数を、そのまま写した(器は import できない形のため)。
//   ファイルを読まない(読むのは器)。乱数を使わない。
//
// ■ この lib の点は、全部「後から足した点」(冪 9・10・11・12 × 割合 0〜1 の 20 点の格子の外)。格子の 20 点の結果は動かさない。
// ■ 式(前の lib のまま —— 動かさない): u(r) = E r^{−ν} − n₆ S r^{−6}(a = 1・切らない)・n₆ = r₀⁶ (1/r₀ − 1/r_c)(r₀ 1.3・r_c 4)。
//   冪が端数でも式は同じ(r^{−ν} を Math.pow で数える)。壁の中を手で切らない。
// ■ 足す点(走行の前に固定・順も固定): a = 1 の線の上で ν = 9.5 → 9.25 → 9.75(ヘリウム: 当て → 鍵の 4 行 → 井戸の姿)。
//   時間が在れば: (ア) 水素の 2 点め(ヘリウムの外れの度合いが 2 番めに小さい点)/(イ) ヘリウムの 1 点 (ν, a) = (10, 0.875)。
// ■ 決め(前の lib の LIMIT —— 1.1 倍の数をそのまま): (H1) 3 点のうちに、ヘリウムの鍵の 4 行が全部 |差| ≤ 1.1 倍の数 の点が在るか。
//   (H2) 3 点のうち、ヘリウムの外れの度合い(|差| ÷ 1.1 倍の数 の最大)が最も小さい点を 1 つ(同じ数なら冪の大きい方)。
//   その点で水素(道 D2 の当て → 鍵の 3 行)を数え、鍵の 7 行の全部が |差| ≤ 1.1 倍の数 か。
export const LIB_VERSION = 'w358bu-frac-lib-1';
import * as B from './lib-w358bt-between.mjs';
import * as X from './lib-w358bo-rot2.mjs';
const { S, J, L, Q, F, V, toT } = B;
export { B, X, S, J, L, Q, F, V, toT };
export const K = X.K;

export const LABEL = '後から足した点';
export const A_LINE = 1;
export const ADD_NU = Object.freeze([9.5, 9.25, 9.75]);
export const EXTRA_HE = Object.freeze({ nu: 10, a: 0.875 });

/** ヘリウムの当ての始めの点(走行の前に固定): a = 1 の線の上は、記録の冪 9 と冪 10 の点(E・S)の対数の、冪 ν での線形の内挿。
 *  (10, 0.875) は、前の枝の (10, 0.75) の当ての数と、記録の (10, 1) の点の、対数の、割合での線形の内挿。p0・p1 = { E, S }、t ∈ [0, 1] */
export const logLerp = (p0, p1, t) => ({ E: Math.exp((1 - t) * Math.log(p0.E) + t * Math.log(p1.E)), S: Math.exp((1 - t) * Math.log(p0.S) + t * Math.log(p1.S)) });

/** 水素を数える点の選び: ヘリウムの外れの度合いの小さい順(同じ数なら冪の大きい方を先)*/
export function pickH2(pts) { return pts.slice().sort((p, q) => (p.heMax - q.heMax) || (q.nu - p.nu)); }

/** 零試験 z3 の代表の 6 点 */
export const Z3_RS = Object.freeze([0.9, 1.1, 1.3, 2.0, 3.5, 4.5]);

/* ───────── 2 個つないだ水素(道 D2 + 道 A)—— 前の器の関数のまま ───────── */
export const gridOf = (s) => { const [a, b] = s.split('x').map(Number); return J.orientGrid(a, b); };
export const KMD = 113.15;
export function routeA(Ts, fm, kmax) { const gF = gridOf('8x8'), gQ = gridOf('2x2'), OP = J.orientPhase(fm, gQ, kmax), d = J.orientDQT(Ts, OP, fm), cl = J.orientClT(Ts, fm, gF);
  return Ts.map((T, i) => ({ tot: (cl[i].Bc + cl[i].rot) * V + d[i].dQ * V, cl: cl[i].Bc * V, rot: cl[i].rot * V, dQ: d[i].dQ * V })); }
export const mkSX = (set, P, o = {}) => { const fm0 = B.mixForm0(P); return X.tablesX(X.setupsX(set, fm0, { nc: 12, nh: 12, names: o.names }), fm0, { Rm: 5, h: 0.0005, Rmin: 0.4 }); };
export function routeDX(Ks, CX, fm) { const Ts = Ks.map(toT), rr = X.phaseX(Ts, CX, J.kmaxH(KMD));
  return { info: rr.info, rows: Ks.map((Kk, i) => { const tl = K.tailD(Ts[i], fm), q = rr.rows[i], pr = {}; for (const [nm, x] of Object.entries(q.pairs)) pr[nm] = { B: (x.Bphase + tl) * V, cl: (x.Bcl + tl) * V };
    const wsum = CX.reduce((s, p) => s + p.w, 0); return { K: Kk, B: wsum > 0.999 ? (q.Bphase + tl) * V : null, pairs: pr }; }) }; }
/** 水素の当ての始めの点(走行の前に固定 —— 前の器と同じ): 4 つの角の当ての数の、対数の双線形の内挿(冪は (ν − 9)/3・割合は a)。c = { '9,0', '12,0', '9,1', '12,1' } */
export const h2start = (nu, a, c) => { const t = (nu - 9) / 3;
  const bil = (k) => Math.exp((1 - t) * (1 - a) * Math.log(c['9,0'][k]) + t * (1 - a) * Math.log(c['12,0'][k]) + (1 - t) * a * Math.log(c['9,1'][k]) + t * a * Math.log(c['12,1'][k])); return { E: bil('E'), S: bil('S') }; };
