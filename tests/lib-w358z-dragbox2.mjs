// 第358便z(前倒し —— 作業中の版): **論文 5 の「斥力に見えたのは引きずり」の診断の第 3 ラウンド —— 引きずる側の回転の分 (S1) を主の候補として数え直す純関数の lib**
//   原仮定者の回答(2026-11-26)「推奨」(推奨 = 引きずる側の回転の分を、主の候補に置く —— 二次元の箱と、粒を増やした箱で数え直してから、列として書く)。
//   第356便i の lib tests/lib-w356i-dragbox.mjs(周期の箱 simulatePBC・最近の像の引きずりの速さ dragVelP・初めの状態 initState)と第356便d の lib を import して使い、本文は変えない。
//   足りない口(二次元の周期の箱・重みの次数 n に合わせた自分の重み・(ア) を「横切りの数」と「1 回あたりの大きさ」に分けて数える口)だけをここに置き、
//   同じ入力で第356便i の数と照合する零試験を置く。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//   アナロジーとしての玩具の量(現実の熱力学の記述ではない)。列を 1 つに絞らない(候補の表)。乱数は使わない(定めた種の線形合同)。
//
// ■ 周期の箱(次元 D = 2 か 3・壁なし・斥力 0・力 0): 引きずりは座標変換(x ← x + h (v + u))。慣性の速さは走行の間ずっと変わらない(温度の掛け直しは使わない)。
//   D = 3 は第356便i の simulatePBC と同じ手順・同じ数(零試験 —— 横切りの分け方と門の量を足しただけ)。
// ■ 二次元(D = 2): スピンはスカラー ω(角速度の z の成分)。(S1) の回転の分は ω_j ẑ × (p_i − p_j) = ω_j (−dy, dx)。(D)(S2) は三次元と同じ式を 2 成分で。
//   三次元の口へ z = 0・s = (0, 0, ω) を入れたものと同じ数(零試験)。
//   スピンの大きさ: ω₀(T) = √(T ÷ I)(I = ½ m R² —— 回転の自由度 1 の等分配 ½ I ω₀² = T/2 の宣言。三次元は第356便d の s₀(T) = √(3T ÷ I) —— 自由度 3)。
//   向きは定めた種で ± を散らす(rand)。「スピンを逆にした走行」は ω → −ω。
//   重み w_ij = m_j ÷ (d_ij² + ε²)^(n/2)・自分の重み w_ii は B(同じ面積の円 R_c = √(m ÷ (π ρ)) の内の核の積分):
//     n = 2: w_ii = π ρ ln(1 + R_c² ÷ ε²)(ε = 0 では発散する —— 二次元の既定は ε = 粒の半径 R(第355便g の DECL.R = 0.5)を対と自分の両方に)/
//     n = 1: w_ii = 2 π ρ (√(R_c² + ε²) − ε)(ε = 0 で有限 2 π ρ R_c)。
//   三次元の自分の重みは第337便e の selfWeightB(n = 1 か 2 —— 本 lib の既定は「自分の重みの次数 = 対の重みの次数 n」。第356便d・i は n を振るときも自分の重みを n = 2 の式のままにした —— 比べる点として口を残す)。
// ■ 圧力: (ア) 面を横切る運動量の流れ P = Σ_横切り m abs(v_n) ÷ (測る時間 × 面の数 × 面の大きさ × D)(二次元の「面」は線 —— 大きさ L)・
//   (イ) 並進の運動の圧力 P_kin = N m ⟨v²⟩ ÷ D ÷ 体積(二次元は面積)。(ア) = 横切りの率 n_c(単位時間・単位の面あたりの横切りの数)× 1 回あたりの大きさ ⟨m abs(v_n)⟩_c。
// 記号: D = 次元/N = 粒の数/L = 箱の一辺/ρ = N ÷ L^D/h = 刻み/c_S1 = (S1) の係数/n = 重みの次数/ε = 重みの軟化の長さ/種 k = 第356便i と同じ種の番号。
export const LIB_VERSION = 'w358z-dragbox2-lib-1';
import * as Li from './lib-w356i-dragbox.mjs';
import * as D from './lib-w356d-drageos.mjs';
import * as H from './lib-w355g-heat3d.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

