// 第358便q(前倒し —— 探索の第 4 ラウンドの版): **気体の圧力を、スピンと引きずりから数える —— 近づけない芯で返す口(候補)を入れた箱の、純関数の lib**
//   第 3 ラウンドの lib(tests/lib-w358u-vbox3.mjs)・第 2 ラウンドの lib(tests/lib-w358v-vbox2.mjs)・第 1 ラウンドの lib(tests/lib-w358w-vbox.mjs)ほかを import して口を借り、本文は変えない。
//   足りない口だけをここに置き、同じ入力で既存の数と同じになる零試験を置く(q1〜q6)。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の文(2026-11-26)「圧力: 天体と異なり、気体の粒子は自転軸が容易に変化する。自転軸の向きの組み合わせから、平均的な反発力を計算する。反発力と密度に応じた力が「圧力」」
//   回答(2026-11-26)「推奨」(平均的な反発力 = 近づく 2 粒の、近づける最小の距離 σ)・「推奨。多粒子のスピンの近似の候補。銀河の円盤にも通じる」(和の形・距離に反比例 —— 引用の中の語はそのまま)。
//
// ■ 口(どれも「候補」):
//   (1) 芯で返す口(**力の口の候補 —— 座標変換ではない**): 2 粒の距離が σ_ij より小さく、慣性の速さで近づいているとき、相手を結ぶ線の向きの慣性の速さの成分を入れ替える
//       (等しい質量の弾性 —— 運動エネルギーと運動量を丁度保つ)。σ_ij は、対のスピンの大きさの平均 s̄ = (abs(s_i) + abs(s_j)) ÷ 2 と、慣性の相対の速さ g = abs(v_i − v_j) から、
//       主の列: σ = b₀ + A ln(D₀ ÷ σ)・A = κ s̄ ÷ (g B(ρ))(第 3 ラウンドの σ の式の候補 —— κ は第 3 ラウンドの表への当てはめ・D₀ = ρ^(−1/3)・根は (0, D₀] に 1 つ)
//       候補の列(和の形・距離に反比例): σ = D₀ a ÷ (1 + a)・a = κc s̄ ÷ (g W_ref)(第 3 ラウンドの和の形の表 —— D₀ に比例して頭打ち —— への当てはめの形)。
//       比べ: σ 一定(硬い球 —— 器の確かめ)。
//   (2) 押しの数え方: 周期の箱で、面を横切る慣性の運動量の符号つきの流れ(第 3 ラウンドの主の列)+ 芯で返したときの、対を結ぶ線を通る運動量の受け渡し(ビリアル —— (1 ÷ 3V) Σ r_ij·Δp_j)。
//       硬い壁の箱(第358便x の壁 —— ばねの壁・慣性の温度の掛け直し)は壁に渡る力積。
//   (3) スピン → 運動の道の候補: (Q-a) 芯で返すたびに、対のスピンのエネルギーの割合 q_a を、離れる向きの相対の運動へ渡す(対の重心は保つ —— 運動量を保つ)
//       (Q-b) 第 1 ラウンドの口 G2(第 2 ラウンドの gyroStep2 —— 原文の形ではない)(Q-c) 道を置かない。運動 → スピンは第 3 ラウンドの摩擦の口(frictionStep)。
//   (4) 伝達の則 (iii) の箱: 第 3 ラウンドの transferRun3 の写し(粒ごとの E を返す口だけを足す —— 零試験 q4 で列が bit で同じ)。
// 記号: I₀ = ½ m R² = 0.125・E_s = ½ I abs(s)²(粒 1 つあたり)・T_k = m ⟨v²⟩ ÷ 3・s₀(T) = √(3T ÷ I)・B(ρ) = 自分の重み(n 2)。
export const LIB_VERSION = 'w358q-vbox4-lib-2';   // lib-2: 体積の変わる箱 simPiston と零試験 q7 を足した —— P・W・F・FX・T・TL の正本は lib-1 で作った(その口は変えていない)
import * as U from './lib-w358u-vbox3.mjs';
import * as W2 from './lib-w358v-vbox2.mjs';
import * as V from './lib-w358w-vbox.mjs';
import * as X from './lib-w358x-pcols.mjs';
import * as Li from './lib-w356i-dragbox.mjs';
import * as D from './lib-w356d-drageos.mjs';
import * as H from './lib-w355g-heat3d.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

const I0 = D.DECL.I;
export const DECL = Object.freeze({ h: 0.02, R: 0.5, I: I0, kappa: 0.75, kappaC: 1, b0: 0, nPlane: 8 });
export const spread = V.spread, logSlope = W2.logSlope, fit2 = V.fit2;

