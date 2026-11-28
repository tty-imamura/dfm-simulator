// 第358便aq(前倒し —— 論文 5 の探索の第 30 ラウンドの版): **近づけない距離を「スピンの速さ ÷ 近づく速さ」で決める形を、分子の重心どうしの相対の速さで決める**
//   原仮定者の文(2026-11-27)「気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する」
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」
//   原仮定者の回答(2026-11-27)「「熱」と「温度」は測り方が違う。熱はエネルギーであり、「スピン＝熱」では運動エネルギーでもある。温度は密度が関係し、熱がどの方向に流れるのかを決める」
//   前の枝の lib(tests/lib-w358an-vdw.mjs・tests/lib-w358ap-r6.mjs ほか)を import して口を借り、本文は変えない。診断だけ —— アプリ・エンジン・既存の lib と正本は変えない。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた —— どれも「候補」の置き方)
// (R) 近づけない距離の決まり(仮説の側の形): σ = A_X (u_X ÷ g) ln(D_s ÷ σ) の根(前の枝の 'enc' の根の形・D_s 2.5)。
//       g = 近づく速さ・u_X = スピンの速さの尺度・A_X = κ R_X(質量の入れ方 (イ) —— 同じ種の A は質量に依らず、スピンの半径 R_X に比例)。
//       置く数は 2 つ: κ(決まりの強さ —— 2 つの気体で共通)と ρ = R_H ÷ R_He(R_He = 1)。引き合いの強さ 2 つは、主の列の解のまま。
//       u_X = √(8 T_s ÷ (π μ_X))・μ_X = 原子の対の換算質量(H 0.5・M 2 —— 前の枝の 'enc' の ḡ と同じ置き方。替えるのは g だけ)。
//       T_s(スピンの温度の尺度 —— スピンの速さ ∝ √T_s):
//         (S1) T_s = T(スピンのエネルギー = X × 温度 —— 「スピン = 熱」の主の読み)/(S0) T_s = T_B,X(T_B で S1 と同じ値に固定)/(Sq) T_s = T_B,X (T ÷ T_B,X)^½(スピンの速さ ∝ T^¼)。
//       下の端 sLo_X = 0.5 × σ_X(g = u_X)(A_X だけで決まる —— 温度に依らない)・上の端 D_s。
// (C) 重心で決める形 'cm'(この枝の主): (H) は分子と分子の出会い 1 つに σ を 1 つ(端の粒の 4 つの対に共通)。
//       出会いの始め = 重心どうしの距離が D_enc = D_s + (d_A + d_B)/2 の内へ入った步(半步の運動の後・返しの前)。そのときの g = |V_B − V_A|(重心の相対の速さ —— 回転の分を入れない)で σ を決めて覚える。
//       出会いの終わり = 重心どうしの距離が D_enc の外に在る步の終わりに忘れる。出会いの間は σ を変えない。(M) は重心 = 原子なので、前の枝の 'enc' と同じ(零試験で bit で同じ)。
//     比べる列 'cmE': g の代わりに対のエネルギー E_p = ½ μ_cm g² + E_rot,A + E_rot,B + U_AB から g_E = √(2 E_p ÷ μ_cm) で σ を決める(孤立の対では、出会いの入りと出で同じ値 —— 時を逆にする試験の比べ)。
//     比べる列 'enc'(前の枝): 端の粒の対ごとに、端の粒の相対の速さ(回転の分を含む)で決める。
// (K) 出会いの率からの 2 つの粒の式(引き合い 0 —— σ が速さに依るときは、配置の積分ではなく、ビリアルの押しの率から):
//       B₀ = (1 ÷ (6T)) ⟨g⟩_f ⟨π b_max² W⟩_流束(W = 1 回の出会いの Σ (R_B − R_A)·ê J —— 返しのビリアル・b_max = σ(g) + (d_A + d_B)/2・g は流束の重み g³ e^{−μ g²/2T})。
//       (M): W の平均が閉じて B₀ = (2π ÷ 9) μ ⟨g² σ(g)³⟩ ÷ T(前の枝の式 —— 'cm' の (M) はこれ)。
//       (H): 閉じない(回転と並進のやり取り)→ 数値の積分(孤立の 2 分子の出会いを、向き・回転・当たりの位置を引いて、細かい刻みで回す)。σ 定数で配置の積分(前の枝の表)と同じに成ること(零試験)。
//       近い形(確かめのため): B₀ ≈ ⟨w(g) B₀^const(σ(g))⟩_f・w = μ g² ÷ (3T)(σ³ の重みを、配置の B₀ に置き換えた形)。
//     引き合いの入った B(T) の近い形(宣言 —— 確かめは箱で): B(T) ≈ B_主(T) + [B₀(T) − B₀^主](引き合いの分は、主の列 σ 定数の 2 つの粒の式のまま)。
// (F) 合わせ(置く数 2 つ): T = T_B,X(主の列の、各気体の B = 0 の温度)の 1 点で、B₀_M(κ) = 2π/3(主の列の (M) の近づけない体積の分 —— σ 1)・
//       B₀_H(κρ) = B₀^主_H(主の列の (H) σ_H = s・d の引き合い 0 の B)。κ は (M) の式で、ρ は (H) の数値の積分(種を固めた同じ標本)で解く(二分)。箱の数を見て直さない。
export const LIB_VERSION = 'w358aq-enc-lib-1';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';
import * as H from './lib-w358h-diatom2.mjs';

export const DS = VW.DECL.Ds;
export const SPIN = Object.freeze({ S1: 0.5, S0: 0, Sq: 0.25 });
export const MU = Object.freeze({ H: VW.DECL.mAtom / 2, M: VW.DECL.mHe / 2 });
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const mkRnd = (seed) => { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd()); return { rnd, gauss }; };

