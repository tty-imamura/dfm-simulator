// w358bp: 通常の水素とパラ水素の押しの外れを、最も低い回転の組の中で、全体の角運動量 J を持つ基底の結合した動径の式を解いて数える口(道 D3)。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bo-rot2.mjs・lib-w358bk-rotlevel.mjs・lib-w358bj-hroute.mjs・lib-w358bh-quantum.mjs)を import して口を借り、本文は変えない。
//
// ■ 式の 1 枚(走行の前に書いた —— 導き直した形)
// (W) 実効の行列: 前の lib の広げた基底(パラ j 0, 2/オルト j 1, 3)で、R ごと・線を軸にした回りの量子数 Ω の塊ごとに H(R) = E_rot + u を対角にし、
//     下から n₀ 本の固有の値 ε_k と固有の向き v_k を取る。v_k を最も低い組の n₀ 個の状態へ射影した行列 P(n₀×n₀)を、対称に直交に直して
//     Ṽ = P (PᵀP)^{−1/2}、W_Ω(R) = Ṽ diag(ε) Ṽᵀ(n₀×n₀ —— 最も低い組の中の行列)。W_Ω を対角にすると ε_k(前の lib の曲線)に戻る。
//     向きに依らない u では P = 単位 → W = u·単位。Ω < 0 の塊は、状態 (m₁, m₂) → (−m₁, −m₂) の映しで W_{−Ω} = W_Ω(Θ_{j,−m} = (−1)^m Θ_{jm} の
//     積の符号は (−1)^{2Ω} = 1)。
// (J) 全体の角運動量の基底: 対の内部 |j₁⁰ m₁ j₂⁰ m₂⟩(線を軸に)を j₁₂ に組み、相対の運動の l と J に組む:
//       ⟨(j₁₂ l) J | m₁ m₂; Ω⟩ = ⟨j₁⁰ m₁ j₂⁰ m₂ | j₁₂ Ω⟩ ⟨j₁₂ Ω l 0 | J Ω⟩ √((2l+1)/(2J+1))(|Ω| ≤ J —— 直交の行列 U^J)。
//     u は線のまわりの回しで変わらず、線を軸にした状態の上で J に依らない → 線に固定しない基底の行列 V^J = U^J W U^Jᵀ。
//     遠心の項 l(l+1)/R² は、この基底で対角。結合した動径の式: F″ = [L(L+1)/R² + V^J/A − k²] F(A = ħ²/(2μ)・μ = m_{H₂}/2)。
//     塊は偶奇 (−1)^l で分かれる(パラ–オルト: l = J ± 1 と J・オルト–オルト: l = J, J ± 2 と J ± 1)。
//     線が回ることで曲線どうしが混ざる効きは、U^J が R に依らない回しであることと、遠心の項が曲線の基底で対角でないことから入る。
// (S) 解き方: 前の lib の 1 本の位相の口と同じ置き方(芯の奥の始め・刻み・R_m でリッカチ・ベッセルに合わせる)を、行列のヌメロフで。
//     列は時々直交に直す(正の対角の三角で —— 行列式の符号は替わらない)。K = −B A^{−1}(Ψ = Ĵ A + Ŷ B を R_m − h と R_m で)。
//     固有の位相の和 Σδ = Σ atan κ_i + π[det A < 0](2π を法として)。2π の整数倍は、行列のプリューファーの位相
//       Φ(R) = π·(det Ψ の零の数) + Σ_j arg(y_j/k + i)(y_j は Ψ′Ψ^{−1} の固有の値)と、自由な解の Φ の差で決める(差の外れを記録)。
//     S = (1 + iK)(1 − iK)^{−1}(ユニタリと対称からの外れを記録)。
// (B) B: 区別できる粒の位相の和を J と塊で: B_対 = −2^{1/2} λ³ (1/n) Σ_J (2J+1) Σ_塊 [Σ_束縛 (e^{−βE_b} − 1) + (2βA/π)∫ k Σδ e^{−βAk²} dk] + R_m の外の古典の尾。
//     n = (2j₁⁰+1)(2j₂⁰+1)(パラ–パラ 1・パラ–オルト 3・オルト–オルト 9)。結合が無い極限(V^J が対角で、どの通り道も同じ u)では
//     (1/n) Σ_J (2J+1) Σ_{j₁₂, l} δ_l = Σ_l (2l+1) δ_l(Σ_{j₁₂} Σ_J (2J+1) = n(2l+1))—— 1 本の曲線の B に戻る(数え方の定数 1/n)。
//     打ち切り: k ごとに l ≤ l_max(k)(前の lib と同じ式)の通り道だけを入れ、J は l_max + j₁₂ の上の端まで。
//     束縛の状態: 行列のヌメロフで、det Ψ の零の数 + R_m での「内の解の比 − 減る解の比」の正の固有の値の数を数え(状態の数 N(E))、κ で二分する。
//     古典の部分(当ての内側)は、曲線の古典(1/n)Tr e^{−W/T} と同じ(W の固有の値 = 曲線)。
// ■ 落としているもの(数えない)
//   (b′) 実効の行列が R で変わることから来る、離れた準位との動径の結び(最も低い組の外への移り)(c) 同じ粒の入れ替え(核のスピンの数え分け)
//   (d) j 2・3 の準位に居る分子(熱の重み)(e) 分子の伸び縮み(f) 基底の打ち切り(j 4・5 より上・l > l_max の通り道)
export const LIB_VERSION = 'w358bp-cc-lib-1';
import * as X from './lib-w358bo-rot2.mjs';
const { K, J, L, Q, F, V, toT } = X;
export { X, K, J, L, Q, F, V, toT };
export const A_H = Q.Q0 / J.mH2; // ħ²/(2μ)(τ ℓ²)

