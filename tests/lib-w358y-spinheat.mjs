// 第358便y(前倒し —— 作業中の版): **論文 5 の (S1) 引きずる側の回転の分を主の列に置くための数と、「伝わる回転」の器の列の案 —— 純関数の lib**
//   原仮定者の回答(2026-11-26)「反発するので斥力に見えたが、斥力では合わなかった。回転の並進引きずりがフィットした」・
//   原仮定者の回答(2026-11-26)「軸引きずりなどで伝わる回転が、ミクロでは熱に相当する」・原仮定者の整理(2026-11-23)「座標変換は熱を生まない」。
//   第358便z の lib(simPBC・dragVel2・initState2)と第356便i の lib(dragVelP・initState)を import して使い、本文は変えない。
//   足りない口だけをここに置き、同じ入力で第358便z・第356便i の数と照合する零試験を置く。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。
//   アナロジーとしての玩具の量(現実の熱力学の記述ではない)。列を 1 つに絞らない。乱数は使わない(定めた種の線形合同)。
//
// ■ 足す口(どれも既定の値では第358便z の simPBC と bit で同じ数 —— 零試験)
//   (1) 重みの届く距離の切り r_c(比べる列 —— 定義に無いノブ。読みを確かめる道具であって採る形ではない): d_ij > r_c の対は (D)・(S1) の重みと分母に入れない。
//       r_c = ∞ が既定(最近の像の約束のまま —— 箱の半分まで全部の粒が効く)。r_c < L/2 のとき、粒 i の相手の数は箱の大きさに依らない。
//   (2) 並進と回転を分けて置く口: 並進の温度 T(慣性の速さ)とスピンの温度の役 T_s(スピンの大きさ —— 三次元 s₀(T_s) = √(3 T_s ÷ I)・二次元 ω₀(T_s) = √(T_s ÷ I))。
//       既定 T_s = T(第356便d・i・第358便z の等分配の置き方)。回転のエネルギー I ω² は、三次元で 3 T_s・二次元で T_s(粒 1 つあたり)。
//       T = 0 の箱(慣性の速さ 0)= 「回転だけの箱」。
//   (3) 圧力の口を 2 つ並べる(どちらも面を横切る数は実際の位置の進み x ← x + h (v + u) で数える):
//       (ア) 慣性の口  P_A = Σ_横切り m abs(v_n) ÷ (測る時間 × 面の数 × 面の大きさ × D)   —— 第356便i・第358便z の (ア) と同じ(運ぶ量は慣性の速さの法線の成分)。
//       (ア c) 位置の進みの口 P_C = Σ_横切り m abs(v_n + u_n) ÷ (同じ分母)             —— 運ぶ量を位置の進みの速さ(慣性 + 引きずり)の法線の成分にする。
//       回転だけの箱では v = 0 なので P_A = 0(丁度)。(T) の箱では u = 0 なので P_C = P_A(丁度 —— 零試験)。
//       比べる量: (イ) P_kin = N m ⟨v²⟩ ÷ D ÷ V・(イ c) P_kinC = N m ⟨(v + u)²⟩ ÷ D ÷ V(測る間の平均)。
//       (ア′) 符号つきの口 P_S = Σ_横切り n m v_n ÷ (同じ分母)(n = 横切った面の数の符号つき —— 第356便i の Psigned と同じ)。
//       (ア″) 位置の進みの符号つきの口 P_CS = Σ_横切り n m (v_n + u_n) ÷ (同じ分母)。横切りの向きは位置の進み h (v + u) の向きなので、n (v_n + u_n) = abs(n) abs(v_n + u_n) —— P_CS = P_C(丁度の式の上で。零試験 y10)。
//       重心を引いた口 P_Cm: 位置の進みの速さから、全体の平均の速さ ū(測る步ごと)を引き、位置も ū の積み上げを引いた座標で横切りを数える(全体が流れるだけの分を外す)。
//   (4) スピンをやり取りする則(候補 —— 第355便g の lib の diffuse3vec と同じ形 —— I_i Δω_i = −I_j Δω_j で Σ I ω を保つ):
//       対 i < j ごとに Δ = κ_x g_ij (ω_j − ω_i) ÷ (I_i + I_j) × h・ω_i ← ω_i + I_j Δ・ω_j ← ω_j − I_i Δ(同じ步の中で i の番号の順に更新)。
//       g_ij は (S1) と同じ重み w_ij = m ÷ (d² + ε²)^(n/2)(切り r_c も同じ)を自分の重みの和 W_i で割らない形 —— 「近くの粒のスピンを、重み w で相手へ寄せる」の最小の形。
//       κ_x = 0 が既定(やり取りなし —— 第358便z と bit で同じ)。角運動量の和 Σ I ω は保つ(丸めの内)。スピンのエネルギーの和は減る(差の 2 乗の分 —— 行き先の項は作らない)。
// 記号: D = 次元/N = 粒の数/L = 箱の一辺/ρ = N ÷ L^D/h = 刻み/c_S1 = (S1) の係数/n = 重みの次数/ε = 重みの軟化/r_c = 重みの届く距離の切り/T_s = スピンの温度の役/κ_x = やり取りの係数。
export const LIB_VERSION = 'w358y-spinheat-lib-1';
import * as Z from './lib-w358z-dragbox2.mjs';
import * as Li from './lib-w356i-dragbox.mjs';
import * as D from './lib-w356d-drageos.mjs';
import * as H from './lib-w355g-heat3d.mjs';

