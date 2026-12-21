// 第368便a(統括の検証項目 R566): **ジャイロトルク効果を運動の計算に —— 2 つの経路と比率のノブ** の器(段 gyro-368a —— 正本 tests/out/gyro-w368a.json・lib tests/lib-w368a-gyro.mjs)。
//
// Node だけ(対象 html の inline script を tests/lib-w279b-headless.mjs の loadHtmlHeadless で vm に読み、受理器・coord3d の makeSim・build・步をそのまま実行)。
//   本の JSON は 1 bit も変えない(写しを作って走らせるだけ)。門の幅は lib の DECL(走行の前に置いた)。
// ■ 何をするか
//   zero     (a) 鍵を宣言しない在位の本 5 本 × 600 步の状態の sha256(基点の html を W368A_BASE で渡した時だけ照らす)・2 体の写しで本の鍵 "on" × 天体の gyro 未宣言 = 鍵なし(ビット)
//   g0       (b) g = 0 で軸がビット同一(ρ = 0・0.5・1)
//   uniform  (c)(c′)(c″) 一様の背景の場(👥 の写し・源の自転 0・galaxyAxial)—— 率の符号・解析解との角・g 比・第359便c の lib との率の差・逆の自転と逆の Ω・経路 A の閉じた形
//   signs    (c‴) 符号の表(ρ = 1・受け手 3 つ × 背景 W 2 つ —— 起きる/倒れると行き先)
//   k1       (c⁗) ρ = 0 = 経路 A を持たない写し(終わりの ŝ がビット同一 —— W 0・W 1e-3)
//   ledger   (d) 仕事の比・熱の比 g 0.3 ÷ g 0・L の残り(記録)
//   steps    (e) 刻み 360〜2880 步/公転の傾きのずれ(ρ = 0)
//   copy     (f) 天体の g と rho が正準形と粒子へ写り、g = 1 で軸が動く / reject 拒否の表
//   book     本 🔄 の主の宣言(ρ 0.5)の門・ρ 0 の列の門・比べる列(ρ 1・背景の軸引きずりあり W = 平均 × 0.5・2)・そのままの数(👥 の宣言のまま)・観測カードの数の照合
//   dest     観測カードの行き先の表(純計算 —— lib の destTable)
//   spin     第371便ab(版 3): 歳差の経路の動かなかった分を自転のエネルギーへ —— Z2(g 1)・Z3(ρ 1)・Z4(ρ 0)・Z5(g 0.3・0.7 × ρ 0・0.5・1 の 6 例 —— 帳簿とエネルギーの閉じ・
//            対照の欄 I(s + Ω∥)²/2 の増え〔並べるだけ〕)・Z6(g 0.3 の 1 公転の角の比 —— 刻み半分は記録だけ)・Z9(s = 0 の 1 体 —— 本の動き〈熱の列へ〉と、写しの欄
//            〈宣言した軸の + へ〉〈受理で拒否〉)。本 🔄 の主は g 1・ρ 0 —— ρ 0.5 は比べる列(器の中の例だけ)
//   spin.z9  第372便a(版 5): 自転 0 の受け手は gyro の入口を通らない(2026-12-20 の文)—— 本の動き〈i〉は熱 0・Q 0・自転 0 のまま。軸の欄〈axis〉は gyro の宣言だけを
//            外した写しと 8 公転の後の軸の向きがビットで同じか。前の期待〈prev〉と、自転を 0 に近づけた時の熱と Q〈near〉は記録だけ
// 標準の形(一行の型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を第338便c の settleRun で包む(包む関数の中で html を毎回 新しく loadHtmlHeadless で読む —— 前の走りの状態を持ち越さない)。
//   正本に書く値は St.value・門はその値から作る。門が落ちたら、または尺度の走り直しで構造が変わる葉が在れば、終了コード 1。
//   走り直しで Math をずらすのは、器と lib の側の式だけ(html の步は vm の中の Math で走る —— 走り直しでは同じ値)。
//   入力の宣言(twoBodyDecl —— 器の側の Math で写しを作る)は、ずらさない最初の走りで 1 回だけ作り、走り直しでは同じ物の写しを渡す(作り置きに無い宣言を走り直しで作ろうとしたら例外)。
//   ビットで比べる葉(零試験の same・sha・逆の自転の sameAsG1 ほか)は、葉のまま残す。
// 使い方: node tests/exp-w368a-gyro.mjs   W368A_OUT=<json>(試走)・W368A_TARGET=<html>(既定 beta/index.html)・W368A_BASE=<基点の html>(在位の本 5 本のビットの照らし)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as G359 from './lib-w359c-gyroadopt.mjs';
import * as L from './lib-w368a-gyro.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
// 第281便a の領域 hash の宣言(器と lib と import の閉包から deriveScope で引いた下限 —— roots に import した lib の閉包の名が入る)
const REGEN_SCOPE = {"presets":["alphaCenABInertial3d","binaryCheckEqualInertial3d","binaryCheckRatio3Inertial3d","chainDiskToy3dTilt","coord3dSpinPrecess","earthMoon","earthMoonOnly3d","earthMoonSunInertial3d","galaxy","gas","jupiterGalilean","jupiterSunInertial3d","marsMoonsReal","marsSunInertial3d","mercury","mercuryReal","mercurySunInertial3d","neptuneReal","neptuneSunInertial3d","plutoCharonDiagInput","plutoCharonInertialFit","psrB1534","psrDoubleABInertial3d","psrJ1757DFM","psrJ1946DFM","saturn","saturnRingReal","saturnRotVertExplore3d","saturnSunInertial3d","siriusABInertial3d","solarSystem16Inertial3d","twoBodyGyro3d","twoBodyOnly3d","uranusReal","uranusSunInertial3d","venusReal","venusSunInertial3d"],"roots":["DT","HP.allPresets","HP.coord3d","HP.validatePreset","T","TL","ab","ch","ctx","cv","cw","pnSource"],"complete":true};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w368a-gyro-5';
export const OUT_MAIN = 'tests/out/gyro-w368a.json';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const clone = (x) => JSON.parse(JSON.stringify(x));
const { DECL } = L;
const D2R = Math.PI / 180;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a) => Math.hypot(a[0], a[1], a[2]);
const unit = (a) => { const m = nrm(a); return m > 0 ? [a[0] / m, a[1] / m, a[2] / m] : [0, 0, 0]; };
const sameBits = (a, b) => a.length === b.length && a.every((x, i) => Object.is(x, b[i]));

