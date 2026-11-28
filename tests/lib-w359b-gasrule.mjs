// 第359便b(統括の検証項目 R530): **論文 5 の気体の圧力 —— 仮説の側の形(近づけない距離を、スピンの速さ ÷ 近づく速さで決める候補)と、否定の結果の列 —— 純関数の lib**
//   原仮定者の文(2026-11-27)「気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する」を、
//   **式にした候補**(仮説の式から導いた形ではない)。引き合い・結びの長さ・単位・近づけない距離の比は、主の列(定数の近づけない距離・引き合いは距離の 2 乗に反比例)のまま。
//   探索の lib(tests/lib-w358aq-enc.mjs・tests/lib-w358ar-pairE.mjs・tests/lib-w358as-spinT.mjs と、その import の閉包 —— 1 字も変えない)を import して口を呼び、
//   宣言した小さい表を、その場で数え直す。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない。乱数は探索の lib の、定めた種の線形合同のまま。
//
// ■ 候補の形(宣言 —— 探索の lib の頭の注の形を写す。見た後に替えない)
//   (R) 近づけない距離 σ = A_X (u_X ÷ g_E) ln(D_s ÷ σ) の根(上の端 D_s 2.5・下の端 0.5 σ_X —— σ_X は g = u_X の根)。A_X = κ R_X(R_He 1・R_H = ρ)。
//       u_X = √(8 T_s ÷ (π μ_X))(μ_X 原子の対の換算質量 H 0.5・He 2)。スピンのエネルギーは温度に比例: T_s = T(スピンの速さは温度の 1/2 乗 —— 探索の lib の 'S1')。
//   (E) 近づく速さ g_E は、対の全エネルギーで測る(探索の lib の 'cmE'): g_E² = g² + 2 (E_rot,A + E_rot,B + U_AB) ÷ μ_cm。分子と分子の出会い 1 つに σ を 1 つ。
//       束ねられた対(全エネルギー ≤ 0)は σ = D_s(決まりの g → 0 の端 —— 探索の lib の宣言のまま)。
//   (N) 否定の結果の列(比べる列): 近づく速さを、分子の重心どうしの速さで測る形(探索の lib の 'cm' —— g = |V_B − V_A|・回転と位置のエネルギーを入れない)。
//   (S) 指数の表(候補): スピンの速さ ∝ 温度の s 乗。T_s = T_B,X (T ÷ T_B,X)^{2s}。格子は 7 つ(1/2・0.45・5/12・0.40・0.35・0.30・1/4 —— 探索の lib の S_GRID)。主の形は 1/2 のまま。
//   置く数は 2 つ: 決まりの強さ κ と、スピンの半径の比 ρ = R_H ÷ R_He。的は、各気体の基準の温度 T_B,X(主の列の B = 0 の温度)の 1 点で、
//       引き合いを外した押しの外れ ÷ 密度 B₀ = ヘリウム 2π/3・水素 2.3316(主の列の配置の積分)。κ は (M) の式・A_H = κ ρ は (H) の出会いの率の積分の二分。
// ■ 式(2 つの粒の式 —— 探索の lib の口)
//   B(T) = B_主(T) + ⟨v(σ(g_E)) − v(σ_主)⟩(同じ標本・同じ軌道の始め —— 探索の lib の B2kinAtt の sRef の形)。束ねられた対の分(dBbound)を別の列に。
//   粘性: 薄い気体の第 1 近似の 2 つの粒の出会いの式(探索の lib の etaKin —— 二原子は対称な形 W_sym)。硬い球の線 (5/16)√(π m T) ÷ (π σ²)。
export const LIB_VERSION = 'w359b-gasrule-lib-1';
import * as S from './lib-w358as-spinT.mjs';
import * as E from './lib-w358ar-pairE.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as VW from './lib-w358an-vdw.mjs';

