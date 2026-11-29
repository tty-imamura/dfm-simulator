// 第359便bh: 力の形 u(r) = E (1/r)^ν + これまでの引き合い に、量子の効きを、物理化学の側の決まった補正として入れる口。診断だけ。
//   当てる数は増やさない(入るのは、プランクの定数と質量だけ)。前の枝の lib(tests/lib-w358bd-refit.mjs・lib-w358ba-force.mjs・lib-w358bb-forcebox.mjs)を
//   import して口を借り、本文は変えない。箱(粒を動かす走行)は数えない。
//
// ■ 式の 1 枚(走行の前に書いた —— 導き直した形)
// (U) 単位: 器の長さ ℓ・温度 τ(k_B = 1)・質量は原子の質量単位 u。q0 = ħ² ÷ (1 u · ℓ² · k_B τ)(CODATA 2018 の ħ・k_B・u から lib の中で計算)。
//     質量(量子の補正に入る —— 物理の質量): ⁴He 4.002602 u・¹H 1.00782503 u(H₂ の分子 2 倍・慣性 I = m_H d²/2)。
//     古典の B は質量に依らない(器の質量 He 4・H 1 は、古典の部分でだけ使われる)。
// (Q1) 展開の 1 次(球の対・換算質量 μ): 相対の運動の跡 Tr e^{−βH} の ħ² の項を、p で積み、全微分を落とす:
//       因子 1 − (β²ħ²/12μ)∇²u + (β³ħ²/24μ)(∇u)²、∫e^{−βu}∇²u = β∫e^{−βu}(∇u)² → 1 − (β³ħ²/24μ)(∇u)²。
//       B = −½∫(W₂ − 1)d³r より B₁ = 2π · ħ²/(24 μ T³) · ∫ e^{−u/T} (u′)² r² dr(同じ種は μ = m/2)。
//       r_c の折れ(u′ の跳び)は、∇²u のデルタを部分積分に含めても、この形のまま(e^{−βu} が続いているので)。
// (Q2) 展開の 2 次(ħ⁴): B₂ = −(π ħ⁴/(60 m² T⁴)) ∫ e^{−u/T} [ (u″)² + 2(u′)²/r² + (10/(9T r))(u′)³ − (5/(36 T²))(u′)⁴ ] r² dr。
//       この形と因子は、零試験 zq(区別できる粒の位相のずれの和を、ħ を小さくして ħ² と ħ⁴ の係数に分け、Q1・Q2 の積分と比べる)で確かめる。
//       r_c の折れのデルタ(u″ の中)は入れない(滑らかな部分だけ)—— 折れの大きさ |u′ の跳び| = |f(r_c)| ≈ ε/16。
// ■ lib-2(零試験の途中で直した): (Q2) の前の因子を π/120 → π/60 へ。lib-1 の因子(はじめに置いた形)は、ħ を小さくした区別できる粒の和の残り
//     (正本 ZQ-20-*: 残りが s² と s⁴ の多項式に乗らない)と、3 次元の調和の振動子の跡(厳密 [(x/2)/sinh(x/2)]³ の x⁴ の係数 0.0088542・
//     lib-1 の被積分の平均 4.25/960 = 0.0044271 —— ちょうど半分)で、2 倍違っていた。器の零試験 zHO に調和の振動子の確かめを置く。
// (P) 位相のずれの和: 相対の運動 A = ħ²/(2μ)・E_k = A k²。ψ″ = [l(l+1)/r² + (u − E_k)/A] ψ を、芯の奥(WKB の減りの積分 ≥ 25)から r_c まで
//       ヌメロフで積み、r_c と r_c − h(u = 0 の所)でリッカチ・ベッセル ĵ_l・ŷ_l に合わせる(ψ ∝ ĵ − tanδ ŷ)。δ の整数の部分は
//       「ψ の節の数 − ĵ_l の零点の数」(ĵ の位相 θ = atan2(ĵ, −ŷ) の整数の部分は、デバイの近似の位相に最も近い枝で決める)。
//       ΔZ_l = Σ_束縛 (e^{−βE_b} − 1) + (2βA/π) ∫ k δ_l(k) e^{−βA k²} dk(δ(0) = n_b π —— レビンソン —— の部分積分)。
//       ボース粒子(⁴He —— スピン 0): B = −2^{−5/2} λ³ − 2^{3/2} λ³ Σ_{偶の l} (2l+1) ΔZ_l。区別できる粒: B = −2^{1/2} λ³ Σ_{全部の l} (2l+1) ΔZ_l。
//       λ = √(2π ħ²/(m T))(1 粒の熱の波長)。導き: Z₂ = Z_重心 Z_相対・Z₁ = V/λ³・B = −V(Z₂ − Z₁²/2)/Z₁²。重心の質量 2m・相対 m/2。
//       u = 0 のボース粒子の入れ替えの項: (1/2)∫⟨r|e^{−βH₀}|−r⟩d³r = 1/16 → −2^{−5/2} λ³。
// (K) 量子の断面積: Q⁽²⁾(k) = (4π/k²) Σ_l [(l+1)(l+2)/(2l+3)] sin²(δ_{l+2} − δ_l)(区別できる粒)・ボース粒子は偶の l だけで係数 8π/k²。
//       Q⁽¹⁾(k) = (4π/k²) Σ_l (l+1) sin²(δ_{l+1} − δ_l)(区別できる粒の読み)。古典の極限 2π∫(1 − cos^n χ) b db(n 2・1)。
//       Ω⁽²²⁾ = 3√(T/2πμ) · ⟨Q⁽²⁾⟩_{x³e^{−x}/6}・Ω⁽¹¹⁾ = √(T/2πμ) · ⟨Q⁽¹⁾/x⟩_{x³e^{−x}/6}·(3/3)(前の lib の etaDiffF と同じ規格 —— x = μg²/2T = A k²/T)。
//       η = 5T/(8Ω⁽²²⁾)・ρD/η = (3/5) Ω⁽²²⁾/Ω⁽¹¹⁾。
// (D) 長さ固定の一対(H₂)と違う種の対の、展開の 1 次(並進 + 回転): 一般の質量の行列の WK の 1 次 −(β³ħ²/24) gⁱʲ ∂ᵢu ∂ⱼu より
//       B₁ = (ħ²/(48 T³)) ∫ d³R ⟨ e^{−u/T} ( |∇_R u|²/μ + Σ_分子 |τ_分子|²/I ) ⟩_向き(τ = 端の原子の腕 × 力 の和 —— 軸に直交)。
//       同じ種(H₂–H₂)は μ = m_H₂/2・2 つの分子のねじれ。違う種(He–H₂)は μ = m_He m_H₂/(m_He + m_H₂)・H₂ の 1 つのねじれ。
//       核のスピンの数え分け(通常の水素とパラ水素)は入れない。
// (S) 水素の粘性の「球に均した読み」: 前の lib の向きの表(種 2・K 8000・nR 960)で u を向きについて算術平均した u₀(R)(線形の補間・
//       重なり〔∞〕の向きが 1 つでも在れば ∞)を、球の対として (P)(K) と古典の χ の積分に入れる。質量は H₂ の分子・区別できる粒の断面積。
export const LIB_VERSION = 'w358bh-quantum-lib-2';
import * as R from './lib-w358bd-refit.mjs';
const F = R.F, G = R.G;
export { R, F, G };

