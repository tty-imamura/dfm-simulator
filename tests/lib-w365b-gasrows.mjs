// 第365便b(統括の検証項目 R557): **論文 5 の気体の圧力 —— 2 列の表の、残りの行: 通常の水素の粘性・ヘリウムと水素の違う種の対の項・冪と引き合いの 2 × 2 と、行ごとの効き方・酸素と水(浅く)—— 純関数の lib**
//   原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」。原仮定者の文(2026-11-30)「酸素分子と水分子を比較対象に加える。主体はヘリウムと水素なので、深掘りはしない」。
//   形は替えない: 主の候補(押し返し 12 乗 + これまでの引き合い)と、並べる列 1(押し返し 9 乗 + 引き合い 6 乗)を、同じ大きさの 2 列で並べる。どの形も「候補」—— どちらが良い、とは書かない。
//   探索の lib(tests/lib-w358bq-hmix.mjs・tests/lib-w358br-hmfit.mjs・tests/lib-w358bs-twoby2.mjs —— 1 字も変えない)の口を import して呼ぶ。
//   酸素と水の口(下の「酸素と水」の塊)は、探索の lib の同じ名の口から、要る分だけ写した(押しの外れ・粘性・井戸の姿の純関数 —— 当ての口と、ほかの行の口は写していない)。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない(読むのは器)。当て直さない(当ての数は探索のまま)。
//
// ■ 乱数: 通常の水素の粘性(球に均す道)は、探索の lib の向きの表(tests/lib-w358bi-r6.mjs の tableG —— 向き 8000 本・既定の種 2 の、種つきの擬似乱数)を使う。
//   種は 1 本(既定の種 2)だけ —— 種を重ねた平均と幅は、数えていない(表に、そう書く)。ほかの口は乱数を使わない。
// ■ 落としているもの(探索の lib の注のまま): 水素の粘性 —— 向きに依る部分の粘性への効き(球に均した形)・回転の準位の移り。違う種の対 —— 線が回ることで曲線どうしが混ざる効き・
//   回転の準位が 2 つ上の分子の熱の重み・水素の伸び縮み・基底の打ち切り。酸素と水 —— 量子の効き(古典の式)・水の向きに依る引き合い。
export const LIB_VERSION = 'w365b-gasrows-lib-1';
import * as BQ from './lib-w358bq-hmix.mjs';
import * as BR from './lib-w358br-hmfit.mjs';
import * as S from './lib-w358bs-twoby2.mjs';
import * as P360 from './lib-w360e-softgasq.mjs';
const { J, L, Q, F, V, toT } = S;
export { BQ, BR, S, P360, J, L, Q, F, V, toT };

const fz = (a) => Object.freeze(a.slice());
/** 列の名(公開の字)—— 主の候補と並べる列 1。鏡の形(並べる列 2)は、この表に入れない */
export const COLS = Object.freeze({
  main: '主の候補(押し返し 12 乗 + これまでの引き合い)',
  col1: '並べる列 1(押し返し 9 乗 + 引き合い 6 乗)',
  given: '与えられた値(文献の値・未照合)',
});
/** 列の鍵 → 探索の lib の口の名(コードの中の名) */
export const FORM_KEY = Object.freeze({ main: 'old12', col1: 'r6nu9' });
export const LABELS = Object.freeze({ rec: '探索の走行の記録', given: '与えられた値(文献の値・未照合)', recordOnly: '記録だけ(表に入れない)' });
/** 宣言(走行の前に固定 —— 見た後に替えない) */
export const DECL = Object.freeze({
  etaKs: fz([100, 200, 300, 400, 500]),
  crossRule: 'a', crossKs: fz([50, 100]), crossSet: 1,
  o2Rows: Object.freeze({ O1: fz([100, 300, 400]), O2: fz([100, 300, 400]), W1: fz([350, 550, 800]) }),
  recTol: 1e-9,                                                    // 数え直した数 − 記録の数(粘性 %・依り方・cm³/mol)の門
  zero: Object.freeze({ z1: 1e-12, z2: 1e-12, z3: 1e-6 }),
  zeroList: fz(['z1', 'z2', 'z3']),
  random: '通常の水素の粘性 —— 向きの表 8000 本・既定の種 2(種 1 本・平均と幅は数えていない)',
  settle: '尺度の走り直し(settleRun)は、通常の水素の粘性 5 温度 × 2 つの形 —— 違う種の対(50・100 K・置き方 ア)は 1 回だけ',
  reduced: '器が数え直すのは、通常の水素の粘性(5 温度 × 2 つの形と依り方)・違う種の対の項(50・100 K・置き方 ア × 2 つの形)・酸素と水の押しの外れの残りの行(3 行 × 3 つの粒の形 × 2 つの形 —— 写した口)と、零試験 3 つだけ。'
    + 'ほかの温度の違う種の対(200〜500 K)・置き方 イ・ウ・数を 1 つ足した列・2 × 2・効き方・酸素と水の粘性と当ては、探索の走行の記録(1 走行が分の桁)',
  notCounted: fz(['箱(粒を動かす走行)', '当て直し', '酸素と水の量子の効き', '水の向きに依る引き合い']),
});