/** 与えられた値(文献の値・未照合 —— 外の資料は見ていない。出典つきの値が届いたら置き換える) */
export const GIVEN = Object.freeze({
  He: Object.freeze({ a: P.LIT.He.a, b: P.LIT.He.b }), H2: Object.freeze({ a: P.LIT.H2.a, b: P.LIT.H2.b }),
  B300: Object.freeze({ He: P.LIT.mem.B300He, H2: P.LIT.mem.B300H2 }),                 // 300 K の押しの外れ ÷ 密度(cm³/mol)
  boyleK: Object.freeze({ He: P.LIT.mem.TboyleHe, H2: P.LIT.mem.TboyleH2 }),            // 押しが理想と同じになる温度(K)
  etaSlope: Object.freeze({ He: 0.66, H2: 0.67 }),                                       // 粘性の温度への依り方(100〜500 K の ln η − ln T の傾き)
  eta300: Object.freeze({ He: 19.9, H2: 8.9 }),                                          // 粘性(300 K・μPa·s)
  R: P.CONST.R,
});
/** 宣言(置いた形・置く数・的・格子・表の温度と標本の数) */
export const DECL = Object.freeze({
  // 主の列の形(引き合い・結びの長さ・単位・近づけない距離の比 —— 主の列の解のまま)
  main: Object.freeze({ sH: 0.9064086914062499, d: 0.27957287884203885, epsM: 0.1, epsH: 0.17980892372736657, TBM: 0.6875034447908492, TBH: 4.399943951545807,
    ell: 2.646894802761274, tau: 25.28554761181218, vol: 11.167628181539936 }),
  tabMain: Object.freeze({ K: 8000, nR: 480, seed: 2 }),                     // 主の列の (H) の向きの組(探索の表と同じ)
  // 置く数 2 つ(探索で解いた値 —— 表 fit がその場で解き直して照らし合わせる)
  fit: Object.freeze({ kappa: 1.2777102462130188, AH: 1.0816314697265623, sLoM: 0.5382654551353274, sLoH: 0.4978619673647412 }),
  fitSpec: Object.freeze({ nS: 8000, cH: 0.004, seed: 21, seedOther: 99, it: 14, lo: 0.5, hi: 1.2, itM: 40, loM: 0.5, hiM: 4 }),
  target: Object.freeze({ M: 2 * Math.PI / 3, H: 2.3316 }),                  // 的(引き合いを外した B₀ —— 水素は主の列の配置の積分の値。表 fit はその場で数え直す)
  nPlaced: 2,
  // 探索の表の数(照らし合わせ —— ヘリウムの 2 つの粒の式は探索と同じ標本の数・同じ種なので、同じ数に成るはず。器の門には入れない)
  explored: Object.freeze({ He300: 1.957313249152802, He300q: 0.6007541437391783, He03: -4.724418055350897, kappa: 1.2777102462130188, AH: 1.0816314697265623 }),
  sGrid: Object.freeze(S.S_GRID.slice()),
  sH: Object.freeze([0.5, 0.35, 0.25]),                                      // 水素の指数(器の時間の内 —— 残りは探索の走行の記録)
  tbMult: Object.freeze([0.3, 0.4, 0.5, 0.75, 1, 1.5, 2, 3]), TK: Object.freeze([100, 300, 500]),
  abMult: Object.freeze([0.5, 0.75, 1, 1.5, 2, 3]),                          // 表 ab の当てる温度(T_B の倍)
  TKs: Object.freeze([100, 200, 300, 500]),                                  // 表 s の粘性の温度(K)
  sampB: Object.freeze({ H: Object.freeze({ nS: 1500, nSb: 7500, seed: 31 }), M: Object.freeze({ nS: 12000, nSb: 60000, seed: 31 }) }),   // ヘリウムは探索の表と同じ標本の数・同じ種
  sampV: Object.freeze({ H: Object.freeze({ nS: 800, seed: 41 }), M: Object.freeze({ nS: 5000, seed: 41 }) }),
  reduced: Object.freeze('探索の表の標本(B: 12000・束 60000/粘性: 水素 12000・ヘリウム 20000)のうち、器の本体の時間の内に、水素の B(1500・束 7500)と粘性(水素 800・ヘリウム 5000)を減らした(ヘリウムの B は探索の表と同じ 12000・束 60000・種 31)。水素の指数は 3 つ(1/2・0.35・1/4)—— 残り 4 つと、標本の多い表は探索の走行の記録'),
  used: Object.freeze(['決まりの強さ κ(ヘリウムの T_B の 1 点で、引き合いを外した B₀ = 2π/3)', 'スピンの半径の比 ρ(水素の T_B の 1 点で、引き合いを外した B₀ = 2.3316)']),
  notUsed: Object.freeze(['押しの外れ ÷ 密度の、温度ごとの値(表 B —— 基準の温度の 1 点のほか)', '当てた a・b と比(表 ab)', '粘性と、その温度への依り方(表 s)', '時を逆にする試験', '箱の目印(探索の走行の記録 —— b の比・a の比・回転 ÷ 並進・比熱・壁・2 つの部屋・混ぜた箱)']),
});
const MAIN = DECL.main, F = DECL.fit;
export const TB = (k) => (k === 'H' ? MAIN.TBH : MAIN.TBM);
export const EPS = (k) => (k === 'H' ? MAIN.epsH : MAIN.epsM);
export const SREF = (k) => (k === 'H' ? MAIN.sH : 1);
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));

