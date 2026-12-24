// 第373便d(原仮定者の文(2026-12-06)「計算はK1のまま。」):
//   **二重パルサーの質量比と離心率だけを借りた本 ♎ binaryPulsarShapeInertial3d の器**(段 psrshape-373d —— 正本 tests/out/psrshape-w373d.json・lib tests/lib-w373d-pair.mjs)。
//
// Node だけ(対象 html を tests/lib-w279b-headless.mjs の loadHtmlHeadless で読み、受理器・build・步をそのまま実行)。走りの形は tests/exp-w321b-geo3bin.mjs の runBook。他の正本は読まない。計算の核は変えない。
//
// ■ 量と幅(走らせる前に置いた字 —— 結果を見て動かさない。ただし、机の式の値も、写しの試しの数も、器を書く前に見ていた): (この本 − OFF) ÷ (1PN − OFF)・8 公転・h/4 = 1.3329 ± 0.005。
// ■ 変異: 置き方を対称(次数 4)に替えた写しと、質量比を 1:3 に替えた写し(机の式 1.25)は、幅の外。質量比を 1:1 に替えた写し(机の式 1.3333)は、差 4×10⁻⁴ で、この幅では見分けられない —— その事を行に置く。
// ■ 標準の形(渡す型): html の步は 1 回だけ。settleRun が包むのは、生の値から表を作る部分(deriveAll)だけ。
// 使い方: node tests/exp-w373d-psrshape.mjs   W373D_OUT=<json>(試走)・W373D_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w373d-pair.mjs';
// 領域 hash の宣言(器が走らせる本は ♎ と、写しの元の本。ほかの本の id は、走りの形の器と lib の一覧の字)
const REGEN_SCOPE = {"presets":["alphaCenAB","alphaCenABInertial3d","binary","binaryPulsarShapeInertial3d","binaryCheckEqualInertial3d","binaryCheckRatio3Inertial3d","boxBinaryToy","compactForceToy","coord3dKeplerTilt","coord3dSpinPrecess","fig8","gw150914","inertialDragPair","psrB1534","psrDoubleAB","psrJ1757DFM","psrJ1946DFM","siriusAB","siriusABInertial3d","spinDipoleBinary"],"roots":["$","HP.MASS_BASIS","HP.REL_DRAG_INVSQ_VERSION","HP.allPresets","HP.coord3d","HP.dfmMeshVelocityFieldAt","HP.geoEffectiveMode","HP.geoLawOfSim","HP.geoModeOf","HP.inertialDragLedgerOf","HP.presetSig","HP.sim","HP.validatePreset","T","calTargetOf","ctx","cw","pnSource"],"core":true,"consts":[],"complete":true,"keepProse":["familyRole"]};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w373d-psrshape-1';
export const OUT_MAIN = 'tests/out/psrshape-w373d.json';
export const BOOK_ID = 'binaryPulsarShapeInertial3d';
export const REF_ID = 'binaryCheckEqualInertial3d';
/** 幅の宣言(走行の前)。質量は文献の値・未照合(kg の 10²⁷ 倍の単位)から、和を 1 に直した値 */
export const LIT = Object.freeze({ m1: 2660.982861, m2: 2483.370041, e: 0.087777036, PbSec: 8834.534723278, omegaDot: 16.899323, G: 6.6743e-11, note: '文献の値・原典は未照合(公開の観測の表と、在位の本 📟 の宣言に在る値)' });
export const DECL = Object.freeze({ pair: 'receiver', n: 2, eta: LIT.m1 * LIT.m2 / ((LIT.m1 + LIT.m2) * (LIT.m1 + LIT.m2)), ratio: 1.3329, tol: 0.005, orbits: 8, div: 4 });
/** 1PN の式の近点の移動(度/年 —— 1 年 = 365.25 日): 3 (2π/P)^(5/3) (GM/c³)^(2/3) ÷ (1 − e²)。M は上の kg の質量の和・G は 6.6743e-11(太陽質量の単位で入れると 16.8994 —— 4 桁めは入れ方で動く) */
export function advanceDegPerYr() {
  const n = 2 * Math.PI / LIT.PbSec, t = LIT.G * (LIT.m1 + LIT.m2) * 1e27 / Math.pow(299792458, 3);
  return 3 * Math.pow(n, 5 / 3) * Math.pow(t, 2 / 3) / (1 - LIT.e * LIT.e) * (180 / Math.PI) * 365.25 * 86400;
}
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const clone = (x) => JSON.parse(JSON.stringify(x));
export const NOT_CLAIM = Object.freeze(['二重パルサーの再現ではない(質量比と離心率だけを借りた —— 大きさ・速さ・自転は写していない)', '受ける側の置き方は、文献の近点の移動と合わない(約 3 割大きい)—— 較正ではない', '連星の作る空間の回り(2026-12-23 の原仮定者の文)は、この本では計算していない',
  '机の式の値も写しの試しの数も、器を書く前に見ていた —— 式は同じで道具が違うだけの照らしで、独立の裏づけではない',
  'h・h/2・h/4 を収束の判定に使わない(刻みの感度)', '近点の移動の原因を述べない']);