const I_MOM = D.DECL.I;
export const DECL = Object.freeze({
  h: Z.DECL.h, steps: Z.DECL.steps, warm: Z.DECL.warm, nPlane: Z.DECL.nPlane, seedK: Z.DECL.seedK, window: Z.DECL.window, stepTol: Z.DECL.stepTol, zeroTol: Z.DECL.zeroTol,
  d3: Z.DECL.d3, d2: Z.DECL.d2,
  sizes3: Object.freeze([64, 216, 512, 1000]),
  rcGrid: Object.freeze([2, 3, 4.5]),            // 切り(三次元 ρ 0.08 —— 粒 64 の箱の半分 4.64 より短い 3 段。ρ 0.08 の粒の間の平均の距離 ρ^(−1/3) = 2.32)
  spinFac: Object.freeze([0, 0.25, 1, 4]),       // スピンのエネルギーの倍(T_s ÷ T)
  tGrid: Object.freeze([0.5, 1, 2]),             // T を振る(T_s = 1 に固定)
  cS1Grid: Object.freeze([0.5, 1, 2]),
  kxGrid: Object.freeze([0.01, 0.03, 0.1]),     // やり取りの係数(候補 —— 3 段)
  I: I_MOM,
});
/** スピンの大きさ(次元 D・スピンの温度の役 T_s) */
export const spinMag = (Dm, Ts) => Dm === 3 ? D.s0Of(Ts) : Z.w0Of2(Ts);
/** 粒 1 つあたりの回転のエネルギー I ω²(三次元 3 T_s・二次元 T_s) */
export const eRot = (Dm, Ts) => I_MOM * spinMag(Dm, Ts) * spinMag(Dm, Ts);

/* ───────── 初めの状態(第356便i・第358便z の initState と同じ種・同じ手順 + スピンの温度の役 T_s・置き方) ───────── */
/** 左右の帯は巻いた座標で決める(格子の端の層 x = L は x = 0 の層と同じ帯)。spinMode: 'rand'(三次元は向きを散らす・二次元は ± を散らす)/'z'(そろえる)/'half'(x < L/2 の粒は大きさ × aHi、残りは × aLo —— 向きは rand)/'halfz'(同じ —— 向きはそろえる) */
export function initY(Dm, N, L, T, k = 0, spin = 1, spinMode = 'rand', Ts = T, half = null) {
  const isHalf = spinMode === 'half' || spinMode === 'halfz', base = spinMode === 'half' ? 'rand' : spinMode === 'halfz' ? 'z' : spinMode;
  const st = Dm === 3 ? Li.initState(N, L, T, k, spin, base) : Z.initState2(N, L, T, k, spin, base);
  const s = Dm === 3 ? st.s : st.w;
  if (Ts !== T || isHalf) {
    const mag = spinMag(Dm, Ts) * (spin < 0 ? -1 : 1), mode = base;
    if (Dm === 3) D.spinsInit(s, N, mag, mode, Li.spinSeedOf(N, k));
    else { const r = H.lcg(Li.spinSeedOf(N, k)); for (let i = 0; i < N; i++) s[i] = mode === 'z' ? mag : (r() < 0.5 ? -mag : mag); }
    if (isHalf) { const [aHi, aLo] = half || [Math.SQRT2, 0]; const c = Dm; for (let i = 0; i < N; i++) { const xw = st.x[c * i] - L * Math.floor(st.x[c * i] / L), f = xw < L / 2 ? aHi : aLo; for (let a = 0; a < s.length / N; a++) s[(s.length / N) * i + a] *= f; } }
  }
  return { x: st.x, v: st.v, s };
}