/* ───────── 水素の粘性・違う種の対(探索の lib の口を呼ぶ)───────── */
/** 通常の水素の粘性(球に均す道)—— 5 温度の η と、与えられた値との差 %・依り方(100・200・300・500 K の ln η の傾き) */
export function etaRows(col) {
  const f = FORM_KEY[col], r = BQ.etaH(BQ.PH[f], DECL.etaKs.slice());
  return { col, Rm: r.Rm, rows: r.rows.map((q, i) => ({ K: q.K, eta: q.eta, given: BQ.GIVEN.etaH.v[i], dPct: 100 * (q.eta / BQ.GIVEN.etaH.v[i] - 1) })), slope: r.slope, slopeGiven: BQ.GIVEN.slopeH };
}
/** ヘリウムと水素の違う種の対の項(置き方 rule・低い温度の道 = 回転の準位 パラ j 0, 2/オルト j 1, 3 の曲線)—— cm³/mol */
export function crossLow(col, rule = DECL.crossRule, Ks = DECL.crossKs, set = DECL.crossSet) {
  const f = FORM_KEY[col], P = BQ.crossRule(rule, BQ.PM[f], BQ.PH[f]), fm = BQ.formOf(P), CV = BQ.hmCurves(fm, set), b = BQ.hmBD(fm, CV, Ks.slice());
  return { col, rule, set, cross: { E: P.E, c: P.c }, rows: b.rows.map((q) => ({ K: q.K, B12: q.B12, given: BQ.GIVEN.B12.rows[q.K][0], d: q.B12 - BQ.GIVEN.B12.rows[q.K][0] })) };
}
/** 2 × 2 の角の効き(記録の 4 つの角の差から): 冪の効き = 冪 9 − 冪 12(引き合いを止めて)・引き合いの効き = 6 乗 − これまで(冪を止めて) */
export function twoByTwo(d) {
  return { nuWithOld: d.c9old - d.main, nuWith6: d.col1 - d.c12r6, attrAt12: d.c12r6 - d.main, attrAt9: d.col1 - d.c9old, sum: (d.col1 - d.main) };
}

