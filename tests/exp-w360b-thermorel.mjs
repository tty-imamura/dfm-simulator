// 第360便b(統括の検証項目 R536): **論文 5 の気体の圧力 —— 熱力学の関係と、熱の補足を数えた箱の記録の器**
//   探索の走行の記録 tests/data-w360b-gasboxrec.json の (S) 面の点から、主の候補(力の形・冪 12 —— 当て直した数の組)と並べる列(鏡の形 —— 指数 0・冪 1/3)の
//   見込み A・A′・A″・B・外れの大きさ Δ ÷ (nT₀)・1 周の ∮dQ/T を、その場で当て直して数え直す(tests/lib-w360b-thermorel.mjs —— 探索の lib の口を呼ぶ)。
//   あわせて、1 次の式の値(押しの外れ B(T) から)・記録の圧縮の箱と見込みの差 ÷ σ・箱で直に回した 1 周の Σ″ の差を表にする。
//   表 pred(見込み 5 組)/表 squeeze(圧縮の箱と見込み)/表 h2(水素の圧縮)/表 first(1 次の式の値)/表 cycle(箱で直に回した 1 周)/表 rec(2 つの部屋・熱を逃がす段・
//   箱の粘性・鏡の形の 2 つの粒の式 —— 記録の平均を並べるだけ)/零試験・門(段 thermorel-360b —— 正本 tests/out/thermorel-360b.json・lib tests/lib-w360b-thermorel.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w360b-thermorel.mjs —— 領域の宣言なし)。入力のファイルは探索の走行の記録 1 本。1 プロセス。
//   正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。乱数は定めた種の線形合同(揺らし 200 回・種 12345)。
//   門が落ちる・正本を書けない —— どちらも終了コードを 0 以外にする。
//
// ■ 言わないこと: 「関係を満たす/外す」は門にしない(見る所)。力の形の箱は「数えた確かさの内で満たす」・鏡の形は「外す —— 外れの大きさを数で」・
//   箱で直に回した 1 周は「この確かさでは見分けられない」。記録の数は、この器が数え直した数ではない(面の点から当て直す見込みだけを数え直す)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w360b-thermorel.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w360b-thermorel-1';
export const OUT_MAIN = 'tests/out/thermorel-360b.json';
export const TARGET = 'tests/lib-w360b-thermorel.mjs';
export const IN_REC = 'tests/data-w360b-gasboxrec.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '「熱力学の関係を満たす/外す」は門にしない —— 見る所として数で書く',
  '主の候補(力の形)の箱は、熱力学の関係を、数えた確かさの内で満たす(位置のエネルギーを持つ箱なので、式の上では満たす —— 数えた数は、それと矛盾しない)',
  '並べる列(鏡の形)の箱は、熱力学の関係を外す —— 外れの大きさを数で書く(それを越える言い切りはしない)',
  '箱で直に回した 1 周は、走行の前に固定した判定の線に当てた読みを書く(主 = 固定した 31 本の Σ″・並べる = Σ′_当たりと 40 本)—— 読みを越える言い切りはしない',
  '記録の数(圧縮の箱・2 つの部屋・熱を逃がす段・水素・1 周・粘性・2 つの粒の式)は探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない',
  '箱は古典の運動 —— 量子の効きを入れて当てた数の組では、箱を回していない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pred: '表 pred: 記録の面の点(鏡の形・力の形〔当て直した数〕・力の形〔これまでの当て〕各 18 行 = 9 点 × 種 2)から、面の式を当て直し、見込み A・A′・A″・B・Δ ÷ (nT₀)・1 周を数え直す。誤差は面の点を揺らして当て直す(200 回・種 12345)。鏡の形の薄い側(密度 0.0125 → 0.025)と粒 125 も',
  squeeze: '表 squeeze: 記録の圧縮の箱(種ごと)と見込みの差 ÷ σ(σ² = (種の標準偏差 ÷ √本数)² + 見込みの揺らしの散り²・始めの T のずれは見込みの傾きで直す)。判定の言葉は探索のまま(≤ 2σ「来る」・≥ 5σ「来ない」)—— 見る所',
  h2: '表 h2: 水素の圧縮の箱の T_eq の倍率(走行の前に固定した見る所)と 1 次の式・これまでの当ての数(後から足した列)との差',
  first: '表 first: 1 次の式の値 —— 配置のエネルギー −nTB′(T)(力の形は積分・鏡の形は記録の 3 点)と箱の U ÷ (NT)(記録・密度 0.0125)から Δ ÷ (nT) の 1 次の形。面から当てた Δ ÷ (nT₀) と並べる',
  cycle: '表 cycle: 箱で直に回した 1 周の Σ″(鏡の形・定数の σ + 引き合い・硬い球)と差 —— 0 と面からの式の値からの σ。表 cycle31: 走行の前に固定した 31 本(主)と 40 本(並べる)の Σ″ と Σ′_当たり・差と σ・固定した判定の線に当てた読み(見る所 —— 門にしない)',
  rec: '表 rec: 2 つの部屋・熱を逃がす段・水素・箱の粘性・鏡の形の 2 つの粒の式(記録の平均 ± 種の標準偏差 ÷ √本数 —— 数え直さない)',
});

/** 記録を読む(器だけがファイルを読む) */
export function readRec() { return JSON.parse(fs.readFileSync(path.join(ROOT, IN_REC), 'utf8')); }
/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す) */
export function runAll(rec = readRec()) { return L.tablesAll(rec); }
/** import の閉包(来歴の code の一覧) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w360b-thermorel.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W360B_OUT ? (path.isAbsolute(process.env.W360B_OUT) ? process.env.W360B_OUT : path.join(ROOT, process.env.W360B_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第360便b thermorel(版 ' + HARNESS_VERSION + ')');
  const rec = readRec();
  let tm = null;
  const St = settleRun(() => { const R = runAll(rec); if (tm === null) tm = R.timing; delete R.timing; return R; });
  L.finish(St.value, rec);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, recVersion: rec.version, generator: 'tests/exp-w360b-thermorel.mjs', target: TARGET, input: IN_REC,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-28)・原仮定者の回答(2026-11-29)・統括の検証項目 R536', decl: L.DECL, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第360便b', target: TARGET, code: codeClosure(), inputs: [IN_REC] }), {
    harnessVersion: HARNESS_VERSION, stage: 'thermorel', engine: 'Node(html を読まない —— 純関数の lib の面の当てと断熱の積み)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (St.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) {
  try { await main(); } catch (e) { console.error('第360便b thermorel: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; }
}
