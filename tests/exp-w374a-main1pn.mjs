// 第374便a(検証項目 R598): **主の式の本 2 冊(三次元の 2 体に 1PN の式を置いた本 —— mainEqual1pn3d・mainPulsarShape1pn3d)の器**
//   (段 main1pn-374a —— 正本 tests/out/main1pn-w374a.json・lib tests/lib-w374a-main1pn.mjs・名の一覧 tests/lib-w374a-ids.mjs)。
//
// 根の文(原仮定者 2026-12-24 の文の内): 「精度を上げる。他にもあれば同様に対処する。速度ベルレ法などの導入を検討する。問題があるなら、該当サンプルのステップを細かくして時間経過倍率を増やす」・
//   「1PNが二重計上にならないので、1PNを有効にして採用する」。
//
// Node だけ(対象 html を tests/lib-w279b-headless.mjs の loadHtmlHeadless で読み、受理器・build・歩をそのまま実行)。ほかの正本は読まない。計算の核は変えない。
//
// ■ 走らせる前に置いた幅(結果を見て動かさない。ただし、同じ宣言の試しの写しの数〔6 回の通過〕は、この幅を置く前に見ていた —— 測りを見た後の探索):
//     ① (1PN の項を入れた時 − 切った時) ÷ 1PN の式 = 1 ± 0.001(2 冊とも・画面の刻み)
//     ② 画面の近点の進み ÷ 1PN の式 = 前向きで 0.9〜1.1(2 冊とも・画面の刻み・軟化 0.01)
//     ③ 前から在る 195 冊が、ビット同一(この器ではなく tests/exp-w258c-bitsame.mjs と tests/exp-w272d-sigsame.mjs で見る)
// ■ 門でない記録: 軟化 0.05・0.02 の写し・刻み h/2 の写し(刻みの感度 —— 収束の判定に使わない)。
// ■ 1PN の式を置いた本なので、①② が 1 に並ぶのは作りの帰結。式が正しい事の根拠に数えない。
// ■ 標準の形(渡す型): html の歩は 1 回だけ。settleRun が包むのは、生の値から表を作る部分(deriveAll)だけ。
// 使い方: node tests/exp-w374a-main1pn.mjs   W374A_OUT=<json>(試走)・W374A_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w374a-main1pn.mjs';
// 領域 hash の宣言(走らせる本 2 冊と、初めの置き方を写した元の本 2 冊)
const REGEN_SCOPE = {"presets":["binarySymmetricEqualInertial3d","binaryPulsarShapeInertial3d","mainEqual1pn3d","mainPulsarShape1pn3d"],"roots":["$","HP.allPresets","HP.coord3d","HP.validatePreset","MAIN1PN_BOOKS_VERSION","T","ctx"],"core":true,"consts":[],"complete":true,"keepProse":["familyRole"]};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w374a-main1pn-1';
export const OUT_MAIN = 'tests/out/main1pn-w374a.json';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const clone = (x) => JSON.parse(JSON.stringify(x));
export const NOT_CLAIM = Object.freeze(['1PN の式を置いた本 —— 値が 1PN に並ぶのは作りの帰結で、確かめに数えない', '二重パルサーの再現ではない(質量比と離心率だけを借りた —— 大きさ・速さ・自転は写していない)・較正ではない',
  '軟化と刻みの列は感度の記録で、収束の判定に使わない', '同じ宣言の試しの写しの数を、幅を置く前に見ていた']);

/** html の歩(1 回だけ)。生の値を返す */
export function runAll(H) {
  const HP = H.HP, t0 = Date.now(), D = L.DECL;
  const books = L.BOOK_IDS.map((id) => { const b = HP.allPresets().find((q) => q.id === id), shape = L.shapeOf(HP, id); if (!b) return { id, shape, rows: [] };
    return { id, shape, rows: D.softeningScan.map((s) => L.pairRow(HP, b, { soft: s, div: 1 })).concat([L.pairRow(HP, b, { soft: D.softening, div: 2 })]) }; });
  return { books, timing: { wallSec: (Date.now() - t0) / 1000 } };
}
/** 生の値から表を作る(settleRun が包む部分) */
export function deriveAll(raw) {
  return { books: raw.books, table: raw.books.map((b) => ({ id: b.id, e: b.rows[0] && b.rows[0].e, rows: b.rows.map((r) => ({ soft: r.soft, div: r.div, screenRatio: r.screenRatio, termRatio: r.termRatio, offRatio: r.off / r.pn1 })) })) };
}
export const CODE = ['tests/exp-w374a-main1pn.mjs', 'tests/lib-w374a-main1pn.mjs', 'tests/lib-w374a-ids.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
export async function main() {
  const TARGET = process.env.W374A_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W374A_OUT ? path.resolve(ROOT, process.env.W374A_OUT) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html, 'utf8')).digest('hex');
  const W281A_SCOPE = w281aScopeStamp(html, REGEN_SCOPE), H = loadHtmlHeadless(html);
  const raw = runAll(H), timing = raw.timing; delete raw.timing;
  const St = settleRun(() => deriveAll(clone(raw)));
  St.value.decl = clone(L.DECL); St.value.selfTest = L.selfTest();
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w374a-main1pn.mjs', target: TARGET, targetSha256, notClaim: NOT_CLAIM, ...St.value, pageErrors: H.errors.slice(0, 5), timing };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第374便a', target: TARGET, code: CODE, inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'main1pn-374a', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・歩をそのまま実行)', notClaim: NOT_CLAIM,
    recheck: St.meta, settleScope: '表を作る部分(deriveAll)だけ。html の歩(runAll)は 1 回だけ' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), JSON.stringify(out.table), '不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
