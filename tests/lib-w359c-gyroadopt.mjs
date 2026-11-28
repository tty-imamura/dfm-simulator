// 第359便c(原仮定者の回答(2026-11-22)「Bで進める。論文3のジャイロトルクは、検証を進めて、採否を含めて判断する」(選択肢の B = 診断の式のまま本文で使い、本は診断を見せる形)・統括の検証項目 R531・構成案の V3-4):
//   **ジャイロトルクの採否の判断の表の器 —— 「診断の式の列」(EQ-23 を今の姿勢に当てるだけ・状態に返さない)と「積分に入れた場合の比べる列」
//   (〔第350便c〕の步の形: 平行成分 = 引きずり回転・直交成分 = ジャイロトルクを、自転軸の向きと自転の速さの更新として積分に入れる ——
//   反作用は (bg) 返さない〔背景へ〕・(orb) 軌道へ返す の 2 通り)を、天体 4 組(〔第350便c〕と同じ入力)で並べる純関数 —— 診断だけ**
//   (器 tests/exp-w359c-gyroadopt.mjs が読む —— html を読まない・ファイルを読まない・状態を持たない)。
//   アプリの引きずり・自転・ジャイロの步・内蔵の本・受理器・physics の鍵は変えない(エンジンへ足す操作ではない)。
//   既存の lib は呼ぶだけ(本文は変えない): 第350便c(bodyRows・stepGyro・torqueMag・DECL —— 同じ入力で同じ数の零試験)・第348便h(pairRot3)・
//   第348便c(composeAll)・第347便e(t1Table・geometry —— 天体の I・ω・軸)・第341便f(bodyRows —— 質量・軌道の長半径・平均運動 —— 軌道の角運動量)・
//   第330便b(gyroResponse —— EQ-23)。
//
// ■ 状態(積分の列): 自転軸 ŝ(単位)・慣性回転 ω_I(符号つき)・軌道の角運動量のベクトル L_o(反作用 (orb) のときだけ動く)・積んだ熱 Q。
//   入力の場 Ω は〔第350便c〕の天体の表と同じ式(在位の形・主の組 K1rM・候補 (W)(P2)・合成 (W1)(W1)+母天体)で 1 回だけ作る。
//   (orb) では Ω は軌道の面と一緒に回る(L_o の向きの変化と同じ回転を Ω に当てる —— 読み。(bg) では Ω は一定)。
// ■ 1 ステップ(中点): 始めの値で Θ・ω̇・Q̇ を数え、半ステップの状態で作り直して、ŝ は Rodrigues の回転・ω_I と Q と L_o は中点の率で進める。
//   Θ = ŝ × τ ÷ L(EQ-23 の Ω_prec = L × τ ÷ abs(L)² と同じ —— 零試験)・L = I ω_L ŝ・ω_L = ω_I + ŝ·Ω・ω_T = ω_L(自転速度の読み (S1))。
//   τ は〔第347便h〕の向きの読み: (g2−) τ = L × Ω⊥ の向き(主の読み —— 原仮定者の回答(2026-11-25)の「こまの式」)・(g2+)・(g3) k_g・k_d。
//   大きさ = I × abs(ω_T) × abs(Ω⊥)(〔第350便c〕の torqueMag)。
// ■ 動かなかった分(〔第347便h〕の P = (1 − f) I ω abs(Ω⊥)² —— 動いた割合 f 0 = 〔第350便d〕の供給と同じ置き方): 行き先 (heat) 全部熱/(inertial) 全部を慣性回転へ
//   (I ω dω/dt = P —— 自転の速さの大きさが増す向き)。供給 P の出どころは場(背景の側)—— 帳簿は 供給 = 回転のエネルギーの増し分 + 熱。
// ■ 診断の列: 始めの姿勢で EQ-23 を当てた率(方位の率・傾きの率・ω̇・P)× 時間(線形に延ばす —— 状態を変えない)。
// ■ 言わないこと: ジャイロトルクを採る・採らない、歳差の大きさ・向き・熱の出どころの答えである、とは書かない。この步の形・この入力・このノブでは、の表。
//   観測の数は固定の比べる列(第330便a の lib の値 —— 文献の値・未照合)。
import * as L350 from './lib-w350c-gyrostep.mjs';
import * as G3 from './lib-w348h-axisgeo3.mjs';
import * as C from './lib-w348c-axisbalance.mjs';
import * as E from './lib-w347e-spintorque.mjs';
import * as F from './lib-w341f-gyroheat.mjs';
import { gyroResponse } from './lib-w330b-dragweight.mjs';

