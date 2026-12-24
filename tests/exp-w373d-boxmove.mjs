// 第373便d(原仮定者の文(2026-12-20)「つまり、箱宇宙だけを移動回転させた場合、完全な引きずりにならないのが正解である」):
//   **箱だけが移動する本 🚃 boxmove の器**(段 boxmove-373d —— 正本 tests/out/boxmove-w373d.json・lib tests/lib-w373d-boxmove.mjs)。
//
// Node だけ(対象 html の inline script を tests/lib-w279b-headless.mjs の loadHtmlHeadless で vm に読み、html の本文の受理器・build・步をそのまま実行)。他の正本は読まない。計算の核は変えない。
//
// ■ 何をするか(幅は lib の DECL —— 結果を見て動かさない)
//   本      受理(警告 0)・3000 步(箱が 96 進む)の、粒ごとの遅れ 1 − Δx ÷ (V t)・箱の中心(動かない)・走り直しの指紋
//   対照    kFrame 0 の写し 600 步(止まって置いた粒は動かない)
//   同時    写しに箱の回転 Ω 0.05 を足した行(内蔵の本ではない)—— 閉じた式との位置の差 ÷ 箱の道のり(本の精度・倍精度)と、倍精度の刻み ½ の比
//   記録    同時の写しと〈移動だけ + 回転だけ〉の開き(足し算に成らない事の数 —— 門ではない)
// ■ 標準の形(渡す型): html の步は 1 回だけ。settleRun が包むのは、生の値から門を導く部分(deriveAll)だけ。
// 使い方: node tests/exp-w373d-boxmove.mjs   W373D_OUT=<json>(試走)・W373D_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w373d-boxmove.mjs';
// 領域 hash の宣言(器が引く本は 🚃 の 1 本・エンジンを走らせる〔core:true〕)
const REGEN_SCOPE = {"presets":["boxmove"],"roots":["HP.allPresets","HP.validatePreset","T","appStepDt","ctx","makeSim","xkLockPhysicsCopy"],"core":true,"consts":[],"complete":true};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w373d-boxmove-1';
export const OUT_MAIN = 'tests/out/boxmove-w373d.json';
export const BOOK_ID = 'boxmove';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const clone = (x) => JSON.parse(JSON.stringify(x));
export const NOT_CLAIM = Object.freeze(['現実の宇宙が箱である・動いている、とは主張しない(思考実験の本)',
  '式の値も写しの試しの数も、器を書く前に見ていた —— 式は同じで道具が違うだけの照らしで、独立の裏づけではない',
  '宇宙全体の移動(画面の視点の移動)は、この器は測らない', '移動と回転を同時にした行は写しで、内蔵の本ではない', '自分の重みの規則(m ÷ ε²)は、この版の置き方']);

