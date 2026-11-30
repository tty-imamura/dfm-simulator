// 第359便bj: 引き合いの形を比べる材料を揃える口。診断だけ。箱は数えない。
//   ① 通常の水素の量子の効きを、展開(1 次)でない道で数える —— 道 A・道 B・道 C を、引き合いの形 2 つ(これまで: 距離に反比例して r_c で切る/
//      距離の 6 乗に反比例・切らない)で並べる。② ヘリウムの「押し返しの冪 × 引き合いの形」の格子。
//   前の枝の lib(tests/lib-w358bi-r6.mjs・lib-w358bh-quantum.mjs ほか)を import して口を借り、本文は変えない。
//
// ■ 式の 1 枚(走行の前に書いた —— 導き直した形)
// (F) 形の口: mkForm('old', E, ε, ν) = これまでの形 u = E r^{−ν} − E r_c^{−ν} − ε(1/r − 1/r_c)(r < r_c 4)/mkForm('r6', E, C, ν) = E r^{−ν} − C r^{−6}(切らない)。
//     前の lib の formOld・formRN そのもの。
// (C) 道 C(これまで): 古典の、向きを持つ B + 展開の 1 次(並進 + 回転)。前の lib の tableG・gtG(向きの乱数の表 K 8000)と F.B2Hf・Q.B1H。
//     切らない形の尾は 4E R^{−ν} − 4C R^{−6} の解析の足し —— ν ≠ 12 でも尾の冪を ν にする(前の lib の BH は尾の冪が 12 に固定 —— ν 12 では同じ数)。
// (B) 道 B(回転が低い準位に居る極限・向きの分布が丸い): 向きで u を算術平均した球の形 ū(R) = ⟨u(R, ω)⟩_ω(前の lib の表 —— lib w358bi の「球に均した読み」と同じ作り:
//     表の R の刻みで線形の補間・重なりの向きが 1 つでも在れば ∞)。B_B = −2^{1/2} λ³ Σ_全部の l (2l+1) ΔZ_l(区別できる粒・質量は H₂ の分子)+ R_m の外の古典の尾。
//     向きの相関(古典の「向きを持つ B − 球に均した B」)は入らない。回転の項も入らない(向きの分布が丸く、回転の準位は動かない極限)。
// (A) 道 A(並進を全次で・向きは古典): 2 つの分子の向きを、中心を結ぶ線(ẑ)に対して止めた形 u(R; ω)(ω = θ₁・θ₂・φ:
//     n₁ = (sinθ₁, 0, cosθ₁)・n₂ = (sinθ₂ cosφ, sinθ₂ sinφ, cosθ₂)・端の原子は ±(d/2)n)は、R だけの中心の力。向きごとに、区別できる粒の位相のずれの和で
//     B(ω) を数え、向きで均す: B_A = ⟨B_phase(ω)⟩_ω + B₁_rot。
//     向きの平均: ⟨f⟩ = ∫₀^{π/2} sinθ₁ dθ₁ ∫₀^{π/2} sinθ₂ dθ₂ (1/π)∫₀^π dφ f(同じ核の分子の n → −n と、y → −y の映しで、全球の平均に同じ)。
//       θ はガウス–ルジャンドル(sinθ の重み)・φ は端を含む台形(φ について偶で周期 —— 台形は速く収まる)。θ₁ ↔ θ₂ の入れ替えで同じ u(重みを足して 1 つに)。
//     数え方: B_A = ⟨B_cl(ω)⟩_細 + ⟨ΔQ(ω)⟩_粗 + ⟨B₁_rot(ω)⟩_細。ΔQ(ω) = B_phase(ω) − B_cl,cut(ω)(同じ R_m で切った u の古典 —— 尾は打ち消し合う)。
//       古典と回転の項は細かい格子で、量子の差は粗い格子で(格子の 2 段の差を零試験で見る)。
//     回転の 1 次: B₁_rot = (ħ²/48T³)∫d³R ⟨e^{−u/T} Σ_分子 |τ|²/I⟩(τ = Σ 腕 × 力)—— 前の lib の (D) と同じ式を、向きの格子で。
//     **この道は近似**: 向きを線に対して止めると、R を回すと分子も回る。展開の 1 次で見ると、並進の項 |∇_R u|²/μ のうち、線に直交する成分
//       |∇_⊥ u|² の効きを落とす(残るのは (∂u/∂R)² だけ)。落とした分を、⟨B₁_tr,⊥⟩ ÷ ⟨B₁_tr⟩ として数える(零試験 z3 —— 見る所)。
//     同じ数え方で ⟨B₁_tr⟩・⟨B₁_tr,∥⟩ も返す(道 C の格子の版 —— 向きの乱数の表との比べ)。
// (Bd) 束縛の状態: 前の lib-3 の boundMatch(合わせの道)を l 0 から、状態が無くなる l まで。
// (He) He の格子: 前の lib の FIT・BT・ETA の段と同じ作り(293.153 K は展開 1 次 + 2 次・23.2 K は位相のずれの和で束縛の項を足す・ボース粒子)。
//     粘性は量子の断面積(ボースの Ω⁽²²⁾・区別できる粒の Ω⁽¹¹⁾ —— 500 K の kmax の表 1 枚で温度の列)。
export const LIB_VERSION = 'w358bj-hroute-lib-5'; // lib-5: 違う種の対の道 A・B を足した
// lib-4: // lib-4: 束縛の状態の κ の上の端を井戸の深さから(ZCL の後)
// // lib-3: 向きを止めた u を表に(ZQ の 1 回目が遅すぎた後) // lib-2: 束縛の状態の数え方を boundMatch2 へ(Z4 の後)
import * as L from './lib-w358bi-r6.mjs';
const Q = L.Q, R = L.R, F = L.F, V = L.V, toT = L.toT;
export { L, Q, R, F, V, toT };
export const mH2 = 2 * Q.MASS.H, IH2 = 0.5 * Q.MASS.H * F.UNITS.d ** 2, HALF = 0.5 * F.UNITS.d;

