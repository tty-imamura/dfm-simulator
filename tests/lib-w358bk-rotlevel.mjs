// 第359便bk: 通常の水素の押しの外れ(第 2 ビリアル係数)を、回転の準位を持つ道(道 D)で数える口。診断だけ。箱は数えない。
//   前の枝の lib(tests/lib-w358bj-hroute.mjs ほか)を import して口を借り、本文は変えない。
//
// ■ 式の 1 枚(走行の前に書いた —— 導き直した形)
// (R) 回転の定数: 長さを固定した一対の慣性 I = 2 m_H (d/2)² = m_H d²/2(器の単位 u·ℓ²)。準位 E_j = B_r j(j+1)・B_r = ħ²/(2I) = q0/(2I)(τ —— q0 = ħ²/(u ℓ² k_B τ))。
//     同じ核の分子: 核のスピンの和が 0(パラ)は j 偶・1(オルト)は j 奇で、混ざらない。通常の水素 = オルト 3:パラ 1。
//     種の中の準位の重み: パラ p_j ∝ (2j+1)e^{−E_j/T}(j 偶)・オルト ∝ (2j+1)e^{−E_j/T}(j 奇)。
// (M) 重なった状態の組み直し: 対(j₁, j₂)の状態 |j₁m₁ j₂m₂⟩ を、中心を結ぶ線 R̂ = ẑ を軸にして取る。u は ẑ のまわりの回しで変わらない
//     → M = m₁ + m₂ が保たれ、u は φ = φ₂ − φ₁ だけに依る。Y_jm = Θ_jm(cosθ) e^{imφ}(Θ_jm = √((2j+1)/(4π)·(j−m)!/(j+m)!) P_j^m・
//     Θ_{j,−m} = (−1)^m Θ_jm)と置き、φ₁ で積むと
//       V_{ab}(R) = 2π ∫dc₁ ∫dc₂ ∫₀^{2π}dφ Θ_{j₁m₁}Θ_{j₁′m₁′}(c₁) Θ_{j₂m₂}Θ_{j₂′m₂′}(c₂) cos((m₂′ − m₂)φ) u(R; c₁, c₂, φ)(m₁+m₂ = m₁′+m₂′)。
//     (u は y → −y の映しで φ について偶 —— e^{ikφ} は cos(kφ) に成る。行列は実の対称。)
//     c は [−1, 1] のガウス–ルジャンドル・φ は [0, π] の端を含む台形(偶の関数の全周の台形と同じ —— 周期の関数で速く収まる)。
//     n₁ = (sinθ₁, 0, cosθ₁)・n₂ = (sinθ₂cosφ, sinθ₂sinφ, cosθ₂)・端の原子は ±(d/2)n(前の lib の orientEval と同じ置き方)。
//     u は E と c(ε または C)に線形 → 基の行列 V = E·V_rep + c·V_att を R の表に持ち、当ての内側では足して対角にするだけ。
//     R ごとに M の塊ごとに対角にし(ヤコビ)、塊の中で小さい順に並べた固有値を「曲線」とする。M と −M は映しで同じ(M ≥ 0 だけを数え、M > 0 は 2 倍)。
//     パラ–パラ(0,0): 1 本 = 向きで均した ū(R)。パラ–オルト(0,1): m = 0 と ±1 の 2 本(重なり 1・2)。オルト–オルト(1,1): M 0 の 3 本・±1 の 2 本(×2)・±2 の 1 本(×2)= 9。
//     手で解ける形(z3): u = u₀ + u₂ P₂(c₂) → (0,1) の曲線 u₀ + (2/5)u₂(m 0)・u₀ − (1/5)u₂(m ±1)(⟨1m|P₂|1m⟩ = 2/5・−1/5。P₄ より上は j = 1 の中で 0)。
//     u = u₂[P₂(c₁) + P₂(c₂)] → (1,1) の曲線 u₂(a_{m₁} + a_{m₂})(a₀ = 2/5・a_{±1} = −1/5)。
// (B) 曲線ごとの B: 区別できる粒の位相のずれの和 B_i = −2^{1/2}λ³ Σ_l (2l+1)ΔZ_l(前の lib の Q.Bphase 'boltz'・質量は H₂ の分子)+ 束縛の項
//     (boundMatch2 —— 前の lib-4 の boundAll)+ R_m の外の古典の尾(切らない形 —— 4E R^{−ν} − 4C R^{−6}・前の枝の道 B と同じ)。
//     対の B = (1/N) Σ_曲線 重なり × B_i(N = (2j₁+1)(2j₂+1))。混ざらない 2 種の B = x_p² B_pp + 2 x_p x_o B_po + x_o² B_oo(x_p 1/4・x_o 3/4 → 1/16・6/16・9/16)。
//     違う種の対(p–o)の B も、同じ種と同じ式 −(1/2)∫(W₂ − 1)(区別できる粒・同じ質量)。
//     古典の極限(並進だけ ħ → 0)では (1/N)Tr e^{−V/T} —— 向きの古典の平均 ⟨e^{−u/T}⟩ とは違う(回転が低い準位に居る極限)。
// ■ 落としているもの(数えない —— 目安だけ)
//   (a) R̂ が回ることで、曲線どうしが混ざる効き(線を軸にした状態の間の回転の結び)。目安: 曲線の間の開き ΔV と、線の回る速さ ħω = ħ v/R(v = √(2T/μ))の比。
//   (b) 離れた準位(j 0 → 2・1 → 3)を経る 2 次の効き: ΔV_i(R) = −Σ_k |⟨i|u|k⟩|²/ΔE_k(k は (j₁±2, j₂)・(j₁, j₂±2)・(j₁+2, j₂+2) の状態・
//       ΔE_k = 回転の準位の差 —— u の差は入れない)。曲線を V_i + ΔV_i にした B との差を数える(目安)。
//   (c) 同じ粒の入れ替えの効き(核のスピンの数え分け)。目安: パラ–パラ(核のスピン 0・j 0 —— ボース粒子の偶の l だけ)の、ボースと区別できる粒の差 × 1/16。
//   (d) j 2・3 の準位に居る分子: B ≈ B₀ + 2 x_p a₂ [x_p (B₀₂ − B₀₀) + x_o (B₂₁ − B₀₁)](a₂ = パラの中の j 2 の重み・1 次 —— オルトの j 3 は桁を書く)。
export const LIB_VERSION = 'w358bk-rotlevel-lib-1';
import * as J from './lib-w358bj-hroute.mjs';
const { L, Q, F, V, toT } = J;
export { J, L, Q, F, V, toT };
export const BROT = Q.Q0 / (2 * J.IH2); // τ
export const XP = 0.25, XO = 0.75;

