// 第358便u(前倒し —— 探索の第 3 ラウンドの版): **気体の圧力を、スピンと引きずりから数える —— 純関数の lib**
//   第 2 ラウンドの lib(tests/lib-w358v-vbox2.mjs)・第 1 ラウンドの lib(tests/lib-w358w-vbox.mjs)・第356便i の lib・第358便x の lib を import して口を借り、本文は変えない。
//   足りない口だけをここに置き、同じ入力で既存の数と同じになる零試験を置く(u1〜u6)。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の文(2026-11-26)「圧力: 天体と異なり、気体の粒子は自転軸が容易に変化する。自転軸の向きの組み合わせから、平均的な反発力を計算する。反発力と密度に応じた力が「圧力」」
//   「摩擦熱: …非常に近い距離で動く事で強烈な軸引きずりを起こす。…」「熱エネルギーが平衡になるには、スピンの伝達による収支が揃う必要がある」(引用の中の語はそのまま)。
//
// ■ 口(どれも「候補」):
//   (1) σ の表: 近づく 2 粒(第 2 ラウンドの pairRun をそのまま —— 狙い b・近づく速さ V・スピン s・自分の重み B を振る)の、向きで平均した最も近い距離。
//   (2) 壁の箱 simWB: 第358便x の simWallX と同じ手順・同じ演算の順に、スピンの大きさを慣性の温度と別に置く口(Ts —— Ts = Ttr で simWallX と bit で同じ・零試験 u1)と、
//       壁の近くの密度の帯を足す。周期の箱 simPB: 第356便i の simulatePBC と同じ手順(Ts = T で bit で同じ・零試験 u2)に、対の距離の分布 g(r) を足す。
//   (3) 摩擦の口(運動 → スピン): 受け手 i に、相手 j との相対の並進が課す回転(軸引きずりの差分の形 —— 第 1 ラウンドの axialOmega の並進の項だけ・面の点の重みは ε_a = R で軟らげる)
//       Ω_ij = û_ij × (v_j − v_i) [w((R − d)² + ε_a²) − w((R + d)² + ε_a²)] ÷ (2R W_i)(û = 受け手から源への向き・d = 距離)。Ω_i = Σ_j Ω_ij(零試験 u3 で axialOmega と同じ)。
//       仕事率 P_i = k_f I max(ω_i, abs(Ω_i)) abs(Ω⊥,i)²(第 2 ラウンドの摩擦の層・R-a と同じ形)を受け手のスピンへ足し、同じ分を、対 (i, j) の相対の運動エネルギー
//       K_ij = ¼ m abs(v_i − v_j)² から、分け前 c_ij = abs(Ω_ij)² ÷ Σ_k abs(Ω_ik)² で引く(対の重心の速さは保つ —— 運動量は保たれる)。
//   (4) 比べる列(スピン → 運動 —— 原文の形ではない): 第 2 ラウンドの gyroStep2 の G2(第 1 ラウンドの口: Ω-b・F-n・S-self・反作用なし)。
//   (5) 伝達の則の 3 通り(慣性モーメントの入り方): 受け取り P_i = k_c J_i ω_i abs(Ω⊥,i)²・J_i = (i) I_i(第 2 ラウンドの C-a)/(ii) I₀(定数)/(iii) Σ_j a_ij I_j(a_ij = abs(Ω_ij)² の分け前 —— 源の I)。
//       払いは源から('src' —— c_ij = Ω_ij·Ω⊥,i ÷ abs(Ω⊥,i)²)。課す回転は (Ω-b) の閉じた形(n 2・ε 0・(S1) だけ): Ω_ij = (s_j·r̂) r̂ ÷ (r² W_i)(r = p_i − p_j —— 零試験 u4 で curlOmega と 1e-6 の内)。
// 記号: I₀ = ½ m R² = 0.125・E_s = ½ I abs(s)²(粒 1 つあたり)・T_k = m ⟨v²⟩ ÷ 3(慣性の運動の温度)・s₀(T) = √(3T ÷ I)。
export const LIB_VERSION = 'w358u-vbox3-lib-2';   // lib-2: 和の形・距離に反比例の口(dragSumS1・wRefSum・零試験 u7)を足した —— 既定の口の数は lib-1 と同じ
import * as W2 from './lib-w358v-vbox2.mjs';
import * as V from './lib-w358w-vbox.mjs';
import * as X from './lib-w358x-pcols.mjs';
import * as Li from './lib-w356i-dragbox.mjs';
import * as D from './lib-w356d-drageos.mjs';
import * as H from './lib-w355g-heat3d.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

const I0 = D.DECL.I;
export const DECL = Object.freeze({ h: 0.02, R: 0.5, I: I0, rhoRef: 0.08, s0: D.s0Of(1), seedK: Object.freeze([0, 1, 2, 3, 4, 5]) });
export const spread = V.spread, logSlope = W2.logSlope, fit2 = V.fit2;