function findPreset(HP, id) { const p = HP.allPresets().find((x) => x.id === id); if (!p) throw new Error('本が無い: ' + id); return clone(p); }
function buildOf(HP, decl) {
  const v = HP.validatePreset(clone(decl));
  if (!v.ok) return { err: (v.errors || []).join(' / ') };
  const S = (decl.physics && decl.physics.coord === '3d') ? HP.coord3d.makeSim() : HP.makeSim();
  S.build(clone(v.preset));
  return { S, preset: v.preset };
}
/** 入力の宣言の作り置き(ずらさない最初の走りで作る —— 走り直しでは同じ物の写しを渡す) */
const DECL_MEMO = new Map(); let declFrozen = false;
/** 👥 の写しから、天体が 2 つの宣言を作る(作り置きから写しを返す) */
function twoBodyDecl(HP, o) {
  const k = JSON.stringify(o);
  if (!DECL_MEMO.has(k)) { if (declFrozen) throw new Error('作り置きに無い宣言を走り直しで作ろうとした: ' + k); DECL_MEMO.set(k, twoBodyDeclRaw(HP, o)); }
  return clone(DECL_MEMO.get(k));
}
/** 👥 の写しから、天体が 2 つの宣言を作る(a・源の半径と自転・源のモーメント・受け手の傾きと自転・gyro・背景 W) */
function twoBodyDeclRaw(HP, o) {
  const p = findPreset(HP, 'twoBodyOnly3d');
  const sc = (o.a ?? 100) / 100;
  for (const b of p.bodies) { b.x *= sc; b.y *= sc; b.vx /= Math.sqrt(sc); b.vy /= Math.sqrt(sc); }
  const P = p.timeRef.pRef * Math.pow(sc, 1.5);
  const sd = { rot: 'off', axial: 'on', axialModel: 'bevel' }; if (o.key) sd.gyro = 'on'; if (o.axisHold) sd.axisHold = o.axisHold;
  p.physics.relativeDrag.spinDrag = sd;
  if (o.obs) p.physics.relativeDrag.invSq.sourceMoment = { kind: 'obs' };
  if (o.W) p.physics.relativeDrag.galaxyAxial = { wx: 0, wy: 0, wz: o.W };
  p.physics.stepDt = P / (o.spo || 360);
  p.bodies[0].spinAxis = { enable: true, tiltDeg: o.tilt ?? 30, azimuthDeg: 0, source: '第368便a の器の写し' };
  p.bodies[0].spin = o.spin ?? 0.05;
  p.bodies[1].spin = o.srcSpin ?? 0.05;
  if (o.srcR !== undefined) p.bodies[1].radius = o.srcR;
  if (o.gyro) p.bodies[0].gyro = o.gyro;
  return { decl: p, P };
}
/** A2(本 🔄 の宣言)—— 本が在れば本そのもの、無ければ 👥 から作る。o で受け手の宣言・背景を差し替える */
function bookDecl(HP, o = {}) {
  let p = HP.allPresets().find((x) => x.id === L.BOOK_ID);
  if (p) {
    p = clone(p);
    if ('gyro' in o) { if (o.gyro) p.bodies[0].gyro = o.gyro; else delete p.bodies[0].gyro; }
    if (o.keyOff) delete p.physics.relativeDrag.spinDrag.gyro;
    if (o.W) p.physics.relativeDrag.galaxyAxial = { wx: 0, wy: 0, wz: o.W };
    if (o.tilt !== undefined) p.bodies[0].spinAxis = Object.assign({}, p.bodies[0].spinAxis, { tiltDeg: o.tilt });
    if (o.spin !== undefined) p.bodies[0].spin = o.spin;
    if (o.srcSpin !== undefined) p.bodies[1].spin = o.srcSpin;
    return { decl: p, P: p.timeRef.pRef, fromBook: true };
  }
  const r = twoBodyDecl(HP, { a: 50, obs: true, srcR: 20, srcSpin: o.srcSpin ?? 20, key: !o.keyOff, gyro: ('gyro' in o) ? o.gyro : { g: 1, rho: 0.5 }, W: o.W, tilt: o.tilt, spin: o.spin });
  return { ...r, fromBook: false };
}
/** 走り: N 步 —— 受け手の軸の方位の回り(ẑ のまわり)・傾き・Σ|ω|dt・ω の向き・1 公転ごとの方位 */
function runAxis(HP, decl, N, dt, spo) {
  const b = buildOf(HP, decl); if (b.err) return { err: b.err };
  const S = b.S, s0 = [S.sax[0], S.say[0], S.saz[0]];
  let a0 = Math.atan2(S.say[0], S.sax[0]), turns = 0, Aint = 0, nan = false, firstOrbit = null, wDir = null, wSum = [0, 0, 0], wAbsSum = 0;
  let qn = 0, wpFirst = null, wpLast = null;   // 第371便ab: Σ(ΔQ ÷ |ω_T|)(步の頭の s・ŝ と、その步の ω)と、最初と最後の步の Ω∥
  const pos = [], spin0 = S.spin[0];
  for (let k = 0; k < N; k++) {
    const sB = S.spin[0], aB = [S.sax[0], S.say[0], S.saz[0]], qB4 = S._rdGyroOn ? S.inertialDrag3GyroQ : 0;
    S.step(dt);
    if (S._rdGyroOn && S._rdWX) { const wp = S._rdWX[0] * aB[0] + S._rdWY[0] * aB[1] + S._rdWZ[0] * aB[2], wT = Math.abs(sB + wp), dQ = S.inertialDrag3GyroQ - qB4; if (wT > 0) qn += dQ / wT; if (k === 0) wpFirst = wp; wpLast = wp; }
    if (S._rdWX) { const w = [S._rdWX[0], S._rdWY[0], S._rdWZ[0]], m = nrm(w); Aint += m * dt; wAbsSum += m; wSum = [wSum[0] + w[0], wSum[1] + w[1], wSum[2] + w[2]]; if (k === 0) wDir = unit(w); }
    const a = Math.atan2(S.say[0], S.sax[0]); let d = a - a0; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; turns += d; a0 = a;
    if (spo && k + 1 === spo) firstOrbit = turns / D2R;
    pos.push(S.x[0], S.y[0], S.z[0], S.x[1], S.y[1], S.z[1]);
  }
  for (const k of ['x', 'y', 'z', 'sax', 'say', 'saz']) for (let i = 0; i < S.n; i++) if (!Number.isFinite(S[k][i])) nan = true;
  const sEnd = [S.sax[0], S.say[0], S.saz[0]];
  const posSha = crypto.createHash('sha256').update(Buffer.from(new Float64Array(pos).buffer)).digest('hex').slice(0, 16);
  return { S, s0, sEnd, turns, Aint, wDir, wMean: [wSum[0] / N, wSum[1] / N, wSum[2] / N], wAbsMean: wAbsSum / N, firstOrbit, nan, posSha,
    tiltStartDeg: Math.acos(Math.max(-1, Math.min(1, s0[2]))) / D2R, tiltEndDeg: Math.acos(Math.max(-1, Math.min(1, sEnd[2]))) / D2R,
    gyro: gyroState(S), spin0, spinEnd: S.spin[0], qn, wpFirst, wpLast };
}
/** 帳簿の読み(html の読み口 inertialDrag3GyroStateOf と同じ鍵を読む —— 状態を動かさない) */
const gyroState = (S) => (S._rdGyroOn ? { n: S.inertialDrag3GyroN, routeA: S.inertialDrag3GyroAN, tauL: [S.inertialDrag3GyroTLx, S.inertialDrag3GyroTLy, S.inertialDrag3GyroTLz],
  L: [S.inertialDrag3GyroLx, S.inertialDrag3GyroLy, S.inertialDrag3GyroLz], work: S.inertialDrag3GyroW, workAbs: S.inertialDrag3GyroWAbs, heat: S.inertialDrag3GyroHeat,
  q: S.inertialDrag3GyroQ, spinE: S.inertialDrag3GyroSpinE, spinK: S.inertialDrag3GyroSpinK } : null);
