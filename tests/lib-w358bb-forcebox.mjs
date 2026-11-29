// 第359便bb: 距離で決まる押し返す力の形(物理化学の側の「柔らかい球」の形 —— 並べる列)の箱を、濃い側・2 つの部屋・熱を逃がす段・水素・混ぜた気体で数える
// 注(2026-11-29): この lib の注の「並べる列」は、書いた時点の呼び名。原仮定者の回答(2026-11-29)で、この力の形(冪 12)が、気体の圧力の主の候補に成った(物理化学の側の「柔らかい球」と同じ形 —— 形そのものに、仮説に固有の所は無い)。式と数の行は、書いた時点のまま。
//   この形は、物理化学の側の形(位置のエネルギー V(r) を持つ押し返し)を、比べるために並べた列である。
//   前の枝の lib(tests/lib-w358ba-force.mjs・tests/lib-w358az-thermo.mjs・tests/lib-w358ay-rooms.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (V) 力の形: 前の lib の pot と同じ —— u(r) = E (1/r)^ν − E r_c^{−ν} − ε (1/r − 1/r_c)(r < r_c = 4)。力は ずらす前の式の微分。
//     数(当て直さない —— 前の lib の当て直しの値): He E 0.6663142285393399・ε 0.15129648317009506/H₂(端の原子どうし)E 1.2442792135346585・ε 0.23779519813128067・ν 12。
// (X) 箱: 前の lib の simBoxF(周期)・simSqueezeF(x に 2 枚の壁)の写しを、1 つの作り(makeSys)にまとめ直した。速度ベルレ・近い対の表(余り 0.6)。
//     足したもの: ① 粒の間のエネルギーを、押し返しの分 U_rep と引き合いの分 U_att に分けて足す(足す順は同じ —— U は前の lib と bit で同じ)② 窓を塊に分けた Z・U の揺れ
//     ③ 水素(長さを固定した一対 —— 腕 ±d/2・慣性 m_原子 d²/2・回転の自由な運動は前の枝の Li.freeMove で厳密)の箱: 4 つの原子の対の力と、ねじれの力。
//        押しのビリアルは、重心の間の距離 D と対の力の内積の和(剛体の分子の圧力の式)。T_kin は並進だけ。掛け直しは並進と回転を別々に T へ。
//     ④ 2 つの部屋(前の lib-ay の作り —— 共有の熱を通す壁は、当たった粒の並進だけを壁の温度 T_w で引き直し、ΔQ を壁の熱 E_w へ足す・C_w)。
//     He の周期の箱・圧縮の箱は、同じ入力で前の lib の simBoxF・simSqueezeF と bit で同じ(零試験)。
// (S) 面の当てと見込み: 前の lib(az)の fitSurface・adiabat・ecOf・delta・cycleQT を、そのまま使う。B(T) は (V) の積分そのもの(前の lib の B2Mf)を、
//     ln(T/T₀) の 6 次の多項式に当てて使う(T 0.6〜2.8 T₀ の 61 点 —— 当ての最大の外れを正本に載せる)。
//     A′(読み —— 前の lib の surfU と同じ: 引き合いだけ・一様な密度・g = 1)。A″(読み —— 足した): 壁の向こうに相手が居ない分を、全部の u と g = e^{−u/T₀} で
//     m(z) = ∫_z^{r_c} u(r) e^{−u(r)/T₀} 2π r (r − z) dr・Δu = −(n/2)(2/X) ∫₀^{min(r_c, X)} m(z) dz。
// (C) 違う種の対(He の原子と H₂ の端の原子)の押しの外れ B_HM(T) = −2π ∫ R² dR ⟨e^{−u_HM/T} − 1⟩_向き(u_HM = 2 つの端の原子の対の和)。
//     向きの平均は cos θ のガウス–ルジャンドル 48 点(乱数なし)・R は台形 4 万点(0〜r_c + d/2)。
//     置き方(2 つを並べる): (ア) E_HM = √(E_He E_H)・ε_HM = √(ε_He ε_H)(イ) 300 K の正面の折り返しの距離 r_t = (E ÷ 2T)^{1/ν} が He と H の算術平均に成る E_HM・ε_HM は (ア) と同じ。
// ■ lib-1 の注: z4 の数の微分の刻みは、1 回目 1e-6 で丸めが効き(ねじれ 2.7e-6)、1e-4 へ(門は変えない —— 正本 Z に 1 回目を残す)。
// (Z) 零試験: z1 周期の箱 = 前の lib の simBoxF(bit)・z2 圧縮の箱 = 前の lib の simSqueezeF(bit)・z3 2 つの部屋の帳尻(≤ 1e-4・壁の帳簿 ≤ 1e-12)・
//     z4 水素の力とねじれの力 = 位置のエネルギーの数の微分(相対 1e-6 の内)・z5 違う種の対の積分で、端を 1 つにすると前の lib の B2Mf(相対 1e-6 の内)・
//     z6 前の lib の当て直しの値で、He B(293.153 K)= 11.863・H₂ B(298.15 K)= 14.38(1e-3 の内)。
export const LIB_VERSION = 'w358bb-forcebox-lib-1';
import * as F from './lib-w358ba-force.mjs';
import * as Z from './lib-w358az-thermo.mjs';
import * as R from './lib-w358ay-rooms.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as Li from './lib-w358i-diatom.mjs';