/* ───────── (1) σ の規則 ───────── */
/** 主の列: σ = b0 + A ln(D0 ÷ σ) の根(A = κ s̄ ÷ (g B))。g 0 では D0 */
export function sigmaMain(sbar, g, B, D0, kappa = DECL.kappa, b0 = DECL.b0) {
  if (b0 >= D0) return b0;
  if (!(g > 0)) return D0;
  const A = kappa * sbar / (g * B); if (!(A > 0)) return b0;
  let lo = Math.max(b0, 1e-12), hi = D0;   // f(σ) = σ − b0 − A ln(D0/σ) は単調に増える・f(lo) < 0 < f(hi)
  for (let it = 0; it < 50; it++) { const m = 0.5 * (lo + hi); if (m - b0 - A * Math.log(D0 / m) > 0) hi = m; else lo = m; }
  return 0.5 * (lo + hi);
}
/** 候補の列(和の形・距離に反比例): σ = D0 a ÷ (1 + a)・a = κc s̄ ÷ (g W_ref) */
export function sigmaCand(sbar, g, Wref, D0, kappaC = DECL.kappaC) { if (!(g > 0)) return D0; const a = kappaC * sbar / (g * Wref); return D0 * a / (1 + a); }
/** 規則の束: { kind: 'main' | 'cand' | 'fixed', B, D0, Wref, kappa, kappaC, b0, sig } → (sbar, g) ↦ σ */
export function sigmaRule(o) {
  if (o.kind === 'fixed') return () => o.sig;
  if (o.kind === 'cand') return (sb, g) => sigmaCand(sb, g, o.Wref, o.D0, o.kappaC == null ? DECL.kappaC : o.kappaC);
  return (sb, g) => sigmaMain(sb, g, o.B, o.D0, o.kappa == null ? DECL.kappa : o.kappa, o.b0 == null ? DECL.b0 : o.b0);
}
/** (P-a) の予言: 一様で相関の無い気体の、芯で返す押しの増え b₂ρ = (π/9) ρ ⟨σ(g)³ g²⟩ ÷ T_k(σ 一定で (2π/3) ρ σ³)—— 箱の速さとスピンの全部の対で平均 */
export function b2rhoPred(v, s, N, rho, rule, Tk) {
  let a = 0, n = 0;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const gx = v[3 * i] - v[3 * j], gy = v[3 * i + 1] - v[3 * j + 1], gz = v[3 * i + 2] - v[3 * j + 2], g2 = gx * gx + gy * gy + gz * gz, g = Math.sqrt(g2);
    const sb = 0.5 * (Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]) + Math.hypot(s[3 * j], s[3 * j + 1], s[3 * j + 2])), sg = rule(sb, g);
    a += sg * sg * sg * g2; n++; }
  return (Math.PI / 9) * rho * (a / n) / Tk;
}
/** σ の規則を、等しい速さの分布(マクスウェル)と等しい大きさのスピンで平均した表(式の冪の確かめ —— 箱を回さない) */
export function sigmaStats(rule, Tk, sMag, nS = 4000, seed = 358901) {
  let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd());
  let a = 0, b = 0, c = 0; const sd = Math.sqrt(2 * Tk);   // 相対の速さの各成分の分散 = 2 T_k(m 1)
  for (let k = 0; k < nS; k++) { const gx = sd * gauss(), gy = sd * gauss(), gz = sd * gauss(), g2 = gx * gx + gy * gy + gz * gz, sg = rule(sMag, Math.sqrt(g2)); a += sg; b += sg ** 3 * g2; c += g2; }
  return { sigmaMean: a / nS, s3g2: b / nS, g2: c / nS };
}

/* ───────── 芯で返す口(周期の箱・壁の箱の共通) ───────── */
/** 全部の対を見て、σ の内で近づいている対の、線の向きの慣性の速さを入れ替える。qa > 0 で (Q-a)(対のスピンのエネルギーの割合 qa を離れる向きの運動へ)。
 *  per: 最近の像の一辺(Infinity で像なし)。acc: { nColl, vir(Σ r·Δp), qaE(運動へ渡した分) } */
export function coreStep(x, v, s, N, rule, per, qa, acc) {
  const usePer = Number.isFinite(per), iL = usePer ? 1 / per : 0;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    let dx = x[3 * j] - x[3 * i], dy = x[3 * j + 1] - x[3 * i + 1], dz = x[3 * j + 2] - x[3 * i + 2];
    if (usePer) { dx -= per * Math.round(dx * iL); dy -= per * Math.round(dy * iL); dz -= per * Math.round(dz * iL); }
    const r2 = dx * dx + dy * dy + dz * dz, gx = v[3 * j] - v[3 * i], gy = v[3 * j + 1] - v[3 * i + 1], gz = v[3 * j + 2] - v[3 * i + 2], gr = gx * dx + gy * dy + gz * dz;
    if (!(gr < 0) || !(r2 > 0)) continue;
    const r = Math.sqrt(r2);
    if (r >= acc.Dmax) continue;
    const si = Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]), sj = Math.hypot(s[3 * j], s[3 * j + 1], s[3 * j + 2]), g = Math.sqrt(gx * gx + gy * gy + gz * gz);
    const sg = rule(0.5 * (si + sj), g); if (!(r < sg)) continue;
    const nx = dx / r, ny = dy / r, nz = dz / r, gn = gr / r;   // gn < 0
    let dp = -gn;                                              // 弾性: 線の向きの成分を入れ替える(j へ +dp n̂・i へ −dp n̂)
    if (qa > 0) { const E = 0.5 * I0 * (si * si + sj * sj), dE = qa * E; if (dE > 0) { const f = Math.sqrt(1 - qa); for (let a = 0; a < 3; a++) { s[3 * i + a] *= f; s[3 * j + a] *= f; } const g1 = Math.sqrt(gn * gn + 4 * dE); dp = 0.5 * (-gn + g1); acc.qaE += dE; } }
    v[3 * i] -= dp * nx; v[3 * i + 1] -= dp * ny; v[3 * i + 2] -= dp * nz; v[3 * j] += dp * nx; v[3 * j + 1] += dp * ny; v[3 * j + 2] += dp * nz;
    acc.nColl++; acc.vir += r * dp;
  }
}