/* ───────── (1) σ の表 ───────── */
/** 向きで平均した最も近い距離。o: { b, V, s, n(向きの数), D0(初めの距離), dt, prec, selfW, cD } */
export function sigmaPair(o) {
  const c = Object.assign({ b: 1, V: 1, s: DECL.s0, n: 200, D0: 10, dt: DECL.h, prec: null, cD: 1, rhoSelf: DECL.rhoRef }, o);
  const selfW = c.selfW == null ? selfWeightB(1, c.rhoSelf, 0, 2) : c.selfW;
  const d1 = W2.isoDirs(2000, 358811), d2 = W2.isoDirs(2000, 358813), steps = Math.round(2 * c.D0 / c.V / c.dt);
  let rmin = 0, rmin2 = 0, defl = 0; const all = [];
  for (let k = 0; k < c.n; k++) {
    const p = W2.pairRun([0, 0, 0], [c.D0, c.b, 0], [0, 0, 0], [-c.V, 0, 0], d1[k].map((t) => t * c.s), d2[k].map((t) => t * c.s), steps, c.dt, c.prec, c.Wref == null ? { selfW, cD: c.cD } : { selfW, cD: c.cD, nW: c.nW || 1, Wref: c.Wref });
    rmin += p.rmin; rmin2 += p.rmin * p.rmin; defl += p.defl; all.push(p.rmin);
  }
  all.sort((a, b) => a - b);
  return { b: c.b, V: c.V, s: c.s, sV: c.s / c.V, selfW, cD: c.cD, D0: c.D0, dt: c.dt, prec: c.prec, sigma: rmin / c.n, sigmaSd: Math.sqrt(Math.max(0, rmin2 / c.n - (rmin / c.n) ** 2)), q10: all[Math.floor(0.1 * c.n)], q50: all[Math.floor(0.5 * c.n)], q90: all[Math.floor(0.9 * c.n)], defl: defl / c.n };
}
/** 和の形(多粒子のスピンの近似の候補 —— 重みの和で割らない・n 1 で距離に反比例)の物差しの定数 W_ref(第 2 ラウンドの simV2 の 'sum' と同じ式 —— 密度 ρ_ref・粒 64 の一様な気体の分母) */
export function wRefSum(nW = 1, rhoRef = DECL.rhoRef, N = 64) { const RB = Math.cbrt(3 / (4 * Math.PI * rhoRef)), Lr = Math.cbrt(N / rhoRef); return selfWeightB(1, rhoRef, 0, nW) + (nW === 2 ? 4 * Math.PI * rhoRef * (Lr / 2 - RB) : 2 * Math.PI * rhoRef * ((Lr / 2) ** 2 - RB * RB)); }
/** 和の形の (S1) の引きずりの速さ(c_D 0 だけ —— 箱の候補の列): u_i = cS1 Σ_j w_ij s_j × (p_i − p_j) ÷ W_ref・w = 1/d^n(最近の像は Lp が有限のとき) */
export function dragSumS1(x, s, N, prm, u, Lp = Infinity) {
  const { cS1 = 1, nW = 1, Wref } = prm, per = Number.isFinite(Lp), iL = per ? 1 / Lp : 0; u.fill(0);
  for (let i = 0; i < N; i++) { let sx = 0, sy = 0, sz = 0;
    for (let j = 0; j < N; j++) { if (j === i) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2];
      if (per) { dx -= Lp * Math.round(dx * iL); dy -= Lp * Math.round(dy * iL); dz -= Lp * Math.round(dz * iL); }
      const q = dx * dx + dy * dy + dz * dz, w = nW === 1 ? 1 / Math.sqrt(q) : 1 / Math.pow(q, nW / 2), a = s[3 * j], b = s[3 * j + 1], c = s[3 * j + 2];
      sx += w * (b * dz - c * dy); sy += w * (c * dx - a * dz); sz += w * (a * dy - b * dx); }
    u[3 * i] = cS1 * sx / Wref; u[3 * i + 1] = cS1 * sy / Wref; u[3 * i + 2] = cS1 * sz / Wref; }
  return u;
}
/** σ の式の候補(2 粒の場の平面の回転の速さ abs(S) r w ÷ W が、近づく速さ V と等しくなる距離): B r² − (κ abs(S) ÷ V) r + 1 = 0 の大きい根(abs(S) の向きの平均 = (4/3) s・κ は当てはめの係数) */
export function sigmaModel(sV, B, kappa = 1) { const a = kappa * (4 / 3) * sV, disc = a * a - 4 * B; return disc > 0 ? (a + Math.sqrt(disc)) / (2 * B) : null; }