export const PAR = Object.freeze({ M: { E: 0.6663142285393399, eps: 0.15129648317009506, nu: 12 }, H: { E: 1.2442792135346585, eps: 0.23779519813128067, nu: 12 } });
export const RC = F.RC, UNITS = F.UNITS, toT = F.toT, toB = F.toB, mkRnd = F.mkRnd;
export const T300 = F.toT(300);

/* ───────── 近い対の表と力(He)—— 前の lib の makeNL・forceNL の写し + U の分け ───────── */
function makeNL(St, rl, per) {
  const N = St.N, Rr = St.R, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)), rl2 = rl * rl, pairs = [];
  for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) { let dx = Rr[3 * b] - Rr[3 * a], dy = Rr[3 * b + 1] - Rr[3 * a + 1], dz = Rr[3 * b + 2] - Rr[3 * a + 2];
    if (usePer[0]) dx -= per[0] * Math.round(dx * iL[0]); if (usePer[1]) dy -= per[1] * Math.round(dy * iL[1]); if (usePer[2]) dz -= per[2] * Math.round(dz * iL[2]);
    if (dx * dx + dy * dy + dz * dz < rl2) pairs.push(a, b); }
  return { pairs: Int32Array.from(pairs), R0: Float64Array.from(Rr), nBuild: 1 };
}
function nlCheck(St, nl, rl, skin, per) {
  const N = St.N, Rr = St.R; let mx = 0;
  for (let i = 0; i < N; i++) { let dx = Rr[3 * i] - nl.R0[3 * i], dy = Rr[3 * i + 1] - nl.R0[3 * i + 1], dz = Rr[3 * i + 2] - nl.R0[3 * i + 2];
    for (let a = 0; a < 3; a++) if (Number.isFinite(per[a])) { const q = [dx, dy, dz][a]; const w = q - per[a] * Math.round(q / per[a]); if (a === 0) dx = w; else if (a === 1) dy = w; else dz = w; }
    const d2 = dx * dx + dy * dy + dz * dz; if (d2 > mx) mx = d2; }
  if (Math.sqrt(mx) > 0.5 * skin) { const q = makeNL(St, rl, per); nl.pairs = q.pairs; nl.R0 = q.R0; nl.nBuild++; }
}
function forceM(St, P, per, Fo, nl, stress) {
  nlCheck(St, nl, P.rc + P.skin, P.skin, per);
  const Rr = St.R, E = P.E, nu = P.nu, eps = P.eps, rc = P.rc, Pp = nl.pairs, rc2 = rc * rc, irc = 1 / rc, xr = E * Math.pow(irc, nu), usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  Fo.fill(0); let U = 0, vir = 0, Ur = 0, Ua = 0, sxy = 0, sxz = 0, syz = 0;
  for (let k = 0; k < Pp.length; k += 2) { const a = Pp[k], b = Pp[k + 1]; let dx = Rr[3 * b] - Rr[3 * a], dy = Rr[3 * b + 1] - Rr[3 * a + 1], dz = Rr[3 * b + 2] - Rr[3 * a + 2];
    if (usePer[0]) dx -= per[0] * Math.round(dx * iL[0]); if (usePer[1]) dy -= per[1] * Math.round(dy * iL[1]); if (usePer[2]) dz -= per[2] * Math.round(dz * iL[2]);
    const r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2)) continue;
    const r = Math.sqrt(r2), ir = 1 / r, rp = E * Math.pow(ir, nu), f = nu * rp * ir - eps * ir * ir, fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
    const ur = rp - xr, ua = -(eps * (ir - irc)); U += ur + ua; Ur += ur; Ua += ua; vir += f * r;
    if (stress) { sxy += dx * fy; sxz += dx * fz; syz += dy * fz; }
    Fo[3 * b] += fx; Fo[3 * b + 1] += fy; Fo[3 * b + 2] += fz; Fo[3 * a] -= fx; Fo[3 * a + 1] -= fy; Fo[3 * a + 2] -= fz; }
  return { U, vir, Ur, Ua, sxy, sxz, syz };
}
/* 水素: 重心の近い対の表(r_c + d + 余り)。力 Fo・ねじれの力 Tq */
function forceH(St, P, per, Fo, Tq, nl) {
  nlCheck(St, nl, P.rc + St.d + P.skin, P.skin, per);
  const Rr = St.R, n = St.n, h2 = 0.5 * St.d, E = P.E, nu = P.nu, eps = P.eps, rc = P.rc, Pp = nl.pairs, rc2 = rc * rc, irc = 1 / rc, xr = E * Math.pow(irc, nu), usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  Fo.fill(0); Tq.fill(0); let U = 0, vir = 0, Ur = 0, Ua = 0;
  for (let k = 0; k < Pp.length; k += 2) { const a = Pp[k], b = Pp[k + 1]; let Dx = Rr[3 * b] - Rr[3 * a], Dy = Rr[3 * b + 1] - Rr[3 * a + 1], Dz = Rr[3 * b + 2] - Rr[3 * a + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const rax = sa * h2 * n[3 * a], ray = sa * h2 * n[3 * a + 1], raz = sa * h2 * n[3 * a + 2], rbx = sb * h2 * n[3 * b], rby = sb * h2 * n[3 * b + 1], rbz = sb * h2 * n[3 * b + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2)) continue;
      const r = Math.sqrt(r2), ir = 1 / r, rp = E * Math.pow(ir, nu), f = nu * rp * ir - eps * ir * ir, fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
      const ur = rp - xr, ua = -(eps * (ir - irc)); U += ur + ua; Ur += ur; Ua += ua; vir += fx * Dx + fy * Dy + fz * Dz;
      Fo[3 * b] += fx; Fo[3 * b + 1] += fy; Fo[3 * b + 2] += fz; Fo[3 * a] -= fx; Fo[3 * a + 1] -= fy; Fo[3 * a + 2] -= fz;
      Tq[3 * b] += rby * fz - rbz * fy; Tq[3 * b + 1] += rbz * fx - rbx * fz; Tq[3 * b + 2] += rbx * fy - rby * fx;
      Tq[3 * a] -= ray * fz - raz * fy; Tq[3 * a + 1] -= raz * fx - rax * fz; Tq[3 * a + 2] -= rax * fy - ray * fx; } }
  return { U, vir, Ur, Ua };
}