/* ───────── 決まり ───────── */
/** スピンの速さの尺度 u_X(T)。spin: 'S1'|'S0'|'Sq'。TB: その気体の T_B(S0・Sq の固定点) */
export function uSpin(kind, T, spin = 'S1', TB = 1) { const q = SPIN[spin]; const Ts = q === 0.5 ? T : TB * Math.pow(T / TB, 2 * q); return Math.sqrt(8 * Ts / (Math.PI * MU[kind])); }
/** σ_X(g = u)の根(A だけで決まる)—— 下の端の物差し */
export function sigRef(A, Ds = DS) { return VW.sigEnc(1, 1, { Ds, A0: A, sLo: 1e-9 }); }
/** 決まりの σ(g) */
export function sigOf(g, A, u, Ds = DS, sLo = null) { return VW.sigEnc(g, u, { Ds, A0: A, sLo: sLo ?? 0.5 * sigRef(A, Ds) }); }

/* ───────── 返し(一般の形 —— 1 つの種の箱・混ぜた箱・孤立の対)─────────
 * S: 1 つの種(VW.makeGas の状態)か、typ(0 = (H)・1 = (M))・Mi・Ii を持つ状態。
 * o: { rule 'const'|'cm'|'cmE', sig0(const)・Dmax・per・mem・stamp・sigFn(tA, tB, g) → σ・eps(cmE の U)・rc }
 * 'const' と、(M) の 'cm' は、前の枝の collideV と同じ式・同じ順(零試験 q4・q5 で bit で同じ)。 */
export function collideG(S, o, acc) {
  const { N, R, V: Vv, n, w } = S, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const mixed = !!S.typ, rule = o.rule, Dmax = o.Dmax, dH = S.d;
  const isM = (A) => (mixed ? S.typ[A] === 1 : S.ns === 1), mOf = (A) => (mixed ? S.Mi[A] : S.M), iOf = (A) => (mixed ? S.Ii[A] : S.I), dOf = (A) => (isM(A) ? 0 : dH), tOf = (A) => (isM(A) ? 1 : 0);
  const dMax = mixed ? dH : S.ns === 1 ? 0 : dH, cut2 = (Dmax + dMax) * (Dmax + dMax);
  const pairs = H.cellPairs(R, N, per, Math.max(Dmax + dMax, 1.0)), nP = pairs.length, cm = rule === 'cm' || rule === 'cmE';
  for (let p = 0; p < nP; p++) {
    const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    const R2 = Dx * Dx + Dy * Dy + Dz * Dz;
    if (R2 > cut2) continue;
    const oneA = isM(A), oneB = isM(B), MA = mOf(A), MB = mOf(B), IA = iOf(A), IB = iOf(B), hA = 0.5 * dOf(A), hB = 0.5 * dOf(B);
    let sgPair = o.sig0;
    if (cm) {
      const De = Dmax + hA + hB; if (!(R2 < De * De)) continue;
      const key = A * N + B; let q = o.mem.get(key);
      if (q === undefined) { const gx = Vv[3 * B] - Vv[3 * A], gy = Vv[3 * B + 1] - Vv[3 * A + 1], gz = Vv[3 * B + 2] - Vv[3 * A + 2]; let g = Math.sqrt(gx * gx + gy * gy + gz * gz);
        if (rule === 'cmE') { const mu = MA * MB / (MA + MB); let E = 0.5 * mu * g * g; if (!oneA) E += 0.5 * IA * (w[3 * A] ** 2 + w[3 * A + 1] ** 2 + w[3 * A + 2] ** 2); if (!oneB) E += 0.5 * IB * (w[3 * B] ** 2 + w[3 * B + 1] ** 2 + w[3 * B + 2] ** 2); if (o.eps > 0) E += pairU(S, A, B, Dx, Dy, Dz, o.epsOf ? o.epsOf(tOf(A), tOf(B)) : o.eps, o.rc); g = Math.sqrt(Math.max(0, 2 * E / mu)); }
        q = { s: o.sigFn(tOf(A), tOf(B), g), t: o.stamp }; o.mem.set(key, q); acc.nEnc++; acc.sEnc += q.s; } else q.t = o.stamp;
      sgPair = q.s;
    }
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      if ((oneA && sa > 0) || (oneB && sb > 0)) continue;
      const ra = oneA ? [0, 0, 0] : [sa * hA * n[3 * A], sa * hA * n[3 * A + 1], sa * hA * n[3 * A + 2]], rb = oneB ? [0, 0, 0] : [sb * hB * n[3 * B], sb * hB * n[3 * B + 1], sb * hB * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = oneA ? [0, 0, 0] : cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = oneB ? [0, 0, 0] : cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2);
      if (!(r < sgPair)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / MA, kB = 1 / MB; if (!oneA) { const ca = cr(ra, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / IA; } if (!oneB) { const cb = cr(rb, [ex, ey, ez]); kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / IB; }
      const k = kA + kB, gn = gr / r, J = -2 * gn / k;
      Vv[3 * A] -= J * ex / MA; Vv[3 * A + 1] -= J * ey / MA; Vv[3 * A + 2] -= J * ez / MA;
      Vv[3 * B] += J * ex / MB; Vv[3 * B + 1] += J * ey / MB; Vv[3 * B + 2] += J * ez / MB;
      if (!oneA) { w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / IA; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / IA; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / IA; }
      if (!oneB) { w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / IB; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / IB; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / IB; }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
    }
  }
  if (cm) for (const [kk, q] of o.mem) if (q.t !== o.stamp) o.mem.delete(kk);
}
/** 対の位置のエネルギー('r2' の形 —— 端の粒の対の和) */
function pairU(S, A, B, Dx, Dy, Dz, eps, rc) {
  const mixed = !!S.typ, isM = (X) => (mixed ? S.typ[X] === 1 : S.ns === 1), hA = isM(A) ? 0 : 0.5 * S.d, hB = isM(B) ? 0 : 0.5 * S.d, n = S.n; let U = 0;
  for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { if ((isM(A) && sa > 0) || (isM(B) && sb > 0)) continue;
    const dx = Dx + sb * hB * n[3 * B] - sa * hA * n[3 * A], dy = Dy + sb * hB * n[3 * B + 1] - sa * hA * n[3 * A + 1], dz = Dz + sb * hB * n[3 * B + 2] - sa * hA * n[3 * A + 2], r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (r < rc && r > 0) U += -eps * (1 / r - 1 / rc); }
  return U;
}
/** 引き合い('r2' —— 一般の状態。ε は型の対ごと) */
export function forceG(S, epsOf, rc, per, F, Tq) {
  const { N, R, n } = S, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)), rc2 = rc * rc, irc = 1 / rc, cutC = (rc + S.d) * (rc + S.d); F.fill(0); Tq.fill(0);
  let U = 0, vir = 0;
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cutC) continue;
    const tA = S.typ[A], tB = S.typ[B], e = epsOf(tA, tB); if (!(e > 0)) continue;
    const hA = tA ? 0 : 0.5 * S.d, hB = tB ? 0 : 0.5 * S.d;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { if ((tA && sa > 0) || (tB && sb > 0)) continue;
      const rax = sa * hA * n[3 * A], ray = sa * hA * n[3 * A + 1], raz = sa * hA * n[3 * A + 2], rbx = sb * hB * n[3 * B], rby = sb * hB * n[3 * B + 1], rbz = sb * hB * n[3 * B + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = e / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r; U += -e * (1 / r - irc); vir += Dx * fx + Dy * fy + Dz * fz;
      F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      Tq[3 * B] += rby * fz - rbz * fy; Tq[3 * B + 1] += rbz * fx - rbx * fz; Tq[3 * B + 2] += rbx * fy - rby * fx; Tq[3 * A] -= ray * fz - raz * fy; Tq[3 * A + 1] -= raz * fx - rax * fz; Tq[3 * A + 2] -= rax * fy - ray * fx; } }
  return { U, vir };
}
const energiesG = (S) => { let et = 0, er = 0; for (let j = 0; j < 3 * S.N; j++) { const i = (j / 3) | 0; et += 0.5 * S.Mi[i] * S.V[j] * S.V[j]; if (!S.typ[i]) er += 0.5 * S.Ii[i] * S.w[j] * S.w[j]; } return { et, er }; };

