// 第359便av(前倒し —— 論文 5 の探索の第 35 ラウンドの版): **粘性の温度への依り方を決める線 x = p ×(1/2 − s)= 1/6 の上を走査し、独立の見る所が、線の上のどこを指すかを数える**
// 注(2026-11-29): この lib の注の「主の候補」「並べる列」は、書いた時点の呼び名(「主の候補」= 鏡の形 —— 指数 0・冪 1/3)。原仮定者の回答(2026-11-29)で、気体の圧力の主の候補は、力の形(冪 12)に替わり、鏡の形は並べる列に成った。式と数の行は、書いた時点のまま。
//   原仮定者の回答(2026-11-28)「推奨。…「スピンのエネルギー(熱)は温度の 0.7 乗」が根拠」・同「アプリは、計算が合うものを採用する」
//   前の版の lib(tests/lib-w358au-spin32.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (L) 線: 粘性の温度への依り方は、ほぼ x = p(1/2 − s) の 1 つの数で決まる(前の版の格子の読み)。s 1/3・p 1 は x = 1/6。
//     格子(走行の前に固定 —— 足さない・間を詰めない): 線 x = 1/6 の上の 5 点 (s, p) = (1/3, 1)・(1/4, 2/3)・(1/6, 1/2)・(1/12, 2/5)・(0, 1/3) × D_s 2.5 —— 2 つの気体。
//     (1/3, 1) は前の版の正本を引く(数え直さない —— 零試験で 1 点だけ解き直して bit で同じを見る)。主は選ばない(表を並べる)。(1/3, 1) を「主の候補」・ほかを「並べる列」と書く。
// (F) 的・当て直す数(気体ごとに A・ε)・解く範囲・標本・収まり・見る所は、前の版と同じ(前の版の solve2・BatD・etaD をそのまま使う)。
//     的(与えられた値(文献の値・未照合)): He B(293.153 K) 11.863・B(23 K) = 0(確度の低い値)/H₂ B(298.15 K) 14.38(通常)・B(100 K) −2.52(パラ —— 別の系列)。
//     入れ替え(頑健さ —— 入れ替えと明記した別の表): H₂ の的を B(298.15 K) 14.38・B(50 K) −33.85 に替え、B(100 K)・B(80 K) を見る所に回す。
// (O) 見る所(当てに使わない): η(100・200・300・500 K)の傾き(指数と冪の線の出どころ —— 独立の見る所ではない)・η(300 K)・He B(223.152 K) 12.091・パラ水素 B(80 K) −10.42・B(50 K) −33.85。
//     幅(走行の前に固定): 粘性の大きさ ±10%・押しの外れ 2σ(σ = その行の標本の誤差)。
// (E) 低い温度の誤差を詰める: B(80 K)・B(50 K) を、標本 4 倍(4.8 万 + 束 24 万)・別の種 3 つで数え直す(A・ε は当て直しの解)。
//     的の誤差の伝わり: 的の温度の B と B(80・50 K) を、A・ε を 2% ずらして同じ種で数え(差の勾配)、
//     cov(A, ε) = J⁻¹ diag(err²) J⁻ᵀ(J は同じ種で取り直したヤコビアン・err は的の温度の標本の誤差)→ σ_B = √(g cov gᵀ)。
// (X) 箱の粘性: 前の版の箱(simVisc)は p 1 の決まりしか持たない。p ≠ 1 の箱のために、その写しに σ(g) の口(sFnOf)を 1 つだけ足した simViscF を置く。
//     零試験: 口を渡さなければ、前の版の simVisc と bit で同じ(短い走行)。運動・帳簿は変えていない。
export const LIB_VERSION = 'w358av-line-lib-1';
import * as U from './lib-w358au-spin32.mjs';
import * as L from './lib-w358at-soft.mjs';
import * as S from './lib-w358as-spinT.mjs';
import * as H2 from './lib-w358h-diatom2.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';

const DS = Q.DS;
const uSpinS = S.uSpinS;
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** 線 x = p(1/2 − s) */
export const xOf = (s, p) => p * (0.5 - s);
/** 格子(走行の前に固定)—— 引数の字(分数)と数 */
export const LINE = Object.freeze([['1/3', '1'], ['1/4', '2/3'], ['1/6', '1/2'], ['1/12', '2/5'], ['0', '1/3']].map(([s, p]) => Object.freeze({ s: U.parseExp(s), p: U.parseExp(p), sStr: s, pStr: p, Ds: 2.5 })));
export const TARGETS_SWAP = Object.freeze({ H: { pts: [[298.15, 14.38], [50, -33.85]], note: 'B(298.15 K)通常の水素・B(50 K)パラ水素 —— 入れ替え(100 K・80 K を見る所に回す)' } });
export const BAND = Object.freeze({ eta: 0.10, nSigB: 2 });