/**
 * 1 つの箱(周期 slab false/x に 2 枚の壁 slab true)。kind 'M'(He)・'H'(H₂)。
 *   He は前の lib と同じ置き方(VW.makeGas('M', N, L, { d: 0, T, Tr: 0, k, Lx, margin }))—— 乱数・步の順も同じ。
 */
export function makeSys(cfg) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.05, T: T300, rc: RC, dt: 0.002, k: 0, slab: false, d: UNITS.d, skin: 0.6, stress: false }, cfg);
  const P0 = PAR[c.kind], P = { E: c.E ?? P0.E, nu: c.nu ?? P0.nu, eps: c.eps ?? P0.eps, rc: c.rc, skin: c.skin };
  const isH = c.kind === 'H', N = c.N, L0 = Math.cbrt(N / c.n0);
  const St = isH ? VW.makeGas('H', N, L0, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: c.slab ? L0 : null, margin: c.slab ? 0.5 : 0 })
    : VW.makeGas('M', N, L0, { d: 0, T: c.T, Tr: 0, k: c.k, Lx: c.slab ? L0 : null, margin: c.slab ? 0.5 : 0 });
  const per = c.slab ? [Infinity, L0, L0] : [L0, L0, L0], M = St.M, I = St.I, Fo = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const nl = makeNL(St, P.rc + (isH ? St.d : 0) + P.skin, per);
  const force = () => (isH ? forceH(St, P, per, Fo, Tq, nl) : forceM(St, P, per, Fo, nl, c.stress));
  const sys = { c, P, isH, N, L0, St, per, M, I, Fo, Tq, nl, fr: null };
  sys.fr = force();
  sys.force = () => { sys.fr = force(); return sys.fr; };
  sys.kick = (hh) => { const V = St.V; for (let i = 0; i < 3 * N; i++) V[i] += hh * Fo[i] / M; if (isH) { const w = St.w; for (let i = 0; i < 3 * N; i++) w[i] += hh * Tq[i] / I; } };
  sys.drift = (hh) => { if (isH) Li.freeMove(St, hh); else for (let i = 0; i < 3 * N; i++) St.R[i] += hh * St.V[i]; Li.wrap(St, per); };
  sys.et = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * M * St.V[i] * St.V[i]; return e; };
  sys.er = () => { if (!isH) return 0; let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I * St.w[i] * St.w[i]; return e; };
  sys.Tk = () => 2 * sys.et() / (3 * N);
  sys.Etot = () => sys.et() + sys.er() + sys.fr.U;
  /** 掛け直し(並進を T へ・水素は回転も別に T へ —— 回転の自由度 2 で E_rot ÷ N = T) */
  sys.rescale = (T) => { const f = Math.sqrt(T / sys.Tk()); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; if (isH) { const er = sys.er() / N, fw = er > 0 ? Math.sqrt(T / er) : 1; for (let i = 0; i < 3 * N; i++) St.w[i] *= fw; } };
  return sys;
}