/* ───────── 周期の箱(第 3 ラウンドの simFG と同じ手順 + 芯で返す口 + 押しの数え方 + g(r))───────── */
/**
 * cfg: { N, rho, T, Ts, k, steps, warm, dt, every, drag(真で (S1) の位置の引きずり), sum(真で和の形・n 1 —— 候補の列の引きずり), core(null | { kind, … }), qa, kf, gyro, prec, lattice }
 * 戻り: 時間の列 [時刻, T_k, E_s]・押し(符号つきの流れ・ビリアル・和)÷ ρ⟨T_k⟩・芯で返した数・g(r)・帳簿。
 */
export function simCore(cfg) {
  const c = Object.assign({ N: 64, rho: 0.08, T: 1, Ts: 1, k: 0, steps: 3000, warm: 800, dt: DECL.h, every: 50, drag: true, sum: false, core: null, qa: 0, kf: 0, gyro: null, prec: false, cD: 0, cS1: 1, R: DECL.R, lattice: 'fix', nPlane: DECL.nPlane, gEvery: 10, gMax: 4, gBin: 0.1 }, cfg);
  const N = c.N, L = Math.cbrt(N / c.rho), dt = c.dt, st0 = Li.initState(N, L, c.T > 0 ? c.T : 1, c.k, 1, 'rand');
  const g = { N, x: c.lattice === 'fix' ? X.latticePos(3, N, L, c.k, 'fix').x : Float64Array.from(st0.x), v: Float64Array.from(st0.v), s: Float64Array.from(st0.s), C: new Float64Array(3 * N) };
  if (!(c.T > 0)) g.v.fill(0);
  { const f = D.s0Of(c.Ts) / D.s0Of(c.T > 0 ? c.T : 1); for (let i = 0; i < 3 * N; i++) g.s[i] *= f; }
  const Wref = c.sum ? U.wRefSum(1) : null, B = selfWeightB(1, c.rho, 0, 2), D0 = Math.cbrt(1 / c.rho);
  const prm = c.sum ? { cD: 0, cS1: c.drag ? c.cS1 : 0, nW: 1, eps: 0, selfW: 1, m: 1, L, perX: true, Wref } : { cD: c.cD, cS1: c.drag ? c.cS1 : 0, nW: 2, eps: 0, selfW: B, m: 1, L, perX: true };
  const rule = c.core ? sigmaRule(Object.assign({ B, D0, Wref: Wref == null ? U.wRefSum(1) : Wref }, c.core)) : null;
  const u = new Float64Array(3 * N), acc = { fric: 0, work: 0, workBack: 0, leak: 0, sumOp: 0, nOp: 0, sumTau: 0, wallImp: new Float64Array(0), bg: [0, 0, 0] }, om = new Float64Array(3 * N);
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: c.core && c.core.kind === 'fixed' ? c.core.sig * 1.0000001 : D0 * 1.0000001 }, cMeas = { nColl: 0, vir: 0 };
  const KE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * g.v[i] * g.v[i]; return e; };
  const SE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I0 * g.s[i] * g.s[i]; return e; };
  const ke0 = KE(), es0 = SE(), e0 = ke0 + es0, tr = [];
  const pred = rule ? b2rhoPred(g.v, g.s, N, c.rho, rule, 2 * ke0 / (3 * N)) : 0;
  const G = c.gyro ? { mode: 'G2', omega: 'b', kG: c.gyro.kG, dir: 'n', src: 'self', react: 'none' } : null;
  const xu = Float64Array.from(g.x), Ls = L / c.nPlane, cell = (p) => Math.floor(p / Ls - 0.5);
  const nb = Math.round(c.gMax / c.gBin), gH = new Float64Array(nb);
  let fluxS = 0, nMeas = 0, tkSum = 0, nG = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) tr.push([st * dt, 2 * KE() / (3 * N), SE() / N]);
    if (st === c.steps) break;
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (G) W2.gyroStep2(g, null, prm, G, u, dt, acc, c.R, null);
    else if (c.prec) { const Wi = V.weightsW(g, null, prm); V.curlOmega(g, null, prm, Wi, om); for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    if (c.kf > 0) U.frictionStep(g, prm, c.kf, dt, c.R, acc);
    const meas = st >= c.warm;
    for (let i = 0; i < 3 * N; i++) { const d = dt * (g.v[i] + u[i]); if (meas) { const n = cell(xu[i] + d) - cell(xu[i]); if (n !== 0) fluxS += n * g.v[i]; } xu[i] += d; g.x[i] += d; }
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
    if (rule) { const n0 = cacc.nColl, v0 = cacc.vir; coreStep(g.x, g.v, g.s, N, rule, L, c.qa, cacc); if (meas) { cMeas.nColl += cacc.nColl - n0; cMeas.vir += cacc.vir - v0; } }
    if (meas) { nMeas++; tkSum += 2 * KE() / (3 * N);
      if ((st - c.warm) % c.gEvery === 0) { nG++; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { let dd = 0; for (let ax = 0; ax < 3; ax++) { let t = g.x[3 * i + ax] - g.x[3 * j + ax]; t -= L * Math.round(t / L); dd += t * t; } const b = Math.floor(Math.sqrt(dd) / c.gBin); if (b < nb) gH[b] += 2; } } }
  }
  const tMeas = nMeas * dt, Vol = L * L * L, A = c.nPlane * L * L * 3, Tk = nMeas > 0 ? tkSum / nMeas : 2 * KE() / (3 * N), Pk = c.rho * Tk;
  const Pflux = nMeas > 0 ? fluxS / (tMeas * A) : 0, Pvir = nMeas > 0 ? cMeas.vir / (3 * Vol * tMeas) : 0;
  const gr = Array.from(gH, (t, b) => { const r0 = b * c.gBin, r1 = r0 + c.gBin; return nG > 0 ? t / (nG * N * c.rho * (4 / 3) * Math.PI * (r1 ** 3 - r0 ** 3)) : 0; });
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += g.v[3 * i]; py += g.v[3 * i + 1]; pz += g.v[3 * i + 2]; }
  return { N, rho: c.rho, L, D0, B, track: tr, Tk, Pflux, Pvir, Ptot: Pflux + Pvir, rFlux: Pflux / Pk, rVir: Pvir / Pk, ratio: (Pflux + Pvir) / Pk, pred, nColl: cMeas.nColl, collRate: nMeas > 0 ? cMeas.nColl / (N * tMeas) : 0, qaE: cacc.qaE,
    g: gr, fric: acc.fric, gyroWork: acc.work, ke0, ke1: KE(), es0, es1: SE(), eRel: (KE() + SE() - e0) / e0, mom: Math.hypot(px, py, pz) };
}
function rotV(sx, sy, sz, ax, ay, az, th) { const c = Math.cos(th), sn = Math.sin(th), d = ax * sx + ay * sy + az * sz; return [sx * c + (ay * sz - az * sy) * sn + ax * d * (1 - c), sy * c + (az * sx - ax * sz) * sn + ay * d * (1 - c), sz * c + (ax * sy - ay * sx) * sn + az * d * (1 - c)]; }

