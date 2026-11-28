// 第358便n(前倒し —— 探索の第 6 ラウンドの版): **気体の圧力を、スピンと引きずりから数える —— 分け前が箱の大きさに依らない形(重みの和の打ち切り・候補の列)・摩擦の仕事率の慣性モーメントの入り方・熱を通す仕切り —— の純関数の lib**
//   第 5 ラウンドの lib(tests/lib-w358p-vbox5.mjs)・第 4 ラウンドの lib(tests/lib-w358q-vbox4.mjs)ほかを import して口を借り、本文は変えない。
//   足りない口だけをここに置き、同じ入力で既存の数と同じになる零試験を置く(n1〜n6)。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の文(2026-11-26)「…体積の変わる箱を用意し、圧力、体積、温度の関係を、スピンと並進引きずりでフィットさせる。それにより、温度をスピンと密度で表現出来る。異なるスピンの粒子が混ざっても、互いの軸引きずりで平衡になる。…」
//   「熱エネルギーが平衡になるには、スピンの伝達による収支が揃う必要がある」/「摩擦熱: 日常スケールで接触していても、ミクロでは接触していない。しかし、非常に近い距離で動く事で強烈な軸引きずりを起こす。…」(2026-11-26)
//
// ■ 足した口(どれも「候補」):
//   (1) frictionStepN: 第 5 ラウンドの摩擦の口(frictionStepX)に、
//       (a) 重みの和の打ち切り wRc(W_i = 自分の重み + Σ_{j: d_ij ≤ wRc} m ÷ d_ij² —— 分子〔Ω の対の項〕は打ち切らない。分子の項は d^−3 で収まるので)、
//       (b) 仕事率の慣性モーメントの入り方 law: 'i'(受け手の I_i —— いまの形)/'ii'(I を外す —— 定数 I₀)/'iii'(源の I —— 対の項の重み c_ij で平均した Σ_j c_ij I_j。伝達の則の (i)〜(iii) と同じ並べ)
//           仕事率 P_i = k_f J_i max(ω_i, Ω_i) abs(Ω_i⊥)²。スピンの更新は受け手の I_i で(エネルギーは閉じる)。
//       (c) 熱を通す仕切り cross(真で、違う側の対にも摩擦 —— 分子・分母とも全部の j。自分の重みは側ごとの密度のまま)を足した。
//       どれも無ければ U.frictionStep / P.frictionStepX と bit で同じ(零試験 n1)。
//   (2) coreStepN: 第 5 ラウンドの芯の口(coreStepX —— 粒ごとの I・側・軸ごとの周期)に、(Q-a) の渡す分の I の入り方 qaI を足した:
//       'spinE'(いま —— ΔE = q (½ I_i s_i² + ½ I_j s_j²)・各スピンに √(1 − q))/'omega2'(角速度の 2 乗の割合 —— ΔE = q (½ I₀ s_i² + ½ I₀ s_j²)・粒 i のスピンに √(1 − q I₀ ÷ I_i))。
//       'spinE' で coreStepX と bit で同じ(n2)。
//   (3) simCore6: 第 5 ラウンドの simCore5 の写し(割合の置き方の枝は外した)+ 摩擦の wRc(絶対の長さ、または D₀ の倍 wRcD)。オプションなしで simCore5 と bit で同じ(n3 —— 第 5 ラウンドの SN の正本の数とも同じ)。
//   (4) simPiston6: 第 5 ラウンドの simPiston5 の写し + 摩擦の wRc・熱を通す仕切り(fricCross)・粒の数の多い箱。オプションなしで simPiston5 と bit で同じ(n4)。
//   (5) simMix6: 第 5 ラウンドの simMix5 の写し + 摩擦の law・(Q-a) の qaI。既定で simMix5 と bit で同じ(n5)。
// 記号: I₀ = ½ m R² = 0.125・E_s = ½ I abs(s)²(粒 1 つあたり)・T_k = m ⟨v²⟩ ÷ 3。分け前 = T_k ÷ E_s。
export const LIB_VERSION = 'w358n-vbox6-lib-3';   // lib-2: 粒の壁の箱 simPWall と零試験 n6 を足した —— S8・S16 の正本は lib-1 で作った(その口は変えていない)/lib-3: simPiston6 に wRcD(打ち切りを側ごとの D₀ の倍に)を足した —— M6・S16・XP は lib-2 で作った
import * as P from './lib-w358p-vbox5.mjs';
import * as Q from './lib-w358q-vbox4.mjs';
import * as U from './lib-w358u-vbox3.mjs';
import * as W2 from './lib-w358v-vbox2.mjs';
import * as V from './lib-w358w-vbox.mjs';
import * as X from './lib-w358x-pcols.mjs';
import * as Li from './lib-w356i-dragbox.mjs';
import * as D from './lib-w356d-drageos.mjs';
import * as H from './lib-w355g-heat3d.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

const I0 = D.DECL.I;
export const DECL = Object.freeze({ h: 0.02, R: 0.5, I: I0, qa: 0.05, kf: 5, Wref: U.wRefSum(1) });
export const spread = V.spread, logSlope = W2.logSlope, fit2 = V.fit2;

