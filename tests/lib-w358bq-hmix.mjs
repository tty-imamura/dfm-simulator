// w358bq: 水素の粘性(球に均した形・量子の断面積)と、ヘリウムと水素の違う種の対の項 B₁₂ を、決めた当ての数で数える口。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bo-rot2.mjs・lib-w358bk-rotlevel.mjs・lib-w358bj-hroute.mjs ほか)を import して口を借り、本文は変えない。
//   どの数にも当てない(当ての数は下の定数のまま —— 数えた数は全部「見る所」)。
//
// ■ 式の 1 枚(走行の前に書いた)
// (P) 当ての数(定数 —— 替えない): 水素 9 乗 + 6 乗の列 E 4.5510547735154745・C 3.7090685678948265/主の候補(押し返し 12 乗 + これまでの引き合い)
//     E 1.2307549814714487・ε 0.25769116034612893。ヘリウム 9 乗 + 6 乗の列 = lib-w361a-r96he の MAIN・主の候補 = lib-w360e-softgasq の MAIN_Q.M(口から読む)。
// (η) 水素の粘性: 向きで均した ū(R)(前の lib の sphereU —— 向きの乱数の表 K 8000)の位相のずれから、区別できる粒の量子の断面積で η(前の器の HETA と同じ口・
//     R_m: 主の候補 4.3・9 乗 + 6 乗の列 4・kmax は 500 K の因子 32)。傾き = 100・200・300・500 K の ln η の直線の傾き。
//     落としているもの: 向きに依る部分の粘性への効き(球に均した形で数えている)・回転の準位の移り(弾かない衝突)。
// (C) 違う種の対の力: ヘリウムの原子と、水素の端の原子 2 つの、原子どうしの力 u_HM(r) の和(前の lib の hmEval)。原子どうしの力の形は、2 つの気体と同じ形・同じ冪。
//   置き方 ア: 押し返しの強さ E_HM = √(E_He E_H)・引き合いの強さ c_HM = √(c_He c_H)。
//   置き方 イ: 300 K の正面の折り返しの距離 r_t = (E/(2T))^{1/ν} が 2 つの気体の算術平均に成る E_HM = 2T r̄_t^ν・c_HM は ア(前の lib の crossRuleP と同じ式)。
//   置き方 ウ: 同じ種の原子の対の、位置のエネルギーが 0 を横切る距離 σ_X(u_X(σ_X) = 0 の内側の根 —— 二分で数で解く)を、2 つの気体の算術平均
//     σ_HM = (σ_He + σ_H)/2 に。c_HM = √(c_He c_H)。E_HM は u_HM(σ_HM) = 0 から:
//       9 乗 + 6 乗の列: E σ^{−ν} = C σ^{−6} → E_HM = c_HM σ_HM^{ν−6}
//       主の候補: E(σ^{−ν} − r_c^{−ν}) = ε(1/σ − 1/r_c) → E_HM = c_HM (1/σ_HM − 1/r_c) ÷ (σ_HM^{−ν} − r_c^{−ν})(r_c は同じ種の対と同じ 4)
//     2 つの気体が同じ数なら、E_HM・c_HM = 同じ種の数(零試験)。
// (D2) 低い温度(50・100 K): 水素の 1 分子の回転の準位 |j m⟩(軸 = 中心を結ぶ線)で H(R) = E_rot(j) − E_rot(j⁰) + u(R; θ) を行列にし、m の塊ごとに
//     最も低い固有の値を曲線とする(ヘリウムには回転が無い)。⟨jm|u|j′m⟩ = 2π ∫dc Θ_jm(c) Θ_j′m(c) u(R; c)(c は GL 48 点)。
//     パラ: j 0, 2(m 0 の塊 —— 曲線 1 本)/オルト: j 1, 3(m 0 と ±1 —— 曲線 2 本・±1 は重なり 2)。基底を最低の組に切ると前の道 D の曲線。
//     曲線ごとに区別できる粒の位相のずれの和(質量 2μ を渡す —— B₁₂ = −(1/2)λ_μ³Σ(2l+1)ΔZ_l)+ 束縛の項 + R_m 5 の外の古典の尾(9 乗 + 6 乗の列: 2E R^{−ν} − 2C R^{−6})。
//     B₁₂ = (1/4) B_p + (3/4)(B_{o,m0} + 2B_{o,m1})/3(通常の水素の組成)。kmax は 100 K の因子 30(前の器と同じ)。
// (A) 高い温度(200・300・400・500 K): 前の lib の hmRoutes の道 A(向きを止めた形の位相のずれの和 + 回転の 1 次)をそのまま。kmax は 500 K の因子 30。
// ■ 落としているもの: 線が回ることで曲線どうしが混ざる効き・j 2・3 の準位に居る分子の熱の重み・水素の伸び縮み・基底の打ち切り(j 4・5 より上)・
//   道 A では向きを線に止めたことによる並進の直交の成分。
export const LIB_VERSION = 'w358bq-hmix-lib-1';
import * as B from './lib-w358bo-rot2.mjs';
import * as R361 from './lib-w361a-r96he.mjs';
import * as P360 from './lib-w360e-softgasq.mjs';
const { K, J, L, Q, F, V, toT } = B;
export { B, K, J, L, Q, F, V, toT };

