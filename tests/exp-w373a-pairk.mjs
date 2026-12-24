// 第373便a(検証項目 R593): **2 体の周期と長半径の係数 k と、局所重力の置き方(力を受ける側/対称)の近点の記録**(段 pairk-373a —— 正本 tests/out/pairk-w373a.json)。**診断だけ** —— アプリ・計算の核・受理器・内蔵の本は変えない。
// ■ 何をするか: 重力で回る 2 体(G = M = 1・長半径 ≈ 1・ε = GM ÷ (c² a))を 4 次の刻みで 8 公転走らせ、近点の比 p(1PN の近点の進みとの比)と、周期と長半径の係数 k(平均運動² × 長半径³ ÷ GM = 1 + k ε)を、ε → 0 へ外挿して読む。
//   置き方 8 つ(サンプルの組・比べる列 6・二体の 1PN)× 質量比 6 × 離心率 2 = 96 行。刻み半分の 1 行。
// ■ 式: 位置の速さ_i = w_i − q U_j (w_i − w_j)・w の変わる率_i = −(m_j n ÷ r²) F_i [1 + μ ε |w_i − w_j|²]・U_j = ε m_j ÷ r・F_i = e^(−2 n U_j)(受ける側)/ e^(−n (U_i + U_j))(対称)。
//   相対の式の一次の係数: Λ = −q − C・B = q・C = 2 n (1 − 2 η)(受ける側)/ n(対称)。p = (Λ + 2 B + 2 μ) ÷ 6・k = [Λ + μ + e² (2 B + μ)] ÷ (1 − e²)。
// ■ 言わないこと: 内蔵の 2 体の本の基準(1.000・1.3333・1.3329)と**同じ式**の数 —— 独立の裏づけではない。どの置き方を採るかを、この記録は決めない。観測の値と照らさない。
// Node だけ・html を読まない・入力のファイル 0・乱数なし・1 プロセス。標準の形(一行の型)。
// 使い方: node tests/exp-w373a-pairk.mjs   W373A_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { DECL as WIDTH, compare } from './lib-w373a-records.mjs';
import { PREV } from './lib-w373a-pairkprev.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w373a-pairk-1';
export const OUT_MAIN = 'tests/out/pairk-w373a.json';
export const TARGET = 'tests/exp-w373a-pairk.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
/** 置き方と係数の組。recv がサンプルの組・sym4 が比べる列・ほかは式の線の上の比べる列 */
export const FORMS = Object.freeze({
  recv: { q: 10, n: 2, pair: 'r', mu: 0, ja: '受ける側・次数 2・q 10(サンプルの組)' }, sym4: { q: 10, n: 4, pair: 's', mu: 0, ja: '対称・次数 4・q 10(比べる列)' }, sym2: { q: 10, n: 2, pair: 's', mu: 0, ja: '対称・次数 2・q 10' },
  candS: { q: 4.5, n: -1.5, pair: 's', mu: 0, ja: '比べる組(−3, 9/2, 0)・対称・次数 −1.5' }, candR: { q: 4.5, n: -0.75, pair: 'r', mu: 0, ja: '比べる組(−3, 9/2, 0)・受ける側・次数 −0.75' },
  famH: { q: 4.25, n: -0.75, pair: 's', mu: 0.5, ja: '同じ線の μ = 1/2(−3.5, 4.25, 0.5)・対称' }, fam1: { q: 4, n: 0, pair: 's', mu: 1, ja: '同じ線の μ = 1(−4, 4, 1)・対称' }, EIH: { eih: true, ja: '二体の 1PN' },
});
export const INPUT = Object.freeze({
  etas: Object.freeze([['1', 0.25], ['1/3', 0.1875], ['1/10', 10 / 121], ['0.122', 0.122 / 1.122 ** 2], ['1/100', 100 / 10201], ['1e-6', 1e-6]]), ecc: Object.freeze([0.0878, 0.2]), orbits: 8, stepsPerOrbit: 2000, eps: Object.freeze([2e-6, 4e-6]), units: 'G = M = 1・長半径 1',
  pulsarShape: Object.freeze({ m1: 1.3382, m2: 1.2489, note: '文献の値・原典は未照合(二重パルサーの 2 つの質量 —— 質量比だけを使う)' }),
});
export const DECL = Object.freeze({ rel: WIDTH.rel, ...WIDTH.pairk });
export const FORMULA = Object.freeze(['Λ = −q − C・B = q・C = 2n(1 − 2η)(受ける側)/ n(対称)', 'p = (Λ + 2B + 2μ) ÷ 6', 'k = [Λ + μ + e²(2B + μ)] ÷ (1 − e²)', '二体の 1PN: p = 1・k = 6 ÷ (1 − e²) − 9 + η', 'k の定義: 長半径 = 近点と遠点の距離の平均の平均・平均運動 = (2π + 近点の進み) ÷ 近点から近点の周期']);
export const PRIOR = Object.freeze({ width: '前の計算は、幅を先に置いていない(式との差の最大を数えただけ)', status: 'もう見ていた数(式との差の最大 p 1.0e-8・k 4.1e-8)', gate: '門は〈前の記録の印字の桁まで同じ〉と、否定の対照と変異だけ。式との差は記録だけ', noWidth: '運動量・角運動量・重心の動きは、前の計算に幅が無い(記録だけ)' });
export const NOT_CLAIM = Object.freeze(['内蔵の 2 体の本の基準と同じ式の数(独立の裏づけではない)', 'どの置き方を採るかを決めない', '観測の値と照らさない']);