/* ───────── (1) 摩擦の口(打ち切り・I の入り方・熱を通す仕切り)───────── */
const wt2 = (qq) => 1 / qq;
/** W_i(o.wRc で打ち切り・o.side で違う側を除く〔cross でなければ〕・自分の重みは o.selfWArr[o.wSide[i]] か prm.selfW) */
function weightsN(g, prm, o) {
  const { nW = 2, eps = 0, selfW, m = 1, L } = prm, N = g.N, x = g.x, e2 = eps * eps, half = nW / 2, iL = 1 / L, Wi = new Float64Array(N);
  const cut = o.side && !o.cross ? o.side : null, ws = o.wSide || o.side, rc2 = Number.isFinite(o.wRc) ? o.wRc * o.wRc : Infinity;
  for (let i = 0; i < N; i++) { let W = o.selfWArr ? o.selfWArr[ws[i]] : selfW; const rc2i = o.wRcArr ? o.wRcArr[ws[i]] ** 2 : rc2;
    for (let j = 0; j < N; j++) { if (j === i || (cut && cut[j] !== cut[i])) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
      const d2 = dx * dx + dy * dy + dz * dz; if (d2 > rc2i) continue; const qq = d2 + e2; W += m / (half === 1 ? qq : Math.pow(qq, half)); }
    Wi[i] = W; }
  return Wi;
}
function frictionOmegaN(g, prm, Wi, R, out, part, side) {
  const N = g.N, x = g.x, v = g.v, L = prm.L, iL = 1 / L, epsA = prm.epsA == null ? Math.max(prm.eps || 0, R) : prm.epsA, e2 = epsA * epsA;
  out.fill(0);
  for (let i = 0; i < N; i++) {
    let ox = 0, oy = 0, oz = 0; const f = 1 / (2 * R * Wi[i]);
    for (let j = 0; j < N; j++) {
      if (j === i || (side && side[j] !== side[i])) { part[3 * (i * N + j)] = 0; part[3 * (i * N + j) + 1] = 0; part[3 * (i * N + j) + 2] = 0; continue; }
      let rx = x[3 * j] - x[3 * i], ry = x[3 * j + 1] - x[3 * i + 1], rz = x[3 * j + 2] - x[3 * i + 2];
      if (prm.perX) rx -= L * Math.round(rx * iL); ry -= L * Math.round(ry * iL); rz -= L * Math.round(rz * iL);
      const d = Math.hypot(rx, ry, rz); if (!(d > 1e-12)) continue;
      const ux = rx / d, uy = ry / d, uz = rz / d, l1 = R - d, l2 = -R - d, dw = wt2(l1 * l1 + e2) - wt2(l2 * l2 + e2);
      const cx = (v[3 * j] - v[3 * i]) * dw, cy = (v[3 * j + 1] - v[3 * i + 1]) * dw, cz = (v[3 * j + 2] - v[3 * i + 2]) * dw;
      const qx = (uy * cz - uz * cy) * f, qy = (uz * cx - ux * cz) * f, qz = (ux * cy - uy * cx) * f;
      ox += qx; oy += qy; oz += qz;
      part[3 * (i * N + j)] = qx; part[3 * (i * N + j) + 1] = qy; part[3 * (i * N + j) + 2] = qz;
    }
    out[3 * i] = ox; out[3 * i + 1] = oy; out[3 * i + 2] = oz;
  }
  return out;
}
/** o: { Ii, side, cross, selfWArr, wSide, Wfix, wRc, law('i'|'ii'|'iii') }。acc.fric に移った分・acc.cross に違う側の対で移った分 */
export function frictionStepN(g, prm, kf, dt, R, acc, o = {}) {
  const Ii = o.Ii || null, side = o.side || null, cpl = side && !o.cross ? side : null, law = o.law || 'i';
  const N = g.N, v = g.v, s = g.s, Wi = o.Wfix ? new Float64Array(N).fill(o.Wfix) : weightsN(g, prm, o), om = new Float64Array(3 * N), part = new Float64Array(3 * N * N);
  frictionOmegaN(g, prm, Wi, R, om, part, cpl);
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    const sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2], w = Math.hypot(sx, sy, sz);
    let hx, hy, hz, pp; if (w > 0) { hx = sx / w; hy = sy / w; hz = sz / w; const par = hx * Ox + hy * Oy + hz * Oz; pp = Om * Om - par * par; } else { hx = Ox / Om; hy = Oy / Om; hz = Oz / Om; pp = Om * Om; }
    if (!(pp > 0)) continue;
    const Iv = Ii ? Ii[i] : I0;
    let sw = 0; for (let j = 0; j < N; j++) { const q = 3 * (i * N + j); sw += part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2; }
    let J = Iv;
    if (law === 'ii') J = I0;
    else if (law === 'iii') { let sI = 0; for (let j = 0; j < N; j++) { if (j === i) continue; const q = 3 * (i * N + j); sI += (part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2) * (Ii ? Ii[j] : I0); } J = sw > 0 ? sI / sw : Iv; }
    const Ph = kf * J * Math.max(w, Om) * pp * dt;
    let got = 0;
    for (let j = 0; j < N; j++) { if (j === i) continue; const q = 3 * (i * N + j), cij = (part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2) / sw; if (!(cij > 0)) continue;
      const dx = v[3 * i] - v[3 * j], dy = v[3 * i + 1] - v[3 * j + 1], dz = v[3 * i + 2] - v[3 * j + 2], Kij = 0.25 * (dx * dx + dy * dy + dz * dz);
      let dE = Ph * cij; if (dE > Kij) dE = Kij; if (!(dE > 0)) continue;
      const f = Math.sqrt(Math.max(0, 1 - dE / Kij)), cxm = 0.5 * (v[3 * i] + v[3 * j]), cym = 0.5 * (v[3 * i + 1] + v[3 * j + 1]), czm = 0.5 * (v[3 * i + 2] + v[3 * j + 2]);
      v[3 * i] = cxm + 0.5 * dx * f; v[3 * i + 1] = cym + 0.5 * dy * f; v[3 * i + 2] = czm + 0.5 * dz * f; v[3 * j] = cxm - 0.5 * dx * f; v[3 * j + 1] = cym - 0.5 * dy * f; v[3 * j + 2] = czm - 0.5 * dz * f;
      got += dE; if (side && acc.cross != null && side[i] !== side[j]) acc.cross += dE; }
    const s1 = Math.sqrt(w * w + 2 * got / Iv); s[3 * i] = hx * s1; s[3 * i + 1] = hy * s1; s[3 * i + 2] = hz * s1; acc.fric += got;
  }
}

/* ───────── (2) 芯で返す口(粒ごとの I・(Q-a) の I の入り方)───────── */
/** coreStepX と同じ(qaFn の枝は外した)+ o.qaI: 'spinE'(既定)| 'omega2' */
export function coreStepN(x, v, s, N, rule, perV, qa, acc, o = {}) {
  const Ii = o.Ii || null, side = o.side || null, om2 = o.qaI === 'omega2';
  const one = !Array.isArray(perV), pv = one ? [perV, perV, perV] : perV, usePer = pv.map(Number.isFinite), iL = pv.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    if (side && side[i] !== side[j]) continue;
    let dx = x[3 * j] - x[3 * i], dy = x[3 * j + 1] - x[3 * i + 1], dz = x[3 * j + 2] - x[3 * i + 2];
    if (usePer[0]) dx -= pv[0] * Math.round(dx * iL[0]); if (usePer[1]) dy -= pv[1] * Math.round(dy * iL[1]); if (usePer[2]) dz -= pv[2] * Math.round(dz * iL[2]);
    const r2 = dx * dx + dy * dy + dz * dz, gx = v[3 * j] - v[3 * i], gy = v[3 * j + 1] - v[3 * i + 1], gz = v[3 * j + 2] - v[3 * i + 2], gr = gx * dx + gy * dy + gz * dz;
    if (!(gr < 0) || !(r2 > 0)) continue;
    const r = Math.sqrt(r2);
    if (r >= acc.Dmax) continue;
    const si = Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]), sj = Math.hypot(s[3 * j], s[3 * j + 1], s[3 * j + 2]), g = Math.sqrt(gx * gx + gy * gy + gz * gz);
    const sg = rule(0.5 * (si + sj), g); if (!(r < sg)) continue;
    const nx = dx / r, ny = dy / r, nz = dz / r, gn = gr / r;
    let dp = -gn;
    const q = qa;
    if (q > 0) {
      if (!om2) { const E = Ii ? 0.5 * (Ii[i] * si * si + Ii[j] * sj * sj) : 0.5 * I0 * (si * si + sj * sj), dE = q * E; if (dE > 0) { const f = Math.sqrt(1 - q); for (let a = 0; a < 3; a++) { s[3 * i + a] *= f; s[3 * j + a] *= f; } const g1 = Math.sqrt(gn * gn + 4 * dE); dp = 0.5 * (-gn + g1); acc.qaE += dE; } }
      else { const Ia = Ii ? Ii[i] : I0, Ib = Ii ? Ii[j] : I0, dE = q * 0.5 * I0 * (si * si + sj * sj); if (dE > 0) { const fi = Math.sqrt(Math.max(0, 1 - q * I0 / Ia)), fj = Math.sqrt(Math.max(0, 1 - q * I0 / Ib)); const dEr = 0.5 * Ia * si * si * (1 - fi * fi) + 0.5 * Ib * sj * sj * (1 - fj * fj); for (let a = 0; a < 3; a++) { s[3 * i + a] *= fi; s[3 * j + a] *= fj; } const g1 = Math.sqrt(gn * gn + 4 * dEr); dp = 0.5 * (-gn + g1); acc.qaE += dEr; } }
    }
    v[3 * i] -= dp * nx; v[3 * i + 1] -= dp * ny; v[3 * i + 2] -= dp * nz; v[3 * j] += dp * nx; v[3 * j + 1] += dp * ny; v[3 * j + 2] += dp * nz;
    acc.nColl++; acc.vir += r * dp;
  }
}