/* ───────── 引きずりの速さ(D = 2・3 —— 第356便i の dragVelP・第358便z の dragVel2 と同じ式・同じ演算の順 + 切り r_c) ───────── */
export function dragY(Dm, x, v, s, N, prm, u, Lp, rc = Infinity) {
  if (!(rc < Infinity)) return Dm === 3 ? Li.dragVelP(x, v, s, N, prm, u, Lp) : Z.dragVel2(x, v, s, N, prm, u, Lp);
  const { cD = 0, cS1 = 0, nW = 2, eps = 0, selfW: sW, m = 1 } = prm;
  if (prm.cS2) throw new RangeError('dragY: 切りつきの口は (D)・(S1) だけ');
  u.fill(0);
  if (!(cD || cS1)) return u;
  const e2 = eps * eps, half = nW / 2, iL = 1 / Lp, rc2 = rc * rc;
  // 箱の格子(一辺 ≥ r_c の目が 3 つ以上並ぶとき —— 相手を近くの目だけから拾う。和の順は切りなしの口と違う —— 零試験 y9 で総当たりと相対 1e-12 の内)
  const nCell = prm.brute ? 0 : Math.floor(Lp / rc), useC = nCell >= 3;
  let head = null, next = null, cellOf = null;
  if (useC) {
    const nc3 = Dm === 3 ? nCell * nCell * nCell : nCell * nCell; head = new Int32Array(nc3).fill(-1); next = new Int32Array(N); cellOf = new Int32Array(N * Dm);
    for (let i = N - 1; i >= 0; i--) { let id = 0; for (let a = Dm - 1; a >= 0; a--) { const p = x[Dm * i + a] - Lp * Math.floor(x[Dm * i + a] * iL); const q = Math.min(nCell - 1, Math.floor(p / Lp * nCell)); cellOf[Dm * i + a] = q; id = id * nCell + q; } next[i] = head[id]; head[id] = i; }
  }
  const nbr = [];
  for (let i = 0; i < N; i++) {
    let W = sW, nx = 0, ny = 0, nz = 0, sx = 0, sy = 0, sz = 0;
    let js = null;
    if (useC) {
      nbr.length = 0; const c0 = cellOf[Dm * i], c1 = cellOf[Dm * i + 1], c2 = Dm === 3 ? cellOf[Dm * i + 2] : 0;
      for (let d2_ = (Dm === 3 ? -1 : 0); d2_ <= (Dm === 3 ? 1 : 0); d2_++) for (let d1 = -1; d1 <= 1; d1++) for (let d0 = -1; d0 <= 1; d0++) {
        const q0 = (c0 + d0 + nCell) % nCell, q1 = (c1 + d1 + nCell) % nCell, q2 = (c2 + d2_ + nCell) % nCell, id = Dm === 3 ? (q2 * nCell + q1) * nCell + q0 : q1 * nCell + q0;
        for (let j = head[id]; j >= 0; j = next[j]) nbr.push(j);
      }
      js = nbr;
    }
    const nJ = js ? js.length : N;
    for (let jj = 0; jj < nJ; jj++) {
      const j = js ? js[jj] : jj;
      if (j === i) continue;
      let dx = x[Dm * i] - x[Dm * j], dy = x[Dm * i + 1] - x[Dm * j + 1], dz = Dm === 3 ? x[3 * i + 2] - x[3 * j + 2] : 0;
      dx -= Lp * Math.round(dx * iL); dy -= Lp * Math.round(dy * iL); if (Dm === 3) dz -= Lp * Math.round(dz * iL);
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > rc2) continue;
      const qq = d2 + e2, w = m / (half === 1 ? qq : Math.pow(qq, half));
      W += w;
      if (Dm === 3) {
        if (cD) { nx += w * (v[3 * j] - v[3 * i]); ny += w * (v[3 * j + 1] - v[3 * i + 1]); nz += w * (v[3 * j + 2] - v[3 * i + 2]); }
        if (cS1) { const a = s[3 * j], b = s[3 * j + 1], c = s[3 * j + 2]; sx += w * (b * dz - c * dy); sy += w * (c * dx - a * dz); sz += w * (a * dy - b * dx); }
      } else {
        if (cD) { nx += w * (v[2 * j] - v[2 * i]); ny += w * (v[2 * j + 1] - v[2 * i + 1]); }
        if (cS1) { const c = s[j]; sx += w * (0 * 0 - c * dy); sy += w * (c * dx - 0 * 0); }
      }
    }
    u[Dm * i] = (cD * nx + cS1 * sx) / W; u[Dm * i + 1] = (cD * ny + cS1 * sy) / W; if (Dm === 3) u[3 * i + 2] = (cD * nz + cS1 * sz) / W;
  }
  return u;
}

/* ───────── スピンのやり取り(候補 —— Σ I ω を保つ対の寄せ) ───────── */
export function exchangeSpins(Dm, x, s, N, prm, kx, dt, Lp, rc = Infinity) {
  const { nW = 2, eps = 0, m = 1 } = prm, e2 = eps * eps, half = nW / 2, iL = 1 / Lp, rc2 = rc * rc, nc = Dm === 3 ? 3 : 1, Ii = I_MOM, Ij = I_MOM, IJ = Ii + Ij;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    let dx = x[Dm * i] - x[Dm * j], dy = x[Dm * i + 1] - x[Dm * j + 1], dz = Dm === 3 ? x[3 * i + 2] - x[3 * j + 2] : 0;
    dx -= Lp * Math.round(dx * iL); dy -= Lp * Math.round(dy * iL); if (Dm === 3) dz -= Lp * Math.round(dz * iL);
    const d2 = dx * dx + dy * dy + dz * dz;
    if (d2 > rc2) continue;
    const qq = d2 + e2, g = m / (half === 1 ? qq : Math.pow(qq, half)), f = kx * g * dt / IJ;
    for (let a = 0; a < nc; a++) { const dl = f * (s[nc * j + a] - s[nc * i + a]); s[nc * i + a] += Ij * dl; s[nc * j + a] -= Ii * dl; }
  }
}

