// 第359便a(統括の検証項目 R529): **論文 5 の気体の圧力 —— ファンデルワールスの状態方程式の線と、主の列の比べの器**
//   主の列(ヘリウム = 単原子・水素 = 長さを固定した一対・近づけない距離は定数・引き合いは距離の 2 乗に反比例〔届く長さは定数〕)の、押しの外れ ÷ 密度を、
//   2 つの粒の式で数え直す(探索の lib tests/lib-w358an-vdw.mjs・tests/lib-w358ap-r6.mjs の口を、tests/lib-w359a-gasline.mjs から呼ぶ —— 探索の lib は 1 字も変えない)。
//   表 units(与えられた a・b と単位)/表 B(押しの外れ ÷ 密度 —— 2 つの気体 × 基準の温度の 0.5〜3 倍と 100・200・300・500 K・式の線との差)/
//   表 ab(当てた a・b と 2 つの気体の比・当てる範囲を替えた動き)/表 boyle(押しが理想と同じになる温度と、合わせの点の名目の温度)/零試験 10・門
//   (段 gasline-359a —— 正本 tests/out/gasline-359a.json・lib tests/lib-w359a-gasline.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w359a-gasline.mjs —— 領域の宣言なし)。入力のファイルなし。1 プロセス。
//   正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。乱数は探索の lib の、定めた種の線形合同のまま。
//   箱の長い走行でしか出ない数は、この器では数えない(探索の走行の記録 tests/data-w359a-gasboxrec.json —— 器は読まない。文書の lib が表にするだけ)。
//
// ■ 言わないこと: この列は物理化学の「大きさを定めた球 + 引き合い」と同じ形 —— 仮説に固有の所は扱っていない。式の線との関係は言い切らない(差の数で書く)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w359a-gasline.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w359a-gasline-1';
export const OUT_MAIN = 'tests/out/gasline-359a.json';
export const TARGET = 'tests/lib-w359a-gasline.mjs';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'この列は、物理化学の「大きさを定めた球 + 引き合い」と同じ形 —— 仮説に固有の所(近づけない距離が、スピンと近づく速さで決まる形)は扱っていない',
  '式の線との関係は言い切らない —— 式の線との差を数で書く。合わせに使った 4 つの数で合うのは当たり前なので、使っていない数の行を分けて書く',
  '与えられた a・b・結びの長さ・300 K の値は文献の値・未照合(外の資料は見ていない)',
  '箱の数は探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 10(引き合い 0 の単原子 = 2π/3・水素の引き合い 0 = 2.3316 と標本の誤差の内・探索の lib の口と bit で同じ 2 つ・単位の換算を戻す・結びの長さと単位が探索の解の記録と bit・同時に満たす点の比が探索の解の記録と bit・直線の当てはめ・式の線の 0 と極み・水素の d 0 の極み)',
  units: '表 units: 与えられた a・b から長さ・温度・体積の単位(ヘリウムの 2 つの粒の式を、B = 0 の温度の 0.5〜4 倍の 8 点で 1/T の直線に当てた b・a から)と、置いた形を物の単位で',
  B: '表 B: 押しの外れ ÷ 密度(2 つの粒の式)× 2 つの気体 × 基準の温度の 0.5・0.75・1・1.5・2・3 倍と 100・200・300・500 K —— 水素は向きの組の半分ずつの差の半分を標本の誤差に。式の線 b − a ÷ (R T) と差',
  ab: '表 ab: 当てる範囲 0.5〜4 倍(主)で当てた a・b と比(合わせに使った向きの組・表に使う向きの組)・範囲を 0.3〜3・1〜4 に替えた比・1・2・4 倍の 3 点の比',
  boyle: '表 boyle: 押しが理想と同じになる温度(2 つの粒の式の根 —— 表に使う向きの組)と、合わせの点の名目の温度(当てる温度の物差し —— 合わせに使った向きの組の根)を書き分けて・式の線の a ÷ (R b)・入れ替わる温度',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す) */
export function runAll() { return L.tablesAll(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る。静的な import と、口の中の動的な import の両方) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w359a-gasline.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W359A_OUT ? (path.isAbsolute(process.env.W359A_OUT) ? process.env.W359A_OUT : path.join(ROOT, process.env.W359A_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第359便a gasline(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  L.finish(St.value);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w359a-gasline.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-27)・統括の検証項目 R529', decl: L.DECL, given: L.GIVEN, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第359便a', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'gasline', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (St.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) await main();
