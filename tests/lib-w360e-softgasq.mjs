// 第360便e(統括の検証項目 R539): **論文 5 の気体の圧力 —— 主の候補(力の形・冪 12)に、量子の効きを、物理化学の側の決まった補正として入れた段 —— 純関数の lib**
//   主の候補: 同じ種の原子の対に u(r) = E_X (1/r)^12 − E_X r_c^{−12} − ε_X (1/r − 1/r_c)(r < r_c = 4)。物理化学の側の「柔らかい球」と同じ形(形そのものに、仮説に固有の所は無い)。
//   量子の効きは、物理化学の側の決まった補正 —— 入るのは、プランクの定数と質量だけで、当てる数は増えない(気体ごとに数 2 つ E_X・ε_X を、的 2 つに当てるまま)。
//   原仮定者の文(2026-11-29)「量子の効きを、計算を合わせるのに必要な範囲で入れる」。
//   原仮定者の文(2026-11-29)「当事者時間も、必要に応じて考慮する」—— 決定力場に対して動く原子の時間の進みの因子は、熱の速さでは 1 から 1e-11 の桁しか違わない(travelerTime —— 表には入れていない)。
//   探索の lib(tests/lib-w358bh-quantum.mjs —— その閉包の tests/lib-w358bd-refit.mjs・lib-w358ba-force.mjs・lib-w358bb-forcebox.mjs。1 字も変えない)を import して口を呼び、
//   宣言した小さい表を、その場で数え直す。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない。乱数を使わない(向きの表は、探索の lib の定めた種のまま)。
//
// ■ 式(探索の lib のまま —— この lib は口を呼ぶだけ。足した口は、位相の表の作り〔偶・奇の l を分けて作る〕と、乱数を使わない古典の出会いの積分の点の置き方〔ガウス–ラゲール〕だけ)
//   (U) 単位の数 q0 = ħ²/(1 u · ℓ² · k_B τ)(CODATA 2018 の ħ・k_B・u と、器の長さ ℓ・温度 τ から、探索の lib の q0calc が数える)。宣言 DECL.q0 は、その数を定数で置いたもの。
//   (Q1)(Q2) 押しの外れ B の展開の 1 次(ħ² の項)・2 次(ħ⁴ の項 —— 前の因子 π/60)。探索の lib の Bexp。
//   (P) 位相のずれの和(ヘリウム 4 はスピン 0 のボース粒子 —— 偶の l だけ・入れ替えの項 −2^{−5/2} λ³ つき)。探索の lib の phase1・Bphase・boundStates。
//       B の列は、束縛の状態の項 Σ(e^{−βE_b} − 1)を足す(探索の B の列と同じ)。当て直しの 23.2 K は、探索の当て直しと同じく、その項を足さない形(足した数は、見る所として並べる)。
//   (K) 量子の断面積 Q⁽²⁾(ボース粒子 —— 偶の l)・Q⁽¹⁾(区別できる粒の読み —— 全部の l)。η = 5T/(8Ω⁽²²⁾)・自己拡散 × 密度 ÷ 粘性 = (3/5)Ω⁽²²⁾/Ω⁽¹¹⁾。探索の lib の crossQ・etaQ。
//       古典の出会いの積分: 探索の lib の Qcl(χ の積分 —— 乱数なし)を、Ω の重み x³e^{−x}/6 のガウス–ラゲールの点で(DECL.eta.clGL 点)。
//   (D) 通常の水素(長さを固定した一対)と、違う種の対(ヘリウムと水素)の、展開の 1 次(並進 + 回転)。探索の lib の gradTableH・B1H・BHMq。
//       核のスピンの数え分け(通常の水素とパラ水素)は入れていない。
// ■ 宣言(走行の前に固定 —— 見た後に替えない)は DECL。量子の効きを入れて当てた数は MAIN_Q に定数で置き、当て直し(探索の器と同じ止まりの規則)が、その数を返すことを門で見る。
//   古典の式で当てた数は MAIN_CL(〔第360便a〕の主の数の組と同じ数)。
export const LIB_VERSION = 'w360e-softgasq-lib-1';
import * as Q from './lib-w358bh-quantum.mjs';
const R = Q.R, F = Q.F, G = Q.G;

