// 第358便ar(前倒し —— 論文 5 の探索の第 31 ラウンドの版): **近づけない距離を、対の全エネルギーで決める形('cmE')を主の候補に**
//   原仮定者の文(2026-11-27)「気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する」
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」
//   原仮定者の回答(2026-11-27)「「熱」と「温度」は測り方が違う。熱はエネルギーであり、「スピン＝熱」では運動エネルギーでもある。温度は密度が関係し、熱がどの方向に流れるのかを決める」
//   前の枝の lib(tests/lib-w358aq-enc.mjs・tests/lib-w358an-vdw.mjs・tests/lib-w358ap-r6.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた —— どれも「候補」の置き方)
// (R) 決まり(前の枝と同じ): σ = A_X (u_X ÷ g_E) ln(D_s ÷ σ) の根・D_s 2.5・A_X = κ R_X・u_X = √(8 T_s ÷ (π μ_X))(μ_X 原子の対の換算質量 H 0.5・M 2)。
//     S1: T_s = T(主)/Sq: T_s = T_B,X (T ÷ T_B,X)^½(比べる列)。下の端 sLo_X = 0.5 σ_X(g = u_X)・上の端 D_s。置く数 2 つ: κ・ρ = R_H ÷ R_He。
// (E) 'cmE'(この枝の主): 分子と分子の出会い 1 つに σ を 1 つ。出会いの始め = 重心どうしの距離が D_enc = D_s + (d_A + d_B)/2 の内へ入った步(半步の運動の後・返しの前)。
//       E_p = ½ μ_cm g² + E_rot,A + E_rot,B + U_AB(D_enc の内の、その步の位置 —— 対の引き合いの位置のエネルギー)・g_E² = g² + 2 (E_rot,A + E_rot,B + U_AB) ÷ μ_cm。
//       終わり = D_enc の外に在る步の終わりに忘れる。孤立の対では E_p は保たれる → σ は対の全エネルギーだけの関数(どこで決めても同じ)。
//       (M)–(M) で引き合い 0 なら g_E = g(√(g² + 0) —— 前の枝の 'cm' と bit で同じ)。引き合いが在ると、(M)–(M) でも 'cm' と違う(U_AB < 0 の分だけ g_E < g)。
//     **束ねられた対(E_p ≤ 0)の扱い(走行の前の宣言)**: g_E = 0 と読み、σ = D_s(決まりの g → 0 の極限 —— 上の端)。数: 出会いのうちの割合 nBound ÷ nEnc を毎回載せる。
//       比べる形(宣言だけ・既定は使わない): bound 'floor' —— g_E を下限の速さ g_f = 0.1 u_X に置く。
// (K) 出会いの率からの B₀(引き合い 0): B₀ = (1 ÷ 6T) ⟨g⟩ ⟨π b_max² W⟩_流束。(M) は g_E = g なので前の枝の式 (2π/9) μ⟨g² σ³⟩/T のまま。
//     (H): 前の枝の数値の積分の、乱数を引く順を変えずに、向き・ω を引いた後で g_E² = g² + 2 E_rot ÷ μ(μ = 1)から σ と b_max = σ + d を決める(σ 定数で前の枝と bit で同じ)。
//     ω は ⊥ n の正規(T ÷ I —— 回転の温度 = 並進の温度)。
// (F) 合わせ: T_B,X の 1 点で、B₀_M(κ) = 2π/3・B₀_H(κρ) = 2.3316(主の列の (H) の引き合い 0 の B —— 配置の積分)。κ は (M) の式・A_H は数値の積分の二分。
// (A) 引き合いの入った 2 つの粒の式(出会いの率の形で閉じる —— この枝で足した): 押しの B_P = B_散 + B_束。
//     B_散 = (1 ÷ 6T) ⟨g⟩ ⟨π b_max² W⟩_流束・b_max = max(r_c, σ) + d・W = Σ 返し (R_B − R_A)·ê J + ∫ (R_B − R_A)·F_B dt(1 つの出会いの全部 —— 引き合いの力を入れた軌道)。
//       σ = σ(g_E)・g_E² = g_∞² + 2 E_rot ÷ μ(E_p は保たれる —— 出会いの始めの値と同じ)。
//     B_束 = −(1 ÷ 6T) ∫ d³R ⟨ e^{−U/T} 1[E_p < 0] 1[届ける] μ g² ⟩_運動量(束ねられた対の、時の平均のビリアル = −⟨μ g²⟩ —— 対のビリアルの定理)。
//       束ねられた対の σ は上の宣言どおり D_s(σ 定数の零試験では σ₀)。運動量は相対の並進(μ)と回転をマクスウェル(T)から引く。
//     零試験: σ 定数で B_P = 主の列の配置の積分(B2M・B2H)。引き合い 0 で B_P = B₀(K)。
//     揺れを抑える形(lib-2 で足した —— 零試験の後): B_P(σ(g_E)) = B_配置(σ_ref) + ⟨v(σ(g_E)) − v(σ_ref)⟩(同じ標本・同じ軌道の始め。σ_ref = 主の列の σ —— (M) 1・(H) 0.906)。
// (W) 熱をやり取りする壁(走行の前の宣言): 面 x = 0・L_x。分子の重心が面から D_s + d/2 の内へ入った步で σ_w = σ(g_w)・g_w² = V² + 2 E_rot ÷ M(分子の、壁に対する全エネルギー —— 'cmE' の壁の版)・
//       A_w = 気体の A_X・u_w = u_X(T_w)(壁のスピン = 壁の温度)。外へ出た步で忘れる(覚えた σ_w は、引き直しの後も出会いの終わりまで変えない)。
//       返し(引き直しの形): 端の粒が面から σ_w の内で面へ向かうとき、分子の V(3 つ)と ω(⊥ n)を壁の温度 T_w の正規から引き直し、端の粒の法線の速さを √(T_w k) のレイリーへ
//       (前の枝の 'therm' の形 —— 力積 j = (u* − u₀) ÷ k)。壁が受けた熱 Q を数える。掛け直しは置かない(始めは気体の温度 T₀ のマクスウェル)。
// (P) 2 つの部屋(前の枝の作りを借りる): 仕切り = 熱の容れ物(温度 T_p・熱容量 C_p 20)・粒は通さない・返しの距離は σ_w 1 の定数(仕切りは引きずりの源として置かない —— 宣言)。
//       部屋の中の返しは 'cmE'。部屋どうしの引き合いは無い。
export const LIB_VERSION = 'w358ar-pairE-lib-2';   // lib-2: (A) の積分に、同じ標本で σ = sRef の軌道を回して差を数える口(sRef)を足した(返し・箱・合わせの口は lib-1 のまま —— Z-v1・FIT-v1・G の正本は lib-1)
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';
import * as H from './lib-w358h-diatom2.mjs';

export const DS = Q.DS;
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const mkRnd = Q.mkRnd;