const inv2 = (J) => { const det = J[0][0] * J[1][1] - J[0][1] * J[1][0]; return [[J[1][1] / det, -J[0][1] / det], [-J[1][0] / det, J[0][0] / det]]; };
/** 的の誤差の伝わり: J(的の B の A・ε への勾配 2×2)・err(的の B の標本の誤差 2)・g(見る B の勾配 1×2)→ σ */
export function propagate(J, err, g) {
  const Ji = inv2(J), cov = [[0, 0], [0, 0]];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) cov[i][j] = Ji[i][0] * Ji[j][0] * err[0] ** 2 + Ji[i][1] * Ji[j][1] * err[1] ** 2;
  const v = g[0] * g[0] * cov[0][0] + 2 * g[0] * g[1] * cov[0][1] + g[1] * g[1] * cov[1][1];
  return { sigma: Math.sqrt(Math.max(0, v)), cov, sdA: Math.sqrt(cov[0][0]), sdEps: Math.sqrt(cov[1][1]), corr: cov[0][1] / Math.sqrt(cov[0][0] * cov[1][1]) };
}

/* ───────── (X) 箱の粘性 —— 前の版の simVisc(tests/lib-w358as-spinT.mjs)の写し。違いは simViscF の σ(g) の口(sFnOf)だけ ─────────
 * 返し・引き合い・掛け直しは前の枝と同じ式・同じ順(零試験で E.simE2 と bit で同じ)。足したのは、テンソルの帳簿だけ(運動を変えない)。 */
