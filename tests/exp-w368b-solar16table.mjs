// 第368便b(原仮定者の文(2026-12-06)「太陽系の天体の、公転、自転、内部熱などを扱う」・統括の検証項目 R567): **太陽系 16 体の照合の表の器**(tests だけ —— アプリは変えない)
//   (段 solar16table-368b —— 正本 tests/out/solar16table-w368b.json)。
// ■ 何をするか: 🗺️ solarSystem16Inertial3d(在位の本 —— 宣言は変えない)の t = 0 と短い弧(1440 步 = 1 イオ公転)の後の状態から、母天体に対する接触要素
//   (長半径・離心率・傾き —— tests/lib-w318c-solar16.mjs の elementsOf)と、ケプラーの周期 2π √(a³/μ)(μ = G(m_母 + m))の列を作る。自転の向き(順/逆 —— 自転の符号と
//   自転軸の傾き)と、観測の公転の周期(文献の値・未照合 —— tests/lib-w299c-planets3d.mjs の PLANETS の period —— 惑星 7 つだけ)を並べる。〈合う〉の列を作らない。
// ■ 門: 入力の 16 体が揃う・周期の列が有限・NaN 0。比は並べるだけ(門にしない)。
// Node だけ(loadHtmlHeadless で html を vm に読み、validatePreset・coord3d.makeSim・build・step)。入力は html と tests/data-w318c-solar16-input.json(16 体の数の照らし)。1 プロセス。
// ■ 言わないこと: 暦表への一致・観測の周期に合ったとは書かない(接触要素の周期は、その時刻の状態から出した数)。
// 標準の形(一行の型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を第338便c の settleRun で包む(包む関数の中で html を毎回 新しく loadHtmlHeadless で読む —— 前の走りの状態を持ち越さない)。
//   正本に書く値は St.value・門はその値から作る。門が落ちたら、または尺度の走り直しで構造が変わる葉が在れば、終了コード 1。
//   走り直しで Math をずらすのは、器と lib の側の式だけ(html の步は vm の中の Math で走る —— 走り直しでは同じ値)。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import { elementsOf, INPUT_FILE } from './lib-w318c-solar16.mjs';
import { PLANETS } from './lib-w299c-planets3d.mjs';
import { BODY16, unitsOf } from './lib-w319a-axisheat.mjs';
// 第281便a の領域 hash の宣言(器と lib から deriveScope で引いた下限)
const REGEN_SCOPE = {"presets":["earthMoonSunInertial3d","jupiterGalilean","jupiterSunInertial3d","marsMoonsReal","marsSunInertial3d","mercury","mercuryReal","mercurySunInertial3d","neptuneReal","neptuneSunInertial3d","saturn","saturnRingReal","saturnSunInertial3d","solarSystem16Inertial3d","uranusReal","uranusSunInertial3d","venusReal","venusSunInertial3d"],"roots":["HP.allPresets","HP.coord3d","HP.dfmMeshVelocityFieldAt","HP.inertialDragIsqState","HP.sim","HP.validatePreset","T","ctx","cw","pnSource"],"complete":true};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w368b-solar16table-2';
export const OUT_MAIN = 'tests/out/solar16table-w368b.json';
export const BOOK_ID = 'solarSystem16Inertial3d';
export const ARC_STEPS = 1440;
/** 母天体(0=太陽 3=地球 6=木星 11=土星 14=海王星) */
export const PARENT = Object.freeze([null, 0, 0, 0, 3, 0, 0, 6, 6, 6, 6, 0, 11, 0, 0, 14]);
/** 観測の周期の行(惑星 —— PLANETS の key) */
export const OBS_KEY = Object.freeze({ 1: 'mercury', 2: 'venus', 5: 'mars', 6: 'jupiter', 11: 'saturn', 13: 'uranus', 14: 'neptune' });
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const clone = (x) => JSON.parse(JSON.stringify(x));
export const NOT_CLAIM = Object.freeze(['暦表への一致・観測の周期に合ったとは書かない', '接触要素の周期はその時刻の状態から出した数(平均の要素ではない)', '観測の周期は文献の値・未照合']);