/* ───────── (R) 準位の重み ───────── */
export function levelWeights(K, jmax = 9) { const T = toT(K), pw = [], ow = []; let zp = 0, zo = 0;
  for (let j = 0; j <= jmax; j++) { const w = (2 * j + 1) * Math.exp(-BROT * j * (j + 1) / T); if (j % 2) { ow.push([j, w]); zo += w; } else { pw.push([j, w]); zp += w; } }
  return { K, para: pw.map(([j, w]) => ({ j, w: w / zp })), ortho: ow.map(([j, w]) => ({ j, w: w / zo })) }; }

/* ───────── 角の関数 ───────── */
function fact(n) { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }
/** P_j^m(x)(m ≥ 0・コンドン–ショートリーの符号)*/
export function assocP(j, m, x) { let pmm = 1; if (m > 0) { const s = Math.sqrt(Math.max(0, 1 - x * x)); let f = 1; for (let i = 1; i <= m; i++) { pmm *= -f * s; f += 2; } }
  if (j === m) return pmm; let pm1 = x * (2 * m + 1) * pmm; if (j === m + 1) return pm1; let pl = 0; for (let l = m + 2; l <= j; l++) { pl = (x * (2 * l - 1) * pm1 - (l + m - 1) * pmm) / (l - m); pmm = pm1; pm1 = pl; } return pl; }
