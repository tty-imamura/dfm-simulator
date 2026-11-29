// 第359便e(原仮定者の回答(2026-11-26)「反発するので斥力に見えたが、斥力では合わなかった。回転の並進引きずりがフィットした」・同じ日の回答「推奨」・統括の検証項目 R533):
//   **論文 5 の引きずりの数え直しの器**。探索の lib `tests/lib-w358x-pcols.mjs` の口を、この便の lib `tests/lib-w359e-pcols.mjs` から呼んで、宣言した小さい表をその場で数え直す。
//   1 回の走行で 4 つの段を 1 本の正本に書く: lat(並べ方を直した対照 —— 三次元の粒 64・216・二次元の粒 64 × 直した/直さない × 種 3 本・零試験 8)/
//   wall64・wall216(壁の箱と壁を源にする箱 —— (T) との比・壁に入る率・1 回あたりの力積・近くの層・3 つの冪)/pow3(3 つの列 × 3 つの冪 —— 三次元と二次元の粒 64)。
//   正本 tests/out/pcols-359e.json(段 pcols-359e)。粒 512・1000 の壁の箱・二次元の粒 225・529・三次元の粒 512 の並べ方の対照・三次元の粒 216 の 3 つの列・回転だけの箱の種 8 本・ノブの表は、
//   この器に入れない(探索の走行の記録 tests/data-w359e-pcolsrec.json —— lib の口と引数は記録に在る)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。physics の鍵を足さない。列を選ばない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w359e-pcols.mjs —— 領域の宣言なし)。入力のファイルは〔第356便i〕の正本 1 つ(壁を源にする箱の粒 64 の照合)。
//   1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。
// ■ 言わないこと: どの列・どの箱の数え方を「圧力」と呼ぶかは選ばない。壁の箱で比が 1 を下回る仕組みは読みの候補(確定ではない)。アナロジーとしての玩具の量。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w359e-pcols.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w359e-pcols-1';
export const OUT_MAIN = 'tests/out/pcols-359e.json';
export const TARGET = 'tests/lib-w359e-pcols.mjs';
export const CANON_356I = 'tests/out/dragbox-356i.json';
export const INPUTS = Object.freeze([CANON_356I]);
export const STAGES = Object.freeze(['lat', 'wall64', 'wall216', 'pow3']);
export const RECORD = 'tests/data-w359e-pcolsrec.json';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'アナロジーとしての玩具の量 —— 現実の熱力学の記述ではない。現実の宇宙の主張はしない',
  '3 つの列((ア)・(ア′)・(ア″))と壁に渡る力積のどれを「圧力」と呼ぶかを選ばない —— 並べるだけ。冪は「窓の内/外」と書く',
  '壁に入る率と 1 回あたりの力積に分ける数え口は、壁の箱で比が 1 を下回る仕組みの読みの候補を数で見るためのもの —— 仕組みの確定ではない',
  '粒 512・1000 の壁の箱・二次元の粒 225・529・三次元の粒 512 の並べ方の対照・三次元の粒 216 の 3 つの列・回転だけの箱の種 8 本は探索の走行の記録(作り直しの段を持たない)',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  lat: '零試験 8(尺度の走り直しの外)/並べ方を直した(格子の間隔 L ÷ side)と直さない(L ÷ (side − 1))× 三次元の粒 64・216・二次元の粒 64 × (T)・(T+S1) × 種 3 本 × 3 つの列/粒 64 の直した並べ方の刻み h/2(種 0)',
  wall64: '壁の箱(M_w 0)と壁を源にする箱(M_w 10)× (T)・(T+S1) × 種 3 本/3 つの冪(種 3 本と (T) の種 0)/刻み h/2(種 0)',
  wall216: '同じ 2 つの箱の粒 216 × 種 3 本/3 つの冪((T+S1)・(T) の種 0 —— 粒の数を振る点 125・343)',
  pow3: '3 つの列 × 3 つの冪(箱・粒の数・温度)× 三次元と二次元の粒 64 × (T+S1) の種 3 本・(T) の種 0・(T+S1) の種 0 の h/2(並べ方は直さない —— 〔第356便i〕と同じ作り)',
});
export const canon356i = () => JSON.parse(fs.readFileSync(path.join(ROOT, CANON_356I), 'utf8'));

