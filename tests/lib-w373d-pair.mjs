// 第373便d(原仮定者の文(2026-12-06)「計算はK1のまま。」): **局所重力 G_loc の置き方を比べる 2 体の本の lib**
//   (器が渡した宣言 J.decl と数から門を作る純関数・自己試験・走らせる所 pairRun)。計算の核は変えない・新しい式は無い。
//
// ■ 量: (この本 − OFF) ÷ (1PN − OFF)。OFF = 本の abBody の宣言(引きずりと G_loc を切った、重力だけの 2 体)・1PN = 同じ質量と初めの置き方の geoPN=1 の写し。
//   近点の移動は離心ベクトルの回帰(tests/exp-w321b-geo3bin.mjs の runBook の rate)・8 公転・刻み h・h/2・h/4。門は h/4 の比 1 つ(h と h/2 は並べて置く —— 刻みの感度)。
// ■ 机の式(どちらも、器を書く前に見ていた —— 独立の裏づけではない): 受ける側・次数 2 で 1 + (4/3)η、対称・次数 4 で 1(η = m₁m₂ ÷ M²)。
import * as B from './lib-w322b-binbooks.mjs';
import * as G3 from './lib-w321b-geo3bin.mjs';
import { runBook } from './exp-w321b-geo3bin.mjs';

export const LIB_VERSION = 'w373d-pair-lib-1';
export const N_ORBITS = 8;
export const DIVS = Object.freeze([1, 2, 4]);
const clone = (x) => JSON.parse(JSON.stringify(x));
export const etaOf = (m1, m2) => m1 * m2 / ((m1 + m2) * (m1 + m2));
/** 机の式の比(pair = receiver〔次数 2〕| symmetric〔次数 4〕) */
export const deskRatio = (pair, eta) => (pair === 'symmetric' ? 1 : 1 + 4 * eta / 3);
export const inBand = (ratio, d) => Number.isFinite(ratio) && Math.abs(ratio - d.ratio) <= d.tol;

/** 1PN の写し(在位の検証サンプルの geo1 の写しに、本の質量と初めの置き方を入れる) */
export function geo1For(HP, book) {
  const g = B.geo1Of(B.BOOKS[0], (id) => HP.allPresets().find((q) => q.id === id));
  g.id = book.id + '__w373d-g1';
  g.bodies = g.bodies.map((b, i) => Object.assign({}, b, { m: book.bodies[i].m, x: book.bodies[i].x, vy: book.bodies[i].vy }));
  return g;
}
/** 1 冊の走り(self・off・g1 × 刻み) */
export function pairRun(HP, book, divs = DIVS) {
  const P0 = G3.osc0Of(book).P, h = book.physics.stepDt, off = B.offOf(book), g1 = geo1For(HP, book), rows = [];
  for (const div of divs) {
    const o = { dt: h / div, N: N_ORBITS, K: 3, P0 }, r = [runBook(HP, book, o), runBook(HP, off, o), runBook(HP, g1, o)];
    const pick = (z) => ({ status: z.status, complete: z.complete === true, nan: z.nan === true, warnings: z.warnings, law: z.lawSim, rate: z.rate, e: z.e, P: z.P });
    rows.push({ div, self: pick(r[0]), off: pick(r[1]), g1: pick(r[2]), ratio: (r[0].rate - r[1].rate) / (r[2].rate - r[1].rate) });
  }
  return rows;
}
/** 質量と離心率だけを替えた写し(遠点整列・重心系・M = 1・a = 100 —— 変異の行) */
export function reshape(book, m1, m2, e) {
  const p = clone(book), ra = 100 * (1 + e), va = Math.sqrt((1 - e) / (100 * (1 + e)));
  p.id = book.id + '__w373d-shape';
  Object.assign(p.bodies[0], { m: m1, x: -m2 * ra, vy: -m2 * va }); Object.assign(p.bodies[1], { m: m2, x: m1 * ra, vy: m1 * va });
  return p;
}
const rowOk = (r) => ['self', 'off', 'g1'].every((k) => r[k].status === 'run' && r[k].complete === true && r[k].nan === false && r[k].warnings === 0);
/** 門(正本の数だけから作り直せる) */
export function gatesOf(J) {
  const h4 = J.rows.find((r) => r.div === 4);
  return {
    accept: J.accept.ok === true && J.accept.warnings === 0 && J.accept.errors === 0,
    book: J.book.pair === J.decl.pair && J.book.n === J.decl.n && Math.abs(J.book.eta - J.decl.eta) <= 1e-12 && J.book.sameDragAsRef === true,
    runs: J.rows.length === DIVS.length && J.rows.every(rowOk) && J.mutants.every((m) => m.rows.every(rowOk)),
    ratio: !!h4 && inBand(h4.ratio, J.decl),
    desk: Math.abs(deskRatio(J.decl.pair, J.decl.eta) - J.decl.ratio) <= 5e-5,
    mutants: J.mutants.every((m) => (m.separable ? !inBand(m.rows[m.rows.length - 1].ratio, J.decl) : inBand(m.rows[m.rows.length - 1].ratio, J.decl))) && J.mutants.some((m) => m.separable),
    selfTest: J.selfTest.ok === true,
    settle: J.settleUnstable === 0,
  };
}
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function selfTest() {
  const bad = []; let cases = 0;
  const chk = (nm, c) => { cases++; if (!c) bad.push(nm); };
  chk('η: 等質量 1/4', etaOf(0.5, 0.5) === 0.25);
  chk('机の式: 受ける側・等質量 1.3333', Math.abs(deskRatio('receiver', 0.25) - 4 / 3) < 1e-15);
  chk('机の式: 対称は質量比に依らず 1', deskRatio('symmetric', 0.25) === 1 && deskRatio('symmetric', 0.1875) === 1);
  chk('幅: 1.000 ± 0.01 は 1.3333 を通さない', !inBand(4 / 3, { ratio: 1, tol: 0.01 }) && inBand(1.0099, { ratio: 1, tol: 0.01 }) && !inBand(1.0101, { ratio: 1, tol: 0.01 }));
  chk('幅: 1.3329 ± 0.005 は 1.25 と 1 を通さず、等質量の 1.3333 とは見分けられない', !inBand(1.25, { ratio: 1.3329, tol: 0.005 }) && !inBand(1, { ratio: 1.3329, tol: 0.005 }) && inBand(4 / 3, { ratio: 1.3329, tol: 0.005 }));
  chk('数でない比は通さない', !inBand(NaN, { ratio: 1, tol: 0.01 }));
  return { ok: bad.length === 0, cases, bad };
}