export const PH = Object.freeze({ r6nu9: Object.freeze({ kind: 'r6', nu: 9, E: 4.5510547735154745, c: 3.7090685678948265 }), old12: Object.freeze({ kind: 'old', nu: 12, E: 1.2307549814714487, c: 0.25769116034612893 }) });
export const PM = Object.freeze({ r6nu9: Object.freeze({ kind: 'r6', nu: R361.MAIN.nu, E: R361.MAIN.E, c: R361.MAIN.C }), old12: Object.freeze({ kind: 'old', nu: P360.MAIN_Q.nu, E: P360.MAIN_Q.M.E, c: P360.MAIN_Q.M.eps }) });
export const FORMS = Object.freeze(['old12', 'r6nu9']);
export const RULES = Object.freeze(['a', 'b', 'c']);
export const RC = 4;
export const formOf = (P) => J.mkForm(P.kind, P.E, P.c, P.nu);
export const nuOf = (P) => P.nu ?? 12;

/* ───────── σ(同じ種の原子の対の u の内側の 0)───────── */
export function sigmaOf(P) { const fm = formOf(P), u = (r) => fm.uf(r)[0]; let lo = 0.2, hi = null;
  for (let r = 0.2; r < (P.kind === 'old' ? RC - 1e-6 : 10); r += 1e-3) { if (u(r) < 0) { hi = r; break; } lo = r; }
  if (hi == null || !(u(lo) > 0)) throw new Error('sigmaOf: 0 が見つからない');
  for (let i = 0; i < 200; i++) { const m = 0.5 * (lo + hi); if (u(m) > 0) lo = m; else hi = m; if (hi - lo < 1e-16) break; } return 0.5 * (lo + hi); }
/** 違う種の対の数(置き方 a = ア・b = イ・c = ウ)。2 つの気体は同じ形・同じ冪 */
export function crossRule(rule, Pm, Ph, Tturn = toT(300)) { if (Pm.kind !== Ph.kind || nuOf(Pm) !== nuOf(Ph)) throw new Error('crossRule: 形が違う');
  const nu = nuOf(Ph), c = Math.sqrt(Pm.c * Ph.c), base = { kind: Ph.kind, nu, c };
  if (rule === 'a') return Object.assign(base, { E: Math.sqrt(Pm.E * Ph.E) });
  if (rule === 'b') { const rt = (E) => Math.pow(E / (2 * Tturn), 1 / nu), rm = rt(Pm.E), rh = rt(Ph.E), r = 0.5 * (rm + rh); return Object.assign(base, { E: 2 * Tturn * Math.pow(r, nu), rt: [rm, rh, r] }); }
  if (rule === 'c') { const sm = sigmaOf(Pm), sh = sigmaOf(Ph), s = 0.5 * (sm + sh);
    const E = Ph.kind === 'r6' ? c * Math.pow(s, nu - 6) : c * (1 / s - 1 / RC) / (Math.pow(s, -nu) - Math.pow(RC, -nu)); return Object.assign(base, { E, sigma: [sm, sh, s] }); }
  throw new Error('crossRule: 置き方 ' + rule); }