/* ───────── 酸素と水(探索の lib の同じ名の口から写した —— 押しの外れ・粘性・井戸の姿)───────── */
// 写した口: UNIT・NA・volFromEll・RC・BOND_O2・HALF_O2・MASS・GIVEN_O2H2O(探索の lib の GIVEN)・FORMS・SHAPES・gasOf・kindOf・formOf・ONE・Bone・Bone12・TWO・siteSum・twoTable・Btwo・BtwoDirect・
//   sphereOf・wellAK・wellOfFn・chiU・QclU・etaCl・bmaxOf・slope5。写していない口: 当ての口(coarseStart・fit2・nelderMead —— この lib は当て直さない)・読む口(closer)・ほかの行の口。
export const UNIT = Object.freeze({ ell: F.UNITS.ell, tau: F.UNITS.tau, vol: F.UNITS.vol });
export const NA = 6.02214076e23;
export const volFromEll = () => NA * Math.pow(UNIT.ell * 1e-8, 3);
export const RC = 4;
export const BOND_O2 = 1.20752; // Å(与えられた値・文献の値・未照合)
export const HALF_O2 = 0.5 * BOND_O2 / UNIT.ell;
export const MASS = Object.freeze({ O2: 31.998, H2O: 18.015 }); // u(置いた数)
/** 与えられた値(文献の値・未照合)—— 酸素と水 */
export const GIVEN_O2H2O = Object.freeze({
  src: '与えられた値(文献の値・未照合)',
  O2: Object.freeze({
    fit: Object.freeze([[200, -49.66], [500, 7.476]]),
    rows: Object.freeze([[100, -193.94, 0.55], [300, -15.506, 0.10], [400, -0.654, 0.10]]),
    eta: Object.freeze({ K: Object.freeze([100, 200, 300, 400, 500]), v: Object.freeze([7.432, 14.55, 20.64, 25.86, 30.50]) }),
    etaNote: '100 K は、別の表では 7.7(3.6% 上)',
  }),
  H2O: Object.freeze({
    fit: Object.freeze([[400, -351.11], [700, -65.94]]),
    rows: Object.freeze([[350, -580.11, 11.60], [550, -130.18, 1.5], [800, -45.00, 1]]), // 幅は「目安」(1σ として扱わない)
    eta: Object.freeze({ K: Object.freeze([350, 400, 550, 700, 800]), v: Object.freeze([11.486, 13.355, 19.372, 25.563, 29.655]) }),
  }),
});
export const FORMS = Object.freeze(['old12', 'r6nu9']);
export const SHAPES = Object.freeze(['O1', 'O2', 'W1']);
export const gasOf = (shape) => (shape === 'W1' ? 'H2O' : 'O2');
export const kindOf = (form) => (form === 'old12' ? { kind: 'old', nu: 12 } : { kind: 'r6', nu: 9 });
export const formOf = (form, E, c) => { const k = kindOf(form); return J.mkForm(k.kind, E, c, k.nu); };
/** 1 つの中心の粒の古典の B(cm³/mol)—— 探索の lib の Bone から写した */
export const ONE = Object.freeze({ Rm: 8, nR: 160000, nRold: 40000 });
export function Bone(fm, K, o = {}) { const f = o.fine ?? 1, nR = (fm.kind === 'old' ? (o.nRold ?? ONE.nRold) : (o.nR ?? ONE.nR)) * f;
  const e = L.BexpG(toT(K), fm, o.m ?? 1, { Rm: ONE.Rm, nR }); return e.Bc * V; }
