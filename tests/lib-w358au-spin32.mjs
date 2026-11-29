// 第359便au(前倒し —— 論文 5 の探索の第 34 ラウンドの版): **「温度が、スピンの 3/2 乗に比例」を検証する —— 指数 s を指示の形 1/3 に固定し、気体ごとの A・ε を、与えられた値に当て直す**
//   原仮定者の指示(2026-11-28)「「温度が、スピンの3/2乗に比例」を検証する。温度とスペクトルの関係も参考にする」
//   原仮定者の文(2026-11-27)「気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する」
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」「単原子のヘリウムHeと、二原子分子の水素H_2のフィットが目標」
//   原仮定者の回答(2026-11-27)「「熱」と「温度」は測り方が違う。…」「計算が合えば良い」
//   前の枝の lib(tests/lib-w358at-soft.mjs・tests/lib-w358as-spinT.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (S) スピンの速さ: 前の枝の口のまま —— T_s = T_B,X (T ÷ T_B,X)^{2s}・u_X = √(8 T_s ÷ (π μ_X))。スピンのエネルギー ∝ u² ∝ T^{2s}。
//     指示の形「温度 ∝ スピンの 3/2 乗」を、スピン = スピンのエネルギーと読むと T ∝ E_s^{3/2} → E_s ∝ T^{2/3} → s = 1/3(指示の形から決まる数 —— 当てていない)。
//     対照の読み(走行の前に固定): s 2/3(スピン = スピンの速さ: T ∝ u^{3/2})・s 2/9(スピン = 角速度 ω で T ∝ ω^{3/2}・ω² R³ = 一定 —— 縁の速さ u = ωR ∝ ω^{1/3} ∝ T^{2/9})・s 1/2(式の線の段の主)。
//     **指数の引数は、分数('1/3')でも小数でも読む。読めない・有限の数でない引数は、走行の前に止める**(parseExp)。
// (P) 決まりの冪 p と届く長さ D_s: σ = A_X (u_X ÷ g_E)^p ln(D_s ÷ σ) の根(前の枝の sigP —— D_s を引数で渡す)。下の端 0.5 σ_X(g_E = u_X; A, D_s)・上の端 D_s・束ねられた対の σ = D_s。
//     D_s = 2.5 では、前の枝の口と bit で同じ(零試験)。D_s が引き合いの届く長さ(4)より大きいと、束ねられた対は(決まりにより)D_s の内へ入れず、押しに数えられない(宣言のまま)。
// (G) 格子(走行の前に固定 —— 足さない・間を詰めない): G1 = s 1/3・2/3・2/9・1/2 × p 1 × D_s 2.5(2 つの気体)/G2 = s 1/3 × p 1・3/4・1/2 × D_s 2.5・5・10(9 点。水素は、まず p 1 × D_s 3 つ・p 3/4 と 1/2 × D_s 2.5 の 5 点)。
// (F) 当て直し(気体ごとに A_X・ε_X の 2 つ): 的は温度ごとに渡す —— B(T₁) = B₁・B(T₂) = B₂(B = 0 の温度も B(T) = 0 として同じ口)。
//     的(与えられた値(文献の値・未照合)): ヘリウム B(293.153 K) = 11.863 cm³/mol・B(23 K) = 0(確度の低い値)/水素 B(298.15 K) = 14.38(通常の水素)・B(100 K) = −2.52(パラ水素 —— 別の系列の値を的に使う)。
//     解き方は前の枝の solveAE の写し(同じ式・同じ順 —— 的を前の枝の値にすると、同じ種で、前の枝の解に bit で戻る)。違いは 2 つ: B の関数に D_s を渡す・時間の見張りを 1 回の B ごとに(越えるなら途中の状態を返す)。
//     標本: (M) 1.2 万 + 束 6 万・収まり 2e-3/(H) 1.2 万 + 束 6 万・収まり 5e-3(器)。解く範囲: A_X は前の枝の値(κ 1.2777・A_H 1.0816)の 0.3〜3 倍・ε_X は主の列の値の 0〜5 倍。
//     端の扱い(前の枝のまま): 始めを 2 つ替えて解き直し、3 つとも端なら「解が無い」。
// (O) 見る所(当てに使わない): 粘性(100・200・300・500 K —— 前の枝の 2 つの粒の出会いの式・(H) W_sym・種 41・(M) 2 万・(H) 1.2 万)の ln の傾きと η(300 K)・
//     σ_η ÷ σ_B(前の枝と同じ読み)・ヘリウム B(223.152 K)/パラ水素 B(80 K)・B(50 K)(与えられた値)と、B(100・200・500 K)(He)・B(200・500 K)(H₂)の数。
// (W) 重みの診断(新しい置く数は足さない): 引き合い 0 の (M) で、押しの B₀ ∝ ⟨g σ³⟩_{x ~ ガンマ(2)}(流束の重み)・粘性の Ω ∝ ⟨σ²⟩_{x ~ ガンマ(4)}(x = μ g² ÷ 2T)。
//     → 重み w_B(x) ∝ x^{3/2} e^{−x} σ(x)³・w_η(x) ∝ x³ e^{−x} σ(x)²。山の位置・中央・そこでの σ・重みつきの σ の平均(σ_B,eff = (⟨gσ³⟩ ÷ ⟨g⟩)^{1/3}・σ_η,eff = ⟨σ²⟩^{1/2})を、求積で。
// (R) 温度とスペクトルの関係の参考(式の比だけ —— 数えない): 与えられた関係(未照合)「熱い物の光のスペクトルの山の振動数 ∝ 温度」と重ねる 3 つの置き方の比。
//     (c)「角速度の 2 乗 × 半径の 3 乗 = 一定」は候補の読み(原仮定者の文に無い関係を 1 つ足している)。
export const LIB_VERSION = 'w358au-spin32-lib-1';
import * as L from './lib-w358at-soft.mjs';
import * as S from './lib-w358as-spinT.mjs';
import * as E from './lib-w358ar-pairE.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';