/** 周期の箱(前の lib の simBoxF の写し —— 足したのは帳簿だけ)。窓を nBlk の塊に。stress true で押しのテンソルの非対角の時刻の列(粘性の口) */
export function simBoxS(cfg) {
  const c = Object.assign({ kind: 'M', N: 216, n: 0.05, T: T300, dt: 0.002, k: 0, thSteps: 2000, tRun: 200, every: 10, nBlk: 10, stress: false, sEvery: 5 }, cfg);
  const sys = makeSys(Object.assign({}, c, { n0: c.n, slab: false })), N = c.N, dt = c.dt, St = sys.St, L = sys.L0, V = L ** 3;
  const step = () => { sys.kick(0.5 * dt); if (sys.isH) { Li.freeMove(St, dt); } else { for (let i = 0; i < 3 * N; i++) St.R[i] += dt * St.V[i]; } Li.wrap(St, sys.per); sys.force(); sys.kick(0.5 * dt); };
  for (let s = 0; s < c.thSteps; s++) { if (s % VW.DECL.thEvery === 0 && s > 0) { if (sys.isH) sys.rescale(c.T); else { const T = 2 * sys.et() / (3 * N), f = Math.sqrt(c.T / T); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; } } step(); }
  const nRun = Math.round(c.tRun / dt), nWin = Math.round(100 / dt), nPerBlk = Math.floor(nRun / c.every / c.nBlk);
  let E0 = sys.Etot(), dE = 0, Ew0 = E0, dEw = 0; const sm = { T: 0, vir: 0, U: 0, Ur: 0, Ua: 0, Er: 0, n: 0 }, blocks = []; let bk = { T: 0, vir: 0, U: 0, Ur: 0, Ua: 0, Er: 0, n: 0 };
  const sTr = c.stress ? [] : null;
  for (let s = 0; s < nRun; s++) { step(); const fr = sys.fr;
    if (sTr && s % c.sEvery === 0) { let kxy = 0, kxz = 0, kyz = 0; for (let i = 0; i < N; i++) { const vx = St.V[3 * i], vy = St.V[3 * i + 1], vz = St.V[3 * i + 2]; kxy += vx * vy; kxz += vx * vz; kyz += vy * vz; }
      sTr.push((sys.M * kxy + fr.sxy) / V, (sys.M * kxz + fr.sxz) / V, (sys.M * kyz + fr.syz) / V); }
    if (s % c.every === 0) { const ek = sys.et(), Et = ek + sys.er() + fr.U, T = 2 * ek / (3 * N), er = sys.er() / N;
      for (const q of [sm, bk]) { q.T += T; q.vir += fr.vir; q.U += fr.U; q.Ur += fr.Ur; q.Ua += fr.Ua; q.Er += er; q.n++; }
      dE = Math.max(dE, Math.abs(Et - E0) / Math.abs(E0)); dEw = Math.max(dEw, Math.abs(Et - Ew0) / Math.abs(E0)); if ((s + 1) % nWin < c.every) Ew0 = Et;
      if (bk.n === nPerBlk && blocks.length < c.nBlk) { blocks.push(bk); bk = { T: 0, vir: 0, U: 0, Ur: 0, Ua: 0, Er: 0, n: 0 }; } } }
  const Tm = sm.T / sm.n, Pp = N * Tm / V + sm.vir / sm.n / (3 * V), Zv = Pp * V / (N * Tm);
  const bl = blocks.map((b) => { const Tb = b.T / b.n; return { T: Tb, Z: (N * Tb / V + b.vir / b.n / (3 * V)) * V / (N * Tb), u: b.U / b.n / N, ur: b.Ur / b.n / N, ua: b.Ua / b.n / N, er: b.Er / b.n }; });
  const se = (k) => { const v = bl.map((b) => b[k]), m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1) / v.length); };
  return { kind: c.kind, N, n: c.n, L, T0: c.T, P: sys.P, dt, k: c.k, T: Tm, Z: Zv, seZ: se('Z'), u: sm.U / sm.n / N, seU: se('u'), ur: sm.Ur / sm.n / N, ua: sm.Ua / sm.n / N, seUr: se('ur'), seUa: se('ua'),
    Er: sm.Er / sm.n, rotRatio: sys.isH ? (sm.Er / sm.n) / (1.5 * Tm) : null, blocks: bl, dEmax: dE, dEwin100: dEw, E0, nBuild: sys.nl.nBuild, stress: sTr, V, sEvery: c.sEvery };
}

