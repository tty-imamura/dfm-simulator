// 第358便ap(前倒し —— 論文 5 の探索の第 29 ラウンドの版): **引き合いの形を、中性の原子の間の形(距離の 6 乗に反比例)に替える・当てる温度の範囲を、気体ごとの「B = 0 の温度」で揃える**
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」「単原子のヘリウムHeと、二原子分子の水素H_2のフィットが目標」
//   原仮定者の回答(2026-11-27)「推奨。計算が合えば良い」「推奨。届くまでは記憶で進める」
//   前の枝の lib(tests/lib-w358an-vdw.mjs・tests/lib-w358ao-fit.mjs ほか)を import して口を借り、本文は変えない。診断だけ —— アプリ・エンジン・既存の lib と正本は変えない。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた —— どれも「候補」の置き方)
// (P) 引き合いの形 'r6'(主): 違う分子の原子どうし(σ_p = その対の近づけない距離)に、σ_p ≤ r < r_c で
//       u(r) = −ε [ (σ_p/r)⁶ − (σ_p/r_c)⁶ ](ずらした形)・力の大きさ 6 ε σ_p⁶ ÷ r⁷(引き合う向き)。r_c = 4(σ_M の 4 倍 —— 両方の気体で同じ・宣言)。
//     ずらした形にする訳: 力は r_c で 0 に切る(衝撃は置かない)ので、箱の動きが従う位置のエネルギーは、ずらした形(切った所で連続)。2 体の式も同じ形で数える。
//     'r2'(比べる列・前の形): u = −ε (1/r − 1/r_c)・力 ε/r²(前の枝の attractV そのもの —— 零試験で bit で同じ)。
//     (H) の位置のエネルギーは、違う分子の端の粒の 4 つの対の和。(M) は原子 1 つ。
// (B) 2 体の式(近づけない距離が速さに依らない列): (M) B = 2π[σ³/3 + ∫_σ^{r_c} r² (1 − e^{−u/T}) dr]/(H) B = ½ ∫ d³R ⟨1 − e^{−U₂/T}⟩_向き(前の枝の tableH の形 —— u を 'r6' に替えた表)。
//     高い温度の極限: B → b − a/T・b = 2πσ³/3((M))・a = 2π ε σ³ (1 − x)² ÷ 3(ずらした形)・x = (σ/r_c)³。
//       切っただけ(ずらさない)形なら a = 2π ε σ³ (1 − x) ÷ 3。切らない形なら a = 2π ε σ³ ÷ 3。r_c 4σ で x = 1/64: 切ったことで a は 1.6%・ずらしたことで、さらに 1.5% 減る(尾の見積り)。
// (T) 当てる温度の範囲: 気体ごとに 2 体の式の B = 0 の温度 T_B を根で取り、[lo T_B, hi T_B] を温度の逆数で等間隔の 8 点。主 0.5〜4・比べ 0.3〜3・1〜4。
//     その 8 点の B を 1/T の直線に当てた b・a(前の枝の fitBA)。
// (U) 単位の対応(動かす数 4 つ: 長さの単位 ℓ・σ の比 s・引き合いの強さ 2 つ〔ε_M は宣言の値に置き、温度の単位 τ と一体〕):
//       ℓ³ = b_He ÷ (N_A b_M)・τ = (a_He ÷ (R b_He)) ÷ (a_M ÷ b_M)(前の枝と同じ)。'r6' の ε_M は 1(B = 0 の温度が 1 前後に来る値 —— 宣言)・'r2' は前の枝と同じ 0.1。
// (S) 同時に満たす点: d = 0.74 Å ÷ ℓ(与えられた値・文献の値・未照合 —— 合わせに使わない)を固め、b_H/b_M = 0.0266/0.0238・a_H/a_M = 0.2476/0.0346(文献の値・未照合 —— 丸めない比)を、
//     s(σ_H)と r(ε_H/ε_M)の 2 つで解く(外の二分 s・内の二分 r —— 前の枝の解き方)。(H) の当てる温度は、その (s, r) の (H) の T_B で決まる(解くたびに取り直す)。
// (D) 箱の刻み: dt = 0.01 × min(2, √(3 m_a ÷ T₀))(m_a = 原子の質量 —— 温度が高いほど刻みを細かく・步の数は温度に依らない)—— 宣言。
// (E) 仮説の側の形(4 の列): 近づけない距離を、出会いの始めの速さで決めて、出会いの間は変えない形(前の枝の 'enc')+ 質量の入れ方 (イ)(同じ種の A は質量に依らない —— A ∝ R_s)。
//     σ(g) = A (ḡ/g) ln(D_s/σ) の根・A = s_X ÷ ln(D_s ÷ s_X)(g = ḡ で σ = s_X —— s_X は 2 の解の σ。R_s の比 = A の比)・D_s 2.5・下の端 0.5 s_X(宣言)。引き合いの σ_p は s_X の定数。
//     (最初の試しの後に足した宣言)'enc' の列では、σ_p の内の引き合いを平ら(u = −ε(1 − (σ_p/r_c)⁶)・力 0)に置く —— 速い出会いで σ(g) < σ_p に成ると、6 乗の深みへ落ちて箱が壊れた(試し E-try)。
export const LIB_VERSION = 'w358ap-r6-lib-1';
import * as VW from './lib-w358an-vdw.mjs';
import * as Li from './lib-w358i-diatom.mjs';
import * as H from './lib-w358h-diatom2.mjs';