function buildBook(H, preset) {
  const v = H.HP.validatePreset(clone(preset));
  if (!v.ok) throw new Error('受理されない: ' + (v.errors || []).join(' / '));
  const m = clone(v.preset); m.physics = H.evalExpr('xkLockPhysicsCopy')(m.physics);
  const S = H.evalExpr('makeSim')(); S.build(m);
  return { S, v };
}
function fpOf(S) {
  const h = crypto.createHash('sha256');
  for (const k of ['x', 'y', 'vx', 'vy', 'tau', 'spin']) h.update(Buffer.from(S[k].buffer, S[k].byteOffset, S[k].byteLength));
  h.update(String(S.t));
  return h.digest('hex');
}
function run(H, preset, N, dt, dbl) {
  const p = clone(preset); if (dbl) p.physics.stateCarry = 'double';
  const S = buildBook(H, p).S, x0 = Array.from(S.x), y0 = Array.from(S.y);
  for (let k = 0; k < N; k++) S.step(dt);
  return { N, dt, x0, y0, x: Array.from(S.x), y: Array.from(S.y), t: S.t, nan: S.hasNaN(), carry: S.hasBoxCarry === true, cx: S.box.cx, cy: S.box.cy, fp: fpOf(S) };
}
/** html の步(1 回だけ)。生の値を返す */
export function runAll(H) {
  const D = L.DECL, t0 = Date.now(), book = clone(H.HP.allPresets().find((q) => q.id === BOOK_ID));
  const B0 = buildBook(H, book), dt = H.evalExpr('appStepDt')(B0.S), v = B0.v;
  const kf = clone(book); kf.physics.kFrame = 0;
  const both = clone(book); both.universeBox.omega = D.OMEGA_BOTH;
  const rot = clone(both); rot.universeBox.vx = 0;
  return { dt, book: { id: BOOK_ID, bodies: book.bodies.map((b) => ({ m: b.m, co: b.vx !== 0, vx: b.vx, x: b.x, y: b.y })), box: book.universeBox, G: book.physics.G, eps: book.physics.softening },
    accept: { ok: v.ok === true, warnings: (v.warnings || []).length, errors: (v.errors || []).length, carry: v.preset.universeBox.carry === 'self' && B0.S.hasBoxCarry === true },
    main: run(H, book, D.steps, dt, false), rerun: run(H, book, D.steps, dt, false).fp, kf0: run(H, kf, D.kf0Steps, dt, false),
    both: { s: run(H, both, D.steps, dt, false), d: run(H, both, D.steps, dt, true), h: run(H, both, 2 * D.steps, dt / 2, true) },
    parts: { moveD: run(H, book, D.steps, dt, true), rotD: run(H, rot, D.steps, dt, true) }, timing: { wallSec: (Date.now() - t0) / 1000 } };
}
/** 生の値から門を導く(settleRun が包む部分) */
export function deriveAll(raw) {
  const D = L.DECL, B = raw.book.bodies, M = raw.main, tM = M.N * M.dt;
  const lag = L.lagOf(B.map((b, i) => ({ m: b.m, co: b.co, lag: 1 - (M.x[i] - M.x0[i]) / (D.V * tM) })));
  const rest = B.map((b, i) => i).filter((i) => !B[i].co);
  const errOf = (r) => rest.map((i) => { const t = r.N * r.dt, z = L.closedBoth(B[i].m, r.x0[i], r.y0[i], t); return Math.hypot(r.x[i] - z[0], r.y[i] - z[1]) / (D.V * t); });
  const es = errOf(raw.both.s), ed = errOf(raw.both.d), eh = errOf(raw.both.h), bothRaw = rest.map((i, k) => ({ m: B[i].m, err: es[k], errD: ed[k], errDHalf: eh[k] })), both = L.bothOf(bothRaw);
  const d = (r, i) => [r.x[i] - r.x0[i], r.y[i] - r.y0[i]], P = raw.parts;
  const sumGap = rest.map((i) => { const a = d(raw.both.d, i), b = d(P.moveD, i), c = d(P.rotD, i); return { m: B[i].m, gap: Math.hypot(a[0] - b[0] - c[0], a[1] - b[1] - c[1]) / (D.V * raw.both.d.N * raw.both.d.dt) }; });
  return { book: { id: raw.book.id, rest: rest.length, co: B.length - rest.length, V: raw.book.box.vx, WB: raw.book.box.D, omega: raw.book.box.omega, eps: raw.book.eps, G: raw.book.G, bodies: B },
    accept: raw.accept, steps: M.N, dt: M.dt, t: tM, lag, both: { ...both, raw: bothRaw, steps: raw.both.s.N, stepsHalf: raw.both.h.N, omega: D.OMEGA_BOTH }, center: { x: M.cx, y: M.cy },
    kf0: { steps: raw.kf0.N, restMaxMove: Math.max(...rest.map((i) => Math.hypot(...d(raw.kf0, i)))) }, rerun: { same: raw.rerun === M.fp }, nan: [M, raw.kf0, raw.both.s, raw.both.d, raw.both.h, P.moveD, P.rotD].some((r) => r.nan),
    records: { label: '記録 —— 門ではない', sumGap, sumGapNote: '同時の写しの変位 − (移動だけの変位 + 回転だけの変位)の大きさ ÷ 箱の道のり(倍精度の写し)—— 回転の速さが、移動した先の場所で変わるので、足し算に成らない' } };
}
export const CODE = ['tests/exp-w373d-boxmove.mjs', 'tests/lib-w373d-boxmove.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
export async function main() {
  const TARGET = process.env.W373D_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W373D_OUT ? path.resolve(ROOT, process.env.W373D_OUT) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html, 'utf8')).digest('hex');
  const W281A_SCOPE = w281aScopeStamp(html, REGEN_SCOPE), H = loadHtmlHeadless(html);
  const raw = runAll(H), timing = raw.timing; delete raw.timing;
  const St = settleRun(() => deriveAll(clone(raw)));
  St.value.selfTest = L.selfTest();
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w373d-boxmove.mjs', target: TARGET, targetSha256, decl: L.DECL, notClaim: NOT_CLAIM, ...St.value, pageErrors: H.errors.slice(0, 5), timing };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第373便d', target: TARGET, code: CODE.filter((f) => fs.existsSync(path.join(ROOT, f))), inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'boxmove-373d', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・步をそのまま実行)', notClaim: NOT_CLAIM,
    recheck: St.meta, settleScope: '門を導く部分(deriveAll)だけ。html の步(runAll)は 1 回だけ' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