/** html の步(1 回だけ)。生の値を返す */
export function runAll(H) {
  const HP = H.HP, t0 = Date.now(), find = (id) => clone(HP.allPresets().find((q) => q.id === id)), book = find(BOOK_ID), ref = find(REF_ID);
  const v = HP.validatePreset(clone(book)), [b1, b2] = book.bodies, gl = v.preset.physics.gLoc, js = (x) => JSON.stringify(x);
  return { accept: { ok: v.ok === true, warnings: (v.warnings || []).length, errors: (v.errors || []).length },
    book: { id: BOOK_ID, m: [b1.m, b2.m], eta: L.etaOf(b1.m, b2.m), gLocDecl: book.physics.gLoc, pair: gl.pair, n: gl.n, sameDragAsRef: js(book.physics.relativeDrag) === js(ref.physics.relativeDrag),
      physicsDiff: [...new Set(Object.keys(book.physics).concat(Object.keys(ref.physics)))].filter((k) => js(book.physics[k]) !== js(ref.physics[k])), bodiesSame: js(book.bodies) === js(ref.bodies) },
    rows: L.pairRun(HP, book), mutants: mutantsOf(book).map((m) => ({ key: m.key, ja: m.ja, separable: m.separable, desk: m.desk, rows: L.pairRun(HP, m.book, [4]) })), timing: { wallSec: (Date.now() - t0) / 1000 } };
}
/** 変異の写し(separable = この幅で見分けられる) */
function mutantsOf(book) {
  const s = clone(book); s.id = book.id + '__w373d-sym'; s.physics.gLoc = { law: 'cLocPow', n: 4, pair: 'symmetric' };
  return [{ key: 'symmetric', ja: '置き方を対称(次数 4)に', separable: true, desk: 1, book: s },
    { key: 'mass1to3', ja: '質量比を 1:3 に', separable: true, desk: L.deskRatio('receiver', 0.1875), book: L.reshape(book, 0.25, 0.75, LIT.e) },
    { key: 'mass1to1', ja: '質量比を 1:1 に(差 4e-4 —— この幅では見分けられない)', separable: false, desk: L.deskRatio('receiver', 0.25), book: L.reshape(book, 0.5, 0.5, LIT.e) }];
}
/** 生の値から表を作る(settleRun が包む部分) */
export function deriveAll(raw) {
  const ratios = raw.rows.map((r) => ({ div: r.div, ratio: r.ratio }));
  return { accept: raw.accept, book: raw.book, desk: { eta: raw.book.eta, ratio: L.deskRatio(DECL.pair, raw.book.eta) }, ratios, rows: raw.rows, mutants: raw.mutants,
    advance: { pn1: advanceDegPerYr(), receiver: advanceDegPerYr() * L.deskRatio(DECL.pair, raw.book.eta), literature: LIT.omegaDot, note: '度/年 —— 1PN の式に文献の値(未照合)を入れて計算した数と、その (1 + (4/3)η) 倍。文献の値と合わない' } };
}
export const CODE = ['tests/exp-w373d-psrshape.mjs', 'tests/lib-w373d-pair.mjs', 'tests/exp-w321b-geo3bin.mjs', 'tests/lib-w321b-geo3bin.mjs', 'tests/lib-w322b-binbooks.mjs', 'tests/lib-w304e-apsis.mjs', 'tests/lib-w279b-headless.mjs',
  'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
export async function main() {
  const TARGET = process.env.W373D_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W373D_OUT ? path.resolve(ROOT, process.env.W373D_OUT) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html, 'utf8')).digest('hex');
  const W281A_SCOPE = w281aScopeStamp(html, REGEN_SCOPE), H = loadHtmlHeadless(html);
  const raw = runAll(H), timing = raw.timing; delete raw.timing;
  const St = settleRun(() => deriveAll(clone(raw)));
  St.value.decl = clone(DECL); St.value.selfTest = L.selfTest();
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w373d-psrshape.mjs', target: TARGET, targetSha256, notClaim: NOT_CLAIM, ...St.value, pageErrors: H.errors.slice(0, 5), timing };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第373便d', target: TARGET, code: CODE.filter((f) => fs.existsSync(path.join(ROOT, f))), inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'psrshape-373d', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・步をそのまま実行)', notClaim: NOT_CLAIM,
    recheck: St.meta, settleScope: '表を作る部分(deriveAll)だけ。html の步(runAll)は 1 回だけ' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), JSON.stringify(out.ratios), JSON.stringify(out.mutants.map((m) => [m.key, m.rows[0].ratio])), '不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
