// 第359便bi: 押し返し(距離の 12 乗に反比例)+ 引き合いの形を替えた列(距離の 6 乗に反比例・切らない)を、並べる列として数える口。診断だけ。
//   u(r) = E (1/r)^12 − C (1/r)^6(同じ種の原子の対・水素は長さを固定した一対の端の原子どうし 4 対の和)。当てる数は気体ごとに 2 つ(E・C)。
//   前の枝の lib(tests/lib-w358bh-quantum.mjs・lib-w358bd-refit.mjs・lib-w358ba-force.mjs)を import して口を借り、本文は変えない。箱は数えない。
//
// ■ 式の 1 枚(走行の前に書いた —— 導き直した形)
// (V) 形の口: 形 = { uD(r) → [u, u′, u″]・uf(r) → [u, f = −u′]・reach(届く長さ —— 切る形は r_c・切らない形は ∞)}。
//       これまでの形(formOld): u = E r^{−ν} − E r_c^{−ν} − ε(1/r − 1/r_c)(r < r_c)—— 前の lib の potD と同じ式(零試験 z1 で bit を比べる)。
//       並べる形(formR6): u = E r^{−12} − C r^{−6}・u′ = −12E r^{−13} + 6C r^{−7}・u″ = 156E r^{−14} − 42C r^{−8}。
//       深さ: r_min = (2E/C)^{1/6}・u_min = −C²/(4E)。
// (B) 古典の B: B = −2π∫(e^{−u/T} − 1) r² dr。切らない形は、0〜R_m を台形で積み、R_m〜∞ を解析の足し(尾)で:
//       −2π Σ_{n=1..4} (−1/T)^n/n! Σ_{a=0..n} C(n,a) E^a (−C)^{n−a} R_m^{3−p}/(p − 3)・p = 12a + 6(n − a)(e^{−u/T} の 4 次まで —— R_m ≥ 4 で |u/T| ≤ 1e-3)。
//     閉じた級数(導いた形): e^{C r^{−6}/T} を冪で開き、x = (E/T) r^{−12} と置くと ∫₀^∞ e^{−(E/T) r^{−12}} r^{2−6j} dr = (1/12)(E/T)^{(1−2j)/4} Γ((2j−1)/4)
//       (j = 0 は (e^{…} − 1) の部分積分の続き —— Γ(−1/4))。よって B = −(π/6) Σ_{j≥0} (C/T)^j/j! · (E/T)^{(1−2j)/4} Γ((2j−1)/4)。
//       j = 0 の項は、引き合い 0 の柔らかい球の式 (2π/3)(E/T)^{1/4}Γ(3/4)(前の lib の B2soft)に同じ(Γ(−1/4) = −4Γ(3/4))。
// (Q) 量子の効き: 前の lib の (Q1)(Q2)(P)(K)(D)の式のまま。展開(1 次 + 2 次)は形の uD で積む(尾: 1 次は (u′)² ≈ 36C² r^{−14} で 2π q/(24μT³)·36C²/(11 R_m^{11})・2 次の尾は入れない)。
//       位相のずれの和と量子の断面積は、前の lib の phaseTable・Bphase・etaQ・boundStates に「R_m で切った u」(P.ufun)を渡し、R_m でリッカチ・ベッセルに合わせる。
//       R_m の外は、古典の尾(上の解析の足し)を B に足す(尾の量子の補正は (u′)² の大きさ —— 入れない)。R_m に依らないことを零試験に(zRm)。
//       束縛の状態: 前の lib の boundStates(節の数)—— 遠い端を R_m + far(既定 200)に。B は「束縛の項を足す」「足さない」の 2 つを返す。
// (H) 水素(長さ固定の一対): 前の lib の tableHf と同じ向きの引き方(種 2・K 8000)で、2 つの基の和の表(Ur = Σ b₁・Ua = Σ b₂)を作る口 tableG。
//       これまでの形は b₁ = r^{−ν} − r_c^{−ν}・b₂ = −(1/r − 1/r_c)(r < r_c)・並べる形は b₁ = r^{−12}・b₂ = −r^{−6}(切らない —— R は 0〜R_m)。u = E Ur + c Ua(c = ε か C)。
//       前の lib の B2Hf・B1H は、この表をそのまま受ける(表の作りが同じ)。力とねじれの表 gtG も同じ(f₁ = −b₁′・f₂ = −b₂′)。
//       R_m の外の尾は、4 対の和を 4E R^{−12} − 4C R^{−6} として (B) の足しで(向きの補正 O(d²/R²) は入れない)。
// (C) 違う種の対: 前の lib の BHMq と同じ作り(GL 48・R 8000 点)を、形の uf で。R_m の外の尾は 2E R^{−12} − 2C R^{−6}。
//       置き方 ア: E_HM = √(E_He E_H)・C_HM = √(C_He C_H)/イ′: 大きさは算術平均・深さは幾何平均 —— σ_X = (E_X/C_X)^{1/6}・w_X = C_X²/(4E_X) から
//       σ_HM = (σ_He + σ_H)/2・w_HM = √(w_He w_H)・E_HM = 4 w_HM σ_HM^{12}・C_HM = 4 w_HM σ_HM^{6}。
// ■ lib-2(当て FIT-q の後に直した): 束縛の状態の数え方を、前の lib の boundStates(数える上の端 E/A = −1e-9・遠い端 R + 200 —— lib-1 は far 200 を渡した)から、
//     写しの boundStatesW(上の端 −1e-13・遠い端 R + 2000)へ。量子の当ての He は、散乱の長さ a が R_m に依って 750〜2.3 万 ℓ(閾のすぐ下の状態)で、lib-1 の数え方では数えられなかった。
//     写しの数え方でも、遠い端 R + 2000 は a に届かず数えられなかった(FIT-q2)→ 合わせの道 boundMatch(κ を走らせ、減る解の比に合わせる)を既定に。
//     B の束縛の項は (e^{−βE_b} − 1) ≈ −βE_b(≤ 1e-6)—— B の数は lib-1 と変わらない大きさ。boundG は full(切らない u で、R 40 まで積んで数える)も持つ。
// ■ lib-3(水素の粘性の後に足した —— 並べる列の冪 10・11): formRN(E, C, ν)(u = E r^{−ν} − C r^{−6})・BseriesN(閉じた級数の一般の ν:
//     B = −(2π/ν) Σ_j (C/T)^j/j! (E/T)^{(3−6j)/ν} Γ((6j−3)/ν))・tailB の p = νa + 6(n − a)。ν 12 の道(formR6・Bseries・tailB の既定)は変えていない。
export const LIB_VERSION = 'w358bi-r6-lib-3';
import * as Q from './lib-w358bh-quantum.mjs';
const R = Q.R, F = Q.F;
export { Q, R, F };