/* ───────── 箱(1 つの種・周期)—— 前の枝の simW の写し(引き合いは 'r2' / 'r6')+ 返しの口を collideG に ───────── */
export function simE(cfg) {
  const c = Object.assign({ kind: 'H', N: 108, n: 0.01, T: 1, eps: 0.1, rc: P.RC, sig0: 1, sA: null, form: 'r2', rule: 'const', k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: 0.01, every: 500,
    d: VW.DECL.d, Ds: DS, A: null, spin: 'S1', TB: 1, sLo: null, thSep: false, useVW: false }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), dt = c.dt, kind = c.kind, sA = c.sA ?? c.sig0;
  const S = VW.makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S.ns === 1, per = [L, L, L];
  const u = uSpin(kind, c.T, c.spin, c.TB), A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * sigRef(A, c.Ds);
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, Dmax, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, sigFn: (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }),
    // 前の枝の 'enc'(useVW —— VW.collideV)のための口
    p: 0, gbar: u, Ds: c.Ds, sigE: { Ds: c.Ds, A0: A, sLo } };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const attr = () => (c.form === 'r2' ? VW.attractV(S, c.eps, c.rc, per, F, Tq) : P.attract6(S, c.eps, sA, c.rc, per, F, Tq, c.rule !== 'const'));
  const kick = (hh) => { const { M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } };
  const coll = c.useVW || c.rule === 'enc' ? () => VW.collideV(S, co, acc) : () => collideG(S, co, acc);
  let fr = useF ? attr() : { U: 0, vir: 0 };
  const en = () => Li.energies(S);
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0; const tr = [];
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, E: 0, E2: 0, n: 0 };
  let vir0 = 0, t0 = 0, nC0 = 0, enc0 = [0, 0];
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; enc0 = [acc.nEnc, acc.sEnc]; }
    if (st >= c.warm && st % 10 === 0) { const e = en(), Et = (e.et + e.er + fr.U) / N; sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.E += Et; sum.E2 += Et * Et; sum.n++; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; if (!one) S.w[i] *= fw; } }
    if (useF) kick(0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; coll(); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = attr(); kick(0.5 * dt); }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = L * L * L, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), Pt = Pkin + Pcol + Patt;
  const Em = sum.E / nw, Evar = sum.E2 / nw - Em * Em;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  return { kind, N, n: c.n, T0: c.T, eps: c.eps, form: c.form, rule: c.rule, spin: c.spin, A, u, sig0: c.sig0, dt, T: Tm, Er: Erm, ratio: one ? null : Erm / (1.5 * Tm), Em, Evar, Um: sum.U / nw / N,
    P: Pt, Z: Pt / (c.n * Tm), Zcol: Pcol / (c.n * Tm), Zatt: Patt / (c.n * Tm), nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw),
    sigEncMean: acc.nEnc - enc0[0] > 0 ? (acc.sEnc - enc0[1]) / (acc.nEnc - enc0[0]) : null, nEncW: acc.nEnc - enc0[0],
    eRel: (e1.et + e1.er + fr.U - E0) / Math.abs(E0), dEmax, mom: S.M * Math.hypot(px, py, pz), track: tr };
}