/* ───────── (2) 壁の箱(simWallX の写し + スピンの大きさの口 + 壁の近くの帯)───────── */
export function simWB(cfg) {
  const c = Object.assign({}, H.DECL, { cond: 'T', sKind: 'S1', spin: 1, k: 0, Mw: 0, epsW: X.DECL.wall.epsW, spinMode: 'rand', nve: false }, cfg);
  const Dm = 3, N = c.N, L = c.L, m = c.m, dt = c.dt;
  const { x, v, s } = Li.initState(N, L, c.Ttr, c.k, c.spin, c.spinMode);
  if (c.Ts != null && c.Ts !== c.Ttr) { const f = D.s0Of(c.Ts) / D.s0Of(c.Ttr); for (let i = 0; i < N * Dm; i++) s[i] *= f; }   // スピンの大きさを s₀(Ts) に(向きは同じ)
  const a = new Float64Array(N * Dm), u = new Float64Array(N * Dm), Tin = new Float64Array(N).fill(c.Tint);
  const P0 = D.condPrm(c.cond, c.sKind, c), selfW = selfWeightB(m, N / Math.pow(L, Dm), c.eps == null ? D.DECL.eps : c.eps, 2);
  const prm = { cD: P0.cD, cS1: P0.cS1, cS2: P0.cS2, nW: c.nW == null ? D.DECL.nW : c.nW, eps: c.eps == null ? D.DECL.eps : c.eps, selfW, m, R: c.R, q: c.q, kRep: c.kRep, tauS: D.DECL.tauS };
  const active = !!(prm.cD || prm.cS1 || prm.cS2), wall = c.Mw > 0 ? { Mw: c.Mw, epsW: c.epsW, L } : null;
  let wallNow = 0;
  const walls = () => {
    a.fill(0); wallNow = 0;
    for (let i = 0; i < N; i++) for (let ax = 0; ax < Dm; ax++) {
      const p = x[i * Dm + ax];
      if (p < 0) { const f = c.wallK * (-p); a[i * Dm + ax] += f / m; wallNow += f; }
      else if (p > L) { const f = c.wallK * (p - L); a[i * Dm + ax] -= f / m; wallNow += f; }
    }
  };
  const spinE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * I0 * s[i] * s[i]; return e; };
  const sum = (A) => { let t = 0; for (let i = 0; i < A.length; i++) t += A[i]; return t; };
  walls();
  const tint0 = sum(Tin), es0 = spinE();
  let wallSum = 0, ttrSum = 0, nMeas = 0, nEnter = 0, nearW = 0, midW = 0;
  const dNear = 1;
  const xs = new Float64Array(N * Dm);
  for (let st = 0; st < c.steps; st++) {
    const meas = st >= c.warm;
    if (meas) xs.set(x);
    for (let i = 0; i < N * Dm; i++) v[i] += 0.5 * dt * a[i];
    if (active) { if (c.Wref != null) dragSumS1(x, s, N, { cS1: prm.cS1, nW: c.nWs || 1, Wref: c.Wref }, u); else Li.dragVelP(x, v, s, N, prm, u, Infinity, wall); for (let i = 0; i < N * Dm; i++) x[i] += dt * (v[i] + u[i]); }
    else for (let i = 0; i < N * Dm; i++) x[i] += dt * v[i];
    if (meas) for (let i = 0; i < N * Dm; i++) {
      const p0 = xs[i], p1 = x[i];
      if (p0 >= 0 && p0 <= L && (p1 < 0 || p1 > L)) nEnter++;
      if (p1 >= 0 && p1 <= L) { if (p1 < dNear || p1 > L - dNear) nearW++; else if (p1 > 0.5 * L - dNear && p1 < 0.5 * L + dNear) midW++; }
    }
    walls();
    for (let i = 0; i < N * Dm; i++) v[i] += 0.5 * dt * a[i];
    if (c.Ttr > 0 && !c.nve) { if ((st + 1) % c.rescaleEvery === 0) { const t = H.kinT(v, N, Dm, m); if (t > 0) { const f = Math.sqrt(c.Ttr / t); for (let i = 0; i < N * Dm; i++) v[i] *= f; } } }
    if (st >= c.warm) { wallSum += wallNow; ttrSum += H.kinT(v, N, Dm, m); nMeas++; }
  }
  const area = 2 * Dm * Math.pow(L, Dm - 1), Vol = Math.pow(L, Dm), tMeas = nMeas * dt, P = wallSum / nMeas / area, Ttr = ttrSum / nMeas;
  return { N, L, rho: N / Vol, P, Pkin: N * Ttr / Vol, ratio: P / (N * Ttr / Vol), Ttr, Ts: c.Ts == null ? c.Ttr : c.Ts, rateEnter: nEnter / (tMeas * area), impulsePer: nEnter > 0 ? wallSum * dt / nEnter : 0,
    nearMid: midW > 0 ? (nearW / 2) / midW : null, tint0, tint1: sum(Tin), es0, es1: spinE() };
}

