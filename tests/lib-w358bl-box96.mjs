// 第359便bl: 位置のエネルギーの形を引数に取る箱 —— 「押し返し 9 乗 + 引き合い 6 乗」(箱では r_c 4 で切って、切る所で 0 に成るようにずらす)を数える口。診断だけ。
//   前の枝の lib(tests/lib-w358bb-forcebox.mjs・tests/lib-w358be-box.mjs・tests/lib-w358az-thermo.mjs・tests/lib-w358bi-r6.mjs・tests/lib-w358bj-hroute.mjs)を import して口を借り、本文は変えない。
//   前の lib の箱の力の口は、形を引数に取らないので、近い対の表・力・箱・圧縮の箱を、ここに写して、形を引数にした。
//
// ■ 式の 1 枚(走行の前に書いた —— 前の lib と違う所だけ)
// (F) 形: form = { type, E, …, rc }。
//     'old'(これまでの形): u = E r^{−ν} − E r_c^{−ν} − ε(1/r − 1/r_c)(r < r_c)・f = νE r^{−ν−1} − ε r^{−2}(前の lib の forceM と同じ式・同じ順 —— 零試験 z1 で bit を比べる)。
//     'r96'(押し返し 9 乗 + 引き合い 6 乗・箱の形): u = E r^{−9} − C r^{−6} − (E r_c^{−9} − C r_c^{−6})(r < r_c 4)・f = −du/dr = 9E r^{−10} − 6C r^{−7}(ずらす前の式の微分)。
//       押し返しの分 U_rep = E(r^{−9} − r_c^{−9})・引き合いの分 U_att = −C(r^{−6} − r_c^{−6})。r^{−6}・r^{−9} は掛け算で(pow を使わない)。
//     水素は、長さを固定した一対の端の原子どうし 4 対の和(前の lib の forceH の作り —— 各対を r_c で切ってずらす)。
// (X) 箱: 前の lib の makeSys・simBoxS・simSqueezeG の写し(形を引数にしたことだけ違う —— 乱数・步の順・窓・帳簿は同じ)。
// (B) 箱の形の B(T)(切ってずらした形): −2π∫₀^{r_c}(e^{−u/T} − 1) r² dr(台形 4 万点 —— 前の lib の B2Mf と同じ作り)を ln(T/T₀) の 6 次に当てる(T 0.6〜2.8 T₀ の 61 点)。
//     切らない形の古典の B: 前の lib の閉じた級数 BseriesN(冪 9)と、数の積分(シンプソン 0〜R_m 8 + R_m の外の解析の尾 tailB〔冪 9・4 次〕)。
// (S) 面の当てと見込み: 前の lib の predict の写し(fitSurface・adiabat・ecOf・delta・cycleQT・200 回の揺らし)。B は (B) の箱の形の B。
//     A′(読み): 'old' は前の lib の surfU のまま。'r96' は、引き合いの分 U_att = −C(r^{−6} − r_c^{−6})・g = 1 を u の 0 の点 σ₀(箱の形の u(σ₀) = 0)より外で、内は g = 0
//       (6 乗の引き合いは g = 1 のまま 0 まで積むと発散するので —— 走行の前に決めた読みの式)。m(z) = ∫_{max(z,σ₀)}^{r_c} U_att(r) 2π r (r − z) dr・Δu = −(n/2)(2/X)∫₀^{min(r_c,X)} m(z) dz。
//     A″(読み): 全部の u と g = e^{−u/T₀}(前の lib の surfUg の式を、形の u で)。
// (C) 古典の当て(切らない形 —— 気体ごとに 2 つの数を 2 つの的へ・前の lib の solve2):
//     He: B(293.153 K) = 11.863・B(23.2 K) = 0(閉じた級数・冪 9)/通常の水素: B(298.15 K) = 14.38・B(98.15 K) = −2.98(前の lib の道 C の古典の部分 —— 向きの表 種 2・K 8000・R_m 6 + 尾〔冪 9〕)。
//     切ることの B への効き: 箱の形(切ってずらす)の B − 切らない形の B(He 293.153・23.2 K/水素 298.15・98.15 K —— 水素は同じ向きの表で、端の原子の対ごとに切ってずらす)。
export const LIB_VERSION = 'w358bl-box96-lib-1';
import * as G from './lib-w358bb-forcebox.mjs';
import * as BE from './lib-w358be-box.mjs';
import * as I6 from './lib-w358bi-r6.mjs';
import * as J from './lib-w358bj-hroute.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as Li from './lib-w358i-diatom.mjs';
const F = G.F, Z = G.Z;
export { G, BE, I6, J, F, Z, VW, Li };

export const RC = F.RC, UNITS = F.UNITS, toT = F.toT, mkRnd = F.mkRnd, T0 = G.T300, V = F.UNITS.vol;

