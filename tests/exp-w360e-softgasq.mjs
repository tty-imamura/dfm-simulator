// 第360便e(統括の検証項目 R539): **論文 5 の気体の圧力 —— 主の候補(力の形・冪 12)に、量子の効きを、物理化学の側の決まった補正として入れた器(当てる数は、気体ごとに 2 つのまま)**
//   主の候補(同じ種の原子の対に u(r) = E_X (1/r)^12 + 電磁気的な引き合い〔位置のエネルギー −ε_X(1/r − 1/r_c)・届く長さ r_c 4〕—— 物理化学の側の「柔らかい球」と同じ形)に、
//   量子の効き(入るのは、プランクの定数と質量だけ)を入れて、ヘリウムの押しの外れ(古典・展開の 1 次・1 次 + 2 次・位相のずれの和)・量子の効きを入れて当てた数の当て直しの確かめ・
//   通常の水素と違う種の対(展開の 1 次 —— 並進 + 回転)・ヘリウムの粘性(量子の断面積)と古典の出会いの積分を並べる(探索の lib tests/lib-w358bh-quantum.mjs の口を、
//   tests/lib-w360e-softgasq.mjs から呼ぶ —— 探索の lib は 1 字も変えない)。原仮定者の文(2026-11-29)「量子の効きを、計算を合わせるのに必要な範囲で入れる」。
//   表 BM(ヘリウムの押しの外れ 12 温度 —— 量子で当てた数・古典で当てた数)/zHT(2 つの道の差 200〜500 K —— 主の門)/fitM・fitH(宣言の数から始めた当て直し)/
//   eta(ヘリウムの粘性 3 温度・自己拡散 × 密度 ÷ 粘性 300 K・古典の出会いの積分 300 K)/BH(通常の水素 9 温度)/BHM(違う種の対 11 温度・置き方 2 つ)/与えられた値との差/零試験 9・門
//   (段 softgasq-360e —— 正本 tests/out/softgasq-360e.json・lib tests/lib-w360e-softgasq.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。箱(粒を動かす走行)は回さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w360e-softgasq.mjs —— 領域の宣言なし)。入力のファイルなし。1 プロセス。
//   正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。乱数を使わない(水素の向きの表は、探索の lib の定めた種のまま)。
//   冪 10・11 の量子の当て・次点の当て直し・粘性の 5 点・水素の球に均した読み・零試験の探索の回は、この器では数えない(探索の走行の記録 tests/data-w360e-softgasqrec.json —— 器は読まない)。
//   **門が落ちたら・正本を書けなかったら、終了コードを 0 以外にする**。表の数(与えられた値との差・傾き)は「見る所」で、門にしない。
//
// ■ 言わないこと: 量子の効きを入れた列と、古典の式の列の、どちらが良いかは書かない(良く成った行と、悪く成った行を、両方、そのまま書く)。量子の効きを入れても残る差は「残る」と書く(訳は数えていない)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w360e-softgasq.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w360e-softgasq-1';
export const OUT_MAIN = 'tests/out/softgasq-360e.json';
export const TARGET = 'tests/lib-w360e-softgasq.mjs';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '量子の効きは、物理化学の側の決まった補正(入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。仮説から出した効きではない',
  '力の形は、物理化学の側の「柔らかい球」と同じ形 —— 形そのものに、仮説に固有の所は無い。「引きずり = 圧力」は、押し返す力の出どころの読みの位置(この器は数えない)',
  '量子の効きを入れた列と、古典の式の列の、どちらが良いかは書かない —— 良く成った行と、悪く成った行を、両方、そのまま書く。量子の効きを入れても残る差は「残る」と書く(訳は数えていない)',
  '与えられた値は文献の値・未照合(出典の名は照合の後に書く —— いまは種別だけ)。与えられた値との差・傾きは見る所で、門にしない',
  '数の組が 2 つ在る: 2 つの粒の式の表は、量子の効きを入れて当てた数。箱(古典の運動)は、古典の式で当てた数。量子で当てた数で、箱を回していない',
  '冪 10・11 の量子の当て・次点の当て直し・粘性の 5 点・水素の球に均した読みは探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 9(単位の数 = 宣言の数・u = 0 の入れ替えの項〔相対 1e-6〕・硬い球の位相 2・調和の振動子の跡・古典の極限〔ħ を 1/4 に〕・違う種の対の古典の部分・位相の表の作り・ガウス–ラゲールの点)',
  BM: '表 BM: ヘリウムの押しの外れ 12 温度(5〜500 K)—— 量子で当てた数: 古典・展開の 1 次・2 次・位相のずれの和(偶の l の表 1 枚・束縛の状態の項つき)/古典で当てた数: 古典・展開(量子の効きの大きさ)',
  zHT: '主の門: 2 つの道(展開 1 次 + 2 次・位相のずれの和)の差が 200〜500 K で 0.05 cm³/mol の内',
  fit: '当て直し(解き直さない): 宣言の数から、探索の器と同じ止まりの規則で始め、的の残りと返す数を見る(ヘリウム 1e-4・水素 1e-6 cm³/mol・相対 1e-4)。束縛の状態の項を足した B(23.2 K)は見る所',
  eta: '表 eta: ヘリウムの粘性(量子の断面積 —— 100・300・500 K)・3 点の ln η の傾き・自己拡散 × 密度 ÷ 粘性 300 K(区別できる粒の読み)・古典の出会いの積分 300 K(同じ数の組 —— 量子 ÷ 古典)',
  BH: '表 BH: 通常の水素の押しの外れ 9 温度(古典 + 展開の 1 次〔並進 + 回転〕—— 量子で当てた数)と、古典で当てた数の古典の式・力とねじれの表の確かめ zG',
  BHM: '表 BHM: 違う種の対の押しの外れ 11 温度(展開の 1 次 —— 置き方 ア・イ)と、古典で当てた数の古典の式(置き方 ア)',
  given: '与えられた値との差(ヘリウムの B・通常の水素の B・違う種の対・粘性・自己拡散 × 密度 ÷ 粘性)—— 量子の列と古典の列の両方(見る所 —— 門にしない)',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す) */
export function runAll() { return L.tablesAll(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w360e-softgasq.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W360E_OUT ? (path.isAbsolute(process.env.W360E_OUT) ? process.env.W360E_OUT : path.join(ROOT, process.env.W360E_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第360便e softgasq(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w360e-softgasq.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-28)・原仮定者の回答(2026-11-29)・原仮定者の文(2026-11-29)・統括の検証項目 R539', decl: L.DECL, mainQ: L.MAIN_Q, mainCl: L.MAIN_CL, givenValues: L.GIVEN, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第360便e', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'softgasq', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式と量子の補正)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