export function mkForm(kind, E, c, nu = 12) { return kind === 'old' ? L.formOld(E, nu, c) : L.formRN(E, c, nu); }
const nuOf = (fm) => (fm.kind === 'old' ? fm.nu : (fm.nu ?? 12));

/* ───────── (C) 道 C —— 前の lib の表で ───────── */
/** 水素の B(古典・並進・回転・合計 —— cm³/mol)。尾の冪は形の ν */
export function BHn(K, tab, gt, E, c, fm) {
  const T = toT(K), b = F.B2Hf(T, tab, E, c, 0), qq = gt ? Q.B1H(T, tab, gt, E, c, 0) : { tr: 0, rot: 0 }, tail = fm.kind === 'r6' ? L.tailB(T, 4 * E, 4 * c, tab.Rmax ?? tab.Rs[tab.Rs.length - 1], 4, nuOf(fm)) : 0;
  return { cl: (b + tail) * V, tr: qq.tr * V, rot: qq.rot * V, tot: (b + tail + qq.tr + qq.rot) * V, tail: tail * V };
}
/** 表は形の kind と ν だけに依る(E・c に線形)*/
export function tablesC(kind, nu, o = {}) { const fm0 = mkForm(kind, 1, 1, nu), Rmax = kind === 'r6' ? (o.Rm ?? 6) : undefined; return { fm0, tab: L.tableG(fm0, { K: o.K ?? 8000, Rmax }), gt: o.noGt ? null : L.gtG(fm0, { K: o.K ?? 8000, Rmax }) }; }

/* ───────── (B) 道 B —— 球に均した ū(lib w358bi の HS と同じ作り)───────── */
export function sphereU(fm, P, o = {}) {
  const Rm = o.Rm ?? 5, tab = o.tab ?? L.tableG(mkForm(fm.kind, 1, 1, nuOf(fm)), { K: o.K ?? 8000, Rmax: Rm }), { Rs, Ur, Ua, K } = tab, u0 = new Float64Array(Rs.length);
  for (let i = 0; i < Rs.length; i++) { let a = 0; for (let q = 0; q < K; q++) a += P.E * Ur[i * K + q] + P.c * Ua[i * K + q]; u0[i] = a / K; }
  const hR = Rs[1] - Rs[0], ufun = (r) => { if (!(r < Rs[Rs.length - 1])) return 0; const x = r / hR, i = Math.floor(x), f = x - i; const a = u0[i], b = u0[i + 1]; return !Number.isFinite(a) || !Number.isFinite(b) ? Infinity : a * (1 - f) + b * f; };
  return { Rs, u0, hR, ufun, rc: Rs[Rs.length - 1], tab };
}
/** 球の古典の B(表の刻み —— lib w358bi の HS と同じ和)と 1 次(並進)*/
export function sphereCl(T, S) { const { Rs, u0, hR } = S, mu = mH2 / 2; let c0 = 0, c1 = 0;
  for (let i = 1; i < Rs.length - 1; i++) { const R_ = Rs[i], u = u0[i]; if (!Number.isFinite(u) || u / T > 700) { c0 += R_ * R_; continue; } const e = Math.exp(-u / T), up = (u0[i + 1] - u0[i - 1]) / (2 * hR); c0 += R_ * R_ * (1 - e); if (Number.isFinite(up)) c1 += R_ * R_ * e * up * up; }
  return { Bc: 2 * Math.PI * c0 * hR, B1: 2 * Math.PI * (Q.Q0 / (24 * mu * T ** 3)) * c1 * hR }; }
