// 第372便c(2026-12-20「箱宇宙の検証において、箱宇宙だけを移動回転させる場合、箱の中が空であれば、光が一緒に移動回転する。箱の中の物質は引きずられるが、
//   物質自身の質量があるので、完全な座標変換にはならない」「つまり、箱宇宙だけを移動回転させた場合、完全な引きずりにならないのが正解である」):
//   **箱の運び(universeBox.carry:"self")の本 🌀 boxrot の器**(段 boxcarry-372c —— 正本 tests/out/boxcarry-w372c.json・lib tests/lib-w372c-boxcarry.mjs)。
//
// Node だけ(対象 html の inline script を tests/lib-w279b-headless.mjs の loadHtmlHeadless で vm に読み、html の本文の受理器・build・步をそのまま実行)。他の正本は読まない。
//
// ■ 何をするか(門の宣言 DECL は lib —— 走行の前に置く・結果を見て変えない)
//   本      本を受理して組み、粒を置き方で数える(止まって置く列・共に回して置く列)・箱の運びの印・受理の警告。本と回らない写しと kFrame 0 の写しと走り直しを 1/4 回転
//   単独    本の箱と物理の宣言のまま、粒を 1 つだけ置いた写し(質量 6 つ × 置き方 3 つ〔止まって置く・共に回して置く・箱だけの並進〕× 精度 2 つ〔本の精度・倍精度〕× 刻み)を 1 回転まで走らせ、
//           1/4 回転と 1 回転の時刻で、遅れ(回転 = 1 − 回った角 ÷ Ωt・並進 = 1 − 動いた x ÷ Vt)と、回る箱 − 回らない写しの相対の位置の差を読む
//   光      空の箱(質量 1e-6 の粒 2 つだけ —— 光の位置を運ぶ場は箱だけ)に光子 1 本(門の形は lib の G1(c) —— 2026-12-21 に言い直した記録も lib)。回る箱と回らない写しの、箱の座標での光子のずれ ÷ 飛んだ距離(刻み Δt・Δt/2)と、
//           箱の運びの鍵を外した写し(否定の対照)
// ■ 標準の形(渡す型 —— tests/lib-w361f-unstablefix.mjs の LIST): 重い測り(html の步 —— runAll)は 1 回だけ。settleRun が包むのは、生の値から門を導く部分(deriveAll)だけ。
//   不安定の数は lib の finish に渡し、門 settle に入る。門が落ちたら終了コード 1。
// ■ 言わないこと: 現実の宇宙が箱である・回っている、とは書かない。重い天体の在る箱の中の光の向き・背景軸引きずり・geoPN=3 の版は、この器の外(文に無い所 —— 式を作っていない)。
//   宇宙全体の回転(画面の視点の回転)は、この器は測らない。
// 使い方: node tests/exp-w372c-boxcarry.mjs   W372C_OUT=<json>(試走)・W372C_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w372c-boxcarry.mjs';
// 第281便a の領域 hash の宣言(器が引く本は 🌀 の 1 本〔.find —— universeBox・physics・bodies を読む〕・エンジンを走らせる〔core:true〕)
const REGEN_SCOPE = {"presets":["boxrot"],"roots":["HP.allPresets","HP.validatePreset","T","appStepDt","ctx","makeSim","xkLockPhysicsCopy"],"core":true,"consts":[],"complete":true};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w372c-boxcarry-2';
export const OUT_MAIN = 'tests/out/boxcarry-w372c.json';
export const BOOK_ID = 'boxrot';
const SELF = fileURLToPath(import.meta.url);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === SELF;
const clone = (x) => JSON.parse(JSON.stringify(x));

export const NOT_CLAIM = Object.freeze([
  '現実の宇宙が箱である・回っている、とは主張しない(思考実験の本)',
  '重い天体の在る箱の中の光の向きは、文に無い —— 式を作っていない(光の検査は空の箱だけ)',
  '背景軸引きずり(箱の回転が中身の自転へ入る道)は入れていない —— 式が文に無い',
  '自分の重みの大きさの規則(同じ核の距離 0 の値 m ÷ ε²)は、この版の置き方 —— 別の規則(引きずり半径で決まる規則)では、質量と遅れの関係が違う',
  '運ぶ源は箱だけ(ほかの粒の重みは分子にも分母にも入れない —— この本は G=0)',
  '宇宙全体の回転(画面の視点の回転)は、この器は測らない']);