export const RC = F.RC;
export const V = F.UNITS.vol;
export const toT = (K) => K / F.UNITS.tau;

/* ───────── (V) 形 ───────── */
export function formOld(E, nu, eps, rc = RC) {
  const P = { E, nu, eps, rc }, xr = E * Math.pow(1 / rc, nu);
  return { kind: 'old', E, nu, eps, c: eps, rc, reach: rc, P,
    uD: (r) => Q.potD(r, P),
    uf: (r) => (r < rc ? [E * Math.pow(r, -nu) - xr - eps * (1 / r - 1 / rc), nu * E * Math.pow(r, -nu - 1) - eps / (r * r)] : [0, 0]),
    b: (r) => (r < rc ? [Math.pow(r, -nu) - Math.pow(1 / rc, nu), -(1 / r - 1 / rc)] : [0, 0]),
    bf: (r) => (r < rc ? [nu * Math.pow(1 / r, nu + 1), -(1 / r) * (1 / r)] : [0, 0]) };
}
export function formR6(E, C) {
  return { kind: 'r6', E, C, c: C, reach: Infinity,
    uD: (r) => { const ir = 1 / r, i6 = Math.pow(ir, 6), i12 = i6 * i6; return [E * i12 - C * i6, (-12 * E * i12 + 6 * C * i6) * ir, (156 * E * i12 - 42 * C * i6) * ir * ir]; },
    uf: (r) => { const ir = 1 / r, i6 = Math.pow(ir, 6), i12 = i6 * i6; return [E * i12 - C * i6, (12 * E * i12 - 6 * C * i6) * ir]; },
    b: (r) => { const i6 = Math.pow(1 / r, 6); return [i6 * i6, -i6]; },
    bf: (r) => { const ir = 1 / r, i6 = Math.pow(ir, 6); return [12 * i6 * i6 * ir, -6 * i6 * ir]; } };
}
export function formRN(E, C, nu) {
  if (nu === 12) return formR6(E, C);
  return { kind: 'r6', E, C, c: C, nu, reach: Infinity,
    uD: (r) => { const ir = 1 / r, i6 = Math.pow(ir, 6), inu = Math.pow(ir, nu); return [E * inu - C * i6, (-nu * E * inu + 6 * C * i6) * ir, (nu * (nu + 1) * E * inu - 42 * C * i6) * ir * ir]; },
    uf: (r) => { const ir = 1 / r, i6 = Math.pow(ir, 6), inu = Math.pow(ir, nu); return [E * inu - C * i6, (nu * E * inu - 6 * C * i6) * ir]; },
    b: (r) => [Math.pow(1 / r, nu), -Math.pow(1 / r, 6)], bf: (r) => [nu * Math.pow(1 / r, nu + 1), -6 * Math.pow(1 / r, 7)] };
}
export function BseriesN(T, E, C, nu, jmax = 400) {
  if (nu === 12) return Bseries(T, E, C, jmax);
  const a = E / T, y = C / T; let s = Math.pow(a, 3 / nu) * F.gammaFn(-3 / nu), lj = 0, last = 0;
  for (let j = 1; j <= jmax; j++) { lj += Math.log(j); const t = Math.exp(j * Math.log(y) - lj + ((3 - 6 * j) / nu) * Math.log(a) + lnGamma((6 * j - 3) / nu)); s += t; last = t; if (j > 10 && t < 1e-18 * Math.abs(s)) break; }
  return { B: -(2 * Math.PI / nu) * s, last };
}
export function depth(fm) { if (fm.nu && fm.nu !== 12) { const nu = fm.nu, rmin = Math.pow(nu * fm.E / (6 * fm.C), 1 / (nu - 6)); return { rmin, umin: fm.uD(rmin)[0], uminK: fm.uD(rmin)[0] * F.UNITS.tau, sigma: Math.pow(fm.E / fm.C, 1 / (nu - 6)) }; }
  const rmin = Math.pow(2 * fm.E / fm.C, 1 / 6), umin = -fm.C * fm.C / (4 * fm.E); return { rmin, umin, uminK: umin * F.UNITS.tau, sigma: Math.pow(fm.E / fm.C, 1 / 6) }; }