/* ───────── (3) 周期の箱(simCore5 の写し + 摩擦の打ち切り)───────── */
/** cfg: simCore5 と同じ(qaKind は const だけ)+ { wRc(絶対の長さ), wRcD(D₀ の倍 —— wRc より先), fricLaw }。戻りは simCore5 と同じ + Wmean(摩擦の分母の箱の平均の終わりの値) */
export function simCore6(cfg) {
  const c = Object.assign({ N: 64, rho: 0.08, T: 1, Ts: 1, k: 0, steps: 3000, warm: 800, dt: DECL.h, every: 50, drag: true, sum: false, core: null, qa: 0, kf: 0, cD: 0, cS1: 1, R: DECL.R, lattice: 'fix', fricWfix: false, wRc: Infinity, wRcD: 0 }, cfg);
  const N = c.N, L = Math.cbrt(N / c.rho), dt = c.dt, st0 = Li.initState(N, L, c.T > 0 ? c.T : 1, c.k, 1, 'rand');
  const g = { N, x: c.lattice === 'fix' ? X.latticePos(3, N, L, c.k, 'fix').x : Float64Array.from(st0.x), v: Float64Array.from(st0.v), s: Float64Array.from(st0.s), C: new Float64Array(3 * N) };
  if (!(c.T > 0)) g.v.fill(0);
  { const f = D.s0Of(c.Ts) / D.s0Of(c.T > 0 ? c.T : 1); for (let i = 0; i < 3 * N; i++) g.s[i] *= f; }
  const Wref = c.sum ? U.wRefSum(1) : null, B = selfWeightB(1, c.rho, 0, 2), D0 = Math.cbrt(1 / c.rho);
  const prm = c.sum ? { cD: 0, cS1: c.drag ? c.cS1 : 0, nW: 1, eps: 0, selfW: 1, m: 1, L, perX: true, Wref } : { cD: c.cD, cS1: c.drag ? c.cS1 : 0, nW: 2, eps: 0, selfW: B, m: 1, L, perX: true };
  const rule = c.core ? Q.sigmaRule(Object.assign({ B, D0, Wref: Wref == null ? U.wRefSum(1) : Wref }, c.core)) : null;
  const u = new Float64Array(3 * N), acc = { fric: 0 };
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: c.core && c.core.kind === 'fixed' ? c.core.sig * 1.0000001 : D0 * 1.0000001 };
  const KE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * g.v[i] * g.v[i]; return e; };
  const SE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I0 * g.s[i] * g.s[i]; return e; };
  const ke0 = KE(), es0 = SE(), e0 = ke0 + es0, tr = [];
  const rc = c.wRcD > 0 ? c.wRcD * D0 : c.wRc;
  const fo = c.fricWfix ? { Wfix: U.wRefSum(1) } : { wRc: rc, law: c.fricLaw };
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) tr.push([st * dt, 2 * KE() / (3 * N), SE() / N]);
    if (st === c.steps) break;
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (c.kf > 0) frictionStepN(g, prm, c.kf, dt, c.R, acc, fo);
    for (let i = 0; i < 3 * N; i++) { const d = dt * (g.v[i] + u[i]); g.x[i] += d; }
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
    if (rule) Q.coreStep(g.x, g.v, g.s, N, rule, L, c.qa, cacc);
  }
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += g.v[3 * i]; py += g.v[3 * i + 1]; pz += g.v[3 * i + 2]; }
  const Wn = c.fricWfix ? U.wRefSum(1) : weightsN(g, prm, { wRc: rc }).reduce((a, b) => a + b, 0) / N;
  return { N, rho: c.rho, L, D0, B, rc, Wmean: Wn, track: tr, nColl: cacc.nColl, collRate: cacc.nColl / (N * c.steps * dt), qaE: cacc.qaE, fric: acc.fric, ke0, ke1: KE(), es0, es1: SE(), eRel: (KE() + SE() - e0) / e0, mom: Math.hypot(px, py, pz) };
}