export const CODATA = Object.freeze({ hbar: 1.054571817e-34, kB: 1.380649e-23, u: 1.66053906660e-27, NA: 6.02214076e23 });
export const MASS = Object.freeze({ He: 4.002602, H: 1.00782503 });
/** q0 = ħ²/(u ℓ² k_B τ) */
export function q0calc(ell = F.UNITS.ell, tau = F.UNITS.tau) { const c = CODATA, l = ell * 1e-10; return c.hbar * c.hbar / (c.u * l * l * c.kB * tau); }
export const Q0 = q0calc();
export const RC = F.RC;

/* ───────── 力の形(He —— 球の対)の u・u′・u″ ───────── */
export function potD(r, P) {
  if (P.ufun) return [P.ufun(r), 0, 0]; // 球に均した形(表から —— 位相のずれと古典の χ にだけ使う)
  const { E, nu, eps } = P, rc = P.rc ?? RC; if (!(r < rc)) return [0, 0, 0];
  const ir = 1 / r, rn = E * Math.pow(ir, nu);
  return [rn - E * Math.pow(1 / rc, nu) - eps * (ir - 1 / rc), -nu * rn * ir + eps * ir * ir, nu * (nu + 1) * rn * ir * ir - 2 * eps * ir * ir * ir];
}

