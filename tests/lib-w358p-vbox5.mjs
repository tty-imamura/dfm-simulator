// 第358便p(前倒し —— 探索の第 5 ラウンドの版): **気体の圧力を、スピンと引きずりから数える —— 体積の変わる箱を、スピン → 運動の道 (Q-a) と摩擦熱の気体どうしで・候補の列の分け前・伝達の則と組にした 2 種の箱 —— の純関数の lib**
//   第 4 ラウンドの lib(tests/lib-w358q-vbox4.mjs)・第 3 ラウンドの lib(tests/lib-w358u-vbox3.mjs)ほかを import して口を借り、本文は変えない。
//   足りない口だけをここに置き、同じ入力で既存の数と同じになる零試験を置く(p1〜p6)。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の文(2026-11-26)「…体積の変わる箱を用意し、圧力、体積、温度の関係を、スピンと並進引きずりでフィットさせる。それにより、温度をスピンと密度で表現出来る。異なるスピンの粒子が混ざっても、互いの軸引きずりで平衡になる。…」
//   「熱エネルギーが平衡になるには、スピンの伝達による収支が揃う必要がある」(2026-11-26)
//
// ■ 足した口(どれも「候補」):
//   (1) coreStepX: 第 4 ラウンドの芯で返す口(coreStep)に、(a) 粒ごとの慣性モーメント Ii、(b) 側の印 side(違う側の対は返さない)、(c) 軸ごとの周期 perV、
//       (d) (Q-a) の渡す割合を対の量に依らせる形 qaFn({ si, sj, sg, D0, g, gn }) を足した。Ii・side・qaFn が無ければ coreStep と bit で同じ(零試験 p1)。
//   (2) frictionStepX: 第 3 ラウンドの摩擦の口(frictionStep)に、(a) 粒ごとの Ii、(b) 側の印(違う側の対は摩擦を課さない —— 仕切りは熱を通さない、の宣言)、
//       (c) 分母の重みを定数 W_fix にする形(候補の列 —— 和の形・距離に反比例の「重みの和で割らない」形を摩擦にも当てる)を足した。どれも無ければ bit で同じ(p2)。
//   (3) simCore5: 第 4 ラウンドの simCore の時間の列の手順の写し(歳差・G2 の枝は外した)+ qaFn・摩擦の W_fix。qaFn が無ければ simCore と bit で同じ(p3)。
//   (4) simPiston5: 第 4 ラウンドの simPiston の写し + (Q-a)(芯の返しの中)・同じ側だけの摩擦・仕切りを引きずりの源に入れる口(面の上の格子点 —— 重み M_w ÷ K・c_D 0 なので重みの和にだけ入る)・
//       **温度の掛け直しなし**を既定に・側ごとの T_k と E_s の窓の平均・エネルギーの帳簿(粒の運動 + スピン + 仕切り + ばね + 減衰で抜けた分)。口を全部切り、掛け直しを入れると simPiston と bit で同じ(p4)。
//   (5) simMix5: 伝達の則の箱(第 4 ラウンドの transferRun4 の初めと手順)に、慣性の運動・芯で返す口 + (Q-a)・摩擦の口(粒ごとの I)を足した 2 種の箱。運動 0・口なしで transferRun4 と bit で同じ(p5)。
// 記号: I₀ = ½ m R² = 0.125・E_s = ½ I abs(s)²(粒 1 つあたり)・T_k = m ⟨v²⟩ ÷ 3・s₀(T) = √(3T ÷ I)。分け前 = T_k ÷ E_s。
export const LIB_VERSION = 'w358p-vbox5-lib-2';   // lib-2: simPiston5 に localRule(側ごとの密度で σ の B・D₀ と摩擦の自分の重みを置く)を足した —— V・VM・S・SC の正本は lib-1 で作った(その口は変えていない)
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
export const DECL = Object.freeze({ h: 0.02, R: 0.5, I: I0, qa: 0.05, kf: 5, WrefSum: U.wRefSum(1) });
export const spread = V.spread, logSlope = W2.logSlope, fit2 = V.fit2;