/** 300 K の正面の折り返し: 押し返しだけ (E/2T)^{1/12} と、u(r_t) = 2T の全部の形 */
export function rTurns(fm, K = 300) {
  const T = toT(K), rRep = Math.pow(fm.E / (2 * T), 1 / (fm.nu ?? 12)); let lo = 0.3, hi = 3; const g = (r) => fm.uD(r)[0] - 2 * T; for (let i = 0; i < 100; i++) { const m = 0.5 * (lo + hi); if (g(m) > 0) lo = m; else hi = m; }
  return { rRep, rFull: 0.5 * (lo + hi) };
}

/* ───────── (B) 古典の尾・閉じた級数 ───────── */
const binom = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
/** −2π ∫_R^∞ (e^{−u/T} − 1) r² dr(u = E r^{−12} − C r^{−6}・e の 4 次まで)*/
export function tailB(T, E, C, Rm, nmax = 4, nu = 12) {
  let s = 0, fact = 1;
  for (let n = 1; n <= nmax; n++) { fact *= n; let inner = 0;
    for (let a = 0; a <= n; a++) { const p = nu * a + 6 * (n - a); inner += binom(n, a) * Math.pow(E, a) * Math.pow(-C, n - a) * Math.pow(Rm, 3 - p) / (p - 3); }
    s += Math.pow(-1 / T, n) / fact * inner; }
  return -2 * Math.PI * s;
}
export function lnGamma(z) { // z > 0(ランチョス)
  const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - lnGamma(1 - z);
  z -= 1; let x = c[0]; for (let i = 1; i < g + 2; i++) x += c[i] / (z + i); const t = z + g + 0.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}
/** 閉じた級数の B(器の体積 ℓ³)*/
export function Bseries(T, E, C, jmax = 400) {
  const a = E / T, y = C / T; let s = Math.pow(a, 0.25) * F.gammaFn(-0.25), lj = 0, last = 0;
  for (let j = 1; j <= jmax; j++) { lj += Math.log(j); const t = Math.exp(j * Math.log(y) - lj + ((1 - 2 * j) / 4) * Math.log(a) + lnGamma((2 * j - 1) / 4)); s += t; last = t; if (j > 10 && t < 1e-18 * Math.abs(s)) break; }
  return { B: -(Math.PI / 6) * s, last };
}

/* ───────── (Q) 展開(古典 + 1 次 + 2 次)—— 形の uD で。前の lib の Bexp と同じ積み方 ───────── */
export function BexpG(T, fm, m, o = {}) {
  const s2 = (o.s ?? 1) ** 2, q = Q.Q0 * s2, mu = m / 2, Rint = Number.isFinite(fm.reach) ? fm.reach : (o.Rm ?? 6), nR = o.nR ?? (Number.isFinite(fm.reach) ? 40000 : 120000), h = Rint / nR;
  let c0 = 0, c1 = 0, c2 = 0;
  for (let i = 1; i <= nR; i++) { const r = i * h, w = i === nR ? 0.5 : 1, [u, u1, u2] = fm.uD(r), x = u / T; if (!(x <= 700)) { c0 += w * r * r; continue; } const e = Math.exp(-x), r2 = r * r;
    c0 += w * r2 * (1 - e); c1 += w * r2 * e * u1 * u1; c2 += w * r2 * e * (u2 * u2 + 2 * u1 * u1 / r2 + (10 / (9 * T * r)) * u1 * u1 * u1 - (5 / (36 * T * T)) * u1 * u1 * u1 * u1); }
  let Bc = 2 * Math.PI * c0 * h, B1 = 2 * Math.PI * (q / (24 * mu * T ** 3)) * c1 * h; const B2 = -(Math.PI * q * q / (60 * m * m * T ** 4)) * c2 * h;
  let tc = 0, t1 = 0; if (!Number.isFinite(fm.reach)) { tc = tailB(T, fm.E, fm.C, Rint, 4, fm.nu ?? 12); t1 = 2 * Math.PI * (q / (24 * mu * T ** 3)) * 36 * fm.C * fm.C / (11 * Math.pow(Rint, 11)); Bc += tc; B1 += t1; }
  return { Bc, B1, B2, tailC: tc, tail1: t1 };
}

/* ───────── (P)(K) 位相のずれ(前の lib の口に、R_m で切った u を渡す)───────── */
export function ufunOf(fm, Rm) { const Rr = Number.isFinite(fm.reach) ? fm.reach : Rm; return { Rr, ufun: (r) => (r < Rr ? fm.uD(r)[0] : 0) }; }
export function phaseTableG(fm, m, o = {}) {
  if (fm.kind === 'old' && !o.forceUfun) return Q.phaseTable(fm.P, m, o); // これまでの形は前の lib の口そのもの
  const { Rr, ufun } = ufunOf(fm, o.Rm ?? 5); const tab = Q.phaseTable({ ufun, rc: Rr }, m, o); tab.Rr = Rr; tab.fm = fm; return tab;
}
export function boundG(fm, tab, ls = [0, 2, 4], o = {}) {
  const Rr = tab.Rr ?? (Number.isFinite(fm.reach) ? fm.reach : 5), full = !!o.full, uO = (r) => (full || r < Rr ? fm.uD(r)[0] : 0) / tab.A;
  if (o.way === 'nodes') return ls.map((l) => Object.assign({ l, full }, boundStatesW(l, uO, Rr, tab.A, { far: o.far ?? 2000, h: o.h ?? 0.002, epsTop: o.epsTop ?? -1e-13 })));
  return ls.map((l) => Object.assign({ l, full }, boundMatch(l, uO, full ? (o.Rfull ?? 40) : Rr, tab.A, { h: o.h ?? 0.002 })));
}
/** 束縛の状態(合わせの道 —— lib-2 で足した): E = −Aκ² で、芯の奥から R まで積み、R − h と R の比を、減る解 ŵ_l(κr) = e^{−κr} Σ_j (l+j)!/(j!(l−j)!)(2κr)^{−j} の比に合わせる。
 *  κ を対数の格子(1e-8〜κmax)で走らせ、合わせの差の符号の替わり(ψ の節の数が続く所)を二分で詰める。閾のすぐ下の状態(a ≫ R)も数えられる。 */
