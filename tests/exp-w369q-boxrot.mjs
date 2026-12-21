// 第369便q(原仮定者の 2026-12-06 のお答え —— 🌀 を〈回る背景の箱 + 座標変換慣性〉に作り直す):
//   **回る背景の箱の本 🌀 boxrot の器**(段 boxrot-369q —— 正本 tests/out/boxrot-w369q.json・lib tests/lib-w369q-boxrot.mjs)。
//
// Node だけ(対象 html の inline script を tests/lib-w279b-headless.mjs の loadHtmlHeadless で vm に読み、html の本文の受理器・build・步をそのまま実行 —— 本の JSON は 1 bit も変えない)。
// 他の正本は読まない。
//
// ■ 何をするか(門の宣言 DECL は lib —— 走行の前に置く・結果を見て変えない)
//   count   本を受理して組み、粒を質量で分けて天体と見張りを数え、試験粒子の印の数・座標変換慣性の印・受理の警告を数える
//   rot     本(箱が Ω=0.05 で回る)と、回転を 0 にした写しを 1/4 回転ずつ走らせ、回る走行を箱の座標へ戻して、相対の位置・相対の速さ・時計の比を比べる
//   kf0     kFrame 0 の写しを同じ步数 —— 輪の粒の半径の比(飛ぶ)
//   keep    本の走行の輪の粒の半径の比(共動の輪が保たれる)
//   rerun   本を 2 回組んで同じ步数 —— 位置・速度・時計のビットの sha256 が同じ
//   読み    (門ではない)箱の座標での光子のずれ ÷ 飛んだ距離(本と回らない写しに、天体から見張りへ光子 2 本を足した写し)・運動量とエネルギーの変化・追従比 χ の最大
// ■ 標準の形(渡す型 —— tests/lib-w361f-unstablefix.mjs の LIST): 重い測り(html の步 —— runAll)は 1 回だけ。第338便c の settleRun が包むのは、
//   その生の値から 3 量の比べ・輪の比・門を導く部分(deriveAll —— 器と lib の式)だけ。不安定の数は lib の finish に渡し、門 settle に入る。門が落ちたら終了コード 1。
// ■ 所要: 1 プロセス・数秒(枝の実測は正本の elapsedS)
// ■ 言わないこと: 「背景の回転は、どの量でも検知できない」とは書かない(門で見たのは 3 つの量だけ)。光線のずれは読み(門ではない)—— 2 つの読みのどちらも選ばない。
//   現実の宇宙が箱である・回っている、とは書かない。G > 0 の軌道・閉じた系の全部を回す形は、この本の外。
//
// ■ 追記(第371便e —— 記録の欄 long を足す。**門は今のまま —— 1/4 回転の終わりで幅の内(lib の gatesOf)。欄 long には閾を置かない・並べるだけ**):
//   ① 本の刻み(appStepDt)で 1 回転まで延ばした走り —— 1/8 回転ごとの 3 量(相対の位置 ÷ 距離・相対の速さ・時計の比の差 —— lib の rotCompare)と、
//      3 量それぞれが幅(lib の rotTol)を初めて越えた歩と時刻
//   ② 刻み 2 倍・1/2・1/4 の同じ走り(1/4 回転の終わりと 1 回転の終わり —— 歩の数は、門と同じ式 round(2π·回転/Ω/刻み)。4 × 1/4 回転の歩でも並べる)
//   ③ 座標変換慣性の鍵(universeBox.inertia)だけを外した写しの、同じ 2 走行(回る・回らない)の 1/4 回転 —— 共動の輪 24 粒と固有運動の 2 粒に分けた 3 量
//      (鍵ありの同じ分けも並べる)
//   延ばした走りは、背景の回転の検知の可否を言わない(差の原因 —— 刻みの誤差・座標変換慣性の近似・ほか —— は分けていない)。
//   重い走り(本と写しの步)は、門を作る runAll と別の関数 runLong(1 回だけ)。QA の作り直しの比べは、今の欄のまま(long は器の記録)。
// 使い方: node tests/exp-w369q-boxrot.mjs   W369Q_OUT=<json>(試走)・W369Q_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w369q-boxrot.mjs';
// 第281便a の領域 hash の宣言(器と lib と import の閉包から引いた下限。器が引く本は 🌀 の 1 本〔.find —— universeBox・physics・bodies を読む〕・エンジンを走らせる〔core:true〕)
const REGEN_SCOPE = {"presets":["boxrot"],"roots":["HP.allPresets","HP.validatePreset","T","appStepDt","ctx","makeSim","xkLockPhysicsCopy"],"core":true,"consts":[],"complete":true};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w369q-boxrot-4';
// 第372便c(世代の切替): 🌀 は箱の運び(universeBox.carry:"self")の本へ作り直した。この器が測る前の本(座標変換慣性 universeBox.inertia:"coordinate")は、
// 凍結の写し tests/data-w372c-boxrot-old.json の宣言を読む(内蔵の 🌀 が前の世代〔inertia:"coordinate"〕なら内蔵を読む —— 数は同じ)
export const OLD_BOOK = 'tests/data-w372c-boxrot-old.json';
function bookOf(HP) {
  const cur = HP.allPresets().find((q) => q.id === BOOK_ID);
  if (cur && cur.universeBox && cur.universeBox.inertia === 'coordinate') return clone(cur);
  return clone(JSON.parse(fs.readFileSync(path.join(ROOT, OLD_BOOK), 'utf8')).preset);
}
export const OUT_MAIN = 'tests/out/boxrot-w369q.json';
export const BOOK_ID = 'boxrot';
const SELF = fileURLToPath(import.meta.url);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === SELF;
const clone = (x) => JSON.parse(JSON.stringify(x));