export const LIB_VERSION = 'w359c-gyroadopt-lib-1';
const fin = (x) => typeof x === 'number' && Number.isFinite(x);
const D2R = Math.PI / 180, YR = 365.25 * 86400, AS = 180 * 3600 / Math.PI;

/* ───────── 宣言 ───────── */
export const DECL = Object.freeze({
  /** 向きの読み(〔第350便c〕の DECL.reads の部分 —— (g1) は トルク無しなので外す)。主の読みは (g2m) */
  reads: Object.freeze([
    Object.freeze({ id: 'g2m', kg: 0, kd: 0 }), Object.freeze({ id: 'g2p', kg: 0, kd: 0 }),
    Object.freeze({ id: 'g3a', kg: 0, kd: 1 }), Object.freeze({ id: 'g3b', kg: 1, kd: 0.1 })]),
  mainRead: 'g2m',
  dests: Object.freeze(['heat', 'inertial']),
  reacts: Object.freeze(['bg', 'orb']),
  /** 動いた割合 f(〔第347便h〕のノブ —— 0 = 〔第350便d〕の供給の置き方) */
  f: 0,
  /** 窓 = 診断の歳差の周期 2π ÷ abs(Ω) の 1 倍・刻みの数 N と 2N(刻み h と h/2) */
  windowPeriods: 1, nSteps: Object.freeze([2000, 4000]),
  /** 天体 4 組・主の組・候補(〔第350便c〕と同じ) */
  bodies: L350.DECL.bodies, bodyCombo: L350.DECL.bodyCombo, cands: L350.DECL.cands,
  judge: '丸めの床: 打ち消しで 0 になる量は尺度の 1e-12 倍以下を 0 と書く・差の葉は 1e-9 の絶対の桁で持つ(器の側)',
});

/* ───────── 小さな道具(〔第350便c〕と同じ形)───────── */
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a) => Math.hypot(a[0], a[1], a[2]);
const scl = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const unit = (a) => { const m = nrm(a); return m > 0 ? scl(a, 1 / m) : [0, 0, 0]; };
const isVec = (a) => Array.isArray(a) && a.length === 3 && a.every(fin);
const angDeg = (a, b) => Math.atan2(nrm(crs(a, b)), dot(a, b)) / D2R;
const perpPair = (a) => { const t = Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], e2 = unit(crs(a, t)), e3 = crs(a, e2); return [e2, e3]; };
export const rodrigues = L350.rodrigues;
/** a を b へ運ぶ最小の回転(軸 a × b)を v に当てる */
function carry(v, a, b) { const ax = crs(a, b), s = nrm(ax), c = dot(a, b); if (!(s > 0)) return v.slice(); return rodrigues(v, ax, Math.atan2(s, c)); }
const readOf = (id) => { const r = DECL.reads.find((x) => x.id === id); if (!r) throw new RangeError('gyroadopt: 向きの読みは ' + DECL.reads.map((x) => x.id).join('・')); return r; };

/* ───────── トルクと Θ(〔第347便h〕〔第350便c〕の向きの読み)───────── */
/** τ(I・ω_T・ŝ・Ω)。(g2p) τ = Ω⊥ × L の向き・(g2m) τ = L × Ω⊥ の向き・(g3) τ = I ω_T (k_g Ω⊥ × ŝ + k_d Ω⊥) */
export function torqueVec(read, s, Om, wT, I) {
  const r = readOf(read), perp = sub(Om, scl(s, dot(s, Om)));
  if (read === 'g2p') return scl(crs(perp, s), I * wT);
  if (read === 'g2m') return scl(crs(perp, s), -I * wT);
  return scl(add(scl(crs(perp, s), r.kg), scl(perp, r.kd)), I * wT);
}
/** 軸の角速度 Θ = ŝ × τ ÷ L(L = I ω_L)—— L × τ ÷ abs(L)² と同じ(EQ-23) */
export function thetaVec(s, tau, I, wL) { if (!(wL !== 0)) return [0, 0, 0]; return scl(crs(s, tau), 1 / (I * wL)); }