/* ───────── 小さな行列(行の順・Float64Array)───────── */
export function inv(Mx, n) { const a = Float64Array.from(Mx), b = new Float64Array(n * n); for (let i = 0; i < n; i++) b[i * n + i] = 1;
  for (let c = 0; c < n; c++) { let p = c, mx = Math.abs(a[c * n + c]); for (let r = c + 1; r < n; r++) { const v = Math.abs(a[r * n + c]); if (v > mx) { mx = v; p = r; } }
    if (p !== c) for (let j = 0; j < n; j++) { let t = a[c * n + j]; a[c * n + j] = a[p * n + j]; a[p * n + j] = t; t = b[c * n + j]; b[c * n + j] = b[p * n + j]; b[p * n + j] = t; }
    const d = a[c * n + c]; if (d === 0) return null; const id = 1 / d; for (let j = 0; j < n; j++) { a[c * n + j] *= id; b[c * n + j] *= id; }
    for (let r = 0; r < n; r++) { if (r === c) continue; const f = a[r * n + c]; if (f === 0) continue; for (let j = 0; j < n; j++) { a[r * n + j] -= f * a[c * n + j]; b[r * n + j] -= f * b[c * n + j]; } } }
  return b; }
export function detSign(Mx, n) { const a = Float64Array.from(Mx); let s = 1;
  for (let c = 0; c < n; c++) { let p = c, mx = Math.abs(a[c * n + c]); for (let r = c + 1; r < n; r++) { const v = Math.abs(a[r * n + c]); if (v > mx) { mx = v; p = r; } }
    if (mx === 0) return 0; if (p !== c) { s = -s; for (let j = 0; j < n; j++) { const t = a[c * n + j]; a[c * n + j] = a[p * n + j]; a[p * n + j] = t; } }
    const d = a[c * n + c]; if (d < 0) s = -s; for (let r = c + 1; r < n; r++) { const f = a[r * n + c] / d; if (f === 0) continue; for (let j = c; j < n; j++) a[r * n + j] -= f * a[c * n + j]; } }
  return s; }
export function mul(Am, Bm, n) { const C = new Float64Array(n * n); for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const a = Am[i * n + k]; if (a === 0) continue; for (let j = 0; j < n; j++) C[i * n + j] += a * Bm[k * n + j]; } return C; }
const toRows = (Mx, n) => Array.from({ length: n }, (_, i) => Array.from(Mx.subarray(i * n, i * n + n)));
export function eigSymV(Mx, n) { if (n === 1) return { val: [Mx[0]], vec: [[1]] }; return K.jacobi(toRows(Mx, n)); }

/* ───────── クレブシュ–ゴルダン(対数の階乗)───────── */
const LF = new Float64Array(1200); for (let i = 2; i < 1200; i++) LF[i] = LF[i - 1] + Math.log(i);
export function cg(j1, m1, j2, m2, j, m) { if (m1 + m2 !== m || Math.abs(m1) > j1 || Math.abs(m2) > j2 || Math.abs(m) > j || j < Math.abs(j1 - j2) || j > j1 + j2) return 0;
  const pre = 0.5 * (Math.log(2 * j + 1) + LF[j1 + j2 - j] + LF[j1 - j2 + j] + LF[-j1 + j2 + j] - LF[j1 + j2 + j + 1] + LF[j1 + m1] + LF[j1 - m1] + LF[j2 + m2] + LF[j2 - m2] + LF[j + m] + LF[j - m]);
  let s = 0; for (let k = 0; k <= j1 + j2 - j; k++) { const a = [k, j1 + j2 - j - k, j1 - m1 - k, j2 + m2 - k, j - j2 + m1 + k, j - j1 - m2 + k]; if (a.some((x) => x < 0)) continue; s += (k % 2 ? -1 : 1) * Math.exp(pre - a.reduce((t, x) => t + LF[x], 0)); }
  return s; }