/* ───────── 周期の箱(D = 2・3) ───────── */
/**
 * cfg: { D, N, L, T, Ts(既定 T), cond, sKind, spin, k, steps, warm, dt, nPlane, spinMode, half, rc, kx, nW, selfN, eps, cD・cS1 の上書き, profile(真で x の帯ごとのスピンのエネルギーの時間の進みを返す) }
 * 戻り: 第358便z の simPBC と同じ欄 + PC・PCm・PkinC・ratioC・rateC・perCrossC・uBar・門の量(角運動量の和 Lsum0・Lsum1・スピンのエネルギー es0・es1)・halfP(左右の帯の P_C)
 */
export function simY(cfg) {
  const c = Object.assign({ D: 3, cond: 'T', sKind: 'S1', spin: 1, k: 0, steps: DECL.steps, warm: DECL.warm, dt: DECL.h, nPlane: DECL.nPlane, spinMode: 'rand', rc: Infinity, kx: 0 }, cfg);
  const Dm = c.D, N = c.N, L = c.L, m = H.DECL.m, dt = c.dt, Ts = c.Ts == null ? c.T : c.Ts, nc = Dm === 3 ? 3 : 1;
  const { x, v, s } = initY(Dm, N, L, c.T, c.k, c.spin, c.spinMode, Ts, c.half);
  const u = new Float64Array(N * Dm), Tin = new Float64Array(N).fill(c.T);
  const P0 = D.condPrm(c.cond, c.sKind, c), V = Math.pow(L, Dm), rho = N / V;
  const nW = c.nW == null ? D.DECL.nW : c.nW, selfN = c.selfN == null ? nW : c.selfN, eps = c.eps == null ? (Dm === 3 ? DECL.d3.eps : DECL.d2.eps) : c.eps;
  const prm = { cD: P0.cD, cS1: P0.cS1, cS2: P0.cS2, nW, eps, selfW: Z.selfW(Dm, m, rho, eps, selfN), m, R: H.DECL.R, q: H.DECL.q, kRep: H.DECL.kRep, tauS: D.DECL.tauS, brute: !!c.brute };
  const active = !!(prm.cD || prm.cS1 || prm.cS2), Ls = L / c.nPlane;
  const KE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * m * v[i] * v[i]; return e; };
  const spinE = () => { let e = 0; for (let i = 0; i < s.length; i++) e += 0.5 * I_MOM * s[i] * s[i]; return e; };
  const angS = () => { const o = [0, 0, 0]; for (let i = 0; i < N; i++) for (let a = 0; a < nc; a++) o[a] += I_MOM * s[nc * i + a]; return o; };
  const sum = (A) => { let t = 0; for (let i = 0; i < A.length; i++) t += A[i]; return t; };
  const ke0 = KE(), tint0 = sum(Tin), es0 = spinE(), L0 = angS();
  const cell = (p) => Math.floor(p / Ls - 0.5);
  let flux = 0, fluxS = 0, fluxCS = 0, fluxC = 0, fluxCm = 0, nCross = 0, nCrossM = 0, nMeas = 0, sCoord = 0, sInert = 0, sU = 0, kinC = 0, uBarS = 0;
  const half = [0, 0], halfN = [0, 0];   // 左右の帯(x 方向の位置 < L/2 か)の P_C の分子(y・z の面の横切り)
  const xs = new Float64Array(N * Dm), drift = new Float64Array(Dm), ub = new Float64Array(Dm);
  const nBand = 8, prof = c.profile ? [] : null, profEvery = c.profEvery || 100;
  const bandE = () => { const e = new Float64Array(nBand), n = new Float64Array(nBand), wz = new Float64Array(nBand); for (let i = 0; i < N; i++) { const p = ((x[Dm * i] % L) + L) % L, b = Math.min(nBand - 1, Math.floor(p / L * nBand)); let q = 0; for (let a = 0; a < nc; a++) q += 0.5 * I_MOM * s[nc * i + a] * s[nc * i + a]; e[b] += q; wz[b] += s[nc * i + nc - 1]; n[b]++; } return Array.from(e, (t, b) => n[b] ? t / n[b] : 0).concat(Array.from(wz, (t, b) => n[b] ? t / n[b] : 0)); };
  for (let st = 0; st < c.steps; st++) {
    if (prof && st % profEvery === 0) prof.push(bandE());
    if (active) dragY(Dm, x, v, s, N, prm, u, L, c.rc);
    const meas = st >= c.warm;
    if (meas) xs.set(x);
    if (active) for (let i = 0; i < N * Dm; i++) x[i] += dt * (v[i] + u[i]);
    else for (let i = 0; i < N * Dm; i++) x[i] += dt * v[i];
    if (meas) {
      nMeas++;
      ub.fill(0); for (let i = 0; i < N; i++) for (let a = 0; a < Dm; a++) ub[a] += (v[Dm * i + a] + (active ? u[Dm * i + a] : 0)) / N;
      let uq = 0; for (let a = 0; a < Dm; a++) uq += ub[a] * ub[a]; uBarS += Math.sqrt(uq);
      for (let i = 0; i < N * Dm; i++) {
        const a0 = i % Dm, vc = v[i] + (active ? u[i] : 0);
        const n = cell(x[i]) - cell(xs[i]);
        if (n !== 0) { const a = Math.abs(n); nCross += a; flux += a * m * Math.abs(v[i]); fluxS += n * m * v[i]; fluxC += a * m * Math.abs(vc); fluxCS += n * m * vc;
          if (a0 !== 0) { const hb = (((x[i - a0] % L) + L) % L) < L / 2 ? 0 : 1; half[hb] += a * m * Math.abs(vc); } }
        const nm = cell(x[i] - drift[a0] - dt * ub[a0]) - cell(xs[i] - drift[a0]);
        if (nm !== 0) { const a = Math.abs(nm); nCrossM += a; fluxCm += a * m * Math.abs(vc - ub[a0]); }
        kinC += m * vc * vc;
      }
      for (let a = 0; a < Dm; a++) drift[a] += dt * ub[a];
      for (let i = 0; i < N; i++) {
        const o = Dm * i, u0 = active ? u[o] : 0, u1 = active ? u[o + 1] : 0;
        if (Dm === 3) { const u2 = active ? u[o + 2] : 0; sCoord += Math.hypot(v[o] + u0, v[o + 1] + u1, v[o + 2] + u2); sInert += Math.hypot(v[o], v[o + 1], v[o + 2]); sU += Math.hypot(u0, u1, u2); }
        else { sCoord += Math.hypot(v[o] + u0, v[o + 1] + u1); sInert += Math.hypot(v[o], v[o + 1]); sU += Math.hypot(u0, u1); }
      }
    }
    if (c.kx > 0) exchangeSpins(Dm, x, s, N, prm, c.kx, dt, L, c.rc);
  }
  for (let i = 0; i < N; i++) { const p = ((x[Dm * i] % L) + L) % L; halfN[p < L / 2 ? 0 : 1]++; }
  if (prof) prof.push(bandE());
  const tMeas = nMeas * dt, A = c.nPlane * Math.pow(L, Dm - 1) * Dm, Ah = c.nPlane * Math.pow(L, Dm - 1) * (Dm - 1) / 2;
  const P = flux / (tMeas * A), Psigned = fluxS / (tMeas * A), Pkin = N * H.kinT(v, N, Dm, m) / V, PC = fluxC / (tMeas * A), PCm = fluxCm / (tMeas * A), PCS = fluxCS / (tMeas * A), PkinC = kinC / nMeas / Dm / V;
  return { D: Dm, N, L, rho, T: c.T, Ts, k: c.k, P, Psigned, Pkin, ratio: Pkin > 0 ? P / Pkin : null, cross: nCross, rate: nCross / (tMeas * A), perCross: nCross > 0 ? flux / nCross : 0,
    PC, PCm, PCS, PkinC, ratioC: PkinC > 0 ? PC / PkinC : null, perCrossC: nCross > 0 ? fluxC / nCross : 0, crossM: nCrossM, uBar: uBarS / nMeas, uAbs: sU / (nMeas * N),
    halfP: [half[0] / (tMeas * Ah), half[1] / (tMeas * Ah)],
    vCoord: sInert > 0 ? sCoord / sInert : null, uRel: sInert > 0 ? sU / sInert : null, selfW: prm.selfW, nMeas, ke0, ke1: KE(), tint0, tint1: sum(Tin), es0, es1: spinE(), L0, L1: angS(), prof };
}