/** 壁の箱の段(前の lib の simSqueezeF の写し)。He・H₂。heat true で熱を通す壁(温度 T₀ を保つ)の段 heat・W2 を足す */
export function simSqueezeG(cfg) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.0125, T: T300, dt: 0.002, k: 0, thSteps: 2000, tRelax0: 50, tW0: 200, vw: 0.01, fac: 0.5, tRelax1: 50, tW1: 200, heat: false, tHeat: 150, tW2: 100, every: 500 }, cfg);
  const sys = makeSys(Object.assign({}, c, { slab: true })), N = c.N, L0 = sys.L0, dt = c.dt, St = sys.St, M = sys.M;
  const nOf = (t) => Math.round(t / dt), Xend = c.fac * L0, nComp = nOf((L0 - Xend) / c.vw);
  const ph = [['th', c.thSteps], ['relax0', nOf(c.tRelax0)], ['W0', nOf(c.tW0)], ['comp', nComp], ['relax1', nOf(c.tRelax1)], ['W1', nOf(c.tW1)]];
  if (c.heat) ph.push(['heat', nOf(c.tHeat)], ['W2', nOf(c.tW2)]);
  let Xw = L0, vWall = 0, thermal = false, Wsum = 0, Qsum = 0, Jsum = 0, nHit = 0, E0p = null; const rnd = mkRnd(918273 + 104729 * c.k + N), tr = [], win = {};
  const walls = () => { const Rr = St.R, Vv = St.V;
    for (let i = 0; i < N; i++) { const x = Rr[3 * i], vx = Vv[3 * i];
      if (x < 0 && vx < 0) { nHit++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vn - vx); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { Vv[3 * i] = -vx; Jsum += -2 * M * vx; } }
      else if (x > Xw && vx > vWall) { nHit++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = -sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vx - vn); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { const v1 = 2 * vWall - vx; Jsum += M * (vx - v1); Wsum += 0.5 * M * (v1 * v1 - vx * vx); Vv[3 * i] = v1; } } } };
  let st = 0, tNow = 0;
  for (const [name, nSt] of ph) {
    const isW = name[0] === 'W', w0 = { J: Jsum, hits: nHit, t: tNow }, sm = { T: 0, U: 0, Ur: 0, Ua: 0, E: 0, n: 0, Fv: 0, Er: 0, pcm: 0, pcm2: 0 };
    vWall = name === 'comp' ? -c.vw : 0; if (name === 'heat') thermal = true;
    if (name === 'relax0' && E0p === null) { E0p = sys.Etot(); Wsum = 0; Qsum = 0; }
    for (let j = 0; j < nSt; j++, st++) {
      if (st % c.every === 0) { let px = 0; for (let i = 0; i < N; i++) px += St.V[3 * i]; tr.push([+tNow.toFixed(3), name, sys.Tk(), sys.fr.U / N, Xw, Wsum, Qsum, px / N, sys.er() / N]); }
      if (name === 'th' && st % VW.DECL.thEvery === 0 && st > 0) { if (sys.isH) sys.rescale(c.T); else { const T = 2 * sys.et() / (3 * N), f = Math.sqrt(c.T / T); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; } }
      sys.kick(0.5 * dt); sys.drift(0.5 * dt);
      { const Xe = name === 'comp' && j === nSt - 1 ? Xend : Xw + vWall * dt; Xw = 0.5 * (Xw + Xe); walls(); Xw = Xe; }
      sys.drift(0.5 * dt); sys.force(); sys.kick(0.5 * dt); tNow += dt;
      if (isW && st % 10 === 0) { const ek = sys.et(), fr = sys.fr; let px = 0; for (let i = 0; i < N; i++) px += St.V[3 * i]; px /= N;
        sm.T += 2 * ek / (3 * N); sm.U += fr.U; sm.Ur += fr.Ur; sm.Ua += fr.Ua; sm.E += ek + sys.er() + fr.U; sm.Fv += fr.vir; sm.Er += sys.er() / N; sm.pcm += px; sm.pcm2 += px * px; sm.n++; }
    }
    if (isW) { const tw = tNow - w0.t, Vol = Xw * L0 * L0, p = (Jsum - w0.J) / (2 * L0 * L0 * tw), Tk = sm.T / sm.n, pVir = N * Tk / Vol + sm.Fv / sm.n / (3 * Vol);
      win[name] = { t0: w0.t, tw, X: Xw, V: Vol, n: N / Vol, Tkin: Tk, pVir, Zvir: pVir * Vol / (N * Tk), U: sm.U / sm.n, Ur: sm.Ur / sm.n, Ua: sm.Ua / sm.n, E: sm.E / sm.n, Er: sm.Er / sm.n, rotRatio: sys.isH ? (sm.Er / sm.n) / (1.5 * Tk) : null,
        p, Tp: p * Vol / N, Z: p * Vol / (N * Tk), hits: nHit - w0.hits, vcmRms: Math.sqrt(sm.pcm2 / sm.n), vcmMean: sm.pcm / sm.n }; }
  }
  const E1 = sys.Etot(), ledger = { dE: E1 - E0p, W: Wsum, Q: Qsum, rel: (E1 - E0p - (Wsum - Qsum)) / Math.abs(E0p) };
  return { kind: c.kind, N, n0: c.n0, L0, T0: c.T, P: sys.P, dt, vw: c.vw, k: c.k, phases: ph, win, ledger, track: tr, nBuild: sys.nl.nBuild,
    Tratio: win.W1 ? win.W1.Tkin / win.W0.Tkin : null, pRatioVir: win.W1 ? win.W1.pVir / win.W0.pVir : null };
}