/* ───────── (4) 体積の変わる箱(simPiston5 の写し + 摩擦の打ち切り・熱を通す仕切り)───────── */
/** cfg: simPiston5 と同じ + { wRc, fricCross(真で仕切りを挟む対にも摩擦 —— 熱を通す仕切り), fricLaw }。戻り: simPiston5 と同じ + crossE(仕切りを挟む対で移った分) */
export function simPiston6(cfg) {
  const c = Object.assign({ N1: 64, N2: 64, L: 8, rho0: 0.08, X0frac: 0.5, T1: 1, T2: 1, Ts1: 1, Ts2: 1, core: { kind: 'main' }, sum: false, drag: true, M: 10, gamma: 0.05, steps: 7500, warm: 2500, dt: DECL.h, k: 0, thermo: false, every: 50,
    qa: 0, kf: 0, fricSide: true, fricWfix: false, partSrc: 0, partGrid: 8, R: DECL.R, localRule: false, wRc: Infinity, wRcD: 0, fricCross: false }, cfg);
  const N = c.N1 + c.N2, L = c.L, Lx = N / (c.rho0 * L * L), dt = c.dt, wallK = H.DECL.wallK, m = 1;
  const x = new Float64Array(3 * N), v = new Float64Array(3 * N), s = new Float64Array(3 * N), a = new Float64Array(3 * N), u = new Float64Array(3 * N), C = new Float64Array(3 * N);
  let st = (358700 + 7919 * c.k + N) >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd());
  let X0 = c.X0frac * Lx, VX = 0; let Xp = X0;
  const side = (i) => (i < c.N1 ? 0 : 1), sideArr = Int8Array.from({ length: N }, (_, i) => side(i));
  const place = (i0, n, xa, xb) => { const ny = Math.max(1, Math.round(Math.cbrt(n * L * L / ((xb - xa) ** 2)))), nx = Math.ceil(n / (ny * ny)), hx = (xb - xa) / nx, hy = L / ny;
    for (let q = 0; q < n; q++) { const ix = q % nx, iy = Math.floor(q / nx) % ny, iz = Math.floor(q / (nx * ny)); const i = i0 + q; x[3 * i] = xa + (ix + 0.5) * hx + (rnd() - 0.5) * 0.1 * hx; x[3 * i + 1] = (iy + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; x[3 * i + 2] = (iz + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; } };
  place(0, c.N1, 0, Xp); place(c.N1, c.N2, Xp, Lx);
  for (let i = 0; i < N; i++) { const T = side(i) ? c.T2 : c.T1; for (let ax = 0; ax < 3; ax++) v[3 * i + ax] = Math.sqrt(T) * gauss();
    const s0 = D.s0Of(side(i) ? c.Ts2 : c.Ts1); let sx = gauss(), sy = gauss(), sz = gauss(); const n = Math.hypot(sx, sy, sz); s[3 * i] = s0 * sx / n; s[3 * i + 1] = s0 * sy / n; s[3 * i + 2] = s0 * sz / n; }
  const rescale = () => { for (const sd of [0, 1]) { let e = 0, n = 0; for (let i = 0; i < N; i++) if (side(i) === sd) { e += v[3 * i] ** 2 + v[3 * i + 1] ** 2 + v[3 * i + 2] ** 2; n++; } const T = e / (3 * n), T0 = sd ? c.T2 : c.T1; if (T > 0) { const f = Math.sqrt(T0 / T); for (let i = 0; i < N; i++) if (side(i) === sd) for (let ax = 0; ax < 3; ax++) v[3 * i + ax] *= f; } } };
  if (c.thermo) rescale();
  const rhoAll = N / (Lx * L * L), Wref = c.sum ? U.wRefSum(1) : null;
  const prm = c.sum ? { cD: 0, cS1: c.drag ? 1 : 0, nW: 1, eps: 0, selfW: 1, m: 1, L, perX: false, Wref } : { cD: 0, cS1: c.drag ? 1 : 0, nW: 2, eps: 0, selfW: selfWeightB(1, rhoAll, 0, 2), m: 1, L, perX: false };
  const D0all = Math.cbrt(1 / rhoAll);
  const rule = c.core ? Q.sigmaRule(Object.assign({ B: selfWeightB(1, rhoAll, 0, 2), D0: D0all, Wref: U.wRefSum(1) }, c.core)) : null;
  const rules = [rule, rule], selfWArr = c.localRule ? [0, 0] : null, rcArr = c.wRcD > 0 ? [c.wRcD * D0all, c.wRcD * D0all] : null;   // wRcD: 打ち切りを側ごとの D₀ の倍に(localRule のとき —— 無ければ全体の D₀)
  const setLocal = () => { if (!c.localRule) return; for (const sd of [0, 1]) { const vol = (sd ? Lx - Xp : Xp) * L * L, rh = (sd ? c.N2 : c.N1) / vol, Bs = selfWeightB(1, rh, 0, 2); selfWArr[sd] = Bs; if (rcArr) rcArr[sd] = c.wRcD * Math.cbrt(1 / rh); if (c.core) rules[sd] = Q.sigmaRule(Object.assign({ B: Bs, D0: Math.cbrt(1 / rh), Wref: U.wRefSum(1) }, c.core)); } };
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: Math.cbrt(1 / Math.min(rhoAll, 0.02)) * 1.0000001 };
  const K = c.partSrc > 0 ? c.partGrid * c.partGrid : 0, wsrc = K ? { pos: new Float64Array(3 * K), M: c.partSrc / K, C: new Float64Array(3 * K) } : null;
  const setSrc = () => { if (!wsrc) return; for (let p = 0; p < K; p++) { const iy = p % c.partGrid, iz = Math.floor(p / c.partGrid); wsrc.pos[3 * p] = Xp; wsrc.pos[3 * p + 1] = (iy + 0.5) * L / c.partGrid; wsrc.pos[3 * p + 2] = (iz + 0.5) * L / c.partGrid; wsrc.C[3 * p] = VX; } };
  let FX = 0, F1 = 0, F2 = 0;
  const forces = () => { a.fill(0); FX = 0; F1 = 0; F2 = 0;
    for (let i = 0; i < N; i++) { const p = x[3 * i];
      if (p < 0) a[3 * i] += wallK * (-p) / m; else if (p > Lx) a[3 * i] -= wallK * (p - Lx) / m;
      if (side(i) === 0 && p > Xp) { const f = wallK * (p - Xp); a[3 * i] -= f / m; FX += f; F1 += f; }
      else if (side(i) === 1 && p < Xp) { const f = wallK * (Xp - p); a[3 * i] += f / m; FX -= f; F2 += f; } } };
  const coreYZ = () => { for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    if (side(i) !== side(j)) continue;
    let dx = x[3 * j] - x[3 * i], dy = x[3 * j + 1] - x[3 * i + 1], dz = x[3 * j + 2] - x[3 * i + 2]; dy -= L * Math.round(dy / L); dz -= L * Math.round(dz / L);
    const r2 = dx * dx + dy * dy + dz * dz, gx = v[3 * j] - v[3 * i], gy = v[3 * j + 1] - v[3 * i + 1], gz = v[3 * j + 2] - v[3 * i + 2], gr = gx * dx + gy * dy + gz * dz;
    if (!(gr < 0) || !(r2 > 0)) continue; const r = Math.sqrt(r2); if (r >= cacc.Dmax) continue;
    const si = Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]), sj = Math.hypot(s[3 * j], s[3 * j + 1], s[3 * j + 2]);
    const sg = rules[side(i)](0.5 * (si + sj), Math.sqrt(gx * gx + gy * gy + gz * gz)); if (!(r < sg)) continue;
    let dp = -gr / r; const nx = dx / r, ny = dy / r, nz = dz / r;
    if (c.qa > 0) { const E = 0.5 * I0 * (si * si + sj * sj), dE = c.qa * E; if (dE > 0) { const f = Math.sqrt(1 - c.qa); for (let q = 0; q < 3; q++) { s[3 * i + q] *= f; s[3 * j + q] *= f; } const gn = gr / r, g1 = Math.sqrt(gn * gn + 4 * dE); dp = 0.5 * (-gn + g1); cacc.qaE += dE; } }
    v[3 * i] -= dp * nx; v[3 * i + 1] -= dp * ny; v[3 * i + 2] -= dp * nz; v[3 * j] += dp * nx; v[3 * j + 1] += dp * ny; v[3 * j + 2] += dp * nz; cacc.nColl++; } };
  forces();
  const g = { N, x, v, s, C }, facc = { fric: 0, cross: 0 };
  // 摩擦の口の選び: 打ち切り・熱を通す仕切りが無ければ、第 5 ラウンドの frictionStepX と同じ入力(bit で同じ —— n1)
  const fo = { side: c.fricSide ? sideArr : null, Wfix: c.fricWfix ? U.wRefSum(1) : 0, selfWArr, wSide: sideArr, wRc: c.wRc, wRcArr: rcArr, cross: c.fricCross, law: c.fricLaw };
  if (!c.fricSide) fo.side = null;
  if (c.fricCross) { fo.side = sideArr; fo.cross = true; }
  if (!selfWArr) fo.selfWArr = null;
  let xSum = 0, nM = 0, f1Sum = 0, f2Sum = 0, damp = 0; const tr = [];
  const sideSums = () => { const o = [0, 0, 0, 0]; for (let i = 0; i < N; i++) { const sd = side(i); o[sd] += 0.5 * (v[3 * i] ** 2 + v[3 * i + 1] ** 2 + v[3 * i + 2] ** 2); o[2 + sd] += 0.5 * I0 * (s[3 * i] ** 2 + s[3 * i + 1] ** 2 + s[3 * i + 2] ** 2); } return [2 * o[0] / (3 * c.N1), 2 * o[1] / (3 * c.N2), o[2] / c.N1, o[3] / c.N2]; };
  const win = [0, 0, 0, 0];
  const E = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * v[i] * v[i] + 0.5 * I0 * s[i] * s[i]; e += 0.5 * c.M * VX * VX; for (let i = 0; i < N; i++) { const p = x[3 * i]; if (p < 0) e += 0.5 * wallK * p * p; else if (p > Lx) e += 0.5 * wallK * (p - Lx) ** 2; if (side(i) === 0 && p > Xp) e += 0.5 * wallK * (p - Xp) ** 2; else if (side(i) === 1 && p < Xp) e += 0.5 * wallK * (Xp - p) ** 2; } return e; };
  const e0 = E(), side0 = sideSums();
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push([stp * dt, Xp / Lx].concat(c.thermo ? [] : sideSums()));
    for (let i = 0; i < 3 * N; i++) v[i] += 0.5 * dt * a[i]; VX += 0.5 * dt * FX / c.M;
    if (c.drag) { for (let i = 0; i < 3 * N; i++) C[i] = v[i]; setSrc(); W2.dragGas2(g, wsrc, prm, u); }
    setLocal();
    if (c.kf > 0) frictionStepN(g, prm, c.kf, dt, c.R, facc, fo);
    if (c.drag) { for (let i = 0; i < 3 * N; i++) x[i] += dt * (v[i] + u[i]); } else for (let i = 0; i < 3 * N; i++) x[i] += dt * v[i];
    Xp += dt * VX;
    if (rule) coreYZ();
    forces();
    for (let i = 0; i < 3 * N; i++) v[i] += 0.5 * dt * a[i]; VX += 0.5 * dt * FX / c.M; { const v0 = VX; VX *= 1 - c.gamma * dt; damp += 0.5 * c.M * (v0 * v0 - VX * VX); }
    if (c.thermo && (stp + 1) % 10 === 0) rescale();
    if (stp >= c.warm) { xSum += Xp; f1Sum += F1; f2Sum += F2; nM++; if (!c.thermo) { const t = sideSums(); for (let q = 0; q < 4; q++) win[q] += t[q]; } }
  }
  const Xm = xSum / nM, A = L * L;
  for (let q = 0; q < 4; q++) win[q] /= nM;
  const P1 = f1Sum / nM / A, P2 = f2Sum / nM / A, rho1 = c.N1 / (Xm * A), rho2 = c.N2 / ((Lx - Xm) * A);
  return { N1: c.N1, N2: c.N2, Lx, L, Xm, Xfrac: Xm / Lx, V1V2: Xm / (Lx - Xm), P1, P2, rho1, rho2, track: tr, nColl: cacc.nColl, qaE: cacc.qaE, fric: facc.fric, crossE: facc.cross, damp, eRel: (E() - e0) / e0, eRelDamp: (E() + damp - e0) / e0,
    side0, Tk1: win[0], Tk2: win[1], Es1: win[2], Es2: win[3], share1: win[0] / win[2], share2: win[1] / win[3], Z1: P1 / (rho1 * win[0]), Z2: P2 / (rho2 * win[1]) };
}