/* ───────── (F) 形 ───────── */
export const formOld = (E, nu, eps, rc = RC) => Object.freeze({ type: 'old', E, nu, eps, rc });
export const formR96 = (E, C, rc = RC) => Object.freeze({ type: 'r96', E, C, rc, nu: 9 });
/** 箱の形の u(r)・f(r)(r ≥ r_c で 0) */
export function uf(form, r) {
  const rc = form.rc;
  if (!(r < rc)) return [0, 0];
  if (form.type === 'old') { const ir = 1 / r, rp = form.E * Math.pow(ir, form.nu); return [rp - form.E * Math.pow(1 / rc, form.nu) - form.eps * (ir - 1 / rc), form.nu * rp * ir - form.eps * ir * ir]; }
  const ir = 1 / r, i2 = ir * ir, i6 = i2 * i2 * i2, i9 = i6 * i2 * ir, jr = 1 / rc, j2 = jr * jr, j6 = j2 * j2 * j2, j9 = j6 * j2 * jr;
  return [form.E * (i9 - j9) - form.C * (i6 - j6), (9 * form.E * i9 - 6 * form.C * i6) * ir];
}
/** 切らない形(r96)の u */
export const uFull = (E, C, r) => { const ir = 1 / r, i2 = ir * ir, i6 = i2 * i2 * i2; return E * i6 * i2 * ir - C * i6; };

/* ───────── 近い対の表(前の lib の makeNL・nlCheck の写し)───────── */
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
/* ───────── 力(He)—— 'old' は前の lib の forceM と同じ式・同じ順 ───────── */
export function forceM(St, form, skin, per, Fo, nl, stress) {
  nlCheck(St, nl, form.rc + skin, skin, per);
  const Rr = St.R, rc = form.rc, Pp = nl.pairs, rc2 = rc * rc, irc = 1 / rc, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)), old = form.type === 'old';
  const E = form.E, nu = form.nu, eps = form.eps, C = form.C, xr = old ? E * Math.pow(irc, nu) : 0;
  const j2 = irc * irc, j6 = j2 * j2 * j2, j9 = j6 * j2 * irc;
  Fo.fill(0); let U = 0, vir = 0, Ur = 0, Ua = 0, sxy = 0, sxz = 0, syz = 0;
  for (let k = 0; k < Pp.length; k += 2) { const a = Pp[k], b = Pp[k + 1]; let dx = Rr[3 * b] - Rr[3 * a], dy = Rr[3 * b + 1] - Rr[3 * a + 1], dz = Rr[3 * b + 2] - Rr[3 * a + 2];
    if (usePer[0]) dx -= per[0] * Math.round(dx * iL[0]); if (usePer[1]) dy -= per[1] * Math.round(dy * iL[1]); if (usePer[2]) dz -= per[2] * Math.round(dz * iL[2]);
    const r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2)) continue;
    const r = Math.sqrt(r2), ir = 1 / r; let f, ur, ua;
    if (old) { const rp = E * Math.pow(ir, nu); f = nu * rp * ir - eps * ir * ir; ur = rp - xr; ua = -(eps * (ir - irc)); }
    else { const i2 = ir * ir, i6 = i2 * i2 * i2, i9 = i6 * i2 * ir; f = (9 * E * i9 - 6 * C * i6) * ir; ur = E * (i9 - j9); ua = -(C * (i6 - j6)); }
    const fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
    U += ur + ua; Ur += ur; Ua += ua; vir += f * r;
    if (stress) { sxy += dx * fy; sxz += dx * fz; syz += dy * fz; }
    Fo[3 * b] += fx; Fo[3 * b + 1] += fy; Fo[3 * b + 2] += fz; Fo[3 * a] -= fx; Fo[3 * a + 1] -= fy; Fo[3 * a + 2] -= fz; }
  return { U, vir, Ur, Ua, sxy, sxz, syz };
}
/* 水素(前の lib の forceH の写し —— 形を引数に)*/
export function forceH(St, form, skin, per, Fo, Tq, nl) {
  nlCheck(St, nl, form.rc + St.d + skin, skin, per);
  const Rr = St.R, n = St.n, h2 = 0.5 * St.d, rc = form.rc, Pp = nl.pairs, rc2 = rc * rc, irc = 1 / rc, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)), old = form.type === 'old';
  const E = form.E, nu = form.nu, eps = form.eps, C = form.C, xr = old ? E * Math.pow(irc, nu) : 0, j2 = irc * irc, j6 = j2 * j2 * j2, j9 = j6 * j2 * irc;
  Fo.fill(0); Tq.fill(0); let U = 0, vir = 0, Ur = 0, Ua = 0;
  for (let k = 0; k < Pp.length; k += 2) { const a = Pp[k], b = Pp[k + 1]; let Dx = Rr[3 * b] - Rr[3 * a], Dy = Rr[3 * b + 1] - Rr[3 * a + 1], Dz = Rr[3 * b + 2] - Rr[3 * a + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const rax = sa * h2 * n[3 * a], ray = sa * h2 * n[3 * a + 1], raz = sa * h2 * n[3 * a + 2], rbx = sb * h2 * n[3 * b], rby = sb * h2 * n[3 * b + 1], rbz = sb * h2 * n[3 * b + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2)) continue;
      const r = Math.sqrt(r2), ir = 1 / r; let f, ur, ua;
      if (old) { const rp = E * Math.pow(ir, nu); f = nu * rp * ir - eps * ir * ir; ur = rp - xr; ua = -(eps * (ir - irc)); }
      else { const i2 = ir * ir, i6 = i2 * i2 * i2, i9 = i6 * i2 * ir; f = (9 * E * i9 - 6 * C * i6) * ir; ur = E * (i9 - j9); ua = -(C * (i6 - j6)); }
      const fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
      U += ur + ua; Ur += ur; Ua += ua; vir += fx * Dx + fy * Dy + fz * Dz;
      Fo[3 * b] += fx; Fo[3 * b + 1] += fy; Fo[3 * b + 2] += fz; Fo[3 * a] -= fx; Fo[3 * a + 1] -= fy; Fo[3 * a + 2] -= fz;
      Tq[3 * b] += rby * fz - rbz * fy; Tq[3 * b + 1] += rbz * fx - rbx * fz; Tq[3 * b + 2] += rbx * fy - rby * fx;
      Tq[3 * a] -= ray * fz - raz * fy; Tq[3 * a + 1] -= raz * fx - rax * fz; Tq[3 * a + 2] -= rax * fy - ray * fx; } }
  return { U, vir, Ur, Ua };
}