/**
 * 2 つの部屋(前の lib-ay の simRooms の作り —— 部屋の中は (V) の力)。部屋 a の右の壁と部屋 b の左の壁が、同じ 1 枚の熱を通す壁(R.makeWall)。
 *   熱を通す壁の引き直しは前の lib-ay の thermalHit と同じ式・同じ乱数の順(部屋ごとに mkRnd(918273 + 104729 k + N))。
 *   段: ① 掛け直し(部屋ごとに、その部屋の T へ —— 壁は熱を通さない)② 熱を通す壁を入れて tRelax ③ 窓 tWin(nBlk の塊)。
 */
export function simRoomsF(cfg) {
  const c = Object.assign({ T0: T300, Cw: 50, thSteps: 2000, tRelax: 200, tWin: 800, nBlk: 8, every: 500 }, cfg);
  const wall = R.makeWall(c.T0, c.Cw);
  const mk = (rc, side) => { const sys = makeSys(Object.assign({}, rc, { slab: true })), St = sys.St, N = sys.N, M = sys.M, L = sys.L0, rnd = mkRnd(918273 + 104729 * rc.k + N), led = { Jhard: 0, Q: 0, nHard: 0, nTh: 0 };
    const thermalHit = (i, sgn) => { const Vv = St.V, Tw = wall.Tw(), sd = Math.sqrt(Tw / M), vx = Vv[3 * i];
      const ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = sgn * sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300));
      Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss();
      const dQ = ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); led.Q += dQ; wall.give(dQ); led.nTh++; };
    const walls = (on) => { const Rr = St.R, Vv = St.V; for (let i = 0; i < N; i++) { const x = Rr[3 * i], vx = Vv[3 * i];
      if (x < 0 && vx < 0) { if (on && side === 'b') thermalHit(i, 1); else { Vv[3 * i] = -vx; led.Jhard += -2 * M * vx; led.nHard++; } }
      else if (x > L && vx > 0) { if (on && side === 'a') thermalHit(i, -1); else { Vv[3 * i] = -vx; led.Jhard += 2 * M * vx; led.nHard++; } } } };
    let st = 0; const dt = rc.dt;
    const step = (thT, on) => { if (thT != null && st % VW.DECL.thEvery === 0 && st > 0) { if (sys.isH) sys.rescale(thT); else { const T = sys.Tk(), f = Math.sqrt(thT / T); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; } }
      sys.kick(0.5 * dt); sys.drift(0.5 * dt); walls(on); sys.drift(0.5 * dt); sys.force(); sys.kick(0.5 * dt); st++; };
    return { sys, led, step, N, L, V: L ** 3, T: rc.T, n0: rc.n0, k: rc.k };
  };
  const ra = mk(c.a, 'a'), rb = mk(c.b, 'b'); if (c.a.dt !== c.b.dt) throw new Error('2 つの部屋の刻みは同じに');
  const dt = c.a.dt, nOf = (t) => Math.round(t / dt);
  for (let j = 0; j < c.thSteps; j++) { ra.step(ra.T, false); rb.step(rb.T, false); }
  const Et = () => ra.sys.Etot() + rb.sys.Etot() + wall.Ew, E0 = Et(), Ew0 = wall.Ew, Qa0 = ra.led.Q, Qb0 = rb.led.Q;
  const tr = [], blocks = []; let tNow = 0;
  const rec = () => tr.push([+tNow.toFixed(3), ra.sys.Tk(), rb.sys.Tk(), wall.Tw(), ra.sys.er() / ra.N, rb.sys.er() / rb.N, ra.led.Q, rb.led.Q]);
  for (let j = 0; j < nOf(c.tRelax); j++) { if (j % c.every === 0) rec(); ra.step(null, true); rb.step(null, true); tNow += dt; }
  const acc0 = () => ({ T: 0, Er: 0, U: 0, Fv: 0, n: 0 }), snap = (rm) => ({ J: rm.led.Jhard, nH: rm.led.nHard, nT: rm.led.nTh, Q: rm.led.Q });
  const close = (rm, s, w0, tw) => { const Tk = s.T / s.n, p = (rm.led.Jhard - w0.J) / (rm.L * rm.L * tw), pVir = rm.N * Tk / rm.V + s.Fv / s.n / (3 * rm.V);
    return { tw, Tkin: Tk, p, Tp: p * rm.V / rm.N, Z: p * rm.V / (rm.N * Tk), pVir, TpVir: pVir * rm.V / rm.N, Zvir: pVir * rm.V / (rm.N * Tk), Er: s.Er / s.n, rotRatio: rm.sys.isH ? (s.Er / s.n) / (1.5 * Tk) : null, U: s.U / s.n, hitsHard: rm.led.nHard - w0.nH, hitsTh: rm.led.nTh - w0.nT, Q: rm.led.Q - w0.Q }; };
  const full = { a: acc0(), b: acc0() }, w0f = { a: snap(ra), b: snap(rb) }, tW0 = tNow, nB = Math.floor(nOf(c.tWin) / c.nBlk);
  for (let bk = 0; bk < c.nBlk; bk++) { const sm = { a: acc0(), b: acc0() }, w0 = { a: snap(ra), b: snap(rb) }, t0 = tNow; let Tws = 0, nTw = 0;
    for (let j = 0; j < nB; j++) { if (j % c.every === 0) rec(); ra.step(null, true); rb.step(null, true); tNow += dt;
      if (j % 10 === 0) { for (const [nm, rm] of [['a', ra], ['b', rb]]) { const T = rm.sys.Tk(), er = rm.sys.er() / rm.N, f = rm.sys.fr; for (const s of [sm[nm], full[nm]]) { s.T += T; s.Er += er; s.U += f.U; s.Fv += f.vir; s.n++; } } Tws += wall.Tw(); nTw++; } }
    blocks.push({ a: close(ra, sm.a, w0.a, tNow - t0), b: close(rb, sm.b, w0.b, tNow - t0), Tw: Tws / nTw }); }
  const win = { a: close(ra, full.a, w0f.a, tNow - tW0), b: close(rb, full.b, w0f.b, tNow - tW0), Tw: blocks.reduce((x, q) => x + q.Tw, 0) / blocks.length };
  const E1 = Et(), ledger = { rel: (E1 - E0) / Math.abs(E0), relW: Number.isFinite(c.Cw) ? (wall.Ew - Ew0 - (ra.led.Q - Qa0 + rb.led.Q - Qb0)) / Math.abs(E0) : null };
  return { T0: c.T0, Cw: c.Cw, dt, a: { n0: ra.n0, N: ra.N, L: ra.L, T: ra.T, k: ra.k }, b: { n0: rb.n0, N: rb.N, L: rb.L, T: rb.T, k: rb.k }, win, blocks, ledger, track: tr, tEnd: tNow };
}

