// 第358便i(前倒し —— 探索の第 8 ラウンドの版): **二原子の箱 —— 気体の粒を、長さを固定した 2 つの粒の対(二原子分子・連星)にして数える純関数の lib**
//   第 4 ラウンドの lib(tests/lib-w358q-vbox4.mjs —— 近づける最小の距離 σ の規則・芯で返す口)と第 6 ラウンドの lib(tests/lib-w358n-vbox6.mjs —— 摩擦の口)を import して口を借り、本文は変えない。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の指示(2026-11-27)「気体は二原子分子が多い、つまり、天体なら連星が多い。理想気体も２原子分子を想定する」
//   原仮定者の指示(2026-11-27)「ある程度、理想気体に近づいたら、理想気体と実在気体との差に着目する」
//   原仮定者の文(2026-11-26)「…体積の変わる箱を用意し、圧力、体積、温度の関係を、スピンと並進引きずりでフィットさせる。それにより、温度をスピンと密度で表現出来る。…」「…粒子と壁も、気体では接触していない。…」
//
// ■ 式の 1 枚(どれも「候補」の置き方 —— 対を結ぶ仕組みは原文に無い):
//   分子 A = 質量 m = 1 の粒 2 つ(a = ±)・間の距離 d を保つ(剛体の対)。重心 R_A・重心の速さ V_A・質量 M = 2m・結ぶ線の向き n̂_A(単位)。
//   粒の位置 r_{A±} = R_A ± (d/2) n̂_A。回転の角速度 ω_A ⊥ n̂_A(点の粒なので、結ぶ線のまわりの回転は無い —— 自由度は並進 3・回転 2)。
//   慣性モーメント I = 2 m (d/2)² = μ d²(μ = m/2 = 対の換算の質量)。分子のスピンのエネルギー E_rot = ½ I abs(ω)²。粒 1 つ 1 つの自転は 0(この版では持たない)。
//   自由な運動(刻み h): R ← R + h V。n̂ ← n̂ cos(abs(ω) h) + (ω̂ × n̂) sin(abs(ω) h)(丁度の回転 —— ω は一定・d は丸めの内で保つ)。
//   返し(芯で返す口 —— 端の粒どうし): 違う分子の粒 a(A の)と b(B の)が、近づく向き((u_b − u_a)·(r_b − r_a) < 0・u = V + ω × ρ・ρ = ±(d/2) n̂)で、距離が σ より小さいとき、
//     結ぶ線の向き ê = (r_b − r_a) ÷ abs(r_b − r_a) に力積 J を B へ +J ê・A へ −J ê。
//     受けやすさ k = k_A + k_B・k_A = 1/M + abs(ρ_a × ê)² ÷ I(剛体の対の、点での返し)。g_n = (u_b − u_a)·ê(< 0)。
//     弾性: J = −2 g_n ÷ k。ΔV_A = −J ê ÷ M・Δω_A = (ρ_a × (−J ê)) ÷ I(⊥ n̂_A のまま)。B は符号を逆に。
//     帳簿: 運動量 ΔP_A + ΔP_B = 0・角運動量(原点のまわり)r_a × (−J ê) + r_b × (J ê) = (r_b − r_a) × J ê = 0(力積が結ぶ線の上)・エネルギー ½ k J² + g_n J = 0。
//     (Q-a)(D-3 の口 —— 候補): 返すたびに、対の分子の回転のエネルギーの割合 q を、離れる向きの運動へ: ω_A, ω_B ← √(1 − q) 倍のあと g_n を取り直し、
//       ½ k J² + g_n J = ΔE(ΔE = q (E_rot,A + E_rot,B))の正の根 J = (−g_n + √(g_n² + 2 k ΔE)) ÷ k。
//   σ(近づけない距離):
//     (D-1) 定数 σ₀(宣言 —— 器の作りの確かめの列)。
//     (D-2) 第 4 ラウンドの芯の規則 σ = A ln(D₀ ÷ σ)・A = κ s̄ ÷ (g B(ρ))(κ 0.75・b₀ 0)。**粒のスピンの所に、その粒の分子の回転の角速度を入れる**:
//       s̄ = (abs(ω_A) + abs(ω_B)) ÷ 2・g = abs(u_b − u_a)(2 つの端の粒の相対の速さ —— 回転の分を含む)。ρ は粒(端の粒)の数密度 ρ_a = 2 n(n = 分子の数密度)・B = B(ρ_a)・D₀ = ρ_a^(−1/3)。
//       回転が 0 の分子どうしは σ = 0(返らない —— 宣言どおりの帰結)。
//   温度: T ≡ (2/3) × 分子 1 つの重心の運動エネルギー = M ⟨abs(V)²⟩ ÷ 3。回転 ÷ 並進 = E_rot ÷ (3T/2)。
//   押し(周期の箱): P = n T + (1 ÷ (3 V t)) Σ_返し (R_B − R_A)·J ê(分子の重心のビリアル —— 剛体の対の中の力は和に入らない)。Z = P ÷ (n T)。
//   見込み(二原子の理想気体 —— 自由度の数え上げ): 釣り合いで E_rot = T(回転 ÷ 並進 = 2/3)・P V = N T・断熱で T V^(2/5) = 一定(c_v = 5/2・γ = 7/5)。単原子は T V^(2/3)。
//   零試験の注(式から): d → 0 の極みは、質量 2 の 1 粒には**ならない** —— abs(ρ × ê)² ÷ I = (d²/4) sin²θ ÷ (d²/2) = ½ sin²θ が d に依らない(θ = 結ぶ線と ê の角)。
//     質量 2 の 1 粒と同じになるのは「d = 0 かつ回転を止めた(I → ∞)」形だけ。零試験 i1・i2 はその形で、第 4 ラウンドの coreStep(質量 1 の粒)と速さの列が同じになることを見る
//     (等しい質量の弾性の返しは、質量に依らず線の向きの成分を入れ替えるので)。
export const LIB_VERSION = 'w358i-diatom-lib-2';   // lib-2: 面で仕切った箱 simSlab(体積の変わる箱・ゆっくり押し縮める箱)と零試験 i6 を足した —— Z・S・S3・SH・SD・W・WP の正本は lib-1 で作った(その口は変えていない)
import * as Q from './lib-w358q-vbox4.mjs';
import * as U from './lib-w358u-vbox3.mjs';
import * as W2 from './lib-w358v-vbox2.mjs';
import * as V from './lib-w358w-vbox.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

