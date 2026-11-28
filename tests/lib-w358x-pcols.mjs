// 第358便x(前倒し —— 作業中の版): **論文 5 の 4 つの数え方の表を固める数 —— 純関数の lib**
//   (1) 粒の初めの並べ方を直した対照(周期の箱の格子の間隔を L ÷ side に —— x = 0 の層と x = L の層が重ならない)
//   (2) 壁の箱(壁に渡る力積)と壁を源にする箱の、粒の数への依り方と、壁に入る回数・1 回あたりの力積に分ける数え口
//   (3) 3 つの列((ア) 絶対値の流れ・(ア′) 符号つきの流れ・(ア″) 位置の進みの速さの流れ)の 3 つの冪
//   (4) 回転だけの箱(三次元)を、測る步を長くし種を増やして読む口
//   第358便y の lib(simY・initY)・第358便z の lib・第356便i の lib(dragVelP・initState・simulateWallSrc)・第356便d の lib を import して使い、本文は変えない。
//   足りない口だけをここに置き、同じ入力で既存の数と照合する零試験を置く。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//   アナロジーとしての玩具の量(現実の熱力学の記述ではない)。列を 1 つに絞らない。乱数は使わない(定めた種の線形合同)。
//
// ■ 並べ方(lattice): 'old' = 第356便i・第358便z・y の initState(格子の間隔 hh = L ÷ (side − 1) —— 壁の箱では 0 と L の壁に粒が載る並べ方。周期の箱では x = 0 と x = L の層が重なる)/
//   'fix' = 間隔 hh = L ÷ side(周期の箱で重ならない)。どちらも同じ種・同じ乱数の列(位置の揺れ 0.1 hh・速さ・スピンは同じ数 —— 位置だけが違う)。
// ■ 周期の箱 simX: 第358便y の simY と同じ手順・同じ演算の順(既定 lattice 'old' で bit で同じ —— 零試験)。測る步の倍 sm(既定 1)—— 刻みを変えずに測る時間を sm 倍に。
// ■ 壁の箱 simWallX: 第356便i の simulateWallSrc と同じ手順・同じ演算の順(M_w 0 = 第356便d の壁の箱・M_w > 0 = 壁を源にする箱 —— bit で同じ・零試験)に、数え口だけを足す:
//   壁に入る回数 nEnter(步の前に箱の内〔0 ≤ p ≤ L〕・步の後に外の座標の数)・入るときの慣性の速さの法線の成分の大きさの和・入るときの慣性の速さが壁の奥へ向いていない回数
//   (位置の進みに引きずりが足されて入った —— 「運ばれて入った」の数)・壁の力の積み上げ(力積 = Σ_步 壁の力 × h)。
//   圧力 = 壁に入る率 × 1 回あたりの力積(÷ 面積)—— この分け方は恒等式(零試験)。壁の近くの層(厚さ dNear = 1 —— 粒の直径)に居る座標の割合・
//   その層の慣性の速さの法線の成分の 2 乗の平均・引きずりの速さの法線の成分の大きさの平均も数える(壁に入る率の下がりを、近くの粒の数と速さに分ける候補の数)。
// 記号: D = 次元/N = 粒の数/L = 箱の一辺/ρ = N ÷ L^D/h = 刻み/sm = 測る步の倍/M_w = 壁の質量/種 k = 第356便i と同じ種の番号。
export const LIB_VERSION = 'w358x-pcols-lib-1';
import * as Y from './lib-w358y-spinheat.mjs';
import * as Z from './lib-w358z-dragbox2.mjs';
import * as Li from './lib-w356i-dragbox.mjs';
import * as D from './lib-w356d-drageos.mjs';
import * as H from './lib-w355g-heat3d.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

const I_MOM = D.DECL.I;
export const DECL = Object.freeze({
  h: Y.DECL.h, steps: Y.DECL.steps, warm: Y.DECL.warm, nPlane: Y.DECL.nPlane, window: Y.DECL.window, stepTol: Y.DECL.stepTol, zeroTol: Y.DECL.zeroTol,
  d3: Y.DECL.d3, d2: Y.DECL.d2,
  seedK: Y.DECL.seedK,
  seedK8: Object.freeze([0, 1, 2, 3, 4, 5, 6, 7]),     // 回転だけの箱の種 8 本(0〜2 は第358便y と同じ種)
  lattices: Object.freeze(['old', 'fix']),
  wall: Li.DECL.wall,
  wallBig: Object.freeze({ N0: 216, nScan: Li.DECL.big.nScan }),
});