/* ───────── 天体 4 組の入力(〔第350便c〕の bodyRows と同じ式 —— ベクトルを持つ)───────── */
export function bodyInputs(T1 = E.t1Table(), GEO = E.geometry()) {
  const out = [], combo = G3.DECL.combos.find((c) => c.id === DECL.bodyCombo), FB = F.bodyRows();
  for (const [id, src] of DECL.bodies) {
    const key = id + '|' + src, R = G3.pairRot3(T1, GEO, id, src, combo), r2 = T1.find((r) => r.id === id && r.src === src && r.mag === 'm2');
    const sAx = unit(GEO[key].w), nAx = unit(GEO[key].n), fb = FB.find((b) => b.id === id);
    const mu = fb.M * fb.Mp / (fb.M + fb.Mp), Lorb = mu * fb.n * fb.a * fb.a * Math.sqrt(1 - (fb.e || 0) ** 2);   // 軌道の角運動量(2 体の換算質量 —— 宣言の入力)
    for (const cand of DECL.cands) for (const sum of (R.P ? ['W1P', 'W1'] : ['W1'])) {
      const CC = C.composeAll(R.G[cand], R.S[cand], R.P ? R.P[cand] : null), Om = (sum === 'W1P' ? CC.W1P.vec : CC.W1.vec).slice();
      out.push({ id, src, cand, sum, Om, s0: sAx, n0: nAx, I: r2.I, w: r2.omega, Lorb, LspinOverLorb: r2.I * Math.abs(r2.omega) / Lorb });
    }
  }
  return out;
}

/* ───────── 診断の列(EQ-23 を始めの姿勢に当てるだけ)───────── */
export function diagnose(inp, read, dest, T) {
  const { Om, s0: s, I, w } = inp, wD = dot(s, Om), wL = w + wD, wT = wL, perp = sub(Om, scl(s, wD)), pm = nrm(perp), oh = unit(Om);
  const tau = torqueVec(read, s, Om, wT, I), Lv = scl(s, I * wL), G = gyroResponse(Lv, tau), Th = G.precession || [0, 0, 0];
  const sdot = crs(Th, s), th = angDeg(s, Om) * D2R, sn = Math.sin(th);
  const phi = sn > 0 ? unit(crs(oh, s)) : [0, 0, 0];
  const precRate = sn > 0 ? dot(sdot, phi) / sn : 0, tiltRate = sn > 0 ? -dot(sdot, oh) / sn : 0;   // 方位の率(Ω のまわり)・Ω とのなす角の率 [rad/s]
  const P = (1 - DECL.f) * I * Math.abs(wT) * pm * pm, wdot = dest === 'inertial' ? Math.sign(w || 1) * P / (I * Math.abs(w)) : 0;
  return { precRate, tiltRate, P, wdot, torque: L350.torqueMag({ I, wT, omPerp: pm }), thetaVsEq23: nrm(sub(Th, thetaVec(s, tau, I, wL))) / Math.max(nrm(Th), 1e-300),
    T, dPhi: precRate * T, dTh: tiltRate * T, Q: dest === 'heat' ? P * T : 0, dW: wdot * T };
}