/* ───────── (W) 実効の行列 ───────── */
/** pair 1 つの実効の行列の表。o.s: 向きに依る部分の倍率(零試験 z4)。返す: Ω ≥ 0 の塊ごとの W の表(要素 i ≤ j)・曲線(前の lib の形)・下と上の曲線 */
export function effW(set, P, nm, o = {}) { const fm0 = J.mkForm(P.kind, 1, 1, P.nu), SX = X.tablesX(X.setupsX(set, fm0, { nc: o.nc ?? 12, nh: o.nh ?? 12, names: [nm] }), fm0, { Rm: 5, h: o.h ?? 0.0005, Rmin: 0.4, uFn: o.uFn });
  const p = SX.per[0], tabs = SX.tabs, n = tabs.n, s = o.s ?? 1, Ee = o.uFn ? 1 : P.E, ce = o.uFn ? 0 : P.c;
  const blocks = p.mf.blocks.map((bl) => { const n0 = bl.n0, W = []; for (let a = 0; a < n0; a++) for (let b = a; b < n0; b++) W.push(new Float64Array(n + 1));
    return { M: bl.M, mult: bl.mult, n0, states: bl.st.slice(0, n0).map((q) => ({ m1: q.m1, m2: q.m2 })), W, curves: Array.from({ length: n0 }, () => new Float64Array(n + 1)) }; });
  const ulow = new Float64Array(n + 1), uhigh = new Float64Array(n + 1); let minOv = Infinity, minOvR = 0, z3 = 0, nSwap = 0, swapMaxR = 0, swapMinV = Infinity;
  for (let i = 0; i <= n; i++) { if (tabs.bad[i]) { blocks.forEach((B) => { B.W.forEach((w) => { w[i] = Infinity; }); B.curves.forEach((c) => { c[i] = Infinity; }); }); ulow[i] = uhigh[i] = Infinity; continue; }
    // ū(R)(向きで均した u = 最も低い組の対角の平均)—— 倍率 s のときだけ使う
    let ubar = 0; if (s !== 1) { let cnt = 0; p.mf.blocks.forEach((bl, ib) => { for (let a = 0; a < bl.n0; a++) { const e = p.idx[ib][a][a]; ubar += bl.mult * (Ee * tabs.Mr[e][i] + ce * tabs.Ma[e][i]); cnt += bl.mult; } }); ubar /= cnt; }
    let lo = Infinity, hi = -Infinity;
    p.mf.blocks.forEach((bl, ib) => { const nb = bl.st.length, H = new Float64Array(nb * nb);
      for (let a = 0; a < nb; a++) for (let b = 0; b < nb; b++) { const e = p.idx[ib][a][b], v = Ee * tabs.Mr[e][i] + ce * tabs.Ma[e][i]; H[a * nb + b] = (a === b ? bl.diag[a] + ubar + s * (v - ubar) : s * v); }
      const r0_ = eigSymV(H, nb), n0 = bl.n0, B = blocks[ib], Pm = new Float64Array(n0 * n0);
      // 下から n₀ 本を取る。その向きの組の最も低い組への重なり(PᵀP の最小の固有の値)が 1e-2 より小さい R(壁の奥で、対称の違う状態が真に交わった所)では、
      // 最も低い組への重みが大きい n₀ 本を取る(数を数えて記録する —— 曲線は前の lib の「下から n₀ 本」と違う所)
      let sel = Array.from({ length: n0 }, (_, k) => k); const ovOf = (ix) => { const Pq = new Float64Array(n0 * n0); for (let a = 0; a < n0; a++) for (let k = 0; k < n0; k++) Pq[a * n0 + k] = r0_.vec[ix[k]][a]; const Sq = new Float64Array(n0 * n0); for (let a = 0; a < n0; a++) for (let b = 0; b < n0; b++) { let t = 0; for (let q = 0; q < n0; q++) t += Pq[q * n0 + a] * Pq[q * n0 + b]; Sq[a * n0 + b] = t; } return Math.min(...eigSymV(Sq, n0).val); };
      let swapped = false; if (n0 < nb && ovOf(sel) < 1e-2) { const wv = r0_.vec.map((v, k) => [k, v.slice(0, n0).reduce((t, x) => t + x * x, 0)]).sort((x, y) => y[1] - x[1]).slice(0, n0).map((x) => x[0]).sort((x, y) => x - y); sel = wv; swapped = true; nSwap++; swapMaxR = Math.max(swapMaxR, i * tabs.h); swapMinV = Math.min(swapMinV, r0_.val[0]); }
      const r = { val: sel.map((k) => r0_.val[k]), vec: sel.map((k) => r0_.vec[k]) };
      for (let a = 0; a < n0; a++) for (let k = 0; k < n0; k++) Pm[a * n0 + k] = r.vec[k][a];
      // 対称に直交に直す
      const S = new Float64Array(n0 * n0); for (let a = 0; a < n0; a++) for (let b = 0; b < n0; b++) { let t = 0; for (let q = 0; q < n0; q++) t += Pm[q * n0 + a] * Pm[q * n0 + b]; S[a * n0 + b] = t; }
      const es = eigSymV(S, n0), Sih = new Float64Array(n0 * n0); for (let k = 0; k < n0; k++) { if (es.val[k] < minOv) { minOv = es.val[k]; minOvR = i * tabs.h; } const f = 1 / Math.sqrt(es.val[k]); for (let a = 0; a < n0; a++) for (let b = 0; b < n0; b++) Sih[a * n0 + b] += f * es.vec[k][a] * es.vec[k][b]; }
      const Vt = mul(Pm, Sih, n0); let q = 0;
      for (let a = 0; a < n0; a++) for (let b = a; b < n0; b++) { let t = 0; for (let k = 0; k < n0; k++) t += Vt[a * n0 + k] * r.val[k] * Vt[b * n0 + k]; B.W[q++][i] = t; }
      for (let k = 0; k < n0; k++) { B.curves[k][i] = r.val[k]; lo = Math.min(lo, r.val[k]); hi = Math.max(hi, r.val[k]); }
      // 照らし: W の固有の値 = 曲線(z3)
      if (o.check && !swapped) { const Wm = new Float64Array(n0 * n0); q = 0; for (let a = 0; a < n0; a++) for (let b = a; b < n0; b++) { Wm[a * n0 + b] = Wm[b * n0 + a] = B.W[q++][i]; } const ew = eigSymV(Wm, n0).val; for (let k = 0; k < n0; k++) z3 = Math.max(z3, Math.abs(ew[k] - r.val[k]) / Math.max(1, Math.abs(r.val[k]))); }
    });
    ulow[i] = lo; uhigh[i] = hi; }
  // 曲線を前の lib の形に(CX —— 対 1 つ)
  const list = []; blocks.forEach((B) => B.curves.forEach((V_, k) => list.push({ M: B.M, k, mult: B.mult, V: V_ })));
  const CX = [{ name: nm, w: 1, C: { N: p.mf.N0, h: tabs.h, Rm: tabs.Rm, n, list } }];
  return { set, nm, j01: p.mf.j01, j02: p.mf.j02, N0: p.mf.N0, h: tabs.h, Rm: tabs.Rm, n, blocks, ulow, uhigh, CX, minOv, minOvR, z3, swap: { n: nSwap, maxR: swapMaxR, minVK: swapMinV * F.UNITS.tau }, SX: o.keepSX ? SX : null }; }