/** 束縛の状態(前の lib-3 の boundMatch の写し —— lib-1 の Z4 の後に直した): 深い状態(κR ≫ 1)では、固有値をまたぐと ψ(R) の符号も替わり、
 *  節の数が 1 つ替わる —— 前の口は「節の数が同じ」間の符号の替わりだけを拾うので、深い状態を落とす(Z4 で見つけた: 球の形の −4.64 K の状態)。
 *  写しでは、合わせの差 D の符号の替わりを、節の数の差 ≤ 1 の間で拾う(D の分子 ψ(R−h)ŵ(R) − ψ(R)ŵ(R−h) は、ψ(R) の 0 では符号を替えない)。 */
export function boundMatch2(l, uOver, Rr, A, o = {}) {
  const ll = l * (l + 1), h = o.h ?? 0.002, wl = (x) => { let s = 0, c = 1; for (let j = 0; j <= l; j++) { if (j > 0) c = c * (l + j) * (l - j + 1) / j; s += c * Math.pow(2 * x, -j); } return Math.exp(-x) * s; };
  const run = (kap) => { const eps = -kap * kap, V = (r) => ll / (r * r) + uOver(r) - eps; let r0 = 2; while (r0 > 0.05 && !(uOver(r0) > 0)) r0 -= 0.002; { let acc = 0; while (r0 > 0.05 && acc < 25) { acc += Math.sqrt(Math.max(0, V(r0))) * 0.002; r0 -= 0.002; } }
    while (!Number.isFinite(V(r0))) r0 += 0.002;
    const n = Math.ceil((Rr - r0) / h), hh2 = (Rr - r0) / n, hh = hh2 * hh2 / 12; let p0 = 0, p1 = 1e-30, f0 = V(r0), f1 = V(r0 + hh2), nodes = 0;
    for (let i = 1; i < n; i++) { const f2 = V(r0 + (i + 1) * hh2), p2 = (2 * p1 * (1 + 5 * hh * f1) - p0 * (1 - hh * f0)) / (1 - hh * f2); if (p2 * p1 < 0) nodes++; p0 = p1; p1 = p2; f0 = f1; f1 = f2; if (Math.abs(p1) > 1e200) { p0 *= 1e-200; p1 *= 1e-200; } }
    const wa = wl(kap * (Rr - hh2)), wb = wl(kap * Rr); return { D: (p0 * wb - p1 * wa) / (Math.abs(p1) * wb), nodes }; };
  const kmax = o.kmax ?? 3, ks = []; for (let x = Math.log(o.kmin ?? 1e-8); x <= Math.log(kmax); x += 0.05) ks.push(Math.exp(x));
  const vals = ks.map((k) => run(k)), E = [];
  for (let i = 0; i + 1 < vals.length; i++) { const a = vals[i], b = vals[i + 1]; if (Math.abs(a.nodes - b.nodes) > 1 || !(a.D * b.D < 0)) continue;
    let lo = ks[i], hi = ks[i + 1], dlo = a.D; for (let it = 0; it < 80; it++) { const m = Math.sqrt(lo * hi), dm = run(m).D; if (dm * dlo < 0) hi = m; else { lo = m; dlo = dm; } }
    const kb = Math.sqrt(lo * hi); E.push({ E: -A * kb * kb, kappa: kb, nodes: Math.min(a.nodes, b.nodes) }); }
  return { n: E.length, E: E.map((q) => q.E), detail: E, Rr };
}
export function boundAll(uOver, Rr, A, o = {}) { const out = []; let um = 0; for (let r = 0.3; r < Rr; r += 0.001) { const v = uOver(r); if (v < um) um = v; } const kmx = o.kmax ?? Math.max(6, 1.05 * Math.sqrt(-um) + 0.5); // lib-4: κ の上の端を井戸の深さから(ZCL の後)
  for (let l = 0; l <= (o.lmax ?? 40); l++) { const b = boundMatch2(l, uOver, Rr, A, { h: o.h ?? 0.002, kmax: kmx }); out.push(Object.assign({ l }, b)); if (b.n === 0 && l >= 1) break; } return out; }