/** 1 つの箱(前の lib の makeSys の写し —— 形を引数に)*/
export function makeSys(cfg, form) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.05, T: T0, dt: 0.002, k: 0, slab: false, d: UNITS.d, skin: 0.6, stress: false }, cfg);
  const isH = c.kind === 'H', N = c.N, L0 = Math.cbrt(N / c.n0), skin = c.skin;
  const St = isH ? VW.makeGas('H', N, L0, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: c.slab ? L0 : null, margin: c.slab ? 0.5 : 0 })
    : VW.makeGas('M', N, L0, { d: 0, T: c.T, Tr: 0, k: c.k, Lx: c.slab ? L0 : null, margin: c.slab ? 0.5 : 0 });
  const per = c.slab ? [Infinity, L0, L0] : [L0, L0, L0], M = St.M, I = St.I, Fo = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const nl = makeNL(St, form.rc + (isH ? St.d : 0) + skin, per);
  const force = () => (isH ? forceH(St, form, skin, per, Fo, Tq, nl) : forceM(St, form, skin, per, Fo, nl, c.stress));
  const sys = { c, form, isH, N, L0, St, per, M, I, Fo, Tq, nl, fr: null };
  sys.fr = force();
  sys.force = () => { sys.fr = force(); return sys.fr; };
  sys.kick = (hh) => { const Vv = St.V; for (let i = 0; i < 3 * N; i++) Vv[i] += hh * Fo[i] / M; if (isH) { const w = St.w; for (let i = 0; i < 3 * N; i++) w[i] += hh * Tq[i] / I; } };
  sys.drift = (hh) => { if (isH) Li.freeMove(St, hh); else for (let i = 0; i < 3 * N; i++) St.R[i] += hh * St.V[i]; Li.wrap(St, per); };
  sys.et = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * M * St.V[i] * St.V[i]; return e; };
  sys.er = () => { if (!isH) return 0; let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I * St.w[i] * St.w[i]; return e; };
  sys.Tk = () => 2 * sys.et() / (3 * N);
  sys.Etot = () => sys.et() + sys.er() + sys.fr.U;
  sys.rescale = (T) => { const f = Math.sqrt(T / sys.Tk()); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; if (isH) { const er = sys.er() / N, fw = er > 0 ? Math.sqrt(T / er) : 1; for (let i = 0; i < 3 * N; i++) St.w[i] *= fw; } };
  return sys;
}