function buildBook(H, preset) {
  const v = H.HP.validatePreset(clone(preset));
  if (!v.ok) throw new Error('受理されない: ' + (v.errors || []).join(' / '));
  const m = clone(v.preset); m.physics = H.evalExpr('xkLockPhysicsCopy')(m.physics);
  const S = H.evalExpr('makeSim')(); S.build(m);
  return { S, warnings: (v.warnings || []).length };
}
/** 回転を 0 にした写し(箱の Ω 0・共に回して置いた粒は速さから Ω×r を引く —— 箱の座標で同じ初めの相対の速さ) */
function unRotated(book) {
  const c = clone(book), om = book.universeBox.omega;
  c.universeBox.omega = 0;
  for (const b of c.bodies) { b.vx += om * b.y; b.vy -= om * b.x; }
  return c;
}
/** 単独の写し: 本の箱と物理の宣言のまま、粒を 1 つだけ。place = rest | co | trans(箱だけの並進 —— Ω 0・V) */
function single(book, m, place, dbl) {
  const c = clone(book), om = book.universeBox.omega, D = L.DECL;
  let b;
  if (place === 'trans') { c.universeBox.omega = 0; c.universeBox.vx = D.V; b = { type: 'single', m, x: -D.V * Math.PI / om, y: 0, vx: 0, vy: 0, spin: 0, pinned: false }; }
  else b = { type: 'single', m, x: D.r0, y: 0, vx: 0, vy: place === 'co' ? om * D.r0 : 0, spin: 0, pinned: false };
  c.bodies = [b];
  if (dbl) c.physics.stateCarry = 'double';
  return c;
}
function fpOf(S) {
  const h = crypto.createHash('sha256');
  for (const k of ['x', 'y', 'vx', 'vy', 'tau', 'spin']) h.update(Buffer.from(S[k].buffer, S[k].byteOffset, S[k].byteLength));
  h.update(String(S.t));
  return h.digest('hex');
}
const arr = (S, k) => Array.from(S[k]);

/** 単独の写しの走り: 1/4 回転と 1 回転の時刻の遅れ・位置・座標の大きさの最大 */
function runSingle(H, p, dt, place) {
  const D = L.DECL, om = p.universeBox.omega === 0 ? D.omega : p.universeBox.omega;
  const B = buildBook(H, p), S = B.S;
  const Nq = Math.round((2 * Math.PI * D.turns[0]) / D.omega / dt), N1 = Math.round((2 * Math.PI * D.turns[1]) / D.omega / dt);
  const x0 = S.x[0], y0 = S.y[0];
  let ang = 0, px = x0, py = y0, rmax = Math.max(Math.abs(x0), Math.abs(y0));
  const at = {};
  for (let k = 1; k <= N1; k++) {
    S.step(dt);
    const nx = S.x[0], ny = S.y[0];
    ang += Math.atan2(px * ny - py * nx, px * nx + py * ny); px = nx; py = ny;
    rmax = Math.max(rmax, Math.abs(nx), Math.abs(ny));
    if (k === Nq || k === N1) at[k === Nq ? 'q' : 'one'] = { k, t: S.t, ang, x: nx, y: ny, rmax };
  }
  return { place, m: p.bodies[0].m, dt, x0, y0, om, warnings: B.warnings, carry: S.hasBoxCarry === true, prec: S.x.BYTES_PER_ELEMENT === 8 ? 'double' : 'single', at, nan: S.hasNaN() };
}
/** 空の箱の光(粒 2 つ —— 質量 1e-6。光子 1 本を中心から (70,0) の粒へ) */
function lightBook(book, rot, carry) {
  const c = clone(book), om = book.universeBox.omega;
  if (!rot) c.universeBox.omega = 0;
  if (!carry) delete c.universeBox.carry;
  c.bodies = [{ type: 'single', m: 1e-6, x: 0, y: 0, vx: 0, vy: 0, spin: 0, pinned: false },
    { type: 'single', m: 1e-6, x: 70, y: 0, vx: 0, vy: rot ? om * 70 : 0, spin: 0, pinned: false }];
  c.photonEmit = [{ body: 0, t: 0, lambda: 500, aim: 1 }];
  return c;
}
function runLight(H, book, dt, carry) {
  const om = book.universeBox.omega;
  const PB = buildBook(H, lightBook(book, true, carry)).S, PA = buildBook(H, lightBook(book, false, carry)).S;
  let dev = 0, steps = 0, alive = 0, open = 0;
  for (let k = 0; k < 4000; k++) {
    PA.step(dt); PB.step(dt); steps++;
    if (!(PA.photons && PB.photons && PA.photons.length && PB.photons.length)) { if (k > 2) break; continue; }
    alive++;
    const pa = PA.photons[0], pb = PB.photons[0], a = -om * PB.t;
    const xr = Math.cos(a) * pb.x - Math.sin(a) * pb.y, yr = Math.sin(a) * pb.x + Math.cos(a) * pb.y;
    const flown = Math.hypot(pa.x - PA.x[0], pa.y - PA.y[0]);
    if (flown > 1) dev = Math.max(dev, Math.hypot(xr - pa.x, yr - pa.y) / flown);
  }
  open = PB.boxCarryPhotonOpen || 0;
  return { dt, carry, dev, steps, aliveSteps: alive, arrivalsA: (PA.photonLog || []).length, arrivalsB: (PB.photonLog || []).length, photonOpen: open };
}