/** 道 B の B(器の体積)—— 位相のずれの和(区別できる粒)+ R_m の外の古典の尾(切らない形)。bound: 'match'(合わせの道)| 'nodes'(前の lib —— lib w358bi の HS と同じ)*/
export function routeBtable(fm, P, kmax, o = {}) {
  const S = sphereU(fm, P, o), PP = { ufun: S.ufun, rc: S.rc }, ptab = Q.phaseTable(PP, mH2, { kmax, parity: 'all', ks: o.ks });
  const uO = (r) => S.ufun(r) / ptab.A, bound = o.bound === 'nodes' ? [0, 1, 2, 3, 4].map((l) => Object.assign({ l }, Q.boundStates(l, uO, PP.rc, ptab.A, { far: 200 }))) : boundAll(uO, PP.rc, ptab.A);
  return { S, ptab, bound };
}
export function routeB(T, fm, P, RB) { const tail = fm.kind === 'r6' ? L.tailB(T, 4 * P.E, 4 * P.c, RB.S.rc, 4, nuOf(fm)) : 0, Bz = Q.Bphase(T, RB.ptab, 'boltz', RB.bound), sc = sphereCl(T, RB.S);
  return { B: (Bz + tail) * V, Bphase: Bz * V, tail: tail * V, cl: (sc.Bc + tail) * V, q1: sc.B1 * V, frac: (Bz - sc.Bc) / sc.B1 }; }

/* ───────── (A) 道 A —— 向きを線に対して止めた形 ───────── */
function gl(n) { const x = [], w = []; for (let i = 1; i <= n; i++) { let z = Math.cos(Math.PI * (i - 0.25) / (n + 0.5)), pp = 0;
  for (let it = 0; it < 100; it++) { let p1 = 1, p2 = 0; for (let j = 1; j <= n; j++) { const p3 = p2; p2 = p1; p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j; } pp = n * (z * p1 - p2) / (z * z - 1); const z1 = z; z = z1 - p1 / pp; if (Math.abs(z - z1) < 1e-15) break; }
  x.push(z); w.push(2 / ((1 - z * z) * pp * pp)); } return { x, w }; }