/* ───────── 初めの位置(並べ方) ───────── */
/** 格子の位置(第356便i の initState・第358便z の initState2 と同じ種・同じ乱数の順)。mode 'old' = 間隔 L ÷ (side − 1)/'fix' = 間隔 L ÷ side */
export function latticePos(Dm, N, L, k, mode) {
  const rnd = H.lcg(Li.seedOf(N, k)), x = new Float64Array(N * Dm);
  const side = Math.max(2, Math.ceil(Math.pow(N - 1e-9, 1 / Dm))), hh = mode === 'fix' ? L / side : L / (side - 1);
  for (let i = 0; i < N; i++) { let kk = i; for (let ax = 0; ax < Dm; ax++) { const ix = kk % side; kk = Math.floor(kk / side); x[i * Dm + ax] = ix * hh + (rnd() - 0.5) * 0.1 * hh; } }
  return { x, hh, side };
}
/** 初めの状態: 速さとスピンは第358便y の initY のまま(位置の後に同じ乱数の列 —— 位置の乱数の数は並べ方に依らない)。lattice 'fix' のとき位置だけを差し替える */
export function initX(Dm, N, L, T, k = 0, spin = 1, spinMode = 'rand', Ts = T, lattice = 'old') {
  const st = Y.initY(Dm, N, L, T, k, spin, spinMode, Ts);
  if (lattice === 'fix') st.x = latticePos(Dm, N, L, k, 'fix').x;
  return st;
}