/* ───────── 硬い壁の箱(第 3 ラウンドの simWB の写し + 芯で返す口)───────── */
export function simWBC(cfg) {
  const c = Object.assign({}, H.DECL, { cond: 'T', sKind: 'S1', spin: 1, k: 0, Mw: 0, epsW: X.DECL.wall.epsW, spinMode: 'rand', nve: false, core: null }, cfg);
  const Dm = 3, N = c.N, L = c.L, m = c.m, dt = c.dt, rho = N / Math.pow(L, Dm);
  const { x, v, s } = Li.initState(N, L, c.Ttr, c.k, c.spin, c.spinMode);
  if (c.Ts != null && c.Ts !== c.Ttr) { const f = D.s0Of(c.Ts) / D.s0Of(c.Ttr); for (let i = 0; i < N * Dm; i++) s[i] *= f; }
  const a = new Float64Array(N * Dm), u = new Float64Array(N * Dm), Tin = new Float64Array(N).fill(c.Tint);
  const P0 = D.condPrm(c.cond, c.sKind, c), selfW = selfWeightB(m, rho, c.eps == null ? D.DECL.eps : c.eps, 2);
  const prm = { cD: P0.cD, cS1: P0.cS1, cS2: P0.cS2, nW: c.nW == null ? D.DECL.nW : c.nW, eps: c.eps == null ? D.DECL.eps : c.eps, selfW, m, R: c.R, q: c.q, kRep: c.kRep, tauS: D.DECL.tauS };
  const active = !!(prm.cD || prm.cS1 || prm.cS2), wall = c.Mw > 0 ? { Mw: c.Mw, epsW: c.epsW, L } : null;
  const B = selfWeightB(1, rho, 0, 2), D0 = Math.cbrt(1 / rho), rule = c.core ? sigmaRule(Object.assign({ B, D0, Wref: U.wRefSum(1) }, c.core)) : null;
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: c.core && c.core.kind === 'fixed' ? c.core.sig * 1.0000001 : D0 * 1.0000001 };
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
  let wallSum = 0, ttrSum = 0, nMeas = 0, nColl = 0, vir = 0;
  for (let st = 0; st < c.steps; st++) {
    for (let i = 0; i < N * Dm; i++) v[i] += 0.5 * dt * a[i];
    if (active) { Li.dragVelP(x, v, s, N, prm, u, Infinity, wall); for (let i = 0; i < N * Dm; i++) x[i] += dt * (v[i] + u[i]); }
    else for (let i = 0; i < N * Dm; i++) x[i] += dt * v[i];
    if (rule) { const n0 = cacc.nColl, v0 = cacc.vir; coreStep(x, v, s, N, rule, Infinity, 0, cacc); if (st >= c.warm) { nColl += cacc.nColl - n0; vir += cacc.vir - v0; } }
    walls();
    for (let i = 0; i < N * Dm; i++) v[i] += 0.5 * dt * a[i];
    if (c.Ttr > 0 && !c.nve) { if ((st + 1) % c.rescaleEvery === 0) { const t = H.kinT(v, N, Dm, m); if (t > 0) { const f = Math.sqrt(c.Ttr / t); for (let i = 0; i < N * Dm; i++) v[i] *= f; } } }
    if (st >= c.warm) { wallSum += wallNow; ttrSum += H.kinT(v, N, Dm, m); nMeas++; }
  }
  const area = 2 * Dm * Math.pow(L, Dm - 1), Vol = Math.pow(L, Dm), P = wallSum / nMeas / area, Ttr = ttrSum / nMeas;
  return { N, L, rho, P, Pkin: N * Ttr / Vol, ratio: P / (N * Ttr / Vol), Ttr, Ts: c.Ts == null ? c.Ttr : c.Ts, nColl, rVir: vir / (3 * Vol * nMeas * dt) / (N * Ttr / Vol), tint0, tint1: sum(Tin), es0, es1: spinE() };
}