/* ───────── 壁(仮説の側の形)—— 前の枝の simV の 'slab' の道の写し + 壁の返しの距離 σ_w を、同じ決まりで ─────────
 * (W) 壁 = スピンする重い源の面(x = 0・L_x —— 壁の粒は置かない)。分子の重心が面から D_s + d/2 の内へ入った步で、σ_w = σ(g)・g = |V|(重心の、壁に対する速さ)・
 *     A_w = 気体の A_X(壁の原子の大きさを気体の原子と同じに置く —— 宣言)・u_w = u_X(T_w)(壁のスピン = 壁の温度 —— S1)。外へ出た步で忘れる。
 *     返し: 端の粒が面から σ_w の内で、面へ向かうとき鏡(前の枝の 'mirror' の力積)。wall 'const' は σ_w = sigW の定数(前の枝の形)。
 *     壁で測った押し = 受けた x の力積 ÷ (2 L² t)。中ほどの密度 n_mid(x の真ん中の 1/3)。覚えた σ_w の平均。 */
export function simWallE(cfg) {
  const c = Object.assign({ kind: 'M', N: 108, n: 0.02, L: 10, T: 1, Tw: null, eps: 0.1, rc: P.RC, sig0: 1, rule: 'cm', wallRule: 'cm', sigW: 1, k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: 0.01, every: 1000, d: VW.DECL.d, Ds: DS, A: null, sLo: null, spin: 'S1', TB: 1, margin: 1.2 }, cfg);
  const N = c.N, L = c.L, Lx = N / (c.n * L * L), dt = c.dt, kind = c.kind, Tw = c.Tw ?? c.T;
  const S = VW.makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx, margin: c.margin + 0.5 * c.d });
  const one = S.ns === 1, h2 = 0.5 * S.d, per = [Infinity, L, L];
  const u = uSpin(kind, c.T, c.spin, c.TB), uW = uSpin(kind, Tw, c.spin, c.TB), A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * sigRef(A, c.Ds);
  const co = { rule: c.rule, sig0: c.sig0, Dmax: (c.rule === 'const' ? c.sig0 : c.Ds) * 1.0000001, per, mem: new Map(), stamp: 0, sigFn: (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const kick = (hh) => { const { M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } };
  let fr = useF ? VW.attractV(S, c.eps, c.rc, per, F, Tq) : { U: 0, vir: 0 };
  const memW = [new Map(), new Map()], De = c.Ds + h2; let nWenc = 0, sWsum = 0, impL = 0, impR = 0, nWall = 0;
  const uEnd = (A2, ra) => { if (one) return [S.V[3 * A2], S.V[3 * A2 + 1], S.V[3 * A2 + 2]]; const q = cr([S.w[3 * A2], S.w[3 * A2 + 1], S.w[3 * A2 + 2]], ra); return [S.V[3 * A2] + q[0], S.V[3 * A2 + 1] + q[1], S.V[3 * A2 + 2] + q[2]]; };
  const impulse = (A2, ra, j) => { for (let q = 0; q < 3; q++) S.V[3 * A2 + q] += j[q] / S.M; if (!one) { const z = cr(ra, j); for (let q = 0; q < 3; q++) S.w[3 * A2 + q] += z[q] / S.I; } };
  const walls = (st) => { for (let A2 = 0; A2 < N; A2++) { const x = S.R[3 * A2];
    for (let side = 0; side < 2; side++) { const dist = side === 0 ? x : Lx - x; let sw = c.sigW;
      if (c.wallRule === 'cm') { const m = memW[side]; if (dist < De) { let q = m.get(A2); if (q === undefined) { const g = Math.hypot(S.V[3 * A2], S.V[3 * A2 + 1], S.V[3 * A2 + 2]); q = { s: VW.sigEnc(g, uW, { Ds: c.Ds, A0: A, sLo }), t: st }; m.set(A2, q); nWenc++; sWsum += q.s; } else q.t = st; sw = q.s; } else { m.delete(A2); continue; } }
      const sx = side === 0 ? 1 : -1;
      for (let sa = -1; sa <= 1; sa += 2) { if (one && sa > 0) continue; const ra = one ? [0, 0, 0] : [sa * h2 * S.n[3 * A2], sa * h2 * S.n[3 * A2 + 1], sa * h2 * S.n[3 * A2 + 2]], xa = x + ra[0], da = side === 0 ? xa : Lx - xa;
        if (!(da < sw)) continue; const uu = uEnd(A2, ra), un = -uu[0] * sx; if (!(un > 0)) continue;
        let kk = 1 / S.M; if (!one) { const z = cr(ra, [sx, 0, 0]); kk += (z[0] ** 2 + z[1] ** 2 + z[2] ** 2) / S.I; }
        const vx0 = S.V[3 * A2]; impulse(A2, ra, [sx * 2 * un / kk, 0, 0]); const Px = S.M * (S.V[3 * A2] - vx0); if (side === 0) impL += Px; else impR += -Px; nWall++; } } } };
  const en = () => Li.energies(S);
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0;
  const sum = { T: 0, Er: 0, n: 0, nMid: 0 }; let t0 = 0, imp0 = [0, 0], wenc0 = [0, 0];
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U; dEmax = 0; }
    if (st % c.every === 0 && st >= c.thUntil) { const e = en(); dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { t0 = st * dt; imp0 = [impL, impR]; wenc0 = [nWenc, sWsum]; }
    if (st >= c.warm && st % 10 === 0) { const e = en(); sum.T += e.T; sum.Er += e.Er; sum.n++; let cm = 0; for (let A2 = 0; A2 < N; A2++) { const x = S.R[3 * A2]; if (x > Lx / 3 && x < 2 * Lx / 3) cm++; } sum.nMid += cm; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; if (!one) S.w[i] *= fw; } }
    if (useF) kick(0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; collideG(S, co, acc); walls(st); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = VW.attractV(S, c.eps, c.rc, per, F, Tq); kick(0.5 * dt); }
  }
  const nw = sum.n, Tm = sum.T / nw, tw = c.steps * dt - t0, A2r = L * L, Pw = [(impL - imp0[0]) / (A2r * tw), (impR - imp0[1]) / (A2r * tw)], nMid = sum.nMid / nw / (Lx / 3 * A2r);
  const sigWmean = nWenc - wenc0[0] > 0 ? (sWsum - wenc0[1]) / (nWenc - wenc0[0]) : c.sigW;
  return { kind, N, n: c.n, Lx, L, T0: c.T, Tw, wallRule: c.wallRule, rule: c.rule, spin: c.spin, A, u, uW, T: Tm, Er: sum.Er / nw, ratio: one ? null : (sum.Er / nw) / (1.5 * Tm), Pw, PwMean: 0.5 * (Pw[0] + Pw[1]), nMid, nRaw: N / (Lx * A2r), sigWmean, nWall, nColl: acc.nColl, sigPair: acc.nEnc > 0 ? acc.sEnc / acc.nEnc : null, dEmax };
}