/** 周期の箱(前の lib の simBoxS の写し —— 形を引数に)*/
export function simBox(cfg, form) {
  const c = Object.assign({ kind: 'M', N: 216, n: 0.05, T: T0, dt: 0.002, k: 0, thSteps: 2000, tRun: 200, every: 10, nBlk: 10, stress: false, sEvery: 5 }, cfg);
  const sys = makeSys(Object.assign({}, c, { n0: c.n, slab: false }), form), N = c.N, dt = c.dt, St = sys.St, L = sys.L0, Vb = L ** 3;
  const step = () => { sys.kick(0.5 * dt); if (sys.isH) { Li.freeMove(St, dt); } else { for (let i = 0; i < 3 * N; i++) St.R[i] += dt * St.V[i]; } Li.wrap(St, sys.per); sys.force(); sys.kick(0.5 * dt); };
  for (let s = 0; s < c.thSteps; s++) { if (s % VW.DECL.thEvery === 0 && s > 0) { if (sys.isH) sys.rescale(c.T); else { const T = 2 * sys.et() / (3 * N), f = Math.sqrt(c.T / T); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; } } step(); }
  const nRun = Math.round(c.tRun / dt), nWin = Math.round(100 / dt), nPerBlk = Math.floor(nRun / c.every / c.nBlk);
  let E0 = sys.Etot(), dE = 0, Ew0 = E0, dEw = 0; const sm = { T: 0, vir: 0, U: 0, Ur: 0, Ua: 0, Er: 0, n: 0 }, blocks = []; let bk = { T: 0, vir: 0, U: 0, Ur: 0, Ua: 0, Er: 0, n: 0 };
  const sTr = c.stress ? [] : null;
  for (let s = 0; s < nRun; s++) { step(); const fr = sys.fr;
    if (sTr && s % c.sEvery === 0) { let kxy = 0, kxz = 0, kyz = 0; for (let i = 0; i < N; i++) { const vx = St.V[3 * i], vy = St.V[3 * i + 1], vz = St.V[3 * i + 2]; kxy += vx * vy; kxz += vx * vz; kyz += vy * vz; }
      sTr.push((sys.M * kxy + fr.sxy) / Vb, (sys.M * kxz + fr.sxz) / Vb, (sys.M * kyz + fr.syz) / Vb); }
    if (s % c.every === 0) { const ek = sys.et(), Et = ek + sys.er() + fr.U, T = 2 * ek / (3 * N), er = sys.er() / N;
      for (const q of [sm, bk]) { q.T += T; q.vir += fr.vir; q.U += fr.U; q.Ur += fr.Ur; q.Ua += fr.Ua; q.Er += er; q.n++; }
      dE = Math.max(dE, Math.abs(Et - E0) / Math.abs(E0)); dEw = Math.max(dEw, Math.abs(Et - Ew0) / Math.abs(E0)); if ((s + 1) % nWin < c.every) Ew0 = Et;
      if (bk.n === nPerBlk && blocks.length < c.nBlk) { blocks.push(bk); bk = { T: 0, vir: 0, U: 0, Ur: 0, Ua: 0, Er: 0, n: 0 }; } } }
  const Tm = sm.T / sm.n, Pp = N * Tm / Vb + sm.vir / sm.n / (3 * Vb), Zv = Pp * Vb / (N * Tm);
  const bl = blocks.map((b) => { const Tb = b.T / b.n; return { T: Tb, Z: (N * Tb / Vb + b.vir / b.n / (3 * Vb)) * Vb / (N * Tb), u: b.U / b.n / N, ur: b.Ur / b.n / N, ua: b.Ua / b.n / N, er: b.Er / b.n }; });
  const se = (k) => { const v = bl.map((b) => b[k]), m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1) / v.length); };
  return { kind: c.kind, N, n: c.n, L, T0: c.T, form, dt, k: c.k, T: Tm, Z: Zv, seZ: se('Z'), u: sm.U / sm.n / N, seU: se('u'), ur: sm.Ur / sm.n / N, ua: sm.Ua / sm.n / N, seUr: se('ur'), seUa: se('ua'),
    Er: sm.Er / sm.n, rotRatio: sys.isH ? (sm.Er / sm.n) / (1.5 * Tm) : null, blocks: bl, dEmax: dE, dEwin100: dEw, E0, nBuild: sys.nl.nBuild, stress: sTr, V: Vb, sEvery: c.sEvery };
}

/** 壁の箱の段(前の lib の simSqueezeG の写し —— 形を引数に)*/
export function simSqueeze(cfg, form) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.0125, T: T0, dt: 0.002, k: 0, thSteps: 2000, tRelax0: 50, tW0: 200, vw: 0.01, fac: 0.5, tRelax1: 50, tW1: 200, heat: false, tHeat: 150, tW2: 100, every: 500 }, cfg);
  const sys = makeSys(Object.assign({}, c, { slab: true }), form), N = c.N, L0 = sys.L0, dt = c.dt, St = sys.St, M = sys.M;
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
  return { kind: c.kind, N, n0: c.n0, L0, T0: c.T, form, dt, vw: c.vw, k: c.k, phases: ph, win, ledger, track: tr, nBuild: sys.nl.nBuild,
    Tratio: win.W1 ? win.W1.Tkin / win.W0.Tkin : null, pRatioVir: win.W1 ? win.W1.pVir / win.W0.pVir : null };
}

