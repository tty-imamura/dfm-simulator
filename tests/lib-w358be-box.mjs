// 第359便be: 力の形(u = E (1/r)^12 + 引き合い)の箱を、当て直した数の組で数え直す —— 面の表・見込み・濃い側の圧縮・水素の圧縮・箱の粘性
//   前の枝の lib(tests/lib-w358bb-forcebox.mjs・tests/lib-w358az-thermo.mjs・tests/lib-w358ba-force.mjs)を import して口を借り、本文は変えない。診断だけ。
//   数の組 P を引数で渡す(前の lib の makeSys は E・eps・nu を cfg から読む —— 渡さないと前の lib の PAR)。
//
// ■ 式の 1 枚(走行の前に書いた —— 前の lib と違う所だけ)
// (P) 数の組: PAR_NEW = He E 0.6694133809382612・ε 0.15244362638202988/H₂ E 1.2338286454779306・ε 0.2367709862833806・ν 12・r_c 4
//     (的: He B(293.153 K) 11.863・B(23.2 K) 0/通常の水素 B(298.15 K) 14.38・B(98.15 K) −2.98 —— 当て直さない)。PAR_OLD = 前の lib の PAR(零試験と並べる列)。
// (S) 面の当てと見込み: 前の lib の器の PRED の手順の写し(fitSurface・adiabat・ecOf・delta・cycleQT・Bpoly・surfU・surfUg・200 回の揺らし)。違うのは P を渡すことだけ。
// (H) 水素の圧縮の箱の見る所(走行の前に固定): 主 = T_eq の倍率。T_eq = (並進 + 回転の運動エネルギー) ÷ (5/2 N) = (3/2 T_kin + E_rot/N) ÷ (5/2)(窓の平均)。
//     並べる = T_kin の倍率。比べる式の値 = 押しの外れの 1 次の式(c_v 5/2・B は P の積分 —— 向きの表 種 2・K 8000・nR 960 —— を ln T の 4 次に当てたもの・始め = その走行の W0 の T_eq)と、
//     薄い極限 2^{2/5}。
// (G) 箱の粘性: 前の lib の器の VISC の写し(グリーン–久保・3 つの非対角の平均)—— P を渡す・粒の数を引数に。
// (K) 2 つの粒の式の η(300 K): 前の lib の etaDiffF(nS 20000・種 41 —— 前の枝の主の値と同じ引き方)に P を渡す。
// (Z) 零試験: z1 周期の箱(PAR_OLD)= 前の枝の正本の数(bit)/z2 圧縮の箱(PAR_OLD・熱を逃がさない・逃がす)= 前の枝の正本の数(bit)/
//     z3 見込み(PAR_OLD・前の枝の面の正本)= 前の枝の見込みの正本(A・A′・A″・B・Δ・1 周 —— bit)/z4 水素の圧縮の箱(PAR_OLD)= 前の lib の既定の走行(bit)・PAR_NEW では違う/
//     z5 PAR_NEW の B が的(1e-3 の内)/z6 2 つの粒の η(PAR_OLD・短い標本)= 前の lib の既定の数(bit)。
export const LIB_VERSION = 'w358be-box-lib-1';
import * as G from './lib-w358bb-forcebox.mjs';
const F = G.F, Z = G.Z;
export { G, F, Z };

export const PAR_NEW = Object.freeze({ M: Object.freeze({ E: 0.6694133809382612, eps: 0.15244362638202988, nu: 12 }), H: Object.freeze({ E: 1.2338286454779306, eps: 0.2367709862833806, nu: 12 }) });
export const PAR_OLD = G.PAR;
export const T0 = G.T300, RC = G.RC;
const pk = (P, kind) => ({ E: P[kind].E, eps: P[kind].eps, nu: P[kind].nu });

/** 周期の箱(前の lib の simBoxS に P を渡す) */
export const box = (cfg, P) => G.simBoxS(Object.assign({}, cfg, pk(P, cfg.kind ?? 'M')));
/** 壁の箱の段(前の lib の simSqueezeG に P を渡す) */
export const squeeze = (cfg, P) => G.simSqueezeG(Object.assign({}, cfg, pk(P, cfg.kind ?? 'M')));

/** 窓の T_eq(水素)= (3/2 T_kin + E_rot/N) ÷ (5/2) */
export const Teq = (w) => (1.5 * w.Tkin + w.Er) / 2.5;