/* ───────── (Q-a) の渡す割合の置き方(どれも候補 —— 原文に無い)───────── */
/** kind: 'const'(q₀)/'sigD'(q₀ (σ ÷ D₀) ÷ c)/'Dsig'(q₀ c (D₀ ÷ σ))/'Dsig2'(q₀ c² (D₀ ÷ σ)²)/'spinRatio'(q₀ min(s_i, s_j) ÷ max(s_i, s_j) ÷ c)。c は規格の定数(ρ 0.08 の箱の平均で q が q₀ になるように器で置く) */
export function qaForm(kind, q0, c = 1) {
  if (kind === 'const') return null;
  if (kind === 'sigD') return (p) => Math.min(0.9, q0 * (p.sg / p.D0) / c);
  if (kind === 'Dsig') return (p) => Math.min(0.9, q0 * c * (p.D0 / p.sg));
  if (kind === 'Dsig2') return (p) => Math.min(0.9, q0 * c * c * (p.D0 / p.sg) ** 2);
  if (kind === 'spinRatio') return (p) => { const a = Math.min(p.si, p.sj), b = Math.max(p.si, p.sj); return b > 0 ? Math.min(0.9, q0 * (a / b) / c) : 0; };
  throw new Error('qaForm: ' + kind);
}

/* ───────── (1) 芯で返す口(粒ごとの I・側・軸ごとの周期・割合の置き方)───────── */
/** perV: [px, py, pz](Infinity で像なし)か、数 1 つ(3 軸とも —— coreStep と同じ)。o: { Ii, side, qaFn, D0 } */
export function coreStepX(x, v, s, N, rule, perV, qa, acc, o = {}) {
  const Ii = o.Ii || null, side = o.side || null, qaFn = o.qaFn || null, D0 = o.D0;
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
    const q = qaFn ? qaFn({ si, sj, sg, D0, g, gn }) : qa;
    if (q > 0) { const E = Ii ? 0.5 * (Ii[i] * si * si + Ii[j] * sj * sj) : 0.5 * I0 * (si * si + sj * sj), dE = q * E; if (dE > 0) { const f = Math.sqrt(1 - q); for (let a = 0; a < 3; a++) { s[3 * i + a] *= f; s[3 * j + a] *= f; } const g1 = Math.sqrt(gn * gn + 4 * dE); dp = 0.5 * (-gn + g1); acc.qaE += dE; if (acc.qSum != null) { acc.qSum += q; acc.qN++; } } }
    v[3 * i] -= dp * nx; v[3 * i + 1] -= dp * ny; v[3 * i + 2] -= dp * nz; v[3 * j] += dp * nx; v[3 * j + 1] += dp * ny; v[3 * j + 2] += dp * nz;
    acc.nColl++; acc.vir += r * dp;
  }
}