/** 対の位置のエネルギー('r2' の形 —— 端の粒の対の和) */
function pairU(S, A, B, Dx, Dy, Dz, eps, rc) {
  const mixed = !!S.typ, isM = (X) => (mixed ? S.typ[X] === 1 : S.ns === 1), hA = isM(A) ? 0 : 0.5 * S.d, hB = isM(B) ? 0 : 0.5 * S.d, n = S.n; let U = 0;
  for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { if ((isM(A) && sa > 0) || (isM(B) && sb > 0)) continue;
    const dx = Dx + sb * hB * n[3 * B] - sa * hA * n[3 * A], dy = Dy + sb * hB * n[3 * B + 1] - sa * hA * n[3 * A + 1], dz = Dz + sb * hB * n[3 * B + 2] - sa * hA * n[3 * A + 2], r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (r < rc && r > 0) U += -eps * (1 / r - 1 / rc); }
  return U;
}

/* ───────── 返し —— 前の枝の collideG の写し + 'cmE' の g_E の形と、束ねられた対の扱い ─────────
 * 'const'・'cm' は前の枝と同じ式・同じ順(零試験で bit で同じ)。'cmE': g_E² = g² + 2(E_rot + U) ÷ μ。g_E² ≤ 0 → bound 'top'(σ = D_s)/'floor'(g_E = gFloor)。 */
export function collideE(S, o, acc) {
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
      if (q === undefined) { const gx = Vv[3 * B] - Vv[3 * A], gy = Vv[3 * B + 1] - Vv[3 * A + 1], gz = Vv[3 * B + 2] - Vv[3 * A + 2], g2 = gx * gx + gy * gy + gz * gz; let g = Math.sqrt(g2), bound = false;
        if (rule === 'cmE') { const mu = MA * MB / (MA + MB); let X = 0; if (!oneA) X += 0.5 * IA * (w[3 * A] ** 2 + w[3 * A + 1] ** 2 + w[3 * A + 2] ** 2); if (!oneB) X += 0.5 * IB * (w[3 * B] ** 2 + w[3 * B + 1] ** 2 + w[3 * B + 2] ** 2);
          if (o.eps > 0) X += pairU(S, A, B, Dx, Dy, Dz, o.epsOf ? o.epsOf(tOf(A), tOf(B)) : o.eps, o.rc);
          const gE2 = g2 + 2 * X / mu; if (gE2 > 0) g = Math.sqrt(gE2); else { bound = true; g = o.bound === 'floor' ? (o.gFloor ?? 0) : 0; acc.nBound = (acc.nBound || 0) + 1; } }
        q = { s: bound && o.bound !== 'floor' ? o.Ds : o.sigFn(tOf(A), tOf(B), g), t: o.stamp }; o.mem.set(key, q); acc.nEnc++; acc.sEnc += q.s; } else q.t = o.stamp;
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

/* ───────── 箱(1 つの種・周期)—— 前の枝の simE の写し(返しの口を collideE に・束ねられた対の数・時間の列) ───────── */
export function simE2(cfg) {
  const c = Object.assign({ kind: 'H', N: 108, n: 0.01, T: 1, eps: 0.1, rc: P.RC, sig0: 1, sA: null, form: 'r2', rule: 'const', k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: 0.01, every: 500,
    d: VW.DECL.d, Ds: DS, A: null, spin: 'S1', TB: 1, sLo: null, thSep: false, bound: 'top', gFloorF: 0.1 }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), dt = c.dt, kind = c.kind, sA = c.sA ?? c.sig0;
  const S = VW.makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S.ns === 1, per = [L, L, L];
  const u = Q.uSpin(kind, c.T, c.spin, c.TB), A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, Dmax, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, gFloor: c.gFloorF * u, sigFn: (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const attr = () => (c.form === 'r2' ? VW.attractV(S, c.eps, c.rc, per, F, Tq) : P.attract6(S, c.eps, sA, c.rc, per, F, Tq, c.rule !== 'const'));
  const kick = (hh) => { const { M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } };
  let fr = useF ? attr() : { U: 0, vir: 0 };
  const en = () => Li.energies(S);
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0; const tr = [];
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, E: 0, E2: 0, n: 0 };
  let vir0 = 0, t0 = 0, nC0 = 0, enc0 = [0, 0, 0];
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; enc0 = [acc.nEnc, acc.sEnc, acc.nBound]; }
    if (st >= c.warm && st % 10 === 0) { const e = en(), Et = (e.et + e.er + fr.U) / N; sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.E += Et; sum.E2 += Et * Et; sum.n++; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; if (!one) S.w[i] *= fw; } }
    if (useF) kick(0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; collideE(S, co, acc); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = attr(); kick(0.5 * dt); }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = L * L * L, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), Pt = Pkin + Pcol + Patt;
  const Em = sum.E / nw, Evar = sum.E2 / nw - Em * Em;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  const nEncW = acc.nEnc - enc0[0];
  return { kind, N, n: c.n, T0: c.T, eps: c.eps, form: c.form, rule: c.rule, spin: c.spin, bound: c.bound, A, u, sig0: c.sig0, dt, T: Tm, Er: Erm, ratio: one ? null : Erm / (1.5 * Tm), Em, Evar, Um: sum.U / nw / N,
    P: Pt, Z: Pt / (c.n * Tm), Zcol: Pcol / (c.n * Tm), Zatt: Patt / (c.n * Tm), nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw),
    sigEncMean: nEncW > 0 ? (acc.sEnc - enc0[1]) / nEncW : null, nEncW, boundFrac: nEncW > 0 ? (acc.nBound - enc0[2]) / nEncW : null,
    eRel: (e1.et + e1.er + fr.U - E0) / Math.abs(E0), dEmax, mom: S.M * Math.hypot(px, py, pz), track: tr };
}

/* ───────── 一般の状態の 1 步(前の枝の stepG の写し —— 返しを collideE に)───────── */
function stepE(S, co, acc, h, fo, st) {
  const N = S.N, kickG = (hh) => { for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) { S.V[3 * i + a] += hh * fo.F[3 * i + a] / S.Mi[i]; if (!S.typ[i]) S.w[3 * i + a] += hh * fo.Tq[3 * i + a] / S.Ii[i]; } };
  if (fo.on) kickG(0.5 * h);
  Li.freeMove(S, 0.5 * h); Li.wrap(S, co.per); co.stamp = st; collideE(S, co, acc); Li.freeMove(S, 0.5 * h); Li.wrap(S, co.per);
  if (fo.on) { fo.r = Q.forceG(S, fo.epsOf, fo.rc, co.per, fo.F, fo.Tq); kickG(0.5 * h); }
}
const energiesG = (S) => { let et = 0, er = 0; for (let j = 0; j < 3 * S.N; j++) { const i = (j / 3) | 0; et += 0.5 * S.Mi[i] * S.V[j] * S.V[j]; if (!S.typ[i]) er += 0.5 * S.Ii[i] * S.w[j] * S.w[j]; } return { et, er }; };