/* ───────── 周期の箱(第358便y の simY と同じ手順 —— 並べ方と測る步の倍を足す) ───────── */
export function simX(cfg) {
  const c = Object.assign({ D: 3, cond: 'T', sKind: 'S1', spin: 1, k: 0, steps: DECL.steps, warm: DECL.warm, dt: DECL.h, nPlane: DECL.nPlane, spinMode: 'rand', rc: Infinity, lattice: 'old', sm: 1 }, cfg);
  const Dm = c.D, N = c.N, L = c.L, m = H.DECL.m, dt = c.dt, Ts = c.Ts == null ? c.T : c.Ts, nc = Dm === 3 ? 3 : 1;
  const steps = c.sm === 1 ? c.steps : c.warm + Math.round(c.sm * (c.steps - c.warm));
  const { x, v, s } = initX(Dm, N, L, c.T, c.k, c.spin, c.spinMode, Ts, c.lattice);
  const u = new Float64Array(N * Dm), Tin = new Float64Array(N).fill(c.T);
  const P0 = D.condPrm(c.cond, c.sKind, c), V = Math.pow(L, Dm), rho = N / V;
  const nW = c.nW == null ? D.DECL.nW : c.nW, selfN = c.selfN == null ? nW : c.selfN, eps = c.eps == null ? (Dm === 3 ? DECL.d3.eps : DECL.d2.eps) : c.eps;
  const prm = { cD: P0.cD, cS1: P0.cS1, cS2: P0.cS2, nW, eps, selfW: Z.selfW(Dm, m, rho, eps, selfN), m, R: H.DECL.R, q: H.DECL.q, kRep: H.DECL.kRep, tauS: D.DECL.tauS, brute: !!c.brute };
  const active = !!(prm.cD || prm.cS1 || prm.cS2), Ls = L / c.nPlane;
  const KE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * m * v[i] * v[i]; return e; };
  const spinE = () => { let e = 0; for (let i = 0; i < s.length; i++) e += 0.5 * I_MOM * s[i] * s[i]; return e; };
  const sum = (A) => { let t = 0; for (let i = 0; i < A.length; i++) t += A[i]; return t; };
  const ke0 = KE(), tint0 = sum(Tin), es0 = spinE();
  const cell = (p) => Math.floor(p / Ls - 0.5);
  let flux = 0, fluxS = 0, fluxCS = 0, fluxC = 0, nCross = 0, nMeas = 0, sCoord = 0, sInert = 0, sU = 0, kinC = 0;
  const xs = new Float64Array(N * Dm);
  for (let st = 0; st < steps; st++) {
    if (active) Y.dragY(Dm, x, v, s, N, prm, u, L, c.rc);
    const meas = st >= c.warm;
    if (meas) xs.set(x);
    if (active) for (let i = 0; i < N * Dm; i++) x[i] += dt * (v[i] + u[i]);
    else for (let i = 0; i < N * Dm; i++) x[i] += dt * v[i];
    if (meas) {
      nMeas++;
      for (let i = 0; i < N * Dm; i++) {
        const vc = v[i] + (active ? u[i] : 0);
        const n = cell(x[i]) - cell(xs[i]);
        if (n !== 0) { const a = Math.abs(n); nCross += a; flux += a * m * Math.abs(v[i]); fluxS += n * m * v[i]; fluxC += a * m * Math.abs(vc); fluxCS += n * m * vc; }
        kinC += m * vc * vc;
      }
      for (let i = 0; i < N; i++) {
        const o = Dm * i, u0 = active ? u[o] : 0, u1 = active ? u[o + 1] : 0;
        if (Dm === 3) { const u2 = active ? u[o + 2] : 0; sCoord += Math.hypot(v[o] + u0, v[o + 1] + u1, v[o + 2] + u2); sInert += Math.hypot(v[o], v[o + 1], v[o + 2]); sU += Math.hypot(u0, u1, u2); }
        else { sCoord += Math.hypot(v[o] + u0, v[o + 1] + u1); sInert += Math.hypot(v[o], v[o + 1]); sU += Math.hypot(u0, u1); }
      }
    }
  }
  const tMeas = nMeas * dt, A = c.nPlane * Math.pow(L, Dm - 1) * Dm;
  const P = flux / (tMeas * A), Psigned = fluxS / (tMeas * A), Pkin = N * H.kinT(v, N, Dm, m) / V, PC = fluxC / (tMeas * A), PCS = fluxCS / (tMeas * A), PkinC = kinC / nMeas / Dm / V;
  return { D: Dm, N, L, rho, T: c.T, Ts, k: c.k, lattice: c.lattice, sm: c.sm, P, Psigned, PCS, PC, Pkin, PkinC, ratio: Pkin > 0 ? P / Pkin : null, cross: nCross, rate: nCross / (tMeas * A), perCross: nCross > 0 ? flux / nCross : 0,
    vCoord: sInert > 0 ? sCoord / sInert : null, uRel: sInert > 0 ? sU / sInert : null, uAbs: sU / (nMeas * N), nMeas, ke0, ke1: KE(), tint0, tint1: sum(Tin), es0, es1: spinE() };
}
const gateOf = (r) => ({ dKE: r.ke1 - r.ke0, dT: r.tint1 - r.tint0, dEs: r.es1 - r.es0 });
const pickX = (r) => ({ rho: r.rho, T: r.T, Ts: r.Ts, N: r.N, L: r.L, P: r.P, Psigned: r.Psigned, PCS: r.PCS, Pkin: r.Pkin, PkinC: r.PkinC, cross: r.cross, rate: r.rate, perCross: r.perCross, vCoord: r.vCoord, uAbs: r.uAbs, gate: gateOf(r) });
/** 1 点(周期の箱)。o: { N, L, hf, k, Ts, spinMode, lattice, sm } */
export function pointX(Dm, spec, rho, T, o = {}) {
  const gd = Dm === 3 ? DECL.d3 : DECL.d2, N = o.N || gd.N0, L = o.L || H.boxL(N, rho, Dm), hf = o.hf || 1, k = o.k || 0;
  return pickX(simX(Object.assign({}, spec, { D: Dm, N, L, k, T, Ts: o.Ts == null ? T : o.Ts, steps: DECL.steps * hf, warm: DECL.warm * hf, dt: DECL.h / hf, spinMode: o.spinMode || spec.spinMode || 'rand', lattice: o.lattice || 'old', sm: o.sm || 1 })));
}
/** 3 つの列の 3 つの冪(第358便z の powers と同じ格子 —— 密度〔箱を振る〕・密度〔粒の数を振る —— 箱の一辺は中の密度の値〕・温度)。keys: P・Psigned・PCS */
export const COLS3 = Object.freeze({ A: 'P', S: 'Psigned', C: 'PCS' });
export function powers3(Dm, spec, o = {}) {
  const gd = Dm === 3 ? DECL.d3 : DECL.d2, rg = gd.rho, rMid = rg[1], hf = o.hf || 1, k = o.k || 0, N0 = o.N0 || gd.N0, nScan = o.nScan || gd.nScan, lat = o.lattice || 'old';
  const pr = rg.map((rho) => pointX(Dm, spec, rho, 1, { N: N0, hf, k, lattice: lat }));
  const pt = gd.tScan.map((T) => pointX(Dm, spec, rMid, T, { N: N0, hf, k, lattice: lat }));
  const L0 = H.boxL(N0, rMid, Dm), pn = nScan.map((N) => pointX(Dm, spec, N / Math.pow(L0, Dm), 1, { N, L: L0, hf, k, lattice: lat }));
  const tAll = [pt[0], pr[1], pt[1]], nAll = [pn[0], pr[1], pn[1]], out = { rhoPts: pr, tPts: tAll, nPts: nAll };
  for (const [col, key] of Object.entries(COLS3)) out[col] = { aBox: H.slope(pr.map((p) => p.rho), pr.map((p) => p[key])), aN: H.slope(nAll.map((p) => p.rho), nAll.map((p) => p[key])), aT: H.slope(tAll.map((p) => p.T), tAll.map((p) => p[key])) };
  return out;
}
/** 回転だけの箱の 3 つの冪(第358便y の powersRot と同じ格子 —— T = 0・圧力は (ア″) PCS)。測る步の倍 sm を足す */
export function powersRotX(Dm, spec, o = {}) {
  const gd = Dm === 3 ? DECL.d3 : DECL.d2, rg = gd.rho, rMid = rg[1], k = o.k || 0, N0 = o.N0 || gd.N0, sm = o.sm || 1, hf = o.hf || 1, base = { k, spinMode: o.spinMode, sm, hf };
  const pr = rg.map((rho) => pointX(Dm, spec, rho, 0, Object.assign({ N: N0, Ts: 1 }, base)));
  const pt = gd.tScan.map((Ts) => pointX(Dm, spec, rMid, 0, Object.assign({ N: N0, Ts }, base)));
  const L0 = H.boxL(N0, rMid, Dm), pn = gd.nScan.map((N) => pointX(Dm, spec, N / Math.pow(L0, Dm), 0, Object.assign({ N, L: L0, Ts: 1 }, base)));
  const tAll = [pt[0], pr[1], pt[1]], nAll = [pn[0], pr[1], pn[1]], er = (p) => Y.eRot(Dm, p.Ts), key = 'PCS';
  return { rhoPts: pr, tPts: tAll, nPts: nAll, aBox: H.slope(pr.map((p) => p.rho), pr.map((p) => p[key])), aN: H.slope(nAll.map((p) => p.rho), nAll.map((p) => p[key])), aE: H.slope(tAll.map(er), tAll.map((p) => p[key])),
    coef: pr[1][key] / (pr[1].rho * Y.eRot(Dm, 1)) };
}