/** 向きの格子: θ は [0, π/2] のガウス–ルジャンドル(重み sinθ)・φ は [0, π] の端を含む台形(nphi 区間)。θ₁ ↔ θ₂ をまとめる。重みの和 1 */
export function orientGrid(nth, nphi) {
  const g = gl(nth), th = g.x.map((z) => (Math.PI / 4) * (1 + z)), wt = g.w.map((w, i) => w * (Math.PI / 4) * Math.sin(th[i]));
  const st = wt.reduce((a, b) => a + b, 0), out = [];
  for (let i = 0; i < nth; i++) for (let j = i; j < nth; j++) for (let k = 0; k <= nphi; k++) {
    const wphi = (k === 0 || k === nphi ? 0.5 : 1) / nphi, w = (i === j ? 1 : 2) * (wt[i] / st) * (wt[j] / st) * wphi;
    out.push({ t1: th[i], t2: th[j], phi: Math.PI * k / nphi, w }); }
  return out;
}
/** 1 つの向きの u(R)・力(分子 2 にかかる —— ẑ の成分と直交の成分)・ねじれの 2 乗の和 */
export function orientEval(fm, o, Rz) {
  const n1 = [Math.sin(o.t1), 0, Math.cos(o.t1)], n2 = [Math.sin(o.t2) * Math.cos(o.phi), Math.sin(o.t2) * Math.sin(o.phi), Math.cos(o.t2)], h = HALF;
  let u = 0; const Fv = [0, 0, 0], t1 = [0, 0, 0], t2 = [0, 0, 0];
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const a1 = [sa * h * n1[0], sa * h * n1[1], sa * h * n1[2]], a2 = [sb * h * n2[0], sb * h * n2[1], sb * h * n2[2]];
    const dx = a2[0] - a1[0], dy = a2[1] - a1[1], dz = Rz + a2[2] - a1[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz); if (!(r > 1e-12)) return { u: Infinity };
    const [uu, f] = fm.uf(r); if (uu === 0 && f === 0) continue; u += uu; const ir = 1 / r, fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
    Fv[0] += fx; Fv[1] += fy; Fv[2] += fz;
    t2[0] += a2[1] * fz - a2[2] * fy; t2[1] += a2[2] * fx - a2[0] * fz; t2[2] += a2[0] * fy - a2[1] * fx;
    t1[0] -= a1[1] * fz - a1[2] * fy; t1[1] -= a1[2] * fx - a1[0] * fz; t1[2] -= a1[0] * fy - a1[1] * fx; }
  return { u, Fz2: Fv[2] * Fv[2], Fp2: Fv[0] * Fv[0] + Fv[1] * Fv[1], tau2: t1[0] ** 2 + t1[1] ** 2 + t1[2] ** 2 + t2[0] ** 2 + t2[1] ** 2 + t2[2] ** 2 };
}
/** 向きごとの R の表(u・力・ねじれ)—— 温度に依らない。R は 0〜Rm を nR 等分 */
export function orientTables(fm, grid, o = {}) {
  const Rm = o.Rm ?? 6, nR = o.nR ?? 6000, h = Rm / nR;
  return { Rm, nR, h, grid, rows: grid.map((g) => { const u = new Float64Array(nR + 1), fz = new Float64Array(nR + 1), fp = new Float64Array(nR + 1), ta = new Float64Array(nR + 1);
    for (let i = 1; i <= nR; i++) { const e = orientEval(fm, g, i * h); u[i] = e.u; fz[i] = e.Fz2 ?? 0; fp[i] = e.Fp2 ?? 0; ta[i] = e.tau2 ?? 0; } u[0] = Infinity; return { g, u, fz, fp, ta }; }) };
}
/** 向きの格子の古典の B と 1 次(並進 ∥・⊥・回転)—— 器の体積。切らない形は R_m の外の尾 4E R^{−ν} − 4C R^{−6} を足す(Rcut を与えると、そこで切った u の古典 —— 尾なし)*/
export function orientCl(T, OT, fm, o = {}) {
  const mu = mH2 / 2, q = Q.Q0 * (o.s ?? 1) ** 2, pre = q / (48 * T ** 3), nCut = o.Rcut ? Math.round(o.Rcut / OT.h) : OT.nR; let Bc = 0, Bz = 0, Bp = 0, Br = 0; const per = [];
  for (const row of OT.rows) { let c0 = 0, cz = 0, cp = 0, cr = 0;
    for (let i = 1; i <= nCut; i++) { const R_ = i * OT.h, w = i === nCut ? 0.5 : 1, u = row.u[i], x = u / T; if (!(x <= 700)) { c0 += w * R_ * R_; continue; } const e = Math.exp(-x);
      c0 += w * R_ * R_ * (1 - e); cz += w * R_ * R_ * e * row.fz[i]; cp += w * R_ * R_ * e * row.fp[i]; cr += w * R_ * R_ * e * row.ta[i]; }
    const b = { Bc: 2 * Math.PI * c0 * OT.h, tz: 4 * Math.PI * OT.h * pre * cz / mu, tp: 4 * Math.PI * OT.h * pre * cp / mu, rot: 4 * Math.PI * OT.h * pre * cr / IH2 };
    per.push(b); Bc += row.g.w * b.Bc; Bz += row.g.w * b.tz; Bp += row.g.w * b.tp; Br += row.g.w * b.rot; }
  const tail = fm.kind === 'r6' && !o.Rcut ? L.tailB(T, 4 * fm.E, 4 * fm.C, OT.Rm, 4, nuOf(fm)) : 0;
  return { Bc: Bc + tail, trPar: Bz, trPerp: Bp, rot: Br, tail, per };
}
/** 量子の差 ΔQ(ω) = B_phase(ω) − B_cl,cut(ω)(R_m で切った u・区別できる粒)。向きごとに位相の表を作る(温度の列に共通 —— kmax は最も高い温度で)*/
export function orientPhase(fm, grid, kmax, o = {}) {
  const Rm = o.Rm ?? 5, s = o.s ?? 1, out = [];
  // lib-3: u(R; ω) を刻み hu(既定 0.0005)の表にして線形の補間(その場の数え方は 1 走行 8 分を越えた —— 申告)
  const hu = o.hu ?? 0.0005, nu_ = Math.round(Rm / hu);
  for (const g of grid) { const ut = new Float64Array(nu_ + 2); for (let i = 0; i <= nu_ + 1; i++) ut[i] = i === 0 ? Infinity : orientEval(fm, g, i * hu).u;
    const ufun = (r) => { if (!(r < Rm)) return 0; const x = r / hu, i = Math.floor(x), f = x - i, a = ut[i], b = ut[i + 1]; return !Number.isFinite(a) || !Number.isFinite(b) ? (Number.isFinite(b) && f > 0.999999 ? b : Infinity) : a * (1 - f) + b * f; }, PP = { ufun, rc: Rm }, tab = Q.phaseTable(PP, mH2, { kmax, parity: 'all', s, ks: o.ks });
    const uO = (r) => ufun(r) / tab.A, bound = boundAll(uO, Rm, tab.A); out.push({ g, tab, bound, nb: bound.map((b) => b.n) }); }
  return { Rm, s, kmax, list: out };
}
/** 向きの格子の古典の B と 1 次を、温度の列について、その場で数える(表を持たない —— E・c を動かす当ての内側で使う)。返すのは器の体積 */
export function orientClT(Ts, fm, grid, o = {}) {
  const Rm = o.Rm ?? 6, nR = o.nR ?? 6000, h = Rm / nR, nCut = o.Rcut ? Math.round(o.Rcut / h) : nR, mu = mH2 / 2, q = Q.Q0 * (o.s ?? 1) ** 2, nT = Ts.length;
  const acc = Ts.map(() => ({ Bc: 0, trPar: 0, trPerp: 0, rot: 0, per: [] }));
  for (const g of grid) { const c0 = new Float64Array(nT), cz = new Float64Array(nT), cp = new Float64Array(nT), cr = new Float64Array(nT);
    for (let i = 1; i <= nCut; i++) { const R_ = i * h, w = (i === nCut ? 0.5 : 1) * R_ * R_, e = orientEval(fm, g, R_);
      for (let t = 0; t < nT; t++) { const x = e.u / Ts[t]; if (!(x <= 700)) { c0[t] += w; continue; } const ex = Math.exp(-x); c0[t] += w * (1 - ex); cz[t] += w * ex * e.Fz2; cp[t] += w * ex * e.Fp2; cr[t] += w * ex * e.tau2; } }
    for (let t = 0; t < nT; t++) { const pre = q / (48 * Ts[t] ** 3), b = { Bc: 2 * Math.PI * c0[t] * h, tz: 4 * Math.PI * h * pre * cz[t] / mu, tp: 4 * Math.PI * h * pre * cp[t] / mu, rot: 4 * Math.PI * h * pre * cr[t] / IH2 };
      const a = acc[t]; if (o.per) a.per.push(b); a.Bc += g.w * b.Bc; a.trPar += g.w * b.tz; a.trPerp += g.w * b.tp; a.rot += g.w * b.rot; } }
  return acc.map((a, t) => { const tail = fm.kind === 'r6' && !o.Rcut ? L.tailB(Ts[t], 4 * fm.E, 4 * fm.C, Rm, 4, nuOf(fm)) : 0; return Object.assign(a, { Bc: a.Bc + tail, tail, T: Ts[t] }); });
}
/** 道 A の量子の差 —— 位相の表(orientPhase)と、同じ格子の切った古典(orientClT・Rcut)から、温度の列について */
export function orientDQT(Ts, OP, fm) {
  const cl = orientClT(Ts, fm, OP.list.map((it) => it.g), { Rcut: OP.Rm, per: true, Rm: OP.Rm, nR: 5000 });
  return Ts.map((T, t) => { let dq = 0, bp = 0; const per = OP.list.map((it, i) => { const b = Q.Bphase(T, it.tab, 'boltz', it.bound), c = cl[t].per[i]; dq += it.g.w * (b - c.Bc); bp += it.g.w * b; return { Bphase: b, Bcut: c.Bc, dQ: b - c.Bc, tz: c.tz, tp: c.tp }; });
    return { T, dQ: dq, Bphase: bp, Bcut: cl[t].Bc, trParCut: cl[t].trPar, trPerpCut: cl[t].trPerp, per }; });
}
export function orientDQ(T, OP, OTq, fm) { // OTq: 同じ粗い格子の R の表(古典の切った B のため)
  const cl = orientCl(T, OTq, fm, { Rcut: OP.Rm }); let dq = 0, bp = 0; const per = [];
  OP.list.forEach((it, i) => { const b = Q.Bphase(T, it.tab, 'boltz', it.bound); per.push({ Bphase: b, Bcut: cl.per[i].Bc, dQ: b - cl.per[i].Bc, tz: cl.per[i].tz, tp: cl.per[i].tp }); dq += it.g.w * (b - cl.per[i].Bc); bp += it.g.w * b; });
  return { dQ: dq, Bphase: bp, BcutAvg: cl.Bc, trParCut: cl.trPar, trPerpCut: cl.trPerp, per };
}