/* ───────── 時を逆にする試験(孤立の対)—— 前の枝の pairRev の写し + 束ねられた対の始め(Z0 を r_c の内・g を小さく)───────── */
export function pairRevE(cfg) {
  const c = Object.assign({ pair: [0, 0], rule: 'cmE', eps: [0.1798, 0.1], rc: P.RC, d: 0.28, T: 1, g: null, b: 0.4, Z0: 4.2, steps: 1200, h: 0.004, seed: 1, A: [0.7, 1 / Math.log(DS)], sig0: 1, spin: 'S1', TB: [1, 1], Ds: DS, bound: 'top', wScale: 1 }, cfg);
  const S = Q.makeMixed(c.pair, { d: c.d }), rn = mkRnd(4242 + 17 * c.seed), per = [Infinity, Infinity, Infinity];
  for (let i = 0; i < 2; i++) { let x = rn.gauss(), y = rn.gauss(), z = rn.gauss(), m = Math.hypot(x, y, z); S.n[3 * i] = x / m; S.n[3 * i + 1] = y / m; S.n[3 * i + 2] = z / m;
    if (!S.typ[i]) { let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S.n[3 * i] + by * S.n[3 * i + 1] + bz * S.n[3 * i + 2]; bx -= pr * S.n[3 * i]; by -= pr * S.n[3 * i + 1]; bz -= pr * S.n[3 * i + 2]; const sc = c.wScale * Math.sqrt(c.T / S.Ii[i]); S.w[3 * i] = sc * bx; S.w[3 * i + 1] = sc * by; S.w[3 * i + 2] = sc * bz; } }
  const MA = S.Mi[0], MB = S.Mi[1], Mt = MA + MB, mu = MA * MB / Mt, g = c.g ?? Math.sqrt(3 * c.T / mu);
  S.R[3 * 1] = c.b; S.R[3 * 1 + 2] = c.Z0; S.V[2] = (MB / Mt) * g; S.V[3 + 2] = -(MA / Mt) * g;
  const kindOf = (t) => (t ? 'M' : 'H'), uOf = (t) => Q.uSpin(kindOf(t), c.T, c.spin, c.TB[t]);
  const sigFn = (ta, tb, gg) => { if (ta === tb) return Q.sigOf(gg, c.A[ta], uOf(ta), c.Ds); return 0.5 * (Q.sigOf(gg, c.A[ta], uOf(ta), c.Ds) + Q.sigOf(gg, c.A[tb], uOf(tb), c.Ds)); };
  const epsOf = (ta, tb) => (ta === tb ? c.eps[ta] : Math.sqrt(c.eps[0] * c.eps[1]));
  const co = { rule: c.rule, sig0: c.sig0, Dmax: (c.rule === 'const' ? c.sig0 : c.Ds) * 1.0000001, per, mem: new Map(), stamp: 0, sigFn, eps: 1, epsOf, rc: c.rc, Ds: c.Ds, bound: c.bound };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0 }, fo = { on: c.eps[0] > 0 || c.eps[1] > 0, F: new Float64Array(6), Tq: new Float64Array(6), epsOf, rc: c.rc, r: null };
  if (fo.on) fo.r = Q.forceG(S, epsOf, c.rc, per, fo.F, fo.Tq);
  const R0 = Float64Array.from(S.R), n0 = Float64Array.from(S.n), V0 = Float64Array.from(S.V), w0 = Float64Array.from(S.w);
  const Etot = () => { const e = energiesG(S); return e.et + e.er + (fo.on ? fo.r.U : 0); }, E0 = Etot();
  let st = 0; for (let i = 0; i < c.steps; i++) stepE(S, co, acc, c.h, fo, st++);
  const nCollF = acc.nColl, memMid = co.mem.size, Rmid = Math.hypot(S.R[3] - S.R[0], S.R[4] - S.R[1], S.R[5] - S.R[2]), Emid = Etot(), nEncF = acc.nEnc, sEncF = acc.sEnc;
  for (let j = 0; j < 6; j++) { S.V[j] = -S.V[j]; S.w[j] = -S.w[j]; }
  for (let i = 0; i < c.steps; i++) stepE(S, co, acc, c.h, fo, st++);
  let dR = 0, dn = 0, dV = 0; for (let j = 0; j < 6; j++) { dR = Math.max(dR, Math.abs(S.R[j] - R0[j])); dn = Math.max(dn, Math.abs(S.n[j] - n0[j])); dV = Math.max(dV, Math.abs(-S.V[j] - V0[j]), Math.abs(-S.w[j] - w0[j]) * (S.typ[(j / 3) | 0] ? 0 : 1)); }
  return { pair: c.pair, rule: c.rule, eps: c.eps, b: c.b, Z0: c.Z0, g, E0, nCollF, nCollB: acc.nColl - nCollF, nEncF, nEncB: acc.nEnc - nEncF, sigF: nEncF ? sEncF / nEncF : null, nBound: acc.nBound, memAtTurn: memMid, Rturn: Rmid, dR, dn, dV, dE: (Emid - E0) / Math.abs(E0) };
}

/* ───────── (H) の出会いの率からの B₀ を g_E で(引き合い 0)—— 前の枝の B0Hkin の写し(乱数を引く順は同じ・σ を決める所だけを、向きと ω の後へ)───────── */
export function B0HkinE(T, sFn, o = {}) {
  const d = o.d ?? 0.28, nS = o.nS ?? 4000, seed = o.seed ?? 7, cH = o.cH ?? 0.004, useE = o.useE !== false, mA = VW.DECL.mAtom, M = 2 * mA, I = 0.5 * mA * d * d, mu = M / 2, h2 = 0.5 * d;
  const rn = mkRnd(90001 + 131 * seed); let sumW = 0, sumW2 = 0, nC = 0, nSteps = 0, sSum = 0;
  const S = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu);
    for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); S.n[3 * i] = a / m; S.n[3 * i + 1] = b / m; S.n[3 * i + 2] = cc / m;
      let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S.n[3 * i] + by * S.n[3 * i + 1] + bz * S.n[3 * i + 2]; bx -= pr * S.n[3 * i]; by -= pr * S.n[3 * i + 1]; bz -= pr * S.n[3 * i + 2]; const sc = Math.sqrt(T / I); S.w[3 * i] = sc * bx; S.w[3 * i + 1] = sc * by; S.w[3 * i + 2] = sc * bz; }
    let Er = 0; for (let j = 0; j < 6; j++) Er += 0.5 * I * S.w[j] * S.w[j];
    const gE = useE ? Math.sqrt(g * g + 2 * Er / mu) : g, sg = sFn(gE), bmax = sg + d; sSum += sg;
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
  return { B: gbar * mW / (6 * T), err: gbar * sdW / (6 * T), nS, nC, nSteps, sigMean: sSum / nS };
}

/* ───────── (A) 引き合いの入った 2 つの粒の式(出会いの率の形)—— kind 'H'|'M'(同じ種の対)─────────
 * o: { sFn(gE) → σ・eps・rc・d・nS・seed・cH(返しの近くの刻み)・cF(遠くの刻み)・boundSig(束ねられた対の σ —— 既定 D_s)・nSb(束の標本) } */