/* ───────── 壁の箱(第356便i の simulateWallSrc と同じ手順 + 数え口) ───────── */
export function simWallX(cfg) {
  const c = Object.assign({}, H.DECL, { cond: 'T', sKind: 'S1', spin: 1, k: 0, Mw: 0, epsW: DECL.wall.epsW, spinMode: 'rand', nve: false }, cfg);
  const Dm = 3, N = c.N, L = c.L, m = c.m, dt = c.dt;
  const { x, v, s } = Li.initState(N, L, c.Ttr, c.k, c.spin, c.spinMode);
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
  const KE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * m * v[i] * v[i]; return e; };
  const spinE = () => { let e = 0; for (let i = 0; i < N * Dm; i++) e += 0.5 * I_MOM * s[i] * s[i]; return e; };
  const sum = (A) => { let t = 0; for (let i = 0; i < A.length; i++) t += A[i]; return t; };
  walls();
  const tint0 = sum(Tin), es0 = spinE();
  let wallSum = 0, ttrSum = 0, nMeas = 0, nEnter = 0, vnEnter = 0, nCarried = 0, inWall = 0, nearW = 0, nearV2 = 0, nearU = 0;
  const dNear = c.dNear == null ? 1 : c.dNear;   // 壁の近くの層の厚さ(箱の内 —— 0 ≤ p < dNear・L − dNear < p ≤ L)
  const xs = new Float64Array(N * Dm);
  for (let st = 0; st < c.steps; st++) {
    const meas = st >= c.warm;
    if (meas) xs.set(x);
    for (let i = 0; i < N * Dm; i++) v[i] += 0.5 * dt * a[i];
    if (active) { Li.dragVelP(x, v, s, N, prm, u, Infinity, wall); for (let i = 0; i < N * Dm; i++) x[i] += dt * (v[i] + u[i]); }
    else for (let i = 0; i < N * Dm; i++) x[i] += dt * v[i];
    if (meas) for (let i = 0; i < N * Dm; i++) {
      const p0 = xs[i], p1 = x[i];
      if (p0 >= 0 && p0 <= L && (p1 < 0 || p1 > L)) { nEnter++; const vn = p1 < 0 ? -v[i] : v[i]; vnEnter += Math.abs(v[i]); if (!(vn > 0)) nCarried++; }
      if (p1 < 0 || p1 > L) inWall++;
      else if (p1 < dNear || p1 > L - dNear) { nearW++; nearV2 += v[i] * v[i]; if (active) nearU += Math.abs(u[i]); }
    }
    walls();
    for (let i = 0; i < N * Dm; i++) v[i] += 0.5 * dt * a[i];
    if (c.Ttr > 0 && !c.nve) { if ((st + 1) % c.rescaleEvery === 0) { const t = H.kinT(v, N, Dm, m); if (t > 0) { const f = Math.sqrt(c.Ttr / t); for (let i = 0; i < N * Dm; i++) v[i] *= f; } } }
    if (st >= c.warm) { wallSum += wallNow; ttrSum += H.kinT(v, N, Dm, m); nMeas++; }
  }
  const area = 2 * Dm * Math.pow(L, Dm - 1), V = Math.pow(L, Dm), tMeas = nMeas * dt;
  const P = wallSum / nMeas / area, TtrMeas = ttrSum / nMeas;
  // 分け方: P = (nEnter ÷ (tMeas × area)) × (wallSum × dt ÷ nEnter)(恒等式)
  return { N, L, rho: N / V, P, Pkin: N * TtrMeas / V, TtrMeas, nMeas, nEnter, rateEnter: nEnter / (tMeas * area), impulsePer: nEnter > 0 ? wallSum * dt / nEnter : 0,
    vnEnter: nEnter > 0 ? vnEnter / nEnter : 0, carriedFrac: nEnter > 0 ? nCarried / nEnter : 0, inWallFrac: inWall / (nMeas * N * Dm), dwell: nEnter > 0 ? inWall * dt / nEnter : 0,
    nearFrac: nearW / (nMeas * N * Dm), nearV2: nearW > 0 ? nearV2 / nearW : 0, nearUn: nearW > 0 ? nearU / nearW : 0,
    tint0, tint1: sum(Tin), es0, es1: spinE() };
}
const pickW = (r, T) => ({ rho: r.rho, T, N: r.N, L: r.L, P: r.P, Pkin: r.Pkin, Ttr: r.TtrMeas, rateEnter: r.rateEnter, impulsePer: r.impulsePer, vnEnter: r.vnEnter, carriedFrac: r.carriedFrac, inWallFrac: r.inWallFrac, dwell: r.dwell, nearFrac: r.nearFrac, nearV2: r.nearV2, nearUn: r.nearUn, gate: { dT: r.tint1 - r.tint0, dEs: r.es1 - r.es0 } });
/** 壁の箱の 1 点(並進の温度 T に保つ —— 第356便d・i の point と同じ)。box 'wall'(M_w 0)| 'wallsrc'(M_w 10) */
export function pointW(box, spec, rho, T, o = {}) {
  const N = o.N || 64, L = o.L || H.boxL(N, rho, 3), hf = o.hf || 1, k = o.k || 0;
  return pickW(simWallX(Object.assign({}, spec, { N, L, k, Tint: T, Ttr: T, Mw: box === 'wall' ? 0 : (o.Mw || DECL.wall.Mw), steps: DECL.steps * hf, warm: DECL.warm * hf, dt: DECL.h / hf })), T);
}
/** 壁の箱の 3 つの冪(第356便i の powers と同じ格子)。o: { N0, nScan, k, hf } */
export function powersW(box, spec, o = {}) {
  const rg = Li.DECL.rho3, rMid = rg[1], hf = o.hf || 1, k = o.k || 0, N0 = o.N0 || 64, nScan = o.nScan || Li.DECL.nScan3;
  const pr = rg.map((rho) => pointW(box, spec, rho, 1, { N: N0, hf, k }));
  const pt = Li.DECL.tScan.map((T) => pointW(box, spec, rMid, T, { N: N0, hf, k }));
  const L0 = H.boxL(N0, rMid, 3), pn = nScan.map((N) => pointW(box, spec, N / Math.pow(L0, 3), 1, { N, L: L0, hf, k }));
  const tAll = [pt[0], pr[1], pt[1]], nAll = [pn[0], pr[1], pn[1]];
  return { rhoPts: pr, tPts: tAll, nPts: nAll, aBox: H.slope(pr.map((p) => p.rho), pr.map((p) => p.P)), aN: H.slope(nAll.map((p) => p.rho), nAll.map((p) => p.P)), aT: H.slope(tAll.map((p) => p.T), tAll.map((p) => p.P)), mid: pr[1] };
}
export const spread = Li.spread;

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  const sameY = (a, b) => a.P === b.P && a.Psigned === b.Psigned && a.PCS === b.PCS && a.cross === b.cross && a.ke1 === b.ke1 && a.es1 === b.es1 && a.vCoord === b.vCoord;
  // q1: 並べ方 'old' の simX は第358便y の simY と bit で同じ(二次元・三次元・条件 5)
  z.q1 = [2, 3].flatMap((Dm) => { const N = Dm === 2 ? 25 : 27, L = H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm);
    return [['T', 'S1', 1, {}], ['TS', 'S1', 1, {}], ['TS', 'S1', -1, {}], ['TD', 'S1', 1, {}], ['TS', 'S1', 1, { T: 0, Ts: 1 }]].map(([cond, sKind, spin, o]) => {
      const cfg = Object.assign({ D: Dm, N, L, T: 1, steps: 300, warm: 100, cond, sKind, spin, k: 1 }, o); return sameY(simX(cfg), Y.simY(cfg)); }); });
  // q2: latticePos('old') は第356便i の initState・第358便z の initState2 の位置と bit で同じ(種 0・2)
  z.q2 = [[3, 64], [3, 216], [2, 64], [2, 225]].flatMap(([Dm, N]) => [0, 2].map((k) => { const L = H.boxL(N, Dm === 3 ? 0.08 : 0.2, Dm), a = latticePos(Dm, N, L, k, 'old').x, b = Dm === 3 ? Li.initState(N, L, 1, k).x : Z.initState2(N, L, 1, k).x; return a.every((t, i) => t === b[i]); }));
  // q3: 周期の箱で巻いた座標の一番近い 2 粒の距離 ÷ 格子の間隔 L ÷ side: 'old' は層が重なり小さい(< 0.3)・'fix' は 0.8 を越える。速さとスピンは並べ方に依らず同じ数
  z.q3 = [[3, 64], [3, 216], [2, 64], [2, 225]].map(([Dm, N]) => { const L = H.boxL(N, Dm === 3 ? 0.08 : 0.2, Dm), side = Math.round(Math.pow(N, 1 / Dm)), hf = L / side;
    const md = (x) => { let b = Infinity; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { let d2 = 0; for (let a = 0; a < Dm; a++) { let t = x[Dm * i + a] - x[Dm * j + a]; t -= L * Math.round(t / L); d2 += t * t; } b = Math.min(b, d2); } return Math.sqrt(b) / hf; };
    const o = initX(Dm, N, L, 1, 0, 1, 'rand', 1, 'old'), f = initX(Dm, N, L, 1, 0, 1, 'rand', 1, 'fix');
    return { Dm, N, old: md(o.x), fix: md(f.x), vs: o.v.every((t, i) => t === f.v[i]) && o.s.every((t, i) => t === f.s[i]) }; });
  // q4: 'fix' の (T) の箱で (ア) ÷ (イ) は 1 の近く(面の格子の離散の内)・(ア′) = (ア)・座標変換の口は熱を生まない(丁度 0)
  z.q4 = [2, 3].map((Dm) => { const N = Dm === 2 ? 64 : 64, L = H.boxL(N, Dm === 2 ? 0.2 : 0.08, Dm), t = simX({ D: Dm, N, L, T: 1, lattice: 'fix' }), s = simX({ D: Dm, N, L, T: 1, steps: 300, warm: 100, cond: 'TS', sKind: 'S1', lattice: 'fix' });
    return { ratio: t.ratio, signed: t.Psigned / t.P, dKE: s.ke1 - s.ke0, dT: s.tint1 - s.tint0, dEs: s.es1 - s.es0 }; });
  // q5: simWallX は第356便i の simulateWallSrc と bit で同じ(M_w 0・10/(T)・(S1)・種 1)・M_w 0 の種 0 は第356便d の simulate と相対 1e-12 の内
  { const cfg = { N: 27, L: 6, Tint: 1, Ttr: 1, steps: 300, warm: 100, dt: 0.02 };
    z.q5 = [[0, 'T'], [0, 'TS'], [10, 'TS'], [10, 'TD']].map(([Mw, cond]) => { const a = simWallX(Object.assign({ Mw, cond, sKind: 'S1', k: 1 }, cfg)), b = Li.simulateWallSrc(Object.assign({ Mw, cond, sKind: 'S1', k: 1 }, cfg)); return a.P === b.P && a.TtrMeas === b.TtrMeas && a.es1 === b.es1; });
    const a0 = simWallX(Object.assign({ Mw: 0, cond: 'TS', sKind: 'S1', k: 0 }, cfg)), d0 = D.simulate(Object.assign({ seed: H.DECL.seed + 27, cond: 'TS', sKind: 'S1' }, cfg)); z.q5d = Math.abs(a0.P - d0.P) / d0.P; }
  // q6: 壁の圧力 = 壁に入る率 × 1 回あたりの力積(恒等式 —— 相対 1e-12)・(T) の箱の運ばれて入った割合は 0(慣性の速さだけで入る)
  { const cfg = { N: 27, L: 6, Tint: 1, Ttr: 1, steps: 400, warm: 100, dt: 0.02 }, t = simWallX(Object.assign({ cond: 'T' }, cfg)), s = simWallX(Object.assign({ cond: 'TS', sKind: 'S1' }, cfg));
    z.q6 = { idT: Math.abs(t.rateEnter * t.impulsePer - t.P) / t.P, idS: Math.abs(s.rateEnter * s.impulsePer - s.P) / s.P, carT: t.carriedFrac, carS: s.carriedFrac, nT: t.nEnter }; }
  // q7: 測る步の倍 sm 1 は既定と bit で同じ・sm 2 は測る步の数が 2 倍
  { const cfg = { D: 3, N: 27, L: H.boxL(27, 0.08, 3), T: 0, Ts: 1, steps: 300, warm: 100, cond: 'TS', sKind: 'S1', k: 0 }, a = simX(cfg), b = simX(Object.assign({ sm: 1 }, cfg)), c2 = simX(Object.assign({ sm: 2 }, cfg)); z.q7 = { same: a.PCS === b.PCS && a.nMeas === b.nMeas, n2: c2.nMeas / a.nMeas }; }
  // q8: 定めた手順(同じ入力で同じ数 —— 'fix'・壁の箱)
  { const cfg = { D: 2, N: 25, L: 9, T: 1, steps: 200, warm: 50, cond: 'TS', sKind: 'S1', k: 1, lattice: 'fix' }, w = { N: 27, L: 6, Tint: 1, Ttr: 1, steps: 200, warm: 50, cond: 'TS', sKind: 'S1', k: 2, Mw: 10 };
    z.q8 = { p1: simX(cfg).P, p2: simX(cfg).P, w1: simWallX(w).P, w2: simWallX(w).P }; }
  return z;
}
export function pureGates(z) {
  return {
    q1_oldIsY: z.q1.every(Boolean),
    q2_posOldIsI: z.q2.every(Boolean),
    q3_fixNoOverlap: z.q3.every((r) => r.old < 0.3 && r.fix > 0.8 && r.vs),
    q4_fixFluxIsKin: z.q4.every((r) => Math.abs(r.ratio - 1) <= DECL.zeroTol && Math.abs(r.signed - 1) <= 1e-12 && r.dKE === 0 && r.dT === 0 && r.dEs === 0),
    q5_wallIsI: z.q5.every(Boolean) && z.q5d <= 1e-12,
    q6_wallSplit: z.q6.idT <= 1e-12 && z.q6.idS <= 1e-12 && z.q6.carT === 0 && z.q6.nT > 0,
    q7_sm: z.q7.same && z.q7.n2 === 2,
    q8_determ: z.q8.p1 === z.q8.p2 && z.q8.p1 > 0 && z.q8.w1 === z.q8.w2 && z.q8.w1 > 0,
  };
}
