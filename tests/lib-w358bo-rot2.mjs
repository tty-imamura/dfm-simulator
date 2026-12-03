// w358bo: 通常の水素とパラ水素の押しの外れ(第 2 ビリアル係数)を、回転の準位を広げた基底で数える口(道 D2)。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bk-rotlevel.mjs・lib-w358bj-hroute.mjs ほか)を import して口を借り、本文は変えない。
//
// ■ 式の 1 枚(走行の前に書いた —— 導き直した形)
// (R) 回転の定数: 長さを固定した一対の慣性 I = 2 m_H (d/2)² = m_H d²/2(u·ℓ²)・B_r = ħ²/(2I) = q0/(2I)(τ)。E_j = B_r j(j+1)。
//     この lib は I と B_r を模型の質量 Q.MASS.H と結びの長さ F.UNITS.d から数え直す(前の lib の BROT と同じに成ることは零試験 z5)。
// (M2) 基底を広げる: 分子 1 の j を js₁(パラ: 0, 2[, 4]/オルト: 1, 3[, 5])・分子 2 の j を js₂ から取り、状態 |j₁m₁ j₂m₂⟩ を、中心を結ぶ線 ẑ を軸に取る。
//     対の H(R) = E_rot(j₁) + E_rot(j₂) + u(R; 向き) を、この基底で行列にする。u は ẑ のまわりの回しで変わらない → M = m₁ + m₂ が保たれ、塊に分かれる。
//     u の行列の要素は、前の lib と同じ形(j が違う要素も同じ式):
//       ⟨a|u|b⟩ = 2π ∫dc₁∫dc₂∫₀^{2π}dφ Θ_{a.j₁ a.m₁}Θ_{b.j₁ b.m₁}(c₁) Θ_{a.j₂ a.m₂}Θ_{b.j₂ b.m₂}(c₂) cos((b.m₂ − a.m₂)φ) u(R; c₁, c₂, φ)
//     (φ₁ で積むと M の保存 b.m₁ − a.m₁ = −(b.m₂ − a.m₂) が出て、e^{ik(φ₂−φ₁)} が残る。u は y の映しで φ に偶 → cos。実の対称。)
//     積分は、前の lib の格子(c は GL・φ は [0, π] の端を含む台形)を、φ で先に畳む形で数える(畳む順だけが違う —— 数は同じ式)。
//     R ごとに、M の塊ごとに対角にし(ハウスホルダー + QL)、小さい順に並べた固有値の下から n₀ 本(n₀ = その塊の中の、最低の組〔j₁⁰, j₂⁰〕の状態の数)を取り、
//     遠くの極限 E_rot(j₁⁰) + E_rot(j₂⁰) を引いて「曲線」とする。下から数えて同じ番めの固有値を追う(断熱の曲線 —— 交わりは避けた交わりとして追う)。
//     最低の組の状態を持たない塊(M > j₁⁰ + j₂⁰)は曲線を出さない(数えない)。M と −M は映しで同じ(M ≥ 0 を数え M > 0 は 2 倍)。
//     基底を最低の組だけに切ると、前の lib の曲線(道 D)そのもの(零試験 z1)。
//     遠い R の 2 次の式: パラ–パラの曲線のずれ(道 D2 − 道 D)≈ −Σ_k |⟨k|u|0⟩|² ÷ ΔE_k(k は (0,2)・(2,0)・(2,2) の状態・ΔE_k は回転の準位の差 —— 零試験 z3)。
// (B) 曲線ごとの B: 前の lib と同じ口(区別できる粒の位相のずれの和 + 束縛の項 boundMatch2 + R_m の外の古典の尾)。対の B = (1/N₀)Σ 重なり × B_i
//     (N₀ = (2j₁⁰+1)(2j₂⁰+1))。通常の水素 = (1/16)B_pp + (6/16)B_po + (9/16)B_oo。パラ水素 = B_pp(パラ–パラの組だけ)。
// ■ 落としているもの(数えない)
//   (a) R̂ が回ることで、曲線どうしが混ざる効き (c) 同じ粒の入れ替え(核のスピンの数え分け)(d) j 2・3 の準位に居る分子(熱の重み)
//   (e) 分子の伸び縮み(結びの長さは固定)(f) 基底の打ち切り(1 段めの版では j 4・5 より上 —— 1 段広げた版との差を見る)
export const LIB_VERSION = 'w358bo-rot2-lib-1';
import * as K from './lib-w358bk-rotlevel.mjs';
const { J, L, Q, F, V, toT } = K;
export { K, J, L, Q, F, V, toT };