/** He の B(T)(ln T の 6 次 —— 前の lib の Bpoly に P.M) */
export const BpolyM = (P) => G.Bpoly(T0, P.M);
/** H₂ の B(T)(前の枝の器の SQ の作り —— 表の 7 点を ln T の 4 次に) */
export function BpolyH(P, o = {}) {
  const tab = o.tab ?? F.tableHf(12, { K: o.K ?? 8000, nR: 960, seed: 2 }), lt = [0.7, 0.85, 1, 1.2, 1.45, 1.75, 2.1].map((f) => f * T0), bv = lt.map((T) => F.B2Hf(T, tab, P.H.E, P.H.eps));
  const beta = Z.wls(lt.map((T) => { const l = Math.log(T / T0); return [1, l, l * l, l ** 3, l ** 4]; }), bv, bv.map(() => 1)).beta;
  return { f: (T) => { const l = Math.log(T / T0); return beta[0] + l * (beta[1] + l * (beta[2] + l * (beta[3] + l * beta[4]))); }, lt, bv, tab };
}

const ms = (v) => { const m = v.reduce((x, y) => x + y, 0) / v.length, sd = v.length > 1 ? Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / (v.length - 1)) : null; return { m, sd, se: sd == null ? null : sd / Math.sqrt(v.length), n: v.length }; };
export { ms };

/** 面の行(rows —— 前の器の SURF の行の形)→ 点(種で平均・誤差は種の散りと塊の誤差の大きい方)—— 前の器の PRED の写し */
export function pointsOf(raw) {
  const groups = {}; for (const r of raw) (groups[`${r.n}|${r.fT}`] ||= []).push(r);
  return Object.values(groups).map((g) => { const T = ms(g.map((r) => r.T)), Zs = ms(g.map((r) => r.Z)), us = ms(g.map((r) => r.u)), blkZ = Math.sqrt(g.reduce((s, r) => s + r.seZ ** 2, 0)) / g.length, blkU = Math.sqrt(g.reduce((s, r) => s + r.seU ** 2, 0)) / g.length;
    return { n: g[0].n, fT: g[0].fT, T: T.m, Z: Zs.m, seZ: Math.max(Zs.se ?? 0, blkZ), u: us.m, seU: Math.max(us.se ?? 0, blkU), ur: ms(g.map((r) => r.ur)).m, ua: ms(g.map((r) => r.ua)).m, nSeeds: g.length, seZseed: Zs.se, seZblk: blkZ, seUseed: us.se, seUblk: blkU }; });
}

/** 見込み A・A′・A″・B・Δ・1 周(前の器の PRED の写し —— P を渡す)。戻りは前の器の正本の形 */
export function predict(raw, P, o = {}) {
  const n0 = o.n0 ?? 0.05, n1 = o.n1 ?? 0.1, N = o.N ?? 216, Bp = BpolyM(P), Bf = Bp.f, PM = P.M;
  const pts = pointsOf(raw);
  const fit = Z.fitSurface(pts, T0, Bf), L0 = Math.cbrt(N / n0), Xof = (n) => L0 * n0 / n, PP = Object.assign({ rc: RC }, PM);
  const tabFit = (fn) => { const tb = Array.from({ length: 41 }, (x, i) => { const n = n0 * 0.9 * Math.pow(n1 * 1.1 / (n0 * 0.9), i / 40); return [Math.log(n / n0), fn(n)]; });
    const b = Z.wls(tb.map(([l]) => [1, l, l * l, l * l * l]), tb.map((q) => q[1]), tb.map(() => 1)).beta, f = (n) => { const l = Math.log(n / n0); return b[0] + l * (b[1] + l * (b[2] + l * b[3])); };
    return { f, maxErr: Math.max(...tb.map(([l, v]) => Math.abs(f(n0 * Math.exp(l)) - v))) / T0 }; };
  const sA = tabFit((n) => Z.surfU(n, Xof(n), PM.eps, RC)), sG = tabFit((n) => G.surfUg(n, Xof(n), PP, T0));
  const pred = (ft, Ts) => { const B = Z.adiabat(ft.Zf, Z.ecOf(ft.Qf), n0, n1, Ts), Aa = Z.adiabat(ft.Zf, ft.uf, n0, n1, Ts), Ap = Z.adiabat(ft.Zf, (n, T) => ft.uf(n, T) + sA.f(n), n0, n1, Ts), App = Z.adiabat(ft.Zf, (n, T) => ft.uf(n, T) + sG.f(n), n0, n1, Ts);
    return { A: Aa, B, Ap, App, D: [0.0125, 0.05, 0.0707, 0.1].map((n) => Z.delta(ft.Zf, ft.uf, n, T0) / T0), cyc: Z.cycleQT(ft.Zf, ft.uf, n0, n1, T0) }; };
  const p0 = pred(fit, T0);
  let sd = 12345; const rnd = () => { sd = (sd * 1103515245 + 12345) % 2147483648; return (sd + 0.5) / 2147483648; }, gau = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  const bs = []; for (let it = 0; it < (o.nBoot ?? 200); it++) { const pp = pts.map((q) => Object.assign({}, q, { Z: q.Z + q.seZ * gau(), u: q.u + q.seU * gau() })); const ft = Z.fitSurface(pp, T0, Bf), q = pred(ft, T0);
    bs.push([q.A.T, q.B.T, q.Ap.T, q.App.T, q.A.T - q.B.T, q.A.p, q.B.p, q.A.W / T0, ...q.D, q.cyc.sum]); }
  const names = ['A_T', 'B_T', 'Ap_T', 'App_T', 'AmB_T', 'A_p', 'B_p', 'A_W', 'D0125', 'D05', 'D0707', 'D1', 'cyc'];
  const out = {};
  out.boot = Object.fromEntries(names.map((nm, i) => [nm, ms(bs.map((r) => r[i]))]));
  const pH = pred(fit, 1.02 * T0); out.slope = { A: (pH.A.T - p0.A.T) / 0.02, B: (pH.B.T - p0.B.T) / 0.02, Ap: (pH.Ap.T - p0.Ap.T) / 0.02, App: (pH.App.T - p0.App.T) / 0.02 };
  out.meta = { n0, n1, N, T0, Bpoly: { maxErr: Bp.maxErr, range: Bp.range }, B0: Bf(T0), P: PM };
  out.pts = pts; out.fit = { cZ: fit.cZ, cU: fit.cU, chi2Z: fit.chi2Z, chi2U: fit.chi2U, dofZ: fit.dofZ, dofU: fit.dofU, res: fit.res };
  out.pred = { A: p0.A, B: p0.B, Ap: p0.Ap, App: p0.App, D: p0.D, cyc: p0.cyc, surf: { A0: sA.f(n0) / T0, A1: sA.f(n1) / T0, G0: sG.f(n0) / T0, G1: sG.f(n1) / T0, maxErr: [sA.maxErr, sG.maxErr] }, v1: F.adiabat1(1.5, n0, T0, Bf, n1 / n0) };
  return out;
}