export function boundMatch(l, uOver, Rr, A, o = {}) {
  const ll = l * (l + 1), h = o.h ?? 0.002, wl = (x) => { let s = 0, c = 1; for (let j = 0; j <= l; j++) { if (j > 0) c = c * (l + j) * (l - j + 1) / j; s += c * Math.pow(2 * x, -j); } return Math.exp(-x) * s; };
  const run = (kap) => { const eps = -kap * kap, V = (r) => ll / (r * r) + uOver(r) - eps; let r0 = 2; while (r0 > 0.05 && !(uOver(r0) > 0)) r0 -= 0.002; { let acc = 0; while (r0 > 0.05 && acc < 25) { acc += Math.sqrt(Math.max(0, V(r0))) * 0.002; r0 -= 0.002; } }
    const n = Math.ceil((Rr - r0) / h), hh2 = (Rr - r0) / n, hh = hh2 * hh2 / 12; let p0 = 0, p1 = 1e-30, f0 = V(r0), f1 = V(r0 + hh2), nodes = 0;
    for (let i = 1; i < n; i++) { const f2 = V(r0 + (i + 1) * hh2), p2 = (2 * p1 * (1 + 5 * hh * f1) - p0 * (1 - hh * f0)) / (1 - hh * f2); if (p2 * p1 < 0) nodes++; p0 = p1; p1 = p2; f0 = f1; f1 = f2; if (Math.abs(p1) > 1e200) { p0 *= 1e-200; p1 *= 1e-200; } }
    // ψ(R − h)/ψ(R) と ŵ の比: D = p0·ŵ(κR) − p1·ŵ(κ(R − h))(ψ の符号に依らない形にするため p1 で割る)
    const wa = wl(kap * (Rr - hh2)), wb = wl(kap * Rr); return { D: (p0 * wb - p1 * wa) / (Math.abs(p1) * wb), nodes }; };
  const kmax = o.kmax ?? 3, ks = []; for (let x = Math.log(o.kmin ?? 1e-8); x <= Math.log(kmax); x += 0.05) ks.push(Math.exp(x));
  const vals = ks.map((k) => run(k)), E = [];
  for (let i = 0; i + 1 < vals.length; i++) { const a = vals[i], b = vals[i + 1]; if (a.nodes !== b.nodes || !(a.D * b.D < 0)) continue;
    let lo = ks[i], hi = ks[i + 1], dlo = a.D; for (let it = 0; it < 80; it++) { const m = Math.sqrt(lo * hi), dm = run(m).D; if (dm * dlo < 0) hi = m; else { lo = m; dlo = dm; } }
    const kb = Math.sqrt(lo * hi); E.push({ E: -A * kb * kb, kappa: kb, nodes: a.nodes }); }
  return { n: E.length, E: E.map((q) => q.E), detail: E, Rr };
}
/** 束縛の状態(前の lib の boundStates の写し —— 数える上の端 epsTop と遠い端 far を引数に。lib-2 で足した: 閾のすぐ下の状態〔散乱の長さ a ≫ R〕を数えるため)*/
export function boundStatesW(l, uOver, rc, A, o = {}) {
  const Rfar = rc + (o.far ?? 2000), h = o.h ?? 0.002, ll = l * (l + 1);
  const countNodes = (eps) => {
    const V = (r) => ll / (r * r) + uOver(r) - eps; let r0 = 2; while (r0 > 0.05 && !(uOver(r0) > 0)) r0 -= 0.002; { let acc = 0; while (r0 > 0.05 && acc < 25) { acc += Math.sqrt(Math.max(0, V(r0))) * 0.002; r0 -= 0.002; } }
    const n = Math.ceil((Rfar - r0) / h), hh = h * h / 12; let p0 = 0, p1 = 1e-30, f0 = V(r0), f1 = V(r0 + h), nodes = 0;
    for (let i = 1; i < n; i++) { const f2 = V(r0 + (i + 1) * h), p2 = (2 * p1 * (1 + 5 * hh * f1) - p0 * (1 - hh * f0)) / (1 - hh * f2); if (p2 * p1 < 0) nodes++; p0 = p1; p1 = p2; f0 = f1; f1 = f2; if (Math.abs(p1) > 1e200) { p0 *= 1e-200; p1 *= 1e-200; } }
    return nodes; };
  const top = o.epsTop ?? -1e-13, n0 = countNodes(top), out = [];
  for (let b = 0; b < n0; b++) { let lo = -(o.EminOver ?? 50), hi = top;
    for (let it = 0; it < 80; it++) { const m = 0.5 * (lo + hi); if (countNodes(m) > b) hi = m; else lo = m; }
    out.push(0.5 * (lo + hi) * A); }
  return { n: n0, E: out, epsTop: top, Rfar };
}
/** 位相のずれの和の B(器の体積)—— 束縛の項を足す/足さない・切らない形は R_m の外の古典の尾を足す */
export function BphaseG(T, fm, tab, stat, bound) {
  const tail = Number.isFinite(fm.reach) ? 0 : tailB(T, fm.E, fm.C, tab.Rr, 4, fm.nu ?? 12);
  const withB = Q.Bphase(T, tab, stat, bound), noB = Q.Bphase(T, tab, stat, null);
  return { withBound: withB + tail, noBound: noB + tail, tail };
}