/* ───────── (4) 伝達の則の箱(transferRun3 の写し + 粒ごとの E と、後ろの窓の平均)───────── */
export function transferRun4(cfg) {
  const c = Object.assign({ N: 32, steps: 3000, every: 100, dt: DECL.h, k: 0, kc: 1, law: 'i', prec: true, lattice: 'fix', I1: I0, I2: I0, Ts1: 2, Ts2: 0.5, cD: 0, cS1: 1, lateFrom: 0.5 }, cfg);
  const N = c.N, L = c.L || Math.cbrt(N / 0.08), dt = c.dt, st = Li.initState(N, L, 0, c.k, 1, 'rand');
  const g = { N, x: c.lattice === 'fix' ? X.latticePos(3, N, L, c.k, 'fix').x : Float64Array.from(st.x), v: new Float64Array(3 * N), s: new Float64Array(3 * N), C: new Float64Array(3 * N) };
  D.spinsInit(g.s, N, 1, 'rand', Li.spinSeedOf(N, c.k));
  const Ii = Float64Array.from({ length: N }, (_, i) => (i % 2 === 0 ? c.I1 : c.I2));
  for (let i = 0; i < N; i++) { const E = 3 * (i % 2 === 0 ? c.Ts1 : c.Ts2), om = Math.sqrt(E / Ii[i]), n = Math.hypot(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2]); for (let a = 0; a < 3; a++) g.s[3 * i + a] *= om / n; }
  const prm = { cD: c.cD, cS1: c.cS1, nW: 2, eps: 0, selfW: selfWeightB(1, N / (L * L * L), 0, 2), m: 1, L, perX: true };
  const u = new Float64Array(3 * N), tr = []; const recA = [0, 0], payA = [0, 0]; let leak = 0;
  const Epp = () => Float64Array.from({ length: N }, (_, i) => 0.5 * Ii[i] * (g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2));
  const sums = () => { const o = [0, 0, 0, 0]; for (let i = 0; i < N; i++) { const ss = g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2, sp = i % 2; o[sp] += 0.5 * Ii[i] * ss; o[2 + sp] += Math.sqrt(ss); } const n1 = Math.ceil(N / 2), n2 = Math.floor(N / 2); return [o[0] / n1, o[1] / n2, o[2] / n1, o[3] / n2]; };
  const lateE = new Float64Array(N), lateRec = new Float64Array(N), latePay = new Float64Array(N); let nLate = 0; const s0 = Math.floor(c.lateFrom * c.steps);
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push(sums().concat([recA[0], recA[1], payA[0], payA[1]]));
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    W2.dragGas2(g, null, prm, u);
    if (c.prec) { const Wi = V.weightsW(g, null, prm), om = U.curlClosed(g, prm, Wi, new Float64Array(3 * N), null);
      for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    if (c.kc > 0) { const r = U.transferStep3(g, prm, Ii, c.kc, dt, c.law); for (let i = 0; i < N; i++) { recA[i % 2] += r.rec[i]; payA[i % 2] += r.paid[i]; if (stp >= s0) { lateRec[i] += r.rec[i]; latePay[i] += r.paid[i]; } } leak += r.leak; }
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
    if (stp >= s0 && stp % 10 === 0) { const e = Epp(); for (let i = 0; i < N; i++) lateE[i] += e[i]; nLate++; }
  }
  tr.push(sums().concat([recA[0], recA[1], payA[0], payA[1]]));
  for (let i = 0; i < N; i++) lateE[i] /= Math.max(1, nLate);
  return { track: tr, leak, Efinal: Array.from(Epp()), lateE: Array.from(lateE), lateNet: Array.from(lateRec, (t, i) => t - latePay[i]), Ii: Array.from(Ii) };
}

