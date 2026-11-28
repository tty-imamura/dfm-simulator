// 第358便ao(前倒し —— 論文 5 の探索の第 28 ラウンドの版): **2 つの気体(単原子・二原子)のフィット —— 「要る値」の点・単位の対応・質量の入れ方・原子のスピンを蔵とする比べる列**
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」「単原子のヘリウムHeと、二原子分子の水素H_2のフィットが目標」
//   原仮定者の回答(2026-11-27)「推奨。「熱」と「温度」は測り方が違う。熱はエネルギーであり、「スピン＝熱」では運動エネルギーでもある。温度は密度が関係し、熱がどの方向に流れるのかを決める」「推奨。計算が合えば良い」「推奨。届くまでは記憶で進める」
//   前の文「引きずりの重みは、天体と同様に質量に比例する」「天体のスピンは運動エネルギーだが、ミクロのスピンは熱エネルギーとして認識される」
//   前の枝の lib(tests/lib-w358an-vdw.mjs ほか)を import して口を借り、本文は変えない。診断だけ —— アプリ・エンジン・既存の lib と正本は変えない。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (U) 単位の対応(動かす数 4 つ: 長さの単位 ℓ・σ の比 s・引き合いの強さ 2 つ〔ε_M は 0.1 に置き、温度の単位 τ と一体〕)。
//     器の (M) の b_M・a_M(2 体の式 B(T) を温度 0.5〜3 の 6 点で 1/T の直線に当てた値 —— 前の枝と同じ当て方・主)と、文献の値(未照合)の b_He・a_He から:
//       ℓ³ = b_He ÷ (N_A b_M)(1 原子あたりの体積)・τ = (a_He ÷ (R b_He)) ÷ (a_M ÷ b_M)(温度の 1 が何 K —— T_B の比)。
//     a の単位は、ℓ と τ が決まると従属(a = b × T_B)。
// (S) 同時に満たす点: 水素の結びの長さ d_bond(文献の値・未照合 0.74 Å —— 合わせに使わない)を、d = d_bond ÷ ℓ として固める。
//     2 体の式で b_H(s, d)/b_M = 1.12・a_H(s, d, r)/a_M = 7.2(文献の値・未照合)を、s と r の 2 つで解く(外の二分 s・内の二分 r —— 前の枝の need と同じ解き方)。
//     d/σ_H = d ÷ s は、解の従属。零試験: d = dr × s(dr 0.6)で、前の枝の need(s 0.713・r 1.463)と同じ。
// (M) 質量の入れ方(近づけない距離の式 σ = A ln(D_s ÷ σ)・A = κ s̄ ÷ (ḡ B)):
//     s̄ = √(2 X T ÷ I)・I = ½ m R_s²(原子のスピン E_s = X T —— 温度に従う量)・ḡ_ij = √(8T ÷ (π μ_ij))。
//     (ア) 受け手の重みにだけ: B_i = m_i ÷ R_i²。 → 同じ種: A ∝ κ R_s √X ÷ m(質量の −1 乗)。
//     (イ) 源の重みにも: κ → κ m_j(源 j)。 → 同じ種: A ∝ κ R_s √X(質量に依らない)。違う種(受け手 i・源 j): A_ij ∝ κ √(X_j m_j) R_i² √μ_ij ÷ (R_j m_i)。
//     「要る値」s に成る A の比: A(s) = s ÷ ln(D_s ÷ s)(σ_M 1 の A_M = 1 ÷ ln D_s)。(イ) で R_s の比だけで作るなら R_H/R_He = A 比・X の比だけなら X_H/X_He = A 比²。(ア) では、それぞれ × 4・× 16(m 1 対 4)。
// (R) 原子のスピンを蔵とする比べる列((M) だけ —— 'rough'): 前の第 5〜6 ラウンドの口((Q-a)・摩擦熱)は、引きずりの場 Ω と重みの和 W(源の全部)に依る口で、主の列の箱(σ 定数の返し)には、そのままでは借りられない
//     —— いちばん単純な「ざらざらの球」を置く: 返しの瞬間に、接する点の相対の速さ u = v_B − v_A − (σ/2)(ω_A + ω_B) × ê を、法線は逆に・接線は β 倍で逆に(β 1 で全部逆 —— エネルギーは保たれる)。
//       力積(B に +J・A に −J): J_n = −(1 + 1) μ u_n(μ = m/2)・J_t = −(1 + β) u_t ÷ (2/m + σ²/(2I))・I = κ_I m (σ/2)²(κ_I 0.4 —— 一様な球の宣言)。
//       Δω_A = Δω_B = −(σ/2)(ê × J) ÷ I。β 0 で前の枝の (M) の返しと同じ(零試験 —— bit で同じ)。法線の力積は β に依らない → 押しの式(返しのビリアル)は同じ形。
//     式から(走行の前に書いた): 釣り合いでは、スピンのエネルギー = (3/2) T(1 つあたり —— 等分配)・比熱 (β 並進 + スピン) 3・押しは滑らかな球と同じ(b は変わらない)。
//     掛け直し: 窓の前だけ、V と ω を別々に √(T₀ ÷ T)・√(T₀ ÷ T_s) 倍(spin0 で ω を 0 から始め、掛け直しなし —— 釣り合いへの道を見る形も置く)。
// (L) 細長い箱(5 の列): 周期・x の一辺を L の 3 倍。x の密度の形を区切りで数える。
export const LIB_VERSION = 'w358ao-fit-lib-1';
import * as VW from './lib-w358an-vdw.mjs';
import * as Li from './lib-w358i-diatom.mjs';
import * as H from './lib-w358h-diatom2.mjs';