/* ───────── (J) 全体の角運動量の塊 ───────── */
/** J と l の上の端 lcut から、偶奇の塊の列: { ls, n, C: [{q, M: Float64Array(n·n)}] }(q は実効の行列の要素の番号: 塊 ib・要素 iq)*/
export function jBlocks(EW, Jt, lcut) { const j1 = EW.j01, j2 = EW.j02, sf = [];
  for (let j12 = Math.abs(j1 - j2); j12 <= j1 + j2; j12++) for (let l = Math.abs(Jt - j12); l <= Jt + j12; l++) if (l <= lcut) sf.push({ j12, l });
  // 線を軸にした状態(全部の Ω)と、実効の行列の要素への写し
  const bf = []; EW.blocks.forEach((B, ib) => B.states.forEach((st, a) => { bf.push({ m1: st.m1, m2: st.m2, Om: B.M, ib, a }); if (B.M > 0) bf.push({ m1: -st.m1, m2: -st.m2, Om: -B.M, ib, a }); }));
  const bfJ = bf.filter((s) => Math.abs(s.Om) <= Jt), nb = bfJ.length;
  const U = sf.map((c) => bfJ.map((s) => cg(j1, s.m1, j2, s.m2, c.j12, s.Om) * cg(c.j12, s.Om, c.l, 0, Jt, s.Om) * Math.sqrt((2 * c.l + 1) / (2 * Jt + 1))));
  const qIndex = (ib, a, b) => { const n0 = EW.blocks[ib].n0, x = Math.min(a, b), y = Math.max(a, b); let q = 0; for (let i = 0; i < x; i++) q += n0 - i; return q + (y - x); };
  const out = []; let cross = 0, orth = 0;
  for (let a = 0; a < sf.length; a++) for (let b = 0; b < sf.length; b++) { let t = 0; for (let s = 0; s < nb; s++) t += U[a][s] * U[b][s]; if (sf.length === nb) orth = Math.max(orth, Math.abs(t - (a === b ? 1 : 0))); }
  for (const par of [0, 1]) { const ch = sf.map((c, i) => [c, i]).filter(([c]) => ((c.l - Jt) % 2 + 2) % 2 === par); if (!ch.length) continue; const n = ch.length, Cmap = new Map();
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const ua = U[ch[a][1]], ub = U[ch[b][1]];
      for (let s = 0; s < nb; s++) { if (ua[s] === 0) continue; for (let t = 0; t < nb; t++) { if (bfJ[t].Om !== bfJ[s].Om || ub[t] === 0) continue; const key = bfJ[s].ib + ':' + qIndex(bfJ[s].ib, bfJ[s].a, bfJ[t].a);
        if (!Cmap.has(key)) Cmap.set(key, { ib: bfJ[s].ib, q: qIndex(bfJ[s].ib, bfJ[s].a, bfJ[t].a), M: new Float64Array(n * n) }); Cmap.get(key).M[a * n + b] += ua[s] * ub[t]; } } }
    out.push({ par, ls: ch.map(([c]) => c.l), j12s: ch.map(([c]) => c.j12), n, C: [...Cmap.values()] }); }
  // 偶奇をまたぐ要素の大きさは R の 1 点で(下の vCross —— 見る所)
  return { blocks: out, orth, nsf: sf.length, nbf: nb, sf, U, bfJ }; }
