// 第359便at(前倒し —— 論文 5 の探索の第 33 ラウンドの版): **置く数を 2 つ(形の数)に —— スピンの速さの温度への依り方の指数 s と、決まりの冪 p。気体ごとの大きさ A_X と引き合いの強さ ε_X は、与えられた 2 つの的に当て直す**
//   原仮定者の文(2026-11-27)「気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する」
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」「単原子のヘリウムHeと、二原子分子の水素H_2のフィットが目標」
//   原仮定者の回答(2026-11-27)「計算が合えば良い」
//   前の枝の lib(tests/lib-w358as-spinT.mjs・tests/lib-w358ar-pairE.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (S) スピンの速さ: 前の枝の口のまま —— T_s = T_B,X (T ÷ T_B,X)^{2s}・u_X = √(8 T_s ÷ (π μ_X))(s = 1/2 は T_s = T の分岐)。回す点 T_B,X は前の枝の名目の値のまま(A_X と重なる取り決め)。
// (P) 決まりの冪 p: σ = A_X (u_X ÷ g_E)^p ln(D_s ÷ σ) の根(二分 60 回・[1e-12, D_s])。p = 1 は前の枝の 'cmE'(同じ関数 VW.sigEnc を呼ぶ —— bit で同じ)。
//     p = 0 は σ が g_E に依らない(σ = A ln(D_s ÷ σ) の根 —— A = σ₀ ÷ ln(D_s ÷ σ₀) で σ ≈ σ₀)。下の端 sLo = 0.5 σ_X(g_E = u_X)(p に依らない —— (u/u)^p = 1)・上の端 D_s。
//     g_E の測り方(対の全エネルギー)・束ねられた対(σ = D_s)は前の枝のまま。
// (G) 格子(走行の前に固定): s 1/2・0.35・1/4・0 × p 1・1/2・1/4・1/6 = 16 点。p = 1/6 と s = 0 の組は、物理化学の側の「距離の 12 乗に反比例して押し返す球」の縮み方 σ ∝ g^{−1/6} に当たる点(仮説の側の根拠ではない)。
// (F) 当て直し: 気体ごとに 2 つの数(大きさ A_X・引き合いの強さ ε_X)を、2 つの的に当てる —— 押しの外れ ÷ 密度 B(300 K) = B_的・B(T_0) = 0(T_0 = 押しが理想と同じになる温度の的)。
//     B は前の枝の引き合いの入った 2 つの粒の式(差の形: B = B_配置(σ_ref; ε) + ⟨v(σ(g_E)) − v(σ_ref)⟩ —— 同じ種の乱数を、A・ε・温度で共通に)。
//     解き方: ニュートン(始めのヤコビアンは前進差分 2%)→ ブロイデンの更新・足りなければ歩みを半分に(3 回まで)。収まり: |B(300 K) − B_的| と |B(T_0)| がともに 2e-3(器の単位)の内。
//     解く範囲(走行の前に固定): A_X は前の枝の値(κ 1.2777・A_H 1.0816)の 0.3〜3 倍・ε_X は主の列の値(0.1・0.1798)の 0〜5 倍。範囲の端に張り付いて収まらなければ「解なし」(範囲を広げない)。
//     端で止まった点の扱い(最初のヘリウムの 4 点の後・格子の残りの走行の前に足した宣言): 始めを 2 つ替えて解き直す —— (前の枝の A・主の列の ε)と(範囲の中ほど A ×1.65・ε ×2.5)。
//       3 つの始めが、どれも端で止まれば「解なし」。どれかが収まれば、その解を載せる(始めの番号を添える)。
//     (H) の収まり(格子の (H) の走行の前に足した宣言): 1e-2(器 —— B の標本の誤差 約 0.045 の 0.2 倍)。(H) の B は、同じ種の乱数でも A・ε に対して 5e-3 ほどの段の揺れを持ち、
//       2e-3 には収まらない(自分の的の零試験 ZF-H-self で見た)。時間の見張り: 1 回の B の時間から、次の歩みが tMax を越えるなら止めて途中の状態を返す。
//     解の標本の誤差: 2 つの B の標本の誤差を、ヤコビアンの逆で写す(2 つを独り立ちと見た読み)。B(T_0) の残りは、T_0 での傾きで温度に直して載せる。
//     長さと温度の単位(2.647 Å・25.29 K)・引き合いの形と届く長さ・水素の結びの長さ・質量は動かさない。
// (O) 見る所(当てに使わない —— 走行の前に固定): 粘性の温度への依り方(100・200・300・500 K の ln η の直線の傾き)と、粘性の大きさ(300 K)。
//     粘性は前の枝の 2 つの粒の出会いの式(第 1 近似・(H) は W_sym のまま)。種 41・標本 (M) 2 万・(H) 1.2 万(前の枝と同じ)。
//     「粘性から読む大きさ ÷ 押しから読む大きさ」(300 K): σ_η = √(η_硬い球(σ 1) ÷ η)(η は引き合い入り)・σ_B = (3 B₀ ÷ 2π)^{1/3}(B₀ = 引き合い 0 の B —— 同じ差の形)。
//     (H) も同じ 2 つの球の式で直径に直す(置いた読み —— 分子の形は入れない)。与えられた値からの同じ読みは、B に引き合い入りの値しか無いので、比べる列として添えるだけ。
export const LIB_VERSION = 'w358at-soft-lib-1';
import * as S from './lib-w358as-spinT.mjs';
import * as E from './lib-w358ar-pairE.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import { readFileSync } from 'node:fs';