/* ───────── 当て(2 つの数を 2 つの的へ)—— 前の lib の solve2 ───────── */
export const solve2 = L.solve2;
export const kmaxH = (K, f = 30, s = 1) => Math.sqrt(f * toT(K) / (Q.Q0 * s * s / mH2));
export const kmaxHe = (K, f = 30) => Math.sqrt(f * toT(K) / (Q.Q0 / Q.MASS.He));

/* ───────── (HM) 違う種の対 He–H₂ —— 道ごと(lib-5 で足した)───────── */
// 置き方 ア: E_HM = √(E_He E_H)・c_HM = √(c_He c_H)(冪は同じ)。H₂ の端の原子は ±(d/2)(sinθ, 0, cosθ)・He は R ẑ。
// 道 C: 前の lib の BHMqG(古典 + 展開の 1 次 —— 並進 + 回転)。道 A: θ を線に対して止めた中心の力の位相のずれの和(区別できる粒・換算質量 μ)を θ で均す
//   + 回転の 1 次。道 B: θ で均した ū(R) の位相のずれの和。違う種の対の位相のずれの和は B₁₂ = −(1/2) λ_μ³ Σ(2l+1)ΔZ_l(λ_μ = √(2πħ²/(μT)))——
//   前の lib の Bphase('boltz') に質量 2μ を渡すと同じ式(同じ種の −2^{1/2}λ³ は μ = m/2 の場合)。
export const muHM = Q.MASS.He * mH2 / (Q.MASS.He + mH2);
export function crossForm(PM, PH) { return mkForm(PH.kind, Math.sqrt(PM.E * PH.E), Math.sqrt(PM.c * PH.c), PH.nu); }
export function hmEval(fm, th, Rz) { const ax = Math.sin(th) * HALF, az = Math.cos(th) * HALF; let u = 0, Fx = 0, Fz = 0, tq = 0;
  for (const sg of [-1, 1]) { const dx = -sg * ax, dz = Rz - sg * az, r = Math.hypot(dx, dz); if (!(r > 1e-12)) return { u: Infinity, F2: 0, Fz2: 0, tau2: 0 }; const [uu, f] = fm.uf(r); u += uu; const fx = f * dx / r, fz = f * dz / r; Fx += fx; Fz += fz; tq += -(sg * az * fx - sg * ax * fz); }
  return { u, F2: Fx * Fx + Fz * Fz, Fz2: Fz * Fz, tau2: tq * tq }; }