/* ───────── (2) 摩擦の口(粒ごとの I・側・分母の定数)───────── */
const wt2 = (qq) => 1 / qq;
function weightsSide(g, prm, side, selfWArr) {
  const { nW = 2, eps = 0, selfW, m = 1, L } = prm, N = g.N, x = g.x, e2 = eps * eps, half = nW / 2, iL = 1 / L, Wi = new Float64Array(N);
  for (let i = 0; i < N; i++) { let W = selfWArr ? selfWArr[side[i]] : selfW;
    for (let j = 0; j < N; j++) { if (j === i || side[j] !== side[i]) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const qq = dx * dx + dy * dy + dz * dz + e2; W += m / (half === 1 ? qq : Math.pow(qq, half)); }
    Wi[i] = W; }
  return Wi;
}
function frictionOmegaX(g, prm, Wi, R, out, part, side) {
  const N = g.N, x = g.x, v = g.v, L = prm.L, iL = 1 / L, epsA = prm.epsA == null ? Math.max(prm.eps || 0, R) : prm.epsA, e2 = epsA * epsA;
  out.fill(0);
  for (let i = 0; i < N; i++) {
    let ox = 0, oy = 0, oz = 0; const f = 1 / (2 * R * Wi[i]);
    for (let j = 0; j < N; j++) {
      if (j === i || (side && side[j] !== side[i])) { if (part) { part[3 * (i * N + j)] = 0; part[3 * (i * N + j) + 1] = 0; part[3 * (i * N + j) + 2] = 0; } continue; }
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
/** o: { Ii, side, Wfix } */
export function frictionStepX(g, prm, kf, dt, R, acc, o = {}) {
  const Ii = o.Ii || null, side = o.side || null;
  const N = g.N, v = g.v, s = g.s, Wi = o.Wfix ? new Float64Array(N).fill(o.Wfix) : (side ? weightsSide(g, prm, side, o.selfWArr) : V.weightsW(g, null, prm)), om = new Float64Array(3 * N), part = new Float64Array(3 * N * N);
  frictionOmegaX(g, prm, Wi, R, om, part, side);
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    const sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2], w = Math.hypot(sx, sy, sz);
    let hx, hy, hz, pp; if (w > 0) { hx = sx / w; hy = sy / w; hz = sz / w; const par = hx * Ox + hy * Oy + hz * Oz; pp = Om * Om - par * par; } else { hx = Ox / Om; hy = Oy / Om; hz = Oz / Om; pp = Om * Om; }
    if (!(pp > 0)) continue;
    const Iv = Ii ? Ii[i] : I0;
    const Ph = kf * Iv * Math.max(w, Om) * pp * dt;
    let sw = 0; for (let j = 0; j < N; j++) { const q = 3 * (i * N + j); sw += part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2; }
    let got = 0;
    for (let j = 0; j < N; j++) { if (j === i) continue; const q = 3 * (i * N + j), cij = (part[q] ** 2 + part[q + 1] ** 2 + part[q + 2] ** 2) / sw; if (!(cij > 0)) continue;
      const dx = v[3 * i] - v[3 * j], dy = v[3 * i + 1] - v[3 * j + 1], dz = v[3 * i + 2] - v[3 * j + 2], Kij = 0.25 * (dx * dx + dy * dy + dz * dz);
      let dE = Ph * cij; if (dE > Kij) dE = Kij; if (!(dE > 0)) continue;
      const f = Math.sqrt(Math.max(0, 1 - dE / Kij)), cxm = 0.5 * (v[3 * i] + v[3 * j]), cym = 0.5 * (v[3 * i + 1] + v[3 * j + 1]), czm = 0.5 * (v[3 * i + 2] + v[3 * j + 2]);
      v[3 * i] = cxm + 0.5 * dx * f; v[3 * i + 1] = cym + 0.5 * dy * f; v[3 * i + 2] = czm + 0.5 * dz * f; v[3 * j] = cxm - 0.5 * dx * f; v[3 * j + 1] = cym - 0.5 * dy * f; v[3 * j + 2] = czm - 0.5 * dz * f;
      got += dE; }
    const s1 = Math.sqrt(w * w + 2 * got / Iv); s[3 * i] = hx * s1; s[3 * i + 1] = hy * s1; s[3 * i + 2] = hz * s1; acc.fric += got;
  }
}

/* ───────── (3) 周期の箱(simCore の時間の列の手順の写し + 割合の置き方 + 摩擦の分母)───────── */
/** cfg: simCore と同じ + { qaKind, qaC, fricWfix(真で候補の列の摩擦 —— 分母 W_ref)}。戻り: 時間の列 [時刻, T_k, E_s]・帳簿・返しの率・q の平均 */
export function simCore5(cfg) {
  const c = Object.assign({ N: 64, rho: 0.08, T: 1, Ts: 1, k: 0, steps: 3000, warm: 800, dt: DECL.h, every: 50, drag: true, sum: false, core: null, qa: 0, kf: 0, cD: 0, cS1: 1, R: DECL.R, lattice: 'fix', qaKind: 'const', qaC: 1, fricWfix: false }, cfg);
  const N = c.N, L = Math.cbrt(N / c.rho), dt = c.dt, st0 = Li.initState(N, L, c.T > 0 ? c.T : 1, c.k, 1, 'rand');
  const g = { N, x: c.lattice === 'fix' ? X.latticePos(3, N, L, c.k, 'fix').x : Float64Array.from(st0.x), v: Float64Array.from(st0.v), s: Float64Array.from(st0.s), C: new Float64Array(3 * N) };
  if (!(c.T > 0)) g.v.fill(0);
  { const f = D.s0Of(c.Ts) / D.s0Of(c.T > 0 ? c.T : 1); for (let i = 0; i < 3 * N; i++) g.s[i] *= f; }
  const Wref = c.sum ? U.wRefSum(1) : null, B = selfWeightB(1, c.rho, 0, 2), D0 = Math.cbrt(1 / c.rho);
  const prm = c.sum ? { cD: 0, cS1: c.drag ? c.cS1 : 0, nW: 1, eps: 0, selfW: 1, m: 1, L, perX: true, Wref } : { cD: c.cD, cS1: c.drag ? c.cS1 : 0, nW: 2, eps: 0, selfW: B, m: 1, L, perX: true };
  const rule = c.core ? Q.sigmaRule(Object.assign({ B, D0, Wref: Wref == null ? U.wRefSum(1) : Wref }, c.core)) : null;
  const qaFn = qaForm(c.qaKind, c.qa, c.qaC);
  const u = new Float64Array(3 * N), acc = { fric: 0 };
  const cacc = { nColl: 0, vir: 0, qaE: 0, qSum: 0, qN: 0, Dmax: c.core && c.core.kind === 'fixed' ? c.core.sig * 1.0000001 : D0 * 1.0000001 };
  const KE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * g.v[i] * g.v[i]; return e; };
  const SE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I0 * g.s[i] * g.s[i]; return e; };
  const ke0 = KE(), es0 = SE(), e0 = ke0 + es0, tr = [];
  const fo = c.fricWfix ? { Wfix: U.wRefSum(1) } : {};
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) tr.push([st * dt, 2 * KE() / (3 * N), SE() / N]);
    if (st === c.steps) break;
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (c.kf > 0) { if (c.fricWfix) frictionStepX(g, prm, c.kf, dt, c.R, acc, fo); else U.frictionStep(g, prm, c.kf, dt, c.R, acc); }
    for (let i = 0; i < 3 * N; i++) { const d = dt * (g.v[i] + u[i]); g.x[i] += d; }
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
    if (rule) { if (qaFn) coreStepX(g.x, g.v, g.s, N, rule, L, c.qa, cacc, { qaFn, D0 }); else Q.coreStep(g.x, g.v, g.s, N, rule, L, c.qa, cacc); }
  }
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += g.v[3 * i]; py += g.v[3 * i + 1]; pz += g.v[3 * i + 2]; }
  return { N, rho: c.rho, L, D0, B, track: tr, nColl: cacc.nColl, collRate: cacc.nColl / (N * c.steps * dt), qaE: cacc.qaE, qMean: cacc.qN > 0 ? cacc.qSum / cacc.qN : c.qa, fric: acc.fric, ke0, ke1: KE(), es0, es1: SE(), eRel: (KE() + SE() - e0) / e0, mom: Math.hypot(px, py, pz) };
}
/** σ ÷ D₀ と D₀ ÷ σ の、ρ の箱の速さとスピンでの平均(割合の置き方の規格の定数 c を置くため —— 箱を回さない)。T_k・E_s は分け前の落ち着いた所の目安 */
export function sigStats5(rho, Tk, Es, kind = 'main', nS = 4000, seed = 358501) {
  const B = selfWeightB(1, rho, 0, 2), D0 = Math.cbrt(1 / rho), rule = Q.sigmaRule({ kind, B, D0, Wref: U.wRefSum(1) }), sMag = Math.sqrt(2 * Es / I0);
  let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd());
  let a = 0, b = 0, b2 = 0; const sd = Math.sqrt(2 * Tk);
  for (let k = 0; k < nS; k++) { const gg = Math.hypot(sd * gauss(), sd * gauss(), sd * gauss()), sg = rule(sMag, gg); a += sg / D0; b += D0 / sg; b2 += (D0 / sg) ** 2; }
  return { sigD: a / nS, Dsig: b / nS, Dsig2: b2 / nS, D0 };
}