/* ───────── 口(探索の lib を呼ぶだけ) ───────── */
let tabCache = null;
export const tabMain = () => (tabCache ??= P.tableH6({ form: 'r2', sig: MAIN.sH, d: MAIN.d, K: DECL.tabMain.K, nR: DECL.tabMain.nR, seed: DECL.tabMain.seed }));
/** 主の列の 2 つの粒の式(器の単位) */
export const Bmain = (k, T) => (k === 'H' ? VW.B2H(T, tabMain(), MAIN.epsH) : P.B2M6(T, { form: 'r2', eps: MAIN.epsM }));
/** 候補の σ(g_E)(指数 s) */
export const sigFn = (k, T, s = 0.5) => S.sigFnS(k, T, s, TB(k), F);
/** 候補の 2 つの粒の式(差の形)。返り: 器の単位の B・誤差・束ねられた対の分ほか */
export function Bcand(k, T, s = 0.5, samp = DECL.sampB[k]) {
  const Bm = Bmain(k, T), r = E.B2kinAtt(T, k, { sFn: sigFn(k, T, s), sRef: SREF(k), eps: EPS(k), d: MAIN.d, nS: samp.nS, seed: samp.seed, nSb: samp.nSb });
  return { Bm, B: Bm + r.dB, err: r.dBerr, dB: r.dB, dBscat: r.dBscat, dBbound: r.dBbound, Bbound: r.Bbound, fBound: r.fBoundSamples, dEmax: r.dEmax, nGuard: r.nGuard };
}
/** 候補の粘性(器の単位)。main: true で主の列(σ 定数・引き合い入り) */
export function etaOf(k, T, s = 0.5, main = false, samp = DECL.sampV[k]) {
  const r = S.etaKin(T, k, { sFn: main ? (() => SREF(k)) : sigFn(k, T, s), eps: EPS(k), d: MAIN.d, nS: samp.nS, seed: samp.seed });
  return { eta: r.eta, err: r.err, etaEl: r.etaEl, blocks: r.blocks.map((b) => b.eta), sigMean: r.sigMean, dEmax: r.dEmax, nGuard: r.nGuard };
}
export const etaUnit = (k) => S.etaUnit(k, MAIN.ell, MAIN.tau);
/** 1/T の直線(b − a/T)と、その係数の、点ごとの誤差からの近い見積り(点の誤差を独立と読む) */
export function fitLine(Ts, Bs, errs) {
  const f = VW.fitBA(Ts, Bs), x = Ts.map((t) => 1 / t), n = x.length, mx = x.reduce((s, v) => s + v, 0) / n, sxx = x.reduce((s, v) => s + (v - mx) ** 2, 0);
  const wa = x.map((v) => -(v - mx) / sxx), wb = x.map((v, i) => 1 / n + mx * (v - mx) / sxx);   // a = Σ wa B・b = Σ wb B(a は −傾き)
  const eb = errs ? Math.sqrt(wb.reduce((s, w, i) => s + (w * errs[i]) ** 2, 0)) : null, ea = errs ? Math.sqrt(wa.reduce((s, w, i) => s + (w * errs[i]) ** 2, 0)) : null;
  return { b: f.b, a: f.a, eb, ea, TBline: f.a / f.b };
}