/* ───────── 一般の状態(混ぜた箱・孤立の対)───────── */
export function makeMixed(types, o = {}) {
  const N = types.length, d = o.d ?? VW.DECL.d, mA = VW.DECL.mAtom, mHe = o.mHe ?? VW.DECL.mHe, I0 = 0.5 * mA * d * d;
  const S = { N, d, R: new Float64Array(3 * N), V: new Float64Array(3 * N), n: new Float64Array(3 * N), w: new Float64Array(3 * N), typ: Uint8Array.from(types), Mi: new Float64Array(N), Ii: new Float64Array(N) };
  for (let i = 0; i < N; i++) { S.Mi[i] = types[i] ? mHe : 2 * mA; S.Ii[i] = types[i] ? 0 : I0; S.n[3 * i + 2] = 1; }
  return S;
}
/** 一般の状態を、刻み h で 1 步(半步の蹴り → 半步の運動 → 返し → 半步の運動 → 力 → 半步の蹴り) */
function stepG(S, co, acc, h, fo, st) {
  const N = S.N, kickG = (hh) => { for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) { S.V[3 * i + a] += hh * fo.F[3 * i + a] / S.Mi[i]; if (!S.typ[i]) S.w[3 * i + a] += hh * fo.Tq[3 * i + a] / S.Ii[i]; } };
  if (fo.on) kickG(0.5 * h);
  Li.freeMove(S, 0.5 * h); Li.wrap(S, co.per); co.stamp = st; collideG(S, co, acc); Li.freeMove(S, 0.5 * h); Li.wrap(S, co.per);
  if (fo.on) { fo.r = forceG(S, fo.epsOf, fo.rc, co.per, fo.F, fo.Tq); kickG(0.5 * h); }
}

/* ───────── 混ぜた箱((H) + (M)・'cm')─────────
 * 違う種の対の σ(足した宣言 —— 決まりから): 同じ種で A_X u_X = κ R_X (4/√π) √(T/m_X)(上の (R) の書き直し)。(イ) の受け手 i・源 j の形(前の枝の質量の入れ方の式)
 *   (A u)_{i←j} = κ (4/√π) √(m_j T) R_i² ÷ (R_j m_i) を、2 つの向きで平均した (A u)_x の根(cross 'rule')。比べ cross 'am' = ½(σ_HH(g) + σ_MM(g))(同じ g で —— 足し算の平均)。
 *   g は重心どうしの相対の速さ(H₂ 2・He 4)。引き合い ε_x = √(ε_H ε_M)(前の枝の宣言)。 */
export function crossAu(T, kappa, rho, mH = VW.DECL.mAtom, mM = VW.DECL.mHe) { const c0 = kappa * 4 / Math.sqrt(Math.PI), RH = rho, RM = 1;
  const HfromM = c0 * Math.sqrt(mM * T) * RH * RH / (RM * mH), MfromH = c0 * Math.sqrt(mH * T) * RM * RM / (RH * mM);
  return { HfromM, MfromH, mean: 0.5 * (HfromM + MfromH), HH: c0 * RH * Math.sqrt(T / mH), MM: c0 * RM * Math.sqrt(T / mM) }; }