/* ───────── (Q1)(Q2) 展開 ───────── */
/** 球の対の展開: 古典・ħ² の項・ħ⁴ の項(器の体積 ℓ³ —— 1 対あたり)。m は 1 粒の質量(u)・s は ħ の倍率 */
export function Bexp(T, P, m, o = {}) {
  const s2 = (o.s ?? 1) ** 2, q = Q0 * s2, mu = m / 2, rc = P.rc ?? RC, nR = o.nR ?? 40000, h = rc / nR;
  let c0 = 0, c1 = 0, c2 = 0;
  for (let i = 1; i <= nR; i++) { const r = i * h, w = i === nR ? 0.5 : 1, [u, u1, u2] = potD(r, P), x = u / T; if (!(x <= 700)) { c0 += w * r * r; continue; } const e = Math.exp(-x), r2 = r * r;
    c0 += w * r2 * (1 - e); c1 += w * r2 * e * u1 * u1; c2 += w * r2 * e * (u2 * u2 + 2 * u1 * u1 / r2 + (10 / (9 * T * r)) * u1 * u1 * u1 - (5 / (36 * T * T)) * u1 * u1 * u1 * u1); }
  const Bc = 2 * Math.PI * c0 * h, B1 = 2 * Math.PI * (q / (24 * mu * T ** 3)) * c1 * h, B2 = -(Math.PI * q * q / (60 * m * m * T ** 4)) * c2 * h;
  return { Bc, B1, B2 };
}

/** 零試験 zHO: (Q1)(Q2) の被積分(跡の補正の密度 c₁・c₂)を 3 次元の調和の振動子 u = ½ μ ω² r² の重みで平均し、厳密な跡の x² と x⁴ の係数と比べる(x = βħω)。
 *  B = −½∫(W − 1)d³r と B₁・B₂ の形から c₁ = −(β³ħ²/24μ)u′²・c₂ = (B₂ の前の因子 ÷ (−2π)) × [ … ](数の積分 —— μ = ω = β = ħ = 1)。 */
export function checkHO(pref2 = Math.PI / 60) {
  const mu = 1, m = 2 * mu, nR = 200000, rmax = 12, h = rmax / nR; let w0 = 0, a1 = 0, a2 = 0;
  for (let i = 1; i <= nR; i++) { const r = i * h, u1 = r, u2 = 1, e = Math.exp(-0.5 * r * r), r2 = r * r; w0 += e * r2; a1 += e * r2 * u1 * u1; a2 += e * r2 * (u2 * u2 + 2 * u1 * u1 / r2 + (10 / (9 * r)) * u1 ** 3 - (5 / 36) * u1 ** 4); }
  const c1 = -(1 / (24 * mu)) * a1 / w0, c2 = (pref2 / (2 * Math.PI)) / (m * m) * a2 / w0;
  return { c1, c1exact: -1 / 8, c2, c2exact: 3 * 7 / 5760 + 3 / 576 };
}