/* ───────── 点・冪 ───────── */
const gateOf = (r) => ({ dKE: r.ke1 - r.ke0, dT: r.tint1 - r.tint0, dEs: r.es1 - r.es0, ke0: r.ke0, tint0: r.tint0, es0: r.es0, dL: Math.max(...r.L1.map((t, a) => Math.abs(t - r.L0[a]))) });
const pick = (r) => ({ rho: r.rho, T: r.T, Ts: r.Ts, N: r.N, L: r.L, P: r.P, Psigned: r.Psigned, PCS: r.PCS, cross: r.cross, Pkin: r.Pkin, ratio: r.ratio, PC: r.PC, PCm: r.PCm, PkinC: r.PkinC, ratioC: r.ratioC, rate: r.rate, perCross: r.perCross, perCrossC: r.perCrossC,
  uBar: r.uBar, uAbs: r.uAbs, vCoord: r.vCoord, uRel: r.uRel, halfP: r.halfP, gate: gateOf(r), esEnd: r.es1, prof: r.prof });
/** 1 点(三次元・二次元)。o: { N, L, hf, k, Ts, rc, spinMode, half, kx, profile } */
export function pointY(Dm, spec, rho, T, o = {}) {
  const gd = Dm === 3 ? DECL.d3 : DECL.d2, N = o.N || gd.N0, L = o.L || H.boxL(N, rho, Dm), hf = o.hf || 1, k = o.k || 0;
  const r = simY(Object.assign({}, spec, { D: Dm, N, L, k, T, Ts: o.Ts == null ? T : o.Ts, steps: DECL.steps * hf, warm: DECL.warm * hf, dt: DECL.h / hf, rc: o.rc == null ? Infinity : o.rc,
    spinMode: o.spinMode || spec.spinMode || 'rand', half: o.half, kx: o.kx || 0, profile: !!o.profile, profEvery: (o.profEvery || 100) * hf }));
  return pick(r);
}
/** 回転だけの箱の 3 つの冪(密度〔箱を振る〕・密度〔粒の数を振る〕・回転のエネルギー〔T_s を振る〕)。圧力は key('PC' | 'PCm')。T = 0 */
export function powersRot(Dm, spec, o = {}) {
  const gd = Dm === 3 ? DECL.d3 : DECL.d2, rg = gd.rho, rMid = rg[1], hf = o.hf || 1, k = o.k || 0, N0 = o.N0 || gd.N0, nScan = gd.nScan, tsScan = gd.tScan, key = o.key || 'PC';
  const base = { hf, k, spinMode: o.spinMode };
  const pr = rg.map((rho) => pointY(Dm, spec, rho, 0, Object.assign({ N: N0, Ts: 1 }, base)));
  const pt = tsScan.map((Ts) => pointY(Dm, spec, rMid, 0, Object.assign({ N: N0, Ts }, base)));
  const L0 = H.boxL(N0, rMid, Dm), pn = nScan.map((N) => pointY(Dm, spec, N / Math.pow(L0, Dm), 0, Object.assign({ N, L: L0, Ts: 1 }, base)));
  const tAll = [pt[0], pr[1], pt[1]], nAll = [pn[0], pr[1], pn[1]], er = (p) => eRot(Dm, p.Ts);
  const sl = (ps, xf) => H.slope(ps.map(xf), ps.map((p) => p[key]));
  return { rhoPts: pr, tPts: tAll, nPts: nAll, aBox: sl(pr, (p) => p.rho), aN: sl(nAll, (p) => p.rho), aE: H.slope(tAll.map(er), tAll.map((p) => p[key])), mid: pr[1],
    coef: pr[1][key] / (pr[1].rho * eRot(Dm, 1)) };
}
export const spread = Li.spread;
/** log–log の傾き(上げ幅 y > 0 の点だけ) */
/** 左右の差の減り方の率 λ(ln abs(c) を時間の直線で —— c が 0.3 を下回る前の点・3 点以上。c は初めの差で割った値の列・dtP は点の間の時間) */
export function decayRate(c, dtP) { const ts = [], ys = []; for (let i = 0; i < c.length; i++) { if (!(c[i] > 0.3)) break; ts.push(i * dtP); ys.push(Math.log(c[i])); } if (ts.length < 3) return null;
  const n = ts.length, mt = ts.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n; let a = 0, b = 0; for (let i = 0; i < n; i++) { a += (ts[i] - mt) * (ys[i] - my); b += (ts[i] - mt) * (ts[i] - mt); } return -a / b; }