/* ───────── (H) 水素の表 ───────── */
export function tableG(fm, o = {}) {
  const d = o.d ?? F.UNITS.d, K = o.K ?? 8000, Rmax = o.Rmax ?? (Number.isFinite(fm.reach) ? fm.reach + d : 6), nR = o.nR ?? Math.round(960 * Rmax / (RC + d)), seed = o.seed ?? 2;
  const { gauss } = F.mkRnd(97531 + seed), dirs = [];
  for (let q = 0; q < K; q++) { const u = []; for (let t = 0; t < 2; t++) { let x = gauss(), y = gauss(), z = gauss(); const m = Math.hypot(x, y, z); u.push([x / m, y / m, z / m]); } dirs.push(u); }
  const Rs = [], wR = [], h = Rmax / nR; for (let i = 0; i <= nR; i++) { Rs.push(i * h); wR.push((i === 0 || i === nR ? 0.5 : 1) * h); }
  const Ur = new Float64Array((nR + 1) * K), Ua = new Float64Array((nR + 1) * K), h2 = 0.5 * d, reach = fm.reach;
  for (let i = 0; i <= nR; i++) { const Rz = Rs[i]; for (let q = 0; q < K; q++) { const [n1, n2] = dirs[q]; let ur = 0, ua = 0;
    for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const dx = sb * h2 * n2[0] - sa * h2 * n1[0], dy = sb * h2 * n2[1] - sa * h2 * n1[1], dz = Rz + sb * h2 * n2[2] - sa * h2 * n1[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (!(r < reach)) continue; if (!(r > 1e-12)) { ur = Infinity; continue; } const bb = fm.b(r); ur += bb[0]; ua += bb[1]; }
    Ur[i * K + q] = ur; Ua[i * K + q] = ua; } }
  return { kind: fm.kind, d, K, nR, Rs, wR, Ur, Ua, seed, Rmax };
}
export function gtG(fm, o = {}) {
  const d = F.UNITS.d, K = o.K ?? 8000, Rmax = o.Rmax ?? (Number.isFinite(fm.reach) ? fm.reach + d : 6), nR = o.nR ?? Math.round(960 * Rmax / (RC + d)), seed = o.seed ?? 2, { gauss } = F.mkRnd(97531 + seed), dirs = [];
  for (let q = 0; q < K; q++) { const u = []; for (let t = 0; t < 2; t++) { let x = gauss(), y = gauss(), z = gauss(); const m = Math.hypot(x, y, z); u.push([x / m, y / m, z / m]); } dirs.push(u); }
  const h = Rmax / nR, h2 = 0.5 * d, N = (nR + 1) * K, FF = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], TT = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], reach = fm.reach;
  for (let i = 0; i <= nR; i++) { const Rz = i * h; for (let q = 0; q < K; q++) { const [n1, n2] = dirs[q]; const fr = [0, 0, 0], fa = [0, 0, 0], t1r = [0, 0, 0], t1a = [0, 0, 0], t2r = [0, 0, 0], t2a = [0, 0, 0];
    for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const a1 = [sa * h2 * n1[0], sa * h2 * n1[1], sa * h2 * n1[2]], a2 = [sb * h2 * n2[0], sb * h2 * n2[1], sb * h2 * n2[2]];
      const dx = a2[0] - a1[0], dy = a2[1] - a1[1], dz = Rz + a2[2] - a1[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz); if (!(r < reach) || !(r > 1e-9)) continue;
      const ir = 1 / r, er = [dx * ir, dy * ir, dz * ir], [fR, fA] = fm.bf(r);
      for (let c = 0; c < 3; c++) { fr[c] += fR * er[c]; fa[c] += fA * er[c]; }
      const tor = (arm, f, sg, acc) => { acc[0] += sg * (arm[1] * f[2] - arm[2] * f[1]); acc[1] += sg * (arm[2] * f[0] - arm[0] * f[2]); acc[2] += sg * (arm[0] * f[1] - arm[1] * f[0]); };
      const vR = er.map((v) => fR * v), vA = er.map((v) => fA * v); tor(a2, vR, 1, t2r); tor(a2, vA, 1, t2a); tor(a1, vR, -1, t1r); tor(a1, vA, -1, t1a); }
    const j = i * K + q, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    FF[0][j] = dot(fr, fr); FF[1][j] = 2 * dot(fr, fa); FF[2][j] = dot(fa, fa);
    TT[0][j] = dot(t1r, t1r) + dot(t2r, t2r); TT[1][j] = 2 * (dot(t1r, t1a) + dot(t2r, t2a)); TT[2][j] = dot(t1a, t1a) + dot(t2a, t2a); } }
  return { K, nR, FF, TT, seed };
}
/** 水素の B(古典・1 次の並進・回転・合計 —— cm³/mol)。切らない形は R_m(表の端)の外の古典の尾を足す */
export function BH(K, tab, gt, E, c, half = 0, kind = 'r6') {
  const T = toT(K), b = F.B2Hf(T, tab, E, c, half), qq = gt ? Q.B1H(T, tab, gt, E, c, half) : { tr: 0, rot: 0 }, tail = kind === 'r6' ? tailB(T, 4 * E, 4 * c, tab.Rmax ?? tab.Rs[tab.Rs.length - 1]) : 0;
  return { cl: (b + tail) * V, tr: qq.tr * V, rot: qq.rot * V, tot: (b + tail + qq.tr + qq.rot) * V, tail: tail * V };
}