/** 原子どうしの力の底(距離・深さ τ)*/
export function atomMin(P) { const fm = formOf(P); let m = Infinity, rm = 0; for (let r = 0.5; r < 3.5; r += 1e-4) { const u = fm.uf(r)[0]; if (u < m) { m = u; rm = r; } } return { rmin: rm, umin: m }; }

/* ───────── (D2) He–H₂ の曲線 ───────── */
const Erot = B.Erot;
/** set 0: パラ j 0/オルト j 1・set 1: パラ j 0, 2/オルト j 1, 3。返す: [{name, m, mult, V}](V は R の格子 i·h)。uFn(R, c) を与えると u に使う(零試験)*/
export function hmCurves(fm, set = 1, o = {}) { const Rm = o.Rm ?? 5, h = o.h ?? 0.0005, n = Math.round(Rm / h), g = K.gl(o.nc ?? 48), Rmin = o.Rmin ?? 0.4;
  const js = set === 0 ? { p: [0], o: [1] } : { p: [0, 2], o: [1, 3] }, blocks = [['p', 0, 0, 1], ['o', 1, 0, 1], ['o', 1, 1, 2]];
  const out = blocks.map(([nm, j0, m, mult]) => ({ name: nm, j0, m, mult, st: js[nm].filter((j) => j >= m), V: new Float64Array(n + 1) }));
  const W = out.map((b) => b.st.map((ja) => b.st.map((jb) => g.x.map((x, q) => 2 * Math.PI * g.w[q] * K.Theta(ja, b.m, x) * K.Theta(jb, b.m, x)))));
  const uq = new Float64Array(g.x.length);
  for (let i = 0; i <= n; i++) { const R_ = i * h; if (R_ < Rmin) { for (const b of out) b.V[i] = Infinity; continue; } let bad = false;
    for (let q = 0; q < g.x.length; q++) { uq[q] = o.uFn ? o.uFn(R_, g.x[q]) : J.hmEval(fm, Math.acos(g.x[q]), R_).u; if (!Number.isFinite(uq[q])) bad = true; }
    if (bad) { for (const b of out) b.V[i] = Infinity; continue; }
    out.forEach((b, ib) => { const ns = b.st.length, A = []; for (let a = 0; a < ns; a++) { const r = []; for (let c = 0; c < ns; c++) { let s = 0; const w = W[ib][a][c]; for (let q = 0; q < uq.length; q++) s += w[q] * uq[q]; r.push(s + (a === c ? Erot(b.st[a]) - Erot(b.j0) : 0)); } A.push(r); }
      b.V[i] = ns === 1 ? A[0][0] : B.eigSym(A)[0]; }); }
  return { h, Rm, n, list: out }; }
/** 曲線から B₁₂(cm³/mol)—— Ks の列 */
export function hmBD(fm, CV, Ks, kmaxK = 100) { const m2 = 2 * J.muHM, kmax = Math.sqrt(30 * toT(kmaxK) * m2 / Q.Q0), { h, Rm } = CV;
  const tabs = CV.list.map((b) => { const uf = K.curveUfun(b.V, h, Rm), tab = Q.phaseTable({ ufun: uf, rc: Rm }, m2, { kmax, parity: 'all' }); return { tab, bound: J.boundAll((r) => uf(r) / tab.A, Rm, tab.A) }; });
  const nb = tabs.map((t) => t.bound.reduce((s, b) => s + b.n, 0));
  return { nb, rows: Ks.map((Kk) => { const T = toT(Kk), tl = fm.kind === 'r6' ? L.tailB(T, 2 * fm.E, 2 * fm.c, Rm, 4, K.nuOf(fm)) : 0, b = tabs.map((t) => (Q.Bphase(T, t.tab, 'boltz', t.bound) + tl) * V);
    const jo = (b[1] + 2 * b[2]) / 3; return { K: Kk, para: b[0], ortho: jo, B12: 0.25 * b[0] + 0.75 * jo, curves: b }; }) }; }