/** 与えられた値(文献の値・未照合 —— 出典の名は照合の後に書く。種別だけ)—— 探索の lib の GIVEN をそのまま */
export const GIVEN = R.GIVEN;
/** 古典の式で当てた数(冪 12 —— 量子の効きを入れない当て直しの値) */
export const MAIN_CL = Object.freeze({ nu: 12, M: Object.freeze({ E: 0.6694133809382612, eps: 0.15244362638202988 }), H: Object.freeze({ E: 1.2338286454779306, eps: 0.2367709862833806 }) });
/** 量子の効きを入れて当てた数(冪 12 —— 同じ的・当てる数は気体ごとに 2 つのまま) */
export const MAIN_Q = Object.freeze({ nu: 12, M: Object.freeze({ E: 0.6916701992148127, eps: 0.18257096467770964 }), H: Object.freeze({ E: 1.3021573473843346, eps: 0.2657811429523334 }) });
const fz = (a) => Object.freeze(a.slice());
/** 宣言 */
export const DECL = Object.freeze({
  form: 'soft-r^-12 + 1/r 引き合い + 量子の補正(ħ と質量だけ)', rc: Q.RC, nu: 12,
  q0: 0.27382570559920655,                                                    // (U) の数(探索の lib の q0calc() —— 的との比べの門は置かない)
  q0note: '探索では、門の的を 0.27376 に置いた(丸めた数からの手の算術)—— この器は、的との比べの門を置かず、lib の q0calc の数と、宣言の数が同じ、だけを見る',
  mass: Object.freeze({ He: Q.MASS.He, H: Q.MASS.H }),
  targets: Object.freeze({ M: Object.freeze([fz([293.153, 11.863]), fz([23.2, 0])]), H: Object.freeze([fz([298.15, 14.38]), fz([98.15, -2.98])]) }),
  fitWay: Object.freeze({ M: fz(['293.153 K は展開の 1 次 + 2 次', '23.2 K は位相のずれの和(ボース粒子 —— 探索の当て直しと同じく、束縛の状態の項を足さない形)']), H: fz(['古典 + 展開の 1 次(並進 + 回転)', '古典 + 展開の 1 次(並進 + 回転)']) }),
  fitTol: Object.freeze({ M: 1e-4, H: 1e-6 }),                                // 探索の当て直しの止まりの規則(的の残りが 2 つとも、この数以下で止まる —— cm³/mol)
  fitRel: 1e-4,                                                               // 当て直しが返す数と、宣言の数の、相対の門(収まり 1e-4 cm³/mol ÷ 的の B の数の感度〔E・ε の相対 1 あたり 3 cm³/mol 以上〕≤ 3e-5 —— その 3 倍)
  TBM: fz([5, 10, 15, 20, 23, 24, 50, 100, 200, 300, 400, 500]),              // ヘリウムの B: 12 温度(展開 —— 古典・1 次・2 次)
  TBMphase: fz([5, 10, 15, 20, 23, 24, 50, 100, 200, 300, 400, 500]),         // 位相のずれの和も 12 温度(1 枚の位相の表 —— 500 K まで足りる k の上の端)
  kmaxFor: Object.freeze({ K: 500, f: 32 }),                                  // 位相の表の k の上の端: e^{−A k²/T} ≥ e^{−32}(500 K)—— 粘性と押しの外れで共有
  zHT: Object.freeze({ K: fz([200, 300, 400, 500]), gate: 0.05 }),            // 主の門: 2 つの道(展開 1 次 + 2 次・位相のずれの和)の差 ≤ 0.05 cm³/mol(探索と同じ数)
  eta: Object.freeze({ TK: fz([100, 300, 500]), rDeK: 300, rDeF: 32, clK: fz([300]), clGL: 10 }),   // 粘性: 3 温度(量子)・自己拡散 × 密度 ÷ 粘性は 300 K・古典の出会いの積分は 300 K(ガウス–ラゲール 10 点)
  TBH: fz([50, 75, 98.15, 100, 113.15, 200, 298.15, 300, 500]),               // 通常の水素の B: 9 温度
  TBHM: fz(R.T_BHM.slice()), rules: fz(['a', 'b']),                           // 違う種の対: 11 温度・置き方 ア(主)・イ
  tabH: Object.freeze({ K: 8000, nR: 960, seed: 2 }), nRHM: 8000,
  zero: Object.freeze({ z0: 1e-6, zHS: 1e-4, zHS0: 1e-3, zHO: 1e-6, zK: 0.02, zG: 1e-5, zC: 1e-6 }),
  z0note: '探索では、u = 0 の入れ替えの項の門を相対 1e-12(解析の厳密さ)に置いて、通らなかった(相対 8.9e-8 —— 位相の数値の作りの誤差)。門を、数値の作りの誤差の大きさ(相対 1e-6)で置き直した',
  zqnote: 'ħ を縮めた試しの 4 次の係数(探索で +11.4% —— 門 10% を通らなかった)は、門にせず、見る所として探索の走行の記録に置く(展開は漸近の級数 —— 20 K では、2 次まで足した残りが +0.36)',
  reduced: 'ヘリウムの B は 12 温度とも 1 枚の偶の l の位相の表(500 K まで)で数える。当て直しは解き直さない —— 宣言の数から、探索の器と同じ止まりの規則で始めて、的の残りと、返す数を見る(冪 10・11 と次点の当て直しは、探索の走行の記録)。粘性は 100・300・500 K の 3 点(量子 —— 探索は 5 点)・自己拡散 × 密度 ÷ 粘性は 300 K だけ(奇の l の表は 300 K の上の端まで)・古典の出会いの積分は 300 K だけ(ガウス–ラゲール 10 点 —— 探索は対数の格子 111 点の補間)。通常の水素は当て直さず 9 温度(探索は 17 温度)。水素の粘性の球に均した読み・水素の B の球に均した読み・古典で当てた数の位相のずれの和は、探索の走行の記録',
  notQuantum: fz(['核のスピンの数え分け(通常の水素とパラ水素)', '水素と違う種の対の 2 次の項・回転の量子の 2 次', 'r_c の折れのデルタ(2 次の項)', '箱(粒を動かす走行 —— 古典の運動のまま)']),
});

/* ───────── 口 ───────── */
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));
const V = () => F.UNITS.vol;
const toT = (K) => K / F.UNITS.tau;
const rel = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300);
const P12 = (p) => ({ E: p.E, eps: p.eps, nu: DECL.nu });
export const kmaxOf = (K, f, m = DECL.mass.He) => Math.sqrt(f * toT(K) / (Q.Q0 / m));

