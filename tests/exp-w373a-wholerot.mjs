// 第373便a(検証項目 R593): **宇宙全体を回した時の恒等式の記録**(段 wholerot-373a —— 正本 tests/out/wholerot-w373a.json)。**診断だけ** —— アプリ・計算の核・受理器・内蔵の本は変えない。
// ■ 何をするか: 天体 2〜6 個を決まった種で置き、全体に、向きの取り替え・一様な回転 Ω・並進 V・平行移動 X を一度に掛けて、1 つの時刻の相対の量(対の距離・距離の変わる率・場に対する速さ・時計の率)を、掛ける前と比べる。
//   t1 4000 配置 × 重みの冪 2 つ(2 = 定義・1 = 比べる列)× 掛け方 3 つ(自転も一緒に回す/公転だけ回す = 否定の対照/向きだけ替えて並進)
//   t2 天体 2 つ・枠の取り替え(回る枠・並進の枠・両方)4000 組  t3〈相手が自転する〉と〈自分が公転する〉の入れ替え 12 組
//   t4 平面の時間発展(天体 3 つ・重力なし・刻み 4 次)と、t5 相手が 1 つだけの時 —— 慣性の速さの向きをどう回すかの**比べる列 4 つ**(R1 回さない/R2 ほかの天体の重みの平均で回す/R2s 自分の自転の分も入れる/R3 場に対する速さを回す)。どれも採った則ではない。
// ■ 式: 運ぶ速度 = 公開の lib(tests/lib-w335b-carryledger.mjs)の carriedVelocity・coordVelocity をそのまま呼ぶ。場の速度 u = Σ w C ÷ Σ w(自分を除く)・場に対する速さ |U − u|・時計の率 sqrt(N² − A² 速さ² ÷ c²)(N = e^−ψ・A = e^ψ)。
// ■ 言わないこと: 1 つの時刻の恒等式の確かめ(式の作りから出る)で、力学の則の裏づけではない。時間発展の列は、どれかを採ったという事ではない。
// Node だけ・html を読まない・入力のファイル 0・種は固定・1 プロセス。標準の形(一行の型)。
// 使い方: node tests/exp-w373a-wholerot.mjs   W373A_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { carriedVelocity, coordVelocity } from './lib-w335b-carryledger.mjs';
import { DECL as WIDTH, compare } from './lib-w373a-records.mjs';
import { PREV } from './lib-w373a-wholerotprev.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w373a-wholerot-1';
export const OUT_MAIN = 'tests/out/wholerot-w373a.json';
export const TARGET = 'tests/exp-w373a-wholerot.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const INPUT = Object.freeze({ seed: 20261223, seedPair: 7, cases: 4000, eps: 0.5, c0: 30, kap: 1e-3, bodies: '2〜6', mass: '10^(−3〜3)', pos: 10, vel: 3, spin: 0.5, Omega: '−1〜1', V: 3, X: 20, evolve: Object.freeze({ Om: 0.05, turns: 0.25, steps: Object.freeze([2000, 4000]) }) });
export const DECL = Object.freeze({ rel: WIDTH.rel, ...WIDTH.wholerot });
export const FORMULA = Object.freeze(['U = v + Σ w (C − v) ÷ (w_自分 + Σ w)・C = v_j + s_j × (x − x_j)・w = m ÷ (r² + ε²)^(p/2)', '場に対する速さ = |U − Σ w C ÷ Σ w|', '時計の率 = sqrt(N² − A² 速さ² ÷ c²)', '全体に掛ける: x → R x + X・v → R v + Ω × R x + V・s → R s + Ω']);
/** 前の計算が、幅を先に置いていたか */
export const PRIOR = Object.freeze({ width: '〈変わった配置〉を数える幅 1e-12(速さ ÷ (6 + 10|Ω|))が台本の中に在った。距離・率・時計の余りには、別の幅の宣言は無い(同じ 1e-12 で見る)', status: 'もう見ていた数(前の記録 —— 4000 配置で距離の差の最大 2.04e-15)', notWidth: '時間発展と入れ替えの行には、先に置いた合格の線が無い(記録だけ。前の記録との一致だけを見る)' });
export const NOT_CLAIM = Object.freeze(['1 つの時刻の恒等式は、式の作りから出る(力学の則の裏づけではない)', '時間発展の列 R1・R2・R2s・R3 は比べる列(採った則ではない)', '前の記録と同じ数が出た事は、写し違いが無い事の確かめ']);