export function B2kinAtt(T, kind, o = {}) {
  const isH = kind === 'H', d = isH ? (o.d ?? 0.28) : 0, eps = o.eps ?? 0.1, rc = o.rc ?? P.RC, nS = o.nS ?? 4000, cH = o.cH ?? 0.004, cF = o.cF ?? 0.02, sFn = o.sFn;
  const mA = VW.DECL.mAtom, M = isH ? 2 * mA : VW.DECL.mHe, I = isH ? 0.5 * mA * d * d : 0, mu = M / 2, h2 = 0.5 * d, nA = isH ? 2 : 1, irc = 1 / rc;
  const rn = mkRnd(70001 + 131 * (o.seed ?? 5));
  const S = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  const arm = (i, s) => (isH ? [s * h2 * S.n[3 * i], s * h2 * S.n[3 * i + 1], s * h2 * S.n[3 * i + 2]] : [0, 0, 0]);
  const sgn = isH ? [-1, 1] : [-1];
  const F = new Float64Array(6), Tq = new Float64Array(6);
  const force = () => { F.fill(0); Tq.fill(0); let U = 0, vir = 0; const Dx = S.R[3] - S.R[0], Dy = S.R[4] - S.R[1], Dz = S.R[5] - S.R[2];
    for (const sa of sgn) for (const sb of sgn) { const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc * rc) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r; U += -eps * (1 / r - irc); vir += Dx * fx + Dy * fy + Dz * fz;
      F[3] += fx; F[4] += fy; F[5] += fz; F[0] -= fx; F[1] -= fy; F[2] -= fz;
      if (isH) { Tq[3] += rb[1] * fz - rb[2] * fy; Tq[4] += rb[2] * fx - rb[0] * fz; Tq[5] += rb[0] * fy - rb[1] * fx; Tq[0] -= ra[1] * fz - ra[2] * fy; Tq[1] -= ra[2] * fx - ra[0] * fz; Tq[2] -= ra[0] * fy - ra[1] * fx; } }
    return { U, vir }; };
  const kick = (hh) => { for (let j = 0; j < 6; j++) { S.V[j] += hh * F[j] / M; if (isH) S.w[j] += hh * Tq[j] / I; } };
  const move = (hh) => { if (isH) Li.freeMove(S, hh); else for (let j = 0; j < 6; j++) S.R[j] += hh * S.V[j]; };
  const drawOrient = () => { if (!isH) return 0; let Er = 0; for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); S.n[3 * i] = a / m; S.n[3 * i + 1] = b / m; S.n[3 * i + 2] = cc / m;
      let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S.n[3 * i] + by * S.n[3 * i + 1] + bz * S.n[3 * i + 2]; bx -= pr * S.n[3 * i]; by -= pr * S.n[3 * i + 1]; bz -= pr * S.n[3 * i + 2]; const sc = Math.sqrt(T / I); S.w[3 * i] = sc * bx; S.w[3 * i + 1] = sc * by; S.w[3 * i + 2] = sc * bz; }
    for (let j = 0; j < 6; j++) Er += 0.5 * I * S.w[j] * S.w[j]; return Er; };
  // ① 散る対(E_p > 0)。o.sRef(数)が在れば、同じ標本で σ = sRef の軌道も回し、差 v(σ(g_E)) − v(sRef) を数える(配置の積分の B(sRef) に足す —— 標本の揺れを抑える形)
  let sW = 0, sW2 = 0, nC = 0, nSteps = 0, dEmax = 0, nGuard = 0, sAtt = 0, sImp = 0, sD = 0, sD2 = 0;
  const R0s = new Float64Array(6), V0s = new Float64Array(6), n0s = new Float64Array(6), w0s = new Float64Array(6);
  const traj = (sg, bmax, g, Er) => {
    S.R.set(R0s); S.V.set(V0s); S.n.set(n0s); S.w.set(w0s);
    const wmax = isH ? Math.max(Math.hypot(S.w[0], S.w[1], S.w[2]), Math.hypot(S.w[3], S.w[4], S.w[5])) : 0, depth = nA * nA * eps * Math.max(0, 1 / Math.min(sg, rc) - irc);
    const vmax = Math.sqrt(g * g + 2 * (depth + Er) / mu) + (isH ? 2 * wmax * h2 + 2 * Math.sqrt(2 * (depth + Er) / I) * h2 : 0) + 1e-12, hNear = cH * Math.min(sg, 1) / vmax, hFar = cF / vmax;
    let fr = eps > 0 ? force() : { U: 0, vir: 0 }; const E0 = 0.5 * mu * g * g + Er + fr.U; let Wi = 0, Wa = 0, guard = 0;
    for (;;) {
      const Dx0 = S.R[3] - S.R[0], Dy0 = S.R[4] - S.R[1], Dz0 = S.R[5] - S.R[2], R0 = Math.sqrt(Dx0 * Dx0 + Dy0 * Dy0 + Dz0 * Dz0), gap = R0 - d - sg;
      const hh = gap > 0 ? Math.max(hNear, Math.min(hFar, 0.25 * gap / vmax)) : hNear;
      if (eps > 0) kick(0.5 * hh);
      move(0.5 * hh); nSteps++;
      const Dx = S.R[3] - S.R[0], Dy = S.R[4] - S.R[1], Dz = S.R[5] - S.R[2], R2 = Dx * Dx + Dy * Dy + Dz * Dz;
      if (R2 < (sg + d) * (sg + d)) for (const sa of sgn) for (const sb of sgn) {
        const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < sg * sg)) continue;
        const wa = isH ? cr([S.w[0], S.w[1], S.w[2]], ra) : [0, 0, 0], wb = isH ? cr([S.w[3], S.w[4], S.w[5]], rb) : [0, 0, 0], gx = S.V[3] + wb[0] - S.V[0] - wa[0], gy = S.V[4] + wb[1] - S.V[1] - wa[1], gz = S.V[5] + wb[2] - S.V[2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
        if (!(gr < 0)) continue;
        const r = Math.sqrt(r2), ex = dx / r, ey = dy / r, ez = dz / r; let k = 2 / M, ca = null, cb = null; if (isH) { ca = cr(ra, [ex, ey, ez]); cb = cr(rb, [ex, ey, ez]); k += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I + (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
        const J = -2 * (gr / r) / k;
        S.V[0] -= J * ex / M; S.V[1] -= J * ey / M; S.V[2] -= J * ez / M; S.V[3] += J * ex / M; S.V[4] += J * ey / M; S.V[5] += J * ez / M;
        if (isH) { S.w[0] -= J * ca[0] / I; S.w[1] -= J * ca[1] / I; S.w[2] -= J * ca[2] / I; S.w[3] += J * cb[0] / I; S.w[4] += J * cb[1] / I; S.w[5] += J * cb[2] / I; }
        Wi += (Dx * ex + Dy * ey + Dz * ez) * J; nC++; }
      move(0.5 * hh);
      if (eps > 0) { fr = force(); kick(0.5 * hh); Wa += hh * fr.vir; }
      const Dx2 = S.R[3] - S.R[0], Dy2 = S.R[4] - S.R[1], Dz2 = S.R[5] - S.R[2], vr = (S.V[3] - S.V[0]) * Dx2 + (S.V[4] - S.V[1]) * Dy2 + (S.V[5] - S.V[2]) * Dz2;
      if (Dx2 * Dx2 + Dy2 * Dy2 + Dz2 * Dz2 > bmax * bmax && vr > 0) break;
      if (++guard > 4e5) { nGuard++; break; }
    }
    let Ek = 0; for (let j = 0; j < 6; j++) Ek += 0.5 * M * S.V[j] * S.V[j] + (isH ? 0.5 * I * S.w[j] * S.w[j] : 0); dEmax = Math.max(dEmax, Math.abs(Ek + (eps > 0 ? fr.U : 0) - E0) / E0);
    return [Wi, Wa]; };
  const sRef = o.sRef ?? null;
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu), Er = drawOrient(), gE = Math.sqrt(g * g + 2 * Er / mu), sg = sFn(gE);
    const bmax = (eps > 0 ? Math.max(rc, sg, sRef ?? 0) : Math.max(sg, sRef ?? 0)) + d;
    const rr = bmax * Math.sqrt(rn.rnd()), ph = 2 * Math.PI * rn.rnd(), z0 = Math.sqrt(Math.max(0, bmax * bmax - rr * rr)) + 1e-9;
    S.R.fill(0); S.V.fill(0); S.R[3] = rr * Math.cos(ph); S.R[4] = rr * Math.sin(ph); S.R[5] = z0; S.V[2] = 0.5 * g; S.V[5] = -0.5 * g;
    R0s.set(S.R); V0s.set(S.V); n0s.set(S.n); w0s.set(S.w);
    const [Wi, Wa] = traj(sg, bmax, g, Er), A2 = Math.PI * bmax * bmax;
    const v = A2 * (Wi + Wa); sW += v; sW2 += v * v; sAtt += A2 * Wa; sImp += A2 * Wi;
    if (sRef != null) { const [Wi2, Wa2] = traj(sRef, bmax, g, Er), dv = v - A2 * (Wi2 + Wa2); sD += dv; sD2 += dv * dv; }
  }
  const gbar = Math.sqrt(8 * T / (Math.PI * mu)), mW = sW / nS, sdW = Math.sqrt(Math.max(0, sW2 / nS - mW * mW) / nS), Bs = gbar * mW / (6 * T), BsErr = gbar * sdW / (6 * T);
  const mD = sD / nS, sdD = Math.sqrt(Math.max(0, sD2 / nS - mD * mD) / nS), dBs = gbar * mD / (6 * T), dBsErr = gbar * sdD / (6 * T);
  // ② 束ねられた対(E_p < 0): −(1/6T) ∫ d³R ⟨e^{−U/T} 1[E_p<0] 1[届ける] μ g²⟩
  let Bb = 0, BbErr = 0, fB = 0, dBb = 0, dBbErr = 0; const nSb = o.nSb ?? 40000;
  if (eps > 0 && nSb > 0) { const Rmax = rc + d, Vs = 4 * Math.PI / 3 * Rmax ** 3, sb0 = o.boundSig ?? DS; let s = 0, s2 = 0, nb = 0, sd_ = 0, sd2 = 0;
    const acc_ = (sbx) => { const Dx = S.R[3], Dy = S.R[4], Dz = S.R[5]; for (const sa of sgn) for (const sb of sgn) { const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2]; if (dx * dx + dy * dy + dz * dz < sbx * sbx) return false; } return true; };
    for (let q = 0; q < nSb; q++) { const R = Rmax * Math.cbrt(rn.rnd()); let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc);
      S.R.fill(0); S.R[3] = R * a / m; S.R[4] = R * b / m; S.R[5] = R * cc / m; const Er = drawOrient();
      const sgv = Math.sqrt(T / mu), gx = sgv * rn.gauss(), gy = sgv * rn.gauss(), gz = sgv * rn.gauss(), g2 = gx * gx + gy * gy + gz * gz;
      const fr = force(), E = 0.5 * mu * g2 + Er + fr.U; let v = 0, vr = 0;
      if (E < 0) { const wv = Math.exp(-fr.U / T) * mu * g2; if (acc_(sb0)) { v = wv; nb++; } if (sRef != null && acc_(sRef)) vr = wv; }
      s += v; s2 += v * v; sd_ += v - vr; sd2 += (v - vr) ** 2; }
    const m = s / nSb, sd = Math.sqrt(Math.max(0, s2 / nSb - m * m) / nSb); Bb = -Vs * m / (6 * T); BbErr = Vs * sd / (6 * T); fB = nb / nSb;
    const md = sd_ / nSb, sdd = Math.sqrt(Math.max(0, sd2 / nSb - md * md) / nSb); dBb = -Vs * md / (6 * T); dBbErr = Vs * sdd / (6 * T); }
  return { T, kind, B: Bs + Bb, err: Math.hypot(BsErr, BbErr), Bscat: Bs, BscatErr: BsErr, Bbound: Bb, BboundErr: BbErr, BattPart: gbar * (sAtt / nS) / (6 * T), BimpPart: gbar * (sImp / nS) / (6 * T), fBoundSamples: fB,
    sRef, dB: sRef != null ? dBs + dBb : null, dBerr: sRef != null ? Math.hypot(dBsErr, dBbErr) : null, dBscat: sRef != null ? dBs : null, dBbound: sRef != null ? dBb : null, nS, nC, nSteps, nGuard, dEmax };
}