export function simMixE(cfg) {
  const c = Object.assign({ NH: 54, NM: 54, n: 0.02, T: 1, d: 0.28, eH: 0.18, eM: 0.1, rc: P.RC, k: 0, steps: 30000, warm: 10000, thUntil: 4000, dt: 0.008, every: 1000, kappa: 1.28, AH: 0.69, sLoH: 0.4, sLoM: 0.54, cross: 'rule', Ds: DS }, cfg);
  const N = c.NH + c.NM, L = Math.cbrt(N / c.n), per = [L, L, L], S0 = Li.makeState(N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k });
  const typ = []; for (let i = 0; i < N; i++) typ.push(Math.floor((i + 1) * c.NM / N) > Math.floor(i * c.NM / N) ? 1 : 0);
  const S = makeMixed(typ, { d: c.d }); S.R.set(S0.R); S.V.set(S0.V); S.n.set(S0.n); S.w.set(S0.w);
  { const f = Math.sqrt(2 / VW.DECL.mHe); for (let i = 0; i < N; i++) if (typ[i]) for (let q = 0; q < 3; q++) { S.V[3 * i + q] *= f; S.w[3 * i + q] = 0; }
    const Pm = [0, 0, 0]; let Mt = 0; for (let i = 0; i < N; i++) { Mt += S.Mi[i]; for (let q = 0; q < 3; q++) Pm[q] += S.Mi[i] * S.V[3 * i + q]; } for (let i = 0; i < N; i++) for (let q = 0; q < 3; q++) S.V[3 * i + q] -= Pm[q] / Mt; }
  const uH = uSpin('H', c.T), uM = uSpin('M', c.T), rho = c.AH / c.kappa, au = crossAu(c.T, c.kappa, rho), sLoX = 0.5 * (c.sLoH + c.sLoM);
  const sHH = (g) => VW.sigEnc(g, uH, { Ds: c.Ds, A0: c.AH, sLo: c.sLoH }), sMM = (g) => VW.sigEnc(g, uM, { Ds: c.Ds, A0: c.kappa, sLo: c.sLoM });
  const sX = c.cross === 'am' ? (g) => 0.5 * (sHH(g) + sMM(g)) : (g) => VW.sigEnc(g, 1, { Ds: c.Ds, A0: au.mean, sLo: sLoX });
  const stat = [[0, 0], [0, 0], [0, 0]];   // HH・MM・HM の覚えた σ の和と数
  const sigFn = (ta, tb, g) => { const s = ta === tb ? (ta ? sMM(g) : sHH(g)) : sX(g), j = ta === tb ? (ta ? 1 : 0) : 2; stat[j][0] += s; stat[j][1]++; return s; };
  const epsOf = (ta, tb) => (ta === tb ? (ta ? c.eM : c.eH) : Math.sqrt(c.eH * c.eM));
  const co = { rule: 'cm', Dmax: c.Ds * 1.0000001, per, mem: new Map(), stamp: 0, sigFn };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0 }, fo = { on: true, F: new Float64Array(3 * N), Tq: new Float64Array(3 * N), epsOf, rc: c.rc, r: null };
  fo.r = forceG(S, epsOf, c.rc, per, fo.F, fo.Tq);
  const tr = (() => { let tH = 0, tM = 0, er = 0; for (let i = 0; i < N; i++) { let q = 0; for (let z = 0; z < 3; z++) q += 0.5 * S.Mi[i] * S.V[3 * i + z] ** 2; if (typ[i]) tM += q; else { tH += q; for (let z = 0; z < 3; z++) er += 0.5 * S.Ii[i] * S.w[3 * i + z] ** 2; } } return { TH: 2 * tH / (3 * c.NH), TM: 2 * tM / (3 * c.NM), Er: er / c.NH, T: 2 * (tH + tM) / (3 * N), Etot: tH + tM + er }; });
  let E0 = tr().Etot + fo.r.U, dEmax = 0; const sum = { T: 0, TH: 0, TM: 0, Er: 0, Fv: 0, n: 0 }, blocks = []; let vir0 = 0, t0 = 0, st0 = [];
  for (let st = 0; st <= c.steps; st++) {
    if (st === c.thUntil) { E0 = tr().Etot + fo.r.U; dEmax = 0; }
    if (st % c.every === 0 && st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(tr().Etot + fo.r.U - E0) / Math.abs(E0));
    if (st === c.warm) { vir0 = acc.vir; t0 = st * c.dt; st0 = stat.map((q) => q.slice()); }
    if (st >= c.warm && st % 10 === 0) { const e = tr(); sum.T += e.T; sum.TH += e.TH; sum.TM += e.TM; sum.Er += e.Er; sum.Fv += fo.r.vir; sum.n++; if (st % 4000 === 0) blocks.push(e.TH / e.TM); }
    if (st === c.steps) break;
    if (st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = tr(), f = Math.sqrt(c.T / e.T), fw = e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let j = 0; j < 3 * N; j++) { S.V[j] *= f; S.w[j] *= fw; } }
    stepG(S, co, acc, c.dt, fo, st);
  }
  const nw = sum.n, Tm = sum.T / nw, V = L ** 3, tw = c.steps * c.dt - t0, Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), Pt = Pkin + Pcol + Patt;
  const sig = stat.map((q, j) => (q[1] - st0[j][1] > 0 ? (q[0] - st0[j][0]) / (q[1] - st0[j][1]) : null));
  return { NH: c.NH, NM: c.NM, n: c.n, T0: c.T, cross: c.cross, T: Tm, TH: sum.TH / nw, TM: sum.TM / nw, THoverTM: (sum.TH / nw) / (sum.TM / nw), Er: sum.Er / nw, ratio: (sum.Er / nw) / (1.5 * sum.TH / nw), P: Pt, Z: Pt / (c.n * Tm), sigHH: sig[0], sigMM: sig[1], sigHM: sig[2], au, dEmax, blocks };
}

