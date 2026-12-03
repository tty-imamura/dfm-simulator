// 第365便a(統括の検証項目 R556): **論文 5 の気体の圧力 —— 水素の低い温度の器(離れた回転の準位を経る効きを入れた道・原子 1 個の形にした水素 —— 2 つの形を同じ大きさの 2 列で)**
//   主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の押しの外れ B の 50 K を、離れた回転の準位を経る効きを入れた道で、
//   原子 1 個の形にした水素の B の 50 K を、それぞれ、探索の走行の記録の当ての数から数え直し、記録の数と照らす(tests/lib-w365a-h2rot2.mjs が、探索の lib の口を呼ぶ —— 探索の lib は 1 字も変えない)。
//   零試験 5 つ(探索で通ったもの —— 同じ門)・基底を 1 段広げた版との差(記録の行で、同じ門)・門の外だった零試験 1 つ(記録の行 —— 門にしない)。
//   (段 h2rot2-365a —— 正本 tests/out/h2rot2-365a.json・lib tests/lib-w365a-h2rot2.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。箱(粒を動かす走行)は回さない。当て直さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w365a-h2rot2.mjs —— 領域の宣言なし)。1 プロセス。乱数を使わない。
//   入力のファイル: 探索の走行の記録 tests/data-w365a-h2rot2rec.json(照らしの数・基底を 1 段広げた版との差・門の外だった零試験)・公開の正本 tests/out/r96h2-361b.json と tests/out/parah2-361g.json(零試験 z4)。
//   正本は第338便c の settleRun で書く(原子 1 個の形にした水素の 50 K —— 通常の水素の 50 K は 1 回だけ・零試験は Math の関数をずらさない走行で、finish から)。
//   ほかの温度・パラ水素・線が回る効きを入れた道・当て直し・基底を 1 段広げた版は、この器では数えない(探索の走行の記録 —— 1 走行が分の桁)。
//   **門が落ちたら・正本を書けなかったら・尺度の走り直しで構造が変わる葉が在ったら、終了コードを 0 以外にする**(門 settle —— lib の finish が不安定の数を門に入れる)。
//   表の数(与えられた値との差)と、走行の前に固定した線は「見る所」で、門にしない。
//
// ■ 言わないこと: どの道・どの形が良いかは書かない。線の内は、線を固定した道ごとの言い方。〔第361便b〕〔第361便d〕の数は、書き換えていない(道と当ての数が違う)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w365a-h2rot2.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w365a-h2rot2-1';
export const OUT_MAIN = 'tests/out/h2rot2-365a.json';
export const TARGET = 'tests/lib-w365a-h2rot2.mjs';
export const REC = 'tests/data-w365a-h2rot2rec.json';
export const CANON = Object.freeze(['tests/out/r96h2-361b.json', 'tests/out/parah2-361g.json']);
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'どの形も候補 —— 主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)を、同じ大きさの 2 列で並べる。どちらが良い、とは書かない',
  '量子の効きは、物理化学の側の決まった補正(入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。仮説から出した効きではない',
  '当ての数は探索のまま —— この器は当て直さない。数え直した数と、探索の走行の記録の数の照らしだけを門で見る',
  '走行の前に固定した線は、線を固定した道ごとに、探索の記録として書く —— 器の門には、しない',
  '門の外だった零試験(線が回る効きを入れた道の 1 つ)は、門を動かさず、器の門にもせず、測った値と門の値を書く',
  '〔第361便b〕〔第361便d〕の水素の低い温度の数は、書き換えていない(道と当ての数が違う)',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 5(基底を最低の組だけに切った曲線・向きに依らない形・遠い R の 2 次の式・前の正本の B の 1 点ずつ・回転の定数と準位の差)',
  recount: '離れた回転の準位を経る効きを入れた道の通常の水素の 50 K(2 つの形・対ごと)—— 記録の当ての数から数え直す',
  one: '原子 1 個の形にした水素の 50 K(2 つの形)—— 記録の当ての数から数え直す',
  rec: '数え直した数 − 探索の走行の記録の数(門 1e-6 cm³/mol)',
  conv: '基底を 1 段広げた版 − 基の版(50 K・対ごと —— 記録の行・門 0.05 cm³/mol)',
  outside: '門の外だった零試験(線が回る効きを入れた道 —— 記録の行・門にしない)',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直すのは原子 1 個の形にした水素の 50 K。通常の水素の 50 K は 1 回だけ〔尺度の走り直しを 3 回すると 10 分を越える —— 0 に潰す葉の無い大きさ〕) */
export function runAll() { return L.body(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w365a-h2rot2.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}
/** 零試験 z4・z5 に渡す前の正本の数(器がファイルを読む —— lib は読まない) */
export async function canonOf() {
  const rd = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
  const j1 = rd(CANON[0]), j2 = rd(CANON[1]), B361 = await import('./lib-w361b-r96h2.mjs');
  return { z4: { level50: j1.level.find((r) => r.K === 50).B, pp100: j2.pp.old12.find((r) => r.K === 100).B }, z5: { BROT: B361.DECL.BROT, q0: B361.DECL.q0 } };
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W365A_OUT ? (path.isAbsolute(process.env.W365A_OUT) ? process.env.W365A_OUT : path.join(ROOT, process.env.W365A_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第365便a h2rot2(版 ' + HARNESS_VERSION + ')');
  const R = JSON.parse(fs.readFileSync(path.join(ROOT, REC), 'utf8'));
  let tm = null;
  const St = settleRun(() => { const V = runAll(); if (tm === null) tm = V.timing; delete V.timing; return V; });
  const RN = L.bodyNormal(); St.value.recount = RN.recount; tm = Object.assign(tm || {}, RN.timingN);
  St.value.recRows = R.rows; St.value.canon = await canonOf(); St.value.recVersion = R.version;
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w365a-h2rot2.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の文(2026-11-30)・原仮定者の回答(2026-11-30)・統括の検証項目 R556', decl: L.DECL, cols: L.COLS, P: L.P, oneP: L.ONE, prev: L.PREV, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第365便a', target: TARGET, code: codeClosure(), inputs: [REC, ...CANON] }), {
    harnessVersion: HARNESS_VERSION, stage: 'h2rot2', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式と量子の効きの道)・1 プロセス', settleScope: '原子 1 個の形にした水素の 50 K(settleRun)・通常の水素の 50 K は 1 回だけ(尺度の走り直しなし)・零試験は 1 回(Math の関数をずらさない)', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
