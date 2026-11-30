// 第361便b(統括の検証項目 R541): **論文 5 の気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の押しの外れの表の器(量子の効きの道 —— 低い温度は、回転の準位を持つ道をこの表の代表の列に)**
//   9 乗 + 6 乗の列(同じ種の原子の対に u(r) = E (1/r)^9 − C (1/r)^6 —— 物理化学の側の形で、形そのものに、仮説に固有の所は無い。水素は、長さを固定した一対の、端の原子どうし 4 対の和)の、
//   通常の水素の押しの外れ B を、回転の準位を持つ道(113.15 K 以下 —— この表の代表の列)と、向きを止めた位相のずれの和を、向きで均す道(198.15 K 以上 —— この表の代表の列)で数え直す
//   (探索の lib tests/lib-w358bk-rotlevel.mjs の口を、tests/lib-w361b-r96h2.mjs から呼ぶ —— 探索の lib は 1 字も変えない)。原仮定者の文(2026-11-29)「量子の効きを、計算を合わせるのに必要な範囲で入れる」。
//   表 level(回転の準位を持つ道 7 温度 —— 対ごとの B・曲線の姿・束縛の状態の数)/表 orient(198.15・273.15・298.15 K)/的 2 つの残り/走行の前に固定した線の記録(門にしない)/与えられた値との差/零試験 7・門
//   (段 r96h2-361b —— 正本 tests/out/r96h2-361b.json・lib tests/lib-w361b-r96h2.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。箱(粒を動かす走行)は回さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w361b-r96h2.mjs —— 領域の宣言なし)。入力のファイルなし。1 プロセス。
//   正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。乱数を使わない。
//   同じ当ての数の向きを止める道・球に均す道・展開の道の低い温度・向きを止める道の 400・500 K・主の候補を同じ道で当てた列・押し返し 12 乗 + 引き合い 6 乗の列・落としている効きの目安・水素の粘性の球に均した読み・違う種の対・
//   探索の零試験の回は、この器では数えない(探索の走行の記録 tests/data-w361b-r96h2rec.json —— 器は読まない)。
//   **門が落ちたら・正本を書けなかったら、終了コードを 0 以外にする**。表の数(与えられた値との差)と、走行の前に固定した線は「見る所」で、門にしない。
//
// ■ 言わないこと: どの道・どの形が良いかは書かない。線の内は、落としている効き 2 つ(曲線どうしの混ざり・離れた準位を経る 2 次の効き)を入れる前の数。残る差は「残る」と書く(訳は数えていない)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w361b-r96h2.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w361b-r96h2-1';
export const OUT_MAIN = 'tests/out/r96h2-361b.json';
export const TARGET = 'tests/lib-w361b-r96h2.mjs';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '押し返し 9 乗 + 引き合い 6 乗は、物理化学の側の形 —— 形そのものに、仮説に固有の所は無い。「引きずり = 圧力」は、押し返す力の出どころの読みの位置(この器は数えない)',
  '量子の効きは、物理化学の側の決まった補正(入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。仮説から出した効きではない',
  '当ての数は探索のまま(298.15 K の的は、向きを止めた位相のずれの和を向きで均す道・98.15 K の的は、回転の準位を持つ道)—— この器は当て直さない。宣言の数を入れたときの的の残りだけを門で見る',
  '走行の前に固定した線(50・75・100 K の差の大きさ 1.5・0.9・0.9)は、探索の記録として書く —— 器の門には、しない。線の内は、落としている効き 2 つを入れる前の数',
  'どの道・どの形が良いかは書かない。残る差は「残る」と書く(訳は数えていない)。与えられた値は文献の値・未照合(出典の名は照合の後に書く —— いまは種別だけ)',
  '同じ当ての数のほかの道・主の候補と 12 乗 + 6 乗の列・落としている効きの目安・粘性・違う種の対は探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 7(回転の定数と準位の重み・曲線の数 1・3・9 と対の重み・向きに依らない形・手で解ける形・対角の和 = 向きの平均・遠くでの極限・古典の極限〔ħ を 1/2 に —— 束縛の状態は boundMatch2〕)',
  level: '表 level: 回転の準位を持つ道 7 温度(50〜113.15 K)—— 通常の水素 = 1/16・6/16・9/16 の対ごとの B・切った古典と量子の差・尾・曲線の底と束縛の状態の数',
  orient: '表 orient: 向きを止める道(向きを止めた位相のずれの和を、向きで均す + 回転の 1 次)(198.15・273.15・298.15 K —— 古典と回転は 8x8・量子の差は 2x2。1 回だけ数える —— 尺度の走り直しをしない)',
  resid: '的 2 つの残り(宣言の数を入れて —— 298.15 K は向きを止める道・98.15 K は回転の準位を持つ道。探索の止まりの規則 1e-3 cm³/mol の内)',
  line: '走行の前に固定した線(50・75・100 K の差の大きさが 1.5・0.9・0.9 の内)—— 探索の記録として書く・門にしない',
  given: '与えられた値との差(この表の代表の列 —— 113.15 K 以下は回転の準位を持つ道・198.15 K 以上は向きを止める道。見る所 —— 門にしない)',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直すのは回転の準位を持つ道の表。向きを止める道の表は 1 回だけ〔尺度の走り直しを 3 回すると 10 分を越える —— 0 に潰す葉の無い大きさ〕) */
export function runAll() { return L.tablesLevel(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w361b-r96h2.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W361B_OUT ? (path.isAbsolute(process.env.W361B_OUT) ? process.env.W361B_OUT : path.join(ROOT, process.env.W361B_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第361便b r96h2(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const RA = L.tablesOrient(); St.value.orient = RA.orient; tm = Object.assign(tm || {}, RA.timingO);
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w361b-r96h2.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-28)・原仮定者の文(2026-11-29)・原仮定者の回答(2026-11-30)・統括の検証項目 R541', decl: L.DECL, main: L.MAIN, side: L.SIDE, givenValues: L.GIVEN, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第361便b', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'r96h2', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式と量子の効きの道)・1 プロセス', settleScope: '回転の準位を持つ道の表(settleRun)・向きを止める道の表は 1 回だけ(尺度の走り直しなし)', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
