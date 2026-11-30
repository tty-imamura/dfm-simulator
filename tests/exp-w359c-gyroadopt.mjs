// 第359便c(原仮定者の回答(2026-11-22)「Bで進める。論文3のジャイロトルクは、検証を進めて、採否を含めて判断する」(選択肢の B = 診断の式のまま本文で使い、本は診断を見せる形)・統括の検証項目 R531・構成案の V3-4):
//   **ジャイロトルクの採否の判断の表の器 —— 診断の式の列(EQ-23 を始めの姿勢に当てるだけ)と、積分に入れた場合の比べる列(反作用 (bg) 背景へ・(orb) 軌道へ)を、
//   天体 4 組(〔第350便c〕と同じ入力)× 向きの読み 4 × 行き先 2 × 反作用 2 × 刻み 2 で並べる**
//   (正本 tests/out/gyroadopt-359c.json・lib tests/lib-w359c-gyroadopt.mjs)。**診断だけ** —— エンジン・内蔵の本・受理器・前の便の lib の本文は変えない。physics の鍵を足さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w359c-gyroadopt.mjs —— 領域の宣言なし)。入力のファイルなし。1 プロセス。正本は第338便c の settleRun で書く。
//   内蔵の本の自転軸と軸引きずりの宣言の数は、この器では数えない(html を読む形にしない —— 来歴の型を変えないため)。
//
// ■ 判定の物差し(零試験 10): トルク 0 で何も動かない/直交成分 0 でジャイロの分が 0/〔第350便c〕の天体の表と同じ入力で同じ数/〔第350便c〕の步(中点・(S1)・Ω 一定)と同じ軌跡/
//   EQ-23(gyroResponse)の Ω_prec と Θ が同じ/(g3) の閉じた形と刻みの 2 次/反作用 (orb) の角運動量の帳簿(と符号の変異で落ちる)/行き先のエネルギーの帳簿(と 2 度数えの変異で落ちる)/
//   (g2−) と (g2+) の回る向きが逆/入力の拒否。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w359c-gyroadopt.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w359c-gyroadopt-1';
export const OUT_MAIN = 'tests/out/gyroadopt-359c.json';
export const TARGET = 'tests/lib-w359c-gyroadopt.mjs';
export const AMEND = Object.freeze([
  '版 1 の作りの中で: 慣性回転の増し分を ω に足して差を取ると丸めで消える(イオで 1e-17 の桁)—— 増し分の和を別に持ち、回転のエネルギーの増し分を差でなく積から数える形にした(帳簿の残りが 1e-15 の桁へ)']);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'ジャイロトルクを採る・採らない、とは決めていない(採否の判断の材料の表)', '向きの読み 4 行・行き先 2 列・反作用 2 列は候補の表(ジャイロトルクの向きや熱の出どころの答えではない)',
  '天体 4 組の Ω は第348便h の在位の形の場(主の組 K1rM)の値 —— 〔第350便c〕と同じ入力。観測の歳差は第330便a の lib の値(文献の値・未照合)の固定の比べる列(合わせない)',
  '窓は診断の歳差の周期 1 周(冥王星–カロンは 2.3e11 年の桁 —— 宇宙の年齢を越える窓でも、器の比べとして並べた)', '反作用 (orb) で Ω が軌道の面と一緒に回るのは読み(ノブ)',
  'アプリの引きずり・自転・ジャイロの步と、エンジン・内蔵の本へは入れない']);
export const PLAN = Object.freeze({ pure: '零試験 10', compare: '天体の入力 12 行(4 組 × 候補 2 × 合成〔母天体の在る 2 組は 2〕)× 向きの読み 4 × 行き先 2 × 反作用 2 × 刻み 2(N 2000・4000)',
  window: '診断の歳差の周期 2π ÷ abs(Ω) の 1 倍' });