/** 偶奇をまたぐ V^J の要素の最大(R の 1 点)*/
export function vCross(EW, JB, i) { const { sf, U, bfJ } = JB; let mx = 0, sc = 0;
  const w = (s, t) => { const B = EW.blocks[bfJ[s].ib], a = bfJ[s].a, b = bfJ[t].a, x = Math.min(a, b), y = Math.max(a, b); let q = 0; for (let k = 0; k < x; k++) q += B.n0 - k; return B.W[q + y - x][i]; };
  for (let a = 0; a < sf.length; a++) for (let b = 0; b < sf.length; b++) { let t = 0; for (let s = 0; s < bfJ.length; s++) for (let u = 0; u < bfJ.length; u++) if (bfJ[s].Om === bfJ[u].Om) t += U[a][s] * U[b][u] * w(s, u); if (((sf[a].l - sf[b].l) % 2 + 2) % 2) mx = Math.max(mx, Math.abs(t)); else sc = Math.max(sc, Math.abs(t)); }
  return { cross: mx, scale: sc }; }

/* ───────── (S) 結合した動径の式 ───────── */
function interp(tab, h, r, Rm = 5) { if (!(r < Rm)) return 0; const x = r / h, i = Math.floor(x), f = x - i, a = tab[i], b = tab[i + 1]; return !Number.isFinite(a) || !Number.isFinite(b) ? Infinity : a * (1 - f) + b * f; }
function thetaJ(Jl, Yl, x, l) { const nu = l + 0.5, base = Math.atan2(Jl, -Yl); let est; if (x > nu) { const s = Math.sqrt(x * x - nu * nu); est = s - nu * Math.acos(nu / x) + Math.PI / 4; } else est = 0; const m = Math.round((est - base) / (2 * Math.PI)); return base + 2 * Math.PI * m; }
/** 塊の V(r)/A + L/r² − e(行列 n×n)。返す false: 無限 */
function fillW(EW, blk, r, e, out) { const n = blk.n, nn = n * n, Ar = A_H, h = EW.h; out.fill(0);
  if (!blk._t) { blk._t = blk.C.map((c) => EW.blocks[c.ib].W[c.q]); blk._ll = blk.ls.map((l) => l * (l + 1)); }
  const ok = r < EW.Rm, x = r / h, i = Math.floor(x), f = x - i;
  for (let q = 0; q < blk.C.length; q++) { let v = 0; if (ok) { const t = blk._t[q], a = t[i], b = t[i + 1]; if (!Number.isFinite(a) || !Number.isFinite(b)) return false; v = (a * (1 - f) + b * f) / Ar; } if (v === 0) continue; const M = blk.C[q].M; for (let j = 0; j < nn; j++) out[j] += M[j] * v; }
  const ir2 = 1 / (r * r); for (let a = 0; a < n; a++) out[a * n + a] += blk._ll[a] * ir2 - e; return true; }
/** 置いた場所での逆(ガウス–ジョルダン・部分の軸選び)。a は壊す */
function invIn(a, b, n) { b.fill(0); for (let i = 0; i < n; i++) b[i * n + i] = 1;
  for (let c = 0; c < n; c++) { let p = c, mx = Math.abs(a[c * n + c]); for (let r = c + 1; r < n; r++) { const v = Math.abs(a[r * n + c]); if (v > mx) { mx = v; p = r; } }
    if (p !== c) for (let j = 0; j < n; j++) { let t = a[c * n + j]; a[c * n + j] = a[p * n + j]; a[p * n + j] = t; t = b[c * n + j]; b[c * n + j] = b[p * n + j]; b[p * n + j] = t; }
    const d = a[c * n + c]; if (d === 0) return false; const id = 1 / d; for (let j = 0; j < n; j++) { a[c * n + j] *= id; b[c * n + j] *= id; }
    for (let r = 0; r < n; r++) { if (r === c) continue; const fct = a[r * n + c]; if (fct === 0) continue; for (let j = 0; j < n; j++) { a[r * n + j] -= fct * a[c * n + j]; b[r * n + j] -= fct * b[c * n + j]; } } }
  return true; }
function detSignIn(a, n) { let s = 1; for (let c = 0; c < n; c++) { let p = c, mx = Math.abs(a[c * n + c]); for (let r = c + 1; r < n; r++) { const v = Math.abs(a[r * n + c]); if (v > mx) { mx = v; p = r; } }
    if (mx === 0) return 0; if (p !== c) { s = -s; for (let j = c; j < n; j++) { const t = a[c * n + j]; a[c * n + j] = a[p * n + j]; a[p * n + j] = t; } }
    const d = a[c * n + c]; if (d < 0) s = -s; for (let r = c + 1; r < n; r++) { const fct = a[r * n + c] / d; if (fct === 0) continue; for (let j = c; j < n; j++) a[r * n + j] -= fct * a[c * n + j]; } } return s; }
/** 対称の行列の負の固有の値の数(LDLᵀ の軸の符号 —— シルベスターの慣性。軸が 0 に近いときは固有の値で)*/
function nNeg(a, n, tmp) { tmp.set(a); let c = 0; for (let k = 0; k < n; k++) { const d = tmp[k * n + k]; if (!(Math.abs(d) > 1e-280)) { const ev = eigSymV(a, n).val; return ev.filter((v) => v < 0).length; } if (d < 0) c++;
    for (let i = k + 1; i < n; i++) { const f = tmp[i * n + k] / d; if (f === 0) continue; for (let j = k + 1; j < n; j++) tmp[i * n + j] -= f * tmp[k * n + j]; } } return c; }
