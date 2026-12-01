// 第365便c(統括の検証項目 R558): **論文 5 の気体の圧力 —— 2 つの形の「間の条件」の器(混ぜた形の格子の点 1 つの、ヘリウムの鍵の 4 行の数え直し・零試験 3 つ・格子 20 点の内の数の数え直し —— 形は替えない)**
//   主の候補(押し返し 12 乗 + これまでの引き合い = 格子の点 (12, 0))と並べる列 1(押し返し 9 乗 + 引き合い 6 乗 = 格子の点 (9, 1))の「間」を、混ぜた形(冪 ν・6 乗の引き合いの割合 a)で並べた記録の器。
//   格子の点 (10, 0.75) のヘリウムの鍵の 4 行(押しの外れ 5・10 K・粘性 300 K・依り方)を、探索の走行の記録の当ての数から数え直し、記録の数と照らす(tests/lib-w365c-formgrid.mjs が、探索の lib の口を呼ぶ —— 探索の lib は 1 字も変えない)。
//   零試験 3 つ(探索で通ったもの —— 同じ門)・格子 20 点の内の数と両立(記録の行から数え直して、記録の点ごとの数と同じ)・門の外だった零試験 1 つ(記録の行 —— 門にしない)。
//   (段 formgrid-365c —— 正本 tests/out/formgrid-365c.json・lib tests/lib-w365c-formgrid.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。箱(粒を動かす走行)は回さない。当て直さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w365c-formgrid.mjs —— 領域の宣言なし)。1 プロセス。乱数を使わない。
//   入力のファイル: 探索の走行の記録 tests/data-w365c-formgridrec.json(当ての数・照らしの数・格子の点ごとの行・門の外だった零試験)。
//   正本は第338便c の settleRun で書く(格子の点 (10, 0.75) の押しの外れ 5・10 K —— 粘性 300 K と依り方は 1 回だけ・零試験は Math の関数をずらさない走行で、finish から)。
//   ほかの点・水素の鍵の行・当て・後から足した点・気体ごとの点の残りの行・割合 0 の線は、この器では数えない(探索の走行の記録 —— 1 走行が分の桁)。
//   **門が落ちたら・正本を書けなかったら・尺度の走り直しで構造が変わる葉が在ったら、終了コードを 0 以外にする**(門 settle —— lib の finish が不安定の数を門に入れる)。
//   表の数(与えられた値との差・行ごとの内外)と、走行の前に決めた「両立」の決めは「見る所」で、門にしない(門 grid は、記録の行から数え直した内の数が、記録の数と同じかだけを見る)。
//
// ■ 言わないこと: どの点・どの形が良いかは書かない。後から足した点・気体ごとの点は、形を替えない・選びに使わない。気体ごとに形を置く読みは、いまは採っていない。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w365c-formgrid.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w365c-formgrid-1';
export const OUT_MAIN = 'tests/out/formgrid-365c.json';
export const TARGET = 'tests/lib-w365c-formgrid.mjs';
export const REC = 'tests/data-w365c-formgridrec.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '形は替えない —— 主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)は、どちらも候補。どちらが良い、とは書かない',
  '格子 20 点は走行の前に決めた格子。冪を端数にした点・気体ごとの点・割合 0 の線の上の点は、後から足した点(選びに使わない)',
  '当ての数は探索のまま —— この器は当て直さない。格子の点 1 つの数え直しと、記録の数の照らしだけを門で見る',
  '「両立する点」の在る・無しは、走行の前に決めた決めのまま、記録の数から書く(器の門には、しない)',
  '門の外だった零試験(格子の、角の点 (12, 0) の数え直し)は、門を動かさず、器の門にもせず、測った値と門の値を書く',
  '気体ごとに形を置く読みは、いまは採っていない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 3(割合 0・1 の端で前の形に重なる・冪を端数にした口・n₆ の式)',
  recount: '格子の点 (10, 0.75) のヘリウムの鍵の 4 行 —— 記録の当ての数から数え直す',
  rec: '数え直した差 − 探索の走行の記録の差(門 1e-9)',
  grid: '格子 20 点の内の数・数えた行の数・両立を、記録の鍵の行と線から数え直して、記録の点ごとの数と同じ',
  outside: '門の外だった零試験(格子の、角の点 (12, 0) の数え直し —— 記録の行・門にしない)',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直すのは、格子の点 (10, 0.75) の押しの外れ 5・10 K) */
export function runAll(P) { return L.body(P); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w365c-formgrid.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W365C_OUT ? (path.isAbsolute(process.env.W365C_OUT) ? process.env.W365C_OUT : path.join(ROOT, process.env.W365C_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第365便c formgrid(版 ' + HARNESS_VERSION + ')');
  const R = JSON.parse(fs.readFileSync(path.join(ROOT, REC), 'utf8'));
  const P = L.recFit(R.rows, L.DECL.recount.nu, L.DECL.recount.a);
  if (!(Number.isFinite(P.E) && Number.isFinite(P.S))) throw new Error('記録に格子の点 (10, 0.75) の当ての数が 1 つずつ無い');
  let tm = null;
  const St = settleRun(() => { const V = runAll(P); if (tm === null) tm = V.timing; delete V.timing; return V; });
  const RE = L.bodyEta(P); St.value.eta = RE.eta; tm = Object.assign(tm || {}, RE.timingE);
  St.value.recRows = R.rows; St.value.recVersion = R.version; St.value.recP = P;
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w365c-formgrid.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の文(2026-11-30)・原仮定者の回答(2026-11-30)・統括の検証項目 R558', decl: L.DECL, cols: L.COLS, labels: L.LABELS, formAt: L.FORM_AT, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第365便c', target: TARGET, code: codeClosure(), inputs: [REC] }), {
    harnessVersion: HARNESS_VERSION, stage: 'formgrid', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式と量子の効きの口)・1 プロセス', settleScope: '格子の点 (10, 0.75) の押しの外れ 5・10 K(settleRun)・粘性 300 K と依り方は 1 回だけ(尺度の走り直しなし)・零試験は 1 回(Math の関数をずらさない)', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