/* ───────── 時を逆にする試験(孤立の対)───────── */
/** pair: [tA, tB](0 = H・1 = M)。前へ N 步 → 速度と角速度を逆に(覚えは持ち越す)→ N 步 → 始めの位置・向きからの外れの最大 */
export function pairRev(cfg) {
  const c = Object.assign({ pair: [0, 0], rule: 'cm', eps: [0.1798, 0.1], rc: P.RC, d: 0.28, T: 1, g: null, b: 0.4, Z0: 4.2, steps: 1200, h: 0.004, seed: 1, A: [0.7, 1 / Math.log(DS)], sig0: 1, spin: 'S1', TB: [1, 1], Ds: DS }, cfg);
  const S = makeMixed(c.pair, { d: c.d }), rn = mkRnd(4242 + 17 * c.seed), per = [Infinity, Infinity, Infinity];
  for (let i = 0; i < 2; i++) { let x = rn.gauss(), y = rn.gauss(), z = rn.gauss(), m = Math.hypot(x, y, z); S.n[3 * i] = x / m; S.n[3 * i + 1] = y / m; S.n[3 * i + 2] = z / m;
    if (!S.typ[i]) { let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S.n[3 * i] + by * S.n[3 * i + 1] + bz * S.n[3 * i + 2]; bx -= pr * S.n[3 * i]; by -= pr * S.n[3 * i + 1]; bz -= pr * S.n[3 * i + 2]; const sc = Math.sqrt(c.T / S.Ii[i]); S.w[3 * i] = sc * bx; S.w[3 * i + 1] = sc * by; S.w[3 * i + 2] = sc * bz; } }
  const MA = S.Mi[0], MB = S.Mi[1], Mt = MA + MB, mu = MA * MB / Mt, g = c.g ?? Math.sqrt(3 * c.T / mu);
  S.R[3 * 1] = c.b; S.R[3 * 1 + 2] = c.Z0; S.V[2] = (MB / Mt) * g; S.V[3 + 2] = -(MA / Mt) * g;
  const kindOf = (t) => (t ? 'M' : 'H'), uOf = (t) => uSpin(kindOf(t), c.T, c.spin, c.TB[t]);
  const sigFn = (ta, tb, gg) => { if (ta === tb) return sigOf(gg, c.A[ta], uOf(ta), c.Ds); return 0.5 * (sigOf(gg, c.A[ta], uOf(ta), c.Ds) + sigOf(gg, c.A[tb], uOf(tb), c.Ds)); };
  const epsOf = (ta, tb) => (ta === tb ? c.eps[ta] : Math.sqrt(c.eps[0] * c.eps[1]));
  const co = { rule: c.rule, sig0: c.sig0, Dmax: (c.rule === 'const' ? c.sig0 : c.Ds) * 1.0000001, per, mem: new Map(), stamp: 0, sigFn, eps: 1, epsOf, rc: c.rc };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0 }, fo = { on: c.eps[0] > 0 || c.eps[1] > 0, F: new Float64Array(6), Tq: new Float64Array(6), epsOf, rc: c.rc, r: null };
  if (fo.on) fo.r = forceG(S, epsOf, c.rc, per, fo.F, fo.Tq);
  const R0 = Float64Array.from(S.R), n0 = Float64Array.from(S.n), V0 = Float64Array.from(S.V), w0 = Float64Array.from(S.w);
  const Etot = () => { const e = energiesG(S); return e.et + e.er + (fo.on ? fo.r.U : 0); }, E0 = Etot();
  let st = 0; for (let i = 0; i < c.steps; i++) stepG(S, co, acc, c.h, fo, st++);
  const nCollF = acc.nColl, memMid = co.mem.size, Rmid = Math.hypot(S.R[3] - S.R[0], S.R[4] - S.R[1], S.R[5] - S.R[2]), Emid = Etot();
  for (let j = 0; j < 6; j++) { S.V[j] = -S.V[j]; S.w[j] = -S.w[j]; }
  for (let i = 0; i < c.steps; i++) stepG(S, co, acc, c.h, fo, st++);
  let dR = 0, dn = 0, dV = 0; for (let j = 0; j < 6; j++) { dR = Math.max(dR, Math.abs(S.R[j] - R0[j])); dn = Math.max(dn, Math.abs(S.n[j] - n0[j])); dV = Math.max(dV, Math.abs(-S.V[j] - V0[j]), Math.abs(-S.w[j] - w0[j]) * (S.typ[(j / 3) | 0] ? 0 : 1)); }
  return { pair: c.pair, rule: c.rule, eps: c.eps, b: c.b, g, nCollF, nCollB: acc.nColl - nCollF, memAtTurn: memMid, Rturn: Rmid, dR, dn, dV, dE: (Emid - E0) / Math.abs(E0) };
}

/* ───────── 出会いの率からの 2 つの粒の式(引き合い 0)───────── */
/** (M) の式: B₀ = (2π/9) μ ⟨g² σ(g)³⟩ ÷ T(前の枝の Benc と同じ積分 —— σ の口だけ替える) */
export function B0M(T, sFn, mu = MU.M * 1 /* 原子の対の μ = 2 */) {
  const s = Math.sqrt(T / mu); let num = 0, den = 0; const G = 12 * s, nG = 6000, h = G / nG;
  for (let i = 1; i <= nG; i++) { const g = i * h, f = g * g * Math.exp(-0.5 * mu * g * g / T); num += f * mu * g * g * sFn(g) ** 3 * h; den += f * h; }
  return (2 * Math.PI / 9) * (num / den) / T;
}
/** σ 定数の (H) の配置の B₀(前の枝の表・引き合い 0) */
export function B0Hconf(sig, d, o = {}) { const tab = VW.tableH({ sig, d, K: o.K ?? 4000, nR: o.nR ?? 240, seed: o.seed ?? 1, rc: sig }); return VW.B2H(1, tab, 0); }
/**
 * (H) の出会いの率からの B₀(数値の積分)。sFn(g) → σ(g が決まると、出会いの間は固定)。
 * 標本: g は流束の重み(x = μ g²/2T ~ Γ(2,1))・向き 一様・ω は ⊥ n の正規(T ÷ I)・当たりの位置は半径 b_max = σ + d の円で一様。
 * 出会い: 重心が b_max の球に入る所まで自由に飛ばし(回転は厳密)、刻み h = cH σ ÷ v_max で返しを数え、球の外で離れる向きに成ったら終わる。
 */