export const DECL = Object.freeze({ h: 0.01, m: 1, d: 0.6, sig0: 1.0, kappa: 0.75, wallA: 1.0 });
export const spread = V.spread, logSlope = W2.logSlope, fit2 = V.fit2;

const mkRnd = (seed) => { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd()); return { rnd, gauss }; };

/** 状態: { N, d, I, M, R, V, n, w }(Float64Array 3N) */
export function makeState(N, L, o = {}) {
  const c = Object.assign({ d: DECL.d, T: 1, Tr: 1, k: 0, Lx: null, margin: 0, frozen: false }, o);
  const Lx = c.Lx || L, M = 2 * DECL.m, I = 0.5 * DECL.m * c.d * c.d, { rnd, gauss } = mkRnd(358810 + 7919 * c.k + N);
  const R = new Float64Array(3 * N), Vv = new Float64Array(3 * N), n = new Float64Array(3 * N), w = new Float64Array(3 * N);
  const ny = Math.max(1, Math.round(Math.cbrt(N * L * L / (Lx * Lx)))), nx = Math.ceil(N / (ny * ny)), hx = (Lx - 2 * c.margin) / nx, hy = L / ny;
  for (let q = 0; q < N; q++) { const ix = q % nx, iy = Math.floor(q / nx) % ny, iz = Math.floor(q / (nx * ny));
    R[3 * q] = c.margin + (ix + 0.5) * hx + (rnd() - 0.5) * 0.1 * hx; R[3 * q + 1] = (iy + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; R[3 * q + 2] = (iz + 0.5) * hy + (rnd() - 0.5) * 0.1 * hy; }
  for (let i = 0; i < N; i++) {
    for (let a = 0; a < 3; a++) Vv[3 * i + a] = Math.sqrt(c.T / M) * gauss();
    let ax = gauss(), ay = gauss(), az = gauss(), nn = Math.hypot(ax, ay, az); ax /= nn; ay /= nn; az /= nn; n[3 * i] = ax; n[3 * i + 1] = ay; n[3 * i + 2] = az;
    if (!c.frozen && I > 0) { let bx = gauss(), by = gauss(), bz = gauss(); const p = bx * ax + by * ay + bz * az; bx -= p * ax; by -= p * ay; bz -= p * az; const sc = Math.sqrt(c.Tr / I); w[3 * i] = sc * bx; w[3 * i + 1] = sc * by; w[3 * i + 2] = sc * bz; }
  }
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += Vv[3 * i]; py += Vv[3 * i + 1]; pz += Vv[3 * i + 2]; } for (let i = 0; i < N; i++) { Vv[3 * i] -= px / N; Vv[3 * i + 1] -= py / N; Vv[3 * i + 2] -= pz / N; }
  return { N, d: c.d, I, M, R, V: Vv, n, w, frozen: !!c.frozen };
}

export function energies(S) { let et = 0, er = 0; for (let i = 0; i < 3 * S.N; i++) { et += 0.5 * S.M * S.V[i] * S.V[i]; er += 0.5 * S.I * S.w[i] * S.w[i]; } return { et, er, T: 2 * et / (3 * S.N), Er: er / S.N }; }
export function freeMove(S, h) {
  const { N, R, V: Vv, n, w } = S;
  for (let i = 0; i < 3 * N; i++) R[i] += h * Vv[i];
  for (let i = 0; i < N; i++) { const wx = w[3 * i], wy = w[3 * i + 1], wz = w[3 * i + 2], W = Math.hypot(wx, wy, wz); if (!(W > 0)) continue;
    const ex = wx / W, ey = wy / W, ez = wz / W, nx = n[3 * i], ny = n[3 * i + 1], nz = n[3 * i + 2], c = Math.cos(W * h), s = Math.sin(W * h);
    const cx = ey * nz - ez * ny, cy = ez * nx - ex * nz, cz = ex * ny - ey * nx, par = ex * nx + ey * ny + ez * nz;   // par は 0(ω ⊥ n̂)—— 丸めの分も入れて回す
    n[3 * i] = nx * c + cx * s + ex * par * (1 - c); n[3 * i + 1] = ny * c + cy * s + ey * par * (1 - c); n[3 * i + 2] = nz * c + cz * s + ez * par * (1 - c); }
}
/** 剛体の対の、点での力積 J ê(B に +・A に −)。ρa, ρb は重心から粒への腕。返り: なし(S を書き換え)。acc の帳簿を更新 */
function applyImpulse(S, A, B, ra, rb, ex, ey, ez, J, acc) {
  const { V: Vv, w, M, I } = S, frz = S.frozen || !(I > 0);
  Vv[3 * A] -= J * ex / M; Vv[3 * A + 1] -= J * ey / M; Vv[3 * A + 2] -= J * ez / M;
  Vv[3 * B] += J * ex / M; Vv[3 * B + 1] += J * ey / M; Vv[3 * B + 2] += J * ez / M;
  if (!frz) {
    // Δω_A = ρ_a × (−J ê) ÷ I・Δω_B = ρ_b × (J ê) ÷ I
    w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I;
    w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / I; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / I; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / I;
  }
}
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/**
 * 端の粒どうしの返し(全部の分子の対 A < B・端の粒の対 (−,−)(−,+)(+,−)(+,+) の順)。
 * o: { sigma(sb, g) —— σ の規則, per: [Lx|∞, L, L], qa, sOver(分子ごとの s̄ の上書き —— 零試験), Dmax, accL(角運動量の帳簿を取る) }
 * acc: { nColl, vir(Σ (R_B − R_A)·J ê), qaE, dLmax, dEmax }
 */