/* ───────── (Z) 2 つの粒だけの箱(正面の出会い 1 回)と、力の数の微分 ───────── */
export function twoBody(form, o = {}) {
  const M = VW.DECL.mHe, KE = o.KE ?? 2 * T0, r0 = o.r0 ?? 3.8, dt = o.dt ?? 1e-5, mu = M / 2, g = Math.sqrt(2 * KE / mu);
  const St = { N: 2, R: Float64Array.from([0, 0, 0, r0, o.b ?? 0, 0]), V: Float64Array.from([0.5 * g, 0, 0, -0.5 * g, 0, 0]) }, per = [Infinity, Infinity, Infinity], Fo = new Float64Array(6);
  const nl = makeNL(St, form.rc + 0.6, per); let fr = forceM(St, form, 0.6, per, Fo, nl, false);
  const Et = () => { let e = 0; for (let i = 0; i < 6; i++) e += 0.5 * M * St.V[i] * St.V[i]; return e + fr.U; };
  const E0 = Et(); let dmax = 0, rmin = Infinity, nSt = 0;
  for (;;) { for (let i = 0; i < 6; i++) St.V[i] += 0.5 * dt * Fo[i] / M; for (let i = 0; i < 6; i++) St.R[i] += dt * St.V[i]; fr = forceM(St, form, 0.6, per, Fo, nl, false); for (let i = 0; i < 6; i++) St.V[i] += 0.5 * dt * Fo[i] / M; nSt++;
    const dx = St.R[3] - St.R[0], dy = St.R[4] - St.R[1], dz = St.R[5] - St.R[2], r = Math.hypot(dx, dy, dz), vr = (St.V[3] - St.V[0]) * dx + (St.V[4] - St.V[1]) * dy + (St.V[5] - St.V[2]) * dz; if (r < rmin) rmin = r;
    dmax = Math.max(dmax, Math.abs(Et() - E0) / E0); if (vr > 0 && r >= r0) break; if (nSt > 5e7) break; }
  return { dt, KE, r0, rmin, nSt, E0, dEend: Math.abs(Et() - E0) / E0, dEmax: dmax };
}
export function forceCheck(form, o = {}) {
  const h = o.h ?? 1e-5, rs = o.rs ?? Array.from({ length: 34 }, (x, i) => 0.6 + 0.1 * i); let dmx = 0, fmx = 0; const rows = [];
  for (const r of rs) { const [, f] = uf(form, r), fn = -(uf(form, r + h)[0] - uf(form, r - h)[0]) / (2 * h); dmx = Math.max(dmx, Math.abs(fn - f)); fmx = Math.max(fmx, Math.abs(f)); rows.push([r, f, fn]); }
  return { h, rel: dmx / fmx, fmx, rows };
}

/* ───────── (B) B ───────── */
/** 箱の形(切ってずらした形)の B(T)(器の体積)—— 台形 nR 点(前の lib の B2Mf と同じ作り)*/
export function Bbox(T, form, o = {}) {
  const rc = form.rc, nR = o.nR ?? 40000, h = rc / nR; let s = 0;
  for (let i = 1; i <= nR; i++) { const r = i * h, w = i === nR ? 0.5 : 1, u = uf(form, r)[0]; s += w * r * r * (1 - Math.exp(-u / T)); }
  return 2 * Math.PI * s * h;
}
/** 切らない形の B の数の積分(シンプソン 0〜R_m + 尾)*/
export function BfullNum(T, E, C, o = {}) {
  const Rm = o.Rm ?? 8, K = o.K ?? 400000, h = Rm / K; let s = 0;
  for (let i = 1; i <= K; i++) { const r = i * h, w = i === K ? 1 : (i % 2 === 1 ? 4 : 2), x = uFull(E, C, r) / T; s += w * r * r * (x > 700 ? 1 : -Math.expm1(-x)); }
  return 2 * Math.PI * s * h / 3 + I6.tailB(T, E, C, Rm, 4, 9);
}
export const Bseries9 = (T, E, C) => I6.BseriesN(T, E, C, 9).B;
/** 箱の形の B(T) を ln(T/T₀) の 6 次に(前の lib の Bpoly の作り)*/
export function BpolyBox(form, o = {}) {
  if (form.type === 'old') return G.Bpoly(T0, { E: form.E, nu: form.nu, eps: form.eps }, o);
  const lo = o.lo ?? 0.6, hi = o.hi ?? 2.8, K = o.K ?? 61, deg = o.deg ?? 6, pts = [];
  for (let i = 0; i < K; i++) { const T = T0 * lo * Math.pow(hi / lo, i / (K - 1)); pts.push([Math.log(T / T0), Bbox(T, form)]); }
  const beta = Z.wls(pts.map(([l]) => Array.from({ length: deg + 1 }, (_, j) => l ** j)), pts.map((q) => q[1]), pts.map(() => 1)).beta;
  const f = (T) => { const l = Math.log(T / T0); let s = 0; for (let j = deg; j >= 0; j--) s = s * l + beta[j]; return s; };
  const maxErr = Math.max(...pts.map(([l, b]) => Math.abs(f(T0 * Math.exp(l)) - b)));
  return { f, beta, maxErr, range: [lo, hi] };
}
/** 水素の B(古典): 切らない形(道 C の古典の部分・R_m 6 + 尾〔冪 9〕)と、箱の形(端の原子の対ごとに r_c で切ってずらす —— 同じ向きの表)*/
export function tablesH(o = {}) {
  const full = J.tablesC('r6', 9, { Rm: o.Rm ?? 6, K: o.K ?? 8000, noGt: true }).tab, rc = RC, jr = 1 / rc, j2 = jr * jr, j6 = j2 * j2 * j2, j9 = j6 * j2 * jr;
  const cutForm = { kind: 'r96cut', reach: rc, b: (r) => { const ir = 1 / r, i2 = ir * ir, i6 = i2 * i2 * i2; return [i6 * i2 * ir - j9, -(i6 - j6)]; } };
  const cut = I6.tableG(cutForm, { K: o.K ?? 8000, Rmax: rc + UNITS.d, nR: o.nRcut ?? 960 });
  return { full, cut };
}
export const BHfull = (K, tabs, E, C) => J.BHn(K, tabs.full, null, E, C, J.mkForm('r6', E, C, 9)).cl;
export const BHcut = (K, tabs, E, C) => F.B2Hf(toT(K), tabs.cut, E, C) * V;