/** 文献の値(全部「文献の値・未照合」—— 与えられた値。外の資料は見ていない) */
export const LIT = Object.freeze({
  He: { a: 0.0346, b: 0.0238 },   // L²·bar/mol²・L/mol(与えられた値・未照合)
  H2: { a: 0.2476, b: 0.0266 },   // 同
  bondH2: 0.74,                   // Å(与えられた値・合わせに使わない)
  // 与えられた値(未照合 —— 確度は低い所がある): 原子の大きさ・ボイルの温度・臨界の値・B(300 K)
  mem: { rvdwHe: 1.40, rvdwH: 1.20, sigLJHe: 2.56, sigLJH2: 2.93, TboyleHe: 23, TboyleH2: 110, TcHe: 5.2, PcHe: 2.27, TcH2: 33.2, PcH2: 13.0, B300He: 11.8, B300H2: 14.5 },
});
export const CONST = Object.freeze({ R: 0.0831446, NA: 6.02214076e23 });   // L·bar/(mol·K)・1/mol
export const TFIT = Object.freeze([0.5, 0.75, 1, 1.5, 2, 3]);
export const EPS_M = 0.1;

/** (U) 単位の対応 —— fitM: { b, a }(器の (M) の b・a)。戻り: ℓ(Å)・τ(K)・cm³/mol への換算 */
export function unitMap(fitM, lit = LIT) {
  const bAtom = lit.He.b * 1e-3 / CONST.NA * 1e30;          // Å³ / 原子(L → m³ は 1e-3・m³ → Å³ は 1e30)
  const ell = Math.cbrt(bAtom / fitM.b), TBHe = lit.He.a / (lit.He.b * CONST.R), tau = TBHe / (fitM.a / fitM.b);
  const volCm3mol = ell ** 3 * 1e-24 * CONST.NA;             // ℓ³ を cm³/mol に
  return { ell, tau, bAtomA3: bAtom, TBHe, TBH2: lit.H2.a / (lit.H2.b * CONST.R), volCm3mol, epsMK: EPS_M * tau };
}
export const fitM = (o = {}) => { const TF = o.Tfit ?? TFIT; return VW.fitBA(TF, TF.map((T) => VW.B2M(T, { eps: o.eps ?? EPS_M, sig: o.sig ?? 1 }))); };

/** (S) 同時に満たす点。dAbs(器の長さで固めた結びの長さ)か dr(d/σ_H を固める —— 零試験)。tab: { K, nR, seed } */
export function solvePoint(o = {}) {
  const K = o.K ?? 2000, nR = o.nR ?? 160, seed = o.seed ?? 3, tgt = o.tgt ?? { b: LIT.H2.b / LIT.He.b, a: LIT.H2.a / LIT.He.a }, TF = o.Tfit ?? TFIT, mM = o.mM ?? fitM({ Tfit: TF });
  const tabs = {}, tabOf = (s) => { const d = o.dAbs != null ? o.dAbs : o.dr * s, k = s.toFixed(6); if (!tabs[k]) tabs[k] = VW.tableH({ sig: s, d, K, nR, seed }); return tabs[k]; };
  const hFit = (s, r) => VW.fitBA(TF, TF.map((T) => VW.B2H(T, tabOf(s), r * EPS_M)));
  const rFor = (s) => { let lo = 0.05, hi = 20; for (let it = 0; it < (o.itR ?? 22); it++) { const m = Math.sqrt(lo * hi), f = hFit(s, m); if (f.a / mM.a > tgt.a) hi = m; else lo = m; } return Math.sqrt(lo * hi); };
  let lo = o.sLo ?? 0.4, hi = o.sHi ?? 1.4, best = null;
  for (let it = 0; it < (o.itS ?? 14); it++) { const s = 0.5 * (lo + hi), r = rFor(s), f = hFit(s, r); best = { s, r, d: o.dAbs != null ? o.dAbs : o.dr * s, dOverSig: (o.dAbs != null ? o.dAbs : o.dr * s) / s, bH: f.b, aH: f.a, bRatio: f.b / mM.b, aRatio: f.a / mM.a, abRatio: (f.a / f.b) / (mM.a / mM.b), res: f.res }; if (f.b / mM.b > tgt.b) hi = s; else lo = s; }
  // 解の誤差の目安: 向きの組を半分ずつにした B2H で、同じ (s, r) の比
  const tb = tabOf(best.s), halves = [1, 2].map((hf) => { const f = VW.fitBA(TF, TF.map((T) => VW.B2H(T, tb, best.r * EPS_M, hf))); return { bRatio: f.b / mM.b, aRatio: f.a / mM.a }; });
  return Object.assign(best, { K, nR, seed, tgt, mM, halves });
}

/** (M) 質量の入れ方 —— A の比(H ÷ He)を、形 (ア)(イ) と、R_s・X の比から。同じ種どうしの A。 */
export function aRatioRule(form, o = {}) { const mH = o.mH ?? 1, mHe = o.mHe ?? 4, Rr = o.Rr ?? 1, Xr = o.Xr ?? 1;   // Rr = R_H/R_He・Xr = X_H/X_He
  return form === 'a' ? Rr * Math.sqrt(Xr) * (mHe / mH) : Rr * Math.sqrt(Xr); }
