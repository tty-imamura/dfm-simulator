// 第373便a(検証項目 R593): **回る環の位相の差の記録 —— 1925 年の地上の環・割る波長の 2 つの列**(段 ringhist-373a —— 正本 tests/out/ringhist-w373a.json)。**診断だけ** —— アプリ・計算の核・受理器・内蔵の本は変えない。
// ■ 何をするか: 位相の数 = 光の進む空間に対して光が進んだ距離 ÷ 割る波長。割る波長の列は 2 つ(c ÷ f₁ と λ₀ = 光が保つ波長)で、どちらかに決めない。
//   t1 閉じた式(縁の速さ 0.1・0.01・10⁻⁴、空間が環と一緒に回る割合 q = 0・0.5・1)と、面積の 1 次の式に対する割合  t2 波の山を 1 つずつ数えた差(式を使わない数え)と、ある瞬間に環の上に並ぶ山の数の差
//   t3 並進 0.5 と回転 0.1 を一緒にした時の、列ごとの差(角 8 つ × 揃え方 2 つ)と、並進だけの時  t4 縁の速さの 1 次の形(並進は任意 —— 第 2 種の楕円積分)
//   t5 1925 年の地上の環(面積・緯度・波長)・2024 年の光ファイバーの環・地上のレーザーの環の、列ごとの数
// ■ 式: Δ(c/f₁) = 2 L f β ÷ (1 − β²)・Δ(λ₀) = 2 Δ(c/f₁) ÷ √(1 − β²)・Δ(当事者の時計) = Δ(c/f₁) √(1 − β²)・β = 縁の速さ × (1 − q)。1 次の形 Δt = 2ω·4E(W²)·√(1 − W² cos²α) ÷ (1 − W²)²。
// ■ 言わないこと: 〈c/f₁ の列・q = 0〉は面積の 1 次の式そのもの —— 観測と近い事は、列だけの裏づけではない(q と列は組で決まる)。q を自由にすれば λ₀ の列も合う。環が回りを読む観測が、どの経路から来るかは決めない。
// Node だけ・html を読まない・入力のファイル 0・乱数なし・1 プロセス。標準の形(一行の型)。公開の読み口 HP.dfmRingPhase との照らしは、QA が正本 tests/out/ring-w372b.json の数で見る。
// 使い方: node tests/exp-w373a-ringhist.mjs   W373A_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { DECL as WIDTH, compare, gauss, ellipE } from './lib-w373a-records.mjs';
import { PREV } from './lib-w373a-ringhistprev.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w373a-ringhist-1';
export const OUT_MAIN = 'tests/out/ringhist-w373a.json';
export const TARGET = 'tests/exp-w373a-ringhist.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const LIT = '文献の値・原典は未照合';
export const INPUT = Object.freeze({
  unit: '環の半径 1・c = 1・f₁ = 20', f: 20, beta: Object.freeze(['0.1', '0.01', '0.0001']), q: Object.freeze([0, '0.5', 1]), W: 0.5, w: 0.1, Omega: 7.292115e-5, c: 299792458,
  ring1925: Object.freeze({ sidesFt: Object.freeze([2010, 1113]), ft: 0.3048, latDeg: 41 + 46 / 60, lambda: 5700e-10, lambdaErrA: 50, shift: 0.230, err: 0.005, note: LIT }),
  fibre2024: Object.freeze({ area: 715, lambda: 1546e-9, scale: 38.8, err: 0.1, n: 1.444, OmegaUsed: 7.29e-5, note: LIT }), laserRing: Object.freeze({ area: 16, perimeter: 16, lambda: 632.8e-9, latDeg: 49.144, note: LIT }),
  earth: Object.freeze({ M: 5.972e24, R: 6.371e6, note: LIT }),
});
export const DECL = Object.freeze({ rel: WIDTH.rel, ...WIDTH.ringhist });
export const FORMULA = Object.freeze(['Δ(c/f₁) = 2 L f β ÷ (c (1 − β²))', 'Δ(λ₀) = 2 Δ(c/f₁) ÷ √(1 − β²)', 'Δ(当事者の時計) = Δ(c/f₁) √(1 − β²)', 'β = 縁の速さ × (1 − q)', '1925 年: Δ(c/f₁) = 4 A Ω sin(緯度) ÷ (λ c)・Δ(λ₀) はその 2 倍(1 次)', 'Δt = 2 ω · 4 E(W²) · √(1 − W² cos² α) ÷ (1 − W²)²']);
export const PRIOR = Object.freeze({ width: '前の計算は、幅を先に置いていない', status: 'もう見ていた数(1925 年: 0.2363 と 0.4726 対 0.230 ± 0.005)', gate: '門は〈前の記録と同じ〉・数えと閉じた式の一致・変異だけ。観測との差は記録だけ', noWidth: '回転 0 で 0 に成る列と、1 次の形との相対の差(丸めの残り)は、前の計算に幅が無い(記録だけ)' });
export const NOT_CLAIM = Object.freeze(['c/f₁ の列・q = 0 は、面積の 1 次の式そのもの(列だけの裏づけではない —— q と列は組で決まる)', 'q を自由にすれば λ₀ の列も合う(割る波長は、どちらにも決めていない)', '文献の値は、原典と当てていない', '前の記録と同じ数が出た事は、写し違いが無い事の確かめ']);
export const COLS = Object.freeze(['揃え方', '角(度)', 'c/f₁', 'λ₀(光の向きの成分)', 'λ₀(速さの全部)', '当事者の時計', 'λ₀(その場ごと)']);