export const DS0 = L.DS;   // 2.5
/** 指数の引数(分数 'a/b' か小数)。有限の数でなければ止める */
export function parseExp(x) {
  if (typeof x === 'number') { if (!Number.isFinite(x)) throw new Error(`指数が有限の数でない: ${x}`); return x; }
  const t = String(x).trim(); let v;
  if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(t)) { const [a, b] = t.split('/').map(Number); v = a / b; }
  else if (/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t)) v = Number(t);
  else throw new Error(`指数の引数を読めない: '${x}'`);
  if (!Number.isFinite(v)) throw new Error(`指数が有限の数でない: '${x}' → ${v}`);
  return v;
}
export const parseList = (s) => String(s).split(',').map(parseExp);

export const S_READ = Object.freeze({ a: 1 / 3, b: 2 / 3, c: 2 / 9, base: 0.5 });
export const G1 = Object.freeze([1 / 3, 2 / 3, 2 / 9, 0.5].map((s) => [s, 1, 2.5]));
export const G2 = Object.freeze([1, 0.75, 0.5].flatMap((p) => [2.5, 5, 10].map((D) => [1 / 3, p, D])));
export const G2H_FIRST = Object.freeze([[1 / 3, 1, 2.5], [1 / 3, 1, 5], [1 / 3, 1, 10], [1 / 3, 0.75, 2.5], [1 / 3, 0.5, 2.5]]);
/** 的と見る所(与えられた値(文献の値・未照合))。K・cm³/mol・μPa·s */
export const TARGETS = Object.freeze({
  M: { pts: [[293.153, 11.863], [23, 0]], note: 'B(293.153 K)・B = 0 の温度 23 K(確度の低い値)' },
  H: { pts: [[298.15, 14.38], [100, -2.52]], note: 'B(298.15 K)通常の水素・B(100 K)パラ水素(別の系列の値)' },
});
export const OBS = Object.freeze({
  M: { eta300: 19.9, slope: 0.66, B: [[223.152, 12.091]], Bextra: [100, 200, 500] },
  H: { eta300: 8.9, slope: 0.67, B: [[80, -10.42], [50, -33.85]], Bextra: [200, 500] },
});
export const TARGETS_AT = Object.freeze({ M: { pts: [[300, 11.8], [23, 0]] }, H: { pts: [[300, 14.5], [110, 0]] } });