/** 違う種の A_ij(受け手 i・源 j)—— 同じ種の A_ii を 1 とおいた比を返す(形 (ア)(イ))。R・X・m は { i, j } */
export function aCross(form, m, Rs, X) {   // A_ij ∝ κ_j s̄_j √μ_ij R_i² ÷ m_i(ḡ ∝ 1/√μ)・s̄_j ∝ √(X_j/m_j)/R_j・κ_j = κ(ア)/κ m_j(イ)
  const mu = (a, b) => a * b / (a + b), A = (i, j) => (form === 'b' ? m[j] : 1) * Math.sqrt(X[j] / m[j]) / Rs[j] * Math.sqrt(mu(m[i], m[j])) * Rs[i] ** 2 / m[i];
  return { AHH: A('H', 'H'), AHeHe: A('He', 'He'), AHHe: A('H', 'He'), AHeH: A('He', 'H') };
}
export const sigRoot = (A, Ds) => { let lo = 1e-12, hi = Ds; for (let it = 0; it < 80; it++) { const m = 0.5 * (lo + hi); if (m - A * Math.log(Ds / m) > 0) hi = m; else lo = m; } return 0.5 * (lo + hi); };
export const aForSig = (s, Ds) => s / Math.log(Ds / s);

/* ───────── (R) ざらざらの球の (M) の箱 ───────── */
/** 返し(前の枝の collideV の (M) の道の写し + 接線の力積)。β 0 は前の枝と同じ順・同じ式 */
function collideRough(S, o, acc) {
  const { N, R, V: Vv } = S, W = S.sw, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const Dmax = o.Dmax, cut2 = Dmax * Dmax, M = S.M, beta = o.beta, hs = 0.5 * o.sig0, Isp = S.Isp;
  const pairs = H.cellPairs(R, N, per, Math.max(Dmax, 1.0)), nP = pairs.length;
  for (let p = 0; p < nP; p++) {
    const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cut2) continue;
    const dx = Dx, dy = Dy, dz = Dz, r2 = dx * dx + dy * dy + dz * dz;
    if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
    const gx = Vv[3 * B] - Vv[3 * A], gy = Vv[3 * B + 1] - Vv[3 * A + 1], gz = Vv[3 * B + 2] - Vv[3 * A + 2], gr = gx * dx + gy * dy + gz * dz;
    if (!(gr < 0)) continue;
    const r = Math.sqrt(r2);
    if (!(r < o.sig0)) continue;
    const ex = dx / r, ey = dy / r, ez = dz / r;
    const k = 1 / M + 1 / M, gn = gr / r, J = -2 * gn / k;
    Vv[3 * A] -= J * ex / M; Vv[3 * A + 1] -= J * ey / M; Vv[3 * A + 2] -= J * ez / M;
    Vv[3 * B] += J * ex / M; Vv[3 * B + 1] += J * ey / M; Vv[3 * B + 2] += J * ez / M;
    acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
    if (beta > 0) {   // 接線: 接する点の相対の速さ(法線の力積の後の V で —— 法線の成分は変わらないので接線の分は同じ)
      const sx = W[3 * A] + W[3 * B], sy = W[3 * A + 1] + W[3 * B + 1], sz = W[3 * A + 2] + W[3 * B + 2];
      const cx = sy * ez - sz * ey, cy = sz * ex - sx * ez, cz = sx * ey - sy * ex;   // (ω_A + ω_B) × ê
      let ux = gx - hs * cx, uy = gy - hs * cy, uz = gz - hs * cz; const un = ux * ex + uy * ey + uz * ez; ux -= un * ex; uy -= un * ey; uz -= un * ez;
      const kt = 2 / M + o.sig0 * o.sig0 / (2 * Isp), f = -(1 + beta) / kt, jx = f * ux, jy = f * uy, jz = f * uz;
      Vv[3 * A] -= jx / M; Vv[3 * A + 1] -= jy / M; Vv[3 * A + 2] -= jz / M; Vv[3 * B] += jx / M; Vv[3 * B + 1] += jy / M; Vv[3 * B + 2] += jz / M;
      const qx = (ey * jz - ez * jy) * hs / Isp, qy = (ez * jx - ex * jz) * hs / Isp, qz = (ex * jy - ey * jx) * hs / Isp;   // (σ/2)(ê × J)/I
      W[3 * A] -= qx; W[3 * A + 1] -= qy; W[3 * A + 2] -= qz; W[3 * B] -= qx; W[3 * B + 1] -= qy; W[3 * B + 2] -= qz; acc.nRough++;
    }
  }
}
const kick = (S, F, hh) => { for (let i = 0; i < 3 * S.N; i++) S.V[i] += hh * F[i] / S.M; };
const spinE = (S) => { let e = 0; for (let i = 0; i < 3 * S.N; i++) e += 0.5 * S.Isp * S.sw[i] * S.sw[i]; return e; };
const mkRnd = (seed) => { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd()); return { rnd, gauss }; };

/**
 * (M) の箱(周期)—— ざらざらの球('rough' β)・細長い箱(aspect)・x の密度の形(prof)。
 * cfg: { N, n, T, eps, rc, sig0, beta, kappaI, Ts0(スピンの初めの温度 —— null で T と同じ・0 で止めて始め), thUntil, thSpin(掛け直しで ω も), steps, warm, dt, every, k, aspect, prof }
 * 前の枝の simV(kind 'M'・box)と、β 0・aspect 1 で同じ順(零試験 —— bit で同じ)。
 */
