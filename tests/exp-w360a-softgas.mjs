// 第360便a(統括の検証項目 R535): **論文 5 の気体の圧力(古典の式の版)—— 主の候補(力の形・冪 12)を、与えられた値(文献の値・未照合)に当てて並べる器**
//   主の候補(同じ種の原子の対に u(r) = E_X (1/r)^12 + 電磁気的な引き合い〔力が距離の 2 乗に反比例 —— 位置のエネルギー −ε_X(1/r − 1/r_c)・届く長さ r_c 4〕—— 物理化学の側の「柔らかい球」と同じ形)を、
//   気体ごとに数 2 つ(E_X・ε_X)を的 2 つに当て直し、隣の冪 10・11 を並べる列として、同じ的で当て直す(探索の lib tests/lib-w358bd-refit.mjs・
//   tests/lib-w358ba-force.mjs・tests/lib-w358bb-forcebox.mjs の口を、tests/lib-w360a-softgas.mjs から呼ぶ —— 探索の lib は 1 字も変えない)。
//   表 fits(当て直し・的の残り・範囲)/表 B(押しの外れ ÷ 密度 —— ヘリウム 11 温度・水素 17 温度・B が 0 に成る温度)/表 BHM(違う種の対 —— 置き方 2 つ)/
//   表 eta(ヘリウムの粘性 4 温度・温度への依り方・自己拡散 × 密度 ÷ 粘性 300 K)/与えられた値との差/零試験 3・門
//   (段 softgas-360a —— 正本 tests/out/softgas-360a.json・lib tests/lib-w360a-softgas.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w360a-softgas.mjs —— 領域の宣言なし)。入力のファイルなし。1 プロセス。
//   正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。乱数は探索の lib の、定めた種の線形合同のまま。
//   水素の粘性と自己拡散は、この器では数えない(探索の走行の記録 tests/data-w360a-softgasrec.json —— 器は読まない。文書の lib が表にするだけ)。
//   **門が落ちたら・正本を書けなかったら、終了コードを 0 以外にする**。表の数(与えられた値との差・傾き)は「見る所」で、門にしない。
//
// ■ 言わないこと: どの冪が良いかは書かない(主の冪は 12 のまま —— 選び直さない)。与えられた値との関係は言い切らない(差の数で書く)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w360a-softgas.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w360a-softgas-1';
export const OUT_MAIN = 'tests/out/softgas-360a.json';
export const TARGET = 'tests/lib-w360a-softgas.mjs';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'この力の形は、物理化学の側の「柔らかい球」と同じ形 —— 形そのものに、仮説に固有の所は無い。「引きずり = 圧力」は、押し返す力の出どころの読みの位置(この器は数えない)',
  '主の冪は 12 のまま(選び直さない)。隣の冪 10・11 は並べる列 —— どの冪が良いかは書かない・列をまとめる 1 つの点数を作らない',
  '与えられた値は文献の値・未照合(出典の名は照合の後に書く —— いまは種別だけ)。与えられた値との差・傾きは見る所で、門にしない',
  'この段は古典の式の版 —— 低い温度(ヘリウムの 5〜20 K)は、古典の式のまま(量子の効きは入れていない)。量子の効きは、原仮定者の指示(2026-11-29)で、次の段で、計算を合わせるのに必要な範囲で入れる(この段の数は、入れる前の、古典の式の数)',
  '水素の粘性と自己拡散は探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 3(これまでの的で当て直すと探索の lib の当ての数・引き合い 0 の押しの外れ = 閉じた式・置き方 ア・イ の口 = 探索の lib の口)',
  fits: '表 fits: 気体 2 × 冪 10・11・12 の当て直し(的: ヘリウム B(293.153 K) 11.863・B(23.2 K) 0/通常の水素 B(298.15 K) 14.38・B(98.15 K) −2.98)・的の残り・範囲・主の数の組との比べ',
  B: '表 B: 押しの外れ ÷ 密度(ヘリウム 5〜500 K の 11 温度 —— 24 K 以下は古典の式・223.152 K/水素 50〜500 K の 17 温度 —— 標本の誤差つき)・B が 0 に成る温度(ヘリウム)',
  BHM: '表 BHM: 違う種の対の押しの外れ(置き方 ア・イ —— 冪 12 は 11 温度・冪 10・11 は 4 温度)',
  eta: '表 eta: ヘリウムの粘性(100・200・300・500 K・標本 4000・種 41)・4 点の ln η の傾き・自己拡散 × 密度 ÷ 粘性(300 K・種 41・1・1009)',
  given: '与えられた値との差(粘性・傾き・自己拡散 × 密度 ÷ 粘性・ヘリウムの B・通常の水素の B・違う種の対)—— 見る所(門にしない)',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す) */
export function runAll() { return L.tablesAll(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る。静的な import と、口の中の動的な import の両方) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w360a-softgas.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W360A_OUT ? (path.isAbsolute(process.env.W360A_OUT) ? process.env.W360A_OUT : path.join(ROOT, process.env.W360A_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第360便a softgas(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  L.finish(St.value);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w360a-softgas.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-28)・原仮定者の回答(2026-11-29)・原仮定者の指示(2026-11-29)・統括の検証項目 R535', decl: L.DECL, main: L.MAIN, givenValues: L.GIVEN, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第360便a', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'softgas', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