/** 1 次・2 次の量子の補正の大きさ(cm³/mol)—— 探索の lib の Bone12 から写した */
export function Bone12(fm, K, m) { const e = L.BexpG(toT(K), fm, m, { Rm: ONE.Rm, nR: fm.kind === 'old' ? ONE.nRold : ONE.nR }); return { cl: e.Bc * V, q1: e.B1 * V, q2: e.B2 * V }; }
/** 原子 2 個をつないだ粒(向きで均す)—— 探索の lib の TWO・siteSum・twoTable・Btwo・BtwoDirect・sphereOf から写した */
export const TWO = Object.freeze({ nth: 16, nphi: 16, h: 0.002, RmOld: 4.5, RmR6: 8 });
function siteSum(fm0, g, Rz, half) {
  const n1 = [Math.sin(g.t1), 0, Math.cos(g.t1)], n2 = [Math.sin(g.t2) * Math.cos(g.phi), Math.sin(g.t2) * Math.sin(g.phi), Math.cos(g.t2)];
  let s0 = 0, s1 = 0;
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const dx = half * (sb * n2[0] - sa * n1[0]), dy = half * (sb * n2[1] - sa * n1[1]), dz = Rz + half * (sb * n2[2] - sa * n1[2]), r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (!(r > 1e-12)) return [Infinity, 0]; if (!(r < fm0.reach)) continue; const b = fm0.b(r); s0 += b[0]; s1 += b[1]; }
  return [s0, s1];
}
export function twoTable(form, o = {}) {
  const half = o.half ?? HALF_O2, nth = o.nth ?? TWO.nth, nphi = o.nphi ?? TWO.nphi, h = o.h ?? TWO.h, k = kindOf(form), fm0 = J.mkForm(k.kind, 1, 1, k.nu);
  const Rm = o.Rm ?? (k.kind === 'old' ? TWO.RmOld : TWO.RmR6), nR = Math.round(Rm / h), grid = J.orientGrid(nth, nphi);
  const rows = grid.map((g) => { const b0 = new Float64Array(nR + 1), b1 = new Float64Array(nR + 1); b0[0] = Infinity;
    for (let i = 1; i <= nR; i++) { const s = siteSum(fm0, g, i * h, half); b0[i] = s[0]; b1[i] = s[1]; } return { w: g.w, b0, b1 }; });
  return { form, kind: k.kind, nu: k.nu, half, nth, nphi, h, Rm, nR, nOrient: grid.length, rows };
}
export function Btwo(TB, E, c, K) {
  const T = toT(K), h = TB.h, nR = TB.nR; let acc = 0;
  for (const row of TB.rows) { let s = 0; const b0 = row.b0, b1 = row.b1;
    for (let i = 1; i <= nR; i++) { const R = i * h, w = i === nR ? 0.5 : 1, u = E * b0[i] + c * b1[i], x = u / T; s += x > 700 ? w * R * R : w * R * R * (1 - Math.exp(-x)); }
    acc += row.w * s; }
  const tail = TB.kind === 'r6' ? L.tailB(T, 4 * E, 4 * c, TB.Rm, 4, TB.nu) : 0;
  return (2 * Math.PI * acc * h + tail) * V;
}
export function BtwoDirect(form, E, c, Ks, o = {}) {
  const half = o.half ?? HALF_O2, nth = o.nth ?? TWO.nth, nphi = o.nphi ?? TWO.nphi, h = o.h ?? TWO.h, k = kindOf(form), fm0 = J.mkForm(k.kind, 1, 1, k.nu);
  const Rm = o.Rm ?? (k.kind === 'old' ? TWO.RmOld : TWO.RmR6), nR = Math.round(Rm / h), grid = J.orientGrid(nth, nphi), Ts = Ks.map(toT), acc = new Float64Array(Ks.length);
  for (const g of grid) { const s = new Float64Array(Ks.length);
    for (let i = 1; i <= nR; i++) { const R = i * h, w = (i === nR ? 0.5 : 1) * R * R, b = siteSum(fm0, g, R, half), u = E * b[0] + c * b[1];
      for (let t = 0; t < Ts.length; t++) { const x = u / Ts[t]; s[t] += x > 700 ? w : w * (1 - Math.exp(-x)); } }
    for (let t = 0; t < Ts.length; t++) acc[t] += g.w * s[t]; }
  return Ks.map((K, t) => (2 * Math.PI * acc[t] * h + (k.kind === 'r6' ? L.tailB(Ts[t], 4 * E, 4 * c, Rm, 4, k.nu) : 0)) * V);
}
export function sphereOf(TB, E, c) {
  const u0 = new Float64Array(TB.nR + 1);
  for (let i = 0; i <= TB.nR; i++) { let a = 0; for (const row of TB.rows) a += row.w * (E * row.b0[i] + c * row.b1[i]); u0[i] = a; }
  const h = TB.h, Rm = TB.Rm, k = TB.kind;
  const ufn = (r) => { if (!(r < Rm)) return k === 'r6' ? 4 * E * Math.pow(r, -TB.nu) - 4 * c * Math.pow(r, -6) : 0; const x = r / h, i = Math.floor(x), f = x - i, a = u0[i], b = u0[i + 1]; return !Number.isFinite(a) || !Number.isFinite(b) ? Infinity : a * (1 - f) + b * f; };
  return { u0, ufn };
}
/** 井戸の姿 —— 探索の lib の wellAK・wellOfFn から写した */
export function wellAK(fm) { const w = S.wellOf(fm); return { r0A: w.r0 * UNIT.ell, rminA: w.rmin * UNIT.ell, wK: w.wK, r0: w.r0, rmin: w.rmin }; }
export function wellOfFn(ufn, lo = 0.5, hi = 5) { let rm = lo, um = Infinity, r0 = null; for (let r = lo; r < hi; r += 1e-4) { const v = ufn(r); if (v < um) { um = v; rm = r; } if (r0 === null && v < 0) r0 = r; }
  return { r0A: r0 * UNIT.ell, rminA: rm * UNIT.ell, wK: -um * UNIT.tau }; }