export function simRough(cfg) {
  const c = Object.assign({ N: 108, n: 0.01, T: 1, eps: 0.1, rc: VW.DECL.rc, sig0: VW.DECL.sig0, beta: 0, kappaI: 0.4, Ts0: null, thUntil: 4000, thSpin: true, steps: 20000, warm: 8000, dt: VW.DECL.h, every: 500, k: 0, aspect: 1, prof: 0 }, cfg);
  const N = c.N, L = Math.cbrt(N / (c.n * c.aspect)), Lx = c.aspect * L, dt = c.dt;
  const S = VW.makeGas('M', N, L, { d: VW.DECL.d, T: c.T, Tr: c.T, k: c.k, Lx: c.aspect !== 1 ? Lx : null, margin: 0 });
  const per = [Lx, L, L]; S.Isp = c.kappaI * S.M * (0.5 * c.sig0) ** 2; S.sw = new Float64Array(3 * N);
  const Ts0 = c.Ts0 == null ? c.T : c.Ts0;
  if (c.beta > 0 && Ts0 > 0) { const g = mkRnd(161803 + 13 * c.k), sc = Math.sqrt(Ts0 / S.Isp); for (let i = 0; i < 3 * N; i++) S.sw[i] = sc * g.gauss(); }
  const co = { sig0: c.sig0, Dmax: c.sig0 * 1.0000001, per, beta: c.beta };
  const acc = { nColl: 0, vir: 0, nRough: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  let fr = useF ? VW.attractV(S, c.eps, c.rc, per, F, Tq) : { U: 0, vir: 0 };
  const en = () => { const e = Li.energies(S), es = spinE(S); return { et: e.et, es, T: e.T, Ts: 2 * es / (3 * N) }; };
  let E0 = (() => { const e = en(); return e.et + e.es + fr.U; })(), dEmax = 0; const tr = [];
  const sum = { T: 0, Ts: 0, U: 0, Fv: 0, E: 0, n: 0 }, nb = c.prof || 0, prof = nb ? new Float64Array(nb) : null, prof2 = nb ? new Float64Array(nb) : null; let nProf = 0;
  let vir0 = 0, t0 = 0, nC0 = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.es + fr.U; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.Ts, fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.es + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; }
    if (st >= c.warm && st % 10 === 0) { const e = en(); sum.T += e.T; sum.Ts += e.Ts; sum.U += fr.U; sum.Fv += fr.vir; sum.E += (e.et + e.es + fr.U) / N; sum.n++;
      if (prof && st % 100 === 0) { const h = new Float64Array(nb); for (let A = 0; A < N; A++) { const b = Math.min(nb - 1, Math.floor(S.R[3 * A] / Lx * nb)); h[b]++; } for (let b = 0; b < nb; b++) { prof[b] += h[b]; prof2[b] += h[b] * h[b]; } nProf++; } }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T); for (let i = 0; i < 3 * N; i++) S.V[i] *= f; if (c.thSpin && c.beta > 0 && e.Ts > 0) { const fs = Math.sqrt(c.T / e.Ts); for (let i = 0; i < 3 * N; i++) S.sw[i] *= fs; } }
    if (useF) kick(S, F, 0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); collideRough(S, co, acc); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = VW.attractV(S, c.eps, c.rc, per, F, Tq); kick(S, F, 0.5 * dt); }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, V = Lx * L * L, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), P = Pkin + Pcol + Patt;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  const out = { kind: 'M', N, n: c.n, T0: c.T, eps: c.eps, sig0: c.sig0, beta: c.beta, kappaI: c.kappaI, Ts0, aspect: c.aspect, dt, T: Tm, Ts: sum.Ts / nw, EsOverT: 1.5 * (sum.Ts / nw) / Tm, Em: sum.E / nw, Um: sum.U / nw / N,
    P, Z: P / (c.n * Tm), Zcol: Pcol / (c.n * Tm), Zatt: Patt / (c.n * Tm), nColl: acc.nColl, nRough: acc.nRough, collRate: (acc.nColl - nC0) / (N * tw),
    eRel: (e1.et + e1.es + fr.U - E0) / Math.abs(E0), dEmax, mom: S.M * Math.hypot(px, py, pz), track: tr };
  if (prof) { out.prof = Array.from(prof, (v) => v / nProf / (Lx / nb * L * L)); out.profVar = Array.from(prof2, (v, b) => v / nProf - (prof[b] / nProf) ** 2); out.Lx = Lx; out.L = L; }
  return out;
}