/** 道 A(200〜500 K)—— 前の lib の hmRoutes の A(cm³/mol)*/
export function hmBA(fm, Ks, kmaxK = 500) { const kmax = Math.sqrt(30 * toT(kmaxK) * 2 * J.muHM / Q.Q0), r = J.hmRoutes(Ks.map(toT), fm, { kmax });
  return Ks.map((Kk, i) => ({ K: Kk, B12: r[i].A.tot * V, cl: r[i].A.cl * V, rot: r[i].A.rot * V, dQ: r[i].A.dQ * V })); }
export function curveMinOf(Vt, h, n) { return K.curveMin(Vt, h, n); }

/* ───────── (η) 水素の粘性 ───────── */
export function etaH(P, Ks = [100, 200, 300, 400, 500], o = {}) { const fm = formOf(P), Rm = o.Rm ?? (P.kind === 'old' ? 4.3 : 4), S = J.sphereU(fm, P, { Rm }), m = J.mH2, etaU = F.etaUnit('H', F.UNITS.ell, F.UNITS.tau) / Math.sqrt(2.016 / 2);
  const kmax = Math.sqrt(32 * toT(Math.max(...Ks)) / (Q.Q0 / m)), ptab = Q.phaseTable({ ufun: S.ufun, rc: S.rc }, m, { kmax, parity: 'all' });
  const rows = Ks.map((Kk) => ({ K: Kk, eta: Q.etaQ(toT(Kk), ptab, 'boltz').eta * etaU })), K4 = [100, 200, 300, 500];
  return { Rm, rows, slope: F.slopeLog(K4, K4.map((k) => rows.find((r) => r.K === k).eta)) }; }

/* ───────── 与えられた値(文献の値・未照合)───────── */
export const GIVEN = Object.freeze({
  etaH: { src: '文献の値・未照合', K: [100, 200, 300, 400, 500], v: [4.134, 6.758, 8.946, 10.919, 12.757] }, slopeH: 0.6999,
  B12: { src: '文献の値・未照合(計算値)', rows: { 50: [7.33, 0.14], 100: [14.47, 0.08], 200: [16.61, 0.05], 300: [16.59, 0.04], 400: [16.21, 0.03], 500: [15.77, 0.02] } },
});