/* ───────── (4) 体積の変わる箱(simPiston の写し + (Q-a)・摩擦・仕切りを源に・掛け直しなしを既定)───────── */
/**
 * cfg: simPiston と同じ + { qa, kf, fricSide(真で同じ側だけ —— 既定)、fricWfix, partSrc(0 で無し・正で仕切りを引きずりの源に入れる重み M_w), partGrid(格子点の一辺の数), thermo(既定 false) }
 * 戻り: simPiston の戻り + 側ごとの T_k・E_s・圧力の窓の平均・エネルギーの帳簿(減衰で抜けた分を足し戻した残り)。
 */
export function simPiston5(cfg) {
  const c = Object.assign({ N1: 64, N2: 64, L: 8, rho0: 0.08, X0frac: 0.5, T1: 1, T2: 1, Ts1: 1, Ts2: 1, core: { kind: 'main' }, sum: false, drag: true, M: 10, gamma: 0.05, steps: 7500, warm: 2500, dt: DECL.h, k: 0, thermo: false, every: 50,
    qa: 0, kf: 0, fricSide: true, fricWfix: false, partSrc: 0, partGrid: 8, R: DECL.R, localRule: false }, cfg);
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
  // localRule(真): 芯の規則の B と D₀、摩擦の自分の重みを、側ごとのいまの密度 N_i ÷ V_i で置く(周期の箱の規則 D₀ = ρ^(−1/3) と同じ置き方 —— 第 4 ラウンドの宣言〔全体の平均の密度〕の比べ)
  const rules = [rule, rule], selfWArr = c.localRule ? [0, 0] : null;
  const setLocal = () => { if (!c.localRule) return; for (const sd of [0, 1]) { const vol = (sd ? Lx - Xp : Xp) * L * L, rh = (sd ? c.N2 : c.N1) / vol, Bs = selfWeightB(1, rh, 0, 2); selfWArr[sd] = Bs; if (c.core) rules[sd] = Q.sigmaRule(Object.assign({ B: Bs, D0: Math.cbrt(1 / rh), Wref: U.wRefSum(1) }, c.core)); } };
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: Math.cbrt(1 / Math.min(rhoAll, 0.02)) * 1.0000001 };
  // 仕切りを引きずりの源に: 面 x = X の上の格子点(K = partGrid²)・重み M_w ÷ K・速さ (VX, 0, 0)(c_D 0 なので、重みの和にだけ入る —— 仕切りの近くで引きずりの速さが小さくなる)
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
  const g = { N, x, v, s, C }, facc = { fric: 0 }, fo = { side: c.fricSide ? sideArr : null, Wfix: c.fricWfix ? U.wRefSum(1) : 0, selfWArr };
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
    if (c.kf > 0) frictionStepX(g, prm, c.kf, dt, c.R, facc, fo);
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
  return { N1: c.N1, N2: c.N2, Lx, L, Xm, Xfrac: Xm / Lx, V1V2: Xm / (Lx - Xm), P1, P2, rho1, rho2, track: tr, nColl: cacc.nColl, qaE: cacc.qaE, fric: facc.fric, damp, eRel: (E() - e0) / e0, eRelDamp: (E() + damp - e0) / e0,
    side0, Tk1: win[0], Tk2: win[1], Es1: win[2], Es2: win[3], share1: win[0] / win[2], share2: win[1] / win[3], Z1: P1 / (rho1 * win[0]), Z2: P2 / (rho2 * win[1]) };
}