/** 粘性(古典の出会いの積分)—— 探索の lib の chiU・QclU・etaCl・bmaxOf・slope5 から写した */
export function chiU(b, Ek, ufn) {
  const f = (r) => 1 - (b * b) / (r * r) - ufn(r) / Ek; let lo = 0.2, hi = Math.max(b, 0.5) + 10;
  if (b < 1e-12) { while (f(lo) > 0) lo *= 0.9; } let r = hi; const dr = 0.001; while (r > lo && f(r) > 0) r -= dr; let a = r, c = r + dr; for (let i = 0; i < 80; i++) { const mm = 0.5 * (a + c); if (f(mm) > 0) c = mm; else a = mm; } const r0 = c;
  const N = 4000; let s = 0; for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, y = 1 - t * t, rr = r0 / y, g = 1 - (b * b * y * y) / (r0 * r0) - ufn(rr) / Ek; s += 2 * t / Math.sqrt(Math.max(g, 1e-300)) / N; }
  return Math.PI - 2 * (b / r0) * s;
}
export function QclU(Ek, ufn, bmax, N = 2000) { let q2 = 0, q1 = 0; for (let i = 0; i < N; i++) { const b = (i + 0.5) / N * bmax, c = Math.cos(chiU(b, Ek, ufn)); q2 += (1 - c * c) * b; q1 += (1 - c) * b; } return { q2: 2 * Math.PI * q2 * bmax / N, q1: 2 * Math.PI * q1 * bmax / N }; }
export function etaCl(K, ufn, m, bmax, n = 10) {
  const T = toT(K), gl = P360.gaussLaguerre(n), mu = m / 2, pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)); let s2 = 0;
  for (let i = 0; i < n; i++) { const x = gl.x[i], q = QclU(x * T, ufn, bmax); s2 += gl.w[i] * x ** 3 / 6 * q.q2; }
  const O22 = pre * s2; return { eta: 5 * T / (8 * O22) * P360.etaUnitM(), Om22: O22 };
}
export const bmaxOf = (kind, two = false) => (kind === 'old' ? (two ? TWO.RmOld : RC) : 8);
export function slope5(Ks, v) { return F.slopeLog(Ks.slice(), v.slice()); }
/** 酸素と水の押しの外れの残りの行(当ての数を渡す —— 器は記録から)。返す: [{K, B, given, width, d}] */
export function o2Rows(shape, form, E, c, TB = null) {
  const G = GIVEN_O2H2O[gasOf(shape)], Ks = DECL.o2Rows[shape];
  const Bf = shape === 'O2' ? ((t) => (K) => Btwo(t, E, c, K))(TB ?? twoTable(form)) : ((fm) => (K) => Bone(fm, K))(formOf(form, E, c));
  return Ks.map((K) => { const g = G.rows.find((r) => r[0] === K), B = Bf(K); return { K, B, given: g[1], width: g[2], d: B - g[1] }; });
}

/* ───────── 零試験(探索で通ったものを、同じ門で)───────── */
/** z1 違う種の対の置き方 3 つ: 2 つの気体に同じ数を渡すと、違う種の対の数が同じ種の数に戻る(2 つの形 × 2 つの気体 × 3 つの置き方 —— 相対 ≤ 1e-12) */
export function z1() {
  let mx = 0; const rows = [];
  for (const f of BQ.FORMS) for (const [g, P] of [['PM', BQ.PM[f]], ['PH', BQ.PH[f]]]) for (const rule of BQ.RULES) { const X = BQ.crossRule(rule, P, P), d = Math.max(Math.abs(X.E / P.E - 1), Math.abs(X.c / P.c - 1)); mx = Math.max(mx, d); rows.push({ form: f, gas: g, rule, d }); }
  return { what: '置き方 ア・イ・ウ: 2 つの気体が同じ数なら、違う種の対の数 = 同じ種の数(相対 ≤ ' + DECL.zero.z1 + ')', rows, max: mx, ok: mx <= DECL.zero.z1 };
}
/** z2 単位: 押しの外れの換算 N_A ℓ³ を、長さの単位から数え直した数が、前の lib の換算と同じ(相対 ≤ 1e-12) */
export function z2() { const a = volFromEll(), b = UNIT.vol, rel = Math.abs(a - b) / b; return { what: 'N_A ℓ³ を ℓ から数え直した数 = 前の lib の換算(相対 ≤ ' + DECL.zero.z2 + ')', mine: a, lib: b, max: rel, ok: rel <= DECL.zero.z2 }; }
/** z3 写した口 Bone: ヘリウム(主の候補・前の器の当てた数)の 300 K の古典の押しの外れが、前の器の正本の古典の列(canon —— 器が渡す)と相対 1e-6 の内 */
export function z3(canon) {
  const MQ = P360.MAIN_Q.M, b = Bone(J.mkForm('old', MQ.E, MQ.eps, 12), 300), rel = Math.abs(b - canon) / Math.abs(canon);
  return { what: '写した口 Bone で、ヘリウム(主の候補)の 300 K の古典の押しの外れ = 前の器の正本 tests/out/softgasq-360e.json の古典の列(相対 ≤ ' + DECL.zero.z3 + ')', mine: b, canon, max: rel, ok: Number.isFinite(rel) && rel <= DECL.zero.z3 };
}
export function pureScenes(canon) { return { z1: z1(), z2: z2(), z3: z3(canon) }; }