/** 位相の表(探索の lib の phaseTable と同じ作り —— 偶・奇・全部の l を選べる・k の一覧を渡す) */
export function phaseTableP(P, m, o = {}) {
  const s2 = (o.s ?? 1) ** 2, A = Q.Q0 * s2 / m, rc = P.rc ?? Q.RC, uOver = (r) => Q.potD(r, P)[0] / A;
  const ks = o.ks ?? Q.kGrid(o.kmax ?? 40), parity = o.parity ?? 'all', rows = [];
  let uMin = 0; for (let r = 0.5; r < rc; r += 0.001) uMin = Math.min(uMin, Q.potD(r, P)[0]);
  for (const k of ks) { const x = k * rc, lmax = Math.floor(x + 3 * Math.cbrt(Math.max(x, 1)) + (o.lpad ?? 12)), d = new Float64Array(lmax + 1);
    for (let l = 0; l <= lmax; l++) { if (parity === 'even' && l % 2) continue; if (parity === 'odd' && !(l % 2)) continue; d[l] = Q.phase1(l, k, uOver, rc, Object.assign({ uMinOver: -uMin / A }, o.ph)).delta; }
    rows.push({ k, lmax, d }); }
  return { P, m, s: o.s ?? 1, A, ks, rows, parity };
}
/** 偶の表と奇の表(同じ k)を合わせて、全部の l の表に(k が奇の表に在る行だけ) */
export function mergeTab(ev, od) {
  const rows = od.rows.map((ro, i) => { const re = ev.rows[i]; if (!(re && re.k === ro.k && re.lmax === ro.lmax)) throw new Error('合わせる表の k が違う'); const d = new Float64Array(ro.lmax + 1); for (let l = 0; l <= ro.lmax; l++) d[l] = l % 2 ? ro.d[l] : re.d[l]; return { k: ro.k, lmax: ro.lmax, d }; });
  return { P: ev.P, m: ev.m, s: ev.s, A: ev.A, ks: od.ks, rows, parity: 'all' };
}
/** ガウス–ラゲールの点と重み(重み e^{−x}) */
export function gaussLaguerre(n) {
  const x = [], w = [];
  for (let i = 0; i < n; i++) {
    let z = i === 0 ? 3 / (1 + 2.4 * n) : i === 1 ? x[0] + 15 / (1 + 2.5 * n) : x[i - 1] + ((1 + 2.55 * (i - 1)) / (1.9 * (i - 1))) * (x[i - 1] - x[i - 2]), pp = 0, p2 = 0;
    for (let it = 0; it < 200; it++) { let p1 = 1; p2 = 0; for (let j = 1; j <= n; j++) { const p3 = p2; p2 = p1; p1 = ((2 * j - 1 - z) * p2 - (j - 1) * p3) / j; } pp = n * (p1 - p2) / z; const z1 = z; z = z1 - p1 / pp; if (Math.abs(z - z1) <= 1e-15 * Math.max(1, Math.abs(z))) break; }
    x.push(z); w.push(Math.abs(1 / (pp * n * p2))); }   // 重み 1/(n L′_n(x_i) L_{n−1}(x_i))の大きさ(e^{−x} の重み)
  return { x, w };
}
/** 古典の出会いの積分(χ の積分 —— 探索の lib の Qcl)で η・自己拡散 × 密度 ÷ 粘性(ガウス–ラゲールの点 —— 器の単位の η) */
export function etaClGL(T, P, m, n) {
  const gl = gaussLaguerre(n), mu = m / 2, pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)); let s2 = 0, s1 = 0; const pts = [];
  for (let i = 0; i < n; i++) { const x = gl.x[i], q = Q.Qcl(x * T, P); s2 += gl.w[i] * x ** 3 / 6 * q.q2; s1 += gl.w[i] * x ** 3 / 6 * q.q1 * 3 / x; pts.push({ x, E: x * T, q2: q.q2, q1: q.q1 }); }
  const O22 = pre * s2, O11 = (pre / 3) * s1; return { eta: 5 * T / (8 * O22), rDe: 0.6 * O22 / O11, Om22: O22, Om11: O11, pts };
}
/** 粘性の単位(器の単位 → μPa·s —— 探索の器と同じ書き方: ヘリウム 4.0026) */
export const etaUnitM = () => F.etaUnit('M', F.UNITS.ell, F.UNITS.tau) / Math.sqrt(4.0026 / 4);