export function collide(S, o, acc) {
  const { N, R, V: Vv, n, w, d } = S, h2 = 0.5 * d, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const frz = S.frozen || !(S.I > 0), Dmax = o.Dmax, cut2 = (Dmax + d) * (Dmax + d), qa = o.qa || 0, M = S.M, I = S.I;
  const wm = new Float64Array(N); for (let i = 0; i < N; i++) wm[i] = o.sOver ? o.sOver[i] : Math.hypot(w[3 * i], w[3 * i + 1], w[3 * i + 2]);
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cut2) continue;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const ra = [sa * h2 * n[3 * A], sa * h2 * n[3 * A + 1], sa * h2 * n[3 * A + 2]], rb = [sb * h2 * n[3 * B], sb * h2 * n[3 * B + 1], sb * h2 * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = frz ? [0, 0, 0] : cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = frz ? [0, 0, 0] : cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2), g = Math.sqrt(gx * gx + gy * gy + gz * gz), sg = o.sigma(0.5 * (wm[A] + wm[B]), g);
      if (!(r < sg)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / M, kB = 1 / M; if (!frz) { const ca = cr(ra, [ex, ey, ez]), cb = cr(rb, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I; kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
      const k = kA + kB;
      let gn = gr / r, J;
      const E0 = o.accE ? energyPair(S, A, B) : 0, L0 = o.accL ? angPair(S, A, B, Dx, Dy, Dz) : null;
      if (qa > 0 && !frz) {
        const dE = qa * 0.5 * I * (wm[A] * wm[A] + wm[B] * wm[B]), f = Math.sqrt(1 - qa);
        for (let a = 0; a < 3; a++) { w[3 * A + a] *= f; w[3 * B + a] *= f; }
        const wa2 = cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb2 = cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
        gn = ((Vv[3 * B] + wb2[0] - Vv[3 * A] - wa2[0]) * ex + (Vv[3 * B + 1] + wb2[1] - Vv[3 * A + 1] - wa2[1]) * ey + (Vv[3 * B + 2] + wb2[2] - Vv[3 * A + 2] - wa2[2]) * ez);
        J = (-gn + Math.sqrt(gn * gn + 2 * k * dE)) / k; acc.qaE += dE;
      } else J = -2 * gn / k;
      applyImpulse(S, A, B, ra, rb, ex, ey, ez, J, acc);
      if (!frz) { wm[A] = Math.hypot(w[3 * A], w[3 * A + 1], w[3 * A + 2]); wm[B] = Math.hypot(w[3 * B], w[3 * B + 1], w[3 * B + 2]); }
      if (o.accE) { const e1 = energyPair(S, A, B); acc.dEmax = Math.max(acc.dEmax, Math.abs(e1 - E0) / Math.max(1e-300, E0)); }
      if (o.accL) { const L1 = angPair(S, A, B, Dx, Dy, Dz); acc.dLmax = Math.max(acc.dLmax, Math.hypot(L1[0] - L0[0], L1[1] - L0[1], L1[2] - L0[2]) / Math.max(1e-300, Math.hypot(...L0) + 1e-12)); }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
    }
  }
}
function energyPair(S, A, B) { let e = 0; for (const X of [A, B]) for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * X + a] ** 2 + 0.5 * S.I * S.w[3 * X + a] ** 2; return e; }
function angPair(S, A, B, Dx, Dy, Dz) {   // A を原点の近くに置いた像で(B は A + D)。L = Σ R × M V + I ω
  const RA = [S.R[3 * A], S.R[3 * A + 1], S.R[3 * A + 2]], RB = [RA[0] + Dx, RA[1] + Dy, RA[2] + Dz], out = [0, 0, 0];
  for (const [X, Rp] of [[A, RA], [B, RB]]) { const p = [S.M * S.V[3 * X], S.M * S.V[3 * X + 1], S.M * S.V[3 * X + 2]], l = cr(Rp, p); for (let a = 0; a < 3; a++) out[a] += l[a] + S.I * S.w[3 * X + a]; }
  return out;
}
export function wrap(S, per) { for (let i = 0; i < S.N; i++) for (let a = 0; a < 3; a++) if (Number.isFinite(per[a])) S.R[3 * i + a] -= per[a] * Math.floor(S.R[3 * i + a] / per[a]); }

/** σ の規則: kind 'fixed'(σ₀)| 'main'(第 4 ラウンドの芯の規則 —— ρ は端の粒の数密度) */
export function makeSigma(kind, rhoA, sig0 = DECL.sig0, kappa = DECL.kappa) {
  const B = selfWeightB(1, rhoA, 0, 2), D0 = Math.cbrt(1 / rhoA);
  if (kind === 'fixed') return { sigma: () => sig0, Dmax: sig0 * 1.0000001, B, D0 };
  const f = Q.sigmaRule({ kind: 'main', B, D0, kappa, b0: 0 });
  return { sigma: f, Dmax: D0 * 1.0000001, B, D0 };
}