/* ───────── 本体(器の本体)───────── */
/** 通常の水素の粘性 5 温度 × 2 つの形(settleRun が Math の関数をずらして走らせ直す部分 —— 1 回 20 s の桁) */
export function body() {
  const t0 = Date.now(), eta = { main: etaRows('main'), col1: etaRows('col1') };
  return { eta, timing: { eta: { wallSec: (Date.now() - t0) / 1000 } } };
}
/** 違う種の対の項(50・100 K・置き方 ア × 2 つの形 —— 1 回だけ) */
export function bodyCross() { const t0 = Date.now(), cross = { main: crossLow('main'), col1: crossLow('col1') }; return { cross, timingC: { cross: { wallSec: (Date.now() - t0) / 1000 } } }; }
/** 酸素と水の押しの外れの残りの行(記録の当ての数から —— 1 回だけ) */
export function bodyO2(rows) {
  const t0 = Date.now(), out = [];
  for (const shape of SHAPES) for (const col of ['main', 'col1']) { const E = recFit(rows, shape, col, 'E'), c = recFit(rows, shape, col, 'c');
    for (const r of o2Rows(shape, FORM_KEY[col], E, c)) out.push({ shape, col, ...r }); }
  return { o2: out, timingO: { o2: { wallSec: (Date.now() - t0) / 1000 } } };
}