function pairU1(S, A, B, Dx, Dy, Dz, eps, rc) {
  const isM = S.ns === 1, hA = isM ? 0 : 0.5 * S.d, hB = isM ? 0 : 0.5 * S.d, n = S.n; let U = 0;
  for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { if ((isM && sa > 0) || (isM && sb > 0)) continue;
    const dx = Dx + sb * hB * n[3 * B] - sa * hA * n[3 * A], dy = Dy + sb * hB * n[3 * B + 1] - sa * hA * n[3 * A + 1], dz = Dz + sb * hB * n[3 * B + 2] - sa * hA * n[3 * A + 2], r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (r < rc && r > 0) U += -eps * (1 / r - 1 / rc); }
  return U;
}
function collideT(S, o, acc) {
  const { N, R, V: Vv, n, w } = S, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const rule = o.rule, Dmax = o.Dmax, dH = S.d, one = S.ns === 1;
  const MA = S.M, MB = S.M, IA = S.I, IB = S.I, hA = one ? 0 : 0.5 * dH, hB = hA, tt = one ? 1 : 0;
  const dMax = one ? 0 : dH, cut2 = (Dmax + dMax) * (Dmax + dMax);
  const pairs = H2.cellPairs(R, N, per, Math.max(Dmax + dMax, 1.0)), nP = pairs.length, cm = rule === 'cm' || rule === 'cmE';
  for (let p = 0; p < nP; p++) {
    const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    const R2 = Dx * Dx + Dy * Dy + Dz * Dz;
    if (R2 > cut2) continue;
    let sgPair = o.sig0;
    if (cm) {
      const De = Dmax + hA + hB; if (!(R2 < De * De)) continue;
      const key = A * N + B; let q = o.mem.get(key);
      if (q === undefined) { const gx = Vv[3 * B] - Vv[3 * A], gy = Vv[3 * B + 1] - Vv[3 * A + 1], gz = Vv[3 * B + 2] - Vv[3 * A + 2], g2 = gx * gx + gy * gy + gz * gz; let g = Math.sqrt(g2), bound = false;
        if (rule === 'cmE') { const mu = MA * MB / (MA + MB); let X = 0; if (!one) X += 0.5 * IA * (w[3 * A] ** 2 + w[3 * A + 1] ** 2 + w[3 * A + 2] ** 2); if (!one) X += 0.5 * IB * (w[3 * B] ** 2 + w[3 * B + 1] ** 2 + w[3 * B + 2] ** 2);
          if (o.eps > 0) X += pairU1(S, A, B, Dx, Dy, Dz, o.eps, o.rc);
          const gE2 = g2 + 2 * X / mu; if (gE2 > 0) g = Math.sqrt(gE2); else { bound = true; g = o.bound === 'floor' ? (o.gFloor ?? 0) : 0; acc.nBound = (acc.nBound || 0) + 1; } }
        q = { s: bound && o.bound !== 'floor' ? o.Ds : o.sigFn(tt, tt, g), t: o.stamp }; o.mem.set(key, q); acc.nEnc++; acc.sEnc += q.s; } else q.t = o.stamp;
      sgPair = q.s;
    }
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      if ((one && sa > 0) || (one && sb > 0)) continue;
      const ra = one ? [0, 0, 0] : [sa * hA * n[3 * A], sa * hA * n[3 * A + 1], sa * hA * n[3 * A + 2]], rb = one ? [0, 0, 0] : [sb * hB * n[3 * B], sb * hB * n[3 * B + 1], sb * hB * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = one ? [0, 0, 0] : cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = one ? [0, 0, 0] : cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2);
      if (!(r < sgPair)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / MA, kB = 1 / MB; if (!one) { const ca = cr(ra, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / IA; } if (!one) { const cb = cr(rb, [ex, ey, ez]); kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / IB; }
      const k = kA + kB, gn = gr / r, J = -2 * gn / k;
      Vv[3 * A] -= J * ex / MA; Vv[3 * A + 1] -= J * ey / MA; Vv[3 * A + 2] -= J * ez / MA;
      Vv[3 * B] += J * ex / MB; Vv[3 * B + 1] += J * ey / MB; Vv[3 * B + 2] += J * ez / MB;
      if (!one) { w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / IA; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / IA; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / IA; }
      if (!one) { w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / IB; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / IB; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / IB; }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
      acc.G[0] += 0.5 * (Dx * ey + Dy * ex) * J; acc.G[1] += 0.5 * (Dx * ez + Dz * ex) * J; acc.G[2] += 0.5 * (Dy * ez + Dz * ey) * J;
    }
  }
  if (cm) for (const [kk, q] of o.mem) if (q.t !== o.stamp) o.mem.delete(kk);
}
/** 引き合い('r2')—— VW.attractV と同じ並び・同じ式 + 重心どうしの D ⊗ F の非対角(対称の平均) */
function attractT(S, eps, rc, per, F, Tq, Wt) {
  const { N, R, n, d } = S, one = S.ns === 1, h2 = 0.5 * d, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); Tq.fill(0); Wt.fill(0);
  let U = 0, vir = 0; const rc2 = rc * rc, irc = 1 / rc, cutC = (rc + d) * (rc + d);
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cutC) continue;
    if (one) { const r2 = Dx * Dx + Dy * Dy + Dz * Dz; if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * Dx / r, fy = -f * Dy / r, fz = -f * Dz / r;
      U += -eps * (1 / r - irc); vir += Dx * fx + Dy * fy + Dz * fz; F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      Wt[0] += 0.5 * (Dx * fy + Dy * fx); Wt[1] += 0.5 * (Dx * fz + Dz * fx); Wt[2] += 0.5 * (Dy * fz + Dz * fy); continue; }
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const rax = sa * h2 * n[3 * A], ray = sa * h2 * n[3 * A + 1], raz = sa * h2 * n[3 * A + 2], rbx = sb * h2 * n[3 * B], rby = sb * h2 * n[3 * B + 1], rbz = sb * h2 * n[3 * B + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r;
      U += -eps * (1 / r - irc) - 0; vir += Dx * fx + Dy * fy + Dz * fz;
      F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      Tq[3 * B] += rby * fz - rbz * fy; Tq[3 * B + 1] += rbz * fx - rbx * fz; Tq[3 * B + 2] += rbx * fy - rby * fx;
      Tq[3 * A] -= ray * fz - raz * fy; Tq[3 * A + 1] -= raz * fx - rax * fz; Tq[3 * A + 2] -= rax * fy - ray * fx;
      Wt[0] += 0.5 * (Dx * fy + Dy * fx); Wt[1] += 0.5 * (Dx * fz + Dz * fx); Wt[2] += 0.5 * (Dy * fz + Dz * fy);
    }
  }
  return { U, vir };
}
/** 箱の粘性。cfg は E.simE2 と同じ + s(スピンの指数)・blk(塊の步数)・cuts(t_f の倍の並び)。form は 'r2' だけ。 */
export function simViscF(cfg) {
  const c = Object.assign({ kind: 'M', N: 64, n: 0.05, T: 1, eps: 0.1, rc: P.RC, sig0: 1, form: 'r2', rule: 'const', k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: 0.01, every: 500,
    d: VW.DECL.d, Ds: DS, A: null, s: 0.5, TB: 1, sLo: null, thSep: false, bound: 'top', gFloorF: 0.1, blk: 10, cuts: [2, 4, 8, 12], cutMain: 8 }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), dt = c.dt, kind = c.kind;
  const S = VW.makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S.ns === 1, per = [L, L, L];
  const u = uSpinS(kind, c.T, c.s, c.TB), A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, Dmax, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, gFloor: c.gFloorF * u, sigFn: c.sFnOf ? ((f) => (ta, tb, g) => f(g))(c.sFnOf(u, A, sLo)) : (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0, G: new Float64Array(3) }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N), Wt = new Float64Array(3);
  const attr = () => attractT(S, c.eps, c.rc, per, F, Tq, Wt);
  const kick = (hh) => { const { M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } };
  let fr = useF ? attr() : { U: 0, vir: 0 };
  const en = () => Li.energies(S);
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0; const tr = [];
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, E: 0, E2: 0, n: 0 };
  let vir0 = 0, t0 = 0, nC0 = 0, enc0 = [0, 0, 0];
  const flux = [[], [], []], cur = new Float64Array(3); let nb = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; enc0 = [acc.nEnc, acc.sEnc, acc.nBound]; acc.G.fill(0); cur.fill(0); nb = 0; }
    if (st >= c.warm && st % 10 === 0) { const e = en(), Et = (e.et + e.er + fr.U) / N; sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.E += Et; sum.E2 += Et * Et; sum.n++; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; if (!one) S.w[i] *= fw; } }
    if (useF) kick(0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; collideT(S, co, acc); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = attr(); kick(0.5 * dt); }
    if (st >= c.warm) { const M = S.M; let kxy = 0, kxz = 0, kyz = 0; for (let i = 0; i < N; i++) { const vx = S.V[3 * i], vy = S.V[3 * i + 1], vz = S.V[3 * i + 2]; kxy += M * vx * vy; kxz += M * vx * vz; kyz += M * vy * vz; }
      cur[0] += (kxy + (useF ? Wt[0] : 0)) * dt + acc.G[0]; cur[1] += (kxz + (useF ? Wt[1] : 0)) * dt + acc.G[1]; cur[2] += (kyz + (useF ? Wt[2] : 0)) * dt + acc.G[2]; acc.G.fill(0);
      if (++nb === c.blk) { for (let q = 0; q < 3; q++) flux[q].push(cur[q] / (c.blk * dt)); cur.fill(0); nb = 0; } }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = L * L * L, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), Pt = Pkin + Pcol + Patt;
  const nCw = acc.nColl - nC0, tf = N * tw / (2 * Math.max(1, nCw)), dB = c.blk * dt, K = flux[0].length;
  const etaAt = (mult) => { const J = Math.max(1, Math.round(mult * tf / dB)); const per3 = flux.map((p) => { const m = p.reduce((x, y) => x + y, 0) / K, z = p.map((v) => v - m); let s = 0;
      for (let j = 0; j <= J; j++) { let cj = 0; for (let i = 0; i + j < K; i++) cj += z[i] * z[i + j]; cj /= (K - j); s += (j === 0 ? 0.5 : 1) * cj; } return dB * s / (V * Tm); }); return { mult, J, eta: per3.reduce((x, y) => x + y) / 3, comps: per3 }; };
  const etas = c.cuts.map(etaAt), main = etas.find((q) => q.mult === c.cutMain) ?? etaAt(c.cutMain);
  // 時間を 4 つに割った塊ごとの η(主の切る長さで)—— 走行の内の揺れ
  const quarters = [0, 1, 2, 3].map((qq) => { const a0 = Math.floor(qq * K / 4), a1 = Math.floor((qq + 1) * K / 4), J = main.J; const v = flux.map((p) => { const sub = p.slice(a0, a1), Kq = sub.length, m = sub.reduce((x, y) => x + y, 0) / Kq, z = sub.map((x) => x - m); let s = 0;
      for (let j = 0; j <= J; j++) { let cj = 0; for (let i = 0; i + j < Kq; i++) cj += z[i] * z[i + j]; cj /= (Kq - j); s += (j === 0 ? 0.5 : 1) * cj; } return dB * s / (V * Tm); }); return v.reduce((x, y) => x + y) / 3; });
  const nEncW = acc.nEnc - enc0[0];
  return { kind, N, n: c.n, L, T0: c.T, eps: c.eps, rule: c.rule, s: c.s, u, A, dt, T: Tm, Er: Erm, ratio: one ? null : Erm / (1.5 * Tm), Z: Pt / (c.n * Tm), nColl: acc.nColl, tf, tw, K,
    eta: main.eta, etaComps: main.comps, etas, quarters, sigEncMean: nEncW > 0 ? (acc.sEnc - enc0[1]) / nEncW : null, boundFrac: nEncW > 0 ? (acc.nBound - enc0[2]) / nEncW : null,
    eRel: (e1.et + e1.er + fr.U - E0) / Math.abs(E0), dEmax, track: tr };
}