/* ───────── 周期の箱(simulatePBC の写し + スピンの大きさの口 + g(r))───────── */
export function simPB(cfg) {
  const c = Object.assign({ cond: 'T', sKind: 'S1', spin: 1, k: 0, steps: Li.DECL.steps, warm: Li.DECL.warm, dt: Li.DECL.h, nPlane: Li.DECL.nPlane, spinMode: 'rand', gEvery: 10, gMax: 4, gBin: 0.1 }, cfg);
  const N = c.N, L = c.L, m = H.DECL.m, dt = c.dt, Dm = 3;
  const { x, v, s } = Li.initState(N, L, c.T, c.k, c.spin, c.spinMode);
  if (c.Ts != null && c.Ts !== c.T) { const f = D.s0Of(c.Ts) / D.s0Of(c.T); for (let i = 0; i < N * Dm; i++) s[i] *= f; }
  const u = new Float64Array(N * Dm);
  const P0 = D.condPrm(c.cond, c.sKind, c), rho = N / (L * L * L);
  const prm = { cD: P0.cD, cS1: P0.cS1, cS2: P0.cS2, nW: c.nW == null ? D.DECL.nW : c.nW, eps: c.eps == null ? D.DECL.eps : c.eps, selfW: selfWeightB(m, rho, c.eps == null ? D.DECL.eps : c.eps, 2), m, R: H.DECL.R, q: H.DECL.q, kRep: H.DECL.kRep, tauS: D.DECL.tauS };
  const active = !!(prm.cD || prm.cS1 || prm.cS2), Ls = L / c.nPlane;
  const KE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * m * v[i] * v[i]; return e; };
  const spinE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * I0 * s[i] * s[i]; return e; };
  const ke0 = KE(), es0 = spinE();
  const cell = (p) => Math.floor(p / Ls - 0.5);
  let flux = 0, fluxS = 0, nMeas = 0, nG = 0;
  const nb = Math.round(c.gMax / c.gBin), gH = new Float64Array(nb), xs = new Float64Array(N * Dm);
  for (let st = 0; st < c.steps; st++) {
    if (active) { if (c.Wref != null) dragSumS1(x, s, N, { cS1: prm.cS1, nW: c.nWs || 1, Wref: c.Wref }, u, L); else Li.dragVelP(x, v, s, N, prm, u, L); }
    const meas = st >= c.warm;
    if (meas) xs.set(x);
    if (active) for (let i = 0; i < N * Dm; i++) x[i] += dt * (v[i] + u[i]);
    else for (let i = 0; i < N * Dm; i++) x[i] += dt * v[i];
    if (meas) {
      nMeas++;
      for (let i = 0; i < N * Dm; i++) { const n = cell(x[i]) - cell(xs[i]); if (n !== 0) { flux += Math.abs(n) * m * Math.abs(v[i]); fluxS += n * m * v[i]; } }
      if ((st - c.warm) % c.gEvery === 0) { nG++;
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { let dd = 0; for (let ax = 0; ax < Dm; ax++) { let t = x[3 * i + ax] - x[3 * j + ax]; t -= L * Math.round(t / L); dd += t * t; } const r = Math.sqrt(dd), b = Math.floor(r / c.gBin); if (b < nb) gH[b] += 2; } }
    }
  }
  const tMeas = nMeas * dt, A = c.nPlane * L * L * Dm, Vol = L * L * L, Pkin = N * H.kinT(v, N, Dm, m) / Vol;
  const g = Array.from(gH, (t, b) => { const r0 = b * c.gBin, r1 = r0 + c.gBin, shell = 4 / 3 * Math.PI * (r1 ** 3 - r0 ** 3); return t / (nG * N * rho * shell); });
  return { N, L, rho, T: c.T, Ts: c.Ts == null ? c.T : c.Ts, k: c.k, P: flux / (tMeas * A), Psigned: fluxS / (tMeas * A), Pkin, ratio: fluxS / (tMeas * A) / Pkin, ratioAbs: flux / (tMeas * A) / Pkin, g, gBin: c.gBin, ke0, ke1: KE(), es0, es1: spinE() };
}