export function B0Hkin(T, sFn, o = {}) {
  const d = o.d ?? 0.28, nS = o.nS ?? 4000, seed = o.seed ?? 7, cH = o.cH ?? 0.004, mA = VW.DECL.mAtom, M = 2 * mA, I = 0.5 * mA * d * d, mu = M / 2, h2 = 0.5 * d;
  const rn = mkRnd(90001 + 131 * seed); let sumW = 0, sumW2 = 0, nC = 0, nSteps = 0;
  const S = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu), sg = sFn(g), bmax = sg + d;
    for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); S.n[3 * i] = a / m; S.n[3 * i + 1] = b / m; S.n[3 * i + 2] = cc / m;
      let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S.n[3 * i] + by * S.n[3 * i + 1] + bz * S.n[3 * i + 2]; bx -= pr * S.n[3 * i]; by -= pr * S.n[3 * i + 1]; bz -= pr * S.n[3 * i + 2]; const sc = Math.sqrt(T / I); S.w[3 * i] = sc * bx; S.w[3 * i + 1] = sc * by; S.w[3 * i + 2] = sc * bz; }
    const rr = bmax * Math.sqrt(rn.rnd()), ph = 2 * Math.PI * rn.rnd(), bx0 = rr * Math.cos(ph), by0 = rr * Math.sin(ph), z0 = Math.sqrt(Math.max(0, bmax * bmax - rr * rr)) + 1e-9;
    S.R.fill(0); S.V.fill(0); S.R[3] = bx0; S.R[4] = by0; S.R[5] = z0; S.V[2] = 0.5 * g; S.V[5] = -0.5 * g;
    const wmax = Math.max(Math.hypot(S.w[0], S.w[1], S.w[2]), Math.hypot(S.w[3], S.w[4], S.w[5])), vmax = g + 2 * wmax * h2 + 1e-12, hh = cH * sg / vmax;
    let W = 0, guard = 0;
    for (;;) {
      Li.freeMove(S, hh); nSteps++;
      const Dx = S.R[3] - S.R[0], Dy = S.R[4] - S.R[1], Dz = S.R[5] - S.R[2], R2 = Dx * Dx + Dy * Dy + Dz * Dz;
      for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
        const ra = [sa * h2 * S.n[0], sa * h2 * S.n[1], sa * h2 * S.n[2]], rb = [sb * h2 * S.n[3], sb * h2 * S.n[4], sb * h2 * S.n[5]];
        const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < sg * sg)) continue;
        const wa = cr([S.w[0], S.w[1], S.w[2]], ra), wb = cr([S.w[3], S.w[4], S.w[5]], rb), gx = S.V[3] + wb[0] - S.V[0] - wa[0], gy = S.V[4] + wb[1] - S.V[1] - wa[1], gz = S.V[5] + wb[2] - S.V[2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
        if (!(gr < 0)) continue;
        const r = Math.sqrt(r2), ex = dx / r, ey = dy / r, ez = dz / r, ca = cr(ra, [ex, ey, ez]), cb = cr(rb, [ex, ey, ez]), k = 2 / M + (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I + (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I, J = -2 * (gr / r) / k;
        S.V[0] -= J * ex / M; S.V[1] -= J * ey / M; S.V[2] -= J * ez / M; S.V[3] += J * ex / M; S.V[4] += J * ey / M; S.V[5] += J * ez / M;
        S.w[0] -= J * ca[0] / I; S.w[1] -= J * ca[1] / I; S.w[2] -= J * ca[2] / I; S.w[3] += J * cb[0] / I; S.w[4] += J * cb[1] / I; S.w[5] += J * cb[2] / I;
        W += (Dx * ex + Dy * ey + Dz * ez) * J; nC++; }
      const vr = (S.V[3] - S.V[0]) * Dx + (S.V[4] - S.V[1]) * Dy + (S.V[5] - S.V[2]) * Dz;
      if (R2 > bmax * bmax && vr > 0) break;
      if (++guard > 2e6) break;
    }
    const v = Math.PI * bmax * bmax * W; sumW += v; sumW2 += v * v;
  }
  const mW = sumW / nS, sdW = Math.sqrt(Math.max(0, sumW2 / nS - mW * mW) / nS), gbar = Math.sqrt(8 * T / (Math.PI * mu));
  return { B: gbar * mW / (6 * T), err: gbar * sdW / (6 * T), nS, nC, nSteps };
}
/** (H) の近い形: ⟨w(g) B₀^conf(σ(g))⟩(σ の格子の上で配置の B₀ を内挿) */
export function B0Happrox(T, sFn, confOf, mu = 1) {
  const s = Math.sqrt(T / mu); let num = 0, den = 0; const G = 12 * s, nG = 3000, h = G / nG;
  for (let i = 1; i <= nG; i++) { const g = i * h, f = g * g * Math.exp(-0.5 * mu * g * g / T); num += f * (mu * g * g / (3 * T)) * confOf(sFn(g)) * h; den += f * h; }
  return num / den;
}
/** 二分(単調な f(x) = target の根) */
export function bisect(f, target, lo, hi, it = 30) { let flo = f(lo) - target; for (let k = 0; k < it; k++) { const m = 0.5 * (lo + hi), fm = f(m) - target; if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } } return 0.5 * (lo + hi); }
