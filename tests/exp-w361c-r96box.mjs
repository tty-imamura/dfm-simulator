// 第361便c(統括の検証項目 R542): **論文 5 の気体の圧力 —— 新しい主の候補(押し返し 9 乗 + 引き合い 6 乗)の箱と、熱力学の関係の確かめの記録の器**
//   探索の走行の記録 tests/data-w361c-r96boxrec.json を読み、tests/lib-w361c-r96box.mjs(探索の lib tests/lib-w358bl-box96.mjs・tests/lib-w358bm-slow.mjs の口を呼ぶ)で、
//   その場で数え直す: 古典の当て(切らない形 —— He・通常の水素)・切ることの B への効き・記録の面の点からの見込みと外れの大きさ・壁の分の式 w(u)・
//   圧縮の箱の記録(種ごとの行)からの組ごとの数と同じ種の対の差・水素の圧縮の箱と箱の粘性の記録の平均。公開の第360便b の記録(tests/data-w360b-gasboxrec.json)の、
//   これまでの主の候補の壁 0.01 の行と見込みが、この記録の数と同じことを見る。
//   **箱そのものは回さない**(1 本 240〜980 秒 —— 全部、探索の走行の記録)。**診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w361c-r96box.mjs —— 領域の宣言なし)。入力のファイルは記録 2 本。1 プロセス。
//   正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。乱数は使わない(見込みの揺らしは探索の lib の中の定めた種)。
//   門(数え直しが記録と同じか —— 判定の線 3σ は門にしない)が落ちる・正本を書けない —— どちらも終了コードを 0 以外にする。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w361c-r96box.mjs';
import * as B from './lib-w358bl-box96.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w361c-r96box-1';
export const OUT_MAIN = 'tests/out/r96box-361c.json';
export const TARGET = 'tests/lib-w361c-r96box.mjs';
export const IN_REC = 'tests/data-w361c-r96boxrec.json';
export const IN_REC360 = 'tests/data-w360b-gasboxrec.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '判定の線(3σ)は、探索の記録として書く —— この器の門にしない(門は、数え直しが記録と同じか、だけ)',
  '走行の前に固定した最初の線(壁の速さ 0.01)は外(+3.22σ)。壁の速さを 4 分の 1 にして、線を先に固定した回し直しは内(+1.75σ)—— 両方を書く(回し直しの内だけを書かない)',
  '壁の速さ 0.005 の、これまでの種 8 本の行は、後から足した列(線には使わない)',
  '壁を有限の速さで動かす分の式 w(u) は読み(壁の前の速さの分布と濃さに前提を置いた式 —— 前提は数えていない)。速さの並びは、速さに比例する分ひとつでは読み切れていない',
  '記録の数(面の点・圧縮の箱・水素の圧縮の箱・箱の粘性・2 つの粒の式)は探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない(面の点からの見込みと、種ごとの行からの組の数だけを数え直す)',
  '箱は古典の運動 —— 量子の効きを入れて当てた数の組では、箱を回していない(箱の数の組は古典の式で当てた数)',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  fit: '表 fit: 切らない形の古典の当て(He: B(293.153 K) 11.863・B(23.2 K) 0/通常の水素: B(298.15 K) 14.38・B(98.15 K) −2.98)を、探索の器と同じ式・同じ初めの値で解き直し、記録の数と相対 1e-9 で比べる。切ること(r_c 4 でずらす)の B への効き(He 4 温度・水素 2 温度)',
  zero: '零試験: z1 古典の B の数の積分と閉じた級数(1e-8)・z2 力 = −du/dr の数の微分(1e-7)・z3 壁の押しの閉じた形と熱の分布の数の積分(1e-6)と 1 次の係数(1e-6)・z4 記録の面の点から作り直した見込みが記録の数と同じ(揺らしの種を固定 —— 相対 1e-9)・z5 種ごとの行から出した「箱 − B ÷ σ」(2 桁)が探索の記録の数と同じ',
  pred: '表 pred: 記録の面の点(9 点 × 種 2)から、面の式を当て直し、見込み A・A′・A″・B・外れの大きさ Δ ÷ (nT₀)(密度 0.05・0.0707・0.1)・1 周の ∮dQ/T を数え直す。誤差は面の点を揺らして当て直す(200 回)',
  w: '表 w: 壁の分の式 w(u)(壁の速さ 0.01・0.005・0.0025 —— 押しの外れの 1 次の式の道で、1 次の δ と閉じた形の δ)を数え直して記録と比べる',
  groups: '表 groups: 圧縮の箱の記録(形 × 壁の速さ × 種の組 —— 7 組 × 8 本)から、箱の平均・箱 − B・σ・差 ÷ σ・w(u) を引いた読みを数え直す。表 pairs: 同じ種の対の差',
  rec: '表 h2・visc: 水素の圧縮の箱の T_eq の倍率(見る所)と、箱の粘性・2 つの粒の式(記録の平均 ± 種の標準偏差 ÷ √本数 —— 数え直さない)',
});

/** 記録を読む(器だけがファイルを読む) */
export function readRec() { return { rec: JSON.parse(fs.readFileSync(path.join(ROOT, IN_REC), 'utf8')), rec360: JSON.parse(fs.readFileSync(path.join(ROOT, IN_REC360), 'utf8')) }; }
/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す)。水素の向きの表は 1 回だけ作って渡す */
export function runAll(R = readRec(), tabs = B.tablesH()) { return L.tablesAll(R.rec, R.rec360, tabs); }
/** import の閉包(来歴の code の一覧) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w361c-r96box.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W361C_OUT ? (path.isAbsolute(process.env.W361C_OUT) ? process.env.W361C_OUT : path.join(ROOT, process.env.W361C_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第361便c r96box(版 ' + HARNESS_VERSION + ')');
  const R = readRec(), tabs = B.tablesH();
  let tm = null;
  const St = settleRun(() => { const J = runAll(R, tabs); if (tm === null) tm = J.timing; delete J.timing; return J; });
  L.finish(St.value, R.rec);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, recVersion: R.rec.version, rec360Version: R.rec360.version, generator: 'tests/exp-w361c-r96box.mjs', target: TARGET, input: [IN_REC, IN_REC360],
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-29)・統括の検証項目 R542', decl: L.DECL, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第361便c', target: TARGET, code: codeClosure(), inputs: [IN_REC, IN_REC360] }), {
    harnessVersion: HARNESS_VERSION, stage: 'r96box', engine: 'Node(html を読まない —— 純関数の lib の古典の当て・面の当てと断熱の積み・記録の算術)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (St.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) {
  try { await main(); } catch (e) { console.error('第361便c r96box: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; }
}
