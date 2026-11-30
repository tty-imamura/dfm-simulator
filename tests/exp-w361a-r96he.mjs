// 第361便a(統括の検証項目 R540): **論文 5 の気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表の器**
//   9 乗 + 6 乗の列(同じ種の原子の対に u(r) = E (1/r)^9 − C (1/r)^6 —— 切らない形。物理化学の側の形で、形そのものに、仮説に固有の所は無い)の、量子の効きを入れて当てた数
//   (宣言の定数 —— 解き直さない)で、ヘリウムの押しの外れ(古典・展開の 1 次 + 2 次・位相のずれの和 —— 12 温度)・的の残り 2 つ・2 つの道の差・粘性(量子の断面積 —— 5 温度)・
//   温度への依り方・自己拡散 × 密度 ÷ 粘性を数え直す(探索の lib tests/lib-w358bj-hroute.mjs の口を、tests/lib-w361a-r96he.mjs から呼ぶ —— 探索の lib は 1 字も変えない)。
//   原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」—— 主の候補は、押し返し 12 乗 + これまでの引き合い(〔第360便e〕)のまま。この器の形は、並べる列。原仮定者の文(2026-11-29)「量子の効きを、計算を合わせるのに必要な範囲で入れる」。
//   零試験 5(z1 これまでの形 = 〔第360便e〕の lib の同じ入力の数・z1b 束縛の状態の数え方の違いの大きさ・z2 閉じた級数・zK 古典の極限・zBd 束縛の状態の口)と門
//   (段 r96he-361a —— 正本 tests/out/r96he-361a.json・lib tests/lib-w361a-r96he.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。箱(粒を動かす走行)は回さない。水素と、違う種の対は、扱わない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w361a-r96he.mjs —— 領域の宣言なし)。入力のファイルなし。1 プロセス。
//   正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。乱数を使わない。
//   冪を選ぶ規則の格子(引き合い 2 つ × 冪 4 つ)の 7 点と、当ての歩・零試験の探索の回は、この器では数えない(探索の走行の記録 tests/data-w361a-r96herec.json —— 器は読まない)。
//   **門が落ちたら・正本を書けなかったら、終了コードを 0 以外にする**。表の数(与えられた値との差・傾き)は「見る所」で、門にしない。
//
// ■ 言わないこと: どの列が良い、とは書かない(列をまとめる 1 つの点数を作らない)。冪 9 は格子の端(格子の外は数えていない)。残る差は「残る」と書く(訳は数えていない)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w361a-r96he.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w361a-r96he-1';
export const OUT_MAIN = 'tests/out/r96he-361a.json';
export const TARGET = 'tests/lib-w361a-r96he.mjs';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '押し返し 9 乗 + 引き合い 6 乗は、物理化学の側の形 —— 形そのものに、仮説に固有の所は無い。「引きずり = 圧力」は、押し返す力の出どころの読みの位置(この器は数えない)',
  '量子の効きは、物理化学の側の決まった補正(入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。仮説から出した効きではない',
  '冪 9 は、走行の前に固定した規則(ヘリウムの粘性の温度への依り方だけ)で、格子 {9・10・11・12} から選んだ冪 —— 格子の端(格子の外は数えていない)',
  'どの列が良い、とは書かない —— 列をまとめる 1 つの点数を作らない。残る差は「残る」と書く(訳は数えていない)',
  '与えられた値は文献の値・未照合(出典の名は照合の後に書く —— いまは種別だけ)。与えられた値との差・傾きは見る所で、門にしない',
  '格子の 7 点と、当ての歩・零試験の探索の回は、探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 5(z1 これまでの形 = 〔第360便e〕の lib の同じ入力の数〔相対 1e-12〕・z1b 束縛の状態の数え方の違い〔B(23.2 K)で 1e-3 cm³/mol〕・z2 閉じた級数 = 数の積分〔相対 1e-8〕・zK 古典の極限〔ħ 1/4 で 2%〕・zBd boundMatch2 = 探索の B の列の数え方〔相対 1e-9〕)',
  B: 'ヘリウムの押しの外れ 12 温度(低い 7 温度は 50 K の、高い 5 温度は 500 K の k の上の端の偶の l の表)—— 古典・閉じた級数・展開 1 次 + 2 次・位相のずれの和(束縛の項を足す/足さない)',
  fit: '的の残り 2 つ(解き直さない —— 9 乗 + 6 乗の列の数の組を入れて、293.153 K は展開 1 次 + 2 次・23.2 K は位相のずれの和〔束縛の項を足す〕)—— 門は探索の当ての止まりの規則 1e-4 cm³/mol',
  zHT: '2 つの道(展開 1 次 + 2 次・位相のずれの和)の差が 200〜500 K で 0.05 cm³/mol の内',
  eta: 'ヘリウムの粘性 5 温度(量子の断面積 —— 全部の l の表 1 枚・R_m 4)・4 点の ln η の傾き・自己拡散 × 密度 ÷ 粘性 300 K',
  given: '与えられた値との差(ヘリウムの B・粘性・傾き・自己拡散 × 密度 ÷ 粘性)—— 見る所(門にしない)',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す) */
export function runAll() { return L.tablesAll(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w361a-r96he.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W361A_OUT ? (path.isAbsolute(process.env.W361A_OUT) ? process.env.W361A_OUT : path.join(ROOT, process.env.W361A_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第361便a r96he(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w361a-r96he.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-28)・原仮定者の文(2026-11-29)・原仮定者の回答(2026-11-30)・統括の検証項目 R540', decl: L.DECL, main: L.MAIN, old: L.OLD, givenValues: L.GIVEN, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第361便a', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'r96he', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式と量子の補正)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