/* ───────── 熱をやり取りする壁 ───────── */
export function simWallTh(cfg) {
  const c = Object.assign({ kind: 'M', N: 108, n: 0.02, L: 10, T: 1, Tw: [1, 1], eps: 0.1, rc: P.RC, rule: 'cmE', wallRule: 'cmE', sigW: 1, k: 0, steps: 40000, warm: 20000, dt: 0.01, every: 500, d: VW.DECL.d, Ds: DS, A: null, sLo: null, spin: 'S1', TB: 1, margin: 1.2, prof: 6, bound: 'top' }, cfg);
  const N = c.N, L = c.L, Lx = N / (c.n * L * L), dt = c.dt, kind = c.kind, Tw = c.Tw;
  const S = VW.makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx, margin: c.margin + 0.5 * c.d });
  const one = S.ns === 1, h2 = 0.5 * S.d, per = [Infinity, L, L];
  const u = Q.uSpin(kind, c.T, c.spin, c.TB), uW = Tw.map((t) => Q.uSpin(kind, t, c.spin, c.TB)), A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const co = { rule: c.rule, sig0: 1, Dmax: c.Ds * 1.0000001, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, sigFn: (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N), wrnd = mkRnd(271828 + 31 * c.k);
  const kick = (hh) => { const { M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } };
  let fr = useF ? VW.attractV(S, c.eps, c.rc, per, F, Tq) : { U: 0, vir: 0 };
  const memW = [new Map(), new Map()], De = c.Ds + h2; let impL = 0, impR = 0, nWall = 0, Q_ = [0, 0], sW = [0, 0], nW = [0, 0];
  const Ek1 = (A2) => { let e = 0; for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * A2 + a] ** 2 + (one ? 0 : 0.5 * S.I * S.w[3 * A2 + a] ** 2); return e; };
  const uEnd = (A2, ra) => { if (one) return [S.V[3 * A2], S.V[3 * A2 + 1], S.V[3 * A2 + 2]]; const q = cr([S.w[3 * A2], S.w[3 * A2 + 1], S.w[3 * A2 + 2]], ra); return [S.V[3 * A2] + q[0], S.V[3 * A2 + 1] + q[1], S.V[3 * A2 + 2] + q[2]]; };
  const impulse = (A2, ra, j) => { for (let q = 0; q < 3; q++) S.V[3 * A2 + q] += j[q] / S.M; if (!one) { const z = cr(ra, j); for (let q = 0; q < 3; q++) S.w[3 * A2 + q] += z[q] / S.I; } };
  const walls = (st) => { for (let A2 = 0; A2 < N; A2++) { const x = S.R[3 * A2];
    for (let side = 0; side < 2; side++) { const dist = side === 0 ? x : Lx - x; let sw = c.sigW;
      if (c.wallRule === 'cmE') { const m = memW[side]; if (dist < De) { let q = m.get(A2); if (q === undefined) { const v2 = S.V[3 * A2] ** 2 + S.V[3 * A2 + 1] ** 2 + S.V[3 * A2 + 2] ** 2, er = one ? 0 : 0.5 * S.I * (S.w[3 * A2] ** 2 + S.w[3 * A2 + 1] ** 2 + S.w[3 * A2 + 2] ** 2), g = Math.sqrt(v2 + 2 * er / S.M);
          q = { s: VW.sigEnc(g, uW[side], { Ds: c.Ds, A0: A, sLo }) }; m.set(A2, q); sW[side] += q.s; nW[side]++; } sw = q.s; } else { m.delete(A2); continue; } }
      const sx = side === 0 ? 1 : -1, T_w = Tw[side];
      for (let sa = -1; sa <= 1; sa += 2) { if (one && sa > 0) continue; const ra = one ? [0, 0, 0] : [sa * h2 * S.n[3 * A2], sa * h2 * S.n[3 * A2 + 1], sa * h2 * S.n[3 * A2 + 2]], xa = x + ra[0], da = side === 0 ? xa : Lx - xa;
        if (!(da < sw)) continue; const uu = uEnd(A2, ra), un = -uu[0] * sx; if (!(un > 0)) continue;
        let kk = 1 / S.M; if (!one) { const z = cr(ra, [sx, 0, 0]); kk += (z[0] ** 2 + z[1] ** 2 + z[2] ** 2) / S.I; }
        const vx0 = S.V[3 * A2], e0 = Ek1(A2), s = Math.sqrt(T_w / S.M);
        S.V[3 * A2] = s * wrnd.gauss(); S.V[3 * A2 + 1] = s * wrnd.gauss(); S.V[3 * A2 + 2] = s * wrnd.gauss();
        if (!one) { const sc = Math.sqrt(T_w / S.I); let bx = wrnd.gauss(), by = wrnd.gauss(), bz = wrnd.gauss(); const nx = S.n[3 * A2], ny = S.n[3 * A2 + 1], nz = S.n[3 * A2 + 2], pr = bx * nx + by * ny + bz * nz; bx -= pr * nx; by -= pr * ny; bz -= pr * nz; S.w[3 * A2] = sc * bx; S.w[3 * A2 + 1] = sc * by; S.w[3 * A2 + 2] = sc * bz; }
        const u0 = uEnd(A2, ra)[0] * sx, ustar = Math.sqrt(T_w * kk) * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300)); impulse(A2, ra, [sx * (ustar - u0) / kk, 0, 0]);
        Q_[side] += e0 - Ek1(A2);
        const Px = S.M * (S.V[3 * A2] - vx0); if (side === 0) impL += Px; else impR += -Px; nWall++; } } } };
  const en = () => Li.energies(S);
  const tr = [], nb = c.prof, sum = { T: 0, Er: 0, n: 0, nMid: 0, U: 0 }, prof = new Float64Array(nb), profT = new Float64Array(nb), profEr = new Float64Array(nb); let t0 = 0, imp0 = [0, 0];
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(3), e.T, one ? 0 : e.Er, fr.U / N, Q_[0], Q_[1]]); }
    if (st === c.warm) { t0 = st * dt; imp0 = [impL, impR]; }
    if (st >= c.warm && st % 10 === 0) { const e = en(); sum.T += e.T; sum.Er += e.Er; sum.U += fr.U / N; sum.n++; let cm = 0;
      for (let A2 = 0; A2 < N; A2++) { const x = S.R[3 * A2]; if (x > Lx / 3 && x < 2 * Lx / 3) cm++; const b = Math.floor(x / Lx * nb); if (b >= 0 && b < nb) { prof[b]++; let ek = 0, er = 0; for (let a = 0; a < 3; a++) { ek += 0.5 * S.M * S.V[3 * A2 + a] ** 2; if (!one) er += 0.5 * S.I * S.w[3 * A2 + a] ** 2; } profT[b] += 2 * ek / 3; profEr[b] += er; } }
      sum.nMid += cm; }
    if (st === c.steps) break;
    if (useF) kick(0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; collideE(S, co, acc); walls(st); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = VW.attractV(S, c.eps, c.rc, per, F, Tq); kick(0.5 * dt); }
  }
  const nw = sum.n, Tm = sum.T / nw, tw = c.steps * dt - t0, A2r = L * L, Pw = [(impL - imp0[0]) / (A2r * tw), (impR - imp0[1]) / (A2r * tw)], nMid = sum.nMid / nw / (Lx / 3 * A2r);
  return { kind, N, n: c.n, Lx, L, T0: c.T, Tw, wallRule: c.wallRule, rule: c.rule, A, u, uW, T: Tm, Er: sum.Er / nw, ratio: one ? null : (sum.Er / nw) / (1.5 * Tm), Um: sum.U / nw, Pw, PwMean: 0.5 * (Pw[0] + Pw[1]), nMid, nRaw: N / (Lx * A2r),
    sigW: [0, 1].map((s) => (nW[s] ? sW[s] / nW[s] : null)), Q: Q_, nWall, nColl: acc.nColl, boundFrac: acc.nEnc ? acc.nBound / acc.nEnc : null,
    prof: Array.from(prof, (v) => v / nw / (Lx / nb * A2r)), profT: Array.from(profT, (v, i) => (prof[i] ? v / prof[i] : null)), profEr: Array.from(profEr, (v, i) => (prof[i] ? v / prof[i] : null)), track: tr };
}