/* ───────── (X) 回転の準位が 2 つ上の分子(水素–水素)—— 道 D2 と同じ基底(パラ j 0, 2/オルト j 1, 3)───────── */
// 目当ての組の漸近の準位 E_t の曲線: M の塊ごとに、基底の状態のうち漸近の準位が E_t より下の数 n_low を数え、固有の値の下から n_low 番めから
//   n_t 本(n_t = 目当ての組の状態の数)を取り、E_t を引く(下から数えて同じ番めを追う —— 道 D2 と同じ断熱の曲線)。
//   パラ–パラの j 0 と j 2 の組は (0,2)・(2,0) の 10 本を 1 つの組に(u がこの 2 つを混ぜる —— 区別できる 2 つの分子として平均)。
//   B_組 = (1/N_t) Σ 重なり × B_i(N_t = Σ(2j₁+1)(2j₂+1))。目当てを最低の組にすると道 D2 の曲線そのもの(零試験)。
// 熱の重み(1 次): B ≈ B_D2 + 2 x_p a₂ [x_p (B₀₂ − B₀₀) + x_o (B₂₁ − B₀₁)](a₂ = パラの中の j 2 の重み)。オルトの j 3(o₃)の項は数えない(重みだけ書く)。
export function excitedSetup(js1, js2, targets, o = {}) { const Et = Erot(targets[0][0]) + Erot(targets[0][1]); for (const t of targets) if (Math.abs(Erot(t[0]) + Erot(t[1]) - Et) > 1e-12) throw new Error('excitedSetup: 準位が揃わない');
  const isT = (s) => targets.some((t) => t[0] === s.j1 && t[1] === s.j2), Mmax = Math.max(...targets.map((t) => t[0] + t[1])), blocks = [], elems = [];
  for (let M = 0; M <= Mmax; M++) { const st = []; for (const j1 of js1) for (const j2 of js2) for (let m1 = -j1; m1 <= j1; m1++) { const m2 = M - m1; if (Math.abs(m2) <= j2) st.push({ j1, m1, j2, m2 }); }
    const nt = st.filter(isT).length; if (!nt) continue; const nlow = st.filter((s) => Erot(s.j1) + Erot(s.j2) < Et - 1e-9).length, ix = [];
    for (let a = 0; a < st.length; a++) { ix.push([]); for (let b = 0; b < st.length; b++) { if (b < a) { ix[a].push(ix[b][a]); continue; } ix[a].push(elems.length); elems.push({ a: st[a], b: st[b] }); } }
    blocks.push({ M, mult: M === 0 ? 1 : 2, st, nt, nlow, ix, diag: st.map((s) => Erot(s.j1) + Erot(s.j2) - Et) }); }
  const N = targets.reduce((s, t) => s + (2 * t[0] + 1) * (2 * t[1] + 1), 0); return { Et, N, blocks, elems, PE: B.prepElems(elems, o.nc ?? 12, o.nh ?? 12) }; }
export function excitedCurves(XS, fm0, E, c, o = {}) { const Rm = o.Rm ?? 5, h = o.h ?? 0.0005, n = Math.round(Rm / h), list = [];
  for (const bl of XS.blocks) for (let k = 0; k < bl.nt; k++) list.push({ M: bl.M, k, mult: bl.mult, V: new Float64Array(n + 1) });
  B.scanR(fm0, XS.PE, Object.assign({}, o, { Rm, h }), (i, R_, v1, v2) => { let base = 0; for (const bl of XS.blocks) { if (!v1) { for (let k = 0; k < bl.nt; k++) list[base + k].V[i] = Infinity; base += bl.nt; continue; }
      const ns = bl.st.length, A = []; for (let a = 0; a < ns; a++) { const r = new Array(ns); for (let b = 0; b < ns; b++) { const e = bl.ix[a][b]; r[b] = E * v1[e] + c * v2[e] + (a === b ? bl.diag[a] : 0); } A.push(r); }
      const ev = ns === 1 ? [A[0][0]] : B.eigSym(A); for (let k = 0; k < bl.nt; k++) list[base + k].V[i] = ev[bl.nlow + k]; base += bl.nt; } });
  return { N: XS.N, h, Rm, n, list }; }
/** 組の B(cm³/mol)—— Ks の列・kmax は kmaxK の温度から(道 D2 の器と同じ J.kmaxH)*/
export function excitedB(C, fm, Ks, kmaxK = 113.15) { const kmax = J.kmaxH(kmaxK), CP = C.list.map((cv) => K.curvePhase(cv.V, C.h, C.Rm, kmax));
  return { info: C.list.map((cv, i) => ({ M: cv.M, k: cv.k, mult: cv.mult, nb: CP[i].nb, ...K.curveMin(cv.V, C.h, C.n) })), rows: Ks.map((Kk) => { const T = toT(Kk), q = K.pairQ(T, C, CP, 'boltz'), tl = K.tailD(T, fm); return { K: Kk, B: (q.Bphase + tl) * V }; }) }; }