/* ───────── 記録との照らし合わせ・まとめ・門 ───────── */
const pick = (rows, f) => { const h = rows.filter(f); return h.length === 1 ? h[0].value : null; };
/** 記録の当ての数(酸素と水) */
export const recFit = (rows, shape, col, q) => pick(rows, (r) => r.set === 'o2h2o' && r.shape === shape && r.col === col && r.qty === q);
/** 数え直した数と記録の数の照らし(行ごと) */
export function recCompare(J0, rows) {
  const out = [];
  for (const col of ['main', 'col1']) {
    const e = J0.eta[col];
    for (const q of e.rows) out.push({ part: 'eta', col, K: q.K, mine: q.dPct, rec: pick(rows, (r) => r.set === 'etaH' && r.col === col && r.qty === 'etaPct' && r.K === q.K) });
    out.push({ part: 'eta', col, K: null, mine: e.slope, rec: pick(rows, (r) => r.set === 'etaH' && r.col === col && r.qty === 'slope') });
    for (const q of J0.cross[col].rows) out.push({ part: 'cross', col, K: q.K, mine: q.d, rec: pick(rows, (r) => r.set === 'cross' && r.col === col && r.qty === 'dB12' && r.K === q.K && r.rule === 'a') });
  }
  for (const q of J0.o2) out.push({ part: 'o2', col: q.col, shape: q.shape, K: q.K, mine: q.d, rec: pick(rows, (r) => r.set === 'o2h2o' && r.qty === 'dB' && r.col === q.col && r.shape === q.shape && r.K === q.K) });
  for (const r of out) r.d = r.rec === null ? null : r.mine - r.rec;
  return out;
}
export const N_CMP = 2 * (DECL.etaKs.length + 1 + DECL.crossKs.length) + 2 * (DECL.o2Rows.O1.length + DECL.o2Rows.O2.length + DECL.o2Rows.W1.length);
/** 記録との照らしの行(cmp)の鍵の組 [part, col, shape, K] の、決まった全部(第367便b —— 宣言 FORM_KEY・DECL.etaKs・DECL.crossKs・DECL.o2Rows から作る。粘性の依り方の行は K = null・shape の無い行は null。門 rec が、行の鍵の組とちょうど 1 対 1 で照らす) */
export const CMP_KEYS = fz([
  ...Object.keys(FORM_KEY).flatMap((col) => [...DECL.etaKs.map((Kk) => ['eta', col, null, Kk]), ['eta', col, null, null], ...DECL.crossKs.map((Kk) => ['cross', col, null, Kk])]),
  ...Object.entries(DECL.o2Rows).flatMap(([shape, Ks]) => Object.keys(FORM_KEY).flatMap((col) => Ks.map((Kk) => ['o2', col, shape, Kk]))),
].map((k) => JSON.stringify(k)));
export const cmpKey = (r) => JSON.stringify([r.part, r.col, r.shape === undefined ? null : r.shape, r.K]);
/** 行の鍵の並び ks が、決まった全部 want と、ちょうど 1 対 1(件数が同じ・重なりなし・全部が在る) */
export const keysOnce = (ks, want) => ks.length === want.length && new Set(ks).size === ks.length && want.every((k) => ks.includes(k));
/** settle の後に足す欄(零試験・記録との照らし・門)—— unstable は settleRun の尺度で構造が変わる葉の数。J0.recRows・J0.canon は器が置く */
export function finish(J0, unstable = 0) {
  J0.pure = { scenes: pureScenes(J0.canon) };
  J0.pure.gates = Object.fromEntries(Object.entries(J0.pure.scenes).map(([k, v]) => [k, !!v.ok]));
  J0.settleUnstable = unstable;
  J0.cmp = recCompare(J0, J0.recRows);
  J0.twoByTwo = (() => { const d = {}; for (const k of ['main', 'col1']) d[k] = pick(J0.recRows, (r) => r.set === 'twoby2' && r.qty === 'he5' && r.col === k);
    for (const k of ['c12r6', 'c9old']) d[k] = pick(J0.recRows, (r) => r.set === 'twoby2' && r.qty === 'he5' && r.col === 'other' && r.sub === k); return { he5: d, effect: twoByTwo(d) }; })();
  delete J0.recRows;
  J0.summary = { maxRecDiff: Math.max(...J0.cmp.map((r) => (r.d === null ? Infinity : Math.abs(r.d)))), nCmp: J0.cmp.length,
    etaSlope: { main: J0.eta.main.slope, col1: J0.eta.col1.slope, given: J0.eta.main.slopeGiven } };
  J0.gates = gatesOf(J0); J0.ok = Object.values(J0.gates).every(Boolean);
  return J0;
}
export function gatesOf(J0) {
  const fin = (x) => Number.isFinite(x);
  return {
    pure: Object.keys(J0.pure.gates).length === DECL.zeroList.length && DECL.zeroList.every((k) => Object.keys(J0.pure.gates).filter((g) => g === k).length === 1 && J0.pure.gates[k] === true),
    recount: ['main', 'col1'].every((c) => J0.eta[c].rows.length === DECL.etaKs.length && J0.eta[c].rows.every((q) => fin(q.dPct)) && fin(J0.eta[c].slope) && J0.cross[c].rows.length === DECL.crossKs.length && J0.cross[c].rows.every((q) => fin(q.B12)))
      && J0.o2.length === N_CMP - 2 * (DECL.etaKs.length + 1 + DECL.crossKs.length) && J0.o2.every((q) => fin(q.d)),
    rec: J0.cmp.length === N_CMP && J0.cmp.every((r) => r.d !== null && Math.abs(r.d) <= DECL.recTol) && keysOnce(J0.cmp.map(cmpKey), CMP_KEYS) && J0.cmp.every((r) => typeof r.d === 'number' && Number.isFinite(r.d)),
    settle: J0.settleUnstable === 0,
  };
}