/* ───────── (R) 回転の定数(模型の質量と結びの長さから)───────── */
export const IROT = Q.MASS.H * F.UNITS.d * F.UNITS.d / 2;
export const BROT2 = Q.Q0 / (2 * IROT);
export const Erot = (j) => BROT2 * j * (j + 1);
export const SETS = Object.freeze({ 0: Object.freeze({ para: [0], ortho: [1] }), 1: Object.freeze({ para: [0, 2], ortho: [1, 3] }), 2: Object.freeze({ para: [0, 2, 4], ortho: [1, 3, 5] }) });
export const PAIRS = Object.freeze([['pp', 'para', 'para', 0, 0, 1 / 16], ['po', 'para', 'ortho', 0, 1, 6 / 16], ['oo', 'ortho', 'ortho', 1, 1, 9 / 16]]);

/* ───────── 基底(M ≥ 0 の塊 —— 最低の組を持つ塊だけ)───────── */
export function manifoldX(js1, js2, j01, j02) { const blocks = [];
  for (let M = 0; M <= j01 + j02; M++) { const st = [];
    for (const j1 of js1) for (const j2 of js2) for (let m1 = -j1; m1 <= j1; m1++) { const m2 = M - m1; if (Math.abs(m2) <= j2) st.push({ j1, m1, j2, m2 }); }
    // 最低の組を先に(並びは固有値に効かない —— 読みやすさだけ)
    st.sort((a, b) => ((a.j1 === j01 && a.j2 === j02 ? 0 : 1) - (b.j1 === j01 && b.j2 === j02 ? 0 : 1)) || (a.j1 - b.j1) || (a.j2 - b.j2) || (a.m1 - b.m1));
    const n0 = st.filter((s) => s.j1 === j01 && s.j2 === j02).length; if (n0) blocks.push({ M, mult: M === 0 ? 1 : 2, st, n0, diag: st.map((s) => Erot(s.j1) + Erot(s.j2) - Erot(j01) - Erot(j02)) }); }
  return { j01, j02, N0: (2 * j01 + 1) * (2 * j02 + 1), blocks }; }

/* ───────── u の格子(前の lib の ubasis と同じ置き方 —— 端の原子どうし 4 対の和)───────── */
function ub(fm0, c1, c2, phi, Rz) { const s1 = Math.sqrt(Math.max(0, 1 - c1 * c1)), s2 = Math.sqrt(Math.max(0, 1 - c2 * c2)), h = J.HALF, n1 = [s1, 0, c1], n2 = [s2 * Math.cos(phi), s2 * Math.sin(phi), c2]; let b1 = 0, b2 = 0;
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const dx = h * (sb * n2[0] - sa * n1[0]), dy = h * (sb * n2[1] - sa * n1[1]), dz = Rz + h * (sb * n2[2] - sa * n1[2]), r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (!(r > 1e-12)) return [Infinity, 0]; const bb = fm0.b(r); b1 += bb[0]; b2 += bb[1]; } return [b1, b2]; }
/** 格子の用意: c は GL(nc)・φ は [0, π] の端を含む台形(nh 区間)。要素ごとに c₁・c₂ の重みの列と k を持つ */
export function prepElems(elems, nc, nh) { const g = K.gl(nc), wph = [], cs = [], phis = [];
  for (let k = 0; k <= nh; k++) { phis.push(Math.PI * k / nh); wph.push((Math.PI / nh) * (k === 0 || k === nh ? 1 : 2)); }
  let kmax = 0; const E = elems.map((e) => { const k = Math.abs(e.b.m2 - e.a.m2); if (k > kmax) kmax = k; const a1 = new Float64Array(nc), a2 = new Float64Array(nc);
    for (let i = 0; i < nc; i++) { a1[i] = g.w[i] * K.Theta(e.a.j1, e.a.m1, g.x[i]) * K.Theta(e.b.j1, e.b.m1, g.x[i]); a2[i] = g.w[i] * K.Theta(e.a.j2, e.a.m2, g.x[i]) * K.Theta(e.b.j2, e.b.m2, g.x[i]); } return { k, a1, a2 }; });
  for (let k = 0; k <= kmax; k++) cs.push(phis.map((p, q) => wph[q] * Math.cos(k * p)));
  return { nc, nh, g, phis, cs, kmax, E }; }