const I_MOM = D.DECL.I;
/** 二次元のスピンの大きさ ω₀(T) = √(T ÷ I)(回転の自由度 1) */
export const w0Of2 = (T) => Math.sqrt(T / I_MOM);

export const DECL = Object.freeze({
  seedK: Li.DECL.seedK, nPlane: Li.DECL.nPlane, h: Li.DECL.h, steps: Li.DECL.steps, warm: Li.DECL.warm, window: Li.DECL.window, stepTol: Li.DECL.stepTol,
  d3: Object.freeze({ rho: Li.DECL.rho3, tScan: Li.DECL.tScan, N0: 64, nScan: Li.DECL.nScan3, sizes: Object.freeze([64, 216, 512]), nScan216: Li.DECL.big.nScan, eps: D.DECL.eps }),
  d2: Object.freeze({ rho: Object.freeze([0.05, 0.2, 0.8]), tScan: Object.freeze([0.5, 2]), N0: 64, nScan: Object.freeze([36, 100]), sizes: Object.freeze([64, 225, 529]), eps: H.DECL.R }),   // 二次元の格子は第355便i の rho2・nScan2 と同じ
  cS1Grid: Object.freeze([0.25, 0.5, 1, 2, 4]),
  nGrid: Object.freeze([1, 2]),
  zeroTol: Li.DECL.zeroTol,
});

/* ───────── 自分の重み(次元 D・次数 n) ───────── */
export function selfW(D_, m, rho, eps, n) {
  if (D_ === 3) return selfWeightB(m, rho, eps, n);
  if (!(n === 1 || n === 2)) throw new RangeError('selfW: 二次元の n は 1 か 2');
  const Rc = Math.sqrt(m / (Math.PI * rho));
  if (n === 2) { if (!(eps > 0)) throw new RangeError('selfW: 二次元の n 2 は ε > 0(ε 0 では発散)'); return Math.PI * rho * Math.log(1 + Rc * Rc / (eps * eps)); }
  return 2 * Math.PI * rho * (Math.sqrt(Rc * Rc + eps * eps) - eps);
}

/* ───────── 二次元の引きずりの速さ(最近の像) ───────── */
/** x・v は長さ 2N、w は長さ N(スカラーのスピン)。第356便i の dragVelP と同じ式・同じ演算の順(z = 0 の埋め込みで同じ数 —— 零試験) */
export function dragVel2(x, v, w, N, prm, u, Lp = Infinity) {
  const { cD = 0, cS1 = 0, cS2 = 0, nW = 2, eps = 0, selfW: sW, m = 1, R = H.DECL.R, q = H.DECL.q, kRep = H.DECL.kRep, tauS = D.DECL.tauS } = prm;
  u.fill(0);
  if (!(cD || cS1 || cS2)) return u;
  const e2 = eps * eps, half = nW / 2, per = Number.isFinite(Lp) && Lp > 0, iL = per ? 1 / Lp : 0;
  for (let i = 0; i < N; i++) {
    const xi = x[2 * i], yi = x[2 * i + 1];
    let W = sW, nx = 0, ny = 0, sx = 0, sy = 0, rx = 0, ry = 0;
    const si2 = w ? w[i] * w[i] : 0;
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      let dx = xi - x[2 * j], dy = yi - x[2 * j + 1];
      if (per) { dx -= Lp * Math.round(dx * iL); dy -= Lp * Math.round(dy * iL); }
      const d2 = dx * dx + dy * dy + 0 * 0;
      if (cD || cS1) {
        const qq = d2 + e2, wt = m / (half === 1 ? qq : Math.pow(qq, half));
        W += wt;
        if (cD) { nx += wt * (v[2 * j] - v[2 * i]); ny += wt * (v[2 * j + 1] - v[2 * i + 1]); }
        if (cS1) { const c = w[j]; sx += wt * (0 * 0 - c * dy); sy += wt * (c * dx - 0 * 0); }
      }
      if (cS2) {
        const d = Math.sqrt(d2), gi = H.gOf(R, d, q), sj2 = w[j] * w[j];
        const f = kRep * (m * m / (m + m)) * (si2 * gi * gi + sj2 * gi * gi) / m;
        rx += f * dx; ry += f * dy;
      }
    }
    u[2 * i] = (cD * nx + cS1 * sx) / W + cS2 * tauS * rx;
    u[2 * i + 1] = (cD * ny + cS1 * sy) / W + cS2 * tauS * ry;
  }
  return u;
}