/* ───────── 積分の列(状態に返す)───────── */
/** o: { read, dest, react: bg|orb, T, N, mut: null|'orbSign'|'twice' } —— inp は bodyInputs の 1 行か、無次元の入力 {Om, s0, n0, I, w, Lorb} */
export function integrate(inp, o) {
  const { read = DECL.mainRead, dest = 'heat', react = 'bg', T, N, mut = null } = o;
  if (!DECL.dests.includes(dest) || !DECL.reacts.includes(react)) throw new RangeError('integrate: 行き先は heat・inertial・反作用は bg・orb');
  readOf(read);
  if (!(fin(T) && T > 0 && Number.isInteger(N) && N > 0 && isVec(inp.Om) && isVec(inp.s0) && nrm(inp.s0) > 0 && fin(inp.I) && inp.I > 0 && fin(inp.w))) throw new RangeError('integrate: T・N・入力');
  const I = inp.I, dt = T / N, Om0 = inp.Om.slice(), n0 = unit(inp.n0 || [0, 0, 1]), oh0 = unit(Om0);
  let s = unit(inp.s0), wI = inp.w, dWacc = 0, Q = 0, sup = 0, Lo = scl(n0, inp.Lorb || 0);   // dWacc = 慣性回転の増し分の和(ω に足すと丸めで消える桁を別に持つ)
  const omOf = (LoV) => (react === 'orb' && nrm(LoV) > 0 ? carry(Om0, n0, unit(LoV)) : Om0);
  const rates = (sV, wV, LoV) => {
    const Om = omOf(LoV), wD = dot(sV, Om), wL = wV + wD, wT = wL, perp = sub(Om, scl(sV, wD)), pm = nrm(perp);
    const tau = torqueVec(read, sV, Om, wT, I), Th = thetaVec(sV, tau, I, wL), P = (1 - DECL.f) * I * Math.abs(wT) * pm * pm;
    const wdot = dest === 'inertial' ? Math.sign(wV || 1) * P / (I * Math.abs(wV)) : 0, qdot = dest === 'heat' ? P : 0;
    const dLs = add(scl(sV, I * wdot), scl(crs(Th, sV), I * wV));   // dL_spin/dt(慣性回転の角運動量 I ω_I ŝ の変化)
    return { Th, wdot: mut === 'twice' ? Math.sign(wV || 1) * P / (I * Math.abs(wV)) : wdot, qdot, P, dLo: react === 'orb' ? scl(dLs, mut === 'orbSign' ? 1 : -1) : [0, 0, 0], Om };
  };
  const [px, py] = perpPair(oh0); let az = Math.atan2(dot(s, py), dot(s, px)), turns = 0;
  const Ls0 = scl(s, I * wI), J0 = add(Ls0, Lo), th0 = angDeg(s, Om0);
  for (let k = 0; k < N; k++) {
    const a = rates(s, wI, Lo), sm = rodrigues(s, a.Th, nrm(a.Th) * dt / 2), wm = wI + a.wdot * dt / 2, Lom = add(Lo, scl(a.dLo, dt / 2));
    const b = rates(sm, wm, Lom);
    s = rodrigues(s, b.Th, nrm(b.Th) * dt); dWacc += b.wdot * dt; wI = inp.w + dWacc; Q += b.qdot * dt; sup += b.P * dt; Lo = add(Lo, scl(b.dLo, dt));
    const ang = Math.atan2(dot(s, py), dot(s, px)); let da = ang - az; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; turns += da; az = ang;
  }
  const Ls = scl(s, I * wI), J = add(Ls, Lo), OmE = omOf(Lo), dE = 0.5 * I * (2 * inp.w + dWacc) * dWacc;   // 回転のエネルギーの増し分(差を取らずに積から)
  // 角運動量の帳簿: (bg) は −ΔL_s を背景が受け取る宣言(帳簿は定義で閉じる —— 残りは null)・(orb) は自転 + 軌道の和の残り
  return { read, dest, react, T, N, sEnd: s, wEnd: wI, dPhi: turns, precRate: turns / T, dTh: (angDeg(s, OmE) - th0) * D2R, dW: dWacc, Q, supply: sup,
    eResid: dE + Q - sup, eScale: Math.max(sup, 1e-300), lResid: react === 'orb' ? nrm(sub(J, J0)) : null, lScale: nrm(Ls0), dLs: nrm(sub(Ls, Ls0)),
    nMovedDeg: react === 'orb' && nrm(Lo) > 0 ? angDeg(unit(Lo), n0) : 0, omMovedDeg: angDeg(OmE, Om0), dLoRel: inp.Lorb ? (nrm(Lo) - inp.Lorb) / inp.Lorb : 0 };
}