export const NOT_CLAIM = Object.freeze([
  '「背景の回転は、どの量でも内部から検知できない」とは主張しない —— 門で見たのは相対の位置・相対の速さ・時計の比の 3 つの量だけ',
  '光線のずれ(箱の座標での光子のずれ ÷ 飛んだ距離)は読みで、門ではない —— 読みの割れる所で、どちらの読みも選ばない',
  '現実の宇宙が箱である・回っている、とは主張しない(思考実験の本)',
  'G > 0 の軌道・閉じた系の全部の質点を回す形は、この本の外 —— 新しい力の式は足していない(連続背景 UniverseBox・座標変換慣性・重み pull —— 座標変換慣性の宣言の置き場所だけを universeBox.inertia に移した)',
  // 追記(記録の欄 long)
  '延ばした走り(1 回転・刻みを変えた走り・座標変換慣性を外した写し)は記録で、門ではない —— 閾を置かない。背景の回転が検知できる・できない、とは書かない(差の原因は分けていない)']);

// 記録の欄 long の宣言(走らせる前に置いた —— 閾ではない)
export const LONG_DECL = Object.freeze({
  dtFactors: Object.freeze([2, 1, 0.5, 0.25]),   // 本の刻み(appStepDt)に掛ける数
  turns: 1,                                       // 延ばす先(1 回転)
  marksPerTurn: 8,                                // 本の刻みの走りの印(1/8 回転ごと)
  ringIdx: Object.freeze([1, 24]),                // 共動の輪の粒の添字(両端を含む)
  properIdx: Object.freeze([25, 26]),             // 固有運動の粒の添字
  dropQuarterDtOneTurn: true,                     // 刻み 1/4 の 1 回転(78 540 歩)を落とす —— 落とさない走りの所要が 243 s(1/4 の刻みの 1 回転だけで 114 s)で、
                                                  //   器の所要が数分を越えたため(記録の欄 droppedOneTurn に書く)。落とした刻みも、1/4 回転の終わりまでは走らせる
});