export function logSlope(xs, ys) { const P = xs.map((x, i) => [x, ys[i]]).filter(([x, y]) => x > 0 && y > 0); if (P.length < 2) return null; return H.slope(P.map((p) => p[0]), P.map((p) => p[1])); }

/** 有限の大きさの当てはめ(最小二乗): R(N) = R∞ + c N^(−α)。戻り { Rinf, c, resid(残差の 2 乗和の平方根 ÷ √点の数), pred(N → 見込み) } */
export function fitFSS(Ns, Rs, alpha, predN = []) {
  const xs = Ns.map((N) => Math.pow(N, -alpha)), n = xs.length, mx = xs.reduce((s, x) => s + x, 0) / n, my = Rs.reduce((s, y) => s + y, 0) / n;
  let sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sxx += (xs[i] - mx) * (xs[i] - mx); sxy += (xs[i] - mx) * (Rs[i] - my); }
  const c = sxy / sxx, Rinf = my - c * mx; let ss = 0; for (let i = 0; i < n; i++) { const e = Rs[i] - (Rinf + c * xs[i]); ss += e * e; }
  return { alpha, Rinf, c, resid: Math.sqrt(ss / n), pred: Object.fromEntries(predN.map((N) => [N, Rinf + c * Math.pow(N, -alpha)])) };
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  const same = (a, b) => a.P === b.P && a.cross === b.cross && a.ke1 === b.ke1 && a.es1 === b.es1 && a.vCoord === b.vCoord && a.Psigned === b.Psigned;
  // y1: 既定(切りなし・T_s = T・やり取りなし)の simY は第358便z の simPBC と bit で同じ(二次元・三次元・条件 5)
  z.y1 = [2, 3].flatMap((Dm) => { const N = Dm === 2 ? 25 : 27, L = H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm);
    return [['T', 'S1', 1, {}], ['TS', 'S1', 1, {}], ['TS', 'S1', -1, {}], ['TD', 'S1', 1, {}], ['TS', 'S2', 1, {}], ['TS', 'S1', 1, { nW: 1 }]].map(([cond, sKind, spin, o]) => {
      const cfg = Object.assign({ D: Dm, N, L, T: 1, steps: 300, warm: 100, cond, sKind, spin, k: 1 }, o); return same(simY(cfg), Z.simPBC(cfg)); }); });
  // y2: 切りが箱の対角の半分より長いとき(全部の対が内)、切りつきの口は切りなしの口と同じ数(相対 1e-12 —— 演算の順が違う口)
  z.y2 = [2, 3].flatMap((Dm) => { const N = Dm === 2 ? 25 : 27, L = H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm), cfg = { D: Dm, N, L, T: 1, steps: 300, warm: 100, cond: 'TDS', sKind: 'S1', k: 2 };
    const a = simY(cfg), b = simY(Object.assign({ rc: L }, cfg)); return Math.abs(a.P - b.P) / a.P; });
  // y3: (T) の箱では (ア c) = (ア)・(イ c) = (イ)(丁度 —— u = 0)。重心を引いた口は (ア) と相対 1e-12 の内ではなく、統計の幅の内(重心の速さ 0 —— 2% の内)
  z.y3 = [2, 3].map((Dm) => { const N = Dm === 2 ? 25 : 27, r = simY({ D: Dm, N, L: H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm), T: 1, steps: 300, warm: 100 });
    return { eq: r.PC === r.P, kin: Math.abs(r.PkinC - r.Pkin) / r.Pkin, cm: Math.abs(r.PCm - r.P) / r.P }; });
  // y4: 回転だけの箱(T = 0): (ア) = 0 丁度・(ア c) > 0・慣性の運動エネルギー 0 のまま・スピンのエネルギーの増減 0(丁度)
  z.y4 = [2, 3].map((Dm) => { const N = Dm === 2 ? 25 : 27, r = simY({ D: Dm, N, L: H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm), T: 0, Ts: 1, steps: 300, warm: 100, cond: 'TS', sKind: 'S1' });
    return { P: r.P, PC: r.PC, ke: r.ke0 === 0 && r.ke1 === 0, dEs: r.es1 - r.es0, es0: r.es0 }; });
  // y5: T_s を分けて置く口: スピンのエネルギーの和 = N × (自由度 ÷ 2) × T_s(三次元 3/2・二次元 1/2 —— 相対 1e-12)・並進は T のまま・T_s = T で既定と同じ数
  z.y5 = [2, 3].map((Dm) => { const N = Dm === 2 ? 25 : 27, L = H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm), st = initY(Dm, N, L, 1, 1, 1, 'rand', 2.5); let es = 0; for (let i = 0; i < st.s.length; i++) es += 0.5 * I_MOM * st.s[i] * st.s[i];
    const a = initY(Dm, N, L, 1, 1, 1, 'rand', 1), b = Dm === 3 ? Li.initState(N, L, 1, 1, 1) : Z.initState2(N, L, 1, 1, 1), bs = Dm === 3 ? b.s : b.w;
    return { es: Math.abs(es - N * (Dm === 3 ? 1.5 : 0.5) * 2.5) / es, T: Math.abs(H.kinT(st.v, N, Dm, 1) - 1), same: a.s.every((t, i) => t === bs[i]) && a.v.every((t, i) => t === b.v[i]) }; });
  // y6: やり取り(候補)は角運動量の和を保つ(相対 1e-12)・スピンのエネルギーの和を増やさない・κ_x 0 で既定と bit で同じ
  z.y6 = [2, 3].map((Dm) => { const N = Dm === 2 ? 25 : 27, L = H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm), cfg = { D: Dm, N, L, T: 1, steps: 300, warm: 100, cond: 'TS', sKind: 'S1', k: 1 };
    const a = simY(Object.assign({ kx: 0.5, spinMode: 'half', half: [Math.SQRT2, 0.3] }, cfg)), b = simY(Object.assign({ kx: 0 }, cfg)), c0 = Z.simPBC(cfg), nrm = Math.max(...a.L0.map(Math.abs), 1e-300);
    return { dL: Math.max(...a.L1.map((t, i) => Math.abs(t - a.L0[i]))) / nrm, dEs: a.es1 - a.es0, same: same(b, c0) }; });
  // y7: 1 対のやり取りの閉じた形(三次元・2 粒・1 步): ω_1′ = ω_1 + I Δ・Δ = κ g (ω_2 − ω_1) h ÷ (2 I)
  { const x = new Float64Array([0, 0, 0, 1.2, 0.5, -0.3]), s = new Float64Array([0.1, 0.2, 0.3, -0.4, 0.5, 0.9]), s0 = Float64Array.from(s), kx = 0.7, dt = 0.02, g = 1 / (1.44 + 0.25 + 0.09);
    exchangeSpins(3, x, s, 2, { nW: 2, eps: 0, m: 1 }, kx, dt, 100); const f = kx * g * dt / (2 * I_MOM);
    z.y7 = Math.max(...[0, 1, 2].map((a) => Math.abs(s[a] - (s0[a] + I_MOM * f * (s0[3 + a] - s0[a]))))); }
  // y8: 定めた手順(同じ入力で同じ数 —— 切り・やり取りつき)
  { const cfg = { D: 3, N: 27, L: 7, T: 1, steps: 200, warm: 50, cond: 'TS', sKind: 'S1', k: 1, rc: 3, kx: 0.1 }; z.y8 = { p1: simY(cfg).PC, p2: simY(cfg).PC }; }
  // y9: 箱の格子で相手を拾う口は、総当たりの切りつきの口と相対 1e-12 の内(三次元 粒 125・二次元 粒 100 —— 目が 3 つ以上並ぶ箱)
  z.y9 = [[3, 125, 0.08, 3], [2, 100, 0.2, 5]].map(([Dm, N, rho, rc]) => { const cfg = { D: Dm, N, L: H.boxL(N, rho, Dm), T: 1, steps: 200, warm: 50, cond: 'TDS', sKind: 'S1', k: 1, rc };
    const a = simY(cfg), b = simY(Object.assign({ brute: true }, cfg)); return { d: Math.abs(a.PC - b.PC) / b.PC, dc: a.cross - b.cross, nCell: Math.floor(cfg.L / rc) }; });
  // y10: (ア″) = (ア c)(丁度の式 —— 相対 1e-12)・(T) の箱で (ア′) = 第358便z の Psigned
  z.y10 = [2, 3].map((Dm) => { const N = Dm === 2 ? 25 : 27, cfg = { D: Dm, N, L: H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm), T: 1, steps: 300, warm: 100, cond: 'TS', sKind: 'S1', k: 1 }, a = simY(cfg), b = Z.simPBC(cfg);
    return { cs: Math.abs(a.PCS - a.PC) / a.PC, ps: a.Psigned === b.Psigned }; });
  // y11: 当てはめの口は、作った点(R∞ 1.01・c 0.7・α 1/3)から R∞ と c を相対 1e-12 の内で返す
  { const Ns = [64, 216, 512, 1000], f = fitFSS(Ns, Ns.map((N) => 1.01 + 0.7 * Math.pow(N, -1 / 3)), 1 / 3); z.y11 = Math.max(Math.abs(f.Rinf - 1.01) / 1.01, Math.abs(f.c - 0.7) / 0.7); }
  return z;
}
export function pureGates(z) {
  return {
    y1_defaultIsZ: z.y1.every(Boolean),
    y2_rcLongIsInf: z.y2.every((d) => d <= 1e-12),
    y3_coordIsInertT: z.y3.every((r) => r.eq && r.kin <= 1e-12 && r.cm <= DECL.zeroTol),
    y4_rotOnly: z.y4.every((r) => r.P === 0 && r.PC > 0 && r.ke && r.dEs === 0 && r.es0 > 0),
    y5_splitInit: z.y5.every((r) => r.es <= 1e-12 && r.T <= 1e-12 && r.same),
    y6_exchange: z.y6.every((r) => r.dL <= 1e-12 && r.dEs < 0 && r.same),
    y7_pairClosed: z.y7 <= 1e-15,
    y8_determ: z.y8.p1 === z.y8.p2 && z.y8.p1 > 0,
    y10_signedCoord: z.y10.every((r) => r.cs <= 1e-12 && r.ps),
    y11_fit: z.y11 <= 1e-12,
    y9_cellIsBrute: z.y9.every((r) => r.d <= 1e-12 && r.dc === 0 && r.nCell >= 3),
  };
}