export function Theta(j, m, x) { const am = Math.abs(m); if (am > j) return 0; const v = Math.sqrt((2 * j + 1) / (4 * Math.PI) * fact(j - am) / fact(j + am)) * assocP(j, am, x); return m < 0 && am % 2 ? -v : v; }
export function gl(n) { const x = [], w = []; for (let i = 1; i <= n; i++) { let z = Math.cos(Math.PI * (i - 0.25) / (n + 0.5)), pp = 0;
  for (let it = 0; it < 100; it++) { let p1 = 1, p2 = 0; for (let k = 1; k <= n; k++) { const p3 = p2; p2 = p1; p1 = ((2 * k - 1) * z * p2 - (k - 1) * p3) / k; } pp = n * (z * p1 - p2) / (z * z - 1); const z1 = z; z = z1 - p1 / pp; if (Math.abs(z - z1) < 1e-15) break; }
  x.push(z); w.push(2 / ((1 - z * z) * pp * pp)); } return { x, w }; }
/** 向きの格子: c₁・c₂ は [−1,1] の GL(nc 点)・φ は [0,π] の端を含む台形(nh 区間 —— 全周の 2nh 点の台形と同じ重み)*/
export function angGrid(nc, nh) { const g = gl(nc), out = [];
  for (let i = 0; i < nc; i++) for (let j = 0; j < nc; j++) for (let k = 0; k <= nh; k++) { const wphi = (Math.PI / nh) * (k === 0 || k === nh ? 1 : 2);
    out.push({ c1: g.x[i], c2: g.x[j], phi: Math.PI * k / nh, w: g.w[i] * g.w[j] * wphi }); }
  return { nc, nh, pts: out }; }
/** 対(j₁, j₂)の状態(M ≥ 0 の塊ごと)*/
export function manifold(j1, j2) { const blocks = []; for (let M = 0; M <= j1 + j2; M++) { const st = []; for (let m1 = -j1; m1 <= j1; m1++) { const m2 = M - m1; if (Math.abs(m2) <= j2) st.push({ j1, m1, j2, m2 }); } if (st.length) blocks.push({ M, mult: M === 0 ? 1 : 2, st }); }
  return { j1, j2, N: (2 * j1 + 1) * (2 * j2 + 1), blocks }; }
/** 行列の要素 ⟨a|·|b⟩ の、向きの格子の重み */
export function elemW(a, b, grid) { const k = b.m2 - a.m2, w = new Float64Array(grid.pts.length);
  grid.pts.forEach((p, q) => { w[q] = 2 * Math.PI * p.w * Theta(a.j1, a.m1, p.c1) * Theta(b.j1, b.m1, p.c1) * Theta(a.j2, a.m2, p.c2) * Theta(b.j2, b.m2, p.c2) * Math.cos(k * p.phi); }); return w; }
/** 向き 1 つの u の基(押し返しの基・引き合いの基)—— 端の原子どうし 4 対の和(形の b)*/
function ubasis(fm0, c1, c2, phi, Rz) { const s1 = Math.sqrt(Math.max(0, 1 - c1 * c1)), s2 = Math.sqrt(Math.max(0, 1 - c2 * c2)), h = J.HALF, n1 = [s1, 0, c1], n2 = [s2 * Math.cos(phi), s2 * Math.sin(phi), c2]; let b1 = 0, b2 = 0;
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const dx = h * (sb * n2[0] - sa * n1[0]), dy = h * (sb * n2[1] - sa * n1[1]), dz = Rz + h * (sb * n2[2] - sa * n1[2]), r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (!(r > 1e-12)) return [Infinity, 0]; const bb = fm0.b(r); b1 += bb[0]; b2 += bb[1]; } return [b1, b2]; }
/** 基の行列の R の表。elems = [{a, b}]・R は i·h(i = 0..n)。uFn を与えると(零試験)その u(R, c₁, c₂, φ)を基 1 として使う */
export function basisTables(fm0, grid, elems, o = {}) { const Rm = o.Rm ?? 5, h = o.h ?? 0.0005, n = Math.round(Rm / h), Rmin = o.Rmin ?? 0.4, W = elems.map((e) => elemW(e.a, e.b, grid)), nq = grid.pts.length;
  const Mr = elems.map(() => new Float64Array(n + 1)), Ma = elems.map(() => new Float64Array(n + 1)), ub1 = new Float64Array(nq), ub2 = new Float64Array(nq), bad = new Uint8Array(n + 1);
  for (let i = 0; i <= n; i++) { const R_ = i * h; if (R_ < Rmin) { bad[i] = 1; continue; }
    for (let q = 0; q < nq; q++) { const p = grid.pts[q]; if (o.uFn) { ub1[q] = o.uFn(R_, p.c1, p.c2, p.phi); ub2[q] = 0; } else { const b = ubasis(fm0, p.c1, p.c2, p.phi, R_); ub1[q] = b[0]; ub2[q] = b[1]; } if (!Number.isFinite(ub1[q])) bad[i] = 1; }
    if (bad[i]) continue; for (let e = 0; e < elems.length; e++) { const w = W[e]; let s1 = 0, s2 = 0; for (let q = 0; q < nq; q++) { s1 += w[q] * ub1[q]; s2 += w[q] * ub2[q]; } Mr[e][i] = s1; Ma[e][i] = s2; } }
  return { Rm, h, n, Mr, Ma, bad, elems }; }