/** R ごとの要素(基 1 = 押し返し・基 2 = 引き合い)を数え、cb(i, R, v1, v2) を呼ぶ(bad の R は cb(i, R, null))。uFn を与えると基 1 に使う(零試験)*/
export function scanR(fm0, PE, o, cb) { const Rm = o.Rm ?? 5, h = o.h ?? 0.0005, n = Math.round(Rm / h), Rmin = o.Rmin ?? 0.4, { nc, nh, g, phis, cs, kmax, E } = PE, nE = E.length;
  const U1 = new Float64Array(nc * nc * (nh + 1)), U2 = new Float64Array(nc * nc * (nh + 1)), F1 = new Float64Array((kmax + 1) * nc * nc), F2 = new Float64Array((kmax + 1) * nc * nc), v1 = new Float64Array(nE), v2 = new Float64Array(nE);
  for (let i = 0; i <= n; i++) { const R_ = i * h; if (R_ < Rmin) { cb(i, R_, null); continue; } let bad = false;
    for (let a = 0; a < nc && !bad; a++) for (let b = 0; b < nc && !bad; b++) for (let q = 0; q <= nh; q++) { const ix = (a * nc + b) * (nh + 1) + q;
      if (o.uFn) { U1[ix] = o.uFn(R_, g.x[a], g.x[b], phis[q]); U2[ix] = 0; } else { const bb = ub(fm0, g.x[a], g.x[b], phis[q], R_); U1[ix] = bb[0]; U2[ix] = bb[1]; } if (!Number.isFinite(U1[ix])) { bad = true; break; } }
    if (bad) { cb(i, R_, null); continue; }
    for (let k = 0; k <= kmax; k++) { const c = cs[k]; for (let ab = 0; ab < nc * nc; ab++) { let s1 = 0, s2 = 0; const o0 = ab * (nh + 1); for (let q = 0; q <= nh; q++) { s1 += c[q] * U1[o0 + q]; s2 += c[q] * U2[o0 + q]; } F1[k * nc * nc + ab] = s1; F2[k * nc * nc + ab] = s2; } }
    for (let e = 0; e < nE; e++) { const { k, a1, a2 } = E[e], base = k * nc * nc; let s1 = 0, s2 = 0;
      for (let a = 0; a < nc; a++) { let t1 = 0, t2 = 0; const ro = base + a * nc; for (let b = 0; b < nc; b++) { t1 += a2[b] * F1[ro + b]; t2 += a2[b] * F2[ro + b]; } s1 += a1[a] * t1; s2 += a1[a] * t2; }
      v1[e] = 2 * Math.PI * s1; v2[e] = 2 * Math.PI * s2; }
    cb(i, R_, v1, v2); }
  return { Rm, h, n }; }