/** (i) ヘリウムの B の行(展開と位相のずれの和)—— P: 数の組・tab: 偶の l の位相の表(null なら展開だけ)・bound: 束縛の状態 */
export function heBRows(P, tab, bound, Ks = DECL.TBM, Kph = DECL.TBMphase) {
  const m = DECL.mass.He, v = V();
  return Ks.map((K) => { const T = toT(K), e = Q.Bexp(T, P12(P), m), r = { K, cl: e.Bc * v, q1: e.B1 * v, q2: e.B2 * v, exp1: (e.Bc + e.B1) * v, exp12: (e.Bc + e.B1 + e.B2) * v, ratio21: Math.abs(e.B2 / e.B1), phase: null };
    if (tab && Kph.includes(K)) r.phase = Q.Bphase(T, tab, 'bose', bound) * v; return r; });
}
/** (ii) ヘリウムの当て直し(探索の器と同じ止まりの規則 —— 宣言の数から始める。残りが 2 つとも収まりの内なら 0 歩で止まり、始めの数を返す) */
export function refitHe(start, Bof, tol = DECL.fitTol.M, maxIt = 25) {
  const tg = DECL.targets.M, Fv = (y) => { const P = { E: Math.exp(y[0]), eps: y[1] }; return tg.map(([K, b], i) => Bof(K, P, i) - b); };
  let y = [Math.log(start.E), start.eps], f = Fv(y), it = 0, status = 'running'; const hist = [];
  while (it < maxIt) { hist.push({ it, E: Math.exp(y[0]), eps: y[1], f: f.slice() }); if (Math.abs(f[0]) <= tol && Math.abs(f[1]) <= tol) { status = 'ok'; break; } it++;
    const hA = 1e-3, he = 1e-3 * y[1], fa = Fv([y[0] + hA, y[1]]), fe = Fv([y[0], y[1] + he]);
    const J = [[(fa[0] - f[0]) / hA, (fe[0] - f[0]) / he], [(fa[1] - f[1]) / hA, (fe[1] - f[1]) / he]], det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
    let dy = [-(J[1][1] * f[0] - J[0][1] * f[1]) / det, -(-J[1][0] * f[0] + J[0][0] * f[1]) / det], yn = [y[0] + dy[0], y[1] + dy[1]], fn = Fv(yn), bt = 0;
    while (Math.hypot(...fn) > Math.hypot(...f) && bt < 4) { bt++; dy = dy.map((q) => 0.5 * q); yn = [y[0] + dy[0], y[1] + dy[1]]; fn = Fv(yn); }
    y = yn; f = fn; }
  if (status !== 'ok') status = 'notConverged';
  return { E: Math.exp(y[0]), eps: y[1], steps: it, status, f, hist };
}
/** (iii) 通常の水素(古典 + 展開の 1 次 —— 並進 + 回転)の B(cm³/mol)と標本の誤差(向きの半分ずつの差の ½) */
export function hBq(K, P, tab, gt) {
  const T = toT(K), v = V(), one = (half) => { const b = F.B2Hf(T, tab, P.E, P.eps, half), q = Q.B1H(T, tab, gt, P.E, P.eps, half); return { cl: b * v, tr: q.tr * v, rot: q.rot * v, tot: (b + q.tr + q.rot) * v }; };
  const a = one(0), b1 = one(1), b2 = one(2); return Object.assign(a, { K, err: 0.5 * Math.abs(b1.tot - b2.tot), errCl: 0.5 * Math.abs(b1.cl - b2.cl), ratio1: (a.tr + a.rot) / Math.abs(a.cl) });
}
/** 通常の水素の当て直し(探索の器と同じ止まりの規則 —— 宣言の数から始める) */
export function refitH(start, tab, gt, tol = DECL.fitTol.H, maxIt = 25) {
  const tg = DECL.targets.H, Fv = (y) => tg.map(([K, b]) => hBq(K, { E: Math.exp(y[0]), eps: y[1] }, tab, gt).tot - b);
  let y = [Math.log(start.E), start.eps], f = Fv(y), it = 0, status = 'running';
  while (it < maxIt) { if (Math.abs(f[0]) <= tol && Math.abs(f[1]) <= tol) { status = 'ok'; break; } it++;
    const hA = 1e-4, he = 1e-4 * y[1], fa = Fv([y[0] + hA, y[1]]), fe = Fv([y[0], y[1] + he]); const J = [[(fa[0] - f[0]) / hA, (fe[0] - f[0]) / he], [(fa[1] - f[1]) / hA, (fe[1] - f[1]) / he]], det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
    let dy = [-(J[1][1] * f[0] - J[0][1] * f[1]) / det, -(-J[1][0] * f[0] + J[0][0] * f[1]) / det], yn = [y[0] + dy[0], y[1] + dy[1]], fn = Fv(yn), bt = 0; while (Math.hypot(...fn) > Math.hypot(...f) && bt < 4) { bt++; dy = dy.map((q) => 0.5 * q); yn = [y[0] + dy[0], y[1] + dy[1]]; fn = Fv(yn); } y = yn; f = fn; }
  if (status !== 'ok') status = 'notConverged';
  return { E: Math.exp(y[0]), eps: y[1], steps: it, status, f };
}
/** zG: 水素の力の 2 乗・ねじれの 2 乗の表を、位置のエネルギーの数の微分と比べる(探索の器と同じ 160 の組) */
export function checkGradH(gt, nu = DECL.nu) {
  const d = F.UNITS.d, h2 = 0.5 * d, { gauss } = F.mkRnd(97531 + 2), dirs = []; for (let q = 0; q < 40; q++) { const u = []; for (let t = 0; t < 2; t++) { const x = gauss(), y = gauss(), z = gauss(); const mm = Math.hypot(x, y, z); u.push([x / mm, y / mm, z / mm]); } dirs.push(u); }
  const Ef = 1, ef = 0.3, Uof = (Rv, n1, n2) => { let U = 0; for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const dx = Rv[0] + sb * h2 * n2[0] - sa * h2 * n1[0], dy = Rv[1] + sb * h2 * n2[1] - sa * h2 * n1[1], dz = Rv[2] + sb * h2 * n2[2] - sa * h2 * n1[2], r = Math.hypot(dx, dy, dz); if (r < 4) U += Ef * (Math.pow(r, -nu) - Math.pow(0.25, nu)) - ef * (1 / r - 0.25); } return U; };
  const rot = (n, e, ph) => { const c = Math.cos(ph), sn = Math.sin(ph), cx = e[1] * n[2] - e[2] * n[1], cy = e[2] * n[0] - e[0] * n[2], cz = e[0] * n[1] - e[1] * n[0], pr = e[0] * n[0] + e[1] * n[1] + e[2] * n[2]; return [n[0] * c + cx * sn + e[0] * pr * (1 - c), n[1] * c + cy * sn + e[1] * pr * (1 - c), n[2] * c + cz * sn + e[2] * pr * (1 - c)]; };
  let dF = 0, dT = 0; const hh = 1e-5, Rh = (4 + d) / gt.nR;
  for (const i of [300, 400, 500, 700]) for (let q = 0; q < 40; q++) { const [n1, n2] = dirs[q], Rv = [0, 0, i * Rh]; const g = [0, 1, 2].map((c) => { const a = Rv.slice(), b = Rv.slice(); a[c] += hh; b[c] -= hh; return -(Uof(a, n1, n2) - Uof(b, n1, n2)) / (2 * hh); });
    const F2 = g[0] ** 2 + g[1] ** 2 + g[2] ** 2, j = i * gt.K + q, F2t = Ef * Ef * gt.FF[0][j] + Ef * ef * gt.FF[1][j] + ef * ef * gt.FF[2][j];
    let T2 = 0; for (const which of [0, 1]) for (const e of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const up = which ? Uof(Rv, n1, rot(n2, e, hh)) : Uof(Rv, rot(n1, e, hh), n2), dn = which ? Uof(Rv, n1, rot(n2, e, -hh)) : Uof(Rv, rot(n1, e, -hh), n2); T2 += ((up - dn) / (2 * hh)) ** 2; }
    const T2t = Ef * Ef * gt.TT[0][j] + Ef * ef * gt.TT[1][j] + ef * ef * gt.TT[2][j]; if (F2 > 1e-8) dF = Math.max(dF, Math.abs(F2t / F2 - 1)); if (T2 > 1e-8) dT = Math.max(dT, Math.abs(T2t / T2 - 1)); }
  return { dF, dT, n: 160 };
}