export const RC = 4;
export const EPS = Object.freeze({ r6: 1.0, r2: 0.1 });
export const RANGES = Object.freeze({ main: [0.5, 4], lo: [0.3, 3], hi: [1, 4] });
/** 文献の値(全部「文献の値・未照合」—— 与えられた値。外の資料は見ていない) */
export const LIT = Object.freeze({
  He: { a: 0.0346, b: 0.0238 }, H2: { a: 0.2476, b: 0.0266 },   // L²·bar/mol²・L/mol(与えられた値・未照合)
  bondH2: 0.74,                                                   // Å(与えられた値・未照合 —— 合わせに使わない)
  mem: { rvdwHe: 1.40, rvdwH: 1.20, sigLJHe: 2.56, sigLJH2: 2.93, TboyleHe: 23, TboyleH2: 110, B300He: 11.8, B300H2: 14.5 },   // 与えられた値・未照合(確度は低い所がある)
});
export const CONST = Object.freeze({ R: 0.0831446, NA: 6.02214076e23, kB: 1.380649e-23 });
const TGT = { b: LIT.H2.b / LIT.He.b, a: LIT.H2.a / LIT.He.a };

/* ───────── 引き合い ───────── */
/** 'r6' の引き合い(VW.attractV と同じ並び —— 式だけ替える)。sA: その対の σ_p */
export function attract6(S, eps, sA, rc, per, F, Tq, flat = false) {
  const { N, R, n, d } = S, one = S.ns === 1, h2 = 0.5 * d, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); Tq.fill(0);
  let U = 0, vir = 0; const rc2 = rc * rc, sA2 = sA * sA, x6 = Math.pow(sA / rc, 6), cutC = (rc + d) * (rc + d);
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cutC) continue;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      if (one && (sa > 0 || sb > 0)) continue;
      const rax = one ? 0 : sa * h2 * n[3 * A], ray = one ? 0 : sa * h2 * n[3 * A + 1], raz = one ? 0 : sa * h2 * n[3 * A + 2], rbx = one ? 0 : sb * h2 * n[3 * B], rby = one ? 0 : sb * h2 * n[3 * B + 1], rbz = one ? 0 : sb * h2 * n[3 * B + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 < rc2) || !(r2 > 0)) continue;
      if (flat && r2 < sA2) { U += -eps * (1 - x6); continue; }   // 'enc' の列: σ_p の内は平ら(力 0 —— 近づけない距離が σ_p より小さく成る出会いで、6 乗の深みへ落ちないための宣言)
      const q = sA2 / r2, s6 = q * q * q, f6 = 6 * eps * s6 / r2, fx = -f6 * dx, fy = -f6 * dy, fz = -f6 * dz;
      U += -eps * (s6 - x6); vir += Dx * fx + Dy * fy + Dz * fz;
      F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      if (!one) { Tq[3 * B] += rby * fz - rbz * fy; Tq[3 * B + 1] += rbz * fx - rbx * fz; Tq[3 * B + 2] += rbx * fy - rby * fx;
        Tq[3 * A] -= ray * fz - raz * fy; Tq[3 * A + 1] -= raz * fx - rax * fz; Tq[3 * A + 2] -= rax * fy - ray * fx; }
    }
  }
  return { U, vir };
}
const attr = (form, S, eps, sA, rc, per, F, Tq, flat) => (form === 'r2' ? VW.attractV(S, eps, rc, per, F, Tq) : attract6(S, eps, sA, rc, per, F, Tq, flat));
function kick(S, F, Tq, hh) { const { N, M, I } = S, one = S.ns === 1; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } }
export const dtRule = (T, mAtom) => 0.01 * Math.min(2, Math.sqrt(3 * mAtom / T));