/* ───────── 固有値(対称 —— ハウスホルダーで三重対角にして、陰の QL)───────── */
export function eigSym(A0) { const n = A0.length; if (n === 1) return [A0[0][0]]; const a = A0.map((r) => Float64Array.from(r)), d = new Float64Array(n), e = new Float64Array(n);
  for (let i = n - 1; i > 0; i--) { const l = i - 1; let h = 0, scale = 0;
    if (l > 0) { for (let k = 0; k <= l; k++) scale += Math.abs(a[i][k]);
      if (scale === 0) e[i] = a[i][l]; else { for (let k = 0; k <= l; k++) { a[i][k] /= scale; h += a[i][k] * a[i][k]; } let f = a[i][l]; const g = f >= 0 ? -Math.sqrt(h) : Math.sqrt(h); e[i] = scale * g; h -= f * g; a[i][l] = f - g; f = 0;
        for (let j = 0; j <= l; j++) { let gg = 0; for (let k = 0; k <= j; k++) gg += a[j][k] * a[i][k]; for (let k = j + 1; k <= l; k++) gg += a[k][j] * a[i][k]; e[j] = gg / h; f += e[j] * a[i][j]; }
        const hh = f / (h + h); for (let j = 0; j <= l; j++) { const ff = a[i][j], gg = e[j] - hh * ff; e[j] = gg; for (let k = 0; k <= j; k++) a[j][k] -= ff * e[k] + gg * a[i][k]; } } }
    else e[i] = a[i][l]; d[i] = h; }
  for (let i = 0; i < n; i++) d[i] = a[i][i];
  for (let i = 1; i < n; i++) e[i - 1] = e[i]; e[n - 1] = 0;
  for (let l = 0; l < n; l++) { let iter = 0, m;
    do { for (m = l; m < n - 1; m++) { const dd = Math.abs(d[m]) + Math.abs(d[m + 1]); if (Math.abs(e[m]) + dd === dd) break; }
      if (m !== l) { if (iter++ === 200) throw new Error('eigSym: 収まらない'); let g = (d[l + 1] - d[l]) / (2 * e[l]), r = Math.hypot(g, 1); g = d[m] - d[l] + e[l] / (g + (g >= 0 ? Math.abs(r) : -Math.abs(r))); let s = 1, c = 1, p = 0, i;
        for (i = m - 1; i >= l; i--) { let f = s * e[i]; const b = c * e[i]; r = Math.hypot(f, g); e[i + 1] = r; if (r === 0) { d[i + 1] -= p; e[m] = 0; break; } s = f / r; c = g / r; g = d[i + 1] - p; r = (d[i] - g) * s + 2 * c * b; p = s * r; d[i + 1] = g + p; g = c * r - b; }
        if (r === 0 && i >= l) continue; d[l] -= p; e[l] = g; e[m] = 0; } } while (m !== l); }
  return Array.from(d).sort((x, y) => x - y); }

/* ───────── 対の器 ───────── */
/** set: 0(最低の組だけ)・1(パラ 0, 2/オルト 1, 3)・2(パラ 0, 2, 4/オルト 1, 3, 5)。names: 数える対 */
export function setupsX(set, fm0, o = {}) { const S = SETS[set], per = [], elems = [];
  for (const [name, s1, s2, j01, j02, w] of PAIRS) { if (o.names && !o.names.includes(name)) continue; const mf = manifoldX(S[s1], S[s2], j01, j02), idx = [];
    for (const bl of mf.blocks) { const nb = bl.st.length, ix = []; for (let a = 0; a < nb; a++) { ix.push([]); for (let b = 0; b < nb; b++) { if (b < a) { ix[a].push(ix[b][a]); continue; } ix[a].push(elems.length); elems.push({ a: bl.st[a], b: bl.st[b] }); } } idx.push(ix); }
    per.push({ name, w, mf, idx }); }
  return { set, per, elems, PE: prepElems(elems, o.nc ?? 12, o.nh ?? 12), o }; }
/** 基の表を持つ(当ての内側で E・c を動かすとき)*/
export function tablesX(SX, fm0, o = {}) { const nE = SX.elems.length, Rm = o.Rm ?? 5, h = o.h ?? 0.0005, n = Math.round(Rm / h), Mr = SX.elems.map(() => new Float64Array(n + 1)), Ma = SX.elems.map(() => new Float64Array(n + 1)), bad = new Uint8Array(n + 1);
  scanR(fm0, SX.PE, Object.assign({}, o, { Rm, h }), (i, R_, v1, v2) => { if (!v1) { bad[i] = 1; return; } for (let e = 0; e < nE; e++) { Mr[e][i] = v1[e]; Ma[e][i] = v2[e]; } });
  SX.tabs = { Rm, h, n, Mr, Ma, bad }; return SX; }