/* ───────── (S) B(T) の当て・A″ の面の分 ───────── */
/** B(T)(He・(V) の積分)を ln(T/T₀) の 6 次に当てる */
export function Bpoly(T0, P = PAR.M, o = {}) {
  const lo = o.lo ?? 0.6, hi = o.hi ?? 2.8, K = o.K ?? 61, deg = o.deg ?? 6, pts = [];
  for (let i = 0; i < K; i++) { const T = T0 * lo * Math.pow(hi / lo, i / (K - 1)); pts.push([Math.log(T / T0), F.B2Mf(T, P.E, P.nu, P.eps)]); }
  const beta = Z.wls(pts.map(([l]) => Array.from({ length: deg + 1 }, (_, j) => l ** j)), pts.map((q) => q[1]), pts.map(() => 1)).beta;
  const f = (T) => { const l = Math.log(T / T0); let s = 0; for (let j = deg; j >= 0; j--) s = s * l + beta[j]; return s; };
  const maxErr = Math.max(...pts.map(([l, b]) => Math.abs(f(T0 * Math.exp(l)) - b)));
  return { f, beta, maxErr, range: [lo, hi] };
}
/** A″ の面の分(読み): 全部の u と g = e^{−u/T₀} */
export function surfUg(n, X, P, T0) {
  const rc = P.rc ?? RC, xr = P.E * Math.pow(1 / rc, P.nu), uf = (r) => P.E * Math.pow(r, -P.nu) - xr - P.eps * (1 / r - 1 / rc);
  const m = (z) => { const a = Math.max(z, 0.35), K = 400, h = (rc - a) / K; let s = 0; for (let k = 0; k <= K; k++) { const r = a + k * h, w = k === 0 || k === K ? 0.5 : 1, u = uf(r); s += w * u * Math.exp(-u / T0) * 2 * Math.PI * r * (r - z) * h; } return s; };
  const zm = Math.min(rc, X), K = 200, h = zm / K; let s = 0; for (let k = 0; k <= K; k++) { const w = k === 0 || k === K ? 0.5 : 1; s += w * m(k * h) * h; }
  return -(n / 2) * (2 / X) * s;
}

/* ───────── (C) 違う種の対の押しの外れ ───────── */
function gaussLegendre(n) { const x = [], w = []; for (let i = 1; i <= n; i++) { let z = Math.cos(Math.PI * (i - 0.25) / (n + 0.5)), pp = 0;
  for (let it = 0; it < 100; it++) { let p1 = 1, p2 = 0; for (let j = 1; j <= n; j++) { const p3 = p2; p2 = p1; p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j; } pp = n * (z * p1 - p2) / (z * z - 1); const z1 = z; z = z1 - p1 / pp; if (Math.abs(z - z1) < 1e-15) break; }
  x.push(z); w.push(2 / ((1 - z * z) * pp * pp)); } return { x, w }; }