import * as NN from './lib-w358n-vbox6.mjs';

/**
 * 周期の箱。cfg: { N(分子), n(分子の数密度), d, sigKind('fixed'|'main'), sig0, T, Tr(初めの回転の温度の物差し —— 回転の各成分の分散 Tr/I), k(種), steps, warm, dt, every, qa, kf(D-3 の摩擦), frozen }
 * 戻り: 時間の列 [時刻, T, E_rot] と、窓(warm 以後)の平均の T・E_rot・回転 ÷ 並進・Z(ビリアル)・帳簿
 */
export function simBox(cfg) {
  const c = Object.assign({ N: 64, n: 0.04, d: DECL.d, sigKind: 'fixed', sig0: DECL.sig0, T: 1, Tr: 1, k: 0, steps: 20000, warm: 10000, dt: DECL.h, every: 200, qa: 0, kf: 0, frozen: false, accL: false }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), rhoA = 2 * c.n, sg = makeSigma(c.sigKind, rhoA, c.sig0), per = [L, L, L];
  const S = makeState(N, L, { d: c.d, T: c.T, Tr: c.Tr, k: c.k, frozen: c.frozen });
  const acc = { nColl: 0, vir: 0, qaE: 0, dLmax: 0, dEmax: 0 }, facc = { fric: 0 };
  const prm = { cD: 0, cS1: 0, nW: 2, eps: 0, selfW: sg.B, m: 1, L, perX: true }, rc = 1.25 * sg.D0;
  const e0 = energies(S), E0 = e0.et + e0.er, tr = [];
  let sT = 0, sE = 0, nw = 0, vir0 = 0, t0 = 0, nC0 = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) { const e = energies(S); tr.push([+(st * c.dt).toFixed(4), e.T, e.Er]); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * c.dt; nC0 = acc.nColl; }
    if (st >= c.warm && st % 10 === 0) { const e = energies(S); sT += e.T; sE += e.Er; nw++; }
    if (st === c.steps) break;
    if (c.kf > 0) frictionMolSync(S, prm, c.kf, c.dt, 0.5, facc, rc);
    freeMove(S, c.dt); wrap(S, per);
    collide(S, { sigma: sg.sigma, Dmax: sg.Dmax, per, qa: c.qa, accL: c.accL, accE: c.accL }, acc);
  }
  const e1 = energies(S), Tm = sT / nw, Erm = sE / nw, V = L * L * L, tw = c.steps * c.dt - t0;
  const Pkin = N * Tm / V, Pvir = (acc.vir - vir0) / (3 * V * tw), P = Pkin + Pvir;
  let px = 0, py = 0, pz = 0, dmax = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; dmax = Math.max(dmax, Math.abs(Math.hypot(S.n[3 * i], S.n[3 * i + 1], S.n[3 * i + 2]) - 1)); }
  return { N, n: c.n, rhoA, L, d: c.d, sigKind: c.sigKind, D0: sg.D0, B: sg.B, T: Tm, Er: Erm, ratio: Erm / (1.5 * Tm), ErT: Erm / Tm, P, Z: P / (c.n * Tm), Zrot: P / (c.n * Erm), nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw), qaE: acc.qaE, fric: facc.fric,
    eRel: (e1.et + e1.er - E0) / E0, mom: S.M * Math.hypot(px, py, pz), bondRel: dmax, dLmax: acc.dLmax, dEmax: acc.dEmax, track: tr };
}
/** 摩擦の口(D-3 —— 候補): 第 6 ラウンドの frictionStepN を、分子の重心(位置 R・速さ √2 V —— 質量 1 の粒の口に、運動エネルギーが同じになる速さで通す)と分子の回転 ω(慣性モーメント I)に通す。
 *  仕事率は I を外す形 (ii)・分母の重みの和は 1.25 D₀ で打ち切り。スピンの向きは結ぶ線に直交するように射影し(大きさは保つ)、受け渡しの後に √2 で戻す。 */
function frictionMolSync(S, prm, kf, dt, Rr, acc, rc) {
  const N = S.N, g = { N, x: S.R, v: new Float64Array(3 * N), s: S.w, C: new Float64Array(3 * N) }, sq = Math.SQRT2;
  for (let i = 0; i < 3 * N; i++) g.v[i] = S.V[i] * sq;
  NN.frictionStepN(g, prm, kf, dt, Rr, acc, { Ii: new Float64Array(N).fill(S.I), law: 'ii', wRc: rc });
  for (let i = 0; i < 3 * N; i++) S.V[i] = g.v[i] / sq;
  for (let i = 0; i < N; i++) { const nx = S.n[3 * i], ny = S.n[3 * i + 1], nz = S.n[3 * i + 2], wx = S.w[3 * i], wy = S.w[3 * i + 1], wz = S.w[3 * i + 2], W = Math.hypot(wx, wy, wz), p = wx * nx + wy * ny + wz * nz;
    const qx = wx - p * nx, qy = wy - p * ny, qz = wz - p * nz, Qm = Math.hypot(qx, qy, qz);
    if (Qm > 0) { S.w[3 * i] = qx * W / Qm; S.w[3 * i + 1] = qy * W / Qm; S.w[3 * i + 2] = qz * W / Qm; } }
}