/** 比のヌメロフ(行列 —— R_i = F_{i+1}F_i^{−1} = U_i − R_{i−1}^{−1}・U_i = 12(I − T_i)^{−1} − 10I・F = (I − T)Ψ)で r0 から rc まで。
 *  返す: G = Ψ(rc − h)Ψ(rc)^{−1}・det Ψ の零の数(R_i の負の固有の値の数の和 —— 重なった零も数える)*/
function propagate(EW, blk, e, r0, h, nst, o = {}) { const n = blk.n, nn = n * n, hh = h * h / 12, W = new Float64Array(nn), IT = new Float64Array(nn), Tmp = new Float64Array(nn);
  const Gc = new Float64Array(nn), Gl = new Float64Array(nn), Rr = new Float64Array(nn), Ri = new Float64Array(nn);
  const Gof = (r, out) => { if (!fillW(EW, blk, r, e, W)) return false; for (let j = 0; j < nn; j++) IT[j] = -hh * W[j]; for (let a = 0; a < n; a++) IT[a * n + a] += 1; return invIn(IT, out, n); };
  let zeros = 0; Ri.fill(0); // R_0^{−1} = F_0 F_1^{−1} = 0
  for (let i = 1; i < nst; i++) { if (!Gof(r0 + i * h, Gc)) return null;
    for (let j = 0; j < nn; j++) Rr[j] = 12 * Gc[j] - Ri[j]; for (let a = 0; a < n; a++) Rr[a * n + a] -= 10;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const t = 0.5 * (Rr[a * n + b] + Rr[b * n + a]); Rr[a * n + b] = Rr[b * n + a] = t; }
    zeros += n === 1 ? (Rr[0] <= 0 ? 1 : 0) : nNeg(Rr, n, Tmp); Gl.set(Gc); Tmp.set(Rr); if (!invIn(Tmp, Ri, n)) return null; }
  // G = Ψ_{n−1}Ψ_n^{−1} = (I − T_{n−1})^{−1} R_{n−1}^{−1} (I − T_n)
  if (!fillW(EW, blk, r0 + nst * h, e, W)) return null; const ITn = new Float64Array(nn); for (let j = 0; j < nn; j++) ITn[j] = -hh * W[j]; for (let a = 0; a < n; a++) ITn[a * n + a] += 1;
  return { G: mul(mul(Gl, Ri, n), ITn, n), zeros }; }
/** r0・刻み(前の lib の 1 本の位相の口と同じ置き方 —— 低い曲線と最小の l で芯の奥・高い曲線と最大の l で安定)*/
function startGrid(EW, blk, k2, o) { const rc = EW.Rm, Ar = A_H, lmin = Math.min(...blk.ls), lmax = Math.max(...blk.ls), llo = lmin * (lmin + 1), lhi = lmax * (lmax + 1);
  const Vlo = (r) => llo / (r * r) + interp(EW.ulow, EW.h, r) / Ar - k2, Vhi = (r) => lhi / (r * r) + interp(EW.uhigh, EW.h, r) / Ar - k2;
  let rt = 0.02; { const dr = 0.002; while (rt < rc && Vlo(rt) > 0) rt += dr; rt = Math.min(rt, rc); }
  let r0 = rt, acc = 0; { const dr = 0.002, rFloor = lmin === 0 ? 1e-9 : 0.02; while (r0 > rFloor && acc < (o.decay ?? 25)) { const v = Vlo(r0); acc += Math.sqrt(Math.max(0, v)) * dr; r0 -= dr; } r0 = Math.max(r0, rFloor); }
  const kloc = Math.sqrt(Math.max(k2 + EW.uMinOver, 1e-6)), h0 = Math.min(o.hmax ?? 0.004, (o.kh ?? 0.08) / kloc);
  let moved = 0; while (h0 * h0 * Vhi(r0) / 12 > 0.3 && r0 < rt) { r0 += 0.0005; moved++; }
  const nst = Math.max(50, Math.ceil((rc - r0) / h0)), h = (rc - r0) / nst; return { r0, h, nst, acc, moved }; }