const add = (a, b) => a.map((x, i) => x + b[i]), sub = (a, b) => a.map((x, i) => x - b[i]), mul = (a, k) => a.map((x) => x * k), nrm = (a) => Math.hypot(...a);
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const rodr = (k, th, v) => { const c = Math.cos(th), s = Math.sin(th), d = k[0] * v[0] + k[1] * v[1] + k[2] * v[2], x = crs(k, v); return v.map((q, i) => q * c + x[i] * s + k[i] * d * (1 - c)); };
const mkRnd = (s0) => { let seed = s0; const r = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; return { r, v: (s) => [(r() * 2 - 1) * s, (r() * 2 - 1) * s, (r() * 2 - 1) * s] }; };
/** 天体ごとの運ぶ速度・場に対する速さ・時計の率と、対ごとの距離とその変わる率。mut = 'spinSign' で、場の速度の自転の項の符号を裏返す(変異)*/
function read(b, p, mut) {
  const { eps, kap, c0 } = INPUT, w = (m, r2) => m / Math.pow(r2 + eps * eps, p / 2), sg = mut === 'spinSign' ? -1 : 1;
  const out = b.map((q, i) => {
    const src = b.filter((_, j) => j !== i).map((o) => ({ w: w(o.m, nrm(sub(q.x, o.x)) ** 2), C: coordVelocity({ p: o.x, v: o.v, s: sg < 0 ? mul(o.s, -1) : o.s }, q.x) }));
    const U = carriedVelocity({ v: q.v, selfW: q.m / Math.pow(eps, p), sources: src }).U;
    let u = [0, 0, 0], W = 0, psi = 0; for (const o of src) { u = add(u, mul(o.C, o.w)); W += o.w; } u = mul(u, 1 / W);
    b.forEach((o, j) => { if (j !== i) psi += kap * o.m / Math.sqrt(nrm(sub(q.x, o.x)) ** 2 + eps * eps); });
    const sp = nrm(sub(U, u)), N = Math.exp(-psi), A = Math.exp(psi), rad = N * N - A * A * sp * sp / (c0 * c0); return { U, sp, rate: rad > 0 ? Math.sqrt(rad) : 0 };
  });
  const pr = []; for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) { const r = sub(b[i].x, b[j].x), d = nrm(r), V = sub(out[i].U, out[j].U); pr.push({ d, dd: (r[0] * V[0] + r[1] * V[1] + r[2] * V[2]) / d }); }
  return { out, pr };
}
const whole = (b, k, th, Om, V, X, spin) => b.map((q) => { const x = rodr(k, th, q.x), v = rodr(k, th, q.v), s = rodr(k, th, q.s), w = mul(k, Om); return { m: q.m, x: add(x, X), v: add(add(v, crs(w, x)), V), s: spin ? add(s, w) : s }; });
const MODES = Object.freeze([['自転も回す', true, 1], ['公転だけ回す', false, 1], ['向きだけ替える(角速度 0)+ 並進', true, 0]]);
export function instant(p, spin, Om1, cases, mut) {
  const { r: rnd, v: rv } = mkRnd(INPUT.seed); let mD = 0, mDD = 0, mSp = 0, mR = 0, bad = 0, N = 0;
  for (let c = 0; c < cases; c++) {
    const n = 1 + 1 + Math.floor(rnd() * 5), b = []; for (let i = 0; i < n; i++) b.push({ m: Math.pow(10, rnd() * 6 - 3), x: rv(10), v: rv(3), s: rv(0.5) });
    const k0 = rv(1), k = mul(k0, 1 / nrm(k0)), Om = (rnd() * 2 - 1) * Om1, V = rv(3), X = rv(20), th = rnd() * 6.28, B = whole(b, k, th, Om, V, X, spin);
    const a = read(b, p, mut), z = read(B, p, mut), sc = 3 + 10 * Math.abs(Om) + 3; let w = 0;
    a.pr.forEach((q, i) => { mD = Math.max(mD, Math.abs(q.d - z.pr[i].d) / q.d); mDD = Math.max(mDD, Math.abs(q.dd - z.pr[i].dd) / sc); });
    a.out.forEach((q, i) => { const e = Math.abs(q.sp - z.out[i].sp) / sc; w = Math.max(w, e); mSp = Math.max(mSp, e); mR = Math.max(mR, Math.abs(q.rate - z.out[i].rate)); });
    N++; if (w > DECL.absZero) bad++;
  }
  return { cases: N, dist: mD, distRate: mDD, speedVsField: mSp, clock: mR, casesChanged: bad };
}
function twoBody() {
  const { r: rnd, v: rv } = mkRnd(INPUT.seedPair), m = { rot: 0, trans: 0, both: 0 };
  for (let c = 0; c < INPUT.cases; c++) {
    const b = [0, 1].map(() => ({ m: Math.pow(10, rnd() * 6 - 3), x: rv(10), v: rv(3), s: rv(0.5) })), k0 = rv(1), k = mul(k0, 1 / nrm(k0)), Om = rnd() * 3, V = rv(3);
    for (const [n, o, v] of [['rot', Om, [0, 0, 0]], ['trans', 0, V], ['both', Om, V]]) {
      const B = whole(b, k, 0, o, v, [0, 0, 0], true), a = read(b, 2), z = read(B, 2), sc = Math.max(...b.map((q) => nrm(q.x) * o + nrm(v) + nrm(q.v) + 10 * nrm(q.s)));
      for (let i = 0; i < 2; i++) { const back = sub(sub(z.out[i].U, crs(mul(k, o), b[i].x)), v); m[n] = Math.max(m[n], nrm(sub(back, a.out[i].U)) / sc); }
    }
  }
  return m;
}
function swap() {
  const t = []; for (const x of [1, 10, 100, 1000]) for (const [mA, mB] of [[1, 0.1], [1, 1], [1, 10]]) {
    const Om = 0.3, f = (sA, vB, sB) => read([{ m: mA, x: [0, 0, 0], v: [0, 0, 0], s: [0, 0, sA] }, { m: mB, x: [x, 0, 0], v: [0, vB, 0], s: [0, 0, sB] }], 2).out;
    const a = f(Om, 0, 0), b = f(0, -Om * x, -Om), c = f(0, -Om * x, 0);
    t.push({ x, mA, mB, B_same: Math.abs(a[1].U[1] - (b[1].U[1] + Om * x)) / (Om * x), A_same: Math.abs(a[0].U[1] - b[0].U[1]) / (Om * x), A_ifBspinLeft: Math.abs(a[0].U[1] - c[0].U[1]) / (Om * x) });
  } return t;
}
function evolve() {
  const { eps, kap, c0 } = INPUT, Om = INPUT.evolve.Om, Tt = 2 * Math.PI * INPUT.evolve.turns / Om, rows = [];
  const ev = (b0, rule, nst) => {
    const n = b0.length, m = b0.map((q) => q.m), s = b0.map((q) => q.s);
    const f = (y) => { const o = new Float64Array(5 * n); for (let i = 0; i < n; i++) {
      const x = y[5 * i], z = y[5 * i + 1], vx = y[5 * i + 2], vz = y[5 * i + 3]; let W = 0, a = 0, c = 0, om = 0, psi = 0;
      for (let j = 0; j < n; j++) { if (j === i) continue; const rx = x - y[5 * j], ry = z - y[5 * j + 1], r2 = rx * rx + ry * ry + eps * eps, w = m[j] / r2; W += w; a += w * (y[5 * j + 2] - s[j] * ry - vx); c += w * (y[5 * j + 3] + s[j] * rx - vz); om += w * s[j]; psi += kap * m[j] / Math.sqrt(r2); }
      const Ws = m[i] / (eps * eps), Wt = W + Ws, ux = vx + a / Wt, uz = vz + c / Wt, sx = ux - (vx + a / W), sz = uz - (vz + c / W), oo = rule === 'R1' ? 0 : (om + (rule === 'R2s' ? Ws * s[i] : 0)) / Wt;
      const N = Math.exp(-psi), A = Math.exp(psi), rad = N * N - A * A * (sx * sx + sz * sz) / (c0 * c0); o[5 * i] = ux; o[5 * i + 1] = uz; o[5 * i + 2] = -oo * vz; o[5 * i + 3] = oo * vx; o[5 * i + 4] = rad > 0 ? Math.sqrt(rad) : 0; } return o; };
    let y = new Float64Array(5 * n); b0.forEach((q, i) => y.set([q.x[0], q.x[1], q.v[0], q.v[1], 0], 5 * i)); const h = Tt / nst, ax = (p, k, g) => p.map((q, i) => q + k[i] * g);
    for (let k = 0; k < nst; k++) { const a = f(y), b = f(ax(y, a, h / 2)), c = f(ax(y, b, h / 2)), d = f(ax(y, c, h)); y = y.map((q, i) => q + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); } return y;
  };
  for (const m of [0, 0.05, 2, 200]) for (const spin of [true, false]) for (const rule of ['R1', 'R2', 'R2s']) {
    const b = [{ m: 200, x: [0, 0], v: [0, 0], s: 0.03 }, { m, x: [20, 0], v: [0.3, 0.2], s: 0.01 }, { m, x: [-10, 35], v: [-0.2, 0.4], s: -0.02 }], B = b.map((q) => ({ m: q.m, x: q.x, v: [q.v[0] - Om * q.x[1], q.v[1] + Om * q.x[0]], s: q.s + (spin ? Om : 0) }));
    const go = (n) => { const p = ev(b, rule, n), q = ev(B, rule, n); let d = 0, t = 0; for (let i = 0; i < 3; i++) { t = Math.max(t, Math.abs(p[5 * i + 4] - q[5 * i + 4]) / Tt); for (let j = 0; j < i; j++) { const g = (y) => Math.hypot(y[5 * i] - y[5 * j], y[5 * i + 1] - y[5 * j + 1]); d = Math.max(d, Math.abs(g(p) - g(q)) / g(p)); } } return [d, t]; };
    const [n1, n2] = INPUT.evolve.steps, g1 = go(n1), g2 = go(n2); rows.push({ m, spin: spin ? '自転も' : '公転だけ', rule, dist: g2[0], clock: g2[1], dist_halfsteps: g1[0] });
  }
  return { Om, T: Tt, rows };
}
function oneSource() {
  const { eps } = INPUT, Om = 0.05, Tt = 2 * Math.PI * 0.25 / Om, M = 200, sH = 0.03, rows = [];
  for (const m of [0.05, 2, 200]) for (const rule of ['R1', 'R2', 'R2s', 'R3']) {
    const run = (O, n) => {
      const S = sH + O, s = 0.01 + O; let y = [20, 0, 0.3 - 0, 0.2 + O * 20]; const h = Tt / n;
      const f = (y) => { const [x, z, a, b] = y, w = M / (x * x + z * z + eps * eps), ws = m / (eps * eps), t = w + ws, cx = -S * z, cz = S * x, ux = a + w / t * (cx - a), uz = b + w / t * (cz - b);
        if (rule === 'R3') { const o = (w * S + ws * s) / t, qx = a - cx, qz = b - cz; return [ux, uz, -o * qz - S * uz, o * qx + S * ux]; }
        const o = rule === 'R1' ? 0 : (w * S + (rule === 'R2s' ? ws * s : 0)) / t; return [ux, uz, -o * b, o * a]; };
      for (let k = 0; k < n; k++) { const g = (k, c) => y.map((q, i) => q + k[i] * c), a = f(y), b = f(g(a, h / 2)), c = f(g(b, h / 2)), d = f(g(c, h)); y = y.map((q, i) => q + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); } return Math.hypot(y[0], y[1]);
    };
    const a = run(0, 4000), b = run(Om, 4000); rows.push({ m, rule, r_base: a, r_rot: b, dist: Math.abs(b - a) / a });
  }
  return rows;
}
/** 前の記録で、0 と比べた数(丸めの残り)の葉 —— 絶対の幅 1e-12 で見る */
const zeroOf = (p, a) => (/^\/inst\/|^\/twoBody\/|_same$|\/(dist|clock|dist_halfsteps)$/.test(p) && !/cases/.test(p) && Math.abs(a) < DECL.absZero ? DECL.absZero : undefined);
/** 本体(純関数)*/
export function runAll() {
  const inst = {}; for (const p of [2, 1]) for (const [lab, spin, Om1] of MODES) inst[`p${p} ${lab}`] = instant(p, spin, Om1, INPUT.cases);
  const M = { inst, twoBody: twoBody(), swap: swap(), evolve: evolve(), oneSource: oneSource() };
  const mut = instant(2, true, 1, 40, 'spinSign'), base = instant(2, true, 1, 40);
  const J = { m: M, mutation: { what: '場の速度の自転の項の符号を裏返す(40 配置)', baseChanged: base.casesChanged, casesChanged: mut.casesChanged, speedVsField: mut.speedVsField, clock: mut.clock } };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean); return J;
}
/** 丸めの残りの、0 と書く前の値(印字 3 桁 —— 走らせた Node の版で末尾が変わる)*/
export const residuesOf = (M) => ({ inst: Object.fromEntries(Object.entries(M.inst).map(([k, r]) => [k, ['dist', 'distRate', 'speedVsField', 'clock'].map((q) => r[q].toExponential(2)).join(' / ')])), twoBody: Object.values(M.twoBody).map((v) => v.toExponential(2)).join(' / ') });
export const vsPrev = (M) => compare(PREV, M, { zero: zeroOf });
export function gatesOf(J) {
  const M = J.m, z = DECL.absZero, R = ['p2', 'p1'].flatMap((p) => [M.inst[p + ' 自転も回す'], M.inst[p + ' 向きだけ替える(角速度 0)+ 並進']]), N = ['p2', 'p1'].map((p) => M.inst[p + ' 公転だけ回す']);
  return {
    identity4000: R.every((r) => r.cases === INPUT.cases && r.casesChanged === 0 && r.dist <= z && r.distRate <= z && r.speedVsField <= z && r.clock <= z),
    negSpinLeft: N.every((r) => r.casesChanged === INPUT.cases),
    twoBodyFrames: Object.values(M.twoBody).every((v) => v <= z),
    swapSame: M.swap.every((r) => r.B_same <= z && r.A_same <= z && r.A_ifBspinLeft > z),
    vsPrev: vsPrev(M).nOver === 0,
    mutationFalls: J.mutation.baseChanged === 0 && J.mutation.casesChanged === 40,
  };
}
export const CODE = ['tests/exp-w373a-wholerot.mjs', 'tests/lib-w373a-records.mjs', 'tests/lib-w373a-wholerotprev.mjs', 'tests/lib-w335b-carryledger.mjs', 'tests/lib-w338c-recheck.mjs', 'tests/lib-w272e-provenance.mjs'];
export async function main() {
  const OUT = process.env.W373A_OUT ? path.resolve(ROOT, process.env.W373A_OUT) : path.join(ROOT, OUT_MAIN), t0 = Date.now();
  console.log('第373便a wholerot(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  const raw = runAll();
  const St = settleRun(() => runAll());
  const R = St.value; R.gates = gatesOf(R); R.ok = Object.values(R.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, generator: TARGET, target: TARGET, check: 'R593', input: INPUT, formula: FORMULA, decl: DECL, prior: PRIOR, notClaim: NOT_CLAIM, ...R, vsPrev: vsPrev(raw.m), residues: residuesOf(raw.m), node: process.version };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第373便a', target: TARGET, code: CODE, inputs: [] }), { harnessVersion: HARNESS_VERSION, stage: 'wholerot', engine: 'Node(html を読まない —— 純関数)・1 プロセス', notClaim: NOT_CLAIM, recheck: { ...St.meta, decl: 'tests/lib-w338c-recheck.mjs の DECL' } });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '前の記録との差', JSON.stringify(out.vsPrev), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第373便a wholerot: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