/* ───────── (5) 2 種の箱(simMix5 の写し + 摩擦の I の入り方・(Q-a) の I の入り方)───────── */
/** cfg: simMix5 と同じ + { fricLaw('i' 既定 | 'ii' | 'iii'), qaI('spinE' 既定 | 'omega2') } */
export function simMix6(cfg) {
  const c = Object.assign({ N: 64, steps: 3000, every: 100, dt: DECL.h, k: 0, kc: 1, law: 'iii', prec: true, lattice: 'fix', I1: I0, I2: I0, Ts1: 1, Ts2: 1, cD: 0, cS1: 1, T: 0, core: null, qa: 0, kf: 0, R: DECL.R, rho: 0.08, lateFrom: 0.5, fricLaw: 'i', qaI: 'spinE' }, cfg);
  const N = c.N, L = c.L || Math.cbrt(N / c.rho), dt = c.dt, st = Li.initState(N, L, c.T > 0 ? c.T : 0, c.k, 1, 'rand');
  const g = { N, x: c.lattice === 'fix' ? X.latticePos(3, N, L, c.k, 'fix').x : Float64Array.from(st.x), v: new Float64Array(3 * N), s: new Float64Array(3 * N), C: new Float64Array(3 * N) };
  if (c.T > 0) { const st1 = Li.initState(N, L, c.T, c.k, 1, 'rand'); g.v.set(st1.v); }
  D.spinsInit(g.s, N, 1, 'rand', Li.spinSeedOf(N, c.k));
  const Ii = Float64Array.from({ length: N }, (_, i) => (i % 2 === 0 ? c.I1 : c.I2));
  for (let i = 0; i < N; i++) { const E = 3 * (i % 2 === 0 ? c.Ts1 : c.Ts2), om = Math.sqrt(E / Ii[i]), n = Math.hypot(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2]); for (let a = 0; a < 3; a++) g.s[3 * i + a] *= om / n; }
  const rho = N / (L * L * L), prm = { cD: c.cD, cS1: c.cS1, nW: 2, eps: 0, selfW: selfWeightB(1, rho, 0, 2), m: 1, L, perX: true };
  const B = selfWeightB(1, rho, 0, 2), D0 = Math.cbrt(1 / rho), rule = c.core ? Q.sigmaRule(Object.assign({ B, D0, Wref: U.wRefSum(1) }, c.core)) : null;
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: D0 * 1.0000001 }, facc = { fric: 0 };
  const u = new Float64Array(3 * N), tr = []; let leak = 0, trRec = 0;
  const sums = () => { const o = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < N; i++) { const ss = g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2, sp = i % 2; o[sp] += 0.5 * (g.v[3 * i] ** 2 + g.v[3 * i + 1] ** 2 + g.v[3 * i + 2] ** 2); o[2 + sp] += 0.5 * Ii[i] * ss; o[4 + sp] += Math.sqrt(ss); } const n1 = Math.ceil(N / 2), n2 = Math.floor(N / 2); return [2 * o[0] / (3 * n1), 2 * o[1] / (3 * n2), o[2] / n1, o[3] / n2, o[4] / n1, o[5] / n2]; };
  const Etot = () => { let e = 0; for (let i = 0; i < N; i++) e += 0.5 * (g.v[3 * i] ** 2 + g.v[3 * i + 1] ** 2 + g.v[3 * i + 2] ** 2) + 0.5 * Ii[i] * (g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2); return e; };
  const e0 = Etot(), lateE = new Float64Array(N); let nLate = 0; const s0 = Math.floor(c.lateFrom * c.steps), win = [0, 0, 0, 0, 0, 0]; let nWin = 0;
  const fo = { Ii, law: c.fricLaw };
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push([stp * dt].concat(sums()));
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (c.prec) { const Wi = V.weightsW(g, null, prm), om = U.curlClosed(g, prm, Wi, new Float64Array(3 * N), null);
      for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    if (c.kc > 0) { const r = U.transferStep3(g, prm, Ii, c.kc, dt, c.law); leak += r.leak; for (let i = 0; i < N; i++) trRec += r.rec[i]; }
    if (c.kf > 0) frictionStepN(g, prm, c.kf, dt, c.R, facc, fo);
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
    if (rule) coreStepN(g.x, g.v, g.s, N, rule, L, c.qa, cacc, { Ii, qaI: c.qaI });
    if (stp >= s0 && stp % 10 === 0) { for (let i = 0; i < N; i++) lateE[i] += 0.5 * Ii[i] * (g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2); nLate++; const t = sums(); for (let q = 0; q < 6; q++) win[q] += t[q]; nWin++; }
  }
  tr.push([c.steps * dt].concat(sums()));
  for (let i = 0; i < N; i++) lateE[i] /= Math.max(1, nLate); for (let q = 0; q < 6; q++) win[q] /= Math.max(1, nWin);
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += g.v[3 * i]; py += g.v[3 * i + 1]; pz += g.v[3 * i + 2]; }
  return { track: tr, win: { Tk1: win[0], Tk2: win[1], Es1: win[2], Es2: win[3], w1: win[4], w2: win[5] }, lateE: Array.from(lateE), Ii: Array.from(Ii), leak, trRec, fric: facc.fric, qaE: cacc.qaE, nColl: cacc.nColl, eRel: (Etot() - e0) / e0, mom: Math.hypot(px, py, pz) };
}
function rotV(sx, sy, sz, ax, ay, az, th) { const c = Math.cos(th), sn = Math.sin(th), d = ax * sx + ay * sy + az * sz; return [sx * c + (ay * sz - az * sy) * sn + ax * d * (1 - c), sy * c + (az * sx - ax * sz) * sn + ay * d * (1 - c), sz * c + (ax * sy - ay * sx) * sn + az * d * (1 - c)]; }