export const S_GRID = Object.freeze([0.5, 0.35, 0.25, 0]);
export const P_GRID = Object.freeze([1, 0.5, 0.25, 1 / 6]);
export const DS = Q.DS;
/** 的と見る所(与えられた値(文献の値・未照合)—— 器の引数で差し替えられる形) */
export const TARGETS = Object.freeze({
  M: { B300: 11.8, T0: 23, eta300: 19.9, slope: 0.66 },     // cm³/mol・K・μPa·s・—
  H: { B300: 14.5, T0: 110, eta300: 8.9, slope: 0.67 },
});

/** 前の枝の主の列の数と合わせ(正本の JSON から読む) */
export function loadCtx() {
  const rd = (f) => JSON.parse(readFileSync(`tests/out/${f}.json`, 'utf8'));
  const U = rd('r6-358ap-U2-main'), F = rd('pairE-358ar-FIT-v1').fit;
  const MAIN = { s: U.sol.s, r: U.sol.r, d: U.sol.d, epsM: U.sol.epsM, epsH: U.sol.r * U.sol.epsM, TBM: U.M.TB, TBH: U.sol.TBH, ell: U.units.ell, tau: U.units.tau, vol: U.units.volCm3mol };
  const tab = P.tableH6({ form: 'r2', sig: MAIN.s, d: MAIN.d, K: 8000, nR: 480, seed: 2 });
  const TB = (k) => (k === 'H' ? MAIN.TBH : MAIN.TBM), EPS = (k) => (k === 'H' ? MAIN.epsH : MAIN.epsM), A0 = (k) => (k === 'H' ? F.AH : F.kappa), SREF = (k) => (k === 'H' ? MAIN.s : 1);
  return { MAIN, F, tab, TB, EPS, A0, SREF };
}

/** 決まりの冪 p の σ(g)。p = 1 は VW.sigEnc そのもの(前の枝と bit で同じ) */
export function sigP(g, A, u, sLo, p, Ds = DS) {
  if (p === 1) return VW.sigEnc(g, u, { Ds, A0: A, sLo });
  if (!(g > 0)) return Ds; const Ae = A * Math.pow(u / g, p);
  let lo = 1e-12, hi = Ds; for (let it = 0; it < 60; it++) { const m = 0.5 * (lo + hi); if (m - Ae * Math.log(Ds / m) > 0) hi = m; else lo = m; }
  return Math.max(sLo, 0.5 * (lo + hi));
}
export const sLoOf = (A) => 0.5 * Q.sigRef(A, DS);
/** σ(g_E) の関数(気体・温度・s・p・A) */
export function sigFnSP(C, kind, T, s, p, A) { const u = S.uSpinS(kind, T, s, C.TB(kind)), sLo = sLoOf(A); return (g) => sigP(g, A, u, sLo, p); }