/** 本を組む(受理器 → 物理対応ロックの写し → makeSim → build)—— loadPreset の build の前と同じ並び */
function buildBook(H, preset) {
  const v = H.HP.validatePreset(clone(preset));
  if (!v.ok) throw new Error('受理されない: ' + (v.errors || []).join(' / '));
  const m = clone(v.preset); m.physics = H.evalExpr('xkLockPhysicsCopy')(m.physics);
  const S = H.evalExpr('makeSim')(); S.build(m);
  return { S, warnings: (v.warnings || []).length };
}
/** 回転を 0 にした写し(箱の Ω 0・輪の ω 0・ひとつの粒は速度から Ω×r を引く —— 箱の座標で同じ初めの相対の速さ) */
function unRotated(book) {
  const c = clone(book), om = book.universeBox.omega;
  c.universeBox.omega = 0;
  for (const b of c.bodies) { if (b.type === 'ring') b.omega = 0; else { b.vx += om * b.y; b.vy -= om * b.x; } }
  return c;
}
const withPhotons = (book) => { const c = clone(book); c.photonEmit = L.DECL.photonAims.map((aim) => ({ body: 0, t: 0, lambda: 500, aim })); return c; };
function fpOf(S) {
  const h = crypto.createHash('sha256');
  for (const k of ['x', 'y', 'vx', 'vy', 'tau', 'spin']) h.update(Buffer.from(S[k].buffer, S[k].byteOffset, S[k].byteLength));
  h.update(String(S.t));
  return h.digest('hex');
}
const arr = (S, k) => Array.from(S[k]);
const snap = (S) => ({ t: S.t, n: S.n, x: arr(S, 'x'), y: arr(S, 'y'), vx: arr(S, 'vx'), vy: arr(S, 'vy'), tau: arr(S, 'tau'), nan: S.hasNaN() });

/** html の步(1 回だけ —— Math をずらさない)。生の値を返す */
export function runAll(H) {
  const HP = H.HP, book = bookOf(HP);
  const t0 = Date.now();
  const B0 = buildBook(H, book), S0 = B0.S, parts = [];
  for (let i = 0; i < S0.n; i++) parts.push({ test: S0.tpFlag[i] === 1, m: S0.m[i] });
  const om = book.universeBox.omega, dt = H.evalExpr('appStepDt')(S0), N = Math.round((2 * Math.PI * L.DECL.turn) / om / dt);
  const count = { ...L.countBodies(parts), n: S0.n, coordInertia: S0.hasCoordInertia === true, testParticleOn: S0.hasTestParticle === true, deny: S0.testParticleDeny, warnings: B0.warnings, inertiaKey: book.universeBox.inertia,
    omega: om, frameWeight: book.physics.frameWeight, G: book.physics.G, D0: book.physics.D0, kFrame: book.physics.kFrame, geoPN: book.physics.geoPN, spaceMesh: book.physics.spaceMesh === undefined ? null : book.physics.spaceMesh, universeBox: book.universeBox };
  const r0 = []; for (let i = 1; i <= L.DECL.nRing; i++) r0.push(Math.hypot(S0.x[i] - S0.x[0], S0.y[i] - S0.y[0]));
  const run = (p) => { const b = buildBook(H, p), S = b.S; const e0 = { T: S.totals(), E: S.energies() };
    let chiMax = 0, nCoordMax = 0;
    for (let k = 0; k < N; k++) { S.step(dt); chiMax = Math.max(chiMax, S.meshCoordChi || 0); nCoordMax = Math.max(nCoordMax, S.meshCoordN || 0); }
    const e1 = { T: S.totals(), E: S.energies() };
    return { S, e0, e1, chiMax, nCoordMax, stop: S.meshCoordStop || null }; };
  const RB = run(book), RA = run(unRotated(book));
  const K = clone(book); K.physics.kFrame = 0; const RK = run(K);
  const R2 = run(book);
  // 読み: 光子 2 本(本と回らない写し)—— 同じ步で箱の座標のずれを数える
  const PB = buildBook(H, withPhotons(book)).S, PA = buildBook(H, withPhotons(unRotated(book))).S;
  let phMax = 0; const phTrack = [];
  for (let k = 0; k < N; k++) {
    PA.step(dt); PB.step(dt);
    if (PA.photons && PB.photons) {
      const ang = -om * PB.t, n = Math.min(PA.photons.length, PB.photons.length);
      for (let j = 0; j < n; j++) {
        const pa = PA.photons[j], pb = PB.photons[j];
        if (pa.to !== pb.to) continue;
        const [xr, yr] = L.rotate(pb.x, pb.y, ang), flown = Math.hypot(pa.x - PA.x[0], pa.y - PA.y[0]);
        if (flown > 1) phMax = Math.max(phMax, Math.hypot(xr - pa.x, yr - pa.y) / flown);
      }
    }
  }
  const phLog = (S) => (S.photonLog || []).map((e) => ({ to: e.to, tO: e.tO }));
  const pm = (R) => ({ p0: [R.e0.T.px, R.e0.T.py], p1: [R.e1.T.px, R.e1.T.py], res1: [R.S.resPx || 0, R.S.resPy || 0], e0: R.e0.E.kin + R.e0.E.rot, e1: R.e1.E.kin + R.e1.E.rot });
  return { book: { id: BOOK_ID, emoji: book.emoji, name: book.name, group: book.group, nBodies: S0.n }, count, steps: N, dt, r0,
    B: snap(RB.S), A: snap(RA.S), K: snap(RK.S), fp: { b: fpOf(RB.S), r2: fpOf(R2.S) },
    coord: { chiMax: RB.chiMax, nCoordMax: RB.nCoordMax, stop: RB.stop, kf0Stop: RK.stop },
    momentum: { B: pm(RB), A: pm(RA) },
    photons: { aims: L.DECL.photonAims, maxShiftOverFlown: phMax, arrivalsA: phLog(PA), arrivalsB: phLog(PB) },
    timing: { wallSec: (Date.now() - t0) / 1000 } };
}