/* ───────── 表 (ii) 診断の列と積分の列の比べ ───────── */
const rel = (a, b) => (b !== 0 ? a / b : null);
export function compareRows(INP = bodyInputs()) {
  const out = [];
  for (const inp of INP) {
    const m = nrm(inp.Om), T = DECL.windowPeriods * 2 * Math.PI / m;
    for (const rd of DECL.reads) for (const dest of DECL.dests) {
      const dg = diagnose(inp, rd.id, dest, T), hasPrec = rd.kd === 0 || rd.kg > 0, hasTilt = rd.kd > 0;
      for (const react of DECL.reacts) {
        const [h1, h2] = DECL.nSteps.map((N) => integrate(inp, { read: rd.id, dest, react, T, N }));
        out.push({ id: inp.id, src: inp.src, cand: inp.cand, sum: inp.sum, read: rd.id, dest, react, Tyr: T / YR, LspinOverLorb: inp.LspinOverLorb,
          thetaDeg: angDeg(inp.s0, inp.Om),
          diag: { precAsYr: dg.precRate * YR * AS, dThDeg: dg.dTh / D2R, dWrel: dg.dW / inp.w, Q: dg.Q, P: dg.P, torque: dg.torque, eq23: dg.thetaVsEq23 },
          integ: { precAsYr: h2.precRate * YR * AS, dThDeg: h2.dTh / D2R, dWrel: h2.dW / inp.w, Q: h2.Q, supply: h2.supply, eResidRel: h2.eResid / h2.eScale, lResidRel: h2.lResid === null ? null : h2.lResid / h2.lScale,
            dLsRel: h2.dLs / h2.lScale, nMovedDeg: h2.nMovedDeg, omMovedDeg: h2.omMovedDeg, dLoRel: h2.dLoRel },
          // 比は、その読みで在る量だけ(歳差の無い (g3a) の方位の率・起こす項の無い (g2±) の角の変化は、どちらも刻みの残りどうしの比になるので null)
          ratio: { prec: hasPrec ? rel(h2.precRate, dg.precRate) : null, dTh: hasTilt ? rel(h2.dTh, dg.dTh) : null, dW: rel(h2.dW, dg.dW), Q: rel(h2.Q, dg.Q), supply: rel(h2.supply, dg.P * T) },
          step: { prec: hasPrec ? rel(h1.precRate - h2.precRate, h2.precRate) : null, dTh: hasTilt ? rel(h1.dTh - h2.dTh, h2.dTh) : null, Q: rel(h1.Q - h2.Q, h2.Q), dW: rel(h1.dW - h2.dW, h2.dW),
            eResid: [h1.eResid / h1.eScale, h2.eResid / h2.eScale], lResid: h2.lResid === null ? null : [h1.lResid / h1.lScale, h2.lResid / h2.lScale] } });
      }
    }
  }
  return out;
}