export function prepEW(EW) { let um = 0; for (let r = 0.5; r < EW.Rm; r += 0.001) um = Math.min(um, interp(EW.ulow, EW.h, r)); EW.uMin = um; EW.uMinOver = -um / A_H; return EW; }
/** 1 つの (k, J の塊) の固有の位相の和 */
export function solveBlock(EW, blk, k, o = {}) { const n = blk.n, rc = EW.Rm, k2 = k * k, g = startGrid(EW, blk, k2, o), pr = propagate(EW, blk, k2, g.r0, g.h, g.nst, o); if (!pr) return null;
  const lm = Math.max(...blk.ls), x1 = k * (rc - g.h), x2 = k * rc, b1 = Q.ricBessel(x1, lm), b2 = Q.ricBessel(x2, lm), Am = new Float64Array(n * n), Bm = new Float64Array(n * n);
  for (let a = 0; a < n; a++) { const l = blk.ls[a], J1 = b1.J[l], Y1 = b1.Y[l], J2 = b2.J[l], Y2 = b2.Y[l], den = J1 * Y2 - J2 * Y1;
    for (let c = 0; c < n; c++) { const p1 = pr.G[a * n + c], p2 = a === c ? 1 : 0; Am[a * n + c] = (p1 * Y2 - p2 * Y1) / den; Bm[a * n + c] = (J1 * p2 - J2 * p1) / den; } }
  const Ai = inv(Am, n); const Kr = mul(Bm, Ai, n); for (let j = 0; j < n * n; j++) Kr[j] = -Kr[j];
  let asym = 0, ksc = 0; const Ks = new Float64Array(n * n); for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { Ks[a * n + b] = 0.5 * (Kr[a * n + b] + Kr[b * n + a]); asym = Math.max(asym, Math.abs(Kr[a * n + b] - Kr[b * n + a])); ksc = Math.max(ksc, Math.abs(Kr[a * n + b])); }
  const ek = eigSymV(Ks, n).val; let S2 = 0; for (const v of ek) S2 += Math.atan(v); if (detSign(Am, n) * (pr.zeros % 2 ? -1 : 1) < 0) S2 += Math.PI; // det A の符号 = det A(Ψ(rc) = I の規格)× det Ψ(rc) の符号 (−1)^零の数
  // プリューファーの位相(枝を決める)
  const dJ = (B, l, x) => (l === 0 ? -B.Y[0] : B.J[l - 1] - l * B.J[l] / x), dY = (B, l, x) => (l === 0 ? B.J[0] : B.Y[l - 1] - l * B.Y[l] / x);
  const Pd = new Float64Array(n * n), P2 = new Float64Array(n * n); let free = 0;
  for (let a = 0; a < n; a++) { const l = blk.ls[a], Jl = b2.J[l], Yl = b2.Y[l], Jd = dJ(b2, l, x2), Yd = dY(b2, l, x2);
    for (let c = 0; c < n; c++) { P2[a * n + c] = Jl * Am[a * n + c] + Yl * Bm[a * n + c]; Pd[a * n + c] = k * (Jd * Am[a * n + c] + Yd * Bm[a * n + c]); }
    const th = thetaJ(Jl, Yl, x2, l), nJ = Math.floor(th / Math.PI + 1e-12); free += Math.PI * nJ + Math.atan2(Math.abs(Jl), Math.sign(Jl) * Jd); }
  const P2i = inv(P2, n), Ym = mul(Pd, P2i, n); for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const t = 0.5 * (Ym[a * n + b] + Ym[b * n + a]); Ym[a * n + b] = Ym[b * n + a] = t; }
  const ey = eigSymV(Ym, n).val; let Phi = Math.PI * pr.zeros; for (const y of ey) Phi += Math.atan2(1, y / k);
  const est = Phi - free, m = Math.round((est - S2) / (2 * Math.PI)), sum = S2 + 2 * Math.PI * m;
  const res = { sum, dev: est - sum, asym: asym / Math.max(1, ksc), zeros: pr.zeros, r0: g.r0, h: g.h, acc: g.acc, moved: g.moved };
  if (o.S) { // S = (1 + iK)(1 − iK)^{−1}(K は対称に直す前の数)—— ユニタリと対称からの外れ
    const n2 = 2 * n, Mx = new Float64Array(n2 * n2), Nx = new Float64Array(n2 * n2); // 複素数を実の 2n で
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const kk = Kr[a * n + b], d = a === b ? 1 : 0; // (1 − iK)
      Mx[a * n2 + b] = d; Mx[(a + n) * n2 + (b + n)] = d; Mx[a * n2 + (b + n)] = kk; Mx[(a + n) * n2 + b] = -kk; // [Re −Im; Im Re] with Im = −K
      Nx[a * n2 + b] = d; Nx[(a + n) * n2 + (b + n)] = d; Nx[a * n2 + (b + n)] = -kk; Nx[(a + n) * n2 + b] = kk; }
    const Sm = mul(Nx, inv(Mx, n2), n2); let un = 0, sy = 0;
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { let re = 0, im = 0; for (let c = 0; c < n; c++) { const sr = Sm[a * n2 + c], si = Sm[(a + n) * n2 + c], tr = Sm[b * n2 + c], ti = Sm[(b + n) * n2 + c]; re += sr * tr + si * ti; im += si * tr - sr * ti; }
      un = Math.max(un, Math.abs(re - (a === b ? 1 : 0)), Math.abs(im)); sy = Math.max(sy, Math.abs(Sm[a * n2 + b] - Sm[b * n2 + a]), Math.abs(Sm[(a + n) * n2 + b] - Sm[(b + n) * n2 + a])); }
    res.unitarity = un; res.symmetry = sy; }
  return res; }