/** 向きで均した ū(R)(同じ格子 —— 比べ用)*/
export function uAvg(fm, grid, R_) { let s = 0, sw = 0; for (const p of grid.pts) { const b = ubasis(J.mkForm(fm.kind, 1, 1, fm.nu ?? 12), p.c1, p.c2, p.phi, R_); s += p.w * (fm.E * b[0] + fm.c * b[1]); sw += p.w; } return s / sw; }

/* ───────── 対角にする(ヤコビ)───────── */
export function jacobi(A0) { const n = A0.length, A = A0.map((r) => r.slice()), Vv = A0.map((_, i) => A0.map((__, j) => (i === j ? 1 : 0)));
  for (let sw = 0; sw < 60; sw++) { let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j]; if (off < 1e-30 * (1 + A.reduce((s, r, i) => s + r[i] * r[i], 0))) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (A[p][q] === 0) continue; const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = Vv[k][p], vkq = Vv[k][q]; Vv[k][p] = c * vkp - s * vkq; Vv[k][q] = s * vkp + c * vkq; } } }
  const idx = A.map((_, i) => i).sort((a, b) => A[a][a] - A[b][b]); return { val: idx.map((i) => A[i][i]), vec: idx.map((i) => Vv.map((r) => r[i])) }; }

/* ───────── 対(j₁, j₂)の曲線 ───────── */
/** 対の器: 状態・要素・基の表 */
export function pairSetup(j1, j2, fm0, grid, o = {}) { const mf = manifold(j1, j2), elems = [], idx = [];
  mf.blocks.forEach((bl, ib) => { const nb = bl.st.length, ix = []; for (let a = 0; a < nb; a++) { ix.push([]); for (let b = 0; b < nb; b++) { if (b < a) { ix[a].push(ix[b][a]); continue; } ix[a].push(elems.length); elems.push({ a: bl.st[a], b: bl.st[b] }); } } idx.push(ix); });
  return { mf, elems, idx, tabs: basisTables(fm0, grid, elems, o) }; }
/** いくつもの対を、1 枚の基の表で(u を数えるのは 1 回)。pairs = [[j1, j2], …] → pairSetup と同じ形の列 */
export function pairSetups(pairs, fm0, grid, o = {}) { const all = [], per = pairs.map(([j1, j2]) => { const mf = manifold(j1, j2), idx = [];
    mf.blocks.forEach((bl) => { const nb = bl.st.length, ix = []; for (let a = 0; a < nb; a++) { ix.push([]); for (let b = 0; b < nb; b++) { if (b < a) { ix[a].push(ix[b][a]); continue; } ix[a].push(all.length); all.push({ a: bl.st[a], b: bl.st[b] }); } } idx.push(ix); }); return { mf, idx }; });
  const tabs = basisTables(fm0, grid, all, o); return per.map((p) => ({ mf: p.mf, idx: p.idx, elems: all, tabs })); }