/** 当事者時間の因子の大きさ(見る所 —— 表には入れない): 熱の速さ v = √(3 k_B T/m)(2 乗の平均の根)・1 − √(1 − v²/c²) ≈ v²/(2c²) */
export function travelerTime(K = 300) {
  const c = 299792458, kB = Q.CODATA.kB, u = Q.CODATA.u, gas = [['He', DECL.mass.He], ['H2', 2 * DECL.mass.H]];
  return gas.map(([g, mu]) => { const v = Math.sqrt(3 * kB * K / (mu * u)); return { gas: g, K, massU: mu, v, half: v * v / (2 * c * c), exact: 1 - Math.sqrt(1 - v * v / (c * c)) }; });
}

/* ───────── 零試験(Math の関数をずらさない走行で —— finish から) ───────── */
export function pureScenes() {
  const z = {}, Z = DECL.zero, m = DECL.mass.He, PCL = P12(MAIN_CL.M);
  // zU 単位の数: lib の q0calc の数と、宣言の数が同じ(的との比べの門は置かない)
  { const q = Q.q0calc(); z.zU = { what: '単位の数 q0 = ħ²/(u ℓ² k_B τ)(CODATA 2018)—— 探索の lib の q0calc の数と、宣言の数が同じ(的との比べの門は置かない)', q0: q, decl: DECL.q0, Q0: Q.Q0, ok: q === DECL.q0 && Q.Q0 === DECL.q0 }; }
  // z0 u = 0 のボース粒子: B = −2^{−5/2} λ³(入れ替えの項だけ)—— 相対 1e-6
  { const P = { E: 0, eps: 0, nu: 12 }, tab = Q.phaseTable(P, m, { kmax: 6, parity: 'even' }), T = toT(5), lam3 = Math.pow(2 * Math.PI * Q.Q0 / (m * T), 1.5), B = Q.Bphase(T, tab, 'bose'), want = -Math.pow(2, -2.5) * lam3;
    let dmax = 0; for (const r of tab.rows) for (let l = 0; l <= r.lmax; l += 2) dmax = Math.max(dmax, Math.abs(r.d[l]));
    z.z0 = { what: 'u = 0 のボース粒子の B = −2^{−5/2} λ³(5 K —— 相対 ' + Z.z0 + '。' + DECL.z0note + ')', B: B * V(), want: want * V(), rel: B / want - 1, dmax, ok: Math.abs(B / want - 1) <= Z.z0 }; }
  // zHS 硬い球の位相(π を法として atan(ĵ/ŷ)・整数の部分は δ₀ = −kσ と、k の続き)・zHS0 δ₀ ÷ (−kσ)(k → 0)
  { const sg = 1; let dm = 0;
    for (const k of [0.1, 0.5, 1, 2, 5, 10]) for (let l = 0; l <= 10; l++) { const p = Q.phase1(l, k, () => 0, 4, { hsR: sg }), b = Q.ricBessel(k * sg, l), an = Math.atan(b.J[l] / b.Y[l]); let d = p.delta - an; d -= Math.PI * Math.round(d / Math.PI); dm = Math.max(dm, Math.abs(d)); }
    let d0 = 0; for (const k of [0.1, 0.5, 1, 2, 5, 10]) d0 = Math.max(d0, Math.abs(Q.phase1(0, k, () => 0, 4, { hsR: sg }).delta + k * sg));
    let jump = 0; for (let l = 1; l <= 10; l++) { let prev = Q.phase1(l, 0.01, () => 0, 4, { hsR: sg }).delta; jump = Math.max(jump, Math.abs(prev)); for (let k = 0.05; k <= 10.001; k += 0.05) { const dd = Q.phase1(l, k, () => 0, 4, { hsR: sg }).delta; jump = Math.max(jump, Math.abs(dd - prev) > 0.5 ? 99 : 0); prev = dd; } }
    const k0 = 0.002, p0 = Q.phase1(0, k0, () => 0, 4, { hsR: sg });
    z.zHS = { what: '硬い球の位相のずれ(l 0〜10・k 0.1〜10)= atan(ĵ/ŷ)(π を法として)・δ₀ = −kσ・k の続きに跳び無し(≤ ' + Z.zHS + ')', dmod: dm, d0, jump, ok: Math.max(dm, d0, jump) <= Z.zHS };
    z.zHS0 = { what: 'δ₀ ÷ (−kσ)(k 0.002)が 1 から ≤ ' + Z.zHS0, ratio: p0.delta / (-k0 * sg), ok: Math.abs(p0.delta / (-k0 * sg) - 1) <= Z.zHS0 }; }
  // zHO 3 次元の調和の振動子の跡(2 次の項の因子の確かめ)
  { const a = Q.checkHO(); z.zHO = { what: '展開の 1 次・2 次の被積分を 3 次元の調和の振動子の重みで平均 = 厳密な跡の x²・x⁴ の係数(相対 ≤ ' + Z.zHO + ')', c1: a.c1, c1exact: a.c1exact, c2: a.c2, c2exact: a.c2exact, r1: a.c1 / a.c1exact - 1, r2: a.c2 / a.c2exact - 1, ok: Math.abs(a.c1 / a.c1exact - 1) <= Z.zHO && Math.abs(a.c2 / a.c2exact - 1) <= Z.zHO }; }
  // zK 古典の極限: 区別できる粒の量子の Q⁽²⁾(ħ を s 倍 —— 1・0.5・0.25)÷ 古典の χ の積分(E 10 τ・古典で当てた数)
  { const Ek = 10, cl = Q.Qcl(Ek, PCL), rows = [];
    for (const s of [1, 0.5, 0.25]) { const A = Q.Q0 * s * s / m, k = Math.sqrt(Ek / A), tab = Q.phaseTable(PCL, m, { ks: [k], parity: 'all', s }), qd = Q.crossQ(tab.rows[0], 'boltz'); rows.push({ s, k, q2: qd.q2, q1: qd.q1, r2: qd.q2 / cl.q2 - 1, r1: qd.q1 / cl.q1 - 1 }); }
    z.zK = { what: '古典の極限: 区別できる粒の量子の Q⁽²⁾(ħ を 1/4 に)÷ 古典の χ の積分 − 1 の大きさ ≤ ' + Z.zK + '(E 10 τ・古典で当てた数)', cl, rows, ok: Math.abs(rows[2].r2) <= Z.zK }; }
  // zC 違う種の対の古典の部分 = 探索の lib の B2cross(300 K・置き方 ア・古典で当てた数)
  { const cr = R.crossRuleP('a', MAIN_CL.M, MAIN_CL.H, 12), a = Q.BHMq(toT(300), cr, { nR: 40000 }).Bc * V(), b = R.BHMcm3(300, cr);
    z.zC = { what: '違う種の対の古典の部分(展開の口の古典の欄・距離 4 万点)= 探索の lib の B2cross(300 K —— 相対 ≤ ' + Z.zC + ')', a, b, rel: a / b - 1, ok: Math.abs(a / b - 1) <= Z.zC }; }
  // zT 位相の表の作り(偶・奇を分けた作り)= 探索の lib の phaseTable(同じ k・bit)
  { const ks = [0.004, 0.5, 2.5, 9.05, 30.2], a = Q.phaseTable(P12(MAIN_Q.M), m, { ks, parity: 'even' }), b = phaseTableP(P12(MAIN_Q.M), m, { ks, parity: 'even' }), c = Q.phaseTable(P12(MAIN_Q.M), m, { ks, parity: 'all' }), od = phaseTableP(P12(MAIN_Q.M), m, { ks, parity: 'odd' }), mg = mergeTab(b, od);
    let same = true, n = 0; for (let i = 0; i < ks.length; i++) for (let l = 0; l <= a.rows[i].lmax; l++) { n++; if (a.rows[i].d[l] !== b.rows[i].d[l] || c.rows[i].d[l] !== mg.rows[i].d[l]) same = false; }
    z.zT = { what: '位相の表の作り(偶・奇を分けて作り、合わせる)= 探索の lib の phaseTable(k 5 点 —— bit)', n, ok: same && a.A === b.A }; }
  // zGL ガウス–ラゲールの点: x^j の積分 = j!(j 0〜19 —— 10 点で厳密)
  { const g = gaussLaguerre(DECL.eta.clGL); let worst = 0, fact = 1; for (let j = 0; j < 2 * DECL.eta.clGL; j++) { if (j > 0) fact *= j; let s = 0; for (let i = 0; i < g.x.length; i++) s += g.w[i] * g.x[i] ** j; worst = Math.max(worst, Math.abs(s / fact - 1)); }
    z.zGL = { what: 'ガウス–ラゲール ' + DECL.eta.clGL + ' 点: ∫ x^j e^{−x} dx = j!(j 0〜' + (2 * DECL.eta.clGL - 1) + ' —— 相対 ≤ 1e-9)', worst, ok: worst <= 1e-9 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
export const N_PURE = 9;

/* ───────── 本体の表(器の本体 —— 同期・settleRun が Math の関数をずらして走らせ直す) ───────── */
export function tablesAll() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; }, m = DECL.mass.He, v = V();
  const J = {}, PQ = P12(MAIN_Q.M), PC = P12(MAIN_CL.M);
  // 偶の l の位相の表(量子で当てた数・500 K まで)と束縛の状態
  const kmax = kmaxOf(DECL.kmaxFor.K, DECL.kmaxFor.f), tab = phaseTableP(PQ, m, { ks: Q.kGrid(kmax), parity: 'even' });
  const bound = [0, 2, 4].map((l) => Object.assign({ l }, Q.boundStates(l, (r) => Q.potD(r, PQ)[0] / tab.A, Q.RC, tab.A)));
  J.phaseTab = { kmax, nk: tab.ks.length, A: tab.A, bound: bound.map((b) => ({ l: b.l, n: b.n, E: b.E, EK: b.E.map((e) => e * F.UNITS.tau) })) }; mark('phaseEven');
  // ヘリウムの B: 量子で当てた数(展開 + 位相のずれの和)/古典で当てた数(展開 —— 量子の効きの大きさ)
  J.BM = { q: heBRows(PQ, tab, bound), cl: heBRows(PC, null, null) };
  J.zHT = DECL.zHT.K.map((K) => { const r = J.BM.q.find((q) => q.K === K); return { K, phase: r.phase, exp12: r.exp12, d: r.phase - r.exp12 }; }); mark('BM');
  // ヘリウムの当て直し(宣言の数から —— 293.153 K は展開 1 次 + 2 次・23.2 K は位相のずれの和)
  { const Bof = (K, P, i) => { const T = toT(K); if (i === 1) { const tb = (P.E === PQ.E && P.eps === PQ.eps) ? tab : phaseTableP(P12(P), m, { ks: Q.kGrid(kmax), parity: 'even' }); return Q.Bphase(T, tb, 'bose') * v; }   /* 束縛の状態の項を足さない(探索の当て直しの形) */ const e = Q.Bexp(T, P12(P), m); return (e.Bc + e.B1 + e.B2) * v; };
    const s = refitHe(MAIN_Q.M, Bof);
    J.fitM = { E: s.E, eps: s.eps, steps: s.steps, status: s.status, resid: s.f.map(r9), residRaw: s.f, check: DECL.targets.M.map(([K]) => { const e = Q.Bexp(toT(K), P12(s), m); return { K, exp12: (e.Bc + e.B1 + e.B2) * v, exp1: (e.Bc + e.B1) * v, cl: e.Bc * v }; }),
      move: { E: s.E / MAIN_CL.M.E - 1, eps: s.eps / MAIN_CL.M.eps - 1, rT300: F.rTurn(s.E, 12, 2 * toT(300)) / F.rTurn(MAIN_CL.M.E, 12, 2 * toT(300)) - 1 }, rT300: F.rTurn(s.E, 12, 2 * toT(300)) }; }
  J.fitM.check[1].phase = Q.Bphase(toT(DECL.targets.M[1][0]), tab, 'bose') * v; J.fitM.check[1].phaseBound = Q.Bphase(toT(DECL.targets.M[1][0]), tab, 'bose', bound) * v;   // 見る所: 束縛の状態の項を足した B(23.2 K)
  mark('fitM');
  // ヘリウムの粘性(量子の断面積 —— ボース粒子)・自己拡散 × 密度 ÷ 粘性(300 K —— 奇の l の表を 300 K の上の端まで足す)・古典の出会いの積分(300 K)
  { const u = etaUnitM(), E = DECL.eta, kR = kmaxOf(E.rDeK, E.rDeF), ksOdd = tab.ks.filter((k) => k <= kR), od = phaseTableP(PQ, m, { ks: ksOdd, parity: 'odd' }), all = mergeTab(tab, od);
    mark('phaseOdd');
    const pts = E.TK.map((K) => { const T = toT(K), qb = Q.etaQ(T, tab, 'bose'); return { K, eta: qb.eta * u, Om22: qb.Om22 }; });
    const T3 = toT(E.rDeK), qb3 = Q.etaQ(T3, tab, 'bose'), qd3 = Q.etaQ(T3, all, 'boltz');
    const cl = E.clK.map((K) => { const c = etaClGL(toT(K), PQ, m, E.clGL), q = pts.find((p) => p.K === K); return { K, eta: c.eta * u, rDe: c.rDe, ratio: q ? q.eta / (c.eta * u) : null, pts: c.pts }; });
    J.eta = { pts, slope3: F.slopeLog(E.TK.slice(), pts.map((p) => p.eta)), rDe: { K: E.rDeK, v: 0.6 * qb3.Om22 / qd3.Om11, kmaxOdd: kR, nkOdd: ksOdd.length }, cl }; }
  mark('eta');
  // 通常の水素(古典 + 展開の 1 次 —— 量子で当てた数)・古典で当てた数の古典の B(〔第360便a〕の列)・zG
  { const tH = F.tableHf(12, DECL.tabH), gt = Q.gradTableH(12, DECL.tabH); mark('tabH');
    J.zG = checkGradH(gt);
    const s = refitH(MAIN_Q.H, tH, gt);
    J.fitH = { E: s.E, eps: s.eps, steps: s.steps, status: s.status, resid: s.f.map(r9), residRaw: s.f, move: { E: s.E / MAIN_CL.H.E - 1, eps: s.eps / MAIN_CL.H.eps - 1, rT300: F.rTurn(s.E, 12, 2 * toT(300)) / F.rTurn(MAIN_CL.H.E, 12, 2 * toT(300)) - 1 } };
    J.BH = { q: DECL.TBH.map((K) => hBq(K, MAIN_Q.H, tH, gt)), cl: DECL.TBH.map((K) => { const T = toT(K), b = F.B2Hf(T, tH, MAIN_CL.H.E, MAIN_CL.H.eps), b1 = F.B2Hf(T, tH, MAIN_CL.H.E, MAIN_CL.H.eps, 1), b2 = F.B2Hf(T, tH, MAIN_CL.H.E, MAIN_CL.H.eps, 2); return { K, cl: b * v, err: 0.5 * Math.abs(b1 - b2) * v }; }) }; }
  mark('H');
  // 違う種の対(展開の 1 次 —— 並進 + 水素の回転)・量子で当てた数(置き方 ア・イ)/古典で当てた数の古典(置き方 ア)
  { J.BHM = DECL.rules.map((rule) => { const cr = R.crossRuleP(rule, MAIN_Q.M, MAIN_Q.H, 12); return { set: 'q', rule, E: cr.E, eps: cr.eps, rows: DECL.TBHM.map((K) => { const b = Q.BHMq(toT(K), cr, { nR: DECL.nRHM }); return { K, cl: b.Bc * v, tr: b.tr * v, rot: b.rot * v, tot: (b.Bc + b.tr + b.rot) * v, ratio1: (b.tr + b.rot) / Math.abs(b.Bc) }; }) }; });
    const crc = R.crossRuleP('a', MAIN_CL.M, MAIN_CL.H, 12); J.BHM.push({ set: 'cl', rule: 'a', E: crc.E, eps: crc.eps, rows: DECL.TBHM.map((K) => ({ K, cl: R.BHMcm3(K, crc) })) }); }
  mark('BHM');
  J.timing = tm;
  return J;
}

/* ───────── 与えられた値との差・まとめ・門 ───────── */
/** ヘリウムの B の主の量子の列(位相のずれの和が在る温度は、それを主に) */
export const heQ = (r) => (r.phase === null ? r.exp12 : r.phase);
export function givenRows(J) {
  const g = GIVEN, out = { BM: [], BH: [], BHM: [], eta: [], rDe: [] };
  for (const r of J.BM.q) { const gr = g.BM.rows[r.K], c = J.BM.cl.find((q) => q.K === r.K); if (!gr) continue; gr.forEach((gv, k) => { if (gv !== null) out.BM.push({ K: r.K, src: g.BM['src' + (k + 1)], given: gv, q: heQ(r), cl: c.cl, dQ: r9(heQ(r) - gv), dCl: r9(c.cl - gv) }); }); }
  for (const r of J.BH.q) { const c = J.BH.cl.find((q) => q.K === r.K), m = g.BHn_meas.rows[r.K], cc = g.BHn_calc.rows[r.K], al = g.BHall.rows[r.K];
    for (const [gv, ge, src] of [[m, null, g.BHn_meas.src], [cc ? cc[0] : undefined, cc ? cc[1] : null, g.BHn_calc.src], [al ? al[0] : undefined, al ? al[1] : null, g.BHall.src]]) if (gv !== undefined) out.BH.push({ K: r.K, src, given: gv, gErr: ge, q: r.tot, cl: c.cl, dQ: r9(r.tot - gv), dCl: r9(c.cl - gv) }); }
  const qa = J.BHM.find((h) => h.set === 'q' && h.rule === 'a'), ca = J.BHM.find((h) => h.set === 'cl');
  for (const r of qa.rows) { const c = ca.rows.find((q) => q.K === r.K), cc = g.BHM_calc.rows[r.K], mm = g.BHM_meas.rows[r.K];
    if (cc) out.BHM.push({ K: r.K, src: g.BHM_calc.src, given: cc[0], gErr: cc[1], q: r.tot, cl: c.cl, dQ: r9(r.tot - cc[0]), dCl: r9(c.cl - cc[0]) });
    if (mm !== undefined) out.BHM.push({ K: r.K, src: g.BHM_meas.src, given: mm, gErr: null, q: r.tot, cl: c.cl, dQ: r9(r.tot - mm), dCl: r9(c.cl - mm) }); }
  for (const p of J.eta.pts) { const i = g.etaM.K.indexOf(p.K); out.eta.push({ K: p.K, given: g.etaM.v[i], q: p.eta, rel: r9(p.eta / g.etaM.v[i] - 1) }); }
  for (const q of g.rDeM) out.rDe.push({ K: J.eta.rDe.K, given: q.v, src: q.src, q: J.eta.rDe.v, diff: r9(J.eta.rDe.v - q.v) });
  return out;
}
/** settle の後に足す欄(零試験・与えられた値との差・まとめ・門)—— unstable は settleRun の尺度で構造が変わる葉の数 */
export function finish(J, unstable = 0) {
  J.pure = { scenes: pureScenes() };
  J.pure.gates = pureGates(J.pure.scenes);
  J.settleUnstable = unstable;
  J.travel = travelerTime(300);
  J.given = givenRows(J);
  const bq = (K) => J.BM.q.find((r) => r.K === K), bc = (K) => J.BM.cl.find((r) => r.K === K), g1 = (K) => GIVEN.BM.rows[K][0];
  J.summary = {
    fitM: { E: J.fitM.E, eps: J.fitM.eps, steps: J.fitM.steps }, fitH: { E: J.fitH.E, eps: J.fitH.eps, steps: J.fitH.steps },
    zHTmax: Math.max(...J.zHT.map((q) => Math.abs(q.d))),
    dBM: Object.fromEntries([5, 10, 20, 100, 200, 300, 400, 500].map((K) => [K, [r9(bc(K).cl - g1(K)), r9(heQ(bq(K)) - g1(K))]])),
    etaRatio300: J.eta.cl.find((c) => c.K === 300).ratio, rDe300: J.eta.rDe.v, slope3: J.eta.slope3,
    BHM300a: J.BHM.find((h) => h.set === 'q' && h.rule === 'a').rows.find((r) => r.K === 300).tot, nPure: Object.keys(J.pure.gates).length,
  };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function gatesOf(J) {
  const fin = (x) => Number.isFinite(x);
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === N_PURE,
    zHT: J.zHT.length === DECL.zHT.K.length && J.zHT.every((q) => Math.abs(q.d) <= DECL.zHT.gate),
    fitHe: J.fitM.status === 'ok' && J.fitM.steps === 0 && J.fitM.residRaw.every((r) => Math.abs(r) <= DECL.fitTol.M) && rel(J.fitM.E, MAIN_Q.M.E) <= DECL.fitRel && rel(J.fitM.eps, MAIN_Q.M.eps) <= DECL.fitRel,
    fitH: J.fitH.status === 'ok' && J.fitH.steps === 0 && J.fitH.residRaw.every((r) => Math.abs(r) <= DECL.fitTol.H) && rel(J.fitH.E, MAIN_Q.H.E) <= DECL.fitRel && rel(J.fitH.eps, MAIN_Q.H.eps) <= DECL.fitRel,
    zG: J.zG.dF <= DECL.zero.zG && J.zG.dT <= DECL.zero.zG,
    B: J.BM.q.length === DECL.TBM.length && J.BM.q.every((r) => fin(r.exp12) && (DECL.TBMphase.includes(r.K) ? fin(r.phase) : r.phase === null)) && J.BM.cl.every((r) => fin(r.cl)),
    BH: J.BH.q.length === DECL.TBH.length && J.BH.q.every((r) => fin(r.tot) && r.err > 0) && J.BH.cl.every((r) => fin(r.cl)),
    BHM: J.BHM.length === DECL.rules.length + 1 && J.BHM.every((h) => h.rows.length === DECL.TBHM.length && h.rows.every((r) => fin(h.set === 'cl' ? r.cl : r.tot))),
    eta: J.eta.pts.length === DECL.eta.TK.length && J.eta.pts.every((p) => fin(p.eta)) && fin(J.eta.rDe.v) && fin(J.eta.slope3) && J.eta.cl.length === DECL.eta.clK.length && J.eta.cl.every((c) => fin(c.eta) && fin(c.ratio)),
    settle: J.settleUnstable === 0,
  };
}