/** 密度の違う 2 つの部屋((M)・ざらざらの球)—— 前の枝の simRooms の 'therm' の仕切り(熱の容れ物)の写し。仕切りは並進だけを T_p から引き直す(スピンは触らない —— 宣言)。 */
export function simRoomsRough(cfg) {
  const c = Object.assign({ N1: 72, N2: 36, n1: 0.04, n2: 0.01, L: 8, eps: 0.1, rc: VW.DECL.rc, sig0: VW.DECL.sig0, beta: 1, kappaI: 0.4, T1: 1.4, T2: 0.6, Ts1: null, Ts2: null, sigW: 1, k: 0, Cp: 20, Tp0: 1, steps: 60000, warm: 30000, dt: VW.DECL.h, every: 1000 }, cfg);
  const L = c.L, X1 = c.N1 / (c.n1 * L * L), X2 = c.N2 / (c.n2 * L * L), dt = c.dt, per = [Infinity, L, L];
  const mk = (N, T, Ts, k, Lx) => { const S = VW.makeGas('M', N, L, { d: VW.DECL.d, T, Tr: T, k, Lx, margin: c.sigW }); S.Isp = c.kappaI * S.M * (0.5 * c.sig0) ** 2; S.sw = new Float64Array(3 * N); const g = mkRnd(161803 + 13 * k), sc = Math.sqrt(Ts / S.Isp); for (let i = 0; i < 3 * N; i++) S.sw[i] = sc * g.gauss(); return S; };
  const S1 = mk(c.N1, c.T1, c.Ts1 ?? c.T1, c.k, X1), S2 = mk(c.N2, c.T2, c.Ts2 ?? c.T2, c.k + 101, X2);
  for (let i = 0; i < c.N2; i++) S2.R[3 * i] += X1;
  const parts = [S1, S2], pp = { Tp: c.Tp0 }, wrnd = mkRnd(314159 + 17 * c.k);
  const co = { sig0: c.sig0, Dmax: c.sig0 * 1.0000001, per, beta: c.beta }, acc = { nColl: 0, vir: 0, nRough: 0 };
  const Fs = parts.map((S) => [new Float64Array(3 * S.N), new Float64Array(3 * S.N)]);
  let frs = parts.map((S, q) => (c.eps > 0 ? VW.attractV(S, c.eps, c.rc, per, Fs[q][0], Fs[q][1]) : { U: 0, vir: 0 }));
  const hit = (S, A, sx, part) => { const un = -S.V[3 * A] * sx; if (!(un > 0)) return;
    if (!part) { S.V[3 * A] += sx * 2 * un; return; }
    const e0 = 0.5 * S.M * (S.V[3 * A] ** 2 + S.V[3 * A + 1] ** 2 + S.V[3 * A + 2] ** 2), Tw = Math.max(1e-6, pp.Tp), s = Math.sqrt(Tw / S.M);
    S.V[3 * A + 1] = s * wrnd.gauss(); S.V[3 * A + 2] = s * wrnd.gauss(); S.V[3 * A] = sx * Math.sqrt(Tw / S.M) * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300));
    const dE = e0 - 0.5 * S.M * (S.V[3 * A] ** 2 + S.V[3 * A + 1] ** 2 + S.V[3 * A + 2] ** 2); pp.Tp += dE / c.Cp; };
  const walls = () => parts.forEach((S, q) => { const lo = q === 0 ? 0 : X1, hi = q === 0 ? X1 : X1 + X2;
    for (let A = 0; A < S.N; A++) { const xa = S.R[3 * A]; if (xa < lo + c.sigW) hit(S, A, +1, q === 1); else if (xa > hi - c.sigW) hit(S, A, -1, q === 0); } });
  const Etot = () => { let e = c.Cp * pp.Tp; parts.forEach((S, q) => { e += Li.energies(S).et + spinE(S) + frs[q].U; }); return e; };
  const E0 = Etot(); let dEmax = 0; const tr = [], sum = { T: [0, 0], Ts: [0, 0], U: [0, 0], Tp: 0, n: 0 };
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) { const z = parts.map((S) => [Li.energies(S).T, 2 * spinE(S) / (3 * S.N)]); tr.push([+(st * dt).toFixed(3), z[0][0], z[0][1], z[1][0], z[1][1], pp.Tp]); dEmax = Math.max(dEmax, Math.abs(Etot() - E0) / Math.abs(E0)); }
    if (st >= c.warm && st % 10 === 0) { parts.forEach((S, q) => { sum.T[q] += Li.energies(S).T; sum.Ts[q] += 2 * spinE(S) / (3 * S.N); sum.U[q] += frs[q].U / S.N; }); sum.Tp += pp.Tp; sum.n++; }
    if (st === c.steps) break;
    parts.forEach((S, q) => { if (c.eps > 0) kick(S, Fs[q][0], 0.5 * dt); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); collideRough(S, co, acc); });
    walls();
    parts.forEach((S, q) => { Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); if (c.eps > 0) { frs[q] = VW.attractV(S, c.eps, c.rc, per, Fs[q][0], Fs[q][1]); kick(S, Fs[q][0], 0.5 * dt); } });
  }
  const nw = sum.n, side = [0, 1].map((q) => ({ N: parts[q].N, n: q ? c.n2 : c.n1, T: sum.T[q] / nw, Etr: 1.5 * sum.T[q] / nw, Ts: sum.Ts[q] / nw, Es: 1.5 * sum.Ts[q] / nw, U: sum.U[q] / nw }));
  return { beta: c.beta, eps: c.eps, side, Tp: sum.Tp / nw, dEmax, eRel: (Etot() - E0) / Math.abs(E0), track: tr };
}

