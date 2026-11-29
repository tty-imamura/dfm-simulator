// 第359便d(原仮定者の回答(2026-11-26)「多粒子のスピンの近似の候補。銀河の円盤にも通じる」・原仮定者の指示(2026-11-26)の論文 4 の流れ・統括の検証項目 R532):
//   **銀河の円盤の器(第355便f の列・第356便h の量の候補 4 つ)に、和の形の引きずりの列(S-a 平均の形・S-b 和の形 × 距離の 2 乗・S-c 和の形 × 距離に反比例 —— 源の置き方 v・Ω)を足して数える器**。
//   1 回の走行で 3 つの段を 1 本の正本に書く: formula(式の 1 枚・時刻 0 の課される回転の帯の傾き・合わせた係数・零試験)/grid(粒 96・192 —— 対照と既存の列は第356便h の正本を読む)/
//   dt(刻みの比べ —— 粒 192・種 1・γ 0.3・h と h/2)。正本 tests/out/disksum-359d.json(段 disksum-359d・lib tests/lib-w359d-disksum.mjs)。
//   粒 384・768 の走り(1 本 8 分ほど)は、この器に入れない(探索の走行の記録 tests/data-w359d-disksumrec.json —— lib の口と引数は記録に在る)。
//   **診断だけ** —— エンジン・内蔵の本・受理器・既存の lib と正本は変えない。列を選ばない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w359d-disksum.mjs —— 領域の宣言なし)。入力のファイルは第356便h の正本 1 つ。
//   1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。
// ■ 言わないこと: 候補の列の表(採る形ではない)。この器・この粒の数の数(現実の銀河・回転曲線の当否ではない)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w359d-disksum.mjs';
import * as H from './lib-w356h-corot.mjs';
import * as G from './lib-w355f-g4cols.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w359d-disksum-1';
export const OUT_MAIN = 'tests/out/disksum-359d.json';
export const TARGET = 'tests/lib-w359d-disksum.mjs';
export const CANON_356H = 'tests/out/corot-356h.json';
export const INPUTS = Object.freeze([CANON_356H]);
export const STAGES = Object.freeze(['formula', 'grid', 'dt']);
export const RECORD = 'tests/data-w359d-disksumrec.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '候補の列の表 —— 和の形・距離に反比例は「多粒子のスピンの近似の候補」として並べた列で、採る形ではない(いまの定義が主の列・アプリの式は変えない)',
  'この器・この粒の数の数 —— 現実の銀河・回転曲線の当否を主張しない',
  '源の置き方(要素の速さ・公転の角速度)は宣言 —— どちらを主にするかは選ばない',
  '粒 384・768 の数は探索の走行の記録(作り直しの段を持たない)—— この正本は粒 96・192 と刻みの比べと式の 1 枚']);
export const PLAN = Object.freeze({
  formula: '零試験 8(γ 0 で対照と同じ・row と同じ・dyn で symFull と同じ・運動量・剛体の P-Ω で 0・中心の点の傾き・第356便h の正本と同じ・拒否)/式の 1 枚(中心の点・一様・指数の面密度 × 形 3 × 源 4)/時刻 0 の課される回転の 4 帯の傾き(粒 192・種 3)',
  grid: '新しい列 6 × (γ 0.1・0.3 + S-b・S-c の合わせた係数 γ*)× 模型 2 × 粒 96・192 × 種 3 —— 対照と既存の列は第356便h の正本の走りを読む/効果と幅(粒 96→192)',
  dt: '刻みの比べ: 模型 2 × 新しい列 6 × γ 0.3 × 刻み h と h/2(同じ T)・粒 192・種 1',
});
const OLD = Object.freeze(['A1', 'A2', 'B1', 'B2', 'C1']);

/** 1 つの (模型, 粒, 種) の新しい列の走り(γ 0.1・0.3 と、S-b・S-c の合わせた係数) */
function newRuns(model, N, seed, gm) {
  const out = [];
  for (const col of L.NEWCOLS) {
    const gs = L.DECL.gammas.map((g) => ['g' + g, g]); if (!col.startsWith('Sa')) gs.push(['match', gm[col].gamma]);
    for (const [gk, g] of gs) { const r = L.runOne2(model, N, seed, col, g); out.push({ model, N, seed, col, gk, gamma: g, q0: r.q0, q: r.q, wref: r.wref, diag: r.diag }); }
  }
  return out;
}
/** 効果と幅: 粒の組 (lo, hi) ごと・列 × gk ごと(対照は同じ (N, seed) の G0) */
export function effOf(runs, model, lo, hi) {
  const keys = [...new Set(runs.filter((r) => r.model === model && r.col !== 'G0').map((r) => r.col + '|' + r.gk))], eff = [];
  for (const key of keys) { const [col, gk] = key.split('|');
    const effs = runs.filter((r) => r.model === model && r.col === col && r.gk === gk && (r.N === lo || r.N === hi)).map((r) => {
      const c = runs.find((q) => q.model === model && q.col === 'G0' && q.N === r.N && q.seed === r.seed); return { N: r.N, seed: r.seed, eff: H.effectOf(r.q, c.q) }; });
    if (!effs.some((e) => e.N === lo) || !effs.some((e) => e.N === hi)) continue;
    const g = runs.find((r) => r.model === model && r.col === col && r.gk === gk).gamma;
    const nCol = runs.filter((r) => r.model === model && r.col === col && r.gk === gk && (r.N === lo || r.N === hi) && r.diag && r.diag.collapsed).length;
    eff.push({ model, col, gk, gamma: g, lo, hi, w: H.widthRound(H.widthOf(effs)), nCollapsed: nCol });
  }
  return eff;
}
export const canon356 = () => JSON.parse(fs.readFileSync(path.join(ROOT, CANON_356H), 'utf8'));
const tag = (r) => ({ ...r, gk: r.col === 'G0' ? 'ctrl' : 'g' + r.gamma });