/* ───────── 差の葉を 1e-9 の絶対の桁で持つ(第355便の教訓) ───────── */
const r9 = (x) => (typeof x === 'number' && Number.isFinite(x) ? Number(x.toFixed(9)) : x);
function roundRow(r) {
  const o = JSON.parse(JSON.stringify(r));
  o.diag.dThDeg = r9(o.diag.dThDeg); o.diag.eq23 = r9(o.diag.eq23);
  for (const k of ['dThDeg', 'eResidRel', 'lResidRel', 'dLsRel', 'nMovedDeg', 'omMovedDeg', 'dLoRel']) o.integ[k] = r9(o.integ[k]);
  for (const k of ['prec', 'dTh', 'Q', 'dW']) o.step[k] = r9(o.step[k]);
  o.step.eResid = o.step.eResid.map(r9); if (o.step.lResid) o.step.lResid = o.step.lResid.map(r9);
  return o;
}

/* ───────── 要約(同じ数になる所・違う所)───────── */
export function summarize(rows) {
  const out = [];
  for (const rd of L.DECL.reads) for (const react of L.DECL.reacts) {
    const R = rows.filter((r) => r.read === rd.id && r.react === react), dev = (f) => { const v = R.map(f).filter((x) => x !== null && Number.isFinite(x)); return v.length ? [Math.min(...v), Math.max(...v)] : null; };
    out.push({ read: rd.id, react, n: R.length,
      precRatio: dev((r) => r.ratio.prec), qRatio: dev((r) => (r.dest === 'heat' ? r.ratio.Q : null)), dWRatio: dev((r) => (r.dest === 'inertial' ? r.ratio.dW : null)),
      dThRatio: rd.kd > 0 ? dev((r) => r.ratio.dTh) : null, nMovedDegMax: Math.max(...R.map((r) => r.integ.nMovedDeg || 0)) });
  }
  return out;
}

export function gatesOf(J) {
  const D = L.DECL, nIn = 12;
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === 10,
    rows: J.compare.length === nIn * D.reads.length * D.dests.length * D.reacts.length,
    finite: J.compare.every((r) => Number.isFinite(r.diag.precAsYr) && Number.isFinite(r.integ.precAsYr) && Number.isFinite(r.integ.supply)),
    energy: J.compare.every((r) => Math.abs(r.integ.eResidRel) < 1e-9),
    momentumOrb: J.compare.filter((r) => r.react === 'orb').every((r) => r.integ.lResidRel < 1e-5),
    stepG2: J.compare.filter((r) => r.read === 'g2m' || r.read === 'g2p').every((r) => Math.abs(r.step.prec) < 1e-5 && Math.abs(r.step.Q) < 1e-5),
    g2bgSame: J.compare.filter((r) => (r.read === 'g2m' || r.read === 'g2p') && r.react === 'bg').every((r) => Math.abs(r.ratio.prec - 1) < 1e-5 && (r.dest !== 'heat' || Math.abs(r.ratio.Q - 1) < 1e-5)),
  };
}
export function runAll() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const PS = L.pureScenes(), pure = { scenes: PS, gates: L.pureGates(PS) }; mark('pure');
  const raw = L.compareRows(); mark('compare');
  const summary = summarize(raw), compare = raw.map(roundRow);
  const J = { pure, compare, summary, timing: tm };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る。静的な import と、口の中の動的な import の両方) */
export function codeClosure(start = 'tests/exp-w359c-gyroadopt.mjs') {
  const seen = new Set(), stack = [start];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W359C_OUT ? (path.isAbsolute(process.env.W359C_OUT) ? process.env.W359C_OUT : path.join(ROOT, process.env.W359C_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第359便c gyroadopt(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const S = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w359c-gyroadopt.mjs', target: TARGET,
    ruling: '原仮定者の回答(2026-11-22)・統括の検証項目 R531・構成案の V3-4',
    decl: L.DECL, lit: { note: '与えられた値(文献の値・未照合)—— 〔第350便c〕の LIT_PREC と同じ', precArcsecPerYr: { earth: 50.28792, venus: 44.58 } }, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...S.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第359便c', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'gyroadopt', engine: 'Node(html を読まない —— 純関数の lib・第350便c・第348便h・第348便c・第347便e・第341便f・第330便b の lib を呼ぶ)・1 プロセス', notClaim: NOT_CLAIM, recheck: S.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + S.meta.zeroed + '・不安定 ' + S.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (S.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) await main();
