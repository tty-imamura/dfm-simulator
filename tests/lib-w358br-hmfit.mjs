// w358br: ヘリウムと水素の違う種の対の項 B₁₂ について、違う種の対の数を 1 つだけ倍率で動かし、300 K の 1 点の値に当てる口。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bq-hmix.mjs ほか)を import して口を借り、本文は変えない。同じ種の対の数(水素・ヘリウム)は動かさない。
//
// ■ 式の 1 枚(走行の前に書いた)
// (P) 同じ種の対の数: lib-w358bq-hmix の PH(水素)・PM(ヘリウム)をそのまま(替えない)。形 2 つ: old12 = 主の候補(押し返し 12 乗 + これまでの引き合い)・
//     r6nu9 = 9 乗 + 6 乗の列。
// (C0) 基の違う種の対の数 = lib-w358bq-hmix の crossRule('a')(押し返しの強さ E_HM = √(E_He E_H)・引き合いの強さ c_HM = √(c_He c_H))。
// (R) 主の列: E_HM → k_R · E_HM(c_HM は基のまま)。
// (C) 並べる列: c_HM → k_C · c_HM(E_HM は基のまま)。c は 9 乗 + 6 乗の列では C・主の候補では ε。
// (T) 的は 1 つ: B₁₂(300 K) = 16.59 cm³/mol。k は 300 K の 1 点だけで当てる(割線の法 —— 残りの絶対値が 1e-8 を下回るか、12 回か、渡した秒数で止める —— 続きは止まった 2 点から)。
// (B) B₁₂ の作りは前の lib と同じ: 50・100 K = 水素の基底 パラ j 0, 2/オルト j 1, 3 の曲線(hmCurves・hmBD —— kmax は 100 K の因子 30)。
//     200・300・400・500 K = 向きを止めた形の位相のずれ + 回転の 1 次(下の routeA —— 前の lib の hmRoutes の A の部分だけを写した。kmax は 500 K の因子 30)。
//     routeA は、前の hmRoutes が同時に数える「θ で均した形」の表を数えないだけで、A の数の式は同じ(零試験で前の正本の数に戻ることを見る)。
// ■ 落としているもの: 回転の準位が 2 つ上の分子の熱の重み(50・100 K)・線が回ることで曲線どうしが混ざる効き・水素の伸び縮み・基底の打ち切り・
//   道 A の並進の直交の成分・同じ粒の入れ替え。
export const LIB_VERSION = 'w358br-hmfit-lib-1';
import * as H from './lib-w358bq-hmix.mjs';
const { K, J, L, Q, F, V, toT } = H;
export { H, K, J, L, Q, F, V, toT };
export const FORMS = H.FORMS;
export const MODES = Object.freeze(['R', 'C']);
export const TARGET = Object.freeze({ K: 300, v: 16.59 });

/** 基の違う種の対の数(置き方 ア)*/
export function baseCross(f) { return H.crossRule('a', H.PM[f], H.PH[f]); }
/** 倍率 k を入れた違う種の対の数。mode R: E に掛ける・C: c に掛ける */
export function crossK(f, mode, k) { const b = baseCross(f); if (!(Number.isFinite(k) && k >= 0)) throw new Error('crossK: k ' + k);
  if (mode === 'R') return { kind: b.kind, nu: b.nu, E: k * b.E, c: b.c };
  if (mode === 'C') return { kind: b.kind, nu: b.nu, E: b.E, c: k * b.c };
  throw new Error('crossK: mode ' + mode); }

function tabU(f, Rm, hu) { const n = Math.round(Rm / hu), ut = new Float64Array(n + 2); for (let i = 0; i <= n + 1; i++) ut[i] = i === 0 ? Infinity : f(i * hu);
  return (r) => { if (!(r < Rm)) return 0; const x = r / hu, i = Math.floor(x), fr = x - i, a = ut[i], b = ut[i + 1]; return !Number.isFinite(a) || !Number.isFinite(b) ? Infinity : a * (1 - fr) + b * fr; }; }