/* ───────── (C) 違う種の対 ───────── */
export function BHMqG(T, fm, o = {}) {
  const hArm = 0.5 * F.UNITS.d, nR = o.nR ?? 8000, Rmax = Number.isFinite(fm.reach) ? fm.reach + hArm : (o.Rm ?? 6) + hArm, dR = Rmax / nR, gl = gaussLegendre(o.nG ?? 48), s2 = (o.s ?? 1) ** 2;
  const mHe = Q.MASS.He, mH2 = 2 * Q.MASS.H, mu = mHe * mH2 / (mHe + mH2), I = 0.5 * Q.MASS.H * F.UNITS.d ** 2, uf = fm.uf;
  let sc = 0, st = 0, sr = 0;
  for (let i = 1; i <= nR; i++) { const Rr = i * dR, wR = i === nR ? 0.5 : 1; let ac = 0, at = 0, ar = 0;
    for (let g = 0; g < gl.x.length; g++) { const ct = gl.x[g], st_ = Math.sqrt(Math.max(0, 1 - ct * ct));
      let fx = 0, fz = 0, tq = 0, u = 0;
      for (const sg of [-1, 1]) { const ax = sg * hArm * st_, az = sg * hArm * ct, dx = ax, dz = az - Rr, r = Math.hypot(dx, dz); if (!(r > 1e-9)) { u = Infinity; continue; } const [uu, f] = uf(r); u += uu; const fxx = f * dx / r, fzz = f * dz / r; fx += fxx; fz += fzz; tq += az * fxx - ax * fzz; }
      const x = u / T; if (!(x < 700)) { ac += 0.5 * gl.w[g]; continue; } const e = Math.exp(-x); ac += 0.5 * gl.w[g] * (1 - e); at += 0.5 * gl.w[g] * e * (fx * fx + fz * fz); ar += 0.5 * gl.w[g] * e * tq * tq; }
    const w = wR * Rr * Rr; sc += w * ac; st += w * at; sr += w * ar; }
  const q = Q.Q0 * s2, pre = 4 * Math.PI * dR * q / (48 * T ** 3), tail = Number.isFinite(fm.reach) ? 0 : tailB(T, 2 * fm.E, 2 * fm.C, Rmax);
  return { Bc: 2 * Math.PI * sc * dR + tail, tr: pre * st / mu, rot: pre * sr / I, tail };
}
function gaussLegendre(n) { const x = [], w = []; for (let i = 1; i <= n; i++) { let z = Math.cos(Math.PI * (i - 0.25) / (n + 0.5)), pp = 0;
  for (let it = 0; it < 100; it++) { let p1 = 1, p2 = 0; for (let j = 1; j <= n; j++) { const p3 = p2; p2 = p1; p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j; } pp = n * (z * p1 - p2) / (z * z - 1); const z1 = z; z = z1 - p1 / pp; if (Math.abs(z - z1) < 1e-15) break; }
  x.push(z); w.push(2 / ((1 - z * z) * pp * pp)); } return { x, w }; }
export function crossR6(rule, PM, PH) {
  if (rule === 'a') return formR6(Math.sqrt(PM.E * PH.E), Math.sqrt(PM.C * PH.C));
  const sg = (P) => Math.pow(P.E / P.C, 1 / 6), w = (P) => P.C * P.C / (4 * P.E), s = 0.5 * (sg(PM) + sg(PH)), ww = Math.sqrt(w(PM) * w(PH));
  return formR6(4 * ww * Math.pow(s, 12), 4 * ww * Math.pow(s, 6));
}

/* ───────── 当て(気体ごとに 2 つの数を 2 つの的へ —— (ln E, ln C) のニュートン・前向きの差分)───────── */
export function solve2(Fv, y0, o = {}) {
  const tol = o.tol ?? 1e-6, hst = []; let y = y0.slice(), f = Fv(y), it = 0, status = 'running';
  while (it < (o.maxIt ?? 30)) { hst.push({ it, E: Math.exp(y[0]), C: Math.exp(y[1]), f: f.slice() }); if (o.log) o.log(it, Math.exp(y[0]), Math.exp(y[1]), f);
    if (Math.abs(f[0]) <= tol && Math.abs(f[1]) <= tol) { status = 'ok'; break; } it++;
    const hA = o.h ?? 1e-4, fa = Fv([y[0] + hA, y[1]]), fe = Fv([y[0], y[1] + hA]);
    const J = [[(fa[0] - f[0]) / hA, (fe[0] - f[0]) / hA], [(fa[1] - f[1]) / hA, (fe[1] - f[1]) / hA]], det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
    let dy = [-(J[1][1] * f[0] - J[0][1] * f[1]) / det, -(-J[1][0] * f[0] + J[0][0] * f[1]) / det]; const mx = Math.max(Math.abs(dy[0]), Math.abs(dy[1])); if (mx > 0.5) dy = dy.map((v) => v * 0.5 / mx);
    let yn = [y[0] + dy[0], y[1] + dy[1]], fn = Fv(yn), bt = 0; while (!(Math.hypot(...fn) <= Math.hypot(...f)) && bt < 6) { bt++; dy = dy.map((v) => 0.5 * v); yn = [y[0] + dy[0], y[1] + dy[1]]; fn = Fv(yn); }
    y = yn; f = fn; }
  if (status !== 'ok') status = 'notConverged';
  return { E: Math.exp(y[0]), C: Math.exp(y[1]), f, status, it, hist: hst };
}