/* ───────── (P) 位相のずれ ───────── */
/** リッカチ・ベッセル ĵ_l(x)・ŷ_l(x)(l = 0..L) */
export function ricBessel(x, L) {
  const J = new Float64Array(L + 1), Y = new Float64Array(L + 1), sx = Math.sin(x), cx = Math.cos(x);
  Y[0] = -cx; if (L >= 1) Y[1] = -cx / x - sx; for (let l = 1; l < L; l++) Y[l + 1] = (2 * l + 1) / x * Y[l] - Y[l - 1];
  if (x > L + 1) { J[0] = sx; if (L >= 1) J[1] = sx / x - cx; for (let l = 1; l < L; l++) J[l + 1] = (2 * l + 1) / x * J[l] - J[l - 1]; }
  else { const Ls = L + 20 + Math.ceil(Math.sqrt(40 * (L + 10))); let a = 0, b = 1e-300; const tmp = new Float64Array(L + 2);
    for (let l = Ls; l >= 1; l--) { const c = (2 * l + 1) / x * b - a; a = b; b = c; if (l - 1 <= L + 1) tmp[l - 1] = b; if (Math.abs(b) > 1e250) { a *= 1e-250; b *= 1e-250; for (let j = l - 1; j <= L + 1; j++) tmp[j] *= 1e-250; } }
    // tmp[l] ∝ ĵ_l(下へ回した —— ĵ_{l−1} = (2l+1)/x ĵ_l − ĵ_{l+1})
    const n0 = Math.abs(sx) > 0.3 ? sx / tmp[0] : (sx / x - cx) / tmp[1]; for (let l = 0; l <= L; l++) J[l] = tmp[l] * n0; }
  return { J, Y };
}
/** ĵ_l の位相 θ = atan2(ĵ, −ŷ)(0 から増える続いた枝 —— デバイの近似に最も近い枝)*/
function thetaJ(Jl, Yl, x, l) {
  const nu = l + 0.5, base = Math.atan2(Jl, -Yl); let est;
  if (x > nu) { const s = Math.sqrt(x * x - nu * nu); est = s - nu * Math.acos(nu / x) + Math.PI / 4; } else est = 0;
  const m = Math.round((est - base) / (2 * Math.PI)); return base + 2 * Math.PI * m;
}
/** 1 つの (l, k) の位相のずれ(ヌメロフ)。U(r) = u(r)/A を返す関数 uOver(r) */
export function phase1(l, k, uOver, rc, o = {}) {
  const k2 = k * k, ll = l * (l + 1), V = (r) => ll / (r * r) + uOver(r) - k2;
  // 回る点(外から内へ)と、芯の奥の始め
  // 芯の回る点: 内へ向かって、芯の押し返しだけで E_k を越える最初の点(r < 2)
  // 内の回る点: 小さい r から外へ、V ≤ 0 に成る最初の点(無ければ r_c)
  let rt = 0.02; { const dr = 0.002; while (rt < rc && V(rt) > 0) rt += dr; rt = Math.min(rt, rc); }
  let r0 = rt, acc = 0;
  if (o.hsR != null) { r0 = o.hsR; acc = 1e9; } // 硬い球(零試験): ψ(σ) = 0
  { const dr = 0.002; const rFloor = l === 0 ? 1e-9 : 0.02; while (o.hsR == null && r0 > rFloor && acc < (o.decay ?? 25)) { const v = V(r0); acc += Math.sqrt(Math.max(0, v)) * dr; r0 -= dr; } if (o.hsR == null) r0 = Math.max(r0, rFloor); }
  const kloc = Math.sqrt(Math.max(k2 + (o.uMinOver ?? 0), 1e-6)), hmax = o.hmax ?? 0.004, h0 = Math.min(hmax, (o.kh ?? 0.08) / kloc);
  if (o.hsR == null) while (h0 * h0 * V(r0) / 12 > 0.3 && r0 < rt) r0 += 0.0005; // ヌメロフの安定(h²V/12 ≤ 0.3)
  const n = Math.max(50, Math.ceil((rc - r0) / h0)), h = (rc - r0) / n, hh = h * h / 12;
  let p0 = 0, p1 = 1e-30, f0 = V(r0), f1 = V(r0 + h), nodes = 0, sc = 0;
  for (let i = 1; i < n; i++) { const r2 = r0 + (i + 1) * h, f2 = V(r2); const p2 = (2 * p1 * (1 + 5 * hh * f1) - p0 * (1 - hh * f0)) / (1 - hh * f2);
    if (p2 * p1 < 0 || (p2 === 0)) nodes++; p0 = p1; p1 = p2; f0 = f1; f1 = f2; if (Math.abs(p1) > 1e200) { p0 *= 1e-200; p1 *= 1e-200; sc++; } }
  // p0 = ψ(r_c − h)・p1 = ψ(r_c)
  const x1 = k * (rc - h), x2 = k * rc, b1 = ricBessel(x1, l), b2 = ricBessel(x2, l);
  const J1 = b1.J[l], Y1 = b1.Y[l], J2 = b2.J[l], Y2 = b2.Y[l], rho = p0 / p1;
  const t = (J1 - rho * J2) / (Y1 - rho * Y2), dmod = Math.atan(t);
  const th = thetaJ(J2, Y2, x2, l), thMod = ((th % Math.PI) + Math.PI) % Math.PI, nJ = Math.floor(th / Math.PI + 1e-12);
  let frac = (thMod + dmod) % Math.PI; if (frac < 0) frac += Math.PI;
  // 節の境のすぐそば(frac が 0 か π の 0.1 の内)は、ψ′(r_c) の向きで枝を決める(ψ ∝ sinΘ・節の後は ψ′(−1)^N > 0)
  if (frac < 0.1 || frac > Math.PI - 0.1) { const sgn = (p1 - p0) * (nodes % 2 ? -1 : 1); if (sgn > 0 && frac > Math.PI - 0.1) frac -= Math.PI; else if (sgn < 0 && frac < 0.1) frac += Math.PI; }
  const delta = nodes * Math.PI + frac - nJ * Math.PI - thMod;
  return { delta, nodes, nJ, dmod, r0, n };
}
/** 束縛の状態(偶・奇の l):節の数で E < 0 の固有値を数え、二分で求める */
export function boundStates(l, uOver, rc, A, o = {}) {
  const Rfar = rc + (o.far ?? 30), h = o.h ?? 0.002, ll = l * (l + 1);
  const countNodes = (eps) => { // eps = E/A(負)
    const V = (r) => ll / (r * r) + uOver(r) - eps; let r0 = 2; while (r0 > 0.05 && !(uOver(r0) > 0)) r0 -= 0.002; { let acc = 0; while (r0 > 0.05 && acc < 25) { acc += Math.sqrt(Math.max(0, V(r0))) * 0.002; r0 -= 0.002; } }
    const n = Math.ceil((Rfar - r0) / h), hh = h * h / 12; let p0 = 0, p1 = 1e-30, f0 = V(r0), f1 = V(r0 + h), nodes = 0;
    for (let i = 1; i < n; i++) { const f2 = V(r0 + (i + 1) * h), p2 = (2 * p1 * (1 + 5 * hh * f1) - p0 * (1 - hh * f0)) / (1 - hh * f2); if (p2 * p1 < 0) nodes++; p0 = p1; p1 = p2; f0 = f1; f1 = f2; if (Math.abs(p1) > 1e200) { p0 *= 1e-200; p1 *= 1e-200; } }
    return nodes; };
  const n0 = countNodes(-1e-9), out = [];
  for (let b = 0; b < n0; b++) { let lo = -(o.EminOver ?? 50), hi = -1e-9;
    for (let it = 0; it < 60; it++) { const m = 0.5 * (lo + hi); if (countNodes(m) > b) hi = m; else lo = m; }
    out.push(0.5 * (lo + hi) * A); }
  return { n: n0, E: out };
}
/** k の格子(細かい所から粗い所へ)*/
export function kGrid(kmax, o = {}) { const ks = []; const seg = o.seg ?? [[0.004, 2, 0.004], [2, 6, 0.01], [6, 20, 0.05], [20, 1e9, 0.2]];
  for (const [a, b, dk] of seg) { for (let k = a; k < Math.min(b, kmax) - 1e-12; k += dk) ks.push(+k.toFixed(6)); } ks.push(kmax); return ks; }