/* ───────── (5) 体積の変わる箱(動く仕切り —— 質量 M の面・粒はばねの面で押す)───────── */
/**
 * x の向きは 0 と Lx のばねの壁・y と z は周期(一辺 L)。仕切りは x = X の面(質量 M・面に垂直にだけ動く)。種 1 は仕切りの左・種 2 は右に居る(粒は仕切りを抜けない —— 抜けた深さに wallK のばね)。
 * 粒どうしは (S1) の位置の引きずり(c_D 0・n 2 —— y・z は最近の像)と芯で返す口(core)。仕切りは引きずりの源に入れない(宣言)。
 * 慣性の温度は種ごとに掛け直す(10 步ごと —— 種 1 は T1・種 2 は T2)。スピンは種ごとの大きさ s₀(Ts1)・s₀(Ts2) のまま(口なし)。仕切りの速さには弱い減衰 γ(測る器の宣言)。
 * cfg: { N1, N2, rho0(初めの各の密度の目安), L, X0frac(初めの仕切りの位置 ÷ Lx), T1, T2, Ts1, Ts2, core, sum, M, gamma, steps, warm, dt, k, thermo }
 * 戻り: 後ろの窓の平均の X・V1 ÷ V2・両側の圧力(仕切りに渡る力 ÷ 面積)と、仕切りの位置の時間の列。
 */