/**
 * 箱(周期)—— 前の枝の simV の box の道の写し + 引き合いの形 form('r6'|'r2')・引き合いの σ_p(sA —— 既定 sig0)・'enc' の A と下の端(A0・sLo)。
 * form 'r2' で前の枝の simV と bit で同じ(零試験 z1)。
 */
export function simW(cfg) {
  const c = Object.assign({ kind: 'H', N: 108, n: 0.01, T: 1, eps: 0.1, rc: RC, sig0: 1, sA: null, form: 'r6', rule: 'const', p: 0, k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: 0.01, every: 500,
    d: VW.DECL.d, Ds: VW.DECL.Ds, A0: undefined, sLo: undefined, thSep: false }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), dt = c.dt, kind = c.kind, sA = c.sA ?? c.sig0;
  const S = VW.makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S.ns === 1, per = [L, L, L];
  const mu_s = (one ? VW.DECL.mHe : VW.DECL.mAtom) / 2, gbar = Math.sqrt(8 * c.T / (Math.PI * mu_s));
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.rule === 'rotP' ? c.sig0 * VW.DECL.sHi * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, p: c.p, Dmax, per, mem: new Map(), stamp: 0, gbar, Ds: c.Ds, sigE: { Ds: c.Ds, A0: c.A0, sLo: c.sLo } };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const flat = c.flatIn ?? (c.rule === 'enc');
  let fr = useF ? attr(c.form, S, c.eps, sA, c.rc, per, F, Tq, flat) : { U: 0, vir: 0 };
  const Qout = 0;
  const en = () => Li.energies(S);
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0; const tr = [];
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, E: 0, E2: 0, n: 0 };
  let vir0 = 0, t0 = 0, nC0 = 0, enc0 = [0, 0];
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U + Qout; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U + Qout - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; enc0 = [acc.nEnc, acc.sEnc]; }
    if (st >= c.warm && st % 10 === 0) { const e = en(), Et = (e.et + e.er + fr.U) / N; sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.E += Et; sum.E2 += Et * Et; sum.n++; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; if (!one) S.w[i] *= fw; } }
    if (useF) kick(S, F, Tq, 0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; VW.collideV(S, co, acc); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = attr(c.form, S, c.eps, sA, c.rc, per, F, Tq, flat); kick(S, F, Tq, 0.5 * dt); }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = L * L * L, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), P = Pkin + Pcol + Patt;
  const Em = sum.E / nw, Evar = sum.E2 / nw - Em * Em;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  const np = one ? 1 : 4, x = Math.pow(sA / c.rc, 3);
  return { kind, N, n: c.n, T0: c.T, eps: c.eps, form: c.form, rule: c.rule, sig0: c.sig0, sA, dt, T: Tm, Er: Erm, ratio: one ? null : Erm / (1.5 * Tm), Em, Evar, Um: sum.U / nw / N,
    Uuni: c.form === 'r2' ? -np * (2 * Math.PI / 3) * 0.5 * c.eps * c.n * c.rc * c.rc : -np * (2 * Math.PI / 3) * c.eps * sA ** 3 * (1 - x) ** 2 * c.n,
    P, Z: P / (c.n * Tm), Zcol: Pcol / (c.n * Tm), Zatt: Patt / (c.n * Tm), nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw),
    sigEncMean: acc.nEnc - enc0[0] > 0 ? (acc.sEnc - enc0[1]) / (acc.nEnc - enc0[0]) : null,
    eRel: (e1.et + e1.er + fr.U + Qout - E0) / Math.abs(E0), dEmax, mom: S.M * Math.hypot(px, py, pz), track: tr };
}