/* ───────── (3) 摩擦の口(運動 → スピン)と比べる列(スピン → 運動)の気体の箱 ───────── */
const wt2 = (qq) => 1 / qq;   // n 2 の重み(m 1)
/** 源ごとの摩擦の回転 Ω_ij(並進の差分の項だけ・C = v —— 慣性の速さの読み)。out[i] に Σ_j、part を渡すと part[i*N + j] に 3 成分 */
export function frictionOmega(g, prm, Wi, R, out, part) {
  const N = g.N, x = g.x, v = g.v, L = prm.L, iL = 1 / L, epsA = prm.epsA == null ? Math.max(prm.eps || 0, R) : prm.epsA, e2 = epsA * epsA;
  out.fill(0);
  for (let i = 0; i < N; i++) {
    let ox = 0, oy = 0, oz = 0; const f = 1 / (2 * R * Wi[i]);
    for (let j = 0; j < N; j++) {
      if (j === i) { if (part) { part[3 * (i * N + j)] = 0; part[3 * (i * N + j) + 1] = 0; part[3 * (i * N + j) + 2] = 0; } continue; }
      let rx = x[3 * j] - x[3 * i], ry = x[3 * j + 1] - x[3 * i + 1], rz = x[3 * j + 2] - x[3 * i + 2];
      if (prm.perX) rx -= L * Math.round(rx * iL); ry -= L * Math.round(ry * iL); rz -= L * Math.round(rz * iL);
      const d = Math.hypot(rx, ry, rz); if (!(d > 1e-12)) continue;
      const ux = rx / d, uy = ry / d, uz = rz / d, l1 = R - d, l2 = -R - d, dw = wt2(l1 * l1 + e2) - wt2(l2 * l2 + e2);
      const cx = (v[3 * j] - v[3 * i]) * dw, cy = (v[3 * j + 1] - v[3 * i + 1]) * dw, cz = (v[3 * j + 2] - v[3 * i + 2]) * dw;
      const qx = (uy * cz - uz * cy) * f, qy = (uz * cx - ux * cz) * f, qz = (ux * cy - uy * cx) * f;
      ox += qx; oy += qy; oz += qz;
      if (part) { part[3 * (i * N + j)] = qx; part[3 * (i * N + j) + 1] = qy; part[3 * (i * N + j) + 2] = qz; }
    }
    out[3 * i] = ox; out[3 * i + 1] = oy; out[3 * i + 2] = oz;
  }
  return out;
}
/** 摩擦の步: 受け手のスピンへ P_i h を足し、対の相対の運動から分け前で引く。acc.fric に積む(実際に引けた分) */
export function frictionStep(g, prm, kf, dt, R, acc) {
  const N = g.N, v = g.v, s = g.s, Wi = V.weightsW(g, null, prm), om = new Float64Array(3 * N), part = new Float64Array(3 * N * N);
  frictionOmega(g, prm, Wi, R, om, part);
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    const sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2], w = Math.hypot(sx, sy, sz);
    let hx, hy, hz, pp; if (w > 0) { hx = sx / w; hy = sy / w; hz = sz / w; const par = hx * Ox + hy * Oy + hz * Oz; pp = Om * Om - par * par; } else { hx = Ox / Om; hy = Oy / Om; hz = Oz / Om; pp = Om * Om; }
    if (!(pp > 0)) continue;
    const Ph = kf * I0 * Math.max(w, Om) * pp * dt;
    let sw = 0; for (let j = 0; j < N; j++) { const q = 3 * (i * N + j); sw += part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2; }
    let got = 0;
    for (let j = 0; j < N; j++) { if (j === i) continue; const q = 3 * (i * N + j), cij = (part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2) / sw; if (!(cij > 0)) continue;
      const dx = v[3 * i] - v[3 * j], dy = v[3 * i + 1] - v[3 * j + 1], dz = v[3 * i + 2] - v[3 * j + 2], Kij = 0.25 * (dx * dx + dy * dy + dz * dz);
      let dE = Ph * cij; if (dE > Kij) dE = Kij; if (!(dE > 0)) continue;
      const f = Math.sqrt(Math.max(0, 1 - dE / Kij)), cxm = 0.5 * (v[3 * i] + v[3 * j]), cym = 0.5 * (v[3 * i + 1] + v[3 * j + 1]), czm = 0.5 * (v[3 * i + 2] + v[3 * j + 2]);
      v[3 * i] = cxm + 0.5 * dx * f; v[3 * i + 1] = cym + 0.5 * dy * f; v[3 * i + 2] = czm + 0.5 * dz * f; v[3 * j] = cxm - 0.5 * dx * f; v[3 * j + 1] = cym - 0.5 * dy * f; v[3 * j + 2] = czm - 0.5 * dz * f;
      got += dE; }
    const s1 = Math.sqrt(w * w + 2 * got / I0); s[3 * i] = hx * s1; s[3 * i + 1] = hy * s1; s[3 * i + 2] = hz * s1; acc.fric += got;
  }
}
/**
 * 気体の箱(周期・慣性の運動 + スピン・位置は (S1) の引きずりで進む)。cfg: { N, rho, T, Ts, k, steps, dt, every, kf(摩擦 —— 0 で無し), gyro(null | { kG } —— スピン → 運動の比べる列 G2),
 *   prec(真で自転軸を (Ω-b) のまわりに歳差 —— G2 の中の歳差と同じ形), cD(位置の引きずりの D の項 —— 既定 0), cS1 }
 * 戻り: 時間の列 [時刻, T_k, E_s(粒 1 つあたり)] と帳簿(摩擦で移った分・G2 で移った分・和の残り)。
 */