/** 押しの外れ B(器の単位)—— 前の枝の差の形。o: nS・nSb・seed・eps0(引き合い 0)・boundSig */
export function Bat(C, kind, T, s, p, A, eps, o = {}) {
  const e = o.eps0 ? 0 : eps, Bm = kind === 'H' ? VW.B2H(T, C.tab, e) : P.B2M6(T, { form: 'r2', eps: e });
  const r = E.B2kinAtt(T, kind, { sFn: sigFnSP(C, kind, T, s, p, A), sRef: C.SREF(kind), eps: e, d: C.MAIN.d, nS: o.nS ?? 12000, seed: o.seed ?? 31, nSb: o.nSb ?? 60000, boundSig: o.boundSig });
  return { B: Bm + r.dB, err: r.dBerr, Bm, dBbound: r.dBbound, dEmax: r.dEmax, nGuard: r.nGuard };
}

/** 粘性(器の単位)—— 前の枝の 2 つの粒の出会いの式 */
export function etaAt(C, kind, T, s, p, A, eps, o = {}) {
  const r = S.etaKin(T, kind, { sFn: o.sFn ?? sigFnSP(C, kind, T, s, p, A), eps, d: C.MAIN.d, nS: o.nS ?? (kind === 'H' ? 12000 : 20000), seed: o.seed ?? 41 });
  return r;
}

