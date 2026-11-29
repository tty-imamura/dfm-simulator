// 第361便e(統括の検証項目 R544): **論文 5 の気体の圧力 —— 圧縮の箱で、動く壁が受ける力を直に数える列の器(記録 —— 判定に使わない)**
//   探索の走行の記録 tests/data-w361e-wallforcerec.json を読み、tests/lib-w361e-wallforce.mjs(探索の lib tests/lib-w358bn-wallforce.mjs の口を呼ぶ)で、
//   その場で数え直す: 種ごとの ρ = J_mov ÷ J_stat − 1・薄い極限の式 δ_fm(閉じた形と 1 次)・ω = W ÷ W_B − 1・ω_fm・λ ÷ X・組ごとの平均 ± 標本の誤差と z_ア・z_イ・
//   零試験 z2(段ごとの力積の和)・z4(壁の押しの閉じた形と数の積分)・z6(運動量の帳簿)。公開の〔第361便c〕の記録 tests/data-w361c-r96boxrec.json の同じ種の行と、T の倍率が bit で同じことを見る。
//   **箱そのものは回さない**(1 本 140〜450 秒 —— 全部、探索の走行の記録)。**診断だけ** —— 線は引かない・判定に使わない。アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w361e-wallforce.mjs —— 領域の宣言なし)。入力のファイルは記録 2 本。1 プロセス。
//   正本は第338便c の settleRun で書く。乱数は使わない。
//   門(数え直しが記録と同じ・零試験)が落ちる・尺度の走り直しで構造が変わる葉が在る・正本を書けない —— どれも終了コードを 0 以外にする。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w361e-wallforce.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w361e-wallforce-1';
export const OUT_MAIN = 'tests/out/wallforce-361e.json';
export const TARGET = 'tests/lib-w361e-wallforce.mjs';
export const IN_REC = 'tests/data-w361e-wallforcerec.json';
export const IN_REC361C = 'tests/data-w361c-r96boxrec.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '線は引かない —— ρ・ω と 2 つの極限の数は記録(判定に使わない)。門は、数え直しが記録と同じか・零試験だけ',
  '壁の分の式の前提を確かめた、とも、式が正しい・誤り、とも書かない —— 書くのは ρ・ω・2 つの極限の数と、標本の誤差の何倍離れているか、だけ',
  '箱の数(力積・当たりの数・仕事・帳簿・運動量)は探索の走行の記録(作り直しの段を持たない)—— この器が数え直すのは、記録の行からの ρ・δ_fm・ω・λ ÷ X と組の数だけ',
  '箱は古典の運動・粒 216・密度 0.05 → 0.1 の置き方だけ',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  rows: '種ごとの行: ρ = J_mov ÷ J_stat − 1・δ_fm(始めと終わりの温度での閉じた形の真ん中と 1 次の式)・ω = W ÷ W_B − 1・ω_fm・λ ÷ X を数え直して、記録の数と相対 1e-9 で比べる',
  groups: '組ごと: ρ の平均 ± 標本の誤差(種の標準偏差 ÷ √本数)・z_ア = (ρ − δ_fm) ÷ 標本の誤差・z_イ = ρ ÷ 標本の誤差・ω の平均・止まった窓 W0・W1 の比・当たりの数・λ ÷ X',
  zero: '零試験: z2 段ごとの力積の和 = 壁の力積の総和(1e-9)・z4 壁の押しの閉じた形と熱の分布の数の積分(1e-6)・z6 圧縮の段の J_stat − J_mov = 気体の運動量の変わり(1e-9)/z1・z5 は記録(箱を回す試験)',
  cross: '公開の〔第361便c〕の記録の同じ種の行と、T の倍率が bit で同じ(組 W1〜W3・W5 —— 記録に在る組だけ)',
});

export function readRec() { return { rec: JSON.parse(fs.readFileSync(path.join(ROOT, IN_REC), 'utf8')), rec361c: JSON.parse(fs.readFileSync(path.join(ROOT, IN_REC361C), 'utf8')) }; }
export function runAll(R = readRec()) { return L.tablesAll(R.rec, R.rec361c); }
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w361e-wallforce.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

export async function main() {
  const OUT = process.env.W361E_OUT ? (path.isAbsolute(process.env.W361E_OUT) ? process.env.W361E_OUT : path.join(ROOT, process.env.W361E_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第361便e wallforce(版 ' + HARNESS_VERSION + ')');
  const R = readRec();
  const St = settleRun(() => runAll(R));
  L.finish(St.value, R.rec);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, recVersion: R.rec.version, rec361cVersion: R.rec361c.version, generator: 'tests/exp-w361e-wallforce.mjs', target: TARGET, input: [IN_REC, IN_REC361C],
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-29)・統括の検証項目 R544', decl: L.DECL, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第361便e', target: TARGET, code: codeClosure(), inputs: [IN_REC, IN_REC361C] }), {
    harnessVersion: HARNESS_VERSION, stage: 'wallforce', engine: 'Node(html を読まない —— 純関数の lib の記録の算術と壁の押しの式)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第361便e wallforce: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