/* ───────── (X) 混ぜた箱((H) の分子と (M) の原子 —— 表 3 の「分圧の和に成るか」)─────────
 * 宣言: 違う種の原子の対の σ_x(既定は足し算の平均 (σ_H + σ_M)/2 —— 表 3 の (イ)・R_s で作る形の 0.85〜0.89 の側)・引き合い ε_x = √(ε_H ε_M)(掛け算の平均 —— 原文に無い)。
 * 返しと引き合いは、前の枝の collideV・attractV の (H) の道を、分子ごとの質量・慣性モーメント・端の数で一般にした写し(N_M 0 で前の枝の (H) の箱と bit で同じ —— 零試験 f5)。
 * 押し P = N T/V + 返しのビリアル + 引き合いのビリアル(分子の重心)・Z = P/(n T)・n = 分子 + 原子の数密度・T = 並進(全部)。
 * 2 体の式: B_mix = x_H² B_HH + 2 x_H x_M B_HM + x_M² B_MM・B_HM = ½ ∫ d³R ⟨1 − e^{−U/T}⟩_{H の向き}(端 2 つと原子 1 つ)。 */
export function simMix(cfg) {
  const c = Object.assign({ NH: 54, NM: 54, n: 0.02, T: 1, sH: 1, sM: 1, sX: null, d: VW.DECL.d, eH: 0.1, eM: 0.1, eX: null, rc: VW.DECL.rc, k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: VW.DECL.h, every: 1000, mHe: VW.DECL.mHe }, cfg);
  const N = c.NH + c.NM, L = Math.cbrt(N / c.n), dt = c.dt, per = [L, L, L], sX = c.sX ?? 0.5 * (c.sH + c.sM), eX = c.eX ?? Math.sqrt(c.eH * c.eM);
  const S = Li.makeState(N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k }), I0 = S.I, h2 = 0.5 * c.d;
  const typ = new Uint8Array(N); for (let i = 0; i < N; i++) typ[i] = Math.floor((i + 1) * c.NM / N) > Math.floor(i * c.NM / N) ? 1 : 0;   // 1 = (M)
  const Mi = new Float64Array(N), Ii = new Float64Array(N); for (let i = 0; i < N; i++) { Mi[i] = typ[i] ? c.mHe : S.M; Ii[i] = typ[i] ? 0 : I0; }
  if (c.NM > 0) { const f = Math.sqrt(S.M / c.mHe); for (let i = 0; i < N; i++) if (typ[i]) { for (let a = 0; a < 3; a++) { S.V[3 * i + a] *= f; S.w[3 * i + a] = 0; } }
    const P = [0, 0, 0]; let Mt = 0; for (let i = 0; i < N; i++) { Mt += Mi[i]; for (let a = 0; a < 3; a++) P[a] += Mi[i] * S.V[3 * i + a]; } for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) S.V[3 * i + a] -= P[a] / Mt; }
  const sig = [[c.sH, sX], [sX, c.sM]], eps = [[c.eH, eX], [eX, c.eM]], Dmax = Math.max(c.sH, c.sM, sX) * 1.0000001, cut2 = (Dmax + c.d) * (Dmax + c.d);
  const site = (A, sa) => (typ[A] ? [0, 0, 0] : [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]]);
  const acc = { nColl: 0, vir: 0 };
  const collide = () => { const { R, V: Vv, w } = S, iL = 1 / L;
    const pairs = H.cellPairs(R, N, per, Math.max(Dmax + c.d, 1.0)), nP = pairs.length;
    for (let p = 0; p < nP; p++) { const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
      let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
      Dx -= L * Math.round(Dx * iL); Dy -= L * Math.round(Dy * iL); Dz -= L * Math.round(Dz * iL);
      if (Dx * Dx + Dy * Dy + Dz * Dz > cut2) continue;
      const sg = sig[typ[A]][typ[B]], MA = Mi[A], MB = Mi[B], IA = Ii[A], IB = Ii[B];
      for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
        if ((typ[A] && sa > 0) || (typ[B] && sb > 0)) continue;
        const ra = site(A, sa), rb = site(B, sb);
        const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
        if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
        const wa = typ[A] ? [0, 0, 0] : [w[3 * A + 1] * ra[2] - w[3 * A + 2] * ra[1], w[3 * A + 2] * ra[0] - w[3 * A] * ra[2], w[3 * A] * ra[1] - w[3 * A + 1] * ra[0]];
        const wb = typ[B] ? [0, 0, 0] : [w[3 * B + 1] * rb[2] - w[3 * B + 2] * rb[1], w[3 * B + 2] * rb[0] - w[3 * B] * rb[2], w[3 * B] * rb[1] - w[3 * B + 1] * rb[0]];
        const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
        if (!(gr < 0)) continue;
        const r = Math.sqrt(r2); if (!(r < sg)) continue;
        const ex = dx / r, ey = dy / r, ez = dz / r;
        let kA = 1 / MA, kB = 1 / MB;
        if (!typ[A]) { const ca = [ra[1] * ez - ra[2] * ey, ra[2] * ex - ra[0] * ez, ra[0] * ey - ra[1] * ex]; kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / IA; }
        if (!typ[B]) { const cb = [rb[1] * ez - rb[2] * ey, rb[2] * ex - rb[0] * ez, rb[0] * ey - rb[1] * ex]; kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / IB; }
        const k = kA + kB, gn = gr / r, J = -2 * gn / k;
        Vv[3 * A] -= J * ex / MA; Vv[3 * A + 1] -= J * ey / MA; Vv[3 * A + 2] -= J * ez / MA;
        Vv[3 * B] += J * ex / MB; Vv[3 * B + 1] += J * ey / MB; Vv[3 * B + 2] += J * ez / MB;
        if (!typ[A]) { w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / IA; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / IA; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / IA; }
        if (!typ[B]) { w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / IB; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / IB; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / IB; }
        acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J; } } };
  const F = new Float64Array(3 * N), Tq = new Float64Array(3 * N), rc2 = c.rc * c.rc, irc = 1 / c.rc, cutC = (c.rc + c.d) * (c.rc + c.d);
  const force = () => { const { R } = S; F.fill(0); Tq.fill(0); let U = 0, vir = 0;
    for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
      let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
      Dx -= L * Math.round(Dx / L); Dy -= L * Math.round(Dy / L); Dz -= L * Math.round(Dz / L);
      if (Dx * Dx + Dy * Dy + Dz * Dz > cutC) continue;
      const e = eps[typ[A]][typ[B]]; if (!(e > 0)) continue;
      for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
        if ((typ[A] && sa > 0) || (typ[B] && sb > 0)) continue;
        const ra = site(A, sa), rb = site(B, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
        if (!(r2 < rc2) || !(r2 > 0)) continue;
        const r = Math.sqrt(r2), f = e / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r;
        U += -e * (1 / r - irc); vir += Dx * fx + Dy * fy + Dz * fz;
        F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
        Tq[3 * B] += rb[1] * fz - rb[2] * fy; Tq[3 * B + 1] += rb[2] * fx - rb[0] * fz; Tq[3 * B + 2] += rb[0] * fy - rb[1] * fx;
        Tq[3 * A] -= ra[1] * fz - ra[2] * fy; Tq[3 * A + 1] -= ra[2] * fx - ra[0] * fz; Tq[3 * A + 2] -= ra[0] * fy - ra[1] * fx; } }
    return { U, vir }; };
  const kickM = (hh) => { for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) { S.V[3 * i + a] += hh * F[3 * i + a] / Mi[i]; if (!typ[i]) S.w[3 * i + a] += hh * Tq[3 * i + a] / Ii[i]; } };
  const en = () => { let et = 0, er = 0; for (let j = 0; j < 3 * N; j++) { et += 0.5 * Mi[(j / 3) | 0] * S.V[j] * S.V[j]; if (!typ[(j / 3) | 0]) er += 0.5 * Ii[(j / 3) | 0] * S.w[j] * S.w[j]; } return { et, er, T: 2 * et / (3 * N) }; };
  const useF = c.eH > 0 || c.eM > 0 || eX > 0; let fr = useF ? force() : { U: 0, vir: 0 };
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0; const tr = [];
  const sum = { T: 0, TH: 0, TM: 0, Er: 0, U: 0, Fv: 0, n: 0 }; let vir0 = 0, t0 = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.er / Math.max(1, c.NH), fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; }
    if (st >= c.warm && st % 10 === 0) { const e = en(); let tH = 0, tM = 0; for (let i = 0; i < N; i++) { let q = 0; for (let a = 0; a < 3; a++) q += 0.5 * Mi[i] * S.V[3 * i + a] ** 2; if (typ[i]) tM += q; else tH += q; }
      sum.T += e.T; sum.TH += c.NH ? 2 * tH / (3 * c.NH) : 0; sum.TM += c.NM ? 2 * tM / (3 * c.NM) : 0; sum.Er += e.er / Math.max(1, c.NH); sum.U += fr.U; sum.Fv += fr.vir; sum.n++; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), Er = e.er / Math.max(1, c.NH), fw = c.NH > 0 && Er > 0 ? Math.sqrt(c.T / Er) : f; for (let j = 0; j < 3 * N; j++) { S.V[j] *= f; S.w[j] *= fw; } }
    if (useF) kickM(0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); collide(); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = force(); kickM(0.5 * dt); }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, V = L ** 3, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), P = Pkin + Pcol + Patt;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += Mi[i] * S.V[3 * i]; py += Mi[i] * S.V[3 * i + 1]; pz += Mi[i] * S.V[3 * i + 2]; }
  return { NH: c.NH, NM: c.NM, n: c.n, T0: c.T, sH: c.sH, sM: c.sM, sX, eH: c.eH, eM: c.eM, eX, d: c.d, dt, T: Tm, TH: sum.TH / nw, TM: sum.TM / nw, Er: sum.Er / nw, ratio: c.NH ? (sum.Er / nw) / (1.5 * Tm) : null,
    P, Z: P / (c.n * Tm), Um: sum.U / nw / N, nColl: acc.nColl, eRel: (e1.et + e1.er + fr.U - E0) / Math.abs(E0), dEmax, mom: Math.hypot(px, py, pz), track: tr };
}
/** 違う種の 2 体の式 B_HM(H の分子 1 つと原子 1 つ)—— H の向きの組 K・R の区切り nR */
export function B2X(T, o = {}) { const sX = o.sX, d = o.d, eX = o.eX, rc = o.rc ?? VW.DECL.rc, K = o.K ?? 4000, nR = o.nR ?? 480, Rmax = Math.max(rc, sX) + d, seed = o.seed ?? 7;
  const g = mkRnd(97531 + seed), dirs = []; for (let q = 0; q < K; q++) { let x = g.gauss(), y = g.gauss(), z = g.gauss(); const m = Math.hypot(x, y, z); dirs.push([x / m, y / m, z / m]); }
  const h = Rmax / nR, h2 = 0.5 * d; let s = 0;
  for (let i = 0; i <= nR; i++) { const R = i * h, wR = (i === 0 || i === nR ? 0.5 : 1) * h; let a = 0;
    for (const u of dirs) { let over = false, U = 0; for (let sa = -1; sa <= 1; sa += 2) { const dx = -sa * h2 * u[0], dy = -sa * h2 * u[1], dz = R - sa * h2 * u[2], r2 = dx * dx + dy * dy + dz * dz; if (r2 < sX * sX) { over = true; break; } if (r2 < rc * rc) U += -eX * (1 / Math.sqrt(r2) - 1 / rc); }
      a += over ? 1 : 1 - Math.exp(-U / T); }
    s += wR * R * R * a / K; }
  return 2 * Math.PI * s; }

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // f1: simRough(β 0)と前の枝の simV(kind 'M')が bit で同じ
  { const cfg = { N: 32, n: 0.04, eps: 0.1, T: 1, k: 1, steps: 3000, warm: 1500, thUntil: 500, every: 100 };
    const a = VW.simV(Object.assign({ kind: 'M', rule: 'const' }, cfg)), b = simRough(Object.assign({ beta: 0 }, cfg));
    const same = JSON.stringify(a.track.map((q) => [q[0], q[1], q[3]])) === JSON.stringify(b.track.map((q) => [q[0], q[1], q[3]]));
    z.f1 = { what: 'ざらざらの球の箱(β 0)= 前の枝の (M) の箱 —— bit で同じ', Z: [a.Z, b.Z], T: [a.T, b.T], nColl: [a.nColl, b.nColl], sameTrack: same, ok: same && a.Z === b.Z && a.T === b.T && a.nColl === b.nColl && a.nColl > 50 }; }
  // f2: β 1 の帳簿(エネルギー・運動量)
  { const r = simRough({ N: 32, n: 0.04, eps: 0.1, T: 1, k: 1, beta: 1, steps: 3000, warm: 1500, thUntil: 500 });
    z.f2 = { what: 'ざらざらの球(β 1)—— 帳簿', dEmax: r.dEmax, mom: r.mom, nRough: r.nRough, ok: r.dEmax < 1e-3 && r.mom < 1e-10 && r.nRough > 50 }; }
  // f3: 解き方の零試験 —— d/σ_H を固めた(dr 0.6)解が、前の枝の need(s 0.713・r 1.463)と同じ
  { const p = solvePoint({ dr: 0.6, tgt: { b: 1.12, a: 7.2 } }); z.f3 = { what: '同時に満たす点の解き方 —— 前の枝の need(dr 0.6・的 1.12・7.2 の丸めた比)と同じ(前の枝は表を s の 4 桁で使い回す —— 差は 1e-3 の内を門に)', s: p.s, r: p.r, ref: [0.71293, 1.46328], ok: Math.abs(p.s - 0.71293) < 1e-3 && Math.abs(p.r - 1.46328) < 1e-3 }; }
  // f4: 単位の対応の確かめ —— b_M・a_M を返すと、文献の値に戻る
  { const m = fitM(), u = unitMap(m), bBack = m.b * u.ell ** 3 * 1e-24 * CONST.NA / 1000, TB = (m.a / m.b) * u.tau;
    z.f4 = { what: '単位の対応 —— 戻すと b_He・T_B(He)', bBack, TB, ok: Math.abs(bBack - LIT.He.b) < 1e-12 && Math.abs(TB - LIT.He.a / (LIT.He.b * CONST.R)) < 1e-9 }; }
  // f5: 混ぜた箱(N_M 0)が前の枝の (H) の箱と bit で同じ
  { const cfg = { N: 32, n: 0.04, eps: 0.1, T: 1, k: 1, steps: 2000, warm: 1000, thUntil: 500, every: 100 };
    const a = VW.simV(Object.assign({ kind: 'H', rule: 'const', thSep: true }, cfg)), b = simMix({ NH: 32, NM: 0, n: 0.04, eH: 0.1, eM: 0, eX: 0.1, T: 1, k: 1, steps: 2000, warm: 1000, thUntil: 500, every: 100 });
    const same = JSON.stringify(a.track.map((q) => [q[0], q[1], q[3]])) === JSON.stringify(b.track.map((q) => [q[0], q[1], q[3]]));
    z.f5 = { what: '混ぜた箱(原子 0)= 前の枝の (H) の箱(thSep)—— bit で同じ', Z: [a.Z, b.Z], T: [a.T, b.T], sameTrack: same, ok: same && a.Z === b.Z && a.T === b.T }; }
  // f6: 混ぜた箱の帳簿と、(H)・(M) の 2 体の式の極み(B2X で d 0・σ_x = σ_M・ε_x = 2ε → (M) の B2M(ε 2 倍の端 2 つ = 同じ所の 2 点)
  { const r = simMix({ NH: 16, NM: 16, n: 0.04, T: 1, k: 2, steps: 3000, warm: 1500, thUntil: 500 }), bx = B2X(1, { sX: 1, d: 0, eX: 0.1, K: 50, nR: 4000 }), bm = VW.B2M(1, { eps: 0.2 });
    z.f6 = { what: '混ぜた箱の帳簿・B2X の d 0 の極み = (M) の B(ε 2 倍)', dEmax: r.dEmax, mom: r.mom, bx, bm, ok: r.dEmax < 2e-3 && r.mom < 1e-10 && Math.abs(bx - bm) < 0.02 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