export function simFG(cfg) {
  const c = Object.assign({ N: 64, rho: 0.08, T: 1, Ts: 1, k: 0, steps: 3000, dt: DECL.h, every: 50, kf: 1, gyro: null, prec: false, cD: 0, cS1: 1, R: DECL.R, lattice: 'fix' }, cfg);
  const N = c.N, L = Math.cbrt(N / c.rho), dt = c.dt, st0 = Li.initState(N, L, c.T > 0 ? c.T : 1, c.k, 1, 'rand');
  const g = { N, x: c.lattice === 'fix' ? X.latticePos(3, N, L, c.k, 'fix').x : Float64Array.from(st0.x), v: Float64Array.from(st0.v), s: Float64Array.from(st0.s), C: new Float64Array(3 * N) };
  if (!(c.T > 0)) g.v.fill(0);
  { const f = D.s0Of(c.Ts) / D.s0Of(c.T > 0 ? c.T : 1); for (let i = 0; i < 3 * N; i++) g.s[i] *= f; }
  const prm = { cD: c.cD, cS1: c.cS1, nW: 2, eps: 0, selfW: selfWeightB(1, c.rho, 0, 2), m: 1, L, perX: true };
  const u = new Float64Array(3 * N), acc = { fric: 0, work: 0, workBack: 0, leak: 0, sumOp: 0, nOp: 0, sumTau: 0, wallImp: new Float64Array(0), bg: [0, 0, 0] }, om = new Float64Array(3 * N);
  const KE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * g.v[i] * g.v[i]; return e; };
  const SE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I0 * g.s[i] * g.s[i]; return e; };
  const e0 = KE() + SE(), tr = [];
  const G = c.gyro ? { mode: 'G2', omega: 'b', kG: c.gyro.kG, dir: 'n', src: 'self', react: 'none' } : null;
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) tr.push([st * dt, 2 * KE() / (3 * N), SE() / N]);
    if (st === c.steps) break;
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (G) W2.gyroStep2(g, null, prm, G, u, dt, acc, c.R, null);
    else if (c.prec) { const Wi = V.weightsW(g, null, prm); V.curlOmega(g, null, prm, Wi, om); for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    if (c.kf > 0) frictionStep(g, prm, c.kf, dt, c.R, acc);
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
  }
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += g.v[3 * i]; py += g.v[3 * i + 1]; pz += g.v[3 * i + 2]; }
  return { N, rho: c.rho, L, track: tr, fric: acc.fric, gyroWork: acc.work, eRel: (KE() + SE() - e0) / e0, mom: Math.hypot(px, py, pz) };
}
function rotV(sx, sy, sz, ax, ay, az, th) { const c = Math.cos(th), sn = Math.sin(th), d = ax * sx + ay * sy + az * sz; return [sx * c + (ay * sz - az * sy) * sn + ax * d * (1 - c), sy * c + (az * sx - ax * sz) * sn + ay * d * (1 - c), sz * c + (ax * sy - ay * sx) * sn + az * d * (1 - c)]; }