/**
 * 粒の壁の箱(接触しない粒の面 —— 第 6 ラウンドの粒の壁の作り): x = 0 と x = Lx に止めた点を a × a で並べる・y・z は周期。
 * 端の粒 a と壁の点 k が近づく向きで、距離が σ(s̄ = abs(ω_A) ÷ 2〔壁の回転 0〕, g = abs(u_a))より近いと、壁を重さ無限として剛体の対に力積(k = k_A)。
 * 面の外に出た端の粒は、平らな面(ê = x̂)で同じ力積で返し、別の帳簿(漏れ)に入れる。押し = 壁に渡る力積の x の成分 ÷ (2 面 × 時間)。
 * 可動の仕切り(piston)を置く形は simPiston で。
 */
export function simWall(cfg) {
  const c = Object.assign({ N: 64, n: 0.04, L: null, d: DECL.d, sigKind: 'fixed', sig0: DECL.sig0, T: 1, Tr: 1, k: 0, steps: 20000, warm: 8000, dt: DECL.h, every: 500, a: DECL.wallA, qa: 0 }, cfg);
  const N = c.N, L = c.L || Math.cbrt(N / c.n), Lx = N / (c.n * L * L), rhoA = 2 * c.n, sg = makeSigma(c.sigKind, rhoA, c.sig0), per = [Infinity, L, L];
  const S = makeState(N, L, { d: c.d, T: c.T, Tr: c.Tr, k: c.k, Lx, margin: 0.5 + 0.5 * c.d });
  const nG = Math.max(1, Math.round(L / c.a)), K = 2 * nG * nG, wp = new Float64Array(3 * K);
  for (let w = 0; w < 2; w++) for (let p = 0; p < nG * nG; p++) { const kk = w * nG * nG + p; wp[3 * kk] = w ? Lx : 0; wp[3 * kk + 1] = ((p % nG) + 0.5) * L / nG; wp[3 * kk + 2] = (Math.floor(p / nG) + 0.5) * L / nG; }
  const acc = { nColl: 0, vir: 0, qaE: 0, dLmax: 0, dEmax: 0 }, e0 = energies(S), E0 = e0.et + e0.er, tr = [];
  let impW = 0, impL = 0, nWall = 0, nLeak = 0, impW0 = 0, impL0 = 0, t0 = 0, sT = 0, sE = 0, nw = 0;
  const h2 = 0.5 * c.d, iL = 1 / L, M = S.M, I = S.I;
  const hitWall = (A, ra, ex, ey, ez, leak) => {   // 壁(重さ無限)からの力積 −J ê を A の粒 ra に(ê は粒 → 壁)
    const wv = cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra), ux = S.V[3 * A] + wv[0], uy = S.V[3 * A + 1] + wv[1], uz = S.V[3 * A + 2] + wv[2], un = ux * ex + uy * ey + uz * ez;
    if (!(un > 0)) return false;
    const ca = cr(ra, [ex, ey, ez]), kA = 1 / M + (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I, J = 2 * un / kA;
    S.V[3 * A] -= J * ex / M; S.V[3 * A + 1] -= J * ey / M; S.V[3 * A + 2] -= J * ez / M;
    S.w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; S.w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; S.w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I;
    if (leak) { impL += Math.abs(J * ex); nLeak++; } else { impW += Math.abs(J * ex); nWall++; } return true; };
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) { const e = energies(S); tr.push([+(st * c.dt).toFixed(4), e.T, e.Er]); }
    if (st === c.warm) { impW0 = impW; impL0 = impL; t0 = st * c.dt; }
    if (st >= c.warm && st % 10 === 0) { const e = energies(S); sT += e.T; sE += e.Er; nw++; }
    if (st === c.steps) break;
    freeMove(S, c.dt); wrap(S, per);
    collide(S, { sigma: sg.sigma, Dmax: sg.Dmax, per, qa: c.qa }, acc);
    for (let A = 0; A < N; A++) { const XA = S.R[3 * A]; if (XA > sg.Dmax + h2 && XA < Lx - sg.Dmax - h2) continue;
      const wA = Math.hypot(S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]);
      for (let sa = -1; sa <= 1; sa += 2) { const ra = [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]], pa = [S.R[3 * A] + ra[0], S.R[3 * A + 1] + ra[1], S.R[3 * A + 2] + ra[2]];
        for (let kk = 0; kk < K; kk++) { const dx = wp[3 * kk] - pa[0]; if (Math.abs(dx) >= sg.Dmax) continue; let dy = wp[3 * kk + 1] - pa[1], dz = wp[3 * kk + 2] - pa[2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
          const r2 = dx * dx + dy * dy + dz * dz; if (!(r2 > 0) || r2 >= sg.Dmax * sg.Dmax) continue; const r = Math.sqrt(r2);
          const wv = cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra), ux = S.V[3 * A] + wv[0], uy = S.V[3 * A + 1] + wv[1], uz = S.V[3 * A + 2] + wv[2];
          if (!(ux * dx + uy * dy + uz * dz > 0)) continue;
          if (!(r < sg.sigma(0.5 * wA, Math.hypot(ux, uy, uz)))) continue;
          hitWall(A, ra, dx / r, dy / r, dz / r, false); }
        const xa = S.R[3 * A] + ra[0];
        if (xa < 0) hitWall(A, ra, -1, 0, 0, true); else if (xa > Lx) hitWall(A, ra, 1, 0, 0, true); }
    }
  }
  const e1 = energies(S), Tm = sT / nw, Erm = sE / nw, A2 = 2 * L * L, tw = c.steps * c.dt - t0;
  const Pw = (impW - impW0) / (A2 * tw), Pl = (impL - impL0) / (A2 * tw), P = Pw + Pl;
  return { N, n: c.n, L, Lx, d: c.d, sigKind: c.sigKind, T: Tm, Er: Erm, ratio: Erm / (1.5 * Tm), P, Pwall: Pw, Pleak: Pl, leakFrac: Pl / Math.max(1e-300, P), Z: P / (c.n * Tm), Zrot: P / (c.n * Erm), nWall, nLeak, nColl: acc.nColl, eRel: (e1.et + e1.er - E0) / E0, track: tr };
}