export function thGrid(n) { const g = gl(n), th = g.x.map((z) => (Math.PI / 4) * (1 + z)), w = g.w.map((ww, i) => ww * (Math.PI / 4) * Math.sin(th[i])), s = w.reduce((a, b) => a + b, 0); return th.map((t, i) => ({ th: t, w: w[i] / s })); }
export function hmClT(Ts, fm, grid, o = {}) { const Rm = o.Rm ?? 6, nR = o.nR ?? 6000, h = Rm / nR, nCut = o.Rcut ? Math.round(o.Rcut / h) : nR, q = Q.Q0;
  const acc = Ts.map(() => ({ Bc: 0, tr: 0, trPar: 0, rot: 0, per: [] }));
  for (const g of grid) { const c0 = new Float64Array(Ts.length), ct = new Float64Array(Ts.length), cz = new Float64Array(Ts.length), cr = new Float64Array(Ts.length);
    for (let i = 1; i <= nCut; i++) { const R_ = i * h, w = (i === nCut ? 0.5 : 1) * R_ * R_, e = hmEval(fm, g.th, R_);
      for (let t = 0; t < Ts.length; t++) { const x = e.u / Ts[t]; if (!(x <= 700)) { c0[t] += w; continue; } const ex = Math.exp(-x); c0[t] += w * (1 - ex); ct[t] += w * ex * e.F2; cz[t] += w * ex * e.Fz2; cr[t] += w * ex * e.tau2; } }
    for (let t = 0; t < Ts.length; t++) { const pre = 4 * Math.PI * h * q / (48 * Ts[t] ** 3), b = { Bc: 2 * Math.PI * c0[t] * h, tr: pre * ct[t] / muHM, trPar: pre * cz[t] / muHM, rot: pre * cr[t] / IH2 }; const a = acc[t]; a.per.push(b); a.Bc += g.w * b.Bc; a.tr += g.w * b.tr; a.trPar += g.w * b.trPar; a.rot += g.w * b.rot; } }
  return acc.map((a, t) => { const tail = fm.kind === 'r6' && !o.Rcut ? L.tailB(Ts[t], 2 * fm.E, 2 * fm.C, Rm, 4, nuOf(fm)) : 0; return Object.assign(a, { Bc: a.Bc + tail, tail }); }); }