/** html の步(1 回だけ)。生の値を返す */
export function runAll(H) {
  const HP = H.HP, book = clone(HP.allPresets().find((q) => q.id === BOOK_ID)), D = L.DECL;
  const t0 = Date.now();
  // ---- 本
  const B0 = buildBook(H, book), S0 = B0.S;
  const rest = [], co = [];
  for (let i = 0; i < S0.n; i++) { const b = book.bodies[i]; ((b.vx === 0 && b.vy === 0) ? rest : co).push(i); }
  let test = 0; for (let i = 0; i < S0.n; i++) if (S0.tpFlag[i] === 1) test++;
  const om = book.universeBox.omega, dt = H.evalExpr('appStepDt')(S0), Nq = Math.round((2 * Math.PI * D.turns[0]) / om / dt);
  const count = { n: S0.n, rest: rest.length, co: co.length, test, carry: S0.hasBoxCarry === true, coordInertia: S0.hasCoordInertia === true, warnings: B0.warnings,
    carryKey: book.universeBox.carry === undefined ? null : book.universeBox.carry, omega: om, G: book.physics.G, D0: book.physics.D0, kFrame: book.physics.kFrame, frameWeight: book.physics.frameWeight,
    softening: book.physics.softening, universeBox: book.universeBox, masses: Array.from(S0.m) };
  const r0 = []; for (let i = 0; i < S0.n; i++) r0.push(Math.hypot(S0.x[i], S0.y[i]));
  const run = (p) => { const S = buildBook(H, p).S; const ang = new Float64Array(S.n), px = Array.from(S.x), py = Array.from(S.y);
    for (let k = 0; k < Nq; k++) { S.step(dt); for (let i = 0; i < S.n; i++) { const nx = S.x[i], ny = S.y[i]; ang[i] += Math.atan2(px[i] * ny - py[i] * nx, px[i] * nx + py[i] * ny); px[i] = nx; py[i] = ny; } }
    return { S, ang: Array.from(ang) }; };
  const RB = run(book), RA = run(unRotated(book));
  const K = clone(book); K.physics.kFrame = 0; const RK = run(K);
  const R2 = run(book);
  const snap = (R) => ({ t: R.S.t, x: arr(R.S, 'x'), y: arr(R.S, 'y'), ang: R.ang, nan: R.S.hasNaN(), chiMin: R.S.boxCarryChiMin, chiMax: R.S.boxCarryChiMax, carryN: R.S.boxCarryN, stop: R.S.boxCarryStop });
  // ---- 単独の写し
  const singles = [];
  for (const m of D.masses) for (const place of ['rest', 'trans', 'co']) for (const dbl of [false, true]) {
    if (place === 'co' && dbl) continue;
    singles.push(runSingle(H, single(book, m, place, dbl), dt, place));
  }
  const m0 = D.masses[0], half = [];
  for (const dbl of [false, true]) half.push(runSingle(H, single(book, m0, 'rest', dbl), dt * D.dtHalf, 'rest'));
  // ---- 光
  const light = { full: runLight(H, book, dt, true), half: runLight(H, book, dt * D.dtHalf, true), neg: runLight(H, book, dt, false) };
  return { book: { id: BOOK_ID, emoji: book.emoji, name: book.name, group: book.group, nBodies: S0.n }, count, steps: Nq, dt, r0, rest, co,
    B: snap(RB), A: snap(RA), K: snap(RK), fp: { b: fpOf(RB.S), r2: fpOf(R2.S) }, singles, half, light, timing: { wallSec: (Date.now() - t0) / 1000 } };
}