/* ───────── (6) 接触しない粒の壁の箱(候補 —— 止めた粒を並べた面を壁に・気体の粒は芯で返す口で壁の粒から返る)───────── */
/**
 * cfg: { N, L(y・z の一辺 —— 周期), rho, T, Ts, wall('part' | 'spring'), a(壁の粒の間隔), core(芯の規則 —— 壁の対にも使う), coreGas(偽で気体どうしの芯を切る), qa, kf, drag, wallSrc(真で壁の粒を引きずりの源に —— 重み 1・速さ 0・スピン 0), steps, warm, dt, every, k }
 * 壁の粒(x = 0 と x = Lx の面の a × a の格子)は動かない。気体の粒 i と壁の粒 k の対は、近づく向き((x_k − x_i)·v_i > 0)で、距離が σ(½ abs(s_i), abs(v_i))—— 気体どうしと同じ芯の規則・壁のスピン 0 ——
 *   より近いと、線の向きの速さを返す(v_i ← v_i − 2 (v_i·n̂) n̂ —— 壁は重さ無限)。(Q-a) と摩擦は気体どうしだけ(壁の対には課さない —— 宣言)。壁の粒に渡る力積の x の成分 ÷ 面 ÷ 時間 = 押し(主の数)。
 *   すり抜けて x < 0 か x > Lx に出た粒は、鏡で返して別の帳簿(漏れの力積)に入れる。wall 'spring' は第 4 ラウンドのばねの壁(比べる列 —— 押し = ばねの力 ÷ 面)。
 * 戻り: 押し(粒の壁・漏れ・ばね)・窓の T_k と E_s・Z = 押し ÷ (ρ T_k)・時間の列 [時刻, T_k, E_s]・エネルギーの帳簿。
 */
export function simPWall(cfg) {
  const c = Object.assign({ N: 128, L: 8, rho: 0.08, T: 0.27, Ts: 0.78, wall: 'part', a: 1.0, core: { kind: 'main' }, qa: 0, kf: 0, drag: false, wallSrc: true, coreGas: true, steps: 5000, warm: 1500, dt: DECL.h, every: 50, k: 0, R: DECL.R }, cfg);
  const N = c.N, L = c.L, Lx = N / (c.rho * L * L), dt = c.dt, wallK = H.DECL.wallK, A = L * L;
  const x = new Float64Array(3 * N), v = new Float64Array(3 * N), s = new Float64Array(3 * N), u = new Float64Array(3 * N), C = new Float64Array(3 * N), acc3 = new Float64Array(3 * N);
  let st = (358900 + 7919 * c.k + N) >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd());
  { const ny = Math.max(1, Math.round(Math.cbrt(N * L * L / (Lx * Lx)))), nx = Math.ceil(N / (ny * ny)), mg = 0.75, hx = (Lx - 2 * mg) / nx, hy = L / ny;
    for (let q = 0; q < N; q++) { const ix = q % nx, iy = Math.floor(q / nx) % ny, iz = Math.floor(q / (nx * ny)); x[3 * q] = mg + (ix + 0.5) * hx + (rnd() - 0.5) * 0.1 * hx; x[3 * q + 1] = (iy + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; x[3 * q + 2] = (iz + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; } }
  for (let i = 0; i < N; i++) { for (let ax = 0; ax < 3; ax++) v[3 * i + ax] = Math.sqrt(c.T) * gauss(); const s0 = D.s0Of(c.Ts); let sx = gauss(), sy = gauss(), sz = gauss(); const n = Math.hypot(sx, sy, sz); s[3 * i] = s0 * sx / n; s[3 * i + 1] = s0 * sy / n; s[3 * i + 2] = s0 * sz / n; }
  { let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += v[3 * i]; py += v[3 * i + 1]; pz += v[3 * i + 2]; } for (let i = 0; i < N; i++) { v[3 * i] -= px / N; v[3 * i + 1] -= py / N; v[3 * i + 2] -= pz / N; } }
  const nG = Math.max(1, Math.round(L / c.a)), K = 2 * nG * nG, wp = new Float64Array(3 * K);
  for (let w = 0; w < 2; w++) for (let p = 0; p < nG * nG; p++) { const k = w * nG * nG + p; wp[3 * k] = w ? Lx : 0; wp[3 * k + 1] = ((p % nG) + 0.5) * L / nG; wp[3 * k + 2] = (Math.floor(p / nG) + 0.5) * L / nG; }
  const wsrc = c.wall === 'part' && c.wallSrc ? { pos: wp, M: 1, C: new Float64Array(3 * K) } : null;
  const B = selfWeightB(1, c.rho, 0, 2), D0 = Math.cbrt(1 / c.rho), rule = c.core ? Q.sigmaRule(Object.assign({ B, D0, Wref: U.wRefSum(1) }, c.core)) : null;
  const prm = { cD: 0, cS1: c.drag ? 1 : 0, nW: 2, eps: 0, selfW: B, m: 1, L, perX: false };
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: D0 * 1.0000001 }, facc = { fric: 0 };
  let impW = 0, impLeak = 0, nWall = 0, nLeak = 0, Fspr = 0;
  const wallCore = () => { const iL = 1 / L; for (let i = 0; i < N; i++) { const xi = x[3 * i]; if (xi > cacc.Dmax && xi < Lx - cacc.Dmax) continue;
      const si = Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]);
      for (let k = 0; k < K; k++) { let dx = wp[3 * k] - xi, dy = wp[3 * k + 1] - x[3 * i + 1], dz = wp[3 * k + 2] - x[3 * i + 2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
        const r2 = dx * dx + dy * dy + dz * dz, vr = v[3 * i] * dx + v[3 * i + 1] * dy + v[3 * i + 2] * dz; if (!(vr > 0) || !(r2 > 0)) continue; const r = Math.sqrt(r2); if (r >= cacc.Dmax) continue;
        const g = Math.hypot(v[3 * i], v[3 * i + 1], v[3 * i + 2]), sg = rule(0.5 * si, g); if (!(r < sg)) continue;
        const nx = dx / r, ny = dy / r, nz = dz / r, vn = vr / r; v[3 * i] -= 2 * vn * nx; v[3 * i + 1] -= 2 * vn * ny; v[3 * i + 2] -= 2 * vn * nz; impW += Math.abs(2 * vn * nx); nWall++; } } };
  const leak = () => { for (let i = 0; i < N; i++) { if (x[3 * i] < 0 && v[3 * i] < 0) { impLeak += -2 * v[3 * i]; v[3 * i] = -v[3 * i]; nLeak++; } else if (x[3 * i] > Lx && v[3 * i] > 0) { impLeak += 2 * v[3 * i]; v[3 * i] = -v[3 * i]; nLeak++; } } };
  const forces = () => { acc3.fill(0); Fspr = 0; for (let i = 0; i < N; i++) { const p = x[3 * i]; if (p < 0) { acc3[3 * i] += wallK * (-p); Fspr += wallK * (-p); } else if (p > Lx) { acc3[3 * i] -= wallK * (p - Lx); Fspr += wallK * (p - Lx); } } };
  const KE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * v[i] * v[i]; return e; }, SE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I0 * s[i] * s[i]; return e; };
  const PE = () => { if (c.wall !== 'spring') return 0; let e = 0; for (let i = 0; i < N; i++) { const p = x[3 * i]; if (p < 0) e += 0.5 * wallK * p * p; else if (p > Lx) e += 0.5 * wallK * (p - Lx) ** 2; } return e; };
  const e0 = KE() + SE() + PE(), tr = []; let wT = 0, wE = 0, nW = 0, impW0 = 0, impL0 = 0, sprSum = 0, nSpr = 0, t0w = 0;
  const g = { N, x, v, s, C };
  if (c.wall === 'spring') forces();
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push([stp * dt, 2 * KE() / (3 * N), SE() / N]);
    if (stp === c.warm) { impW0 = impW; impL0 = impLeak; t0w = stp * dt; }
    if (c.wall === 'spring') for (let i = 0; i < 3 * N; i++) v[i] += 0.5 * dt * acc3[i];
    if (c.drag) { for (let i = 0; i < 3 * N; i++) C[i] = v[i]; W2.dragGas2(g, wsrc, prm, u); }
    if (c.kf > 0) frictionStepN(g, prm, c.kf, dt, c.R, facc, {});
    if (c.drag) { for (let i = 0; i < 3 * N; i++) x[i] += dt * (v[i] + u[i]); } else for (let i = 0; i < 3 * N; i++) x[i] += dt * v[i];
    for (let i = 0; i < N; i++) { x[3 * i + 1] -= L * Math.floor(x[3 * i + 1] / L); x[3 * i + 2] -= L * Math.floor(x[3 * i + 2] / L); }
    if (rule && c.coreGas) coreStepN(x, v, s, N, rule, [Infinity, L, L], c.qa, cacc, {});
    if (c.wall === 'part') { if (rule) wallCore(); leak(); }
    else { forces(); for (let i = 0; i < 3 * N; i++) v[i] += 0.5 * dt * acc3[i]; }
    if (stp >= c.warm) { const t = 2 * KE() / (3 * N); wT += t; wE += SE() / N; nW++; if (c.wall === 'spring') { sprSum += Fspr; nSpr++; } }
  }
  const tw = c.steps * dt - t0w, Tk = wT / nW, Es = wE / nW;
  const Pw = (impW - impW0) / (2 * A * tw), Pl = (impLeak - impL0) / (2 * A * tw), Ps = nSpr ? sprSum / nSpr / (2 * A) : 0, P = c.wall === 'part' ? Pw + Pl : Ps;
  let px = 0; for (let i = 0; i < N; i++) px += v[3 * i + 1];
  return { N, rho: c.rho, Lx, K, Tk, Es, share: Tk / Es, P, Pwall: Pw, Pleak: Pl, leakFrac: c.wall === 'part' ? Pl / Math.max(1e-300, Pw + Pl) : 0, Z: P / (c.rho * Tk), nWall, nLeak, nColl: cacc.nColl, track: tr, eRel: (KE() + SE() + PE() - e0) / e0, kin1: KE(), spin1: SE(), py: px };
}