/* ───────── (K′) 粘性・自己拡散の標本の式(前の lib の etaDiffF の写し —— 乱数の引き方・重み・道の積み方は同じ。対の力だけを形の口に)───────── */
// lib-2 で足した。これまでの形(kind 'old')は、前の lib と同じ式・同じ順で力を数える(零試験 z1e で bit を比べる)。
// 並べる形は、道を積む間だけ R_d(既定 4)で切り、u を R_d で 0 へずらす(力はずらす前の微分 —— これまでの形と同じ取り決め)。b_max = R_d + d。
//   層の切り目 s_g = (E ÷ KE_E)^{1/12}・dep = n_A² C s_g^{−6}(層の切り方だけ —— 重みは偏らない)。
import * as VW from './lib-w358an-vdw.mjs';
import * as Li from './lib-w358i-diatom.mjs';
export function etaDiffG(T, kind, fm, o = {}) {
  const isH = kind === 'H', d = isH ? (o.d ?? F.UNITS.d) : 0, old = fm.kind === 'old', E = fm.E, nu = old ? fm.nu : 12, eps = old ? fm.eps : 0, rc = old ? fm.rc : (o.Rd ?? 4), nS = o.nS ?? 4000, cN = o.cN ?? 0.02, cF = o.cF ?? 0.05, nBlk = o.nBlk ?? 10, pIn = o.pIn ?? 0.75;
  const M = isH ? 2 * VW.DECL.mAtom : VW.DECL.mHe, I = isH ? 0.5 * VW.DECL.mAtom * d * d : 0, mu = M / 2, h2 = 0.5 * d, nA = isH ? 2 : 1, irc = 1 / rc, xr = Math.pow(irc, nu);
  const C = old ? 0 : fm.C, uShift = old ? 0 : fm.uf(rc)[0];
  const rn = F.mkRnd(50003 + 131 * (o.seed ?? 5));
  const St = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  const arm = (i, s) => (isH ? [s * h2 * St.n[3 * i], s * h2 * St.n[3 * i + 1], s * h2 * St.n[3 * i + 2]] : [0, 0, 0]);
  const sgn = isH ? [-1, 1] : [-1];
  const Fo = new Float64Array(6), Tq = new Float64Array(6); let rMin = Infinity;
  const force = () => { Fo.fill(0); Tq.fill(0); let U = 0; rMin = Infinity; const Dx = St.R[3] - St.R[0], Dy = St.R[4] - St.R[1], Dz = St.R[5] - St.R[2];
    for (const sa of sgn) for (const sb of sgn) { const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz, r = Math.sqrt(r2); if (r < rMin) rMin = r; if (!(r < rc) || !(r > 0)) continue;
      let f; const ir = 1 / r;
      if (old) { const rp = E * Math.pow(ir, nu); f = nu * rp * ir - eps * ir * ir; U += rp - E * xr - eps * (ir - irc); }
      else { const i6 = Math.pow(ir, 6), i12 = i6 * i6; f = (12 * E * i12 - 6 * C * i6) * ir; U += E * i12 - C * i6 - uShift; }
      const fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
      Fo[3] += fx; Fo[4] += fy; Fo[5] += fz; Fo[0] -= fx; Fo[1] -= fy; Fo[2] -= fz;
      if (isH) { Tq[3] += rb[1] * fz - rb[2] * fy; Tq[4] += rb[2] * fx - rb[0] * fz; Tq[5] += rb[0] * fy - rb[1] * fx; Tq[0] -= ra[1] * fz - ra[2] * fy; Tq[1] -= ra[2] * fx - ra[0] * fz; Tq[2] -= ra[0] * fy - ra[1] * fx; } }
    return { U }; };
  const kick = (hh) => { for (let j = 0; j < 6; j++) { St.V[j] += hh * Fo[j] / M; if (isH) St.w[j] += hh * Tq[j] / I; } };
  const move = (hh) => { if (isH) Li.freeMove(St, hh); else for (let j = 0; j < 6; j++) St.R[j] += hh * St.V[j]; };
  const drawOrient = () => { if (!isH) return 0; let Er = 0; for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); St.n[3 * i] = a / m; St.n[3 * i + 1] = b / m; St.n[3 * i + 2] = cc / m;
      let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * St.n[3 * i] + by * St.n[3 * i + 1] + bz * St.n[3 * i + 2]; bx -= pr * St.n[3 * i]; by -= pr * St.n[3 * i + 1]; bz -= pr * St.n[3 * i + 2]; const sc = Math.sqrt(T / I); St.w[3 * i] = sc * bx; St.w[3 * i + 1] = sc * by; St.w[3 * i + 2] = sc * bz; }
    for (let j = 0; j < 6; j++) Er += 0.5 * I * St.w[j] * St.w[j]; return Er; };
  let dEmax = 0, dEmaxT = 0, nGuard = 0, nSteps = 0, sSum = 0;
  let v0 = 0; const vcur = () => { let v = Math.hypot(St.V[3] - St.V[0], St.V[4] - St.V[1], St.V[5] - St.V[2]); if (isH) v += h2 * (Math.hypot(St.w[0], St.w[1], St.w[2]) + Math.hypot(St.w[3], St.w[4], St.w[5])); return Math.max(v, v0) + 1e-12; };
  const traj = (bmax) => {
    let fr = force(); const Ek0 = (() => { let k = 0; for (let j = 0; j < 6; j++) k += 0.5 * M * St.V[j] * St.V[j] + (isH ? 0.5 * I * St.w[j] * St.w[j] : 0); return k; })(), E0 = Ek0 + fr.U; let guard = 0; v0 = Math.sqrt(2 * Ek0 / mu);
    for (;;) {
      const hh = Math.min(cF, cN * rMin / (nu + 1)) / vcur();
      kick(0.5 * hh); move(hh); fr = force(); kick(0.5 * hh); nSteps++;
      const Dx2 = St.R[3] - St.R[0], Dy2 = St.R[4] - St.R[1], Dz2 = St.R[5] - St.R[2], vr = (St.V[3] - St.V[0]) * Dx2 + (St.V[4] - St.V[1]) * Dy2 + (St.V[5] - St.V[2]) * Dz2;
      if (Dx2 * Dx2 + Dy2 * Dy2 + Dz2 * Dz2 > bmax * bmax && vr > 0) break;
      if (++guard > (o.maxSteps ?? 2e5)) { nGuard++; break; }
    }
    let Ek = 0; for (let j = 0; j < 6; j++) Ek += 0.5 * M * St.V[j] * St.V[j] + (isH ? 0.5 * I * St.w[j] * St.w[j] : 0); dEmax = Math.max(dEmax, Math.abs(Ek + fr.U - E0) / Ek0); dEmaxT = Math.max(dEmaxT, Math.abs(Ek + fr.U - E0) / T); };
  const blk = Array.from({ length: nBlk }, () => ({ n: 0, Ws: 0, W1: 0 }));
  let sWs = 0, sWs2 = 0, sWe = 0, sWe2 = 0, sW1 = 0, sW12 = 0, sX1 = 0;
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu), Er = drawOrient(), gE = Math.sqrt(g * g + 2 * Er / mu);
    const KEE = 0.5 * mu * gE * gE, sg = o.sgLayer ?? Math.min(rc, Math.max(0.3, F.rTurn(E, nu, KEE))); sSum += sg;
    const bmax = o.bmax ?? (rc + d), KE = 0.5 * mu * g * g, dep = old ? nA * nA * eps * Math.max(0, 1 / sg - irc) : nA * nA * C * Math.pow(sg, -6);
    const bin = Math.min(bmax, 1.1 * (sg + d) * Math.sqrt(1 + dep / KE)), Ain = Math.PI * bin * bin, Aout = Math.PI * (bmax * bmax - bin * bin);
    const uL = rn.rnd(), uB = rn.rnd(), ph = 2 * Math.PI * rn.rnd(); let rr, wt;
    if (Aout <= 0 || uL < pIn) { rr = bin * Math.sqrt(uB); wt = Aout > 0 ? Ain / pIn : Ain; } else { rr = Math.sqrt(bin * bin + uB * (bmax * bmax - bin * bin)); wt = Aout / (1 - pIn); }
    const z0 = Math.sqrt(Math.max(0, bmax * bmax - rr * rr)) + 1e-9;
    St.R.fill(0); St.V.fill(0); St.R[3] = rr * Math.cos(ph); St.R[4] = rr * Math.sin(ph); St.R[5] = z0; St.V[2] = 0.5 * g; St.V[5] = -0.5 * g;
    traj(bmax);
    const gx = St.V[3] - St.V[0], gy = St.V[4] - St.V[1], gz = St.V[5] - St.V[2], gp2 = gx * gx + gy * gy + gz * gz, gdot = -g * gz, g2 = g * g;
    const Wsym = ((g2 * g2 + gp2 * gp2) / 3 - gdot * gdot + g2 * gp2 / 3) / (g2 * g2), Wel = 1 - gdot * gdot / (g2 * gp2);
    const vs = wt * Wsym, ve = wt * Wel; sWs += vs; sWs2 += vs * vs; sWe += ve; sWe2 += ve * ve;
    const v1 = wt * (1 - gdot / g2) * 3 / x; sW1 += v1; sW12 += v1 * v1; sX1 += vs * v1;
    const b = blk[q % nBlk]; b.n++; b.Ws += vs; b.W1 += v1;
  }
  const pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)), mS = sWs / nS, mE = sWe / nS, sdS = Math.sqrt(Math.max(0, sWs2 / nS - mS * mS) / nS), sdE = Math.sqrt(Math.max(0, sWe2 / nS - mE * mE) / nS);
  const eta = 5 * T / (8 * pre * mS), etaEl = 5 * T / (8 * pre * mE);
  const m1 = sW1 / nS, sd1 = Math.sqrt(Math.max(0, sW12 / nS - m1 * m1) / nS), cov = (sX1 / nS - mS * m1) / nS;
  const Om22 = pre * mS, Om11 = (pre / 3) * m1, rDe = 0.6 * Om22 / Om11, rDeErr = rDe * Math.sqrt(Math.max(0, (sdS / mS) ** 2 + (sd1 / m1) ** 2 - 2 * cov / (mS * m1)));
  return { T, kind, M, E, nu, eps, C, rc, eta, err: eta * sdS / mS, etaEl, errEl: etaEl * sdE / mE, rhoDoverEta: rDe, rhoDoverEtaErr: rDeErr, nD: 3 * T / (16 * mu * Om11), Om11, Om22, sgMean: sSum / nS, nS, nSteps, stepsPer: nSteps / nS, nGuard, dEmax, dEmaxT };
}