function rhs(F, m, ep, on) {
  return (s, o) => {
    const e0 = on ? ep : 0;
    for (let i = 0; i < 2; i++) {
      const j = 1 - i, dx = s[2 * i] - s[2 * j], dy = s[2 * i + 1] - s[2 * j + 1], r = Math.hypot(dx, dy), nx = dx / r, ny = dy / r;
      const ax = s[4 + 2 * i], ay = s[5 + 2 * i], bx = s[4 + 2 * j], by = s[5 + 2 * j], sx = ax - bx, sy = ay - by, Uj = e0 * m[j] / r, Ui = e0 * m[i] / r, g = -m[j] / (r * r);
      if (F.eih) {
        const nb = nx * bx + ny * by, na = nx * ax + ny * ay, br = 1 + e0 * (ax * ax + ay * ay + 2 * (bx * bx + by * by) - 4 * (ax * bx + ay * by) - 1.5 * nb * nb) - e0 * (5 * m[i] + 4 * m[j]) / r, cv = e0 * m[j] / (r * r) * (4 * na - 3 * nb);
        o[2 * i] = ax; o[2 * i + 1] = ay; o[4 + 2 * i] = g * nx * br + cv * sx; o[5 + 2 * i] = g * ny * br + cv * sy;
      } else {
        const f = (F.pair === 'r' ? Math.exp(-2 * F.n * Uj) : Math.exp(-F.n * (Ui + Uj))) * (1 + F.mu * e0 * (sx * sx + sy * sy));
        o[2 * i] = ax - F.q * Uj * sx; o[2 * i + 1] = ay - F.q * Uj * sy; o[4 + 2 * i] = g * nx * f; o[5 + 2 * i] = g * ny * f;
      }
    } return o;
  };
}
function run(F, m, ep, e, norb, ns, on) {
  const f = rhs(F, m, ep, on), h = 2 * Math.PI / ns, A = [0, 0, 0, 0].map(() => new Float64Array(8)), t1 = new Float64Array(8);
  const st = (s, h, out) => { f(s, A[0]); for (let k = 0; k < 8; k++) t1[k] = s[k] + .5 * h * A[0][k]; f(t1, A[1]); for (let k = 0; k < 8; k++) t1[k] = s[k] + .5 * h * A[1][k]; f(t1, A[2]); for (let k = 0; k < 8; k++) t1[k] = s[k] + h * A[2][k]; f(t1, A[3]); for (let k = 0; k < 8; k++) out[k] = s[k] + h / 6 * (A[0][k] + 2 * A[1][k] + 2 * A[2][k] + A[3][k]); return out; };
  const r0 = 1 - e, v0 = Math.sqrt((1 + e) / r0); let s = new Float64Array([m[1] * r0, 0, -m[0] * r0, 0, 0, m[1] * v0, 0, -m[0] * v0]);
  const V = [0, m[1] * v0, 0, -m[0] * v0], d = new Float64Array(8);
  if (!F.eih) for (let it = 0; it < 60; it++) { f(s, d); for (let k = 0; k < 4; k++) s[4 + k] += V[k] - d[k]; }
  const rel = (s) => { f(s, d); return [s[0] - s[2], s[1] - s[3], d[0] - d[2], d[1] - d[3]]; }, gd = (s) => { const q = rel(s); return q[0] * q[2] + q[1] * q[3]; };
  const P = (s) => [m[0] * s[4] + m[1] * s[6], m[0] * s[5] + m[1] * s[7]], PX = (s) => { f(s, d); return [m[0] * d[0] + m[1] * d[2], m[0] * d[1] + m[1] * d[3]]; }, L = (s) => m[0] * (s[0] * s[5] - s[1] * s[4]) + m[1] * (s[2] * s[7] - s[3] * s[6]);
  const P0 = P(s), X0 = PX(s), L0 = L(s); let dL = 0, dP = 0; const peri = [], apo = [], vcm = []; let g0 = gd(s), t = 0; if (Math.abs(g0) < 1e-13) g0 = 1e-300; const tm = new Float64Array(8);
  for (let k = 0; k < (norb + 1.3) * ns; k++) {
    const s1 = st(s, h, new Float64Array(8)), g1 = gd(s1);
    if ((g0 < 0) !== (g1 < 0)) { let lo = 0, hi = h; for (let b = 0; b < 48; b++) { const mi = .5 * (lo + hi); if ((gd(st(s, mi, tm)) < 0) === (g0 < 0)) lo = mi; else hi = mi; } const sm = st(s, .5 * (lo + hi), tm), q = rel(sm), rr = Math.hypot(q[0], q[1]), x = PX(sm); (g0 < 0 ? peri : apo).push([t + .5 * (lo + hi), rr, Math.atan2(q[1], q[0])]); if (g0 < 0) vcm.push([x[0] - X0[0], x[1] - X0[1]]); }
    s = s1; g0 = g1; t += h; const p = P(s); dP = Math.max(dP, Math.hypot(p[0] - P0[0], p[1] - P0[1])); dL = Math.max(dL, Math.abs(L(s) / L0 - 1));
  }
  for (let i = 1; i < peri.length; i++) { while (peri[i][2] - peri[i - 1][2] > Math.PI) peri[i][2] -= 2 * Math.PI; while (peri[i][2] - peri[i - 1][2] < -Math.PI) peri[i][2] += 2 * Math.PI; }
  const N = norb - 1, T = (peri[N][0] - peri[0][0]) / N, dw = (peri[N][2] - peri[0][2]) / N, a = .5 * (peri.slice(0, N).reduce((z, p) => z + p[1], 0) + apo.slice(0, N).reduce((z, p) => z + p[1], 0)) / N, nb = (2 * Math.PI + dw) / T;
  return { a, dw, Y: nb * nb * a * a * a - 1, dP, dL, dv: Math.hypot(vcm[N][0] - vcm[0][0], vcm[N][1] - vcm[0][1]) / N };
}
export function measure(F, eta, e, { norb = INPUT.orbits, ns = INPUT.stepsPerOrbit, eps = INPUT.eps[0] } = {}) {
  const m2 = .5 * (1 - Math.sqrt(Math.max(0, 1 - 4 * eta))), m = [1 - m2, m2], z = run(F, m, 0, e, norb, ns, false);
  const A = [eps, 2 * eps].map((ep) => { const q = run(F, m, ep, e, norb, ns, true), pp = q.a * (1 - e * e); return { p: (q.dw - z.dw) / (6 * Math.PI * ep / pp), k: (q.Y - z.Y) / (ep / q.a), q }; });
  return { p: 2 * A[0].p - A[1].p, k: 2 * A[0].k - A[1].k, dP: A[0].q.dP, dL: A[0].q.dL, dv: A[0].q.dv, dvF: F.pair === 'r' ? 2 * Math.PI * Math.abs(F.n) * eps * eta * Math.sqrt(Math.max(0, 1 - 4 * eta)) * e / Math.pow(1 - e * e, 1.5) : 0 };
}
/** 式の値。mut = true で、局所重力の分 C の符号を裏返す(変異)*/
export function formula(F, eta, e, mut = false) { const e2 = e * e; if (F.eih) return { p: 1, k: 6 / (1 - e2) - 9 + eta }; const C = (F.pair === 'r' ? 2 * F.n * (1 - 2 * eta) : F.n) * (mut ? -1 : 1), La = -F.q - C, B = F.q, mu = F.mu; return { p: (La + 2 * B + 2 * mu) / 6, k: (La + mu + e2 * (2 * B + mu)) / (1 - e2) }; }
/** 行の列: 置き方・質量比・離心率・p・k・式の p・式の k・運動量・角運動量・重心の動き・その式 */
export function rowsOf(forms = Object.keys(FORMS), ecc = INPUT.ecc) {
  const rows = []; for (const key of forms) for (const [q, eta] of INPUT.etas) for (const e of ecc) { const r = measure(FORMS[key], eta, e), f = formula(FORMS[key], eta, e); rows.push([key, q, e, r.p, r.k, f.p, f.k, r.dP, r.dL, r.dv, r.dvF]); } return rows;
}
/** 前の記録の葉の幅: p と k は印字の桁の半分・式の値は相対・残りは記録だけ */
const zeroOf = (p) => { if (p === '/half/0') return DECL.p; if (p === '/half/1') return DECL.k; if (/^\/maxErr/.test(p)) return null; const c = Number((/^\/rows\/\d+\/(\d+)$/.exec(p) || [])[1]); return c === 3 ? DECL.p : c === 4 ? DECL.k : c >= 7 && c <= 9 ? null : undefined; };
export const vsPrev = (M, prev = PREV) => compare(prev, M, { zero: zeroOf });
export function summary(rows) { return { maxErrP: Math.max(...rows.map((r) => Math.abs(r[3] - r[5]))), maxErrK: Math.max(...rows.map((r) => Math.abs(r[4] - r[6]))) }; }
/** 本体(純関数)*/
export function runAll() {
  const rows = rowsOf(), h = measure(FORMS.recv, .25, .2, { ns: 2 * INPUT.stepsPerOrbit }), S = INPUT.pulsarShape, eta = S.m1 * S.m2 / (S.m1 + S.m2) ** 2;
  const J = { m: { ...summary(rows), half: [h.p, h.k], rows } };
  J.table = { equalSym4: formula(FORMS.sym4, .25, .2).p, equalRecv: formula(FORMS.recv, .25, .2).p, pulsarShapeRecv: formula(FORMS.recv, eta, .0878).p, eta, note: '式の値だけ(内蔵の 2 体の本の基準 1.000・1.3333・1.3329 と同じ式)' };
  const i = rows.findIndex((r) => r[0] === 'recv' && r[1] === '1e-6' && r[2] === 0.2), mf = formula(FORMS.recv, 1e-6, .2, true);
  J.mutation = { what: '式の、局所重力の分 C の符号を裏返す(受ける側・試験粒子・離心率 0.2)', pFormula: mf.p, kFormula: mf.k, pRun: rows[i][3], kRun: rows[i][4], falls: Math.abs(mf.p - rows[i][3]) > DECL.p && Math.abs(mf.k - rows[i][4]) > DECL.k };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean); return J;
}
export function gatesOf(J) {
  const M = J.m, at = (f, q, e) => M.rows.find((r) => r[0] === f && r[1] === q && r[2] === e);
  return {
    rows96: M.rows.length === 96 && M.rows.every((r) => r.slice(3).every(Number.isFinite)),
    vsPrev: vsPrev(M).nOver === 0,
    placementsDiffer: Math.abs(at('recv', '1', .2)[3] - at('sym4', '1', .2)[3]) > DECL.p && Math.abs(at('recv', '1e-6', .2)[3] - at('sym4', '1e-6', .2)[3]) <= DECL.p,
    mutationFalls: J.mutation.falls === true,
  };
}
export const CODE = ['tests/exp-w373a-pairk.mjs', 'tests/lib-w373a-records.mjs', 'tests/lib-w373a-pairkprev.mjs', 'tests/lib-w338c-recheck.mjs', 'tests/lib-w272e-provenance.mjs'];
export async function main() {
  const OUT = process.env.W373A_OUT ? path.resolve(ROOT, process.env.W373A_OUT) : path.join(ROOT, OUT_MAIN), t0 = Date.now();
  console.log('第373便a pairk(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  const raw = runAll();
  const St = settleRun(() => runAll());
  const R = St.value; R.gates = gatesOf(R); R.ok = Object.values(R.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, generator: TARGET, target: TARGET, check: 'R593', input: INPUT, forms: FORMS, formula: FORMULA, columns: ['置き方', '質量比', '離心率', 'p', 'k', '式の p', '式の k', '運動量の動き', '角運動量の動き', '重心の動き/公転', 'その式'], decl: DECL, prior: PRIOR, notClaim: NOT_CLAIM, ...R, vsPrev: vsPrev(raw.m), residues: { maxErrP: raw.m.maxErrP.toExponential(2), maxErrK: raw.m.maxErrK.toExponential(2), note: '式との差の最大の、0 と書く前の値(末尾は Node の版で変わる)' }, node: process.version };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第373便a', target: TARGET, code: CODE, inputs: [] }), { harnessVersion: HARNESS_VERSION, stage: 'pairk', engine: 'Node(html を読まない —— 純関数)・1 プロセス', notClaim: NOT_CLAIM, recheck: { ...St.meta, decl: 'tests/lib-w338c-recheck.mjs の DECL' } });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '前の記録との差', JSON.stringify(out.vsPrev), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第373便a pairk: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