/* ───────── 初めの状態(二次元 —— 第356便i の initState と同じ種・同じ手順を 2 成分で) ───────── */
export function initState2(N, L, T, k = 0, spin = 1, spinMode = 'rand') {
  const Dm = 2, m = H.DECL.m, rnd = H.lcg(Li.seedOf(N, k));
  const x = new Float64Array(N * Dm), v = new Float64Array(N * Dm), w = new Float64Array(N);
  const side = Math.max(2, Math.ceil(Math.pow(N - 1e-9, 1 / Dm))), hh = L / (side - 1);
  for (let i = 0; i < N; i++) { let kk = i; for (let ax = 0; ax < Dm; ax++) { const ix = kk % side; kk = Math.floor(kk / side); x[i * Dm + ax] = ix * hh + (rnd() - 0.5) * 0.1 * hh; } }
  if (T > 0) {
    for (let i = 0; i < N * Dm; i++) { const u1 = rnd(), u2 = rnd(); v[i] = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); }
    for (let ax = 0; ax < Dm; ax++) { let sm = 0; for (let i = 0; i < N; i++) sm += v[i * Dm + ax]; sm /= N; for (let i = 0; i < N; i++) v[i * Dm + ax] -= sm; }
    const t = H.kinT(v, N, Dm, m); if (t > 0) { const f = Math.sqrt(T / t); for (let i = 0; i < N * Dm; i++) v[i] *= f; }
  }
  const mag = w0Of2(T) * (spin < 0 ? -1 : 1), r = H.lcg(Li.spinSeedOf(N, k));
  for (let i = 0; i < N; i++) w[i] = spinMode === 'z' ? mag : (r() < 0.5 ? -mag : mag);
  return { x, v, w };
}

/* ───────── 周期の箱(D = 2・3) ───────── */
/**
 * cfg: { D(2|3), N, L, T, cond, sKind, spin, k, steps, warm, dt, nPlane, nW, selfN(自分の重みの次数 —— 既定 = nW), eps, cD・cS1・cS2 の上書き }
 * 戻り: P(ア)・Psigned・Pkin(イ)・ratio・cross・rate(横切りの率)・perCross(1 回あたりの大きさ)・vCoord・uRel(引きずりの速さ ÷ 慣性の速さの平均)・selfShare(w_ii ÷ W の平均)・門の量
 */