/** σ(g_E) の関数(気体・温度・s・p・A・D_s)。D_s 2.5 で前の枝の sigFnSP と bit で同じ */
export function sigFnD(C, kind, T, s, p, A, Ds = DS0, o = {}) {
  const u = o.u ?? S.uSpinS(kind, T, s, C.TB(kind)), sLo = 0.5 * Q.sigRef(A, Ds); return (g) => L.sigP(g, A, u, sLo, p, Ds);
}
/** 押しの外れ B(器の単位)—— 前の枝の差の形・束ねられた対の σ = D_s */
export function BatD(C, kind, T, s, p, A, eps, o = {}) {
  const Ds = o.Ds ?? DS0, e = o.eps0 ? 0 : eps, Bm = kind === 'H' ? VW.B2H(T, C.tab, e) : P.B2M6(T, { form: 'r2', eps: e });
  const r = E.B2kinAtt(T, kind, { sFn: o.sFn ?? sigFnD(C, kind, T, s, p, A, Ds), sRef: C.SREF(kind), eps: e, d: C.MAIN.d, nS: o.nS ?? 12000, seed: o.seed ?? 31, nSb: o.nSb ?? 60000, boundSig: o.boundSig ?? Ds });
  return { B: Bm + r.dB, err: r.dBerr, Bm, dBbound: r.dBbound, dEmax: r.dEmax, nGuard: r.nGuard };
}
/** 粘性(器の単位)*/
export function etaD(C, kind, T, s, p, A, eps, o = {}) {
  return S.etaKin(T, kind, { sFn: o.sFn ?? sigFnD(C, kind, T, s, p, A, o.Ds ?? DS0), eps, d: C.MAIN.d, nS: o.nS ?? (kind === 'H' ? 12000 : 20000), seed: o.seed ?? 41 });
}

const inv2 = (J) => { const det = J[0][0] * J[1][1] - J[0][1] * J[1][0]; return [[J[1][1] / det, -J[0][1] / det], [-J[1][0] / det, J[0][0] / det]]; };
class Pause extends Error {}
/** 2 つの的(温度ごと)への当て直し(A・ε)—— 前の枝の solveAE の写し。tgt: { T1, B1, T2, B2 }(器の単位)。o: Ds・x0・J0・nS・nSb・seed・tol・maxIt・tMax(秒) */
export function solve2(C, kind, s, p, tgt, o = {}) {
  const t0 = Date.now(), Aref = C.A0(kind), eref = C.EPS(kind), Ar = [0.3 * Aref, 3 * Aref], er = [0, 5 * eref], tol = o.tol ?? 2e-3, maxIt = o.maxIt ?? 10, tMax = o.tMax ?? 1e9, Ds = o.Ds ?? DS0;
  const bo = { nS: o.nS, nSb: o.nSb, seed: o.seed, Ds };
  let nEval = 0, tB = 0; const hist = [];
  const guard = () => { const el = (Date.now() - t0) / 1000; if (nEval > 0 && el + tB / nEval > tMax) throw new Pause('time'); };   // 1 回の B ごとの見張り
  const B1 = (T, x) => { guard(); const t = Date.now(), b = BatD(C, kind, T, s, p, x[0], x[1], bo); tB += (Date.now() - t) / 1000; nEval++; return b; };
  const f = (x) => { const b1 = B1(tgt.T1, x), b2 = B1(tgt.T2, x); const v = { x: x.slice(), f: [b1.B - tgt.B1, b2.B - tgt.B2], err: [b1.err, b2.err], B1: b1.B, B2: b2.B }; hist.push(v); return v; };
  const nrm = (v) => Math.hypot(v[0], v[1]);
  const clampIn = (x0, dx) => { let t = 1; for (let i = 0; i < 2; i++) { const R = i === 0 ? Ar : er, xn = x0[i] + dx[i]; if (xn < R[0]) t = Math.min(t, (R[0] - x0[i]) / dx[i]); if (xn > R[1]) t = Math.min(t, (R[1] - x0[i]) / dx[i]); } return { t: Math.max(0, t), dx: dx.map((v) => v * Math.max(0, t)) }; };
  let x = (o.x0 ?? [Aref, eref]).slice(), cur = null, J = o.J0 ? o.J0.map((r) => r.slice()) : null, status = 'running', it = 0, atEdge = 0;
  const late = (k) => { const el = (Date.now() - t0) / 1000; return el + k * el / Math.max(1, nEval) > tMax; };
  try {
    cur = f(x);
    if (!J) { const hA = 0.02 * x[0], he = 0.02 * Math.max(x[1], 0.2 * eref); const fa = f([x[0] + hA, x[1]]), fe = f([x[0], x[1] + he]);
      J = [[(fa.f[0] - cur.f[0]) / hA, (fe.f[0] - cur.f[0]) / he], [(fa.f[1] - cur.f[1]) / hA, (fe.f[1] - cur.f[1]) / he]]; }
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
  } catch (e) { if (!(e instanceof Pause)) throw e; status = 'paused'; if (!cur) return { kind, s, p, Ds, A: x[0], eps: x[1], status, nEval, sec: (Date.now() - t0) / 1000, J: null, f: [NaN, NaN], err: [NaN, NaN] }; if (hist.length) { /* 途中の状態: 最後に受けた点 */ } }
  if (status === 'running') status = Math.abs(cur.f[0]) < tol && Math.abs(cur.f[1]) < tol ? 'ok' : 'maxIt';
  const onEdge = x[0] <= Ar[0] * 1.0001 || x[0] >= Ar[1] * 0.9999 || x[1] <= er[0] + 1e-9 || x[1] >= er[1] * 0.9999;
  if (status !== 'ok' && status !== 'paused' && onEdge) status = 'none-in-range';
  let T2res = null; if (status === 'ok' && o.slopeT !== false) { try { const T3 = 1.02 * tgt.T2, b3 = B1(T3, x), sl = (b3.B - cur.B2) / (T3 - tgt.T2); T2res = { slope: sl, dT: -(cur.f[1]) / sl, dTerr: cur.err[1] / Math.abs(sl) }; } catch (e) { if (!(e instanceof Pause)) throw e; } }
  const Ji = J ? inv2(J) : [[NaN, NaN], [NaN, NaN]], sdA = Math.hypot(Ji[0][0] * cur.err[0], Ji[0][1] * cur.err[1]), sde = Math.hypot(Ji[1][0] * cur.err[0], Ji[1][1] * cur.err[1]);
  return { kind, s, p, Ds, A: x[0], eps: x[1], Aratio: x[0] / Aref, epsRatio: x[1] / eref, sdA, sdEps: sde, f: cur.f, err: cur.err, B1: cur.B1, B2: cur.B2, T2res, J, it, nEval, status, onEdge, sec: (Date.now() - t0) / 1000, hist, range: { A: Ar, eps: er } };
}