const stateSha = (S) => { const h = crypto.createHash('sha256'); for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'spin', 'sax', 'say', 'saz', 'rotA']) if (S[k]) h.update(Buffer.from(new Float64Array(Array.from(S[k])).buffer)); return h.digest('hex'); };
function bookSha(HP, id, H) {
  const p = findPreset(HP, id), b = buildOf(HP, p); if (b.err) return { id, err: b.err };
  const dt = (p.physics && p.physics.stepDt) || H.evalExpr('DT');
  for (let k = 0; k < DECL.zeroSteps; k++) b.S.step(dt);
  return { id, sha: stateSha(b.S) };
}

/** (a) */
function partZero(H, baseHtml) {
  const HP = H.HP, out = {};
  out.books = DECL.zeroBooks.map((id) => bookSha(HP, id, H));
  if (baseHtml && fs.existsSync(baseHtml)) {
    const HB = loadHtmlHeadless(baseHtml), base = DECL.zeroBooks.map((id) => bookSha(HB.HP, id, HB));
    out.baseCompare = { html: path.basename(baseHtml), match: base.filter((r, i) => r.sha === out.books[i].sha).length };
  } else out.baseCompare = null;
  const off = twoBodyDecl(HP, { a: 50, obs: true, srcR: 20, srcSpin: 20 }), on = twoBodyDecl(HP, { a: 50, obs: true, srcR: 20, srcSpin: 20, key: true });
  const N = 360 * 2, rOff = runAxis(HP, off.decl, N, off.decl.physics.stepDt), rOn = runAxis(HP, on.decl, N, on.decl.physics.stepDt);
  out.keyOnNoBody = { same: stateSha(rOff.S) === stateSha(rOn.S) && sameBits(rOff.sEnd, rOn.sEnd), sha: stateSha(rOn.S).slice(0, 16) };
  return out;
}
/** (b) g = 0 */
export function partG0(HP) {
  return [0, 0.5, 1].map((rho) => {
    const d = bookDecl(HP, { gyro: { g: 0, rho } }), r = runAxis(HP, d.decl, 360 * 2, d.decl.physics.stepDt);
    return { rho, same: sameBits(r.s0, r.sEnd), angRad: L.angRad(r.s0, r.sEnd) };
  });
}
/** (c)(c′)(c″) 一様の場 */
export function partUniform(HP) {
  const spo = DECL.uniformSpo, N = spo * DECL.uniformOrbits, W = DECL.uniformW;
  const mk = (gyro, extra = {}) => twoBodyDecl(HP, { a: 100, srcSpin: 0, key: true, W: extra.W ?? W, gyro, spo, spin: extra.spin });
  const one = (gyro, extra) => { const d = mk(gyro, extra), dt = d.decl.physics.stepDt, r = runAxis(HP, d.decl, N, dt); return { r, T: N * dt, dt }; };
  const a = one({ g: 1, rho: 0 }), om = nrm(a.r.wMean), oh = unit(a.r.wMean);
  const rho0 = { rate: a.r.turns / a.T, om, rateOverOm: (a.r.turns / a.T) / om, angAnalytic: L.angRad(a.r.sEnd, L.rot(a.r.s0, oh, -om * a.T)), wDirZ: a.r.wDir[2] };
  const b = one({ g: 0.3, rho: 0 });
  const lib = G359.integrate({ Om: a.r.wMean, s0: a.r.s0, I: 1, w: 0.05 }, { read: 'g2m', dest: 'heat', react: 'bg', T: a.T, N });
  const rs = one({ g: 1, rho: 0 }, { spin: -0.05 }), ro = one({ g: 1, rho: 0 }, { W: -W });
  const omR = nrm(ro.r.wMean), revOm = { rateOverOm: (ro.r.turns / ro.T) / omR * Math.sign(ro.r.wMean[2]) };
  // (c″) 経路 A の閉じた形(ρ = 1): θ = ŝ_eff と ω̂ の角 —— 步ごとに閉じた形と比べる
  const dC = mk({ g: 1, rho: 1 }), bC = buildOf(HP, dC.decl), S = bC.S, dt = dC.decl.physics.stepDt, ohC = [0, 0, Math.sign(W)];
  const th0 = L.angRad([S.sax[0], S.say[0], S.saz[0]], ohC);
  let A = 0, maxDev = 0;
  for (let k = 0; k < N; k++) { S.step(dt); A += nrm([S._rdWX[0], S._rdWY[0], S._rdWZ[0]]) * dt; const th = L.angRad([S.sax[0], S.say[0], S.saz[0]], ohC), dv = Math.abs(th - L.closedTheta(th0, 1, A)); if (dv > maxDev) maxDev = dv; }
  return { rho0, ratio03: (b.r.turns / b.T) / rho0.rate, libRate: lib.precRate, libRel: rho0.rate / lib.precRate - 1,
    revSpin: { sameAsG1: sameBits(rs.r.sEnd, a.r.sEnd) }, revOm, closed: { th0, thEnd: L.angRad([S.sax[0], S.say[0], S.saz[0]], ohC), A, maxDev } };
}
/** (c‴) 符号の表 */
export function partSigns(HP) {
  const rows = [];
  for (const sr of DECL.signRows) for (const W of DECL.signW) {
    const d = bookDecl(HP, { gyro: { g: 1, rho: 1 }, tilt: sr.tilt, spin: sr.spin, W }), dt = d.decl.physics.stepDt, r = runAxis(HP, d.decl, 360 * DECL.bookOrbits, dt);
    const sg = sr.spin < 0 ? -1 : 1, eff0 = r.s0.map((x) => sg * x), effE = r.sEnd.map((x) => sg * x), om = unit(r.wMean);
    rows.push({ id: sr.id, W, label: dot(eff0, om) > 0 ? 'raise' : 'tilt', tiltStartDeg: r.tiltStartDeg, tiltEndDeg: r.tiltEndDeg, endVsDestDeg: L.angRad(effE, om) / D2R, omMeanZ: r.wMean[2] });
  }
  return rows;
}
/** (c⁗) ρ = 0 = 経路 A を持たない写し */
function partK1(html) {
  const text = fs.readFileSync(html, 'utf8');
  const a1 = 'th=-gyG*(1-gyR)*om*dt', a2 = 'if(gyR>0){ inertialDrag3GyroRouteA(';
  if (text.split(a1).length !== 2 || text.split(a2).length !== 2) return [{ err: '錨が 1 回でない' }];
  const tmp = path.join(os.tmpdir(), 'w368a-k1-' + process.pid + '.html');
  fs.writeFileSync(tmp, text.replace(a1, 'th=-gyG*om*dt').replace(a2, 'if(false){ inertialDrag3GyroRouteA('));
  const HA = loadHtmlHeadless(html), HK = loadHtmlHeadless(tmp);
  const out = [0, 1e-3].map((W) => {
    const dA = bookDecl(HA.HP, { gyro: { g: 1, rho: 0 }, W }), dK = bookDecl(HK.HP, { gyro: { g: 1, rho: 0 }, W });
    const rA = runAxis(HA.HP, dA.decl, 360 * DECL.bookOrbits, dA.decl.physics.stepDt), rK = runAxis(HK.HP, dK.decl, 360 * DECL.bookOrbits, dK.decl.physics.stepDt);
    return { W, same: sameBits(rA.sEnd, rK.sEnd) };
  });
  fs.rmSync(tmp, { force: true });
  return out;
}
/** (d) 帳簿 */
function partLedger(HP) {
  const rows = [0, 0.3, 1].map((g) => { const d = bookDecl(HP, { gyro: { g, rho: 0 } }), r = runAxis(HP, d.decl, 360 * 4, d.decl.physics.stepDt); return { g, st: r.gyro, qn: r.qn, spin0: r.spin0, spinEnd: r.spinEnd }; });
  const rowsA = [0.5, 1].map((rho) => { const d = bookDecl(HP, { gyro: { g: 0.6, rho } }), r = runAxis(HP, d.decl, 360 * 4, d.decl.physics.stepDt); return { rho, st: r.gyro }; });
  const all = rows.concat(rowsA), wr = all.map((x) => (x.st.workAbs > 0 ? Math.abs(x.st.work) / x.st.workAbs : 0));
  const lres = all.map((x) => { const t = nrm(x.st.tauL); return t > 0 ? nrm([x.st.L[0] - x.st.tauL[0], x.st.L[1] - x.st.tauL[1], x.st.L[2] - x.st.tauL[2]]) / t : null; });
  return { workRatioMax: Math.max(...wr), heatRatio: rows[1].qn / rows[0].qn, heatRatioRead: DECL.heatRatioRead, qSumRatio: rows[1].st.q / rows[0].st.q,   // 第371便ab: 比は Σ(ΔQ ÷ |ω_T|)・Σ Q の比は記録(自転が増えるので 0.7 から離れる)
    heat: rows.map((x) => ({ g: x.g, heat: x.st.heat, q: x.st.q, spinE: x.st.spinE, spinRel: x.spinEnd / x.spin0 - 1 })),
    lResid: all.map((x, i) => ({ g: x.g ?? 0.6, rho: x.rho ?? 0, lResid: lres[i] })), routeA: rowsA.map((x) => ({ rho: x.rho, n: x.st.routeA, heat: x.st.heat })) };
}
/** (e) 刻み */
export function partSteps(HP) {
  return DECL.stepList.map((spo) => {
    const d = twoBodyDecl(HP, { a: 100, srcSpin: 0, key: true, W: DECL.uniformW, gyro: { g: 1, rho: 0 }, spo }), dt = d.decl.physics.stepDt, b = buildOf(HP, d.decl), S = b.S;
    const N = spo * DECL.uniformOrbits, th0 = Math.acos(S.saz[0]); let dev = 0;
    for (let k = 0; k < N; k++) { S.step(dt); const v = Math.abs(Math.acos(Math.max(-1, Math.min(1, S.saz[0]))) - th0); if (v > dev) dev = v; }
    return { spo, tiltDev: dev };
  });
}
/** (f) 写しと拒否の表 */
export function partCopy(HP) {
  const d = bookDecl(HP, { gyro: { g: 1, rho: 0.25 } }), v = HP.validatePreset(clone(d.decl));
  const canon = !!(v.ok && v.preset.bodies[0].gyro && v.preset.bodies[0].gyro.g === 1 && v.preset.bodies[0].gyro.rho === 0.25 && !v.preset.bodies[1].gyro);
  const S = HP.coord3d.makeSim(); S.build(clone(v.preset));
  const toParticle = !!(S._rdGyroG && S._rdGyroG[0] === 1 && S._rdGyroRho[0] === 0.25 && Number.isNaN(S._rdGyroG[1]));
  const s0 = [S.sax[0], S.say[0], S.saz[0]]; for (let k = 0; k < 360; k++) S.step(d.decl.physics.stepDt);
  return { canon, toParticle, moved: L.angRad(s0, [S.sax[0], S.say[0], S.saz[0]]) };
}
export function partReject(HP) {
  const base = () => bookDecl(HP, { gyro: { g: 1, rho: 0.5 } }).decl;
  const cases = {
    oldRule: () => { const p = findPreset(HP, 'chainDiskToy3dTilt'); p.physics.relativeDrag.spinDrag = Object.assign({}, p.physics.relativeDrag.spinDrag, { gyro: 'on' }); return p; },
    withAxisHold: () => { const p = base(); p.physics.relativeDrag.spinDrag.axisHold = { mode: 'maintain' }; return p; },
    gOut: () => { const p = base(); p.bodies[0].gyro = { g: 1.5, rho: 0.5 }; return p; },
    rhoOut: () => { const p = base(); p.bodies[0].gyro = { g: 1, rho: -0.1 }; return p; },
    onlyG: () => { const p = base(); p.bodies[0].gyro = { g: 1 }; return p; },
    onlyRho: () => { const p = base(); p.bodies[0].gyro = { rho: 0.5 }; return p; },
    unknownKey: () => { const p = base(); p.bodies[0].gyro = { g: 1, rho: 0.5, dir: 1 }; return p; },
    noBookKey: () => { const p = base(); delete p.physics.relativeDrag.spinDrag.gyro; return p; },
    bookKeyBad: () => { const p = base(); p.physics.relativeDrag.spinDrag.gyro = 'moved'; return p; },
  };
  return DECL.rejectCases.map((id) => { const v = HP.validatePreset(clone(cases[id]())); return { id, rejected: !v.ok, err: v.ok ? null : String((v.errors || [])[0] || '').slice(0, 160) }; });
}
/** 第371便ab: 動かなかった分を自転へ(Z2・Z3・Z4・Z5・Z6・Z9)—— 本 🔄 の写し(受け手の gyro・s を差し替える)・8 公転 */
const spinRow = (r, extra = {}) => {
  const S = r.S, I = 0.5 * S.m[0] * S.R[0] * S.R[0], st = r.gyro, dK = 0.5 * I * (r.spinEnd * r.spinEnd - r.spin0 * r.spin0);
  const ctl = (r.wpFirst !== null && r.wpLast !== null) ? 0.5 * I * ((r.spinEnd + r.wpLast) ** 2 - (r.spin0 + r.wpFirst) ** 2) : null;
  return Object.assign({ s0: r.spin0, sEnd: r.spinEnd, sRel: r.spin0 !== 0 ? r.spinEnd / r.spin0 - 1 : null, spinSame: Object.is(r.spin0, r.spinEnd), spinPrec: S.spin.constructor.name,
    heat: st.heat, q: st.q, spinE: st.spinE, spinK: st.spinK, heatIsQ: Object.is(st.heat, st.q),
    ledgerClose: st.q > 0 ? (st.heat + st.spinE - st.q) / st.q : null, eClose: st.spinE > 0 ? (dK - st.spinE) / st.spinE : null, kClose: st.spinE > 0 ? (st.spinK - st.spinE) / st.spinE : null,
    ctlKInc: ctl, ctlOverSpinE: (ctl !== null && st.spinE > 0) ? ctl / st.spinE : null }, extra);
};
function partSpin(HP, html, baseHtml) {
  const N = 360 * DECL.spinOrbits, out = {};
  const run = (HPx, o, n = N, dtF = 1, spo = 360) => { const d = bookDecl(HPx, o); return runAxis(HPx, d.decl, n, d.decl.physics.stepDt * dtF, spo); };
  const z2 = run(HP, { gyro: { g: 1, rho: 0 } }); out.z2 = { spinSame: Object.is(z2.spin0, z2.spinEnd), q: z2.gyro.q, spinE: z2.gyro.spinE };
  // Z3 の例の初めの自転は、基点(単精度の自転の列)が実際に持つ値 Math.fround(0.05) に置く —— 精度を変えた本と基点とを、同じ初めの状態で比べる為(ほかの例は 0.05 のまま)
  const z3o = { gyro: { g: 0.3, rho: 1 }, spin: DECL.z3Spin }, z3p = { gyro: { g: 0.3, rho: 1 } };
  const z3 = run(HP, z3o); let baseHeatSame = null, prec = null;
  if (baseHtml && fs.existsSync(baseHtml)) {
    const HB = loadHtmlHeadless(baseHtml), rb = run(HB.HP, z3o); baseHeatSame = Object.is(rb.S.inertialDrag3GyroHeat, z3.gyro.heat) && Object.is(rb.spinEnd, z3.spinEnd);
    // 記録だけ(門にしない): 初めの自転 0.05 ちょうどでの ρ 1 の熱 —— 今の木(倍精度の列)と基点(単精度の列)。精度を変えた事そのものの差
    const tp = run(HP, z3p), bp = run(HB.HP, z3p);
    prec = { spin: 0.05, heat: tp.gyro.heat, s0: tp.spin0, baseHeat: bp.S.inertialDrag3GyroHeat, baseS0: bp.spin0, rel: bp.S.inertialDrag3GyroHeat !== 0 ? tp.gyro.heat / bp.S.inertialDrag3GyroHeat - 1 : null, note: '記録 —— 門にしない' };
  }
  out.z3 = { s0: z3.spin0, heatIsQ: Object.is(z3.gyro.heat, z3.gyro.q), spinSame: Object.is(z3.spin0, z3.spinEnd), heat: z3.gyro.heat, baseHeatSame, precRecord: prec };
  out.cases = [];
  for (const g of DECL.spinG) for (const rho of DECL.spinRho) out.cases.push(spinRow(run(HP, { gyro: { g, rho } }), { g, rho }));
  const c4 = out.cases.find((r) => r.g === 0.3 && r.rho === 0); out.z4 = { heat: c4.heat, eClose: c4.eClose, sRel: c4.sRel };
  // Z6: g 0.3 ÷ g 1 の 1 公転の角(ρ 0)—— 刻み半分(720 步/公転)は記録だけ
  const f = (g, dtF, spo) => run(HP, { gyro: { g, rho: 0 } }, spo, dtF, spo).firstOrbit;
  out.z6 = { ratio: f(0.3, 1, 360) / f(1, 1, 360), ratioHalfStep: f(0.3, 0.5, 720) / f(1, 0.5, 720), g03Deg: f(0.3, 1, 360), g03DegHalfStep: f(0.3, 0.5, 720) };
  // Z9: s = 0 —— (イ) 本の動き(熱の列へ)/(ア) 宣言した軸の + へ(写しの html —— 錨 2 つを置き換える)/(ウ) 受理で拒否(受理器は変えない —— 条件を数えるだけ)
  const zo = { gyro: { g: DECL.z9.g, rho: DECL.z9.rho }, spin: DECL.z9.spin };
  const rz = run(HP, zo), ri = spinRow(rz); out.z9 = { i: Object.assign(ri, { spinZero: Object.is(ri.sEnd, 0), ledgerDiff: ri.heat + ri.spinE - ri.q }) };
  // 第372便a(版 5): 自転 0 の受け手は gyro の入口を通らない(2026-12-20 の文)—— 前の期待(Q > 0 で熱に数える)は記録だけ・軸の欄(gyro の宣言だけを外した写しとビットで同じ)・
  //   自転を 0 に近づけた時の熱と Q(記録だけ —— 自転 0 で跳ぶ)
  out.z9.prev = { gate: '第371便ab の期待: 自転 0 の 1 体の Q > 0 で熱に数える', holds: L.z9Prev371(ri), note: '記録 —— 門にしない' };
  const rn = run(HP, { gyro: null, spin: DECL.z9.spin }), axD = (v) => v.map((x) => x / D2R);
  out.z9.axis = { s0: rz.s0, sEnd: rz.sEnd, noGyroSEnd: rn.sEnd, sameAsNoGyro: sameBits(rz.sEnd, rn.sEnd) && Object.is(rz.spinEnd, rn.spinEnd), movedRad: L.angRad(rz.s0, rz.sEnd), movedDeg: L.angRad(rz.s0, rz.sEnd) / D2R,
    tiltStartDeg: rz.tiltStartDeg, tiltEndDeg: rz.tiltEndDeg, azTurnDeg: axD([rz.turns])[0], noGyroMovedRad: L.angRad(rn.s0, rn.sEnd), note: '写し = 同じ受け手から gyro の宣言だけを外した物(本の鍵 gyro:"on" は残す —— 鍵なしの運び)' };
  out.z9.near = DECL.z9NearSpins.map((sp) => { const r = spinRow(run(HP, { gyro: { g: DECL.z9.g, rho: DECL.z9.rho }, spin: sp })); return { spin: sp, heat: r.heat, q: r.q, spinE: r.spinE, sEnd: r.sEnd, note: '記録 —— 門にしない' }; });
  const text = fs.readFileSync(html, 'utf8'), a1 = 'qB=(s!==0)? (1-rho)*Q : 0', a2 = 's2=Math.sign(s)*Math.sqrt(';
  if (text.split(a1).length === 2 && text.split(a2).length === 2) {
    const tmp = path.join(os.tmpdir(), 'w371ab-z9a-' + process.pid + '.html');
    fs.writeFileSync(tmp, text.replace(a1, 'qB=(1-rho)*Q').replace(a2, 's2=((s<0)? -1 : 1)*Math.sqrt('));
    const HA = loadHtmlHeadless(tmp); out.z9.a = spinRow(run(HA.HP, zo)); fs.rmSync(tmp, { force: true });
  } else out.z9.a = { err: '錨が 1 回でない' };
  const vz = HP.validatePreset(clone(bookDecl(HP, zo).decl));
  out.z9.u = { acceptedNow: !!vz.ok, wouldReject: DECL.z9.spin === 0 && DECL.z9.g < 1, note: '受理器は変えない —— 〈s = 0 かつ g < 1 の gyro の天体〉を拒否する案の条件を数えるだけ' };
  return out;
}
/** 本 🔄 */
function partBook(HP) {
  const N = 360 * DECL.bookOrbits, out = {};
  const run = (o) => { const d = bookDecl(HP, o); const r = runAxis(HP, d.decl, N, d.decl.physics.stepDt, 360); return { d, r }; };
  const m = run({});
  out.fromBook = m.d.fromBook; out.P = m.d.P;
  const oh = [0, 0, -1], th0 = L.angRad(m.r.s0, oh), thE = L.angRad(m.r.sEnd, oh);
  const rhoMain = m.d.decl.bodies[0].gyro ? m.d.decl.bodies[0].gyro.rho : null, gMain = m.d.decl.bodies[0].gyro ? m.d.decl.bodies[0].gyro.g : null;
  out.main = { g: gMain, rho: rhoMain, azPerOrbitDeg: m.r.turns / D2R / DECL.bookOrbits, tiltStartDeg: m.r.tiltStartDeg, tiltEndDeg: m.r.tiltEndDeg, thetaEnd: thE, thetaClosed: L.closedTheta(th0, gMain * rhoMain, m.r.Aint), wDirZ: m.r.wDir[2] };
  const r0 = run({ gyro: { g: 1, rho: 0 } }), r03 = run({ gyro: { g: 0.3, rho: 0 } }), rOff = run({ keyOff: true, gyro: null }), r1 = run({ gyro: { g: 1, rho: 1 } });
  const rC = run({ gyro: { g: 1, rho: DECL.rhoCtl } });   // 第371便ab: 比べる列 ρ 0.5(本の前の主の宣言 —— 器の中の例だけ)
  out.rhoCtl = { rho: DECL.rhoCtl, azPerOrbitDeg: rC.r.turns / D2R / DECL.bookOrbits, firstOrbitDeg: rC.r.firstOrbit, tiltEndDeg: rC.r.tiltEndDeg };
  out.rho0 = { azPerOrbitDeg: r0.r.turns / D2R / DECL.bookOrbits, firstOrbitDeg: r0.r.firstOrbit, tiltEndDeg: r0.r.tiltEndDeg };
  out.g03 = { firstOrbitDeg: r03.r.firstOrbit };
  out.keyOff = { firstOrbitDeg: rOff.r.firstOrbit };
  out.rho1 = { tiltStartDeg: r1.r.tiltStartDeg, tiltEndDeg: r1.r.tiltEndDeg };
  const s0run = run({ srcSpin: 0 });
  out.orbitSame = s0run.r.posSha === m.r.posSha;
  // 源の項の平均(背景なし・1 公転の |Ω| の時間平均)と、歳差の角からの読み
  const one = (() => { const d = bookDecl(HP, {}), b = buildOf(HP, d.decl), S = b.S; let s = 0; for (let k = 0; k < 360; k++) { S.step(d.decl.physics.stepDt); s += nrm([S._rdWX[0], S._rdWY[0], S._rdWZ[0]]); } return s / 360; })();
  out.srcMean = one; out.srcMeanFromPrec = (r0.r.firstOrbit * D2R) / m.d.P;
  out.bg = DECL.bgFactors.map((f) => { const r = run({ W: f * one, gyro: { g: 1, rho: DECL.rhoCtl } }); return { factor: f, W: f * one, tiltStartDeg: r.r.tiltStartDeg, tiltEndDeg: r.r.tiltEndDeg, azPerOrbitDeg: r.r.turns / D2R / DECL.bookOrbits }; });
  // そのままの数(👥 の宣言のまま: a 100・源の半径 1・自転 0.05・源のモーメントの宣言なし)—— 1 公転
  const raw = (gyro) => { const d = twoBodyDecl(HP, { a: 100, key: true, gyro }), r = runAxis(HP, d.decl, 360, d.decl.physics.stepDt, 360); return { azDeg: r.turns / D2R, tiltChangeDeg: r.tiltEndDeg - r.tiltStartDeg }; };
  out.raw = { main: raw(clone(m.d.decl.bodies[0].gyro)), rho0: raw({ g: 1, rho: 0 }), ctl: raw({ g: 1, rho: DECL.rhoCtl }) };   // 第371便ab: 主の宣言の gyro のまま(前は ρ 0.5 の字)
  const mainOne = run({}); // 同じ宣言の 1 公転目の方位
  out.main.firstOrbitDeg = mainOne.r.firstOrbit;
  out.multiplier = out.main.firstOrbitDeg / out.raw.main.azDeg;
  // ω の 3 点(源の軸の上・赤道・その間)—— 受け手を源から 50 の所に置き、両方の速さ 0・1 步
  const probe = (pos) => { const d = bookDecl(HP, {}); const p = d.decl; p.bodies[0].x = p.bodies[1].x + pos[0]; p.bodies[0].y = p.bodies[1].y + pos[1]; p.bodies[0].z = pos[2]; for (const b of p.bodies) { b.vx = 0; b.vy = 0; b.vz = 0; } const b = buildOf(HP, p); b.S.step(p.physics.stepDt); return [b.S._rdWX[0], b.S._rdWY[0], b.S._rdWZ[0]]; };
  const wAx = probe([0, 0, 50]), wEq = probe([50, 0, 0]), wMid = probe([50 * Math.SQRT1_2, 0, 50 * Math.SQRT1_2]);
  out.probe = { axis: wAx, eq: wEq, mid: wMid, axisOverEq: nrm(wAx) / nrm(wEq), eqWz: wEq[2] };
  out.nan = [m, r0, r03, rOff, r1, s0run, rC].some((x) => x.r.nan);
  return out;
}
/** 観測カードに載せる数(器の正本 = 本の字)—— 字が本の obsCard に在るか */
export function cardStrings(J) {
  const B = J.book, f2 = (x) => x.toFixed(2), D = J.dest;
  const dRow = (r) => D.find((x) => x.sunTiltDeg === 6 && x.r === r);
  return [f2(B.main.azPerOrbitDeg), f2(B.main.tiltEndDeg), f2(B.rho0.azPerOrbitDeg), f2(B.rho1.tiltEndDeg), f2(B.bg[0].tiltEndDeg), f2(B.bg[1].tiltEndDeg),
    String(Math.round(dRow(0.9).destDeg)), String(Math.round(dRow(1).destDeg)), String(Math.round(dRow(1.1).destDeg)), String(Math.round(dRow(2).destDeg)),
    f2(B.rhoCtl.azPerOrbitDeg), f2(B.rhoCtl.tiltEndDeg)];   // 第371便ab: 比べる列 ρ 0.5
}
export function measure(H, html, baseHtml) {
  const HP = H.HP, J = {};
  J.zero = partZero(H, baseHtml);
  J.g0 = partG0(HP); J.uniform = partUniform(HP); J.signs = partSigns(HP); J.k1 = partK1(html);
  J.ledger = partLedger(HP); J.steps = partSteps(HP); J.copy = partCopy(HP); J.reject = partReject(HP);
  J.book = partBook(HP); J.dest = L.destTable(); J.spin = partSpin(HP, html, baseHtml);
  const bk = HP.allPresets().find((x) => x.id === L.BOOK_ID);
  J.cardStrings = cardStrings(J);
  J.cardMatch = bk ? J.cardStrings.every((s) => JSON.stringify(bk.obsCard).includes(s)) : null;
  J.nanAny = !!J.book.nan;
  return J;
}