/** 道 A だけ(前の lib の hmRoutes の A と同じ式)—— cm³/mol の行 */
export function routeA(fm, Ks, kmaxK = 500, o = {}) { const Rm = o.Rm ?? 5, hu = o.hu ?? 0.0005, m2 = 2 * J.muHM, kmax = Math.sqrt(30 * toT(kmaxK) * m2 / Q.Q0), Ts = Ks.map(toT), gQ = J.thGrid(o.nQ ?? 4), gF = J.thGrid(o.nF ?? 16);
  const clF = J.hmClT(Ts, fm, gF), clQ = J.hmClT(Ts, fm, gQ, { Rcut: Rm, Rm, nR: 5000 });
  const dQ = Ts.map(() => 0); gQ.forEach((g, i) => { const uf = tabU((r) => J.hmEval(fm, g.th, r).u, Rm, hu), tab = Q.phaseTable({ ufun: uf, rc: Rm }, m2, { kmax, parity: 'all' }), bd = J.boundAll((r) => uf(r) / tab.A, Rm, tab.A);
    Ts.forEach((T, t) => { dQ[t] += g.w * (Q.Bphase(T, tab, 'boltz', bd) - clQ[t].per[i].Bc); }); });
  return Ks.map((Kk, t) => ({ K: Kk, B12: (clF[t].Bc + clF[t].rot + dQ[t]) * V, cl: clF[t].Bc * V, rot: clF[t].rot * V, dQ: dQ[t] * V })); }
/** 300 K の B₁₂(当ての 1 回)*/
export function B300(f, mode, k) { return routeA(H.formOf(crossK(f, mode, k)), [TARGET.K])[0].B12; }
/** 割線の法で k を当てる。k0・k1 = 初めの 2 点(f0 = 既に数えた B300(k0) を渡してよい)*/
export function fitK(f, mode, k0, k1, o = {}) { const tol = o.tol ?? 1e-8, nmax = o.nmax ?? 12, tmax = o.tmaxSec ?? Infinity, ts = Date.now(), hist = [], g = (k) => { const B = B300(f, mode, k), r = B - TARGET.v; hist.push({ k, B, res: r }); return r; };
  let a = k0, fa = o.f0 != null ? o.f0 - TARGET.v : g(k0), b = k1, fb = g(b); if (o.f0 != null) hist.unshift({ k: k0, B: o.f0, res: fa, given: true });
  for (let it = 0; it < nmax && Math.abs(fb) > tol; it++) { if (fb === fa || (Date.now() - ts) / 1000 > tmax) break; let c = b - fb * (b - a) / (fb - fa); if (!(c >= 0)) c = 0.5 * b; a = b; fa = fb; b = c; fb = g(b); }
  return { k: b, res: fb, conv: Math.abs(fb) <= (o.conv ?? 1e-6), hist }; }
/** 6 温度の B₁₂(50・100 K = 広げた基底・set 0 も返す/200〜500 K = 道 A)と曲線の姿 */
export function rowsAll(cr) { const fm = H.formOf(cr), CV = H.hmCurves(fm, 1), bd = H.hmBD(fm, CV, [50, 100]), CV0 = H.hmCurves(fm, 0), bd0 = H.hmBD(fm, CV0, [50, 100]), ra = routeA(fm, [200, 300, 400, 500]);
  const am = H.atomMin(cr), curveMin = CV.list.map((c) => { const m = K.curveMin(c.V, CV.h, CV.n); return { name: c.name, m: c.m, rmin: m.rmin, uminK: m.umin * F.UNITS.tau }; });
  return { rows: [...bd.rows.map((q, i) => ({ K: q.K, B12: q.B12, para: q.para, ortho: q.ortho, B12set0: bd0.rows[i].B12 })), ...ra], nb: bd.nb, sigma: (() => { try { return H.sigmaOf(cr); } catch (e) { return null; } })(), atomMin: { rmin: am.rmin, uminK: am.umin * F.UNITS.tau }, curveMin }; }
export const GIVEN = H.GIVEN;