/**
 * 面で仕切った箱(lib-2 で足した —— S・W・WP の正本は lib-1 で作った。lib-1 の口は変えていない)。x の向きに面を並べ、y・z は周期(一辺 L)。
 *   面 = 止めた点を a × a で並べた粒の面(壁と同じ —— 接触しない)。面は x にだけ動く(質量 Mw —— 無限なら決めた速さ vw で動く)。
 *   左の壁 x = 0(止め)・右の壁 x = X_R(止め、または t ≥ tMove で速さ vR で動く —— ゆっくり押し縮める箱)・仕切り(piston: 質量 Mp・初めの位置 X0frac × Lx —— 体積の変わる箱)。
 *   分子は側(仕切りの左 0・右 1)の内でだけ返る。面の点との返し: ê = 粒 → 点・相対の速さ un = (u − v_面)·ê > 0・k = k_A + ê_x² / M_面・J = 2 un / k(粒に −J ê・面に +J ê_x)。
 *   面の点との σ は (D-1) σ₀/(D-2) 芯の規則(s̄ = abs(ω_A)/2・g = abs(u − v_面))。芯の規則の B と D₀ は**側ごとのいまの密度**で 50 步ごとに置き直す(宣言)。
 *   面を越えた端の粒は平らな面(ê = ±x̂)で同じ力積で返し、漏れの帳簿へ。掛け直しなし・減衰なし(仕切りの運動エネルギーも帳簿に入れる)。
 * 戻り: 時間の列 [時刻, X_p(or X_R), T_0, E_rot0, T_1, E_rot1]・窓の平均(側ごとの T・E_rot・V)・帳簿。
 */
