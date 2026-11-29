// 第361便g(統括の検証項目 R546): **論文 5 の気体の圧力 —— パラ水素の押しの外れ(50・80・100 K): 2 通りの読みのうち採る数と、パラ–パラの組だけで数えた数との差の器**
//   与えられた値(文献の値・未照合)のパラ水素の 2 通りの読みのうち、原仮定者の回答(2026-11-29)で採る数(−33.39・−9.88・−2.52)と、
//   回転の準位を持つ道の「パラ–パラの組」だけの押しの外れ(新しい主の候補・これまでの主の候補を同じ道で当てた数 —— 当ての数は tests/lib-w361b-r96h2.mjs のまま。当て直さない)との差を、その場で数える
//   (探索の lib tests/lib-w358bk-rotlevel.mjs の口を、tests/lib-w361g-parah2.mjs から呼ぶ —— 探索の lib は 1 字も変えない)。
//   表 pp(形 2 つ × 3 温度)/表 table(採る数との差)/表 side(採らない読み・並べる読みとの差 —— 並べるだけ)/記録との照らし合わせ/零試験 3・門
//   (段 parah2-361g —— 正本 tests/out/parah2-361g.json・lib tests/lib-w361g-parah2.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。箱(粒を動かす走行)は回さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w361g-parah2.mjs —— 領域の宣言なし)。入力のファイルは、通常の水素の表の探索の走行の記録 tests/data-w361b-r96h2rec.json(門の照らし合わせだけ)。1 プロセス。
//   正本は第338便c の settleRun で書く。乱数を使わない。
//   **線は引かない**(見る所 —— 当てに使っていない・幅が与えられていない)。表の差は見る所で、門にしない。
//   門: 50 K と 100 K の数が、記録の B-pp の行と同じ(相対 1e-9)・当ての数が記録の FIT の行と同じ・零試験 3。
//   **門が落ちたら(尺度の走り直しで構造が変わる葉が在るときも)・正本を書けなかったら、終了コードを 0 以外にする**。
//
// ■ 言わないこと: どの形が良いかは書かない。パラ–パラの組は、通常の水素の当て(298.15 K と 98.15 K の 2 点)から出た数で、パラ水素には当てていない。差は差の数だけを書く。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w361g-parah2.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w361g-parah2-1';
export const OUT_MAIN = 'tests/out/parah2-361g.json';
export const TARGET = 'tests/lib-w361g-parah2.mjs';
export const IN_REC = 'tests/data-w361b-r96h2rec.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'パラ–パラの組の数は、通常の水素の当て(298.15 K と 98.15 K の 2 点)から出た数 —— パラ水素には当てていない。この器は当て直さない',
  '線は引かない(見る所 —— 当てに使っていない・与えられた値の行ごとの幅は、与えられていない)。差は差の数だけ —— どの形が良いかは書かない',
  '採る数は、原仮定者の回答(2026-11-29)で 2 通りの読みのうち採った数。採らない読み・並べる読みとの差は、並べるだけ。与えられた値は文献の値・未照合',
  '通常の水素の同じ温度の数(1/16・6/16・9/16 で足した数)とは、別の列(混ぜない)',
  '落としている効き(曲線どうしの混ざり・離れた準位を経る 2 次の効き・同じ粒の入れ替え・j 2 の分子)は、ここでも落としている',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 3(回転の定数と準位の重み・パラ–パラの組は曲線 1 本で重み 1/16・パラ–パラの曲線 = 向きで均した形)',
  pp: '表 pp: 回転の準位を持つ道のパラ–パラの組だけの押しの外れ(形 2 つ × 50・80・100 K)',
  table: '表 table: 採る数(−33.39・−9.88・−2.52)との差 = 数えた数 − 採る数(見る所 —— 門にしない・線は引かない)',
  side: '表 side: 採らない読み(−33.85・−10.42)・並べる読み(−33.49・−9.96)との差(並べるだけ)',
  rec: '記録との照らし合わせ: 50 K と 100 K は記録の B-pp の行と同じ(門 —— 相対 1e-9)。80 K は新しく数えた数(記録の同じ行も並べる —— 門にしない)',
});

export function readRec() { return JSON.parse(fs.readFileSync(path.join(ROOT, IN_REC), 'utf8')); }
/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す) */
export function runAll() { return L.tables(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w361g-parah2.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W361G_OUT ? (path.isAbsolute(process.env.W361G_OUT) ? process.env.W361G_OUT : path.join(ROOT, process.env.W361G_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第361便g parah2(版 ' + HARNESS_VERSION + ')');
  const REC = readRec();
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  L.finish(St.value, REC.rows, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w361g-parah2.mjs', target: TARGET,
    ruling: '原仮定者の回答(2026-11-29)・統括の検証項目 R546', decl: L.DECL, forms: L.FORMS, para: L.PARA, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, recVersion: REC.version, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第361便g', target: TARGET, code: codeClosure(), inputs: [IN_REC] }), {
    harnessVersion: HARNESS_VERSION, stage: 'parah2', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式と回転の準位を持つ道)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