/* ───────── (5) 2 種の箱(伝達の則 + 慣性の運動 + 芯 + (Q-a) + 摩擦 —— 粒ごとの I)───────── */
/**
 * cfg: transferRun4 と同じ + { T(慣性の温度の始め —— 0 で運動なし), core, qa, kf, rho }。種 1 = 偶数番(I1)・種 2 = 奇数番(I2)。
 * 戻り: 時間の列 [時刻, T_k1, T_k2, E_s1, E_s2, ω₁, ω₂]・後ろの窓の粒ごとの E・帳簿。
 */
export function simMix5(cfg) {
  const c = Object.assign({ N: 64, steps: 3000, every: 100, dt: DECL.h, k: 0, kc: 1, law: 'iii', prec: true, lattice: 'fix', I1: I0, I2: I0, Ts1: 1, Ts2: 1, cD: 0, cS1: 1, T: 0, core: null, qa: 0, kf: 0, R: DECL.R, rho: 0.08, lateFrom: 0.5 }, cfg);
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
  const trk = [];
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push([stp * dt].concat(sums()));
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (c.prec) { const Wi = V.weightsW(g, null, prm), om = U.curlClosed(g, prm, Wi, new Float64Array(3 * N), null);
      for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    if (c.kc > 0) { const r = U.transferStep3(g, prm, Ii, c.kc, dt, c.law); leak += r.leak; for (let i = 0; i < N; i++) trRec += r.rec[i]; }
    if (c.kf > 0) frictionStepX(g, prm, c.kf, dt, c.R, facc, { Ii });
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
    if (rule) coreStepX(g.x, g.v, g.s, N, rule, L, c.qa, cacc, { Ii });
    if (stp >= s0 && stp % 10 === 0) { for (let i = 0; i < N; i++) lateE[i] += 0.5 * Ii[i] * (g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2); nLate++; const t = sums(); for (let q = 0; q < 6; q++) win[q] += t[q]; nWin++; }
  }
  tr.push([c.steps * dt].concat(sums()));
  for (let i = 0; i < N; i++) lateE[i] /= Math.max(1, nLate); for (let q = 0; q < 6; q++) win[q] /= Math.max(1, nWin);
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += g.v[3 * i]; py += g.v[3 * i + 1]; pz += g.v[3 * i + 2]; }
  return { track: tr, win: { Tk1: win[0], Tk2: win[1], Es1: win[2], Es2: win[3], w1: win[4], w2: win[5] }, lateE: Array.from(lateE), Ii: Array.from(Ii), leak, trRec, fric: facc.fric, qaE: cacc.qaE, nColl: cacc.nColl, eRel: (Etot() - e0) / e0, mom: Math.hypot(px, py, pz) };
}
function rotV(sx, sy, sz, ax, ay, az, th) { const c = Math.cos(th), sn = Math.sin(th), d = ax * sx + ay * sy + az * sz; return [sx * c + (ay * sz - az * sy) * sn + ax * d * (1 - c), sy * c + (az * sx - ax * sz) * sn + ay * d * (1 - c), sz * c + (ax * sy - ay * sx) * sn + az * d * (1 - c)]; }

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // p1: coreStepX(Ii・side・qaFn なし)は coreStep と bit で同じ(芯 + (Q-a) の周期の箱の 1 步を 30 回)
  { const r = simCore5({ N: 27, rho: 0.08, T: 1, Ts: 2, steps: 120, every: 10, core: { kind: 'main' }, qa: 0.05, qaKind: 'sigD', qaC: 1e9 });   // qaFn は在るが q ≈ 0 —— 形の確かめは p3 で
    const N = 27, L = Math.cbrt(N / 0.08), mk = () => { const st = Li.initState(N, L, 1, 0, 1, 'rand'); return { x: Float64Array.from(st.x), v: Float64Array.from(st.v), s: Float64Array.from(st.s).map((t) => 3 * t) }; };
    const A = mk(), Bq = mk(), Bb = selfWeightB(1, 0.08, 0, 2), D0 = Math.cbrt(1 / 0.08), rule = Q.sigmaRule({ kind: 'main', B: Bb, D0 });
    const ca = { nColl: 0, vir: 0, qaE: 0, Dmax: D0 * 1.0000001 }, cb = { nColl: 0, vir: 0, qaE: 0, Dmax: D0 * 1.0000001 };
    for (let t = 0; t < 30; t++) { Q.coreStep(A.x, A.v, A.s, N, rule, L, 0.05, ca); coreStepX(Bq.x, Bq.v, Bq.s, N, rule, L, 0.05, cb); for (let i = 0; i < 3 * N; i++) { A.x[i] += 0.3 * A.v[i]; Bq.x[i] += 0.3 * Bq.v[i]; } }
    const Ii = new Float64Array(N).fill(I0), C2 = mk(), cc = { nColl: 0, vir: 0, qaE: 0, Dmax: D0 * 1.0000001 }; for (let t = 0; t < 30; t++) { coreStepX(C2.x, C2.v, C2.s, N, rule, [L, L, L], 0.05, cc, { Ii }); for (let i = 0; i < 3 * N; i++) C2.x[i] += 0.3 * C2.v[i]; }
    z.p1 = { same: JSON.stringify([Array.from(A.v), Array.from(A.s)]) === JSON.stringify([Array.from(Bq.v), Array.from(Bq.s)]) && ca.nColl === cb.nColl && ca.nColl > 0,
      sameIi: JSON.stringify([Array.from(A.v)]) === JSON.stringify([Array.from(C2.v)]), nColl: ca.nColl, qSmallE: r.eRel }; }
  // p2: frictionStepX(オプションなし・Ii = I₀)は frictionStep と bit で同じ
  { const N = 16, L = Math.cbrt(N / 0.08), st = Li.initState(N, L, 1, 0, 1, 'rand'), prm = { cD: 0, cS1: 1, nW: 2, eps: 0, selfW: selfWeightB(1, 0.08, 0, 2), m: 1, L, perX: true };
    const mk = () => ({ N, x: Float64Array.from(st.x), v: Float64Array.from(st.v), s: Float64Array.from(st.s).map((t) => 0.2 * t), C: new Float64Array(3 * N) });
    const a = mk(), b = mk(), c2 = mk(), aa = { fric: 0 }, ab = { fric: 0 }, ac = { fric: 0 }, Ii = new Float64Array(N).fill(I0), side = new Int8Array(N);
    for (let t = 0; t < 20; t++) { U.frictionStep(a, prm, 5, 0.02, 0.5, aa); frictionStepX(b, prm, 5, 0.02, 0.5, ab); frictionStepX(c2, prm, 5, 0.02, 0.5, ac, { Ii, side }); }
    z.p2 = { same: JSON.stringify([Array.from(a.v), Array.from(a.s)]) === JSON.stringify([Array.from(b.v), Array.from(b.s)]), sameIiSide: JSON.stringify(Array.from(a.v)) === JSON.stringify(Array.from(c2.v)), fric: aa.fric }; }
  // p3: simCore5(割合 const)は simCore と時間の列が bit で同じ(芯 + (Q-a) + 摩擦)。和の残り・運動量
  { const o = { N: 16, rho: 0.08, T: 1, Ts: 0.2, kf: 5, core: { kind: 'main' }, qa: 0.05, steps: 100, every: 10, warm: 1e9 }; const a = Q.simCore(o), b = simCore5(o);
    const c3 = simCore5(Object.assign({}, o, { qaKind: 'Dsig', qaC: 0.3 })), d3 = simCore5(Object.assign({}, o, { fricWfix: true }));
    z.p3 = { same: JSON.stringify(a.track) === JSON.stringify(b.track), eRelForm: c3.eRel, momForm: c3.mom, qMean: c3.qMean, eRelWfix: d3.eRel }; }
  // p4: simPiston5(口なし・掛け直しあり)は simPiston と bit で同じ。掛け直しなし・(Q-a)・摩擦・減衰なし・引きずりなしのエネルギーの残り(ばねの壁と步ごとの返しの組で、丸めの内では閉じない —— 粒 32・一辺 4・T_k 0.3・E_s 1.2 の箱で、芯だけ 1.5e-2・(Q-a) + 摩擦 3.1e-2(h)→ 1.9e-2(h/2)→ 1.0e-2(h/4)と刻みの 1 次で寄る。第 4 ラウンドの q7 の 5e-3 を **5e-2 に緩めた**)
  { const o = { N1: 16, N2: 16, L: 4, steps: 400, warm: 100, thermo: true }; const a = Q.simPiston(o), b = simPiston5(o);
    const e = simPiston5({ N1: 16, N2: 16, L: 4, steps: 500, warm: 100, gamma: 0, drag: false, qa: 0.05, kf: 5, T1: 0.3, T2: 0.3, Ts1: 0.8, Ts2: 0.8 });
    const e2 = simPiston5({ N1: 16, N2: 16, L: 4, steps: 500, warm: 100, gamma: 0.05, drag: false, qa: 0.05, kf: 5, T1: 0.3, T2: 0.3, Ts1: 0.8, Ts2: 0.8 });
    const e0 = simPiston5({ N1: 16, N2: 16, L: 4, steps: 500, warm: 100, gamma: 0, drag: false, core: null, T1: 0.3, T2: 0.3, Ts1: 0.8, Ts2: 0.8 });
    z.p4 = { same: a.Xm === b.Xm && JSON.stringify(a.track) === JSON.stringify(b.track), eRel: e.eRel, eRelDamp: e2.eRelDamp, damp: e2.damp, fric: e.fric, qaE: e.qaE, esNoPort: [e0.side0[2], e0.track[e0.track.length - 1][4]], es0: e0.side0 }; }
  // p5: simMix5(運動 0・芯なし・摩擦なし)は transferRun4 と時間の列(E と ω)が bit で同じ。口を全部切ると熱の 3 つの量の増減が丁度 0
  { const o = { N: 16, law: 'iii', I2: 4 * I0, Ts1: 1, Ts2: 1, steps: 200, every: 20 }; const a = Q.transferRun4(o), b = simMix5(o);
    const pa = a.track.map((t) => [t[0], t[1], t[2], t[3]]), pb = b.track.map((t) => [t[3], t[4], t[5], t[6]]);
    const zcut = simMix5({ N: 16, I2: 4 * I0, T: 1, kc: 0, prec: false, steps: 200, every: 20 });
    const t0 = zcut.track[0], t1 = zcut.track[zcut.track.length - 1];
    const full = simMix5({ N: 16, I2: 4 * I0, T: 1, kc: 1, core: { kind: 'main' }, qa: 0.05, kf: 5, steps: 200, every: 20 });
    z.p5 = { same: JSON.stringify(pa) === JSON.stringify(pb), cutKin: t1[1] - t0[1] === 0 && t1[2] - t0[2] === 0, cutEs: t1[3] - t0[3] === 0 && t1[4] - t0[4] === 0, fullERel: full.eRel, fullLeak: full.leak, fullMom: full.mom }; }
  // p6: 割合の置き方の規格の定数(σ の統計)が有限
  { const st = sigStats5(0.08, 0.27, 1.17); z.p6 = st; }
  return z;
}
export function pureGates(z) {
  return { p1_core: z.p1.same && z.p1.sameIi, p2_fric: z.p2.same && z.p2.sameIiSide && z.p2.fric > 0, p3_simCore: z.p3.same && Math.abs(z.p3.eRelForm) < 1e-12 && z.p3.momForm < 1e-10 && Math.abs(z.p3.eRelWfix) < 1e-12,
    p4_piston: z.p4.same && Math.abs(z.p4.eRel) < 5e-2 && Math.abs(z.p4.eRelDamp) < 5e-2 && z.p4.fric > 0 && z.p4.qaE > 0, p5_mix: z.p5.same && z.p5.cutKin && z.p5.cutEs && Math.abs(z.p5.fullERel) < 1e-10 && z.p5.fullMom < 1e-10,
    p6_stats: Number.isFinite(z.p6.sigD) && Number.isFinite(z.p6.Dsig) };
}