export function simPBC(cfg) {
  const c = Object.assign({ D: 3, cond: 'T', sKind: 'S1', spin: 1, k: 0, steps: DECL.steps, warm: DECL.warm, dt: DECL.h, nPlane: DECL.nPlane, spinMode: 'rand' }, cfg);
  const Dm = c.D, N = c.N, L = c.L, m = H.DECL.m, dt = c.dt;
  const st0 = Dm === 3 ? Li.initState(N, L, c.T, c.k, c.spin, c.spinMode) : initState2(N, L, c.T, c.k, c.spin, c.spinMode);
  const x = st0.x, v = st0.v, s = Dm === 3 ? st0.s : st0.w;
  const u = new Float64Array(N * Dm), Tin = new Float64Array(N).fill(c.T);
  const P0 = D.condPrm(c.cond, c.sKind, c), V = Math.pow(L, Dm), rho = N / V;
  const nW = c.nW == null ? D.DECL.nW : c.nW, selfN = c.selfN == null ? nW : c.selfN, eps = c.eps == null ? (Dm === 3 ? DECL.d3.eps : DECL.d2.eps) : c.eps;
  const prm = { cD: P0.cD, cS1: P0.cS1, cS2: P0.cS2, nW, eps, selfW: selfW(Dm, m, rho, eps, selfN), m, R: H.DECL.R, q: H.DECL.q, kRep: H.DECL.kRep, tauS: D.DECL.tauS };
  const active = !!(prm.cD || prm.cS1 || prm.cS2), Ls = L / c.nPlane;
  const drag = Dm === 3 ? (() => Li.dragVelP(x, v, s, N, prm, u, L)) : (() => dragVel2(x, v, s, N, prm, u, L));
  const KE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * m * v[i] * v[i]; return e; };
  const spinE = () => { let e = 0; for (let i = 0; i < s.length; i++) e += 0.5 * I_MOM * s[i] * s[i]; return e; };
  const sum = (A) => { let t = 0; for (let i = 0; i < A.length; i++) t += A[i]; return t; };
  const ke0 = KE(), tint0 = sum(Tin), es0 = spinE();
  const cell = (p) => Math.floor(p / Ls - 0.5);
  let flux = 0, fluxS = 0, nCross = 0, nMeas = 0, sCoord = 0, sInert = 0, sU = 0;
  const xs = new Float64Array(N * Dm);
  for (let st = 0; st < c.steps; st++) {
    if (active) drag();
    const meas = st >= c.warm;
    if (meas) xs.set(x);
    if (active) for (let i = 0; i < N * Dm; i++) x[i] += dt * (v[i] + u[i]);
    else for (let i = 0; i < N * Dm; i++) x[i] += dt * v[i];
    if (meas) {
      nMeas++;
      for (let i = 0; i < N * Dm; i++) {
        const n = cell(x[i]) - cell(xs[i]);
        if (n !== 0) { const a = Math.abs(n); nCross += a; flux += a * m * Math.abs(v[i]); fluxS += n * m * v[i]; }
      }
      for (let i = 0; i < N; i++) {
        const o = Dm * i, u0 = active ? u[o] : 0, u1 = active ? u[o + 1] : 0;
        if (Dm === 3) { const u2 = active ? u[o + 2] : 0; sCoord += Math.hypot(v[o] + u0, v[o + 1] + u1, v[o + 2] + u2); sInert += Math.hypot(v[o], v[o + 1], v[o + 2]); sU += Math.hypot(u0, u1, u2); }
        else { sCoord += Math.hypot(v[o] + u0, v[o + 1] + u1); sInert += Math.hypot(v[o], v[o + 1]); sU += Math.hypot(u0, u1); }
      }
    }
  }
  const tMeas = nMeas * dt, A = c.nPlane * Math.pow(L, Dm - 1) * Dm;
  const P = flux / (tMeas * A), Psigned = fluxS / (tMeas * A), Pkin = N * H.kinT(v, N, Dm, m) / V;
  return { D: Dm, N, L, rho, T: c.T, k: c.k, P, Psigned, Pkin, ratio: P / Pkin, cross: nCross, rate: nCross / (tMeas * A), perCross: nCross > 0 ? flux / nCross : 0,
    vCoord: sCoord / sInert, uRel: sU / sInert, selfW: prm.selfW, nMeas, ke0, ke1: KE(), tint0, tint1: sum(Tin), es0, es1: spinE() };
}