/* ───────── (S) 面の分(読み)と見込み ───────── */
/** A′(読み): 'r96' は U_att = −C(r^{−6} − r_c^{−6})・g = 1(r ≥ σ₀)/0(r < σ₀)*/
export function surfAtt(n, X, form) {
  if (form.type === 'old') return Z.surfU(n, X, form.eps, form.rc);
  const rc = form.rc, s0 = sigma0(form), jr = 1 / rc, j6 = jr ** 6, ua = (r) => -form.C * (Math.pow(r, -6) - j6);
  const m = (z) => { const a = Math.max(z, s0), K = 400, h = (rc - a) / K; let s = 0; for (let k = 0; k <= K; k++) { const r = a + k * h, w = k === 0 || k === K ? 0.5 : 1; s += w * ua(r) * 2 * Math.PI * r * (r - z) * h; } return s; };
  const zm = Math.min(rc, X), K = 200, h = zm / K; let s = 0; for (let k = 0; k <= K; k++) { const w = k === 0 || k === K ? 0.5 : 1; s += w * m(k * h) * h; }
  return -(n / 2) * (2 / X) * s;
}
/** 箱の形の u の 0 の点(二分)*/
export function sigma0(form) { let lo = 0.3, hi = form.rc * 0.999; for (let i = 0; i < 200; i++) { const m = 0.5 * (lo + hi); if (uf(form, m)[0] > 0) lo = m; else hi = m; } return 0.5 * (lo + hi); }
/** A″(読み): 全部の u と g = e^{−u/T₀}(前の lib の surfUg の式を、形の u で)*/
export function surfAll(n, X, form, Tz) {
  if (form.type === 'old') return G.surfUg(n, X, { E: form.E, nu: form.nu, eps: form.eps, rc: form.rc }, Tz);
  const rc = form.rc, u = (r) => uf(form, r)[0];
  const m = (z) => { const a = Math.max(z, 0.35), K = 400, h = (rc - a) / K; let s = 0; for (let k = 0; k <= K; k++) { const r = a + k * h, w = k === 0 || k === K ? 0.5 : 1, uu = u(r); s += w * uu * Math.exp(-uu / Tz) * 2 * Math.PI * r * (r - z) * h; } return s; };
  const zm = Math.min(rc, X), K = 200, h = zm / K; let s = 0; for (let k = 0; k <= K; k++) { const w = k === 0 || k === K ? 0.5 : 1; s += w * m(k * h) * h; }
  return -(n / 2) * (2 / X) * s;
}
const ms = BE.ms;
export { ms };
export const pointsOf = BE.pointsOf;
/** 見込み A・A′・A″・B・Δ・1 周(前の lib の predict の写し —— 形を引数に)*/
export function predict(raw, form, o = {}) {
  const n0 = o.n0 ?? 0.05, n1 = o.n1 ?? 0.1, N = o.N ?? 216, Bp = BpolyBox(form), Bf = Bp.f;
  const pts = pointsOf(raw);
  const fit = Z.fitSurface(pts, T0, Bf), L0 = Math.cbrt(N / n0), Xof = (n) => L0 * n0 / n;
  const tabFit = (fn) => { const tb = Array.from({ length: 41 }, (x, i) => { const n = n0 * 0.9 * Math.pow(n1 * 1.1 / (n0 * 0.9), i / 40); return [Math.log(n / n0), fn(n)]; });
    const b = Z.wls(tb.map(([l]) => [1, l, l * l, l * l * l]), tb.map((q) => q[1]), tb.map(() => 1)).beta, f = (n) => { const l = Math.log(n / n0); return b[0] + l * (b[1] + l * (b[2] + l * b[3])); };
    return { f, maxErr: Math.max(...tb.map(([l, v]) => Math.abs(f(n0 * Math.exp(l)) - v))) / T0 }; };
  const sA = tabFit((n) => surfAtt(n, Xof(n), form)), sG = tabFit((n) => surfAll(n, Xof(n), form, T0));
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
  out.meta = { n0, n1, N, T0, Bpoly: { maxErr: Bp.maxErr, range: Bp.range }, B0: Bf(T0), form };
  out.pts = pts; out.fit = { cZ: fit.cZ, cU: fit.cU, chi2Z: fit.chi2Z, chi2U: fit.chi2U, dofZ: fit.dofZ, dofU: fit.dofU, res: fit.res };
  out.pred = { A: p0.A, B: p0.B, Ap: p0.Ap, App: p0.App, D: p0.D, cyc: p0.cyc, surf: { A0: sA.f(n0) / T0, A1: sA.f(n1) / T0, G0: sG.f(n0) / T0, G1: sG.f(n1) / T0, maxErr: [sA.maxErr, sG.maxErr] }, v1: F.adiabat1(1.5, n0, T0, Bf, n1 / n0) };
  return out;
}
/** 水素の箱の形の B(T)(ln T の 4 次 —— 前の lib の BpolyH の作り・箱の形の表)*/
export function BpolyHbox(tabs, E, C) {
  const lt = [0.7, 0.85, 1, 1.2, 1.45, 1.75, 2.1].map((f) => f * T0), bv = lt.map((T) => F.B2Hf(T, tabs.cut, E, C));
  const beta = Z.wls(lt.map((T) => { const l = Math.log(T / T0); return [1, l, l * l, l ** 3, l ** 4]; }), bv, bv.map(() => 1)).beta;
  return { f: (T) => { const l = Math.log(T / T0); return beta[0] + l * (beta[1] + l * (beta[2] + l * (beta[3] + l * beta[4]))); }, lt, bv };
}
export const Teq = BE.Teq;