/** 曲線(E・c を与えて)。返す: [{M, k, mult, V: Float64Array}]・固有ベクトルは withVec のとき */
export function curves(PS, E, c, o = {}) { const { mf, idx, tabs } = PS, n = tabs.n, out = [];
  mf.blocks.forEach((bl, ib) => { const nb = bl.st.length; for (let k = 0; k < nb; k++) out.push({ M: bl.M, k, mult: bl.mult, V: new Float64Array(n + 1), vec: o.withVec ? new Array(n + 1) : null });
    const base = out.length - nb;
    for (let i = 0; i <= n; i++) { if (tabs.bad[i]) { for (let k = 0; k < nb; k++) out[base + k].V[i] = Infinity; continue; }
      const A = []; for (let a = 0; a < nb; a++) { A.push([]); for (let b = 0; b < nb; b++) { const e = idx[ib][a][b]; A[a].push(E * tabs.Mr[e][i] + c * tabs.Ma[e][i]); } }
      if (nb === 1) { out[base].V[i] = A[0][0]; if (o.withVec) out[base].vec[i] = [1]; continue; }
      const r = jacobi(A); for (let k = 0; k < nb; k++) { out[base + k].V[i] = r.val[k]; if (o.withVec) out[base + k].vec[i] = r.vec[k]; } } });
  return { N: mf.N, h: tabs.h, Rm: tabs.Rm, n, list: out }; }
export function curveUfun(Vt, h, Rm) { return (r) => { if (!(r < Rm)) return 0; const x = r / h, i = Math.floor(x), f = x - i, a = Vt[i], b = Vt[i + 1]; return !Number.isFinite(a) || !Number.isFinite(b) ? Infinity : a * (1 - f) + b * f; }; }
/** 曲線の古典の B(R_m で切った —— 台形・器の体積 ℓ³)*/
export function curveCl(T, Vt, h, n) { let c0 = 0; for (let i = 1; i <= n; i++) { const R_ = i * h, w = (i === n ? 0.5 : 1) * R_ * R_, x = Vt[i] / T; if (!(x <= 700)) { c0 += w; continue; } c0 += w * (1 - Math.exp(-x)); } return 2 * Math.PI * c0 * h; }
/** 曲線の位相の表と束縛の状態(区別できる粒)*/
export function curvePhase(Vt, h, Rm, kmax, o = {}) { const ufun = curveUfun(Vt, h, Rm), PP = { ufun, rc: Rm }, tab = Q.phaseTable(PP, J.mH2, { kmax, parity: 'all', ks: o.ks }), uO = (r) => ufun(r) / tab.A, bound = J.boundAll(uO, Rm, tab.A); return { tab, bound, nb: bound.map((b) => b.n), Emin: Math.min(0, ...bound.flatMap((b) => b.E)) }; }
/** 対の B の部分(器の体積 —— 尾を除く): 曲線ごとの位相のずれの和と古典(切った)。CP は curvePhase の列 */
export function pairQ(T, C, CP, stat = 'boltz') { let bp = 0, bc = 0; const per = C.list.map((cv, i) => { const b = Q.Bphase(T, CP[i].tab, stat, CP[i].bound), cl = curveCl(T, cv.V, C.h, C.n); bp += cv.mult * b; bc += cv.mult * cl; return { M: cv.M, k: cv.k, mult: cv.mult, Bphase: b, Bcl: cl }; });
  return { Bphase: bp / C.N, Bcl: bc / C.N, dQ: (bp - bc) / C.N, per }; }
export function pairCl(T, C) { let bc = 0; for (const cv of C.list) bc += cv.mult * curveCl(T, cv.V, C.h, C.n); return bc / C.N; }
export const nuOf = (fm) => (fm.kind === 'old' ? fm.nu : (fm.nu ?? 12));
export function tailD(T, fm) { return fm.kind === 'r6' ? L.tailB(T, 4 * fm.E, 4 * fm.c, 5, 4, nuOf(fm)) : 0; }
/** 曲線の姿: 底の深さ(τ)・底の R */
export function curveMin(Vt, h, n) { let m = Infinity, im = 0; for (let i = 1; i <= n; i++) if (Vt[i] < m) { m = Vt[i]; im = i; } return { umin: m, rmin: im * h }; }