/** (W) 重みの診断(引き合い 0 の (M)・求積)。sFn(g)・T・mu */
export function weights(sFn, T, mu, o = {}) {
  const nX = o.nX ?? 40000, X = o.X ?? 40, h = X / nX, xs = [], wB = [], wE = [], sg = [];
  let IB = 0, IBg = 0, IE = 0, IE0 = 0;
  for (let i = 1; i <= nX; i++) { const x = (i - 0.5) * h, g = Math.sqrt(2 * x * T / mu), s = sFn(g), b = Math.pow(x, 1.5) * Math.exp(-x) * s ** 3, e = x ** 3 * Math.exp(-x) * s * s;
    xs.push(x); sg.push(s); wB.push(b); wE.push(e); IB += b * h; IBg += Math.pow(x, 1.5) * Math.exp(-x) * h; IE += e * h; IE0 += x ** 3 * Math.exp(-x) * h; }
  const stat = (w, I) => { let im = 0; for (let i = 1; i < nX; i++) if (w[i] > w[im]) im = i; let c = 0, med = null, q1 = null, q3 = null; for (let i = 0; i < nX; i++) { c += w[i] * h / I; if (q1 == null && c >= 0.25) q1 = xs[i]; if (med == null && c >= 0.5) med = xs[i]; if (q3 == null && c >= 0.75) q3 = xs[i]; }
    let ms = 0; for (let i = 0; i < nX; i++) ms += w[i] * h / I * sg[i]; return { xPeak: xs[im], sigPeak: sg[im], xMed: med, xQ1: q1, xQ3: q3, sigMean: ms }; };
  return { B: Object.assign(stat(wB, IB), { sigEff: Math.cbrt(IB / IBg) }), eta: Object.assign(stat(wE, IE), { sigEff: Math.sqrt(IE / IE0) }) };
}