/* ───────── 2 体の式 ───────── */
/** (M) B(T)。form 'r2' は前の枝の B2M そのもの */
export function B2M6(T, o = {}) {
  if ((o.form ?? 'r6') === 'r2') return VW.B2M(T, o);
  const sig = o.sig ?? 1, eps = o.eps ?? EPS.r6, rc = o.rc ?? RC, nR = o.nR ?? 6000, x6 = Math.pow(sig / rc, 6); let s = 0;
  if (eps > 0 && rc > sig) { const h = (rc - sig) / nR; for (let i = 0; i <= nR; i++) { const r = sig + i * h, wgt = i === 0 || i === nR ? 0.5 : 1, u = -eps * (Math.pow(sig / r, 6) - x6); s += wgt * r * r * (1 - Math.exp(-u / T)) * h; } }
  return 2 * Math.PI * (sig * sig * sig / 3 + s);
}
/** (H) の向きの組の表(U は ε 1 の単位)。form 'r2' は前の枝の tableH そのもの */
export function tableH6(o = {}) {
  if ((o.form ?? 'r6') === 'r2') return VW.tableH(o);
  const sig = o.sig ?? 1, d = o.d ?? VW.DECL.d, rc = o.rc ?? RC, K = o.K ?? 4000, nR = o.nR ?? 240, Rmax = o.Rmax ?? (Math.max(rc, sig) + d), seed = o.seed ?? 1;
  const g = mkRnd(97531 + seed), dirs = [];
  for (let q = 0; q < K; q++) { const u = []; for (let t = 0; t < 2; t++) { let x = g.gauss(), y = g.gauss(), z = g.gauss(); const m = Math.hypot(x, y, z); u.push([x / m, y / m, z / m]); } dirs.push(u); }
  const Rs = [], wR = []; const h = Rmax / nR; for (let i = 0; i <= nR; i++) { Rs.push(i * h); wR.push((i === 0 || i === nR ? 0.5 : 1) * h); }
  const ov = new Uint8Array((nR + 1) * K), U = new Float64Array((nR + 1) * K), h2 = 0.5 * d, s2 = sig * sig, rc2 = rc * rc, x6 = Math.pow(sig / rc, 6);
  for (let i = 0; i <= nR; i++) { const Rz = Rs[i]; for (let q = 0; q < K; q++) { const [n1, n2] = dirs[q]; let over = false, u = 0;
    for (let sa = -1; sa <= 1 && !over; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { const dx = sb * h2 * n2[0] - sa * h2 * n1[0], dy = sb * h2 * n2[1] - sa * h2 * n1[1], dz = Rz + sb * h2 * n2[2] - sa * h2 * n1[2], r2 = dx * dx + dy * dy + dz * dz;
      if (r2 < s2) { over = true; break; } if (r2 < rc2) { const qq = s2 / r2; u += -(qq * qq * qq - x6); } }
    ov[i * K + q] = over ? 1 : 0; U[i * K + q] = u; } }
  return { Rs, wR, ov, U, K, sig, d, rc };
}
const mkRnd = (seed) => { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd()); return { rnd, gauss }; };
/** B = 0 の根(温度の対数で二分 —— 28 回) */
export function tB(Bf, lo = 0.01, hi = 2000, it = 28) { let a = Math.log(lo), b = Math.log(hi), fa = Bf(lo); if (fa * Bf(hi) > 0) return null;
  for (let k = 0; k < it; k++) { const m = 0.5 * (a + b), fm = Bf(Math.exp(m)); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return Math.exp(0.5 * (a + b)); }
/** 温度の逆数で等間隔の n 点([lo T_B, hi T_B]) */
export const tset = (TB, lo, hi, n = 8) => { const x0 = 1 / (lo * TB), x1 = 1 / (hi * TB); return Array.from({ length: n }, (_, i) => 1 / (x0 + (x1 - x0) * i / (n - 1))); };
/** 気体 1 つの当てはめ。range: [lo, hi](T_B の倍)か { fixed: [T…] } */
export function fitGas(Bf, range) {
  if (range.fixed) { const f = VW.fitBA(range.fixed, range.fixed.map(Bf)); return Object.assign(f, { Ts: range.fixed, TBroot: null }); }
  const TB = tB(Bf), Ts = tset(TB, range[0], range[1]), f = VW.fitBA(Ts, Ts.map(Bf)); return Object.assign(f, { Ts, TBroot: TB });
}
/** (U) 単位の対応 */
export function unitMap(fM, epsM) {
  const bAtom = LIT.He.b * 1e-3 / CONST.NA * 1e30, ell = Math.cbrt(bAtom / fM.b), TBHe = LIT.He.a / (LIT.He.b * CONST.R), tau = TBHe / (fM.a / fM.b);
  return { ell, tau, TBHe, TBH2: LIT.H2.a / (LIT.H2.b * CONST.R), volCm3mol: ell ** 3 * 1e-24 * CONST.NA, epsMK: epsM * tau };
}
/** (S) 同時に満たす点。o: { form, range, dAbs | dr, K, nR, seed, tgt, itR, itS, sLo, sHi, rLo, rHi } */
export function solve(o = {}) {
  const form = o.form ?? 'r6', epsM = o.epsM ?? EPS[form], K = o.K ?? 2000, nR = o.nR ?? 160, seed = o.seed ?? 3, tgt = o.tgt ?? TGT, range = o.range ?? RANGES.main;
  const mM = o.mM ?? fitGas((T) => B2M6(T, { form, eps: epsM }), range);
  const tabs = {}, tabOf = (s) => { const d = o.dAbs != null ? o.dAbs : o.dr * s, k = s.toFixed(6); if (!tabs[k]) tabs[k] = tableH6({ form, sig: s, d, K, nR, seed }); return tabs[k]; };
  const hFit = (s, r) => fitGas((T) => VW.B2H(T, tabOf(s), r * epsM), range);
  const rFor = (s) => { let lo = o.rLo ?? 0.05, hi = o.rHi ?? 20; for (let it = 0; it < (o.itR ?? 22); it++) { const m = Math.sqrt(lo * hi), f = hFit(s, m); if (f.a / mM.a > tgt.a) hi = m; else lo = m; } return Math.sqrt(lo * hi); };
  let lo = o.sLo ?? 0.4, hi = o.sHi ?? 1.4, best = null;
  for (let it = 0; it < (o.itS ?? 14); it++) { const s = 0.5 * (lo + hi), r = rFor(s), f = hFit(s, r); best = { s, r, d: o.dAbs != null ? o.dAbs : o.dr * s, dOverSig: (o.dAbs != null ? o.dAbs : o.dr * s) / s, bH: f.b, aH: f.a, bRatio: f.b / mM.b, aRatio: f.a / mM.a, abRatio: (f.a / f.b) / (mM.a / mM.b), res: f.res, TsH: f.Ts, TBH: f.TBroot }; if (f.b / mM.b > tgt.b) hi = s; else lo = s; }
  const tb = tabOf(best.s), halves = [1, 2].map((hf) => { const f = fitGas((T) => VW.B2H(T, tb, best.r * epsM, hf), range); return { bRatio: f.b / mM.b, aRatio: f.a / mM.a }; });
  return Object.assign(best, { form, epsM, K, nR, seed, tgt, range, mM: { b: mM.b, a: mM.a, TB: mM.TBroot, Ts: mM.Ts, res: mM.res }, halves });
}

/* ───────── 混ぜた箱((H) の分子と (M) の原子)—— 前の枝の simMix の写し + 引き合いの形 form(5 の列)─────────
 * 'r6' の対の σ_p は、その対の近づけない距離(H–H σ_H・M–M σ_M・違う種 σ_x —— 既定は足し算の平均・宣言)。ε_x = √(ε_H ε_M)(掛け算の平均 —— 宣言)。
 * 時間の列に、分子と原子の並進の温度を足した(4・5 番目)。form 'r2' で前の枝の simMix と bit で同じ(零試験 z6 —— 列の 0〜3 番目と Z・T)。 */
export function simMix6(cfg) {
  const c = Object.assign({ NH: 54, NM: 54, n: 0.02, T: 1, sH: 1, sM: 1, sX: null, d: VW.DECL.d, eH: 0.1, eM: 0.1, eX: null, rc: RC, form: 'r6', k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: VW.DECL.h, every: 1000, mHe: VW.DECL.mHe }, cfg);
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
        let fx, fy, fz;
        if (c.form === 'r2') { const r = Math.sqrt(r2), f = e / r2; fx = -f * dx / r; fy = -f * dy / r; fz = -f * dz / r; U += -e * (1 / r - irc); }
        else { const sp = sig[typ[A]][typ[B]], q = sp * sp / r2, s6 = q * q * q, f6 = 6 * e * s6 / r2; fx = -f6 * dx; fy = -f6 * dy; fz = -f6 * dz; U += -e * (s6 - Math.pow(sp / c.rc, 6)); }
        vir += Dx * fx + Dy * fy + Dz * fz;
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
    if (st % c.every === 0) { const e = en(); let tH = 0, tM = 0; for (let i = 0; i < N; i++) { let q = 0; for (let a = 0; a < 3; a++) q += 0.5 * Mi[i] * S.V[3 * i + a] ** 2; if (typ[i]) tM += q; else tH += q; }
      tr.push([+(st * dt).toFixed(4), e.T, e.er / Math.max(1, c.NH), fr.U / N, c.NH ? 2 * tH / (3 * c.NH) : 0, c.NM ? 2 * tM / (3 * c.NM) : 0]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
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
    form: c.form, P, Z: P / (c.n * Tm), Um: sum.U / nw / N, nColl: acc.nColl, eRel: (e1.et + e1.er + fr.U - E0) / Math.abs(E0), dEmax, mom: Math.hypot(px, py, pz), track: tr };
}

/* ───────── 零試験 ───────── */
export async function pureScenes() {
  const F = await import('./lib-w358ao-fit.mjs');
  const z = {}, same = (a, b) => JSON.stringify(a.track.map((q) => [q[0], q[1], q[2], q[3]])) === JSON.stringify(b.track.map((q) => [q[0], q[1], q[2], q[3]]));
  // z1: form 'r2' で前の枝の simV と bit で同じ((H)・(M)・ε 0.1)
  for (const kind of ['H', 'M']) { const cfg = { kind, N: 32, n: 0.04, eps: 0.1, T: 1, k: 1, steps: 2000, warm: 1000, every: 100, thUntil: 500, rule: 'const', thSep: kind === 'H' };
    const a = VW.simV(cfg), b = simW(Object.assign({ form: 'r2' }, cfg));
    z['z1' + kind] = { what: `前の形 'r2' に戻すと、前の枝の箱(simV)と bit で同じ —— ${kind}`, Z: [a.Z, b.Z], T: [a.T, b.T], nColl: [a.nColl, b.nColl], sameTrack: same(a, b), ok: same(a, b) && a.Z === b.Z && a.T === b.T && a.nColl === b.nColl && a.nColl > 30 }; }
  // z2: ε 0 で、'r6' の箱も前の枝の箱と bit で同じ(引き合いの口を通らない)
  for (const kind of ['H', 'M']) { const cfg = { kind, N: 32, n: 0.04, eps: 0, T: 1, k: 2, steps: 2000, warm: 1000, every: 100, thUntil: 500, rule: 'const' };
    const a = VW.simV(cfg), b = simW(Object.assign({ form: 'r6' }, cfg));
    z['z2' + kind] = { what: `ε 0 —— 'r6' の箱 = 前の枝の箱 —— ${kind}`, Z: [a.Z, b.Z], ok: same(a, b) && a.Z === b.Z && a.nColl === b.nColl }; }
  // z3: 2 体の式 —— 'r2' は前の枝と bit で同じ・ε 0 は 2π/3((M))と前の枝の (H) の b・高い温度の極み
  { const t2 = tableH6({ form: 'r2', sig: 1, d: 0.6, K: 200, nR: 60, seed: 1 }), t2r = VW.tableH({ sig: 1, d: 0.6, K: 200, nR: 60, seed: 1 }), t6 = tableH6({ sig: 1, d: 0.6, K: 200, nR: 60, seed: 1 });
    const bH2 = VW.B2H(1, t2, 0.1), bH2r = VW.B2H(1, t2r, 0.1), bH60 = VW.B2H(1, t6, 0), bH20 = VW.B2H(1, t2r, 0), bM2 = B2M6(1, { form: 'r2', eps: 0.1 }), bM2r = VW.B2M(1, { eps: 0.1 });
    const bM0 = B2M6(1, { eps: 0 }), x = 1 / 64, Thi = 1e4, bMhi = B2M6(Thi, { eps: 1 }), aHi = (2 * Math.PI / 3 - bMhi) * Thi, aShift = (2 * Math.PI / 3) * (1 - x) ** 2, aTrunc = (2 * Math.PI / 3) * (1 - x);
    z.z3 = { what: "2 体の式 —— 'r2' は前の枝と bit で同じ・ε 0 は 2π/3 と前の枝の (H) と同じ・高い温度の極み a = 2πεσ³(1 − x)²/3", bH2, bH2r, bH60, bH20, bM2, bM2r, bM0, aHi, aShift, aTrunc,
      ok: bH2 === bH2r && bM2 === bM2r && bH60 === bH20 && Math.abs(bM0 - 2 * Math.PI / 3) < 1e-12 && Math.abs(aHi - aShift) / aShift < 2e-3 }; }
  // z4: 解き方 —— 'r2'・当てる温度を前の枝の 6 点に固めると、前の枝の解(K 2000)と bit で同じ
  { const u = F.unitMap(F.fitM()), dAbs = F.LIT.bondH2 / u.ell, p = F.solvePoint({ dAbs, K: 2000, nR: 160, seed: 3 }), q = solve({ form: 'r2', range: { fixed: F.TFIT }, dAbs, K: 2000, nR: 160, seed: 3 });
    z.z4 = { what: "解き方 —— 'r2'・前の枝の 6 点の温度で、前の枝の解と bit で同じ", s: [p.s, q.s], r: [p.r, q.r], ok: p.s === q.s && p.r === q.r && p.bRatio === q.bRatio }; }
  // z5: 'r6' の箱の帳簿((H)・(M)・ε 1)
  for (const kind of ['H', 'M']) { const T = kind === 'H' ? 4 : 1.2, r = simW({ kind, N: 32, n: 0.04, eps: 1, sig0: kind === 'H' ? 0.8 : 1, T, k: 1, steps: 3000, warm: 1500, thUntil: 500, dt: dtRule(T, kind === 'H' ? 1 : 4) });
    z['z5' + kind] = { what: `'r6' の箱 —— 帳簿(${kind})`, dEmax: r.dEmax, mom: r.mom, nColl: r.nColl, ok: r.dEmax < 2e-3 && r.mom < 1e-10 && r.nColl > 30 }; }
  // z6: 混ぜた箱 —— form 'r2' で前の枝の simMix と bit で同じ・'r6' の帳簿
  { const cfg = { NH: 16, NM: 16, n: 0.04, T: 1, k: 2, steps: 3000, warm: 1500, thUntil: 500, every: 100 };
    const a = F.simMix(cfg), b = simMix6(Object.assign({ form: 'r2' }, cfg)), c6 = simMix6({ NH: 16, NM: 16, n: 0.04, T: 2, k: 2, steps: 3000, warm: 1500, thUntil: 500, sH: 0.89, eH: 3.2, eM: 1, d: 0.3, dt: 0.006 });
    const sm = JSON.stringify(a.track.map((q) => [q[0], q[1], q[2], q[3]])) === JSON.stringify(b.track.map((q) => [q[0], q[1], q[2], q[3]]));
    z.z6 = { what: "混ぜた箱 —— 'r2' で前の枝と bit で同じ・'r6' の帳簿", Z: [a.Z, b.Z], sameTrack: sm, dEmax6: c6.dEmax, mom6: c6.mom, ok: sm && a.Z === b.Z && a.T === b.T && c6.dEmax < 5e-3 && c6.mom < 1e-9 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