/** 生の値から門を導く(器と lib の式だけ —— 標準の形で settleRun が包む部分) */
export function deriveAll(raw) {
  const D = L.DECL, om = D.omega, fx = (x) => (typeof x === 'number' && Number.isFinite(x) ? Number(x.toExponential(6)) : x);
  const lagOf = (s, key) => { const a = s.at[key]; if (s.place === 'trans') return 1 - (a.x - s.x0) / (D.V * a.t); return 1 - a.ang / (om * a.t); };
  const wrOf = (s, key) => { const a = s.at[key]; const Lp = s.place === 'trans' ? D.V * a.t : D.r0 * om * a.t; return L.WR(a.k, a.rmax, Lp); };
  const dPosOf = (s, key) => { const a = s.at[key], ang = -om * a.t; const xr = Math.cos(ang) * a.x - Math.sin(ang) * a.y, yr = Math.sin(ang) * a.x + Math.cos(ang) * a.y; return Math.hypot(xr - s.x0, yr - s.y0) / Math.hypot(s.x0, s.y0); };
  const keys = [['q', D.turns[0]], ['one', D.turns[1]]];
  const pick = (m, place, prec, dt) => raw.singles.concat(raw.half).find((s) => s.m === m && s.place === place && s.prec === prec && s.dt === dt);
  const m0 = D.masses[0], dtH = raw.dt * D.dtHalf;
  // G1(a)(b)
  const g1rows = [];
  for (const dt of [raw.dt, dtH]) for (const [key, turn] of keys) {
    const sD = pick(m0, 'rest', 'double', dt), sS = pick(m0, 'rest', 'single', dt);
    g1rows.push({ turn, dt, dPosD: dPosOf(sD, key), dPosS: dPosOf(sS, key), E1: L.E1(om, dt, sD.at[key].t), wr: wrOf(sS, key) });
  }
  const ratio = {};
  for (const [key, turn] of keys) { const a = g1rows.find((r) => r.turn === turn && r.dt === raw.dt), b = g1rows.find((r) => r.turn === turn && r.dt === dtH); ratio[key] = a.dPosD / b.dPosD; }
  const trans = keys.map(([key, turn]) => { const sD = pick(m0, 'trans', 'double', raw.dt), sS = pick(m0, 'trans', 'single', raw.dt); return { turn, lagD: lagOf(sD, key), lagS: lagOf(sS, key), wr: wrOf(sS, key), decl: L.chiOf(m0).oneMinusChi }; });
  const g1 = L.g1Of(g1rows, ratio, trans);
  // G1(c) 光
  const light = L.lightOf(raw.light.full.dev, raw.light.half.dev, raw.light.neg.dev, om * raw.dt);
  light.steps = { full: raw.light.full.aliveSteps, half: raw.light.half.aliveSteps, neg: raw.light.neg.aliveSteps };
  light.arrivals = { full: [raw.light.full.arrivalsA, raw.light.full.arrivalsB], half: [raw.light.half.arrivalsA, raw.light.half.arrivalsB], neg: [raw.light.neg.arrivalsA, raw.light.neg.arrivalsB] };
  light.photonOpen = raw.light.full.photonOpen;
  // G2・G3・round
  const cols = { rotRest: [], transRest: [] };
  for (const [name, place] of [['rotRest', 'rest'], ['transRest', 'trans']]) for (const m of D.masses) for (const [key, turn] of keys) {
    const sS = pick(m, place, 'single', raw.dt), sD = pick(m, place, 'double', raw.dt);
    cols[name].push({ m, turn, lagS: lagOf(sS, key), lagD: lagOf(sD, key), decl: L.chiOf(m).oneMinusChi, wr: wrOf(sS, key) });
  }
  const g23 = L.g23Of(cols);
  // 記録: 共に回して置く列(1 − χ の形に成らない)
  const coRec = [];
  for (const m of D.masses) { const s = pick(m, 'co', 'single', raw.dt); for (const [key, turn] of keys) { const a = s.at[key];
    coRec.push({ m, turn, lag: fx(lagOf(s, key)), radialOut: fx(Math.hypot(a.x, a.y) / D.r0 - 1), oneMinusChi: fx(L.chiOf(m).oneMinusChi) }); } }
  // 本: kf0・keep・本の粒の遅れ(記録)
  const { B, A, K } = raw;
  const ringOf = (S, idx) => idx.map((i) => ({ r0: raw.r0[i], r: Math.hypot(S.x[i], S.y[i]) }));
  const kr = L.ringRatio(ringOf(K, raw.co)), br = L.ringRatio(ringOf(B, raw.rest.concat(raw.co)));
  const bookLag = raw.rest.concat(raw.co).map((i) => ({ i, m: raw.count.masses[i], place: raw.rest.includes(i) ? 'rest' : 'co', lag: fx(1 - B.ang[i] / (om * B.t)), unrotatedAng: fx(A.ang[i]), oneMinusChi: fx(L.chiOf(raw.count.masses[i]).oneMinusChi) }));
  return {
    count: raw.count, steps: raw.steps, dt: raw.dt, t: B.t,
    g1: { ...g1, rows: g1rows.map((r) => ({ turn: r.turn, dt: r.dt, dPosD: fx(r.dPosD), dPosS: fx(r.dPosS), E1: fx(r.E1), wr: fx(r.wr) })), ratio: Object.fromEntries(Object.entries(ratio).map(([k, v]) => [k, Number(v.toFixed(6))])),
      trans: trans.map((t) => ({ turn: t.turn, lagD: fx(t.lagD), lagS: fx(t.lagS), wr: fx(t.wr), decl: fx(t.decl), lagDMinusDecl: fx(t.lagD - t.decl) })) },
    light, g23,
    kf0: { ...kr, nan: K.nan }, keep: br,
    rerun: { steps: raw.steps, same: raw.fp.b === raw.fp.r2 },
    records: { label: '記録 —— 門ではない', coRotating: coRec, book: bookLag, bookChi: [fx(B.chiMin), fx(B.chiMax)], bookCarrySteps: B.carryN, bookStop: B.stop,
      unrotatedNan: A.nan, rotatedNan: B.nan },
    book: raw.book,
  };
}