/* ───────── 零試験・変異 ───────── */
export function pureScenes() {
  const nd = { Om: [0, 0, 1], s0: [Math.sin(40 * D2R), 0, Math.cos(40 * D2R)], n0: [0, 0, 1], I: 1, w: 10, Lorb: 50 };
  // (1) トルク 0(場 0)で何も動かない
  const z = integrate({ ...nd, Om: [0, 0, 0] }, { read: 'g2m', dest: 'inertial', react: 'orb', T: 10, N: 200 });
  const zero = { sMoved: angDeg(z.sEnd, nd.s0), dW: z.dW, Q: z.Q, lResid: z.lResid, nMoved: z.nMovedDeg };
  // (2) 直交成分 0(ŝ ∥ Ω)でジャイロの分が 0
  const pz = DECL.reads.map((rd) => { const R = integrate({ ...nd, s0: [0, 0, 1] }, { read: rd.id, dest: 'inertial', react: 'orb', T: 10, N: 200 }); return Math.max(angDeg(R.sEnd, [0, 0, 1]), Math.abs(R.dW), R.supply, R.lResid); });
  // (3) 〔第350便c〕の天体の表と同じ入力で同じ数(歳差の率・周期・角・トルク)
  const INP = bodyInputs(), B350 = L350.bodyRows();
  const vs350 = INP.map((inp) => { const b = B350.find((r) => r.id === inp.id && r.src === inp.src && r.cand === inp.cand && r.sum === inp.sum), m = nrm(inp.Om), dg = diagnose(inp, 'g2p', 'heat', 1);
    return Math.max(Math.abs(m * YR / b.magYr - 1), Math.abs(angDeg(inp.s0, inp.Om) - b.thetaDeg) / 180, Math.abs(dg.torque / b.torque - 1), Math.abs(dg.precRate * YR * AS / b.precAsYr - 1)); });
  // (4) 〔第350便c〕の步(stepGyro —— 中点・(S1)・Ω 一定)と、反作用 (bg)・行き先 heat の積分が同じ軌跡
  const vsStep = ['g2p', 'g2m', 'g3a', 'g3b'].map((rd) => { const A = L350.stepGyro({ read: rd, wRead: 'S1', integ: 'mid', wI0: 10 }), Bq = integrate(nd, { read: rd, dest: 'heat', react: 'bg', T: L350.DECL.T, N: Math.round(L350.DECL.T / L350.DECL.dt0) });
    return { read: rd, sDiff: nrm(sub(A.sEnd, Bq.sEnd)), rateDiff: Math.abs(A.precRate - Bq.precRate) }; });
  // (5) EQ-23(gyroResponse)の Ω_prec と Θ = ŝ × τ ÷ L が同じ
  const eq23 = Math.max(...INP.flatMap((inp) => DECL.reads.map((rd) => diagnose(inp, rd.id, 'heat', 1).thetaVsEq23)));
  // (6) 閉じた形: (g3a) Ω 一定・(bg) —— tan(θ/2) = tan(θ₀/2) e^(−k_d abs(Ω) t)(ω_T = ω_L)・刻みの次数
  const cf = (t) => 2 * Math.atan(Math.tan(20 * D2R) * Math.exp(-t)) / D2R;
  const ord = [100, 200, 400].map((N) => Math.abs(angDeg(integrate(nd, { read: 'g3a', dest: 'heat', react: 'bg', T: 3, N }).sEnd, nd.Om) - cf(3)));
  // (7) 帳簿: 反作用 (orb) の角運動量の残り・(inertial) のエネルギーの残り(刻みで減る)・変異で落ちる
  const okL = integrate(nd, { read: 'g3b', dest: 'inertial', react: 'orb', T: 10, N: 2000 }), mutL = integrate(nd, { read: 'g3b', dest: 'inertial', react: 'orb', T: 10, N: 2000, mut: 'orbSign' });
  const okE = integrate(nd, { read: 'g3b', dest: 'inertial', react: 'bg', T: 10, N: 2000 }), mutE = integrate(nd, { read: 'g3b', dest: 'heat', react: 'bg', T: 10, N: 2000, mut: 'twice' });
  // (8) 向き: (g2m) と (g2p) の方位の率が逆の符号・同じ大きさ(診断も積分も)
  const dm = integrate(nd, { read: 'g2m', T: 10, N: 400 }), dp = integrate(nd, { read: 'g2p', T: 10, N: 400 });
  const rej = [() => integrate(nd, { read: 'g1', T: 1, N: 1 }), () => integrate(nd, { dest: 'x', T: 1, N: 1 }), () => integrate(nd, { react: 'x', T: 1, N: 1 }), () => integrate(nd, { T: 0, N: 1 }), () => integrate({ ...nd, I: 0 }, { T: 1, N: 1 })]
    .map((fn) => { try { fn(); return false; } catch (e) { return e instanceof RangeError; } });
  return { zero, perpZero: Math.max(...pz), vs350: Math.max(...vs350), vsStep, eq23, closed: { err: ord, order: [Math.log2(ord[0] / ord[1]), Math.log2(ord[1] / ord[2])] },
    ledger: { lOk: okL.lResid / okL.lScale, lMut: mutL.lResid / mutL.lScale, eOk: okE.eResid / okE.eScale, eMut: mutE.eResid / mutE.eScale }, sense: { m: dm.precRate, p: dp.precRate }, rejects: rej };
}
export function pureGates(S) {
  return {
    zeroTorque: S.zero.sMoved < 1e-12 && S.zero.dW === 0 && S.zero.Q === 0 && S.zero.lResid === 0 && S.zero.nMoved === 0,
    perpZero: S.perpZero < 1e-12,
    same350c: S.vs350 < 1e-9,
    sameStep350c: S.vsStep.every((r) => r.sDiff < 1e-12 && r.rateDiff < 1e-12),
    eq23: S.eq23 < 1e-12,
    closedOrder: S.closed.order.every((x) => x > 1.8 && x < 2.2),
    ledgerL: S.ledger.lOk < 1e-5 && S.ledger.lMut > 1e-2,
    ledgerE: Math.abs(S.ledger.eOk) < 1e-6 && Math.abs(S.ledger.eMut) > 0.5,
    sense: S.sense.m < 0 && S.sense.p > 0 && Math.abs(S.sense.m + S.sense.p) < 1e-12,
    rejects: S.rejects.length === 5 && S.rejects.every(Boolean),
  };
}