export function simPiston(cfg) {
  const c = Object.assign({ N1: 64, N2: 64, L: 8, rho0: 0.08, X0frac: 0.5, T1: 1, T2: 1, Ts1: 1, Ts2: 1, core: { kind: 'main' }, sum: false, drag: true, M: 10, gamma: 0.05, steps: 7500, warm: 2500, dt: DECL.h, k: 0, thermo: true, every: 50 }, cfg);
  const N = c.N1 + c.N2, L = c.L, Lx = N / (c.rho0 * L * L), dt = c.dt, wallK = H.DECL.wallK, m = 1;
  const x = new Float64Array(3 * N), v = new Float64Array(3 * N), s = new Float64Array(3 * N), a = new Float64Array(3 * N), u = new Float64Array(3 * N), C = new Float64Array(3 * N);
  let st = (358700 + 7919 * c.k + N) >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296), gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd());
  let X = c.X0frac * Lx, VX = 0;
  const side = (i) => (i < c.N1 ? 0 : 1);
  const place = (i0, n, xa, xb) => { const ny = Math.max(1, Math.round(Math.cbrt(n * L * L / ((xb - xa) ** 2)))), nx = Math.ceil(n / (ny * ny)), hx = (xb - xa) / nx, hy = L / ny;
    for (let q = 0; q < n; q++) { const ix = q % nx, iy = Math.floor(q / nx) % ny, iz = Math.floor(q / (nx * ny)); const i = i0 + q; x[3 * i] = xa + (ix + 0.5) * hx + (rnd() - 0.5) * 0.1 * hx; x[3 * i + 1] = (iy + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; x[3 * i + 2] = (iz + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; } };
  place(0, c.N1, 0, X); place(c.N1, c.N2, X, Lx);
  for (let i = 0; i < N; i++) { const T = side(i) ? c.T2 : c.T1; for (let ax = 0; ax < 3; ax++) v[3 * i + ax] = Math.sqrt(T) * gauss();
    const s0 = D.s0Of(side(i) ? c.Ts2 : c.Ts1); let sx = gauss(), sy = gauss(), sz = gauss(); const n = Math.hypot(sx, sy, sz); s[3 * i] = s0 * sx / n; s[3 * i + 1] = s0 * sy / n; s[3 * i + 2] = s0 * sz / n; }
  const rescale = () => { for (const sd of [0, 1]) { let e = 0, n = 0; for (let i = 0; i < N; i++) if (side(i) === sd) { e += v[3 * i] ** 2 + v[3 * i + 1] ** 2 + v[3 * i + 2] ** 2; n++; } const T = e / (3 * n), T0 = sd ? c.T2 : c.T1; if (T > 0) { const f = Math.sqrt(T0 / T); for (let i = 0; i < N; i++) if (side(i) === sd) for (let ax = 0; ax < 3; ax++) v[3 * i + ax] *= f; } } };
  if (c.thermo) rescale();
  const rhoAll = N / (Lx * L * L), Wref = c.sum ? U.wRefSum(1) : null;
  const prm = c.sum ? { cD: 0, cS1: c.drag ? 1 : 0, nW: 1, eps: 0, selfW: 1, m: 1, L, perX: false, Wref } : { cD: 0, cS1: c.drag ? 1 : 0, nW: 2, eps: 0, selfW: selfWeightB(1, rhoAll, 0, 2), m: 1, L, perX: false };
  // 芯の規則の B と D₀ は、全体の平均の密度で置く(宣言 —— 両側の密度の違いは σ の s̄ ÷ g の分だけに入る)
  const rule = c.core ? sigmaRule(Object.assign({ B: selfWeightB(1, rhoAll, 0, 2), D0: Math.cbrt(1 / rhoAll), Wref: U.wRefSum(1) }, c.core)) : null;
  const cacc = { nColl: 0, vir: 0, qaE: 0, Dmax: Math.cbrt(1 / Math.min(rhoAll, 0.02)) * 1.0000001 };
  let FX = 0, F1 = 0, F2 = 0;
  const forces = () => { a.fill(0); FX = 0; F1 = 0; F2 = 0;
    for (let i = 0; i < N; i++) { const p = x[3 * i];
      if (p < 0) a[3 * i] += wallK * (-p) / m; else if (p > Lx) a[3 * i] -= wallK * (p - Lx) / m;
      if (side(i) === 0 && p > X) { const f = wallK * (p - X); a[3 * i] -= f / m; FX += f; F1 += f; }
      else if (side(i) === 1 && p < X) { const f = wallK * (X - p); a[3 * i] += f / m; FX -= f; F2 += f; } } };
  // 芯の口: y・z だけ最近の像(x は壁)—— coreStep は 3 軸の像なので、x の差が Lx ÷ 2 を越えないよう Lx を大きく渡すのではなく、ここで写す
  const coreYZ = () => { for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    if (side(i) !== side(j)) continue;   // 仕切りを挟む対は返さない(仕切りを抜けて押しが漏れないように —— 最初の版はここが無く、仕切りを越えて押しが渡った)
    let dx = x[3 * j] - x[3 * i], dy = x[3 * j + 1] - x[3 * i + 1], dz = x[3 * j + 2] - x[3 * i + 2]; dy -= L * Math.round(dy / L); dz -= L * Math.round(dz / L);
    const r2 = dx * dx + dy * dy + dz * dz, gx = v[3 * j] - v[3 * i], gy = v[3 * j + 1] - v[3 * i + 1], gz = v[3 * j + 2] - v[3 * i + 2], gr = gx * dx + gy * dy + gz * dz;
    if (!(gr < 0) || !(r2 > 0)) continue; const r = Math.sqrt(r2); if (r >= cacc.Dmax) continue;
    const sg = rule(0.5 * (Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]) + Math.hypot(s[3 * j], s[3 * j + 1], s[3 * j + 2])), Math.sqrt(gx * gx + gy * gy + gz * gz)); if (!(r < sg)) continue;
    const dp = -gr / r, nx = dx / r, ny = dy / r, nz = dz / r; v[3 * i] -= dp * nx; v[3 * i + 1] -= dp * ny; v[3 * i + 2] -= dp * nz; v[3 * j] += dp * nx; v[3 * j + 1] += dp * ny; v[3 * j + 2] += dp * nz; cacc.nColl++; } };
  forces();
  const g = { N, x, v, s, C };
  let xSum = 0, nM = 0, f1Sum = 0, f2Sum = 0; const tr = [];
  const E = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * v[i] * v[i]; e += 0.5 * c.M * VX * VX; for (let i = 0; i < N; i++) { const p = x[3 * i]; if (p < 0) e += 0.5 * wallK * p * p; else if (p > Lx) e += 0.5 * wallK * (p - Lx) ** 2; if (side(i) === 0 && p > X) e += 0.5 * wallK * (p - X) ** 2; else if (side(i) === 1 && p < X) e += 0.5 * wallK * (X - p) ** 2; } return e; };
  const e0 = E();
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push([stp * dt, X / Lx]);
    for (let i = 0; i < 3 * N; i++) v[i] += 0.5 * dt * a[i]; VX += 0.5 * dt * FX / c.M;
    if (c.drag) { for (let i = 0; i < 3 * N; i++) C[i] = v[i]; W2.dragGas2(g, null, prm, u); for (let i = 0; i < 3 * N; i++) x[i] += dt * (v[i] + u[i]); } else for (let i = 0; i < 3 * N; i++) x[i] += dt * v[i];
    X += dt * VX;
    if (rule) coreYZ();
    forces();
    for (let i = 0; i < 3 * N; i++) v[i] += 0.5 * dt * a[i]; VX += 0.5 * dt * FX / c.M; VX *= 1 - c.gamma * dt;
    if (c.thermo && (stp + 1) % 10 === 0) rescale();
    if (stp >= c.warm) { xSum += X; f1Sum += F1; f2Sum += F2; nM++; }
  }
  const Xm = xSum / nM, A = L * L;
  return { N1: c.N1, N2: c.N2, Lx, L, Xm, Xfrac: Xm / Lx, V1V2: Xm / (Lx - Xm), P1: f1Sum / nM / A, P2: f2Sum / nM / A, rho1: c.N1 / (Xm * A), rho2: c.N2 / ((Lx - Xm) * A), track: tr, nColl: cacc.nColl, eRel: (E() - e0) / e0 };
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // q1: 芯なし・摩擦あり(と G2 あり)の simCore の時間の列は、第 3 ラウンドの simFG と bit で同じ
  { const o = { N: 16, rho: 0.08, T: 1, Ts: 0.2, kf: 5, steps: 100, every: 10 }; const a = U.simFG(o), b = simCore(Object.assign({ warm: 1e9 }, o)); z.q1 = { same: JSON.stringify(a.track) === JSON.stringify(b.track) };
    const o2 = { N: 16, rho: 0.08, T: 0.2, Ts: 1, kf: 5, gyro: { kG: 1 }, steps: 60, every: 10 }; const a2 = U.simFG(o2), b2 = simCore(Object.assign({ warm: 1e9 }, o2)); z.q1.sameG2 = JSON.stringify(a2.track) === JSON.stringify(b2.track); }
  // q2: 壁の箱 simWBC(芯なし)は第 3 ラウンドの simWB と bit で同じ
  { const cf = { N: 27, L: Math.cbrt(27 / 0.08), cond: 'TS', sKind: 'S1', Tint: 1, Ttr: 1, Ts: 2, steps: 300, warm: 100 }; const a = U.simWB(cf), b = simWBC(cf); z.q2 = { same: a.P === b.P && a.Ttr === b.Ttr, P: a.P }; }
  // q3: 口を全部切った周期の箱(引きずりだけ)は、慣性の運動エネルギーとスピンのエネルギーの増減が丁度 0。芯で返す口を入れると、和の残りが丸めの内・運動量が保たれる
  { const r0 = simCore({ N: 27, rho: 0.08, T: 1, Ts: 2, steps: 200, warm: 50 }); const r1 = simCore({ N: 27, rho: 0.08, T: 1, Ts: 2, steps: 200, warm: 50, core: { kind: 'main' } }); const r2 = simCore({ N: 27, rho: 0.08, T: 1, Ts: 2, steps: 200, warm: 50, core: { kind: 'main' }, qa: 0.05 });
    z.q3 = { dKE0: r0.ke1 - r0.ke0, dEs0: r0.es1 - r0.es0, eRelCore: r1.eRel, momCore: r1.mom, dEsCore: r1.es1 - r1.es0, nColl: r1.nColl, eRelQa: r2.eRel, momQa: r2.mom, qaE: r2.qaE }; }
  // q4: transferRun4 の時間の列は transferRun3 と bit で同じ
  { const o = { N: 16, law: 'iii', I2: 4 * I0, Ts1: 1, Ts2: 1, steps: 200, every: 20 }; z.q4 = JSON.stringify(U.transferRun3(o).track) === JSON.stringify(transferRun4(o).track); }
  // q5: σ の規則 —— 主の列の根が式を満たす・s̄ 0 で b0・候補の列が D0 で頭打ち
  { const B = selfWeightB(1, 0.08, 0, 2), D0 = Math.cbrt(1 / 0.08), sg = sigmaMain(5, 1, B, D0, 0.75, 0); z.q5 = { resid: Math.abs(sg - 0.75 * 5 / B * Math.log(D0 / sg)), zeroSpin: sigmaMain(0, 1, B, D0, 0.75, 0), candBig: sigmaCand(1e9, 1, 10.83, D0) / D0 }; }
  // q6: 硬い球(σ 一定 1・引きずりなし)の押しの増えは、(2π/3) ρ σ³ × 接する所の g(σ)(低い密度の気体の式 —— 器の確かめ、門は 0.7〜1.6 倍)
  { const r = simCore({ N: 64, rho: 0.08, T: 1, Ts: 1, steps: 1500, warm: 300, drag: false, core: { kind: 'fixed', sig: 1 } }); z.q6 = { rVir: r.rVir, rFlux: r.rFlux, b2: (2 * Math.PI / 3) * 0.08, eRel: r.eRel }; }
  // q7: 体積の変わる箱 —— 温度の掛け直し・減衰・引きずりを切った走行の、全体のエネルギー(粒 + 仕切り + ばね)の残り。**丸めの内では閉じない**(ばねの壁 400 と刻み 0.02 の速さ・位置の分け〔芯なし: h 3e-3 → h/2 1.2e-4 → h/4 1.1e-4〕と、步ごとの返し〔芯あり: 1.1e-3 → 2.0e-3 → 7e-4 —— 刻みで寄らない〕)ので、門は 5e-3
  { const r = simPiston({ N1: 16, N2: 16, L: 4, thermo: false, gamma: 0, drag: false, steps: 500, warm: 100 }), r0 = simPiston({ N1: 16, N2: 16, L: 4, thermo: false, gamma: 0, drag: false, core: null, steps: 500, warm: 100 }); z.q7 = { eRel: r.eRel, eRelNoCore: r0.eRel, nColl: r.nColl }; }
  return z;
}
export function pureGates(z) {
  return { q1_simFG: z.q1.same && z.q1.sameG2, q2_simWB: z.q2.same && z.q2.P > 0, q3_heat: z.q3.dKE0 === 0 && z.q3.dEs0 === 0 && Math.abs(z.q3.eRelCore) < 1e-12 && z.q3.momCore < 1e-10 && z.q3.dEsCore === 0 && z.q3.nColl > 0 && Math.abs(z.q3.eRelQa) < 1e-12 && z.q3.momQa < 1e-10 && z.q3.qaE > 0,
    q4_transfer: z.q4, q5_sigma: z.q5.resid < 1e-9 && z.q5.zeroSpin < 1e-9 && z.q5.candBig > 0.999, q6_hardSphere: z.q6.rVir / z.q6.b2 > 0.7 && z.q6.rVir / z.q6.b2 < 1.6 && Math.abs(z.q6.eRel) < 1e-12, q7_piston: Math.abs(z.q7.eRel) < 5e-3 && Math.abs(z.q7.eRelNoCore) < 5e-3 && z.q7.nColl > 0 };
}