export async function main() {
  const TARGET = process.env.W368A_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W368A_OUT ? (path.isAbsolute(process.env.W368A_OUT) ? process.env.W368A_OUT : path.join(ROOT, process.env.W368A_OUT)) : path.join(ROOT, OUT_MAIN);
  const BASE = process.env.W368A_BASE || null;
  const t0 = Date.now(), text = fs.readFileSync(html, 'utf8'), targetSha256 = crypto.createHash('sha256').update(text).digest('hex');
  const W281A_SCOPE = REGEN_SCOPE ? w281aScopeStamp(html, REGEN_SCOPE) : {};
  console.log('第368便a gyro(版 ' + HARNESS_VERSION + ')');
  let measSec = null, pageErrors = null;
  const St = settleRun(() => { const H = loadHtmlHeadless(html), tm = Date.now(), R = measure(H, html, BASE);
    if (measSec === null) { measSec = (Date.now() - tm) / 1000; pageErrors = H.errors.slice(0, 5); } declFrozen = true; return R; });
  const J = St.value;
  J.pageErrors = pageErrors; J.timing = { measure: { wallSec: measSec } };
  J.gates = L.gatesFrom(J); J.ok = Object.values(J.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w368a-gyro.mjs', target: TARGET, targetSha256,
    ruling: '原仮定者の文(2026-11-24 —— 2026-12-07 に引き直し)・(2026-12-06)・(2026-12-13)・統括の検証項目 R566・R582', decl: DECL, notClaim: L.NOT_CLAIM, ...J };
  out.elapsedS = (Date.now() - t0) / 1000;
  const CODE = ['tests/exp-w368a-gyro.mjs', 'tests/lib-w368a-gyro.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w359c-gyroadopt.mjs', 'tests/lib-w338c-recheck.mjs'].filter((f) => fs.existsSync(path.join(ROOT, f)));
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第368便a', target: TARGET, code: CODE, inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'gyro-368a', wave371: '第371便ab —— 動かなかった分を自転へ(spin の欄)・本の主 g 1・ρ 0', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・步をそのまま実行)', notClaim: L.NOT_CLAIM,
    recheck: St.meta, settleScope: '測りの全体(settleRun)—— Math をずらすのは器と lib の側の式だけ(html の步は vm の中の Math —— 走り直しでは同じ値)・入力の宣言(twoBodyDecl)は、ずらさない最初の走りで 1 回だけ作り、同じ物の写しを渡す', declMemo: DECL_MEMO.size });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