/** 箱の粘性(前の器の VISC の写し)。P を渡す */
export function viscBox(o, P) {
  const r = box({ kind: 'M', N: o.N ?? 216, n: o.n ?? 0.05, T: T0, dt: o.dt ?? 0.002, k: o.k ?? 1, thSteps: o.th ?? 2000, tRun: o.tRun ?? 1000, stress: true, sEvery: o.sEvery ?? 5 }, P);
  const s = r.stress, m = s.length / 3, h = r.sEvery * r.dt, lagMax = Math.round((o.tCorr ?? 40) / h), C = new Float64Array(lagMax + 1);
  for (let c = 0; c < 3; c++) for (let L = 0; L <= lagMax; L++) { let a = 0; for (let i = 0; i + L < m; i++) a += s[3 * i + c] * s[3 * (i + L) + c]; C[L] += a / (m - L) / 3; }
  const cum = []; let I = 0; for (let L = 0; L <= lagMax; L++) { I += (L === 0 || L === lagMax ? 0.5 : 1) * C[L] * h; cum.push(I * r.V / r.T); }
  const nb = 4, blk = []; for (let b = 0; b < nb; b++) { const i0 = Math.floor(b * m / nb), i1 = Math.floor((b + 1) * m / nb), Cb = new Float64Array(lagMax + 1);
    for (let c = 0; c < 3; c++) for (let L = 0; L <= lagMax; L++) { let a = 0; for (let i = i0; i + L < i1; i++) a += s[3 * i + c] * s[3 * (i + L) + c]; Cb[L] += a / (i1 - i0 - L) / 3; }
    const cb = []; let Ib = 0; for (let L = 0; L <= lagMax; L++) { Ib += (L === 0 || L === lagMax ? 0.5 : 1) * Cb[L] * h; cb.push(Ib * r.V / r.T); } blk.push(cb); }
  const etaU = F.etaUnit('M', F.UNITS.ell, F.UNITS.tau);
  const at = (tc) => { const L = Math.min(lagMax, Math.round(tc / h)); return { tc, eta: cum[L], etaPhys: cum[L] * etaU, blk: blk.map((b) => b[L]) }; };
  delete r.stress; delete r.blocks;
  return { box: r, h, C0: C[0], etaU, tc: [10, 20, 30, 40].map(at), cum: cum.filter((x, i) => i % 10 === 0) };
}

/** 2 つの粒の式の η(前の lib の etaDiffF に P) */
export const eta2 = (K, P, o = {}) => F.etaDiffF(F.toT(K), 'M', { E: P.M.E, nu: P.M.nu, eps: P.M.eps, nS: o.nS ?? 20000, seed: o.seed ?? 41 });