const TAU = 2 * Math.PI, GL = gauss(24);
const quad = (f, a, b, n) => { let s = 0; const h = (b - a) / n; for (let k = 0; k < n; k++) { const m = a + (k + .5) * h; for (let i = 0; i < GL.x.length; i++) s += GL.w[i] * f(m + GL.x[i] * h / 2); } return s * h / 2; };
/** t1 閉じた式。mut = true で、λ₀ の列の √(1 − β²) を分子へ(次数の変異)*/
export function closed(b0, q = 0, mut = false) { const b = Number(b0) * (1 - Number(q)), g = Math.sqrt(1 - b * b), E = 2 * TAU * INPUT.f * b / (1 - b * b); return { emit: E, held: mut ? 2 * E * g : 2 * E / g, proper: E * g }; }
/** t2 波の山の数え: 受けの時刻に届いている山の発した時刻を、くり返しで解く(閉じた式を使わない)*/
function crest(b) { const T = 1000, r = [1, -1].map((d) => { let tau = TAU; for (let i = 0; i < 200; i++) { const n = TAU + d * b * tau; if (n === tau) break; tau = n; } return (T - tau) * Math.sqrt(1 - b * b) * INPUT.f; }); return r[1] - r[0]; }
/** t3 並進 W と回転 w の環(1 方向ずつ・滑らかな積分)*/
function ring(W, w, al, recv) {
  const f = INPUT.f, e = recv ? -1 : 1, r = {};
  for (const d of [1, -1]) {
    const s = (th) => W * Math.sin(th) + d * Math.sqrt(1 - W * W * Math.cos(th) ** 2), F = (T) => e * quad((th) => 1 / s(th), al, al + e * (TAU * d + w * T), 8) - T;
    let a = 6.5 + d * .5, b = a + .5, fa = F(a), fb = F(b); for (let i = 0; i < 60 && fb !== 0 && b !== a && fb !== fa; i++) { const c = b - fb * (b - a) / (fb - fa); a = b; fa = fb; b = c; fb = F(b); if (Math.abs(b - a) < 1e-15) break; }
    const T = b, ae = recv ? al - w * T : al, t = [-Math.sin(ae), Math.cos(ae)], S = s(ae), n = [W + S * t[0], S * t[1]], v = [W + w * t[0], w * t[1]], v1 = v[0] * n[0] + v[1] * n[1], v2 = v[0] ** 2 + v[1] ** 2, sg = recv ? -1 : 1;
    const tau = quad((x) => Math.sqrt(1 - (W * W + w * w - 2 * W * w * Math.sin(al + sg * w * x))), 0, T, 8);
    const z = (th) => { const q = [-Math.sin(th), Math.cos(th)], SS = s(th); return (W + w * q[0]) * (W + SS * q[0]) + w * q[1] * SS * q[1]; };
    const loc = e * quad((th) => f * Math.sqrt((1 + z(th)) / (1 - z(th))) / s(th), al, al + e * (TAU * d + w * T), 8);
    r[d] = [f * T, f * T * Math.sqrt(1 - v1 ** 2) / (1 - v1), f * T * Math.sqrt(1 - v2) / (1 - v1), f * tau, loc];
  }
  return r[1].map((x, i) => x - r[-1][i]);
}
/** 本体の数(前の記録と同じ鍵の名)*/
export function numbers(mut = false) {
  const o = {}, I = INPUT;
  o.closed = Object.fromEntries(I.beta.flatMap((b) => I.q.map((q) => [`b${b}_q${q}`, closed(b, q, mut)])));
  o.ratio_1st = Object.fromEntries(['0.1', '0.01', '0.001', '0.0001'].map((x) => { const C = closed(x, 0, mut), d = 4 * Math.PI * Number(x) * I.f; return [x, [C.emit / d, C.held / d, C.proper / d]]; }));
  o['crest_count_b0.1'] = crest(0.1);
  { const b = 0.1, lam = (d) => (1 / I.f) * (1 - d * b) / Math.sqrt(1 - b * b); o.snapshot_L_over_lam0 = TAU / lam(1) - TAU / lam(-1); }
  o.transrot = []; for (const recv of [false, true]) for (let k = 0; k < 8; k++) o.transrot.push([recv ? 'recv' : 'emit', 45 * k, ...ring(I.W, I.w, Math.PI * k / 4, recv)]);
  o.trans_only_lam0 = []; for (let k = 0; k < 8; k++) o.trans_only_lam0.push([45 * k, ...ring(I.W, 0, Math.PI * k / 4, false).slice(0, 2)]);
  o.first_order_any_W = []; for (const W of ['0.5', '0.01']) for (let k = 0; k < 4; k++) { const a = Math.PI * k / 4, w = 1e-6, Wn = Number(W), x = ring(Wn, w, a, false)[0] / I.f, fo = 2 * w * 4 * ellipE(Wn * Wn) * Math.sqrt(1 - Wn * Wn * Math.cos(a) ** 2) / (1 - Wn * Wn) ** 2; o.first_order_any_W.push([W, 45 * k, x / w, fo / w, x / fo - 1]); }
  { const R = I.ring1925, A = R.sidesFt[0] * R.sidesFt[1] * R.ft ** 2, N1 = 4 * A * I.Omega * Math.sin(R.latDeg * Math.PI / 180) / (R.lambda * I.c), s = R.shift, e = R.err, H = mut ? 1 : 2;
    o.MG1925 = { A, N_emit: N1, N_held: H * N1, q_emit: 1 - s / N1, q_held: 1 - s / (H * N1), sig_emit: e / N1, sig_held: e / (H * N1), 'with_lambda_err_50A(rel)': R.lambdaErrA / 5700, q_grid: Object.fromEntries(['0', '0.027', '0.1', '0.25', '0.5', '0.513', '1'].map((q) => { const g = 1 - Number(q); return [q, [g * N1, H * g * N1, (g * N1 - s) / e, (H * g * N1 - s) / e]]; })) }; }
  { const F = I.fibre2024, S = 8 * Math.PI * F.area / (F.lambda * I.c); o.FOG2024 = { S_emit: S, S_held: 2 * S, q_emit: 1 - F.scale / S, q_held: 1 - F.scale / (2 * S), sig: F.err / S, mrad: S * F.OmegaUsed * 1000, S_naive_glass_n2: S * F.n * F.n, n: F.n, q_if_n2: 1 - 1 / F.n ** 2 }; }
  { const L = I.laserRing, f = 4 * L.area * I.Omega * Math.sin(L.latDeg * Math.PI / 180) / (L.lambda * L.perimeter); o.Gring = { f_emit: f, f_held: 2 * f }; }
  o.table_share_10kg_1m = 10 / (I.earth.M / I.earth.R ** 2);
  return o;
}
const zeroOf = (p, a) => (/^\/first_order_any_W\/\d+\/4$/.test(p) || (/^\/trans_only_lam0\/\d+\/[12]$/.test(p) && Math.abs(a) < 1e-12) ? null : undefined);
const { transrot_cols: _c, ...PREV_NUM } = PREV;
export const vsPrev = (M, prev = PREV_NUM) => compare(prev, M, { zero: zeroOf });
/** 本体(純関数)*/
export function runAll() {
  const J = { m: numbers() }, bad = vsPrev(numbers(true));
  J.mutation = { what: 'λ₀ の列の √(1 − β²) を分子へ・1925 年の λ₀ の列の 2 倍を 1 倍に', over: bad.nOver, falls: bad.nOver > 0 };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean); return J;
}
export function gatesOf(J) {
  const M = J.m, C = M.closed['b0.1_q0'], near = (a, b) => Math.abs(a - b) <= DECL.rel * Math.abs(b);
  return { vsPrev: vsPrev(M).nOver === 0, crestIsProper: near(M['crest_count_b0.1'], C.proper) && near(M.snapshot_L_over_lam0, C.proper), corotateZero: ['emit', 'held', 'proper'].every((k) => M.closed['b0.1_q1'][k] === 0), rows: M.transrot.length === 16 && M.trans_only_lam0.length === 8 && M.first_order_any_W.length === 8, mutationFalls: J.mutation.falls === true };
}
export const CODE = ['tests/exp-w373a-ringhist.mjs', 'tests/lib-w373a-records.mjs', 'tests/lib-w373a-ringhistprev.mjs', 'tests/lib-w338c-recheck.mjs', 'tests/lib-w272e-provenance.mjs'];
export async function main() {
  const OUT = process.env.W373A_OUT ? path.resolve(ROOT, process.env.W373A_OUT) : path.join(ROOT, OUT_MAIN), t0 = Date.now();
  console.log('第373便a ringhist(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  const raw = runAll();
  const St = settleRun(() => runAll());
  const R = St.value; R.gates = gatesOf(R); R.ok = Object.values(R.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, generator: TARGET, target: TARGET, check: 'R593', input: INPUT, formula: FORMULA, columns: COLS, decl: DECL, prior: PRIOR, notClaim: NOT_CLAIM, ...R, vsPrev: vsPrev(raw.m), node: process.version };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第373便a', target: TARGET, code: CODE, inputs: [] }), { harnessVersion: HARNESS_VERSION, stage: 'ringhist', engine: 'Node(html を読まない —— 純関数)・1 プロセス', notClaim: NOT_CLAIM, recheck: { ...St.meta, decl: 'tests/lib-w338c-recheck.mjs の DECL' } });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '前の記録との差', JSON.stringify(out.vsPrev), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第373便a ringhist: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