/* ───────── 束縛の状態 ───────── */
function wl(l, x) { let s = 0, c = 1; for (let j = 0; j <= l; j++) { if (j > 0) c = c * (l + j) * (l - j + 1) / j; s += c * Math.pow(2 * x, -j); } return Math.exp(-x) * s; }
/** E = −A κ² より下の状態の数 */
export function countBound(EW, blk, kap, o = {}) { const n = blk.n, Rr = EW.Rm, eps = -kap * kap, lmin = Math.min(...blk.ls), llo = lmin * (lmin + 1), lmx = Math.max(...blk.ls), lhi = lmx * (lmx + 1), h0 = o.hb ?? 0.002;
  const ulo = (r) => interp(EW.ulow, EW.h, r) / A_H, Vlo = (r) => llo / (r * r) + ulo(r) - eps, Vhi = (r) => lhi / (r * r) + interp(EW.uhigh, EW.h, r) / A_H - eps;
  let r0 = 2; while (r0 > 0.05 && !(ulo(r0) > 0)) r0 -= 0.002; { let acc = 0; while (r0 > 0.05 && acc < 25) { acc += Math.sqrt(Math.max(0, Vlo(r0))) * 0.002; r0 -= 0.002; } }
  while (!Number.isFinite(Vlo(r0))) r0 += 0.002; while (h0 * h0 * Vhi(r0) / 12 > 0.3) r0 += 0.0005;
  const nst = Math.ceil((Rr - r0) / h0), hh2 = (Rr - r0) / nst, pr = propagate(EW, blk, eps, r0, hh2, nst, o); if (!pr) return null;
  const Gm = pr.G; for (let a = 0; a < n; a++) { Gm[a * n + a] -= wl(blk.ls[a], kap * (Rr - hh2)) / wl(blk.ls[a], kap * Rr); }
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const t = 0.5 * (Gm[a * n + b] + Gm[b * n + a]); Gm[a * n + b] = Gm[b * n + a] = t; }
  const ev = eigSymV(Gm, n).val; return pr.zeros + ev.filter((v) => v > 0).length; }
export function boundBlock(EW, blk, o = {}) { const kmx = o.kmax ?? Math.max(6, 1.05 * Math.sqrt(EW.uMinOver) + 0.5), k0 = o.kmin ?? 1e-8, nb = countBound(EW, blk, k0, o); const E = [];
  for (let b = 0; b < nb; b++) { let lo = k0, hi = kmx; for (let it = 0; it < 80; it++) { const m = Math.sqrt(lo * hi), c = countBound(EW, blk, m, o); if (c > b) lo = m; else hi = m; } const kb = Math.sqrt(lo * hi); E.push(-A_H * kb * kb); }
  return { n: nb, E }; }

/* ───────── 位相の表と B ───────── */
const lmaxOf = (k, rc, pad) => { const x = k * rc; return Math.floor(x + 3 * Math.cbrt(Math.max(x, 1)) + pad); };
/** 対 1 つの位相の表: k ごとの S(k) = Σ_J (2J+1) Σ_塊 Σδ と、J ごとの束縛の状態。o.ks・o.kmax・o.lpad・o.hmax・o.kh */
export function ccTable(EW, o = {}) { prepEW(EW); const rc = EW.Rm, j12max = EW.j01 + EW.j02, pad = o.lpad ?? 12, ks = o.ks ?? Q.kGrid(o.kmax ?? 40), cache = new Map(), diag = { maxDev: 0, maxAsym: 0, nSolve: 0, fails: 0, minAcc: Infinity, maxMoved: 0, maxOrth: 0 };
  const getB = (Jt, lc) => { const key = Jt + ':' + Math.min(lc, Jt + j12max); if (!cache.has(key)) { const jb = jBlocks(EW, Jt, lc); diag.maxOrth = Math.max(diag.maxOrth, jb.orth); cache.set(key, jb.blocks); } return cache.get(key); };
  const rows = [];
  for (const k of ks) { const lc = lmaxOf(k, rc, pad); let S = 0;
    for (let Jt = 0; Jt <= lc + j12max; Jt++) { for (const blk of getB(Jt, lc)) { const r = solveBlock(EW, blk, k, o); diag.nSolve++; if (!r) { diag.fails++; continue; }
        if (Math.abs(r.dev) > Math.abs(diag.maxDev)) diag.maxDev = r.dev; diag.maxAsym = Math.max(diag.maxAsym, r.asym); diag.minAcc = Math.min(diag.minAcc, r.acc); diag.maxMoved = Math.max(diag.maxMoved, r.moved); S += (2 * Jt + 1) * r.sum; } }
    rows.push({ k, lmax: 0, d: [S] }); }
  // 束縛の状態(J を 0 から、2 つ続けて無くなるまで)
  const bound = []; let none = 0; for (let Jt = 0; Jt <= 60 && none < 2; Jt++) { let any = 0; for (const blk of getB(Jt, 1e9)) { const b = boundBlock(EW, blk, o); if (b.n) { any += b.n; bound.push({ l: Jt, J: Jt, par: blk.par, ls: blk.ls, E: b.E }); } } none = any ? 0 : none + 1; }
  return { ks, rows, bound, diag, A: A_H, m: J.mH2, s: 1 }; }
export function Bcc(T, tab, N0) { return Q.Bphase(T, tab, 'boltz', tab.bound) / N0; }
