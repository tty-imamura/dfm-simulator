// 第365便b(統括の検証項目 R557): **論文 5 の気体の圧力 —— 2 列の表の、残りの行の器(通常の水素の粘性 5 温度 × 2 つの形・違う種の対の項 50・100 K × 2 つの形・
//   酸素と水の押しの外れの残りの行 —— 記録の当ての数から数え直して、探索の走行の記録の数と照らす・零試験 3 つ —— 形は替えない)**
//   主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)を、同じ大きさの 2 列で並べる表の、数え直しの器。
//   tests/lib-w365b-gasrows.mjs が、探索の lib の口を呼ぶ(探索の lib は 1 字も変えない)。酸素と水の口は、その lib に写した口。
//   (段 gasrows-365b —— 正本 tests/out/gasrows-365b.json・lib tests/lib-w365b-gasrows.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。箱(粒を動かす走行)は回さない。当て直さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w365b-gasrows.mjs —— 領域の宣言なし)。1 プロセス。
//   乱数: 通常の水素の粘性の向きの表(種つきの擬似乱数・既定の種 2 —— 種 1 本)。ほかは乱数を使わない。
//   入力のファイル: 探索の走行の記録 tests/data-w365b-gasrowsrec.json(照らしの数・酸素と水の当ての数)・前の器の正本 tests/out/softgasq-360e.json(零試験 z3 の古典の列)。
//   正本は第338便c の settleRun で書く(通常の水素の粘性 5 温度 × 2 つの形 —— 違う種の対と、酸素と水の行は 1 回だけ・零試験は Math の関数をずらさない走行で、finish から)。
//   ほかの温度の違う種の対・置き方 イ・ウ・数を 1 つ足した列・2 × 2・効き方・酸素と水の粘性と当ては、この器では数えない(探索の走行の記録 —— 1 走行が分の桁)。
//   **門が落ちたら・正本を書けなかったら・尺度の走り直しで構造が変わる葉が在ったら、終了コードを 0 以外にする**(門 settle —— lib の finish が不安定の数を門に入れる)。
//   表の数(与えられた値との差)は「見る所」で、門にしない(門 rec は、数え直した数が、記録の数と同じかだけを見る)。
//
// ■ 言わないこと: どちらの形が良いかは書かない。違う種の対に数を 1 つ足した列は、記録だけ(表に入れない)。酸素と水は、1 回の比べで区切った(深掘りはしない)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w365b-gasrows.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w365b-gasrows-1';
export const OUT_MAIN = 'tests/out/gasrows-365b.json';
export const TARGET = 'tests/lib-w365b-gasrows.mjs';
export const REC = 'tests/data-w365b-gasrowsrec.json';
export const CANON = 'tests/out/softgasq-360e.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '形は替えない —— 主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)は、どちらも候補。どちらが良い、とは書かない',
  '当ての数は探索のまま —— この器は当て直さない。数え直した数と、記録の数の照らしだけを門で見る',
  '通常の水素の粘性は、種 1 本(既定の種 2)の向きの表 —— 種を重ねた平均と幅は数えていない',
  '違う種の対に数を 1 つ足した列は、記録だけ(表に入れない)',
  '酸素と水は、1 回の比べで区切った —— 粘性は古典の出会いの積分(ヘリウム・水素と数え方が違う)で、依り方だけを読む',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 3(違う種の対の置き方 3 つの同じ数への戻り・単位の換算・写した口 Bone のヘリウム 300 K)',
  recount: '通常の水素の粘性 5 温度と依り方 × 2 つの形・違う種の対の項 50・100 K(置き方 ア)× 2 つの形・酸素と水の押しの外れの残りの行 3 行 × 3 つの粒の形 × 2 つの形',
  rec: '数え直した数 − 探索の走行の記録の数(門 1e-9)',
  twoByTwo: '2 × 2 の 4 つの角(ヘリウム 5 K)と、冪と引き合いの効き —— 記録の数から(門にしない)',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直すのは、通常の水素の粘性) */
export function runAll() { return L.body(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w365b-gasrows.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W365B_OUT ? (path.isAbsolute(process.env.W365B_OUT) ? process.env.W365B_OUT : path.join(ROOT, process.env.W365B_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第365便b gasrows(版 ' + HARNESS_VERSION + ')');
  const R = JSON.parse(fs.readFileSync(path.join(ROOT, REC), 'utf8'));
  const canon = JSON.parse(fs.readFileSync(path.join(ROOT, CANON), 'utf8')).BM.q.find((r) => r.K === 300).cl;
  let tm = null;
  const St = settleRun(() => { const V = runAll(); if (tm === null) tm = V.timing; delete V.timing; return V; });
  const RC = L.bodyCross(); St.value.cross = RC.cross; tm = Object.assign(tm || {}, RC.timingC);
  const RO = L.bodyO2(R.rows); St.value.o2 = RO.o2; tm = Object.assign(tm, RO.timingO);
  St.value.recRows = R.rows; St.value.recVersion = R.version; St.value.canon = canon;
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w365b-gasrows.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の文(2026-11-30)・原仮定者の回答(2026-11-30)・統括の検証項目 R557', decl: L.DECL, cols: L.COLS, labels: L.LABELS, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第365便b', target: TARGET, code: codeClosure(), inputs: [REC, CANON] }), {
    harnessVersion: HARNESS_VERSION, stage: 'gasrows', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式と量子の効きの口・写した古典の口)・1 プロセス', settleScope: '通常の水素の粘性 5 温度 × 2 つの形(settleRun)・違う種の対と、酸素と水の行は 1 回だけ(尺度の走り直しなし)・零試験は 1 回(Math の関数をずらさない)', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