/* ───────── 零試験(探索の lib の口と同じ入力で同じ数・式の極み・時を逆にする試験)───────── */
const rel = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300);
/** 時を逆にする試験の 1 組(探索の器の置き方と同じ: 中ほどで逆に/出会いの後で逆に) */
export function revRow(pair, rule, epsOn, turn, seed) {
  const T = pair[0] === 0 ? MAIN.TBH : MAIN.TBM, m = (t) => (t ? 4 : 2), mu = m(pair[0]) * m(pair[1]) / (m(pair[0]) + m(pair[1])), g = Math.sqrt(3 * T / mu), h = 0.002 / Math.max(1, g / 1.5);
  const travel = 4.2 / g, steps = Math.round((turn === 'mid' ? 0.95 * travel : 2.6 * travel) / h);
  const r = E.pairRevE({ pair, rule, eps: epsOn ? [MAIN.epsH, MAIN.epsM] : [0, 0], d: MAIN.d, T, b: 0.3 + 0.2 * seed, Z0: 4.2, steps, h, seed, A: [F.AH, F.kappa], TB: [MAIN.TBH, MAIN.TBM] });
  return { pair, rule, eps: epsOn ? 1 : 0, turn, seed, nCollF: r.nCollF, nCollB: r.nCollB, dR: r.dR, dV: r.dV, dE: r.dE, sigF: r.sigF };
}
export function revBound(pair, rule, seed) {
  const T = pair[0] === 0 ? MAIN.TBH : MAIN.TBM, g = pair[0] === 0 ? 0.05 : 0.02;
  const r = E.pairRevE({ pair, rule, eps: [MAIN.epsH, MAIN.epsM], d: MAIN.d, T, g, b: 0.1 * seed, Z0: 3.0, steps: 20000, h: 0.002, seed, A: [F.AH, F.kappa], TB: [MAIN.TBH, MAIN.TBM], wScale: pair[0] === 0 ? 0.05 : 1 });
  return { pair, rule, kind: 'bound', seed, nBound: r.nBound, nCollF: r.nCollF, nCollB: r.nCollB, dR: r.dR, dE: r.dE };
}
export function pureScenes() {
  const z = {};
  // z1: 指数 1/2 の口 = 探索の lib の「スピンのエネルギーが温度に比例」('S1')の口(bit)・1/4 = 'Sq'(bit)
  { let ok = true; const rows = [];
    for (const k of ['M', 'H']) for (const T of [0.3, 0.6875034447908492, 1.7, 4.399943951545807, 11.86]) { const a = S.uSpinS(k, T, 0.5, TB(k)), b = Q.uSpin(k, T, 'S1', TB(k)), c = S.uSpinS(k, T, 0.25, TB(k)), d = Q.uSpin(k, T, 'Sq', TB(k)); ok = ok && a === b && c === d; rows.push({ k, T, a, b, c, d }); }
    z.z1 = { what: "指数 1/2 の口 = 探索の lib の 'S1'(スピンのエネルギーが温度に比例)・1/4 = 'Sq' —— bit で同じ", rows, ok }; }
  // z2: 基準の温度では、どの指数も同じ u と同じ σ(bit)
  { let ok = true; const rows = []; for (const k of ['M', 'H']) { const us = DECL.sGrid.map((s) => S.uSpinS(k, TB(k), s, TB(k))), sg = DECL.sGrid.map((s) => sigFn(k, TB(k), s)(1.3)); ok = ok && us.every((v) => v === us[0]) && sg.every((v) => v === sg[0]); rows.push({ k, us, sg }); }
    z.z2 = { what: '基準の温度 T_B,X では、指数 7 つが同じ u・同じ σ(g 1.3)—— bit で同じ', rows, ok }; }
  // z3: 指数 1/2 では、近づけない距離は u ÷ g だけで決まる —— 温度を替えても、同じ比の速さ(g = λ u)で同じ σ(相対 1e-12)
  { let ok = true; const rows = []; for (const k of ['M', 'H']) for (const lam of [0.5, 1, 2]) { const v = [0.2, 1, 5].map((m) => { const T = m * TB(k), u = S.uSpinS(k, T, 0.5, TB(k)); return sigFn(k, T, 0.5)(lam * u); }); ok = ok && v.every((x) => rel(x, v[0]) < 1e-12); rows.push({ k, lam, v }); }
    // 比べ: 指数 1/4 では同じ比の速さでも温度で σ が動く(T_B の 0.2 倍と 5 倍)
    const k = 'M', vq = [0.2, 5].map((m) => { const T = m * TB(k), u = S.uSpinS(k, T, 0.5, TB(k)); return sigFn(k, T, 0.25)(u); });
    z.z3 = { what: '指数 1/2: σ は u ÷ g だけの関数(温度を替えても、同じ比の速さで同じ σ —— 相対 1e-12)。比べ: 指数 1/4 では動く', rows, quarter: vq, ok: ok && rel(vq[0], vq[1]) > 1e-3 }; }
  // z4: 時を逆にする —— 対の全エネルギーで測る形('cmE')は、散る対・束ねられた対とも、始めへ戻る
  { const rows = []; for (const pair of [[1, 1], [0, 0], [0, 1]]) for (const e of [1, 0]) for (const turn of ['mid', 'after']) for (const seed of [1, 2, 3]) rows.push(revRow(pair, 'cmE', e, turn, seed));
    const bound = []; for (const pair of [[1, 1], [0, 0]]) for (const seed of [1, 2, 3]) bound.push(revBound(pair, 'cmE', seed));
    const mxF = Math.max(...rows.map((q) => q.dR)), mxB = Math.max(...bound.map((q) => q.dR));
    z.z4 = { what: "時を逆にする(孤立の対・'cmE')—— 始めの位置からの外れの最大 < 1e-9(散る対 36・束ねられた対 6)", rows, bound, maxFree: mxF, maxBound: mxB, ok: mxF < 1e-9 && mxB < 1e-9 && bound.every((q) => q.nBound > 0) && rows.every((q) => q.nCollF >= 1) }; }
  // z5: 否定の結果の列 —— 近づく速さを重心どうしの速さで測る形('cm')は、水素を含む対で、出会いの後で逆にすると戻らない(戻らないことを門に)
  { const rows = []; for (const pair of [[0, 0], [0, 1], [1, 1]]) for (const e of [1, 0]) for (const seed of [1, 2, 3]) rows.push(revRow(pair, 'cm', e, 'after', seed));
    const withH = rows.filter((q) => q.pair[0] === 0), noH = rows.filter((q) => q.pair[0] === 1), mn = Math.min(...withH.map((q) => q.dR)), mx = Math.max(...withH.map((q) => q.dR));
    z.z5 = { what: "否定の結果の列: 近づく速さを重心どうしの速さで測る形('cm')—— 水素を含む対 12 組は、出会いの後で逆にすると戻らない(外れの最小 > 1e-3)。ヘリウムどうしは戻る", rows, minWithH: mn, maxWithH: mx, maxNoH: Math.max(...noH.map((q) => q.dR)), ok: mn > 1e-3 && noH.every((q) => q.dR < 1e-9) }; }
  // z6: 近づけない距離が定数・引き合い 0 の粘性の式 = 硬い球の式 (5/16)√(π m T) ÷ (π σ²)(標本の誤差の 3 倍の内)
  { const rows = []; for (const T of [0.5, 2]) { const r = S.etaKin(T, 'M', { sFn: () => 1, eps: 0, nS: 2000, seed: 2 }), ref = S.etaHS(T, 4, 1); rows.push({ T, eta: r.eta, err: r.err, ref, ok: Math.abs(r.eta - ref) < 3 * r.err }); }
    z.z6 = { what: '近づけない距離が定数・引き合い 0 の粘性の式 = 硬い球の式(ヘリウム・標本 2000・誤差の 3 倍の内)', rows, ok: rows.every((q) => q.ok) }; }
  // z7: 近づけない距離が定数なら、候補の 2 つの粒の式(出会いの率の形)= 主の列の配置の積分(誤差の 3 倍 + 1% の内)
  { const rows = []; for (const k of ['M', 'H']) { const T = TB(k), r = E.B2kinAtt(T, k, { sFn: () => SREF(k), eps: EPS(k), d: MAIN.d, nS: k === 'H' ? 1200 : 3000, seed: 3, boundSig: SREF(k), nSb: 15000 }), conf = Bmain(k, T);
      rows.push({ k, T, B: r.B, err: r.err, conf, ok: Math.abs(r.B - conf) < 3 * r.err + 0.01 * Math.abs(conf) + 0.01 }); }
    z.z7 = { what: '近づけない距離が定数: 出会いの率の形の 2 つの粒の式 = 主の列の配置の積分(T_B・誤差の 3 倍 + 1% の内)', rows, ok: rows.every((q) => q.ok) }; }
  // z8: ヘリウム・引き合い 0 の候補: 軌道の粘性 = 求積(速さごとに直径 σ(g) の硬い球)
  { const T = 300 / MAIN.tau, sf = sigFn('M', T, 0.5), r = S.etaKin(T, 'M', { sFn: sf, eps: 0, nS: 2000, seed: 3 }), qd = S.etaQuadM(T, sf);
    z.z8 = { what: "ヘリウム 'cmE' 引き合い 0(300 K): 軌道の粘性 = 求積(誤差の 3 倍の内)", eta: r.eta, err: r.err, quad: qd.eta, ok: Math.abs(r.eta - qd.eta) < 3 * r.err }; }
  // z9: ヘリウム・引き合い 0 の小さい箱で、'cmE' = 'cm'(bit —— 位置と回転のエネルギーが無いので同じ速さ)
  { const cfg = { kind: 'M', N: 32, n: 0.04, eps: 0, T: MAIN.TBM, k: 2, steps: 2000, warm: 1000, every: 100, thUntil: 500, form: 'r2', A: F.kappa, sLo: F.sLoM, TB: MAIN.TBM };
    const x = E.simE2(Object.assign({ rule: 'cm' }, cfg)), y = E.simE2(Object.assign({ rule: 'cmE' }, cfg));
    z.z9 = { what: "ヘリウム・引き合い 0 の箱(粒 32・2000 步): 'cmE' と 'cm' が bit で同じ(押し・覚えた σ の平均・時間の列)", Z: [x.Z, y.Z], sig: [x.sigEncMean, y.sigEncMean], ok: x.Z === y.Z && x.sigEncMean === y.sigEncMean && JSON.stringify(x.track) === JSON.stringify(y.track) && x.nColl > 30 }; }
  // z10: 置く数の口: 探索の lib の B0M(ヘリウムの式)で、宣言の κ の B₀ が 2π/3(相対 1e-9 —— 二分の幅)・下の端 sLo = 0.5 σ_X(g = u)
  { const uM = Q.uSpin('M', MAIN.TBM), b0 = Q.B0M(MAIN.TBM, (g) => Q.sigOf(g, F.kappa, uM)), sl = 0.5 * Q.sigRef(F.kappa), slH = 0.5 * Q.sigRef(F.AH);
    z.z10 = { what: '宣言の κ: ヘリウムの B₀(T_B) = 2π/3(相対 1e-9)・下の端 = 0.5 σ_X(宣言の sLo と bit)', b0, ref: DECL.target.M, sl, slH, ok: rel(b0, DECL.target.M) < 1e-9 && sl === F.sLoM && slH === F.sLoH }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
export const N_PURE = 10;

/* ───────── 表 fit(置く数 2 つを、その場で解く —— 探索と同じ標本の数・同じ種)───────── */
export function fitTable() {
  const sp = DECL.fitSpec, uM = Q.uSpin('M', MAIN.TBM), uH = Q.uSpin('H', MAIN.TBH);
  const tgtH = Q.B0Hconf(MAIN.sH, MAIN.d, { K: DECL.tabMain.K, nR: DECL.tabMain.nR, seed: DECL.tabMain.seed });
  const kappa = Q.bisect((A) => Q.B0M(MAIN.TBM, (g) => Q.sigOf(g, A, uM)), DECL.target.M, sp.loM, sp.hiM, sp.itM);
  const kin = (A, seed = sp.seed) => E.B0HkinE(MAIN.TBH, (g) => Q.sigOf(g, A, uH), { d: MAIN.d, nS: sp.nS, cH: sp.cH, seed });
  let lo = sp.lo, hi = sp.hi, flo = kin(lo).B - tgtH; const hist = [];
  for (let k = 0; k < sp.it; k++) { const m = 0.5 * (lo + hi), fm = kin(m).B - tgtH; hist.push([m, fm + tgtH]); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
  const AH = 0.5 * (lo + hi), chk = kin(AH), chk2 = kin(AH, sp.seedOther);
  const dA = 0.02 * AH, slope = (kin(AH + dA).B - kin(AH - dA).B) / (2 * dA), AHerr = chk2.err / Math.abs(slope);
  return { kappa, AH, rho: AH / kappa, AHerr, rhoErr: AHerr / kappa, tgtH, tgtM: DECL.target.M, resid: r9(chk.B - tgtH), chk: { B: chk.B, err: chk.err, sigMean: chk.sigMean }, other: { seed: sp.seedOther, B: chk2.B, err: chk2.err, dev: r9(chk2.B - tgtH) },
    hist, sameAsDecl: { kappa: kappa === F.kappa, AH: AH === F.AH }, sigAtU: { M: Q.sigOf(uM, kappa, uM), H: Q.sigOf(uH, AH, uH) }, nPlaced: 2 };
}

/* ───────── 本体の表 ───────── */
/** 表 B: 2 つの気体 × 基準の温度の倍(低い温度を含む)と K の点 —— 候補(指数 1/2)と主の列 */
export function bRows() {
  const rows = [];
  for (const k of ['M', 'H']) {
    const pts = DECL.tbMult.map((m) => ({ mult: m, T: m * TB(k), tag: 'tb' })).concat(DECL.TK.map((TK) => ({ mult: null, T: TK / MAIN.tau, tag: 'K', TKnom: TK })));
    for (const p of pts) { const c = Bcand(k, p.T);
      rows.push({ gas: k === 'H' ? 'H2' : 'He', tag: p.tag, mult: p.mult, T: p.T, TK: p.T * MAIN.tau, Bmain: c.Bm, B: c.B, err: c.err, diff: r9(c.B - c.Bm), BmainCm3: c.Bm * MAIN.vol, Bcm3: c.B * MAIN.vol, errCm3: c.err * MAIN.vol, diffCm3: r9((c.B - c.Bm) * MAIN.vol),
        dBbound: r9(c.dBbound), Bbound: r9(c.Bbound), dEmax: c.dEmax, nGuard: c.nGuard }); }
  }
  return rows;
}
/** 表 ab: 同じ温度の範囲(T_B の 0.5〜3 倍の 6 点)で当てた a・b と比 —— 候補と主の列(表 B の行から) */
export function abRows(B) {
  const out = {};
  for (const col of ['cand', 'main']) { const g = {};
    for (const gas of ['He', 'H2']) { const rs = DECL.abMult.map((m) => B.find((r) => r.gas === gas && r.tag === 'tb' && r.mult === m)), Ts = rs.map((r) => r.T);
      g[gas] = col === 'cand' ? fitLine(Ts, rs.map((r) => r.B), rs.map((r) => r.err)) : fitLine(Ts, rs.map((r) => r.Bmain), null); }
    out[col] = { He: g.He, H2: g.H2, bRatio: g.H2.b / g.He.b, aRatio: g.H2.a / g.He.a,
      bRatioErr: col === 'cand' ? (g.H2.b / g.He.b) * Math.hypot(g.H2.eb / g.H2.b, g.He.eb / g.He.b) : null, aRatioErr: col === 'cand' ? (g.H2.a / g.He.a) * Math.hypot(g.H2.ea / g.H2.a, g.He.ea / g.He.a) : null,
      TBlineK: { He: g.He.TBline * MAIN.tau, H2: g.H2.TBline * MAIN.tau } };
  }
  out.given = { bRatio: GIVEN.H2.b / GIVEN.He.b, aRatio: GIVEN.H2.a / GIVEN.He.a };
  out.dCand = { b: r9(out.cand.bRatio - out.main.bRatio), a: r9(out.cand.aRatio - out.main.aRatio) };
  return out;
}
/** 表 s: 指数の表(粘性の温度への依り方・粘性 300 K・押しの外れ ÷ 密度 300 K)。B300: 表 B の 300 K の行(指数 1/2) */
export function sRows(B) {
  const rows = [];
  const visc = (k, s, main) => { const u = etaUnit(k), pts = DECL.TKs.map((TK) => { const e = etaOf(k, TK / MAIN.tau, s, main); return { TK, eta: e.eta * u, err: e.err * u, etaEl: e.etaEl * u, blocks: e.blocks.map((v) => v * u), sigMean: e.sigMean }; });
    const slope = S.slopeLog(DECL.TKs, pts.map((p) => p.eta)), nb = pts[0].blocks.length, bs = Array.from({ length: nb }, (_, j) => S.slopeLog(DECL.TKs, pts.map((p) => p.blocks[j]))), bm = bs.reduce((x, y) => x + y) / nb;
    const slopeErr = Math.sqrt(bs.reduce((x, y) => x + (y - bm) ** 2, 0) / (nb - 1) / nb), p3 = pts.find((p) => p.TK === 300);
    return { pts: pts.map((p) => ({ TK: p.TK, eta: p.eta, err: p.err, etaEl: p.etaEl, sigMean: p.sigMean })), slope, slopeErr, eta300: p3.eta, eta300err: p3.err }; };
  for (const k of ['M', 'H']) { const gas = k === 'H' ? 'H2' : 'He', ss = k === 'H' ? DECL.sH : DECL.sGrid;
    for (const s of ss) { const v = visc(k, s, false), b = s === 0.5 ? (() => { const r = B.find((q) => q.gas === gas && q.tag === 'K' && Math.abs(q.TK - 300) < 1e-9); return { B: r.Bcm3, err: r.errCm3 }; })() : (() => { const c = Bcand(k, 300 / MAIN.tau, s); return { B: c.B * MAIN.vol, err: c.err * MAIN.vol }; })();
      rows.push({ gas, col: 'cand', s, slope: v.slope, slopeErr: v.slopeErr, eta300: v.eta300, eta300err: v.eta300err, B300: b.B, B300err: b.err, pts: v.pts }); }
    const vm = visc(k, 0.5, true), bm = B.find((q) => q.gas === gas && q.tag === 'K' && Math.abs(q.TK - 300) < 1e-9);
    rows.push({ gas, col: 'main', s: null, slope: vm.slope, slopeErr: vm.slopeErr, eta300: vm.eta300, eta300err: vm.eta300err, B300: bm.BmainCm3, B300err: null, pts: vm.pts });
    rows.push({ gas, col: 'given', s: null, slope: GIVEN.etaSlope[gas], slopeErr: null, eta300: GIVEN.eta300[gas], eta300err: null, B300: GIVEN.B300[gas], B300err: null, pts: null }); }
  return rows;
}
/** 表を全部作る(器の本体 —— 同期・settleRun が Math の関数をずらして走らせ直す) */
export function tablesAll() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const J = {};
  tabMain(); mark('tab');
  J.B = bRows(); mark('B');
  J.ab = abRows(J.B); mark('ab');
  J.s = sRows(J.B); mark('s');
  J.timing = tm;
  return J;
}
/** settle の後に足す欄(零試験・表 fit・まとめ・門)—— Math の関数をずらさない走行で 1 回 */
export function finish(J) {
  J.pure = { scenes: pureScenes() };
  J.pure.gates = pureGates(J.pure.scenes);
  J.fit = fitTable();
  const at = (gas, TK) => J.B.find((r) => r.gas === gas && r.tag === 'K' && Math.abs(r.TK - TK) < 1e-9), atm = (gas, m) => J.B.find((r) => r.gas === gas && r.tag === 'tb' && r.mult === m);
  const sr = (gas, s) => J.s.find((r) => r.gas === gas && r.col === 'cand' && r.s === s);
  J.summary = {
    B300: { He: { cand: at('He', 300).Bcm3, err: at('He', 300).errCm3, main: at('He', 300).BmainCm3 }, H2: { cand: at('H2', 300).Bcm3, err: at('H2', 300).errCm3, main: at('H2', 300).BmainCm3 } },
    low03: { He: { cand: atm('He', 0.3).Bcm3, main: atm('He', 0.3).BmainCm3, diff: atm('He', 0.3).diffCm3 }, H2: { cand: atm('H2', 0.3).Bcm3, main: atm('H2', 0.3).BmainCm3, diff: atm('H2', 0.3).diffCm3 } },
    ab: { cand: { b: J.ab.cand.bRatio, a: J.ab.cand.aRatio }, main: { b: J.ab.main.bRatio, a: J.ab.main.aRatio }, given: J.ab.given },
    s05: { He: sr('He', 0.5) && { slope: sr('He', 0.5).slope, eta300: sr('He', 0.5).eta300 }, H2: sr('H2', 0.5) && { slope: sr('H2', 0.5).slope, eta300: sr('H2', 0.5).eta300 } },
    fit: { kappa: J.fit.kappa, AH: J.fit.AH, rho: J.fit.rho }, nPlaced: DECL.nPlaced,
  };
  { const X = DECL.explored, q = J.s.find((r) => r.gas === 'He' && r.col === 'cand' && r.s === 0.25), cmp = (mine, ex) => ({ mine, explored: ex, relDiff: r9(Math.abs(mine - ex) / Math.abs(ex)) });
    J.explored = { He300: cmp(at('He', 300).B, X.He300), He300q: cmp(q.B300 / MAIN.vol, X.He300q), He03: cmp(atm('He', 0.3).B, X.He03), kappa: cmp(J.fit.kappa, X.kappa), AH: cmp(J.fit.AH, X.AH) }; }
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function gatesOf(J) {
  const nB = 2 * (DECL.tbMult.length + DECL.TK.length), nS = DECL.sGrid.length + DECL.sH.length + 4;
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === N_PURE,
    notReturn: J.pure.gates.z5 === true,
    placed2: DECL.nPlaced === 2 && DECL.used.length === 2 && J.fit.nPlaced === 2,
    fit: Number.isFinite(J.fit.kappa) && Number.isFinite(J.fit.AH) && J.fit.AHerr > 0,
    B: J.B.length === nB && J.B.every((r) => Number.isFinite(r.B) && Number.isFinite(r.Bmain) && r.err > 0),
    ab: ['cand', 'main'].every((c) => Number.isFinite(J.ab[c].bRatio) && Number.isFinite(J.ab[c].aRatio)),
    s: J.s.length === nS && J.s.filter((r) => r.col !== 'given').every((r) => Number.isFinite(r.slope) && Number.isFinite(r.eta300) && Number.isFinite(r.B300)),
    grid7: DECL.sGrid.length === 7 && DECL.sGrid[0] === 0.5,
  };
}