export const CODE = ['tests/exp-w372c-boxcarry.mjs', 'tests/lib-w372c-boxcarry.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
export async function main() {
  const TARGET = process.env.W372C_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W372C_OUT ? (path.isAbsolute(process.env.W372C_OUT) ? process.env.W372C_OUT : path.join(ROOT, process.env.W372C_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), text = fs.readFileSync(html, 'utf8'), targetSha256 = crypto.createHash('sha256').update(text).digest('hex');
  const W281A_SCOPE = w281aScopeStamp(html, REGEN_SCOPE);
  const H = loadHtmlHeadless(html);
  console.log('第372便c boxcarry(版 ' + HARNESS_VERSION + ')・1 プロセス');
  const raw = runAll(H), timing = raw.timing; delete raw.timing;
  const St = settleRun(() => deriveAll(clone(raw)));
  St.value.selfTest = L.selfTest();
  L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w372c-boxcarry.mjs', target: TARGET, targetSha256,
    ruling: '原仮定者の 2026-12-20 の文(箱宇宙だけを移動回転させた場合、完全な引きずりにならないのが正解・箱の中が空であれば光が一緒に移動回転する)と、2026-12-12 の文(boxrot サンプルを作り直す)',
    decl: L.DECL, notClaim: NOT_CLAIM, ...St.value, pageErrors: H.errors.slice(0, 5), timing };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第372便c', target: TARGET, code: CODE.filter((f) => fs.existsSync(path.join(ROOT, f))), inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'boxcarry-372c', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・步をそのまま実行)・🌀 の宣言と、その写し(回らない・kFrame 0・粒 1 つ・倍精度・刻み ½・空の箱の光)を走らせる', notClaim: NOT_CLAIM,
    recheck: St.meta, settleScope: '門を導く部分(deriveAll —— 器と lib の式・settleRun)だけ。html の步(runAll)は 1 回だけ(Math をずらさない)' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