/** 3 量の比べの行(回る走行 B を箱の座標へ戻す —— deriveAll と同じ式)。idx = 見張りの添字の範囲 */
function rowsOf(A, B, om, lo = 1, hi = B.n - 1) {
  const ang = -om * B.t, rows = [];
  for (let i = lo; i <= hi; i++) {
    const rA = [A.x[i] - A.x[0], A.y[i] - A.y[0]], rB = L.rotate(B.x[i] - B.x[0], B.y[i] - B.y[0], ang);
    const vbi = [B.vx[i] + om * B.y[i], B.vy[i] - om * B.x[i]], vb0 = [B.vx[0] + om * B.y[0], B.vy[0] - om * B.x[0]];
    const vB = L.rotate(vbi[0] - vb0[0], vbi[1] - vb0[1], ang), vA = [A.vx[i] - A.vx[0], A.vy[i] - A.vy[0]];
    rows.push({ rA, rB, vA, vB, tauA: A.tau[i] / A.t, tauB: B.tau[i] / B.t });
  }
  return rows;
}
const q3 = (c) => ({ dPos: c.dPos, dVel: c.dVel, dTau: c.dTau });

/** 記録の欄 long の重い走り(html の步 —— 1 回だけ)。生の値を返す(閾は置かない) */
export function runLong(H) {
  const book = bookOf(H.HP), om = book.universeBox.omega;
  const appDt = H.evalExpr('appStepDt')(buildBook(H, book).S), tol = L.DECL.rotTol, LD = LONG_DECL;
  const t0 = Date.now(), runs = [];
  for (const f of LD.dtFactors) {
    const dt = appDt * f, Nq = Math.round((2 * Math.PI * L.DECL.turn) / om / dt), N1 = Math.round((2 * Math.PI * LD.turns) / om / dt);
    const drop = LD.dropQuarterDtOneTurn && f === 0.25, Nrun = drop ? Nq : Math.max(N1, 4 * Nq);
    const marksAt = f === 1 ? Array.from({ length: LD.marksPerTurn }, (_, j) => Math.round((j + 1) * N1 / LD.marksPerTurn)) : [];
    const B = buildBook(H, book).S, A = buildBook(H, unRotated(book)).S;
    const first = { dPos: null, dVel: null, dTau: null }, at = {}, marks = [], tr = Date.now();
    let nanAt = null;
    for (let k = 1; k <= Nrun; k++) {
      B.step(dt); A.step(dt);
      const c = L.rotCompare(rowsOf(A, B, om));
      for (const q of ['dPos', 'dVel', 'dTau']) if (first[q] === null && k <= N1 && !(c[q] < tol)) first[q] = { step: k, t: B.t, value: c[q] };
      if (k === Nq) at.quarter = { step: k, t: B.t, ...q3(c) };
      if (k === N1) at.oneTurn = { step: k, t: B.t, ...q3(c) };
      if (k === 4 * Nq) at.fourQuarters = { step: k, t: B.t, ...q3(c) };
      if (marksAt.includes(k)) marks.push({ step: k, t: B.t, turns: B.t * om / (2 * Math.PI), ...q3(c) });
      if (A.hasNaN() || B.hasNaN()) { nanAt = k; break; }
    }
    runs.push({ dtFactor: f, dt, stepsQuarter: Nq, stepsOneTurn: N1, stepsRun: Nrun, droppedOneTurn: drop, at, first, marks, nanAt, wallSec: (Date.now() - tr) / 1000 });
  }
  // ③ 座標変換慣性の鍵だけを外した写し(回る・回らない)の 1/4 回転 —— 本の刻み
  const noKey = clone(book); delete noKey.universeBox.inertia;
  const Nq = Math.round((2 * Math.PI * L.DECL.turn) / om / appDt);
  const BN = buildBook(H, noKey), AN = buildBook(H, unRotated(noKey));
  for (let k = 0; k < Nq; k++) { BN.S.step(appDt); AN.S.step(appDt); }
  const BK = buildBook(H, book).S, AK = buildBook(H, unRotated(book)).S;
  for (let k = 0; k < Nq; k++) { BK.step(appDt); AK.step(appDt); }
  const split = (A, B) => ({ ring: q3(L.rotCompare(rowsOf(A, B, om, LD.ringIdx[0], LD.ringIdx[1]))), proper: q3(L.rotCompare(rowsOf(A, B, om, LD.properIdx[0], LD.properIdx[1]))), all: q3(L.rotCompare(rowsOf(A, B, om))) });
  const noInertia = { steps: Nq, dt: appDt, coordInertia: { withKey: BK.hasCoordInertia === true, withoutKey: BN.S.hasCoordInertia === true }, warningsWithoutKey: BN.warnings,
    withKey: split(AK, BK), withoutKey: split(AN.S, BN.S), nan: BN.S.hasNaN() || AN.S.hasNaN() };
  return { appDt, rotTol: tol, runs, noInertia, wallSec: (Date.now() - t0) / 1000 };
}