const inv2 = (J) => { const det = J[0][0] * J[1][1] - J[0][1] * J[1][0]; return [[J[1][1] / det, -J[0][1] / det], [-J[1][0] / det, J[0][0] / det]]; };
/** 2 つの的への当て直し(A・ε)。tgt: { B300(器), T300(器), T0(器), BT0(既定 0 —— 零試験だけ自分の値を置く) }。o: x0・J0・range・nS・nSb・seed・tol・maxIt・tMax(秒 —— 越えたら途中の状態を返す) */
export function solveAE(C, kind, s, p, tgt, o = {}) {
  const t0 = Date.now(), Aref = C.A0(kind), eref = C.EPS(kind), Ar = [0.3 * Aref, 3 * Aref], er = [0, 5 * eref], tol = o.tol ?? 2e-3, maxIt = o.maxIt ?? 10, tMax = o.tMax ?? 1e9;
  const bo = { nS: o.nS, nSb: o.nSb, seed: o.seed };
  let nEval = 0; const hist = [];
  const f = (x) => { const b1 = Bat(C, kind, tgt.T300, s, p, x[0], x[1], bo), b2 = Bat(C, kind, tgt.T0, s, p, x[0], x[1], bo); nEval += 2; const v = { x: x.slice(), f: [b1.B - tgt.B300, b2.B - (tgt.BT0 ?? 0)], err: [b1.err, b2.err], B300: b1.B, BT0: b2.B }; hist.push(v); return v; };
  const nrm = (v) => Math.hypot(v[0], v[1]);
  const clampIn = (x0, dx) => { let t = 1; for (let i = 0; i < 2; i++) { const R = i === 0 ? Ar : er, xn = x0[i] + dx[i]; if (xn < R[0]) t = Math.min(t, (R[0] - x0[i]) / dx[i]); if (xn > R[1]) t = Math.min(t, (R[1] - x0[i]) / dx[i]); } return { t: Math.max(0, t), dx: dx.map((v) => v * Math.max(0, t)) }; };
  let x = (o.x0 ?? [Aref, eref]).slice(), cur = f(x), J = o.J0 ? o.J0.map((r) => r.slice()) : null, status = 'running', it = 0;
  if (!J) { const hA = 0.02 * x[0], he = 0.02 * Math.max(x[1], 0.2 * eref); const fa = f([x[0] + hA, x[1]]), fe = f([x[0], x[1] + he]);
    J = [[(fa.f[0] - cur.f[0]) / hA, (fe.f[0] - cur.f[0]) / he], [(fa.f[1] - cur.f[1]) / hA, (fe.f[1] - cur.f[1]) / he]]; }
  let atEdge = 0; const late = (k) => { const el = (Date.now() - t0) / 1000; return el + k * el / Math.max(1, nEval) > tMax; };
  while (it < maxIt) {
    if (Math.abs(cur.f[0]) < tol && Math.abs(cur.f[1]) < tol) { status = 'ok'; break; }
    if (late(3)) { status = 'paused'; break; }
    it++; const Ji = inv2(J); let dx = [-(Ji[0][0] * cur.f[0] + Ji[0][1] * cur.f[1]), -(Ji[1][0] * cur.f[0] + Ji[1][1] * cur.f[1])];
    const cl = clampIn(x, dx); dx = cl.dx; if (cl.t < 1) atEdge++; else atEdge = 0;
    if (nrm(dx) === 0) { status = 'edge'; break; }
    let nx = [x[0] + dx[0], x[1] + dx[1]], nv = f(nx), bt = 0;
    while (nrm(nv.f) > nrm(cur.f) && bt < 3 && !late(3)) { bt++; dx = dx.map((v) => 0.5 * v); nx = [x[0] + dx[0], x[1] + dx[1]]; nv = f(nx); }
    const df = [nv.f[0] - cur.f[0], nv.f[1] - cur.f[1]], Jdx = [J[0][0] * dx[0] + J[0][1] * dx[1], J[1][0] * dx[0] + J[1][1] * dx[1]], dd = dx[0] * dx[0] + dx[1] * dx[1];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) J[i][j] += (df[i] - Jdx[i]) * dx[j] / dd;
    x = nx; cur = nv;
    if (atEdge >= 3) { status = 'edge'; break; }
  }
  if (status === 'running') status = Math.abs(cur.f[0]) < tol && Math.abs(cur.f[1]) < tol ? 'ok' : 'maxIt';
  const onEdge = x[0] <= Ar[0] * 1.0001 || x[0] >= Ar[1] * 0.9999 || x[1] <= er[0] + 1e-9 || x[1] >= er[1] * 0.9999;
  if (status !== 'ok' && status !== 'paused' && onEdge) status = 'none-in-range';
  let T0res = null; if (status === 'ok' && o.slopeT !== false) { const T2 = 1.02 * tgt.T0, b3 = Bat(C, kind, T2, s, p, x[0], x[1], bo); nEval++; const sl = (b3.B - cur.BT0) / (T2 - tgt.T0);
    T0res = { slope: sl, dT: -(cur.f[1]) / sl, dTerr: cur.err[1] / Math.abs(sl) }; }
  const Ji = inv2(J), sdA = Math.hypot(Ji[0][0] * cur.err[0], Ji[0][1] * cur.err[1]), sde = Math.hypot(Ji[1][0] * cur.err[0], Ji[1][1] * cur.err[1]);
  return { kind, s, p, A: x[0], eps: x[1], Aratio: x[0] / Aref, epsRatio: x[1] / eref, sdA, sdEps: sde, f: cur.f, err: cur.err, B300: cur.B300, BT0: cur.BT0, T0res, J, it, nEval, status, onEdge, sec: (Date.now() - t0) / 1000, hist,
    range: { A: Ar, eps: er } };
}

/** 2 つの球の式で直径に直す読み: σ_η(粘性から)・σ_B(引き合い 0 の B₀ から)。m = 粒の質量(器) */
export const sigFromEta = (T, m, eta) => Math.sqrt(S.etaHS(T, m, 1) / eta);
export const sigFromB0 = (B0) => Math.cbrt(3 * B0 / (2 * Math.PI));