/* ───────── (5) 伝達の則の 3 通り(慣性モーメントの入り方)───────── */
/** (Ω-b) の閉じた形(n 2・ε 0・(S1) だけ・W_i 固定): 源ごとの Ω_ij = cS1 (s_j·r̂) r̂ ÷ (r² W_i)。out = Σ_j。part[i*N+j] */
export function curlClosed(g, prm, Wi, out, part) {
  const N = g.N, x = g.x, s = g.s, L = prm.L, iL = 1 / L, cS1 = prm.cS1 == null ? 1 : prm.cS1;
  out.fill(0);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const q = 3 * (i * N + j);
    if (j === i) { if (part) { part[q] = 0; part[q + 1] = 0; part[q + 2] = 0; } continue; }
    let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2];
    if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
    const r2 = dx * dx + dy * dy + dz * dz, sr = (s[3 * j] * dx + s[3 * j + 1] * dy + s[3 * j + 2] * dz), f = cS1 * sr / (r2 * r2 * Wi[i]);
    const qx = f * dx, qy = f * dy, qz = f * dz;
    out[3 * i] += qx; out[3 * i + 1] += qy; out[3 * i + 2] += qz;
    if (part) { part[q] = qx; part[q + 1] = qy; part[q + 2] = qz; }
  }
  return out;
}
/** 1 步。law 'i' | 'ii' | 'iii'。戻り: 粒ごとの受け取り rec・払い paid・漏れ */
export function transferStep3(g, prm, Ii, kc, dt, law) {
  const N = g.N, s = g.s, Wi = V.weightsW(g, null, prm), om = new Float64Array(3 * N), part = new Float64Array(3 * N * N);
  curlClosed(g, prm, Wi, om, part);
  const rec = new Float64Array(N), paid = new Float64Array(N), dE = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2], w = Math.hypot(sx, sy, sz); if (!(w > 0)) continue;
    const hx = sx / w, hy = sy / w, hz = sz / w, Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], par = hx * Ox + hy * Oy + hz * Oz;
    const px = Ox - par * hx, py = Oy - par * hy, pz = Oz - par * hz, pp = px * px + py * py + pz * pz; if (!(pp > 0)) continue;
    let J = Ii[i];
    if (law === 'ii') J = I0;
    else if (law === 'iii') { let sw = 0, si = 0; for (let j = 0; j < N; j++) { if (j === i) continue; const q = 3 * (i * N + j), a = part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2; sw += a; si += a * Ii[j]; } J = sw > 0 ? si / sw : Ii[i]; }
    const Ph = kc * J * w * pp * dt; rec[i] += Ph; dE[i] += Ph;
    for (let j = 0; j < N; j++) { if (j === i) continue; const q = 3 * (i * N + j), cc = (part[q] * px + part[q + 1] * py + part[q + 2] * pz) / pp; paid[j] += Ph * cc; dE[j] -= Ph * cc; }
  }
  let leak = 0;
  for (let i = 0; i < N; i++) { const ss = s[3 * i] ** 2 + s[3 * i + 1] ** 2 + s[3 * i + 2] ** 2, es = 0.5 * Ii[i] * ss; let e1 = es + dE[i]; if (e1 < 0) { leak += -e1; e1 = 0; } if (es > 0) { const f = Math.sqrt(e1 / es); for (let a = 0; a < 3; a++) s[3 * i + a] *= f; } }
  return { rec, paid, leak, om };
}
/** 第 2 ラウンドの transferRun と同じ箱(周期・慣性の速さ 0・歳差 —— 歳差の Ω も閉じた形)。種 1 = 偶数番・種 2 = 奇数番 */
export function transferRun3(cfg) {
  const c = Object.assign({ N: 32, steps: 3000, every: 100, dt: DECL.h, k: 0, kc: 1, law: 'i', prec: true, lattice: 'fix', I1: I0, I2: I0, Ts1: 2, Ts2: 0.5, cD: 0, cS1: 1 }, cfg);
  const N = c.N, L = c.L || Math.cbrt(N / DECL.rhoRef), dt = c.dt, st = Li.initState(N, L, 0, c.k, 1, 'rand');
  const g = { N, x: c.lattice === 'fix' ? X.latticePos(3, N, L, c.k, 'fix').x : Float64Array.from(st.x), v: new Float64Array(3 * N), s: new Float64Array(3 * N), C: new Float64Array(3 * N) };
  D.spinsInit(g.s, N, 1, 'rand', Li.spinSeedOf(N, c.k));
  const Ii = Float64Array.from({ length: N }, (_, i) => (i % 2 === 0 ? c.I1 : c.I2));
  for (let i = 0; i < N; i++) { const E = 3 * (i % 2 === 0 ? c.Ts1 : c.Ts2), om = Math.sqrt(E / Ii[i]), n = Math.hypot(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2]); for (let a = 0; a < 3; a++) g.s[3 * i + a] *= om / n; }
  const prm = { cD: c.cD, cS1: c.cS1, nW: 2, eps: 0, selfW: selfWeightB(1, N / (L * L * L), 0, 2), m: 1, L, perX: true };
  const u = new Float64Array(3 * N), tr = []; const recA = [0, 0], payA = [0, 0]; let leak = 0;
  const sums = () => { const o = [0, 0, 0, 0]; for (let i = 0; i < N; i++) { const ss = g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2, sp = i % 2; o[sp] += 0.5 * Ii[i] * ss; o[2 + sp] += Math.sqrt(ss); } const n1 = Math.ceil(N / 2), n2 = Math.floor(N / 2); return [o[0] / n1, o[1] / n2, o[2] / n1, o[3] / n2]; };
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push(sums().concat([recA[0], recA[1], payA[0], payA[1]]));
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (c.prec) { const Wi = V.weightsW(g, null, prm), om = curlClosed(g, prm, Wi, new Float64Array(3 * N), null);
      for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    if (c.kc > 0) { const r = transferStep3(g, prm, Ii, c.kc, dt, c.law); for (let i = 0; i < N; i++) { recA[i % 2] += r.rec[i]; payA[i % 2] += r.paid[i]; } leak += r.leak; }
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
  }
  tr.push(sums().concat([recA[0], recA[1], payA[0], payA[1]]));
  return { track: tr, leak };
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // u1: 壁の箱 simWB(Ts = Ttr)は第358便x の simWallX と bit で同じ(圧力・入る率)
  { const cf = { N: 27, L: Math.cbrt(27 / 0.08), cond: 'TS', sKind: 'S1', Tint: 1, Ttr: 1, steps: 300, warm: 100 }; const a = X.simWallX(cf), b = simWB(cf); z.u1 = { same: a.P === b.P && a.rateEnter === b.rateEnter, P: a.P }; }
  // u2: 周期の箱 simPB(Ts = T)は第356便i の simulatePBC と bit で同じ(符号つきの流れ・絶対値の流れ)
  { const cf = { N: 27, L: Math.cbrt(27 / 0.08), cond: 'TS', sKind: 'S1', T: 1, steps: 300, warm: 100 }; const a = Li.simulatePBC(cf), b = simPB(cf); z.u2 = { same: a.Psigned === b.Psigned && a.P === b.P, Ps: a.Psigned }; }
  // u3: 摩擦の回転の和は、第 1 ラウンドの axialOmega(並進の項・スピン 0 の写し・受け手の面の速さを引かない・C = v)と同じ(丸めの内)
  { const N = 9, L = 4, x = Float64Array.from({ length: 27 }, (_, i) => ((i * 0.731) % 3.7) + 0.1), v = Float64Array.from({ length: 27 }, (_, i) => Math.sin(1.7 * i)), s0 = new Float64Array(27);
    const gs = { N, x, v, s: s0, C: v }, prm = { cD: 1, cS1: 0, nW: 2, eps: 0, selfW: 1.2, m: 1, L, perX: true }, Wi = V.weightsW(gs, null, prm), a = V.axialOmega(gs, null, prm, Wi, DECL.R, true, new Float64Array(27), true), b = frictionOmega(gs, prm, Wi, DECL.R, new Float64Array(27), null);
    z.u3 = Math.max(...a.map((t, i) => Math.abs(t - b[i]))) / Math.max(...a.map(Math.abs)); }
  // u4: (Ω-b) の閉じた形は、第 1 ラウンドの curlOmega(中心差分を δ 0.001 に細かくして)と 1e-3 の内(この並べの最も近い対は 0.0087 —— δ 0.05 では 0.70・0.01 で 0.62・0.001 で 0.017・0.0001 で 1.7e-4 と、δ² で 0 へ寄る —— 中心差分の誤差)
  { const N = 9, L = 5, x = Float64Array.from({ length: 27 }, (_, i) => ((i * 0.613) % 4.6) + 0.2), s = Float64Array.from({ length: 27 }, (_, i) => 3 * Math.cos(1.3 * i)), v = new Float64Array(27);
    const gs = { N, x, v, s, C: v }, prm = { cD: 0, cS1: 1, nW: 2, eps: 0, selfW: 1.2, m: 1, L, perX: true }, Wi = V.weightsW(gs, null, prm), a = V.curlOmega(gs, null, prm, Wi, new Float64Array(27), 1e-4), b = curlClosed(gs, prm, Wi, new Float64Array(27), null);
    z.u4 = Math.max(...a.map((t, i) => Math.abs(t - b[i]))) / Math.max(...a.map(Math.abs)); }
  // u5: 引きずりだけ(摩擦・G2 なし)の気体の箱は、慣性の運動エネルギーとスピンのエネルギーの増減が丁度 0。周期の箱 simPB(Ts ≠ T)も同じ
  { const r = simFG({ N: 16, rho: 0.08, T: 1, Ts: 2, kf: 0, steps: 100 }), a = r.track[0], b = r.track[r.track.length - 1]; const p = simPB({ N: 27, L: Math.cbrt(27 / 0.08), cond: 'TS', sKind: 'S1', T: 1, Ts: 3, steps: 200, warm: 50 });
    z.u5 = { dTk: b[1] - a[1], dEs: b[2] - a[2], pbcDKE: p.ke1 - p.ke0, pbcDEs: p.es1 - p.es0 }; }
  // u6: 摩擦の口の帳簿(慣性 + スピンの和が丸めの内・運動量が保たれる)と、則 (i) の 1 步が第 2 ラウンドの transferStep と同じ向きの量(受け取りの和の相対の差 —— 離した並べ〔格子 L ÷ side〕で —— 第 2 ラウンドは中心差分 δ 0.05 の (Ω-b) なので 1e-3 の内を門に)
  { const r = simFG({ N: 16, rho: 0.08, T: 1, Ts: 0.2, kf: 5, steps: 100 }); z.u6 = { eRel: r.eRel, mom: r.mom, fric: r.fric };
    const N = 16, L = Math.cbrt(N / 0.08), st = { x: X.latticePos(3, N, L, 0, 'fix').x }, s3 = D.spinsInit(new Float64Array(3 * N), N, 3, 'rand', 358123), mk = () => ({ N, x: Float64Array.from(st.x), v: new Float64Array(3 * N), s: Float64Array.from(s3), C: new Float64Array(3 * N) });
    const prm = { cD: 0, cS1: 1, nW: 2, eps: 0, selfW: selfWeightB(1, 0.08, 0, 2), m: 1, L, perX: true }, Ii = new Float64Array(N).fill(I0);
    const a = W2.transferStep(mk(), prm, Ii, 1, DECL.h, 'b', 'src', DECL.R), b = transferStep3(mk(), prm, Ii, 1, DECL.h, 'i'); const sa = a.rec.reduce((p, q) => p + q, 0), sb = b.rec.reduce((p, q) => p + q, 0);
    z.u6.recRel = Math.abs(sa - sb) / sa; }
  // u7: 和の形の (S1) の速さ dragSumS1 は、第 2 ラウンドの dragGas2 の和の形(c_D 0・壁なし・周期)と丸めの内で同じ
  { const N = 9, L = 6, x = X.latticePos(3, N, L, 0, 'fix').x, s = D.spinsInit(new Float64Array(27), N, 2, 'rand', 358555), v = new Float64Array(27), Wref = wRefSum(1);
    const a = W2.dragGas2({ N, x, v, s, C: v }, null, { cD: 0, cS1: 1, nW: 1, eps: 0, selfW: 1, m: 1, L, perX: true, Wref }, new Float64Array(27)), b = dragSumS1(x, s, N, { cS1: 1, nW: 1, Wref }, new Float64Array(27), L);
    z.u7 = Math.max(...a.map((t, i) => Math.abs(t - b[i]))) / Math.max(...a.map(Math.abs)); }
  return z;
}
export function pureGates(z) {
  return { u1_wallSame: z.u1.same && z.u1.P > 0, u2_pbcSame: z.u2.same, u3_fricOmega: z.u3 <= 1e-12, u4_curlClosed: z.u4 <= 1e-3, u5_noHeat: z.u5.dTk === 0 && z.u5.dEs === 0 && z.u5.pbcDKE === 0 && z.u5.pbcDEs === 0, u7_sumSame: z.u7 <= 1e-12, u6_ledger: Math.abs(z.u6.eRel) <= 1e-12 && z.u6.mom <= 1e-10 && z.u6.fric > 0 && z.u6.recRel <= 1e-3 };
}