/** 記録の欄 long の形を整える(数は変えない —— 印字の桁は 7 桁の指数) */
export function deriveLong(raw) {
  const fx = (x) => (typeof x === 'number' && Number.isFinite(x) ? Number(x.toExponential(6)) : x);
  const ft = (x) => Number(x.toFixed(6));
  const pt = (o) => (o ? { step: o.step, t: ft(o.t), dPos: fx(o.dPos), dVel: fx(o.dVel), dTau: fx(o.dTau) } : null);
  return {
    label: '記録 —— 門ではない・閾を置かない(背景の回転の検知の可否は言わない —— 差の原因は分けていない)',
    decl: LONG_DECL, appDt: raw.appDt, rotTol: raw.rotTol,
    runs: raw.runs.map((r) => ({ dtFactor: r.dtFactor, dt: r.dt, stepsQuarter: r.stepsQuarter, stepsOneTurn: r.stepsOneTurn, stepsRun: r.stepsRun, droppedOneTurn: r.droppedOneTurn,
      quarter: pt(r.at.quarter), oneTurn: pt(r.at.oneTurn), fourQuarters: pt(r.at.fourQuarters),
      firstOverTol: Object.fromEntries(Object.entries(r.first).map(([q, v]) => [q, v ? { step: v.step, t: ft(v.t), value: fx(v.value) } : null])),
      marks: r.marks.map((m) => ({ step: m.step, t: ft(m.t), turns: Number(m.turns.toFixed(4)), dPos: fx(m.dPos), dVel: fx(m.dVel), dTau: fx(m.dTau) })), nanAt: r.nanAt })),
    noInertia: raw.noInertia,
  };
}