/** 段ごとの中身(探索の器の段 formula・grid・dt と同じ作り —— 同じ順・同じ引数) */
export function stageOf(stage, canon, gm) {
  const D = L.DECL, J = {};
  if (stage === 'formula') {
    const Z = L.pureScenes(canon);
    J.pure = { scenes: Z, gates: L.pureGates(Z) };
    J.sheet = L.formulaSheet();
    J.imposed = [];
    for (const model of D.models) for (const seed of D.seeds) { const S0 = G.modelOf(model, 192, seed), ctx = L.contextOf(S0);
      for (const col of L.NEWCOLS) { const a = L.imposedBands(S0, col, ctx), row = { model, N: 192, seed, col, actual: a.slope4, actualBands: a.bands };
        if (col.endsWith('om')) { const u = L.imposedBands(S0, col, ctx, new Float64Array(S0.N).fill(1)); row.uniform = u.slope4; row.uniformBands = u.bands; }
        J.imposed.push(row); } }
    J.ok = Object.values(J.pure.gates).every(Boolean);
  } else if (stage === 'grid') {
    const runs = canon.runs.map(tag);
    for (const model of D.models) for (const N of D.Ns) for (const seed of D.seeds) runs.push(...newRuns(model, N, seed, gm));
    J.runs = runs.filter((r) => L.NEWCOLS.includes(r.col));
    J.eff = D.models.flatMap((m) => effOf(runs, m, D.Ns[0], D.Ns[1]));
    J.ok = J.runs.length === D.models.length * D.Ns.length * D.seeds.length * 16 && J.runs.every((r) => Number.isFinite(r.q.outer) && Number.isFinite(r.q.dirDev));
  } else if (stage === 'dt') {
    J.runs = [];
    for (const model of D.models) for (const col of L.NEWCOLS) for (const [hk, h, steps] of [['h', G.DECL.h, G.DECL.steps], ['h/2', G.DECL.h / 2, 2 * G.DECL.steps]]) {
      const r = L.runOne2(model, 192, 1, col, 0.3, { h, steps }); J.runs.push({ model, col, hk, q: r.q, diag: r.diag, wref: r.wref }); }
    J.ok = J.runs.length === D.models.length * L.NEWCOLS.length * 2;
  } else throw new RangeError('段は ' + STAGES.join('・'));
  return J;
}
export function gatesOf(J) {
  return {
    pure: J.formula.ok && Object.keys(J.formula.pure.gates).length === 8,
    grid: J.grid.ok && J.grid.eff.length === L.DECL.models.length * (OLD.length * L.DECL.gammas.length + 16),
    dt: J.dt.ok,
    gammaMatch: Object.keys(J.gammaMatch).length === L.NEWCOLS.length && Object.values(J.gammaMatch).every((g) => Number.isFinite(g.gamma) && g.gamma > 0),
  };
}
export function runAll() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const canon = canon356(), gm = L.gammaMatch(); mark('gammaMatch');
  const J = { gammaMatch: gm };
  for (const st of STAGES) { J[st] = stageOf(st, canon, gm); mark(st); }
  J.timing = tm;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る。静的な import と、口の中の動的な import の両方) */
export function codeClosure(start = 'tests/exp-w359d-disksum.mjs') {
  const seen = new Set(), stack = [start];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W359D_OUT ? (path.isAbsolute(process.env.W359D_OUT) ? process.env.W359D_OUT : path.join(ROOT, process.env.W359D_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第359便d disksum(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const S = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w359d-disksum.mjs', target: TARGET,
    ruling: '原仮定者の回答(2026-11-26)・原仮定者の指示(2026-11-26)・統括の検証項目 R532', decl: L.DECL, newCols: L.NEWCOLS, stages: STAGES, record: RECORD,
    plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...S.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第359便d', target: TARGET, code: codeClosure(), inputs: [...INPUTS] }), {
    harnessVersion: HARNESS_VERSION, stage: 'disksum', engine: 'Node(html を読まない —— 純関数の lib・第355便f・第356便h・第337便e・第335便f の lib を呼ぶ)・1 プロセス', notClaim: NOT_CLAIM, recheck: S.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + S.meta.zeroed + '・不安定 ' + S.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (S.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) await main();