/* ───────── (G) 箱の粘性・(K) 2 つの粒の式の η —— lib-1 に足した(水素の圧縮の箱の後)───────── */
// (G) 前の lib の viscBox の写し(グリーン–久保・3 つの非対角の平均)—— 箱を形の口に。
// (K) 前の lib(lib w358bi)の etaDiffG の He の道の写し —— 押し返しの冪 p を引数に(p 12 で前の口と bit で同じ —— 零試験)。道を積む間だけ R_d 4 で切って u をずらす(前の口と同じ取り決め)。
export function viscBox(o, form) {
  const r = simBox({ kind: 'M', N: o.N ?? 216, n: o.n ?? 0.05, T: T0, dt: o.dt ?? 0.002, k: o.k ?? 1, thSteps: o.th ?? 2000, tRun: o.tRun ?? 1000, stress: true, sEvery: o.sEvery ?? 5 }, form);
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
export function etaDiffP(T, E, C, p, o = {}) {
  const rc = o.Rd ?? 4, nS = o.nS ?? 4000, cN = o.cN ?? 0.02, cF = o.cF ?? 0.05, nBlk = o.nBlk ?? 10, pIn = o.pIn ?? 0.75, d = 0, nu = p;
  const M = VW.DECL.mHe, mu = M / 2, nA = 1, irc = 1 / rc;
  const ipow = (ir) => (p === 12 ? (() => { const i6 = Math.pow(ir, 6); return i6 * i6; })() : Math.pow(ir, p));
  const uShift = E * ipow(irc) - C * Math.pow(irc, 6);
  const rn = F.mkRnd(50003 + 131 * (o.seed ?? 5));
  const St = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6) };
  const Fo = new Float64Array(6); let rMin = Infinity;
  const force = () => { Fo.fill(0); let U = 0; rMin = Infinity; const dx = St.R[3] - St.R[0], dy = St.R[4] - St.R[1], dz = St.R[5] - St.R[2], r2 = dx * dx + dy * dy + dz * dz, r = Math.sqrt(r2); if (r < rMin) rMin = r;
    if (r < rc && r > 0) { const ir = 1 / r, i6 = Math.pow(ir, 6), ip = p === 12 ? i6 * i6 : Math.pow(ir, p), f = (p * E * ip - 6 * C * i6) * ir; U += E * ip - C * i6 - uShift;
      const fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir; Fo[3] += fx; Fo[4] += fy; Fo[5] += fz; Fo[0] -= fx; Fo[1] -= fy; Fo[2] -= fz; }
    return { U }; };
  const kick = (hh) => { for (let j = 0; j < 6; j++) St.V[j] += hh * Fo[j] / M; };
  const move = (hh) => { for (let j = 0; j < 6; j++) St.R[j] += hh * St.V[j]; };
  let dEmax = 0, nGuard = 0, nSteps = 0, sSum = 0, v0 = 0;
  const vcur = () => Math.max(Math.hypot(St.V[3] - St.V[0], St.V[4] - St.V[1], St.V[5] - St.V[2]), v0) + 1e-12;
  const traj = (bmax) => { let fr = force(); let Ek0 = 0; for (let j = 0; j < 6; j++) Ek0 += 0.5 * M * St.V[j] * St.V[j]; const E0 = Ek0 + fr.U; let guard = 0; v0 = Math.sqrt(2 * Ek0 / mu);
    for (;;) { const hh = Math.min(cF, cN * rMin / (nu + 1)) / vcur(); kick(0.5 * hh); move(hh); fr = force(); kick(0.5 * hh); nSteps++;
      const Dx2 = St.R[3] - St.R[0], Dy2 = St.R[4] - St.R[1], Dz2 = St.R[5] - St.R[2], vr = (St.V[3] - St.V[0]) * Dx2 + (St.V[4] - St.V[1]) * Dy2 + (St.V[5] - St.V[2]) * Dz2;
      if (Dx2 * Dx2 + Dy2 * Dy2 + Dz2 * Dz2 > bmax * bmax && vr > 0) break; if (++guard > (o.maxSteps ?? 2e5)) { nGuard++; break; } }
    let Ek = 0; for (let j = 0; j < 6; j++) Ek += 0.5 * M * St.V[j] * St.V[j]; dEmax = Math.max(dEmax, Math.abs(Ek + fr.U - E0) / Ek0); };
  let sWs = 0, sWs2 = 0, sW1 = 0, sW12 = 0, sX1 = 0;
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu), Er = 0, gE = Math.sqrt(g * g + 2 * Er / mu);
    const KEE = 0.5 * mu * gE * gE, sg = o.sgLayer ?? Math.min(rc, Math.max(0.3, F.rTurn(E, nu, KEE))); sSum += sg;
    const bmax = o.bmax ?? (rc + d), KE = 0.5 * mu * g * g, dep = nA * nA * C * Math.pow(sg, -6);
    const bin = Math.min(bmax, 1.1 * (sg + d) * Math.sqrt(1 + dep / KE)), Ain = Math.PI * bin * bin, Aout = Math.PI * (bmax * bmax - bin * bin);
    const uL = rn.rnd(), uB = rn.rnd(), ph = 2 * Math.PI * rn.rnd(); let rr, wt;
    if (Aout <= 0 || uL < pIn) { rr = bin * Math.sqrt(uB); wt = Aout > 0 ? Ain / pIn : Ain; } else { rr = Math.sqrt(bin * bin + uB * (bmax * bmax - bin * bin)); wt = Aout / (1 - pIn); }
    const z0 = Math.sqrt(Math.max(0, bmax * bmax - rr * rr)) + 1e-9;
    St.R.fill(0); St.V.fill(0); St.R[3] = rr * Math.cos(ph); St.R[4] = rr * Math.sin(ph); St.R[5] = z0; St.V[2] = 0.5 * g; St.V[5] = -0.5 * g;
    traj(bmax);
    const gx = St.V[3] - St.V[0], gy = St.V[4] - St.V[1], gz = St.V[5] - St.V[2], gp2 = gx * gx + gy * gy + gz * gz, gdot = -g * gz, g2 = g * g;
    const Wsym = ((g2 * g2 + gp2 * gp2) / 3 - gdot * gdot + g2 * gp2 / 3) / (g2 * g2);
    const vs = wt * Wsym; sWs += vs; sWs2 += vs * vs;
    const v1 = wt * (1 - gdot / g2) * 3 / x; sW1 += v1; sW12 += v1 * v1; sX1 += vs * v1;
  }
  const pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)), mS = sWs / nS, sdS = Math.sqrt(Math.max(0, sWs2 / nS - mS * mS) / nS);
  const eta = 5 * T / (8 * pre * mS);
  const m1 = sW1 / nS, sd1 = Math.sqrt(Math.max(0, sW12 / nS - m1 * m1) / nS), cov = (sX1 / nS - mS * m1) / nS;
  const Om22 = pre * mS, Om11 = (pre / 3) * m1, rDe = 0.6 * Om22 / Om11, rDeErr = rDe * Math.sqrt(Math.max(0, (sdS / mS) ** 2 + (sd1 / m1) ** 2 - 2 * cov / (mS * m1)));
  return { T, E, C, p, rc, eta, err: eta * sdS / mS, rhoDoverEta: rDe, rhoDoverEtaErr: rDeErr, nS, nSteps, nGuard, dEmax };
}