/* ───────── 点と 3 つの冪(D = 2・3) ───────── */
const gateOf = (r) => ({ dKE: r.ke1 - r.ke0, dT: r.tint1 - r.tint0, dEs: r.es1 - r.es0, ke0: r.ke0, tint0: r.tint0, es0: r.es0 });
/** 1 点。o.via 'i' で三次元を第356便i の simulatePBC そのものに通す(既定 —— D 3 で nW・selfN の上書きが無いとき) */
export function point(Dm, spec, rho, T, o = {}) {
  const gd = Dm === 3 ? DECL.d3 : DECL.d2, N = o.N || gd.N0, L = o.L || H.boxL(N, rho, Dm), hf = o.hf || 1, k = o.k || 0;
  const base = { N, L, k, T, steps: DECL.steps * hf, warm: DECL.warm * hf, dt: DECL.h / hf };
  const useI = Dm === 3 && spec.nW == null && spec.selfN == null && !o.mine;
  const r = useI ? Li.simulatePBC(Object.assign({}, spec, base)) : simPBC(Object.assign({}, spec, base, { D: Dm }));
  const tMeas = r.nMeas * base.dt, A = DECL.nPlane * Math.pow(L, Dm - 1) * Dm;
  return { rho: r.rho, T, N, P: r.P, Pkin: r.Pkin, ratio: r.ratio, cross: r.cross, rate: r.cross / (tMeas * A), perCross: r.cross > 0 ? r.P * tMeas * A / r.cross : 0,
    vCoord: r.vCoord, uRel: r.uRel, gate: gateOf(r) };
}
/** 3 つの冪(第355便i・第356便d・i と同じ測り方 —— 密度〔箱を振る〕・密度〔粒の数を振る —— 箱の一辺は中の密度の値〕・温度) */
export function powers(Dm, spec, o = {}) {
  const gd = Dm === 3 ? DECL.d3 : DECL.d2, rg = gd.rho, rMid = rg[1], hf = o.hf || 1, k = o.k || 0, N0 = o.N0 || gd.N0, nScan = o.nScan || gd.nScan;
  const pr = rg.map((rho) => point(Dm, spec, rho, 1, { N: N0, hf, k }));
  const pt = gd.tScan.map((T) => point(Dm, spec, rMid, T, { N: N0, hf, k }));
  const L0 = H.boxL(N0, rMid, Dm), pn = nScan.map((N) => point(Dm, spec, N / Math.pow(L0, Dm), 1, { N, L: L0, hf, k }));
  const tAll = [pt[0], pr[1], pt[1]], nAll = [pn[0], pr[1], pn[1]];
  const aBox = H.slope(pr.map((p) => p.rho), pr.map((p) => p.P)), aN = H.slope(nAll.map((p) => p.rho), nAll.map((p) => p.P)), aT = H.slope(tAll.map((p) => p.T), tAll.map((p) => p.P));
  return { rhoPts: pr, tPts: tAll, nPts: nAll, aBox, aN, aT, mid: pr[1], pMid: pr[1].P, ratioMid: pr[1].ratio };
}
export const spread = Li.spread;
export const withinWidth = Li.withinWidth;

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {}, rnd = H.lcg(358201), N = 9;
  const xs = Float64Array.from({ length: 2 * N }, () => 4 * rnd()), vs = Float64Array.from({ length: 2 * N }, () => rnd() - 0.5), ws = Float64Array.from({ length: N }, () => 2 * rnd() - 1);
  const emb = (a2) => { const a3 = new Float64Array(3 * N); for (let i = 0; i < N; i++) { a3[3 * i] = a2[2 * i]; a3[3 * i + 1] = a2[2 * i + 1]; } return a3; };
  const x3 = emb(xs), v3 = emb(vs), s3 = new Float64Array(3 * N); for (let i = 0; i < N; i++) s3[3 * i + 2] = ws[i];
  const prm = (o) => Object.assign({ cD: 0, cS1: 0, cS2: 0, nW: 2, eps: 0.5, selfW: 0.7, m: 1 }, o);
  // x1: 二次元の口 = 三次元の口に z = 0・s = (0, 0, ω) を入れたもの(D・S1・S2 —— 周期 5 と無限)
  z.x1 = [5, Infinity].flatMap((Lp) => ['cD', 'cS1', 'cS2'].map((kk) => { const a = dragVel2(xs, vs, ws, N, prm({ [kk]: 1 }), new Float64Array(2 * N), Lp), b = Li.dragVelP(x3, v3, s3, N, prm({ [kk]: 1 }), new Float64Array(3 * N), Lp);
    let d = 0, zz = 0; for (let i = 0; i < N; i++) { d = Math.max(d, Math.abs(a[2 * i] - b[3 * i]), Math.abs(a[2 * i + 1] - b[3 * i + 1])); zz = Math.max(zz, Math.abs(b[3 * i + 2])); } return { d, zz }; }));
  // x2: 三次元の simPBC は第356便i の simulatePBC と同じ数(条件 4 —— 圧力・横切りの数・門の量)
  { const L2 = H.boxL(27, 0.08, 3); z.x2 = [['T', 'S1', 1], ['TS', 'S1', 1], ['TS', 'S1', -1], ['TD', 'S1', 1], ['TS', 'S2', 1]].map(([cond, sKind, spin]) => { const cfg = { N: 27, L: L2, T: 1, steps: 300, warm: 100, cond, sKind, spin, k: 1 };
    const a = simPBC(Object.assign({ D: 3 }, cfg)), b = Li.simulatePBC(cfg); return { P: a.P === b.P, cross: a.cross === b.cross, ke: a.ke1 === b.ke1 && a.es1 === b.es1, vC: a.vCoord === b.vCoord }; }); }
  // x3: 二次元の (T) で (ア) = (イ)(面の格子を横切る数の離散の内 —— 3 つの種)・符号つき = (ア)
  z.x3 = DECL.seedK.map((k) => { const r = simPBC({ D: 2, N: 64, L: H.boxL(64, 0.2, 2), T: 1, k }); return { ratio: r.ratio, signed: r.Psigned / r.P }; });
  // x4: 周期の箱(二次元・三次元)で、座標変換の口は慣性の運動エネルギー・内部の温度・スピンのエネルギーを変えない(丁度 0)・初めの値は (T) と同じ
  z.x4 = [2, 3].flatMap((Dm) => { const N4 = Dm === 2 ? 25 : 27, L4 = H.boxL(N4, Dm === 2 ? 0.2 : 0.08, Dm), base = simPBC({ D: Dm, N: N4, L: L4, T: 1, steps: 200, warm: 0 });
    return [['TD', 'S1', 1, {}], ['TS', 'S1', 1, {}], ['TS', 'S1', -1, {}], ['TS', 'S2', 1, {}], ['TS', 'S1', 1, { cS1: 4 }], ['TS', 'S1', 1, { nW: 1 }]].map(([cond, sKind, spin, o]) => { const r = simPBC(Object.assign({ D: Dm, N: N4, L: L4, T: 1, steps: 200, warm: 0, cond, sKind, spin }, o));
      return { D: Dm, dKE: r.ke1 - r.ke0, dT: r.tint1 - r.tint0, dEs: r.es1 - r.es0, same: r.ke0 === base.ke0 && r.es0 === base.es0 && r.tint0 === base.tint0 }; }); });
  // x5: c_S1 0 の走行は (T) と bit で同じ(二次元・三次元・第356便i の口)
  z.x5 = [2, 3].map((Dm) => { const N5 = Dm === 2 ? 25 : 27, L5 = H.boxL(N5, Dm === 2 ? 0.2 : 0.08, Dm), cfg = { D: Dm, N: N5, L: L5, T: 1, steps: 300, warm: 100 };
    const a = simPBC(Object.assign({ cond: 'TS', sKind: 'S1', cS1: 0 }, cfg)), b = simPBC(cfg); return { a: a.P, b: b.P, ca: a.cross, cb: b.cross }; });
  // x6: 自分の重み: 三次元は第337便e の selfWeightB と同じ数・二次元の n 1(ε 0)= 2 π ρ R_c・n 2 は数の積分(台形 4000 区間)と相対 1e-6 の内
  { const rho = 0.2, Rc = Math.sqrt(1 / (Math.PI * rho)), e = 0.5, M = 4000; let q = 0; for (let i = 0; i <= M; i++) { const r = Rc * i / M, f = 2 * Math.PI * rho * r / (r * r + e * e); q += (i === 0 || i === M ? 0.5 : 1) * f; } q *= Rc / M;
    z.x6 = { d3: selfW(3, 1, 0.08, 0, 2) === selfWeightB(1, 0.08, 0, 2) && selfW(3, 1, 0.08, 0, 1) === selfWeightB(1, 0.08, 0, 1), n1: Math.abs(selfW(2, 1, rho, 0, 1) - 2 * Math.PI * rho * Rc), n2: Math.abs(selfW(2, 1, rho, e, 2) - q) / q }; }
  // x7: 二次元の 1 対の (S1): 2 粒・ω_2 だけ・自分の重み w_s のとき u_1 = c ω_2 w (−dy, dx) ÷ (w_s + w)(閉じた形)
  { const x2 = new Float64Array([0.3, 0.4, 1.5, -0.2]), w2 = new Float64Array([0, 0.8]), uu = dragVel2(x2, new Float64Array(4), w2, 2, prm({ cS1: 1 }), new Float64Array(4)), dx = -1.2, dy = 0.6, wt = 1 / (dx * dx + dy * dy + 0.25), f = 0.8 * wt / (0.7 + wt);
    z.x7 = Math.max(Math.abs(uu[0] - f * (-dy)), Math.abs(uu[1] - f * dx)); }
  // x8: 二次元の初めの状態: 並進の温度 = T・重心の速さ 0・スピンの大きさ ω₀(T)・± の両方が在る
  { const st = initState2(64, 10, 1.3, 2); let px = 0, py = 0; for (let i = 0; i < 64; i++) { px += st.v[2 * i]; py += st.v[2 * i + 1]; }
    z.x8 = { T: H.kinT(st.v, 64, 2, 1), p: Math.hypot(px, py), w: st.w.every((t) => Math.abs(Math.abs(t) - w0Of2(1.3)) <= 1e-15), both: st.w.some((t) => t > 0) && st.w.some((t) => t < 0) }; }
  // x9: (ア) = 横切りの率 × 1 回あたりの大きさ(分けた 2 つの積が元の数)
  { const r = simPBC({ D: 2, N: 25, L: H.boxL(25, 0.2, 2), T: 1, steps: 300, warm: 100, cond: 'TS', sKind: 'S1' }); z.x9 = Math.abs(r.rate * r.perCross - r.P) / r.P; }
  // x10: 定めた手順(同じ入力で同じ数 —— 二次元)
  { const cfg = { D: 2, N: 25, L: 9, T: 1, steps: 200, warm: 50, cond: 'TDS', sKind: 'S1', k: 1 }; z.x10 = { p1: simPBC(cfg).P, p2: simPBC(cfg).P }; }
  return z;
}
export function pureGates(z) {
  return {
    x1_2dIs3dZ0: z.x1.every((r) => r.d <= 1e-15 && r.zz === 0),
    x2_3dIsI: z.x2.every((r) => r.P && r.cross && r.ke && r.vC),
    x3_fluxIsKin2d: z.x3.every((r) => Math.abs(r.ratio - 1) <= DECL.zeroTol && Math.abs(r.signed - 1) <= 1e-12),
    x4_noHeat: z.x4.every((r) => r.dKE === 0 && r.dT === 0 && r.dEs === 0 && r.same),
    x5_cS10IsT: z.x5.every((r) => r.a === r.b && r.ca === r.cb && r.a > 0),
    x6_selfW: z.x6.d3 && z.x6.n1 <= 1e-15 && z.x6.n2 <= 1e-6,
    x7_pairClosed: z.x7 <= 1e-15,
    x8_init2d: Math.abs(z.x8.T - 1.3) <= 1e-12 && z.x8.p <= 1e-12 && z.x8.w && z.x8.both,
    x9_fluxSplit: z.x9 <= 1e-12,
    x10_determ: z.x10.p1 === z.x10.p2 && z.x10.p1 > 0,
  };
}