/* ───────── 2 つの部屋(前の枝の simRooms の 'therm' の道の写し —— 部屋の中の返しを collideE 'cmE' に)───────── */
export function simRoomsE(cfg) {
  const c = Object.assign({ kind: 'H', N1: 72, N2: 36, n1: 0.04, n2: 0.01, L: 8, eps: 0.1, rc: P.RC, T1: 1.4, T2: 0.6, sigW: 1, k: 0, Cp: 20, Tp0: 1, steps: 60000, warm: 30000, dt: 0.01, every: 1000, d: VW.DECL.d, Ds: DS, rule: 'cmE', A: null, sLo: null, Tu: 1, sig0: 1, bound: 'top' }, cfg);
  const L = c.L, X1 = c.N1 / (c.n1 * L * L), X2 = c.N2 / (c.n2 * L * L), dt = c.dt, per = [Infinity, L, L];
  const S1 = VW.makeGas(c.kind, c.N1, L, { d: c.d, T: c.T1, Tr: c.T1, k: c.k, Lx: X1, margin: c.sigW + 0.5 * c.d }), S2 = VW.makeGas(c.kind, c.N2, L, { d: c.d, T: c.T2, Tr: c.T2, k: c.k + 101, Lx: X2, margin: c.sigW + 0.5 * c.d });
  for (let i = 0; i < c.N2; i++) S2.R[3 * i] += X1;
  const parts = [S1, S2], one = S1.ns === 1, h2 = 0.5 * S1.d, pp = { Tp: c.Tp0 }, wrnd = mkRnd(314159 + 17 * c.k);
  // スピンの速さの尺度 u は、決めた温度 Tu で(S1 の器の決まり —— 部屋の温度が揃う所を見るので、2 つの部屋で同じ u を置く。宣言)
  const u = Q.uSpin(c.kind, c.Tu, 'S1', 1), A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const cos = parts.map(() => ({ rule: c.rule, sig0: c.sig0, Dmax: (c.rule === 'const' ? c.sig0 : c.Ds) * 1.0000001, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, sigFn: (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) }));
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0 }, Fs = parts.map((S) => [new Float64Array(3 * S.N), new Float64Array(3 * S.N)]);
  let frs = parts.map((S, q) => (c.eps > 0 ? VW.attractV(S, c.eps, c.rc, per, Fs[q][0], Fs[q][1]) : { U: 0, vir: 0 }));
  const kick = (S, F, Tq, hh) => { for (let i = 0; i < 3 * S.N; i++) { S.V[i] += hh * F[i] / S.M; if (!one) S.w[i] += hh * Tq[i] / S.I; } };
  const uEnd = (S, A2, ra) => { if (one) return [S.V[3 * A2], S.V[3 * A2 + 1], S.V[3 * A2 + 2]]; const q = cr([S.w[3 * A2], S.w[3 * A2 + 1], S.w[3 * A2 + 2]], ra); return [S.V[3 * A2] + q[0], S.V[3 * A2 + 1] + q[1], S.V[3 * A2 + 2] + q[2]]; };
  const impulse = (S, A2, ra, j) => { for (let a = 0; a < 3; a++) S.V[3 * A2 + a] += j[a] / S.M; if (!one) { const q = cr(ra, j); for (let a = 0; a < 3; a++) S.w[3 * A2 + a] += q[a] / S.I; } };
  let qFlow = 0, nPart = 0;
  const hit = (S, A2, ra, sx, isPart, q) => { const uu = uEnd(S, A2, ra), un = -uu[0] * sx; if (!(un > 0)) return; let kk = 1 / S.M; if (!one) { const z = cr(ra, [sx, 0, 0]); kk += (z[0] ** 2 + z[1] ** 2 + z[2] ** 2) / S.I; }
    if (isPart) { const Ek = () => { let e = 0; for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * A2 + a] ** 2 + (one ? 0 : 0.5 * S.I * S.w[3 * A2 + a] ** 2); return e; }, e0 = Ek(), Tw = Math.max(1e-6, pp.Tp), s = Math.sqrt(Tw / S.M);
      S.V[3 * A2] = s * wrnd.gauss(); S.V[3 * A2 + 1] = s * wrnd.gauss(); S.V[3 * A2 + 2] = s * wrnd.gauss();
      if (!one) { const sc = Math.sqrt(Tw / S.I); let bx = wrnd.gauss(), by = wrnd.gauss(), bz = wrnd.gauss(); const nx = S.n[3 * A2], ny = S.n[3 * A2 + 1], nz = S.n[3 * A2 + 2], pr = bx * nx + by * ny + bz * nz; bx -= pr * nx; by -= pr * ny; bz -= pr * nz; S.w[3 * A2] = sc * bx; S.w[3 * A2 + 1] = sc * by; S.w[3 * A2 + 2] = sc * bz; }
      const u0 = uEnd(S, A2, ra)[0] * sx, ustar = Math.sqrt(Tw * kk) * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300)); impulse(S, A2, ra, [sx * (ustar - u0) / kk, 0, 0]);
      const dE = e0 - Ek(); pp.Tp += dE / c.Cp; nPart++; if (q === 0) qFlow += dE; return; }
    impulse(S, A2, ra, [sx * 2 * un / kk, 0, 0]); };
  const walls = () => parts.forEach((S, q) => { const lo = q === 0 ? 0 : X1, hi = q === 0 ? X1 : X1 + X2;
    for (let A2 = 0; A2 < S.N; A2++) for (let sa = -1; sa <= 1; sa += 2) { if (one && sa > 0) continue; const ra = one ? [0, 0, 0] : [sa * h2 * S.n[3 * A2], sa * h2 * S.n[3 * A2 + 1], sa * h2 * S.n[3 * A2 + 2]], xa = S.R[3 * A2] + ra[0];
      if (xa < lo + c.sigW) hit(S, A2, ra, +1, q === 1, q); else if (xa > hi - c.sigW) hit(S, A2, ra, -1, q === 0, q); } });
  const Etot = () => { let e = c.Cp * pp.Tp; parts.forEach((S, q) => { const z = Li.energies(S); e += z.et + z.er + frs[q].U; }); return e; };
  const E0 = Etot(); let dEmax = 0; const tr = [], sum = { T: [0, 0], Er: [0, 0], U: [0, 0], Tp: 0, n: 0 };
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) { const z = parts.map((S) => Li.energies(S)); tr.push([+(st * dt).toFixed(3), z[0].T, z[0].Er, z[1].T, z[1].Er, pp.Tp]); dEmax = Math.max(dEmax, Math.abs(Etot() - E0) / Math.abs(E0)); }
    if (st >= c.warm && st % 10 === 0) { parts.forEach((S, q) => { const z = Li.energies(S); sum.T[q] += z.T; sum.Er[q] += z.Er; sum.U[q] += frs[q].U / S.N; }); sum.Tp += pp.Tp; sum.n++; }
    if (st === c.steps) break;
    parts.forEach((S, q) => { if (c.eps > 0) kick(S, Fs[q][0], Fs[q][1], 0.5 * dt); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); cos[q].stamp = st; collideE(S, cos[q], acc); });
    walls();
    parts.forEach((S, q) => { Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); if (c.eps > 0) { frs[q] = VW.attractV(S, c.eps, c.rc, per, Fs[q][0], Fs[q][1]); kick(S, Fs[q][0], Fs[q][1], 0.5 * dt); } });
  }
  const nw = sum.n, side = [0, 1].map((q) => ({ N: parts[q].N, n: q ? c.n2 : c.n1, T: sum.T[q] / nw, Etr: 1.5 * sum.T[q] / nw, Er: sum.Er[q] / nw, U: sum.U[q] / nw }));
  return { kind: c.kind, eps: c.eps, rule: c.rule, Cp: c.Cp, qFlow, side, Tp: sum.Tp / nw, nPart, dEmax, boundFrac: acc.nEnc ? acc.nBound / acc.nEnc : null, track: tr };
}