/** 位相の表: ls(k ごとに l = 0..lmax(k))・δ_l(k) */
export function phaseTable(P, m, o = {}) {
  const s2 = (o.s ?? 1) ** 2, A = Q0 * s2 / m, rc = P.rc ?? RC, uOver = (r) => potD(r, P)[0] / A;
  const ks = o.ks ?? kGrid(o.kmax ?? 40), parity = o.parity ?? 'all', rows = [];
  let uMin = 0; for (let r = 0.5; r < rc; r += 0.001) uMin = Math.min(uMin, potD(r, P)[0]);
  for (const k of ks) { const x = k * rc, lmax = Math.floor(x + 3 * Math.cbrt(Math.max(x, 1)) + (o.lpad ?? 12)), d = new Float64Array(lmax + 1);
    for (let l = 0; l <= lmax; l++) { if (parity === 'even' && l % 2) continue; d[l] = phase1(l, k, uOver, rc, Object.assign({ uMinOver: -uMin / A }, o.ph)).delta; }
    rows.push({ k, lmax, d }); }
  return { P, m, s: o.s ?? 1, A, ks, rows, parity };
}
/** 位相の表から B(器の体積 ℓ³ —— 1 対あたり)。stat 'bose' | 'boltz' */
export function Bphase(T, tab, stat, bound = null) {
  const { A, rows, m } = tab, beta = 1 / T, lam3 = Math.pow(2 * Math.PI * Q0 * tab.s ** 2 / (m * T), 1.5);
  const even = stat === 'bose'; let S = 0;
  for (let i = 0; i < rows.length - 1; i++) { const a = rows[i], b = rows[i + 1], dk = b.k - a.k; // 台形(k δ_l の和)
    const fa = sumL(a, even) * a.k * Math.exp(-beta * A * a.k * a.k), fb = sumL(b, even) * b.k * Math.exp(-beta * A * b.k * b.k); S += 0.5 * dk * (fa + fb); }
  // k = 0〜k_0 の分(δ ∝ k の始め —— 台形で 0 から)
  { const a = rows[0]; S += 0.5 * a.k * sumL(a, even) * a.k; }
  let Zs = 2 * beta * A / Math.PI * S, Bb = 0;
  if (bound) for (const bs of bound) { if (even && bs.l % 2) continue; for (const Eb of bs.E) Bb += (2 * bs.l + 1) * (Math.exp(-beta * Eb) - 1); }
  Zs += Bb;
  return even ? -Math.pow(2, -2.5) * lam3 - Math.pow(2, 1.5) * lam3 * Zs : -Math.SQRT2 * lam3 * Zs;
}
function sumL(row, even) { let s = 0; for (let l = 0; l <= row.lmax; l++) { if (even && l % 2) continue; s += (2 * l + 1) * row.d[l]; } return s; }
/** 量子の断面積 Q⁽²⁾・Q⁽¹⁾(k ごと) */
export function crossQ(row, stat) {
  const k = row.k, d = row.d, L = row.lmax; let q2 = 0, q1 = 0;
  if (stat === 'bose') { for (let l = 0; l + 2 <= L; l += 2) q2 += (l + 1) * (l + 2) / (2 * l + 3) * Math.sin(d[l + 2] - d[l]) ** 2; q2 *= 8 * Math.PI / (k * k); }
  else { for (let l = 0; l + 2 <= L; l++) q2 += (l + 1) * (l + 2) / (2 * l + 3) * Math.sin(d[l + 2] - d[l]) ** 2; q2 *= 4 * Math.PI / (k * k); }
  for (let l = 0; l + 1 <= L; l++) q1 += (l + 1) * Math.sin(d[l + 1] - d[l]) ** 2; q1 *= 4 * Math.PI / (k * k);
  return { k, q2, q1 };
}
/** 量子の粘性・ρD/η(位相の表から。器の単位の η —— 前の lib の etaDiffF と同じ規格) */
export function etaQ(T, tab, stat) {
  const mu = tab.m / 2, A = tab.A, pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)); let s2 = 0, s1 = 0;
  const qs = tab.rows.map((r) => crossQ(r, stat));
  for (let i = 0; i < qs.length - 1; i++) { const a = qs[i], b = qs[i + 1], xa = A * a.k ** 2 / T, xb = A * b.k ** 2 / T, dx = xb - xa;
    const wa = xa ** 3 * Math.exp(-xa) / 6, wb = xb ** 3 * Math.exp(-xb) / 6; s2 += 0.5 * dx * (wa * a.q2 + wb * b.q2); s1 += 0.5 * dx * (wa * a.q1 * 3 / xa + wb * b.q1 * 3 / xb); }
  const Om22 = pre * s2, Om11 = (pre / 3) * s1; return { T, eta: 5 * T / (8 * Om22), rDe: 0.6 * Om22 / Om11, Om22, Om11 };
}
/** 古典の断面積(球の対・積分 —— 零試験用): χ(b, E) と Q⁽ⁿ⁾(E) */
export function chiCl(b, Ek, P) {
  const f = (r) => 1 - (b * b) / (r * r) - potD(r, P)[0] / Ek; let lo = 0.2, hi = Math.max(b, 0.5) + 10; // 外の回る点 r0: f(r0) = 0 の最も外
  if (b < 1e-12) { while (f(lo) > 0) lo *= 0.9; } let r = hi; const dr = 0.001; while (r > lo && f(r) > 0) r -= dr; let a = r, c = r + dr; for (let i = 0; i < 80; i++) { const mm = 0.5 * (a + c); if (f(mm) > 0) c = mm; else a = mm; } const r0 = c;
  const N = 4000; let s = 0; for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, y = 1 - t * t, rr = r0 / y, g = 1 - (b * b * y * y) / (r0 * r0) - potD(rr, P)[0] / Ek; s += 2 * t / Math.sqrt(Math.max(g, 1e-300)) / N; }
  return Math.PI - 2 * (b / r0) * s;
}
export function Qcl(Ek, P, o = {}) { const bmax = o.bmax ?? RC, N = o.N ?? 2000; let q2 = 0, q1 = 0; for (let i = 0; i < N; i++) { const b = (i + 0.5) / N * bmax, c = Math.cos(chiCl(b, Ek, P)); q2 += (1 - c * c) * b; q1 += (1 - c) * b; } return { q2: 2 * Math.PI * q2 * bmax / N, q1: 2 * Math.PI * q1 * bmax / N }; }