/** 段ごとの中身(生の値 —— settleRun が尺度のため走り直す) */
export function stageOf(stage) {
  if (stage === 'lat') return { pts: L.runLat() };
  if (stage === 'wall64') return L.runWall(64);
  if (stage === 'wall216') return L.runWall(216);
  if (stage === 'pow3') return { pow: L.runPow3() };
  throw new RangeError('段は ' + STAGES.join('・'));
}
export function runAll() {
  const t0 = Date.now(), tm = {}, J = {};
  for (const st of STAGES) { J[st] = stageOf(st); tm[st] = { wallSec: (Date.now() - t0) / 1000 }; }
  J.timing = tm;
  return J;
}
/** まとめと門(settle の後の値から —— 純関数のまとめを呼ぶ) */
export function finish(J, canon) {
  const S = {};
  S.lat = L.latRows(J.lat.pts);
  S.wall = { 64: L.wallSum(J.wall64, 64), 216: L.wallSum(J.wall216, 216) };
  S.pow3 = L.pow3Rows(J.pow3.pow);
  const gate = L.heatGate({ lat: J.lat.pts, wall64: Object.assign({}, J.wall64.pts, J.wall64.pow), wall216: Object.assign({}, J.wall216.pts, J.wall216.pow), pow3: J.pow3.pow });
  // 照合: 壁の箱の粒 64 の種 0 の比は〔第356便d〕の正本の数(6 桁)・壁を源にする箱の粒 64 の比(種 3 本の平均)は〔第356便i〕の正本と相対 1e-9
  const w64 = S.wall[64].boxes, iw = canon.sum.wallsrc.find((q) => q.id === 'TS-S1'), ip = canon.sum.pbc.find((q) => q.id === 'TS-S1');
  S.canon = { wallK0: w64.wall.perSeed[0], wallK0Canon: L.DECL.wallK0Canon, wallsrcCanon: iw.pRatioT.mean, wallsrcMine: w64.wallsrc.ratio.mean,
    pbcOld3D64Canon: ip.pRatioT.mean, pbcOld3D64Mine: S.lat[0].old.A.mean };
  S.canon.wallK0Same = Math.abs(S.canon.wallK0 - L.DECL.wallK0Canon) <= 5e-7;
  S.canon.wallsrcSame = L.relD(iw.pRatioT.mean, w64.wallsrc.ratio.mean) <= 1e-9;
  S.canon.pbcOldSame = L.relD(ip.pRatioT.mean, S.lat[0].old.A.mean) <= 1e-6;
  const pg = J.pure.gates;
  J.sum = S; J.gateSum = gate;
  J.gates = { pure: Object.keys(pg).length === 8 && Object.values(pg).every(Boolean), noHeat: gate.noHeat, wallK0Same: S.canon.wallK0Same, wallsrcSame: S.canon.wallsrcSame, pbcOldSame: S.canon.pbcOldSame };
  J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る。静的な import と、口の中の動的な import の両方) */
export function codeClosure(start = 'tests/exp-w359e-pcols.mjs') {
  const seen = new Set(), stack = [start];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W359E_OUT ? (path.isAbsolute(process.env.W359E_OUT) ? process.env.W359E_OUT : path.join(ROOT, process.env.W359E_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第359便e pcols(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const Z = L.pureScenes();
  St.value.pure = { scenes: Z, gates: L.pureGates(Z) };   // 零試験は尺度の走り直しの外(bit の等号の門 —— 尺度の走りでは等号の形が変わる)
  finish(St.value, canon356i());
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w359e-pcols.mjs', target: TARGET,
    ruling: '原仮定者の回答(2026-11-26)・統括の検証項目 R533', decl: L.DECL, stages: STAGES, record: RECORD, plan: PLAN, notClaim: NOT_CLAIM,
    sum: St.value.sum, gates: St.value.gates, gateSum: St.value.gateSum, ok: St.value.ok, pure: St.value.pure,
    lat: { pts: St.value.lat.pts }, wall64: St.value.wall64, wall216: St.value.wall216, pow3: St.value.pow3, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第359便e', target: TARGET, code: codeClosure(), inputs: [...INPUTS] }), {
    harnessVersion: HARNESS_VERSION, stage: 'pcols-359e', engine: 'Node(html を読まない —— 純関数の lib・探索の lib tests/lib-w358x-pcols.mjs の口を呼ぶ)・1 プロセス', node: process.version, notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), JSON.stringify(out.gateSum), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (St.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
  console.log(JSON.stringify(tm));
}
if (IS_MAIN) await main();