function tabU(f, Rm, hu) { const n = Math.round(Rm / hu), ut = new Float64Array(n + 2); for (let i = 0; i <= n + 1; i++) ut[i] = i === 0 ? Infinity : f(i * hu);
  return (r) => { if (!(r < Rm)) return 0; const x = r / hu, i = Math.floor(x), fr = x - i, a = ut[i], b = ut[i + 1]; return !Number.isFinite(a) || !Number.isFinite(b) ? Infinity : a * (1 - fr) + b * fr; }; }
/** 道 A: θ ごとの位相の表 → ΔQ(θ)。道 B: θ で均した ū の位相の表 */
export function hmRoutes(Ts, fm, o = {}) { const Rm = o.Rm ?? 5, hu = o.hu ?? 0.0005, kmax = o.kmax, m2 = 2 * muHM, gQ = thGrid(o.nQ ?? 4), gF = thGrid(o.nF ?? 16), gS = thGrid(o.nS ?? 48);
  const clF = hmClT(Ts, fm, gF), clQ = hmClT(Ts, fm, gQ, { Rcut: Rm, Rm, nR: 5000 });
  const dQ = Ts.map(() => 0); gQ.forEach((g, i) => { const uf = tabU((r) => hmEval(fm, g.th, r).u, Rm, hu), tab = Q.phaseTable({ ufun: uf, rc: Rm }, m2, { kmax, parity: 'all' }), bd = boundAll((r) => uf(r) / tab.A, Rm, tab.A);
    Ts.forEach((T, t) => { dQ[t] += g.w * (Q.Bphase(T, tab, 'boltz', bd) - clQ[t].per[i].Bc); }); });
  const ub = tabU((r) => { let s = 0; for (const g of gS) s += g.w * hmEval(fm, g.th, r).u; return s; }, Rm, hu), tb = Q.phaseTable({ ufun: ub, rc: Rm }, m2, { kmax, parity: 'all' }), bb = boundAll((r) => ub(r) / tb.A, Rm, tb.A);
  return Ts.map((T, t) => { const tail = fm.kind === 'r6' ? L.tailB(T, 2 * fm.E, 2 * fm.C, Rm, 4, nuOf(fm)) : 0;
    return { A: { tot: clF[t].Bc + clF[t].rot + dQ[t], cl: clF[t].Bc, rot: clF[t].rot, dQ: dQ[t], tr: clF[t].tr, trPar: clF[t].trPar }, B: { tot: Q.Bphase(T, tb, 'boltz', bb) + tail, tail }, gridC: { tot: clF[t].Bc + clF[t].tr + clF[t].rot } }; }); }