/** B_HM(T)。sites: H₂ の端の腕の長さ h(端 2 つ —— h = d/2)。h = null で端 1 つ(重心に 1 つの原子 —— 零試験) */
export function B2cross(T, E, nu, eps, h, o = {}) {
  const rc = o.rc ?? RC, nR = o.nR ?? 40000, Rmax = rc + (h ?? 0), dR = Rmax / nR, gl = gaussLegendre(o.nG ?? 48), xr = E * Math.pow(1 / rc, nu);
  const u1 = (r) => (r < rc ? E * Math.pow(r, -nu) - xr - eps * (1 / r - 1 / rc) : 0);
  let s = 0;
  for (let i = 1; i <= nR; i++) { const Rr = i * dR, wR = i === nR ? 0.5 : 1; let a = 0;
    if (h == null) a = 1 - Math.exp(-u1(Rr) / T);
    else for (let g = 0; g < gl.x.length; g++) { const ct = gl.x[g], rp = Math.sqrt(Rr * Rr + h * h + 2 * Rr * h * ct), rm = Math.sqrt(Math.max(0, Rr * Rr + h * h - 2 * Rr * h * ct)); const u = u1(rp) + u1(rm); a += 0.5 * gl.w[g] * (1 - Math.exp(-u / T)); }
    s += wR * Rr * Rr * a; }
  return 2 * Math.PI * s * dR;
}
/** 置き方 ア・イ の E_HM・ε_HM */
export function crossRule(rule, T = T300) {
  const a = PAR.M, b = PAR.H, nu = 12, eps = Math.sqrt(a.eps * b.eps);
  if (rule === 'a') return { E: Math.sqrt(a.E * b.E), eps, nu };
  const rt = (E) => F.rTurn(E, nu, 2 * T), rHM = 0.5 * (rt(a.E) + rt(b.E)); return { E: 2 * T * Math.pow(rHM, nu), eps, nu, rt: [rt(a.E), rt(b.E), rHM] };
}

/* ───────── (Z) z4 水素の力とねじれの力の確かめ ───────── */
export function checkForceH(o = {}) {
  const N = o.N ?? 27, n0 = o.n0 ?? 0.1, sys = makeSys({ kind: 'H', N, n0, k: 5, slab: false }), St = sys.St; sys.force();
  const F0 = Float64Array.from(sys.Fo), T0q = Float64Array.from(sys.Tq), h = o.h ?? 1e-4; let dF = 0, fm = 0, dT = 0, tm = 0;
  const Uat = () => { const nl2 = makeNL(St, sys.P.rc + St.d + 5, sys.per), Fd = new Float64Array(3 * N), Td = new Float64Array(3 * N); return forceH(St, sys.P, sys.per, Fd, Td, nl2).U; };
  for (let i = 0; i < Math.min(N, 6); i++) for (let a = 0; a < 3; a++) { const x0 = St.R[3 * i + a]; St.R[3 * i + a] = x0 + h; const up = Uat(); St.R[3 * i + a] = x0 - h; const um = Uat(); St.R[3 * i + a] = x0;
    const fn = -(up - um) / (2 * h); dF = Math.max(dF, Math.abs(fn - F0[3 * i + a])); fm = Math.max(fm, Math.abs(F0[3 * i + a])); }
  // ねじれ: n を軸 e で小さく回す → −dU/dφ = τ·e
  for (let i = 0; i < Math.min(N, 6); i++) for (const e of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const n0v = [St.n[3 * i], St.n[3 * i + 1], St.n[3 * i + 2]];
    const rot = (ph) => { const c = Math.cos(ph), s = Math.sin(ph), [nx, ny, nz] = n0v, cx = e[1] * nz - e[2] * ny, cy = e[2] * nx - e[0] * nz, cz = e[0] * ny - e[1] * nx, pr = e[0] * nx + e[1] * ny + e[2] * nz;
      St.n[3 * i] = nx * c + cx * s + e[0] * pr * (1 - c); St.n[3 * i + 1] = ny * c + cy * s + e[1] * pr * (1 - c); St.n[3 * i + 2] = nz * c + cz * s + e[2] * pr * (1 - c); };
    rot(h); const up = Uat(); rot(-h); const um = Uat(); St.n[3 * i] = n0v[0]; St.n[3 * i + 1] = n0v[1]; St.n[3 * i + 2] = n0v[2];
    const tn = -(up - um) / (2 * h), ta = T0q[3 * i] * e[0] + T0q[3 * i + 1] * e[1] + T0q[3 * i + 2] * e[2]; dT = Math.max(dT, Math.abs(tn - ta)); tm = Math.max(tm, Math.abs(ta)); }
  return { dFrel: dF / fm, dTrel: dT / tm, fm, tm };
}
export { F, Z };