export function simSlab(cfg) {
  const c = Object.assign({ N1: 32, N2: 32, L: 8, n: 0.04, d: DECL.d, sigKind: 'fixed', sig0: DECL.sig0, piston: true, Mp: 10, X0frac: 0.5, T1: 1, T2: 1, Tr1: null, Tr2: null, k: 0, steps: 30000, warm: 15000, dt: DECL.h, every: 100, a: DECL.wallA, vR: 0, tMove: Infinity, tStop: Infinity, frozen: false }, cfg);
  const N = c.N1 + (c.piston ? c.N2 : 0), L = c.L, Lx = N / (c.n * L * L), h2 = 0.5 * c.d, dt = c.dt;
  const X0 = c.piston ? c.X0frac * Lx : Lx;
  const S1 = makeState(c.N1, L, { d: c.d, T: c.T1, Tr: c.Tr1 == null ? c.T1 : c.Tr1, k: c.k, Lx: X0, margin: 0.5 + h2, frozen: c.frozen });
  const S2 = c.piston ? makeState(c.N2, L, { d: c.d, T: c.T2, Tr: c.Tr2 == null ? c.T2 : c.Tr2, k: c.k + 101, Lx: Lx - X0, margin: 0.5 + h2, frozen: c.frozen }) : null;
  if (S2) for (let i = 0; i < c.N2; i++) S2.R[3 * i] += X0;
  const parts = S2 ? [S1, S2] : [S1];
  const nG = Math.max(1, Math.round(L / c.a)), grid = []; for (let p = 0; p < nG * nG; p++) grid.push([((p % nG) + 0.5) * L / nG, (Math.floor(p / nG) + 0.5) * L / nG]);
  // 面: { X, v, M(Infinity で決めた速さ), imp(受けた力積の x —— 側ごと) }
  const wl = { X: 0, v: 0, M: Infinity, imp: 0 }, wr = { X: Lx, v: 0, M: Infinity, imp: 0 }, pp = c.piston ? { X: X0, v: 0, M: c.Mp, imp: 0, imp0: 0, imp1: 0 } : null;
  const per = [Infinity, L, L], iL = 1 / L;
  let rules = [null, null];
  const setRules = () => { const XR = wr.X, V0 = (pp ? pp.X : XR) * L * L, V1 = pp ? (XR - pp.X) * L * L : 1; rules = parts.map((S, q) => makeSigma(c.sigKind, 2 * S.N / (q === 0 ? V0 : V1), c.sig0)); };
  const acc = { nColl: 0, vir: 0, qaE: 0, dLmax: 0, dEmax: 0 };
  let nWall = 0, nLeak = 0, leakImp = 0;
  const hitPlane = (S, A, ra, ex, ey, ez, P, leak) => {
    const I = S.I, M = S.M, frz = S.frozen || !(I > 0), wv = frz ? [0, 0, 0] : cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra);
    const un = (S.V[3 * A] + wv[0] - P.v) * ex + (S.V[3 * A + 1] + wv[1]) * ey + (S.V[3 * A + 2] + wv[2]) * ez; if (!(un > 0)) return;
    let kA = 1 / M; if (!frz) { const ca = cr(ra, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I; }
    const k = kA + (Number.isFinite(P.M) ? ex * ex / P.M : 0), J = 2 * un / k;
    S.V[3 * A] -= J * ex / M; S.V[3 * A + 1] -= J * ey / M; S.V[3 * A + 2] -= J * ez / M;
    if (!frz) { S.w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; S.w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; S.w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I; }
    if (Number.isFinite(P.M)) P.v += J * ex / P.M;
    P.imp += Math.abs(J * ex); if (P === pp) { if (S === S1) pp.imp0 += Math.abs(J * ex); else pp.imp1 += Math.abs(J * ex); }
    if (leak) { nLeak++; leakImp += Math.abs(J * ex); } else nWall++; };
  const planesOf = (q) => (q === 0 ? [[wl, +1], [pp || wr, -1]] : [[pp, +1], [wr, -1]]);   // [面, 粒が居る向き(+1: 面の右)]
  const E = () => { let e = 0; for (const S of parts) { const q = energies(S); e += q.et + q.er; } if (pp) e += 0.5 * pp.M * pp.v * pp.v; return e; };
  const e0 = E(); let workW = 0;
  const tr = [], sum = { T: [0, 0], Er: [0, 0], X: 0, n: 0, imp0: 0, imp1: 0 }; let t0 = 0, impR0 = 0, impL0 = 0, pi00 = 0, pi10 = 0;
  setRules();
  for (let st = 0; st <= c.steps; st++) {
    const t = st * dt;
    if (st % c.every === 0) { const q = parts.map(energies); tr.push([+t.toFixed(4), +(pp ? pp.X : wr.X).toFixed(5), q[0].T, q[0].Er, q[1] ? q[1].T : null, q[1] ? q[1].Er : null]); }
    if (st === c.warm) { t0 = t; impR0 = wr.imp; impL0 = wl.imp; if (pp) { pi00 = pp.imp0; pi10 = pp.imp1; } }
    if (st >= c.warm && st % 10 === 0) { parts.forEach((S, q) => { const e = energies(S); sum.T[q] += e.T; sum.Er[q] += e.Er; }); sum.X += pp ? pp.X : wr.X; sum.n++; }
    if (st === c.steps) break;
    if (st % 50 === 0) setRules();
    wr.v = t >= c.tMove && t < c.tStop ? c.vR : 0;
    for (const S of parts) { freeMove(S, dt); wrap(S, per); }
    if (pp) pp.X += dt * pp.v; { const dX = dt * wr.v; wr.X += dX; }
    parts.forEach((S, q) => collide(S, { sigma: rules[q].sigma, Dmax: rules[q].Dmax, per, qa: 0 }, acc));
    parts.forEach((S, q) => { const sg = rules[q];
      for (let A = 0; A < S.N; A++) { const XA = S.R[3 * A], wA = Math.hypot(S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]);
        for (const [P, side] of planesOf(q)) { if (Math.abs(XA - P.X) > sg.Dmax + h2) continue;
          for (let sa = -1; sa <= 1; sa += 2) { const ra = [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]], pa = [XA + ra[0], S.R[3 * A + 1] + ra[1], S.R[3 * A + 2] + ra[2]];
            const dx = P.X - pa[0];
            if (Math.abs(dx) < sg.Dmax) for (const [gy, gz] of grid) { let dy = gy - pa[1], dz = gz - pa[2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
              const r2 = dx * dx + dy * dy + dz * dz; if (!(r2 > 0) || r2 >= sg.Dmax * sg.Dmax) continue; const r = Math.sqrt(r2), ex = dx / r, ey = dy / r, ez = dz / r;
              const wv = S.frozen ? [0, 0, 0] : cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra), ux = S.V[3 * A] + wv[0] - P.v, uy = S.V[3 * A + 1] + wv[1], uz = S.V[3 * A + 2] + wv[2];
              if (!(ux * ex + uy * ey + uz * ez > 0)) continue; if (!(r < sg.sigma(0.5 * wA, Math.hypot(ux, uy, uz)))) continue;
              hitPlane(S, A, ra, ex, ey, ez, P, false); }
            const xa = XA + ra[0]; if (side > 0 && xa < P.X) hitPlane(S, A, ra, -1, 0, 0, P, true); else if (side < 0 && xa > P.X) hitPlane(S, A, ra, 1, 0, 0, P, true); } } } });
  }
  const q1 = parts.map(energies), tw = c.steps * dt - t0, A2 = L * L, nw = sum.n;
  const Xm = sum.X / nw, V0 = (pp ? Xm : Xm) * A2, V1 = pp ? (Lx - Xm) * A2 : null;
  const side = parts.map((S, q) => ({ N: S.N, T: sum.T[q] / nw, Er: sum.Er[q] / nw, ratio: sum.Er[q] / (1.5 * sum.T[q]) }));
  const out = { N1: c.N1, N2: pp ? c.N2 : 0, L, Lx, n: c.n, d: c.d, sigKind: c.sigKind, X0frac: c.X0frac, Xmean: Xm, V1: V0, V2: V1, side, nWall, nLeak, leakImp, nColl: acc.nColl, track: tr };
  if (pp) { out.P1 = (pp.imp0 - pi00) / (A2 * tw); out.P2 = (pp.imp1 - pi10) / (A2 * tw); out.PL = (wl.imp - impL0) / (A2 * tw); out.PR = (wr.imp - impR0) / (A2 * tw); out.eRel = (E() - e0) / e0; }
  else { out.E1 = E(); out.e0 = e0; out.XR = wr.X; }
  return out;
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // i1: d = 0・回転を止めた分子(質量 2)・σ 一定 —— 第 4 ラウンドの coreStep(質量 1 の粒・同じ位置と速さ)と、速さの列が同じ
  { const N = 27, n = 0.04, L = Math.cbrt(N / n), S = makeState(N, L, { d: 0, T: 1, Tr: 0, k: 3, frozen: true }), per = [L, L, L];
    const x = Float64Array.from(S.R), v = Float64Array.from(S.V), s = new Float64Array(3 * N), sg = makeSigma('fixed', 2 * n, 1.6), a1 = { nColl: 0, vir: 0, qaE: 0 }, a2 = { nColl: 0, vir: 0, qaE: 0, dLmax: 0, dEmax: 0 };
    let dv = 0;
    for (let st = 0; st < 3000; st++) { freeMove(S, DECL.h); wrap(S, per); collide(S, { sigma: sg.sigma, Dmax: sg.Dmax, per }, a2);
      for (let i = 0; i < 3 * N; i++) x[i] += DECL.h * v[i]; for (let i = 0; i < 3 * N; i++) x[i] -= L * Math.floor(x[i] / L); Q.coreStep(x, v, s, N, () => 1.6, L, 0, Object.assign(a1, { Dmax: sg.Dmax })); }
    for (let i = 0; i < 3 * N; i++) dv = Math.max(dv, Math.abs(v[i] - S.V[i]));
    z.i1 = { what: 'd 0・回転止め・σ 1.6 一定 —— coreStep(質量 1)と速さの列', dvMax: dv, nColl: [a2.nColl, a1.nColl], ok: dv < 1e-12 && a1.nColl === a2.nColl && a1.nColl > 20 }; }
  // i2: 同じ —— 芯の規則(主)で、s̄ を第 4 ラウンドの粒のスピンの大きさで上書き
  { const N = 27, n = 0.04, L = Math.cbrt(N / n), S = makeState(N, L, { d: 0, T: 1, Tr: 0, k: 5, frozen: true }), per = [L, L, L];
    const x = Float64Array.from(S.R), v = Float64Array.from(S.V), s = new Float64Array(3 * N), { gauss } = mkRnd(77); for (let i = 0; i < 3 * N; i++) s[i] = 3 * gauss();
    const sOver = new Float64Array(N); for (let i = 0; i < N; i++) sOver[i] = Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]);
    const sg = makeSigma('main', 2 * n), a1 = { nColl: 0, vir: 0, qaE: 0, Dmax: sg.Dmax }, a2 = { nColl: 0, vir: 0, qaE: 0, dLmax: 0, dEmax: 0 };
    for (let st = 0; st < 3000; st++) { freeMove(S, DECL.h); wrap(S, per); collide(S, { sigma: sg.sigma, Dmax: sg.Dmax, per, sOver }, a2);
      for (let i = 0; i < 3 * N; i++) x[i] += DECL.h * v[i]; for (let i = 0; i < 3 * N; i++) x[i] -= L * Math.floor(x[i] / L); Q.coreStep(x, v, s, N, sg.sigma, L, 0, a1); }
    let dv = 0; for (let i = 0; i < 3 * N; i++) dv = Math.max(dv, Math.abs(v[i] - S.V[i]));
    z.i2 = { what: 'd 0・回転止め・芯の規則(主・s̄ 上書き)—— coreStep と速さの列', dvMax: dv, nColl: [a2.nColl, a1.nColl], ok: dv < 1e-12 && a1.nColl === a2.nColl && a1.nColl > 20 }; }
  // i3: 回る対・σ 一定 —— 返しごとのエネルギーと角運動量の帳簿・対の長さ・運動量
  { const r = simBox({ N: 27, n: 0.04, d: 0.6, sigKind: 'fixed', T: 1, Tr: 1, steps: 3000, warm: 1500, accL: true, k: 1 });
    z.i3 = { what: '回る対・σ 一定 —— 帳簿', eRel: r.eRel, dEmax: r.dEmax, dLmax: r.dLmax, mom: r.mom, bondRel: r.bondRel, nColl: r.nColl, ok: Math.abs(r.eRel) < 1e-12 && r.dEmax < 1e-12 && r.dLmax < 1e-12 && r.mom < 1e-12 && r.bondRel < 1e-12 && r.nColl > 50 }; }
  // i4: (Q-a)・芯の規則 —— エネルギー(qaE を運動へ渡しても和は保つ)
  { const r = simBox({ N: 27, n: 0.04, d: 0.6, sigKind: 'main', T: 1, Tr: 1, steps: 2000, warm: 1000, qa: 0.05, accL: true, k: 2 });
    z.i4 = { what: '(Q-a)・芯の規則(主)—— 帳簿', eRel: r.eRel, dEmax: r.dEmax, dLmax: r.dLmax, mom: r.mom, qaE: r.qaE, nColl: r.nColl, note: '(Q-a) は回転を √(1 − q) 倍に縮めるので、返しの対の角運動量を保たない(dLmax は口の性質として記録 —— 門に入れない)', ok: Math.abs(r.eRel) < 1e-12 && r.dEmax < 1e-12 && r.mom < 1e-12 && r.qaE > 0 && r.nColl > 50 }; }
  // i5: 粒の壁の箱(σ 一定)—— エネルギー(壁は重さ無限・弾性)
  { const r = simWall({ N: 27, n: 0.04, d: 0.6, sigKind: 'fixed', T: 1, Tr: 1, steps: 3000, warm: 1000, k: 1 });
    z.i5 = { what: '粒の壁の箱・σ 一定 —— エネルギーの帳簿', eRel: r.eRel, nWall: r.nWall, nLeak: r.nLeak, ok: Math.abs(r.eRel) < 1e-12 && r.nWall > 20 }; }
  // i6: 面で仕切った箱(仕切り 質量 10・σ 一定・掛け直しなし)—— エネルギー(粒 + 仕切り)
  { const r = simSlab({ N1: 16, N2: 16, n: 0.04, sigKind: 'fixed', steps: 3000, warm: 1000, k: 1 });
    z.i6 = { what: '面で仕切った箱・σ 一定 —— エネルギーの帳簿(粒 + 仕切り)', eRel: r.eRel, nWall: r.nWall, nLeak: r.nLeak, ok: Math.abs(r.eRel) < 1e-12 && r.nWall > 20 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