function elementsAt(S, G, U) {
  const rows = [];
  for (let i = 1; i < S.n; i++) {
    const p = PARENT[i], r = [S.x[i] - S.x[p], S.y[i] - S.y[p], S.z[i] - S.z[p]], v = [S.vx[i] - S.vx[p], S.vy[i] - S.vy[p], S.vz[i] - S.vz[p]], mu = G * (S.m[p] + S.m[i]);
    const e = elementsOf(r, v, mu), P = 2 * Math.PI * Math.sqrt(e.a ** 3 / mu);
    rows.push({ i, a: e.a, e: e.e, iDeg: e.iDeg, Pday: P * U.time / 86400 });
  }
  return rows;
}
export function runAll(HP) {
  const t0 = Date.now();
  const p = clone(HP.allPresets().find((q) => q.id === BOOK_ID));
  const inp = JSON.parse(fs.readFileSync(path.join(ROOT, INPUT_FILE), 'utf8'));
  const v = HP.validatePreset(clone(p)); if (!v.ok) throw new Error('受理されない');
  const S = HP.coord3d.makeSim(); S.build(clone(v.preset));
  const U = unitsOf(v.preset.scaleExp), G = v.preset.physics.G, h = v.preset.physics.stepDt;
  const e0 = elementsAt(S, G, U);
  for (let k = 0; k < ARC_STEPS; k++) S.step(h);
  const e1 = elementsAt(S, G, U);
  const rows = e0.map((r, k) => {
    const b = p.bodies[r.i], ax = b.spinAxis || {}, tilt = ax.tiltDeg || 0, pr = PLANETS.find((q) => q.key === OBS_KEY[r.i]);
    const dir = b.spin * Math.cos(tilt * Math.PI / 180) < 0 ? '逆' : '順';
    const obsDay = pr ? pr.period.s / 86400 : null;
    return { i: r.i, name: BODY16[r.i], parent: BODY16[PARENT[r.i]], a0: r.a, e0: r.e, iDeg0: r.iDeg, P0day: r.Pday, P1day: e1[k].Pday, dP: e1[k].Pday / r.Pday - 1, spinDir: dir, tiltDeg: tilt,
      obsDay, obsSource: pr ? pr.period.source : null, modelOverObs: obsDay ? r.Pday / obsDay : null };
  });
  const finite = rows.every((r) => [r.a0, r.e0, r.P0day, r.P1day].every(Number.isFinite));
  const gates = { inputCount: p.bodies.length === 16 && inp.bodies.length === 16, periodsFinite: finite, retroSet: rows.filter((r) => r.spinDir === '逆').map((r) => r.name).join('・') === '金星・天王星・トリトン' };
  return { ok: Object.values(gates).every(Boolean), gates, arcSteps: ARC_STEPS, arcDays: ARC_STEPS * h * U.time / 86400, rows, wallSec: (Date.now() - t0) / 1000 };   // wallSec は走りごとに変わる —— main で settleRun の外へ出す
}
export const CODE = ['tests/exp-w368b-solar16table.mjs', 'tests/lib-w318c-solar16.mjs', 'tests/lib-w299c-planets3d.mjs', 'tests/lib-w319a-axisheat.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
export async function main() {
  const TARGET = process.env.W368B_TARGET || 'beta/index.html';
  const OUT = process.env.W368B_OUT ? (path.isAbsolute(process.env.W368B_OUT) ? process.env.W368B_OUT : path.join(ROOT, process.env.W368B_OUT)) : path.join(ROOT, OUT_MAIN);
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex');
  const W281A_SCOPE = REGEN_SCOPE ? w281aScopeStamp(html, REGEN_SCOPE) : {};
  console.log('第368便b solar16table(版 ' + HARNESS_VERSION + ')・1 プロセス');
  let wallSec = null;
  const St = settleRun(() => { const { HP } = loadHtmlHeadless(html), R = runAll(HP); if (wallSec === null) wallSec = R.wallSec; delete R.wallSec; return R; });
  const R = St.value; R.ok = Object.values(R.gates).every(Boolean); R.wallSec = wallSec;
  const out = { version: HARNESS_VERSION, generator: 'tests/exp-w368b-solar16table.mjs', target: TARGET, targetSha256, ruling: '原仮定者の文(2026-12-06)「太陽系の天体の、公転、自転、内部熱などを扱う」・統括の検証項目 R567', notClaim: NOT_CLAIM, ...R };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第368便b', target: TARGET, code: CODE, inputs: [TARGET, INPUT_FILE] }), { harnessVersion: HARNESS_VERSION, stage: 'solar16table', engine: 'Node(loadHtmlHeadless —— vm・1 プロセス)', notClaim: NOT_CLAIM,
    recheck: St.meta, recheckScope: '走り直しで Math をずらすのは器と lib の側の式だけ(html の步は vm の中の Math で走る —— 走り直しでは同じ値)' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