/* ───────── 混ぜた箱((H) + (M))—— 前の枝の simMixE の写し(返しを collideE 'cmE' に・違う種の対も対の全エネルギーで)─────────
 * 違う種の対の σ: 前の枝の 'rule'((イ) の 2 つの向きの (A u) の平均の根)か 'am'(同じ g_E での足し算の平均)。g は g_E(μ = 対の換算質量 —— H₂ 2・He 4 で 4/3)。 */
export function simMixE2(cfg) {
  const c = Object.assign({ NH: 54, NM: 54, n: 0.02, T: 1, d: 0.28, eH: 0.18, eM: 0.1, rc: P.RC, k: 0, steps: 30000, warm: 10000, thUntil: 4000, dt: 0.008, every: 1000, kappa: 1.28, AH: 1.08, sLoH: 0.5, sLoM: 0.54, cross: 'rule', Ds: DS, rule: 'cmE', bound: 'top' }, cfg);
  const N = c.NH + c.NM, L = Math.cbrt(N / c.n), per = [L, L, L], S0 = Li.makeState(N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k });
  const typ = []; for (let i = 0; i < N; i++) typ.push(Math.floor((i + 1) * c.NM / N) > Math.floor(i * c.NM / N) ? 1 : 0);
  const S = Q.makeMixed(typ, { d: c.d }); S.R.set(S0.R); S.V.set(S0.V); S.n.set(S0.n); S.w.set(S0.w);
  { const f = Math.sqrt(2 / VW.DECL.mHe); for (let i = 0; i < N; i++) if (typ[i]) for (let q = 0; q < 3; q++) { S.V[3 * i + q] *= f; S.w[3 * i + q] = 0; }
    const Pm = [0, 0, 0]; let Mt = 0; for (let i = 0; i < N; i++) { Mt += S.Mi[i]; for (let q = 0; q < 3; q++) Pm[q] += S.Mi[i] * S.V[3 * i + q]; } for (let i = 0; i < N; i++) for (let q = 0; q < 3; q++) S.V[3 * i + q] -= Pm[q] / Mt; }
  const uH = Q.uSpin('H', c.T), uM = Q.uSpin('M', c.T), rho = c.AH / c.kappa, au = Q.crossAu(c.T, c.kappa, rho), sLoX = 0.5 * (c.sLoH + c.sLoM);
  const sHH = (g) => VW.sigEnc(g, uH, { Ds: c.Ds, A0: c.AH, sLo: c.sLoH }), sMM = (g) => VW.sigEnc(g, uM, { Ds: c.Ds, A0: c.kappa, sLo: c.sLoM });
  const sX = c.cross === 'am' ? (g) => 0.5 * (sHH(g) + sMM(g)) : (g) => VW.sigEnc(g, 1, { Ds: c.Ds, A0: au.mean, sLo: sLoX });
  const stat = [[0, 0], [0, 0], [0, 0]];
  const sigFn = (ta, tb, g) => { const s = ta === tb ? (ta ? sMM(g) : sHH(g)) : sX(g), j = ta === tb ? (ta ? 1 : 0) : 2; stat[j][0] += s; stat[j][1]++; return s; };
  const epsOf = (ta, tb) => (ta === tb ? (ta ? c.eM : c.eH) : Math.sqrt(c.eH * c.eM));
  const co = { rule: c.rule, Dmax: c.Ds * 1.0000001, per, mem: new Map(), stamp: 0, sigFn, eps: 1, epsOf, rc: c.rc, Ds: c.Ds, bound: c.bound };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0 }, fo = { on: true, F: new Float64Array(3 * N), Tq: new Float64Array(3 * N), epsOf, rc: c.rc, r: null };
  fo.r = Q.forceG(S, epsOf, c.rc, per, fo.F, fo.Tq);
  const tr = () => { let tH = 0, tM = 0, er = 0; for (let i = 0; i < N; i++) { let q = 0; for (let z = 0; z < 3; z++) q += 0.5 * S.Mi[i] * S.V[3 * i + z] ** 2; if (typ[i]) tM += q; else { tH += q; for (let z = 0; z < 3; z++) er += 0.5 * S.Ii[i] * S.w[3 * i + z] ** 2; } } return { TH: 2 * tH / (3 * c.NH), TM: 2 * tM / (3 * c.NM), Er: er / c.NH, T: 2 * (tH + tM) / (3 * N), Etot: tH + tM + er }; };
  let E0 = tr().Etot + fo.r.U, dEmax = 0; const sum = { T: 0, TH: 0, TM: 0, Er: 0, Fv: 0, n: 0 }, blocks = []; let vir0 = 0, t0 = 0, st0 = [];
  for (let st = 0; st <= c.steps; st++) {
    if (st === c.thUntil) { E0 = tr().Etot + fo.r.U; dEmax = 0; }
    if (st % c.every === 0 && st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(tr().Etot + fo.r.U - E0) / Math.abs(E0));
    if (st === c.warm) { vir0 = acc.vir; t0 = st * c.dt; st0 = stat.map((q) => q.slice()); }
    if (st >= c.warm && st % 10 === 0) { const e = tr(); sum.T += e.T; sum.TH += e.TH; sum.TM += e.TM; sum.Er += e.Er; sum.Fv += fo.r.vir; sum.n++; if (st % 4000 === 0) blocks.push(e.TH / e.TM); }
    if (st === c.steps) break;
    if (st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = tr(), f = Math.sqrt(c.T / e.T), fw = e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let j = 0; j < 3 * N; j++) { S.V[j] *= f; S.w[j] *= fw; } }
    stepE(S, co, acc, c.dt, fo, st);
  }
  const nw = sum.n, Tm = sum.T / nw, V = L ** 3, tw = c.steps * c.dt - t0, Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), Pt = Pkin + Pcol + Patt;
  const sig = stat.map((q, j) => (q[1] - st0[j][1] > 0 ? (q[0] - st0[j][0]) / (q[1] - st0[j][1]) : null));
  return { NH: c.NH, NM: c.NM, n: c.n, T0: c.T, cross: c.cross, rule: c.rule, T: Tm, TH: sum.TH / nw, TM: sum.TM / nw, THoverTM: (sum.TH / nw) / (sum.TM / nw), Er: sum.Er / nw, ratio: (sum.Er / nw) / (1.5 * sum.TH / nw), P: Pt, Z: Pt / (c.n * Tm), sigHH: sig[0], sigMM: sig[1], sigHM: sig[2], au, dEmax, blocks, boundFrac: acc.nEnc ? acc.nBound / acc.nEnc : null };
}