/* ───────── (D) H₂ と違う種の対の、展開の 1 次 ───────── */
/** H₂–H₂: 前の lib の tableHf と同じ向き・同じ R の格子で、力の 2 乗とねじれの 2 乗(E と ε で分けた 3 つずつ)を持つ表 */
export function gradTableH(nu, o = {}) {
  const d = F.UNITS.d, rc = RC, K = o.K ?? 8000, nR = o.nR ?? 960, Rmax = rc + d, seed = o.seed ?? 2, { gauss } = F.mkRnd(97531 + seed), dirs = [];
  for (let q = 0; q < K; q++) { const u = []; for (let t = 0; t < 2; t++) { let x = gauss(), y = gauss(), z = gauss(); const m = Math.hypot(x, y, z); u.push([x / m, y / m, z / m]); } dirs.push(u); }
  const h = Rmax / nR, h2 = 0.5 * d, N = (nR + 1) * K, FF = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], TT = [new Float32Array(N), new Float32Array(N), new Float32Array(N)];
  for (let i = 0; i <= nR; i++) { const Rz = i * h; for (let q = 0; q < K; q++) { const [n1, n2] = dirs[q]; const fr = [0, 0, 0], fa = [0, 0, 0], t1r = [0, 0, 0], t1a = [0, 0, 0], t2r = [0, 0, 0], t2a = [0, 0, 0];
    for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const a1 = [sa * h2 * n1[0], sa * h2 * n1[1], sa * h2 * n1[2]], a2 = [sb * h2 * n2[0], sb * h2 * n2[1], sb * h2 * n2[2]];
      const dx = a2[0] - a1[0], dy = a2[1] - a1[1], dz = Rz + a2[2] - a1[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz); if (!(r < rc) || !(r > 1e-9)) continue;
      // 原子 2 にかかる力(−∂u/∂r_2)= f(r) r̂ —— 押し f_r = ν r^{−ν−1}(E 1)・引き f_a = −1/r²(ε 1)
      const ir = 1 / r, er = [dx * ir, dy * ir, dz * ir], fR = nu * Math.pow(ir, nu + 1), fA = -ir * ir;
      for (let c = 0; c < 3; c++) { fr[c] += fR * er[c]; fa[c] += fA * er[c]; }
      const tor = (arm, f, sg, acc) => { acc[0] += sg * (arm[1] * f[2] - arm[2] * f[1]); acc[1] += sg * (arm[2] * f[0] - arm[0] * f[2]); acc[2] += sg * (arm[0] * f[1] - arm[1] * f[0]); };
      const vR = er.map((v) => fR * v), vA = er.map((v) => fA * v); tor(a2, vR, 1, t2r); tor(a2, vA, 1, t2a); tor(a1, vR, -1, t1r); tor(a1, vA, -1, t1a); }
    const j = i * K + q, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    FF[0][j] = dot(fr, fr); FF[1][j] = 2 * dot(fr, fa); FF[2][j] = dot(fa, fa);
    TT[0][j] = dot(t1r, t1r) + dot(t2r, t2r); TT[1][j] = 2 * (dot(t1r, t1a) + dot(t2r, t2a)); TT[2][j] = dot(t1a, t1a) + dot(t2a, t2a); } }
  return { nu, K, nR, FF, TT, seed };
}
/** H₂–H₂ の展開の 1 次(並進・回転を分けて)—— 前の lib の表 tab(Ur・Ua)と、上の gradTableH の表 gt */
export function B1H(T, tab, gt, E, eps, half = 0, s = 1) {
  const { Rs, wR, Ur, Ua, K } = tab, q0 = half === 2 ? K / 2 : 0, q1 = half === 1 ? K / 2 : K, q = Q0 * s * s, mH2 = 2 * MASS.H, mu = mH2 / 2, I = 0.5 * MASS.H * F.UNITS.d ** 2;
  let st = 0, sr = 0;
  for (let i = 0; i < Rs.length; i++) { let at = 0, ar = 0; for (let jq = q0; jq < q1; jq++) { const j = i * K + jq, u = E * Ur[j] + eps * Ua[j]; if (!(u / T < 700)) continue; const e = Math.exp(-u / T);
      at += e * (E * E * gt.FF[0][j] + E * eps * gt.FF[1][j] + eps * eps * gt.FF[2][j]); ar += e * (E * E * gt.TT[0][j] + E * eps * gt.TT[1][j] + eps * eps * gt.TT[2][j]); }
    const w = 4 * Math.PI * wR[i] * Rs[i] * Rs[i] / (q1 - q0); st += w * at; sr += w * ar; }
  const pre = q / (48 * T ** 3); return { tr: pre * st / mu, rot: pre * sr / I };
}
/** 違う種の対(He–H₂)の古典と展開の 1 次(向きはガウス–ルジャンドル)*/
export function BHMq(T, cr, o = {}) {
  const E = cr.E, nu = cr.nu, eps = cr.eps, hArm = 0.5 * F.UNITS.d, rc = RC, nR = o.nR ?? 8000, Rmax = rc + hArm, dR = Rmax / nR, gl = gaussLegendre(o.nG ?? 48), xr = E * Math.pow(1 / rc, nu), s2 = (o.s ?? 1) ** 2;
  const mHe = MASS.He, mH2 = 2 * MASS.H, mu = mHe * mH2 / (mHe + mH2), I = 0.5 * MASS.H * F.UNITS.d ** 2;
  const uf = (r) => (r < rc ? [E * Math.pow(r, -nu) - xr - eps * (1 / r - 1 / rc), nu * E * Math.pow(r, -nu - 1) - eps / (r * r)] : [0, 0]); // [u, f = −du/dr]
  let sc = 0, st = 0, sr = 0;
  for (let i = 1; i <= nR; i++) { const Rr = i * dR, wR = i === nR ? 0.5 : 1; let ac = 0, at = 0, ar = 0;
    for (let g = 0; g < gl.x.length; g++) { const ct = gl.x[g], st_ = Math.sqrt(Math.max(0, 1 - ct * ct)); // H₂ の軸 n = (sinθ, 0, cosθ)・He は原点から R ẑ
      let fx = 0, fz = 0, tq = 0, u = 0;
      for (const sg of [-1, 1]) { const ax = sg * hArm * st_, az = sg * hArm * ct, dx = ax, dz = az - Rr, r = Math.hypot(dx, dz); if (!(r > 1e-9)) { u = Infinity; continue; } const [uu, f] = uf(r); u += uu; const fxx = f * dx / r, fzz = f * dz / r; fx += fxx; fz += fzz; tq += az * fxx - ax * fzz; }
      // 力は H₂ の端にかかる力の和(He にかかる力はその逆 —— 2 乗は同じ)。ねじれは y の向きだけ
      const x = u / T; if (!(x < 700)) { ac += 0.5 * gl.w[g]; continue; } const e = Math.exp(-x); ac += 0.5 * gl.w[g] * (1 - e); at += 0.5 * gl.w[g] * e * (fx * fx + fz * fz); ar += 0.5 * gl.w[g] * e * tq * tq; }
    const w = wR * Rr * Rr; sc += w * ac; st += w * at; sr += w * ar; }
  const q = Q0 * s2, pre = 4 * Math.PI * dR * q / (48 * T ** 3);
  return { Bc: 2 * Math.PI * sc * dR, tr: pre * st / mu, rot: pre * sr / I };
}
function gaussLegendre(n) { const x = [], w = []; for (let i = 1; i <= n; i++) { let z = Math.cos(Math.PI * (i - 0.25) / (n + 0.5)), pp = 0;
  for (let it = 0; it < 100; it++) { let p1 = 1, p2 = 0; for (let j = 1; j <= n; j++) { const p3 = p2; p2 = p1; p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j; } pp = n * (z * p1 - p2) / (z * z - 1); const z1 = z; z = z1 - p1 / pp; if (Math.abs(z - z1) < 1e-15) break; }
  x.push(z); w.push(2 / ((1 - z * z) * pp * pp)); } return { x, w }; }