/** 生の値から 3 量の比べ・輪の比・読みを導く(器と lib の式だけ —— 標準の形で settleRun が包む部分) */
export function deriveAll(raw) {
  const { A, B, K } = raw, om = raw.count.omega, ang = -om * B.t, rows = [];
  for (let i = 1; i < B.n; i++) {
    const rA = [A.x[i] - A.x[0], A.y[i] - A.y[0]], rB = L.rotate(B.x[i] - B.x[0], B.y[i] - B.y[0], ang);
    const vbi = [B.vx[i] + om * B.y[i], B.vy[i] - om * B.x[i]], vb0 = [B.vx[0] + om * B.y[0], B.vy[0] - om * B.x[0]];
    const vB = L.rotate(vbi[0] - vb0[0], vbi[1] - vb0[1], ang), vA = [A.vx[i] - A.vx[0], A.vy[i] - A.vy[0]];
    rows.push({ rA, rB, vA, vB, tauA: A.tau[i] / A.t, tauB: B.tau[i] / B.t });
  }
  const rc = L.rotCompare(rows);
  const ringOf = (S) => raw.r0.map((r0, j) => ({ r0, r: Math.hypot(S.x[j + 1] - S.x[0], S.y[j + 1] - S.y[0]) }));
  const kr = L.ringRatio(ringOf(K)), br = L.ringRatio(ringOf(B));
  const rel = (c) => { return { dP:Number((Math.hypot(c.p1[0] + c.res1[0] - c.p0[0], c.p1[1] + c.res1[1] - c.p0[1])).toExponential(6)), dErel: Number((Math.abs(c.e1 - c.e0) / Math.max(Math.abs(c.e0), 1e-300)).toExponential(6)) }; };
  const tauB = (i) => B.tau[i] / B.t;
  return {
    count: raw.count, steps: raw.steps, dt: raw.dt, t: B.t,
    rot: { ...rc, steps: raw.steps, nanA: A.nan, nanB: B.nan, tauOverT: { comovingRing: Number(tauB(1).toFixed(9)), properClocks: [Number(tauB(25).toFixed(9)), Number(tauB(26).toFixed(9))] } },
    kf0: { ...kr, nan: K.nan, stop: raw.coord.kf0Stop }, keep: br,
    rerun: { steps: raw.steps, same: raw.fp.b === raw.fp.r2 },
    readings: { label: '読み —— 門ではない', photonShiftOverFlown: Number(raw.photons.maxShiftOverFlown.toExponential(6)), photonArrivalsA: raw.photons.arrivalsA, photonArrivalsB: raw.photons.arrivalsB,
      momentum: { B: rel(raw.momentum.B), A: rel(raw.momentum.A) }, coordChiMax: Number(raw.coord.chiMax.toExponential(6)), coordN: raw.coord.nCoordMax, coordStop: raw.coord.stop },
    book: raw.book,
  };
}

export const CODE = ['tests/exp-w369q-boxrot.mjs', 'tests/lib-w369q-boxrot.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
export async function main() {
  const TARGET = process.env.W369Q_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W369Q_OUT ? (path.isAbsolute(process.env.W369Q_OUT) ? process.env.W369Q_OUT : path.join(ROOT, process.env.W369Q_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), text = fs.readFileSync(html, 'utf8'), targetSha256 = crypto.createHash('sha256').update(text).digest('hex');
  const W281A_SCOPE = w281aScopeStamp(html, REGEN_SCOPE);
  const H = loadHtmlHeadless(html);
  console.log('第369便q boxrot(版 ' + HARNESS_VERSION + ')・1 プロセス');
  const raw = runAll(H), timing = raw.timing; delete raw.timing;
  // 記録の欄 long の所要は、正本に書かない(秒は走りごとに動く —— 段の表の揮発の欄は /elapsedS と /timing/wallSec だけ)。標準出力にだけ出す
  const rawLong = runLong(H), longSec = { all: rawLong.wallSec, runs: rawLong.runs.map((r) => [r.dtFactor, r.wallSec]) }; delete rawLong.wallSec; for (const r of rawLong.runs) delete r.wallSec;
  console.log('記録の欄 long の所要(秒): ' + JSON.stringify(longSec));
  const St = settleRun(() => ({ ...deriveAll(clone(raw)), long: deriveLong(clone(rawLong)) }));
  St.value.selfTest = L.selfTest();
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w369q-boxrot.mjs', target: TARGET, targetSha256,
    ruling: '原仮定者の 2026-12-06 のお答え(🌀 を〈回る背景の箱 + 座標変換慣性〉に作り直す —— 選び直さない)',
    decl: L.DECL, notClaim: NOT_CLAIM, ...St.value, pageErrors: H.errors.slice(0, 5), timing };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第369便q', target: TARGET, code: CODE.filter((f) => fs.existsSync(path.join(ROOT, f))), inputs: [TARGET, OLD_BOOK] }), {
    harnessVersion: HARNESS_VERSION, stage: 'boxrot-369q', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・步をそのまま実行)・🌀 の宣言と回転を 0 にした写しと kFrame 0 の写しと光子の写しを走らせる', notClaim: NOT_CLAIM,
    recheck: St.meta, settleScope: '3 量の比べ・輪の比・読み・門を導く部分(deriveAll —— 器と lib の式・settleRun)だけ。html の步(runAll —— 本と写し 6 本)は 1 回だけ(Math をずらさない)' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