/* ───────── 零試験 ───────── */
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function pureScenes() {
  const z = {};
  // n1: frictionStepN(オプションなし)は U.frictionStep と、{Ii, side} は P.frictionStepX と、{Wfix} も、wRc ∞ も bit で同じ。打ち切りと law ii/iii と cross は帳簿が閉じる
  { const N = 16, L = Math.cbrt(N / 0.08), st = Li.initState(N, L, 1, 0, 1, 'rand'), prm = { cD: 0, cS1: 1, nW: 2, eps: 0, selfW: selfWeightB(1, 0.08, 0, 2), m: 1, L, perX: true };
    const mk = () => ({ N, x: Float64Array.from(st.x), v: Float64Array.from(st.v), s: Float64Array.from(st.s).map((t) => 0.2 * t), C: new Float64Array(3 * N) });
    const Ii = Float64Array.from({ length: N }, (_, i) => (i % 2 ? 4 * I0 : I0)), side = Int8Array.from({ length: N }, (_, i) => (i < 8 ? 0 : 1));
    const run = (fn, o) => { const g = mk(), acc = { fric: 0, cross: 0 }; for (let t = 0; t < 20; t++) fn(g, prm, 5, 0.02, 0.5, acc, o); return { v: Array.from(g.v), s: Array.from(g.s), acc }; };
    const a = run((g, p, k, d, R, acc) => U.frictionStep(g, p, k, d, R, acc)), b = run(frictionStepN, {}), b2 = run(frictionStepN, { wRc: Infinity, law: 'i' });
    const cX = run(P.frictionStepX, { Ii, side }), cN = run(frictionStepN, { Ii, side });
    const dX = run(P.frictionStepX, { Wfix: U.wRefSum(1) }), dN = run(frictionStepN, { Wfix: U.wRefSum(1) });
    const eX = run(P.frictionStepX, { side, selfWArr: [3, 5] }), eN = run(frictionStepN, { side, selfWArr: [3, 5], wSide: side });
    const E = (r, I) => { let e = 0; for (let i = 0; i < N; i++) e += 0.5 * (r.v[3 * i] ** 2 + r.v[3 * i + 1] ** 2 + r.v[3 * i + 2] ** 2) + 0.5 * (I ? I[i] : I0) * (r.s[3 * i] ** 2 + r.s[3 * i + 1] ** 2 + r.s[3 * i + 2] ** 2); return e; };
    const g0 = mk(), E0 = E({ v: Array.from(g0.v), s: Array.from(g0.s) }), E0I = E({ v: Array.from(g0.v), s: Array.from(g0.s) }, Ii);
    const rc = run(frictionStepN, { wRc: 2.5 }), l2 = run(frictionStepN, { Ii, law: 'ii' }), l3 = run(frictionStepN, { Ii, law: 'iii' }), cr = run(frictionStepN, { side, cross: true, selfWArr: [3, 5], wSide: side });
    z.n1 = { same0: same(a, b) && same(a.v, b2.v), sameX: same(cX, cN), sameW: same(dX, dN), sameSideSelf: same(eX, eN), fric: a.acc.fric,
      eRc: (E(rc) - E0) / E0, eL2: (E(l2, Ii) - E0I) / E0I, eL3: (E(l3, Ii) - E0I) / E0I, eCr: (E(cr) - E0) / E0, crossE: cr.acc.cross, crFric: cr.acc.fric, rcDiffers: !same(rc.v, a.v), l3Differs: !same(l3.s, run(frictionStepN, { Ii }).s) }; }
  // n2: coreStepN(qaI spinE)は coreStepX と bit で同じ(Ii あり・なし)・omega2 は帳簿が閉じる
  { const N = 27, L = Math.cbrt(N / 0.08), mk = () => { const st = Li.initState(N, L, 1, 0, 1, 'rand'); return { x: Float64Array.from(st.x), v: Float64Array.from(st.v), s: Float64Array.from(st.s).map((t) => 3 * t) }; };
    const Bb = selfWeightB(1, 0.08, 0, 2), D0 = Math.cbrt(1 / 0.08), rule = Q.sigmaRule({ kind: 'main', B: Bb, D0 }), Ii = Float64Array.from({ length: N }, (_, i) => (i % 2 ? 9 * I0 : I0));
    const run = (fn, o) => { const A = mk(), ca = { nColl: 0, vir: 0, qaE: 0, Dmax: D0 * 1.0000001 }; for (let t = 0; t < 30; t++) { fn(A.x, A.v, A.s, N, rule, L, 0.05, ca, o); for (let i = 0; i < 3 * N; i++) A.x[i] += 0.3 * A.v[i]; } return { v: Array.from(A.v), s: Array.from(A.s), n: ca.nColl, qaE: ca.qaE }; };
    const a = run(P.coreStepX, {}), b = run(coreStepN, {}), c2 = run(P.coreStepX, { Ii }), d2 = run(coreStepN, { Ii, qaI: 'spinE' }), e2 = run(coreStepN, { Ii, qaI: 'omega2' });
    const E = (r) => { let e = 0; for (let i = 0; i < N; i++) e += 0.5 * (r.v[3 * i] ** 2 + r.v[3 * i + 1] ** 2 + r.v[3 * i + 2] ** 2) + 0.5 * Ii[i] * (r.s[3 * i] ** 2 + r.s[3 * i + 1] ** 2 + r.s[3 * i + 2] ** 2); return e; };
    const A0 = mk(), E0 = E({ v: Array.from(A0.v), s: Array.from(A0.s) });
    z.n2 = { same: same(a, b) && a.n > 0, sameIi: same(c2, d2), eOm2: (E(e2) - E0) / E0, om2Differs: !same(e2.s, d2.s), nColl: a.n }; }
  // n3: simCore6(オプションなし)は simCore5 と時間の列が bit で同じ(主の列・候補の列)。打ち切りの箱の帳簿
  { const o = { N: 16, rho: 0.08, T: 1, Ts: 0.2, kf: 5, core: { kind: 'main' }, qa: 0.05, steps: 100, every: 10, warm: 1e9, drag: false };
    const a = P.simCore5(o), b = simCore6(o), oc = Object.assign({}, o, { core: { kind: 'cand' }, sum: true, fricWfix: true, drag: true }), ac = P.simCore5(oc), bc = simCore6(oc);
    const r = simCore6(Object.assign({}, o, { wRc: 2.5 })), rD = simCore6(Object.assign({}, o, { wRcD: 1.25 }));
    z.n3 = { same: same(a.track, b.track), sameCand: same(ac.track, bc.track), eRc: r.eRel, momRc: r.mom, eRcD: rD.eRel, rcD: rD.rc, rcDiff: !same(r.track, b.track) }; }
  // n4: simPiston6(オプションなし)は simPiston5 と bit で同じ(第 5 ラウンドの本線 VL の口の組)。熱を通す仕切りのエネルギーの残り(第 5 ラウンドの p4 と同じ箱 —— 門 5e-2 を引き継ぐ)
  { const o = { N1: 16, N2: 16, L: 4, steps: 400, warm: 100, drag: false, qa: 0.05, kf: 5, localRule: true, T1: 0.3, T2: 0.3, Ts1: 0.8, Ts2: 0.8 }; const a = P.simPiston5(o), b = simPiston6(o);
    const ot = { N1: 16, N2: 16, L: 4, steps: 400, warm: 100, thermo: true }, at = P.simPiston5(ot), bt = simPiston6(ot);
    const e = simPiston6({ N1: 16, N2: 16, L: 4, steps: 500, warm: 100, gamma: 0, drag: false, qa: 0.05, kf: 5, T1: 0.3, T2: 0.3, Ts1: 0.8, Ts2: 0.8, localRule: true, fricCross: true });
    const ec = simPiston6({ N1: 16, N2: 16, L: 4, steps: 500, warm: 100, gamma: 0, drag: false, qa: 0, kf: 0, core: null, T1: 0.3, T2: 0.3, Ts1: 0.8, Ts2: 0.8 });
    const t0 = ec.track[0], t1 = ec.track[ec.track.length - 1];
    z.n4 = { same: a.Xm === b.Xm && same(a.track, b.track), sameThermo: at.Xm === bt.Xm && same(at.track, bt.track), eRelCross: e.eRel, crossE: e.crossE, fric: e.fric, cutEs: t1[4] - t0[4] === 0 && t1[5] - t0[5] === 0 }; }
  // n5: simMix6(既定)は simMix5 と bit で同じ。口を全部切ると熱の 3 つの量(T_k・E_s・ω)の増減が丁度 0。law ii/iii・omega2 の帳簿
  { const o = { N: 16, I2: 4 * I0, T: 0.27, kc: 1, core: { kind: 'main' }, qa: 0.05, kf: 5, steps: 200, every: 20 }; const a = P.simMix5(o), b = simMix6(o);
    const zc = simMix6({ N: 16, I2: 4 * I0, T: 1, kc: 0, prec: false, steps: 200, every: 20 }), t0 = zc.track[0], t1 = zc.track[zc.track.length - 1];
    const l3 = simMix6(Object.assign({}, o, { fricLaw: 'iii', qaI: 'omega2' })), l2 = simMix6(Object.assign({}, o, { fricLaw: 'ii' }));
    z.n5 = { same: same(a.track, b.track) && same(a.lateE, b.lateE), cut: [1, 2, 3, 4, 5, 6].every((q) => t1[q] - t0[q] === 0), eL3: l3.eRel, momL3: l3.mom, leakL3: l3.leak, eL2: l2.eRel, momL2: l2.mom }; }
  // n6: 粒の壁の箱 —— 芯の口だけで、エネルギーとスピンが丸めの内で閉じ(壁の返しは速さの大きさを変えない)、口を全部切ると E_s の増減が丁度 0
  { const a = simPWall({ N: 32, L: 4, steps: 600, warm: 200 }), b = simPWall({ N: 32, L: 4, steps: 600, warm: 200, core: null }), sp2 = simPWall({ N: 32, L: 4, steps: 600, warm: 200, wall: 'spring' });
    z.n6 = { eRel: a.eRel, nWall: a.nWall, leakFrac: a.leakFrac, cutEs: b.track[b.track.length - 1][2] - b.track[0][2] === 0, eCut: b.eRel, eSpring: sp2.eRel, Pw: a.P, Ps: sp2.P }; }
  return z;
}
export function pureGates(z) {
  return { n1_fric: z.n1.same0 && z.n1.sameX && z.n1.sameW && z.n1.sameSideSelf && z.n1.fric > 0 && Math.abs(z.n1.eRc) < 1e-12 && Math.abs(z.n1.eL2) < 1e-12 && Math.abs(z.n1.eL3) < 1e-12 && Math.abs(z.n1.eCr) < 1e-12 && z.n1.crossE > 0 && z.n1.rcDiffers && z.n1.l3Differs,
    n2_core: z.n2.same && z.n2.sameIi && Math.abs(z.n2.eOm2) < 1e-12 && z.n2.om2Differs,
    n3_simCore: z.n3.same && z.n3.sameCand && Math.abs(z.n3.eRc) < 1e-12 && z.n3.momRc < 1e-10 && Math.abs(z.n3.eRcD) < 1e-12 && z.n3.rcDiff,
    n4_piston: z.n4.same && z.n4.sameThermo && Math.abs(z.n4.eRelCross) < 5e-2 && z.n4.crossE > 0 && z.n4.cutEs,
    n5_mix: z.n5.same && z.n5.cut && Math.abs(z.n5.eL3) < 1e-10 && z.n5.momL3 < 1e-10 && Math.abs(z.n5.eL2) < 1e-10 && z.n5.momL2 < 1e-10,
    n6_pwall: Math.abs(z.n6.eRel) < 1e-10 && z.n6.nWall > 0 && z.n6.cutEs && Math.abs(z.n6.eCut) < 1e-10 && Math.abs(z.n6.eSpring) < 5e-2 };
}