function blockCurves(bl, ixb, get, out, base, i) { const nb = bl.st.length, A = []; for (let a = 0; a < nb; a++) { const r = new Array(nb); for (let b = 0; b < nb; b++) r[b] = get(ixb[a][b]) + (a === b ? bl.diag[a] : 0); A.push(r); }
  const ev = nb === 1 ? [A[0][0]] : eigSym(A); for (let k = 0; k < bl.n0; k++) out[base + k].V[i] = ev[k]; return ev; }
/** 曲線(E・c を与えて)—— 対ごとに { name, w, C: {N, h, Rm, n, list} }(前の lib の curves と同じ形)*/
export function curvesX(SX, E, c, o = {}) { const { tabs } = SX, n = tabs.n, res = [];
  for (const p of SX.per) { const list = []; p.mf.blocks.forEach((bl) => { for (let k = 0; k < bl.n0; k++) list.push({ M: bl.M, k, mult: bl.mult, V: new Float64Array(n + 1) }); });
    const gap = o.gap ? p.mf.blocks.map(() => new Float64Array(n + 1)) : null;
    for (let i = 0; i <= n; i++) { let base = 0; p.mf.blocks.forEach((bl, ib) => { if (tabs.bad[i]) { for (let k = 0; k < bl.n0; k++) list[base + k].V[i] = Infinity; base += bl.n0; return; }
      const ev = blockCurves(bl, p.idx[ib], (e) => E * tabs.Mr[e][i] + c * tabs.Ma[e][i], list, base, i); if (gap && ev.length > bl.n0) gap[ib][i] = ev[bl.n0] - ev[bl.n0 - 1]; base += bl.n0; }); }
    res.push({ name: p.name, w: p.w, C: { N: p.mf.N0, h: tabs.h, Rm: tabs.Rm, n, list }, gap }); }
  return res; }
/** 表を持たずに、決まった E・c で曲線を数える(基底を広げた版 —— 表が大きいとき)*/
export function curvesDirect(SX, fm0, E, c, o = {}) { const Rm = o.Rm ?? 5, h = o.h ?? 0.0005, n = Math.round(Rm / h), res = SX.per.map((p) => { const list = []; p.mf.blocks.forEach((bl) => { for (let k = 0; k < bl.n0; k++) list.push({ M: bl.M, k, mult: bl.mult, V: new Float64Array(n + 1) }); }); return { name: p.name, w: p.w, C: { N: p.mf.N0, h, Rm, n, list } }; });
  scanR(fm0, SX.PE, Object.assign({}, o, { Rm, h }), (i, R_, v1, v2) => { SX.per.forEach((p, ip) => { let base = 0; p.mf.blocks.forEach((bl, ib) => { if (!v1) { for (let k = 0; k < bl.n0; k++) res[ip].C.list[base + k].V[i] = Infinity; } else blockCurves(bl, p.idx[ib], (e) => E * v1[e] + c * v2[e], res[ip].C.list, base, i); base += bl.n0; }); }); });
  return res; }

/* ───────── B ───────── */
/** 対ごとの B の部分(器の体積 —— 尾を除く)。CX = curvesX の返り。Ts の列 */
export function phaseX(Ts, CX, kmax) { const rows = Ts.map(() => ({ dQ: 0, Bphase: 0, Bcl: 0, pairs: {} })), info = {};
  for (const p of CX) { const CP = p.C.list.map((cv) => K.curvePhase(cv.V, p.C.h, p.C.Rm, kmax));
    info[p.name] = p.C.list.map((cv, i) => ({ M: cv.M, k: cv.k, mult: cv.mult, nb: CP[i].nb, EminK: CP[i].Emin * F.UNITS.tau, ...K.curveMin(cv.V, p.C.h, p.C.n) }));
    Ts.forEach((T, t) => { const q = K.pairQ(T, p.C, CP, 'boltz'); rows[t].dQ += p.w * q.dQ; rows[t].Bphase += p.w * q.Bphase; rows[t].Bcl += p.w * q.Bcl; rows[t].pairs[p.name] = { Bphase: q.Bphase, Bcl: q.Bcl, dQ: q.dQ }; }); }
  return { rows, info }; }
export function clX(T, CX) { let s = 0; const per = {}; for (const p of CX) { const b = K.pairCl(T, p.C); per[p.name] = b; s += p.w * b; } return { cl: s, per }; }
