// 第373便a(検証項目 R593): **望遠鏡の像の光行差の記録 —— 光線の向きと、像の向き**(段 teleaberr-373a —— 正本 tests/out/teleaberr-w373a.json)。**診断だけ** —— アプリ・計算の核・受理器・内蔵の本は変えない。
// ■ 条件(この記録の数は、この条件の時だけ): **速さの一次の形**(光の速さに対する速さの 2 次より上を落とす)・**星の光の進む空間が、地球のそばで 1 回で切り替わる置き方**(地球の空間 ⊂ 太陽の空間 ⊂ 銀河の空間)。
//   天体の移動・公転の分だけを入れる(自転の分は入れない)。空間の速度の置き方は 2 つ —— mean = 重み m ÷ r^n の平均のまま・irr = 平均から渦を抜いた形。n = 1・2・3。
// ■ 何をするか
//   t1 年周: 〈光線の向き〉を 2 通り(A = 場の傾きだけで向きが決まる・R1 = 止まった枠の速度を保って、空間に対する向きを取り直す)と、〈像の向き〉= 同じ時刻に着く面に直角の向きを、別々に出し、20.4955 秒角の年周の式へ当てはめる。日周・腕の残り。
//   t2 はっきりした境の球 3 つ  t3 口径の像・幅の在る光の進み・離れた口径の着く時刻の差・木星のそば・銀河の中の動き・連星の星
//   t4 別に書いた計算: 着く時刻の差だけから出した像の向き・腕の往復の丁度の式・幅の在る光(2 本の長さ)・動く望遠鏡・測位の衛星と惑星までの往復
// ■ 式: 光線 A のずれ = P(V − u_地面) ÷ c・光線 R1 = P(V − u_遠方) ÷ c・像 = A + P(∫ (V·k ∇χ_地球 + v_銀河·k ∇χ_銀河) ds) ÷ c(渦を抜いた形では R1 と同じ)・P = 視線に直角な成分。
// ■ 言わないこと: 光行差が説明できた、とは書かない(渦を抜いた形で、像の向きが満額に成る —— という条件つきの数)。渦を抜いた形を選ぶ訳を、この記録は持たない。原典の観測の値と当てていない。
// Node だけ・html を読まない・入力のファイル 0・乱数なし・1 プロセス。標準の形(一行の型)。重い走り(t3 の口径の像・t4)は、尺度の走り直しに入れない(1 回だけ走らせ、前の記録と比べる)。
// 使い方: node tests/exp-w373a-teleaberr.mjs   W373A_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { DECL as WIDTH, compare, gauss, lsq, trapz } from './lib-w373a-records.mjs';
import { PREV } from './lib-w373a-teleaberrprev.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w373a-teleaberr-1';
export const OUT_MAIN = 'tests/out/teleaberr-w373a.json';
export const TARGET = 'tests/exp-w373a-teleaberr.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const INPUT = Object.freeze({
  c: 299792458, AU: 1.495978707e11, Ms: 332946, Mg: 1e11 * 332946, R: 6.371e6, yearD: 365.25636, pc: 3.0856776e16, RgPc: 8200, Vgal: 232e3, Omega: 7.292115e-5, massUnit: '地球の質量 = 1', V2: 29784.7,
  galApex: Object.freeze([347.3, 59.6]), galCentre: Object.freeze([266.8, -5.5]), oblDeg: 23.4393, sMax: 1e17, nS: 6001, wavelength: 5e-7, note: '文献の値・原典は未照合(銀河の質量と太陽の速さ・半径は名目の値)',
});
export const COND = Object.freeze(['速さの一次の形', '決める空間が 1 回で切り替わる置き方(地球 ⊂ 太陽 ⊂ 銀河)', '天体の移動・公転の分だけ(自転の分は入れない)']);
export const DECL = Object.freeze({ rel: WIDTH.rel, ...WIDTH.teleaberr });
export const FORMULA = Object.freeze(['空間の速度 u = χ_地球 V + χ_銀河 v_銀河(mean)・渦を抜いた形(irr)は + (V·(x − x_地球)) ∇χ_地球 + (v_銀河·x) ∇χ_銀河', 'χ_i = (m_i ÷ r_i^n) ÷ Σ (m ÷ r^n)', '光線 A = P(V − u_地面) ÷ c・光線 R1 = P(V − u_遠方) ÷ c', '像 = A + P(∫ (V·k ∇χ_地球 + v_銀河·k ∇χ_銀河) ds) ÷ c', '年周の当てはめ: K P(V) ÷ V₀ + S P(−x_地球) ÷ au + 定数 2 つ', '腕の往復の差 = (p₁² − p₂²) ÷ [(1 − Q)(√(1 − Q + p₁²) + √(1 − Q + p₂²))]・p = 向きの速さ ÷ c・Q = 速さ² ÷ c²']);
export const PRIOR = Object.freeze({ width: '前の計算は、比べる量と幅を、走る前に置いていた(decl の年周・日周・差・腕・別に書いた計算どうし・光の幅のずれ)', status: '年周・環・腕・渦を抜いた形の満額は、その前の計算でもう見ていた数(独立の確かめに数えない)', noWidth: '0 と比べる種類の葉(S・残り・日周の残り)は、大きさに依らず、置いていた絶対の幅(0.205・0.032 秒角)で見る —— そのうち相対 1e-9 を超える葉は、名と 2 つの値を zeroKindOver に全部並べる(どれも 1e-7 秒角より小さい)。測位の衛星・惑星までの往復は、粗い線だけ(門にしない)', firstRun: 'この器の最初の走りは、前の記録との照らしで外れた葉が在った(終了コード 1)。幅の数は動かさず、次の 4 つを替えた: (1) S・残りの葉の、絶対の幅を当てる範囲(1e-9 より小さい葉だけ → この種類の葉の全部)(2) 木星の 3 葉(相対 2.0e-9・1.1e-8・3.4e-9)—— 2 つの積分の差を、差を先に取って足す順に・補正つきの和に(前の計算の式を補正つきの和にしても 3.7 分の葉が相対 5e-10 動く —— 丸めの桁)(3) 着く時刻の差だけの像(front)の渦を抜いた形 —— 前の計算と同じく、銀河の空間の速さを入れない形に(初めの写しは、入れていた。入れた時の n = 2 の S は 0.0405・0.0230 秒角)(4) front の平均のままの行 —— 記録だけ → 別に書いた計算どうしの幅で見る' });
export const FRONT_NOTE = Object.freeze({ what: '着く時刻の差だけから出した像の向き(front)の、前の計算との違い', why: '平均のまま(mean)の行は、前の計算が 2 つの端の長い道の和を先に取ってから差を取っていて、銀河の速さの長い道の和の末尾の桁が 0.05 秒角ほどに当たる(前の印字の幅 0.0094〜0.0124 は、その丸め)。この記録は、速度の差を先に取ってから足す —— 1 次の積分の行と 4 桁まで揃う。渦を抜いた形(irr)の front は、前の計算と同じく、銀河の空間の速さを入れていない', prevRows: PREV.second.front });
export const NOT_CLAIM = Object.freeze(['光行差が説明できた、とは書かない(条件つきの数)', '渦を抜いた形を選ぶ訳を、この記録は持たない', '重みの平均のまま(mean)では、n = 2・3 の像は満額に成らない(20.4955 秒角に対し 0.04 以下〜−0.24)','渦を抜いた形でも、n = 2 は腕の 1 日の成分 9.4e-14 が、置いていた幅 1.26e-15 を超える(像と腕が同時に幅に入る行は、6 行の中で渦を抜いた形の n = 3 だけ)', '文献の値は、原典と当てていない', '前の記録と同じ数が出た事は、写し違いが無い事の確かめ']);

const I = INPUT, C = I.c, AU = I.AU, AS = Math.PI / 648000, RD = Math.PI / 180, V0 = 2 * Math.PI * AU / (I.yearD * 86400), YR = I.yearD * 86400, RG = I.RgPc * I.pc;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], scl = (a, s) => [a[0] * s, a[1] * s, a[2] * s], nrm = (a) => Math.sqrt(dot(a, a));
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], perp = (v, k) => sub(v, scl(k, dot(v, k)));
const ecl = (l, b) => { l *= RD; b *= RD; return [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)]; };
const VG = scl(ecl(...I.galApex), -I.Vgal), XG = scl(ecl(...I.galCentre), RG);
const geom = (a, b, n) => Array.from({ length: n }, (_, i) => (i === 0 ? a : i === n - 1 ? b : 10 ** (Math.log10(a) + (Math.log10(b) - Math.log10(a)) * i / (n - 1)))), lin = (a, b, n) => { const h = (b - a) / (n - 1); return Array.from({ length: n }, (_, i) => (i === n - 1 ? b : i * h + a)); };
/** 分け前と、その傾き(地球・太陽・銀河)*/
function shares(x, E, n) {
  const xs = [sub(x, E), x, sub(x, XG)], r2 = xs.map((q) => dot(q, q)), lw = [1, I.Ms, I.Mg].map((m, i) => Math.log(m) - n * Math.log(Math.sqrt(r2[i]))), M = Math.max(...lw), w = lw.map((l) => Math.exp(l - M)), T = w[0] + w[1] + w[2], sh = w.map((a) => a / T);
  const g = xs.map((q, i) => scl(q, -n / r2[i])), gm = [0, 1, 2].map((k) => sh[0] * g[0][k] + sh[1] * g[1][k] + sh[2] * g[2][k]); return { sh, gr: g.map((q, i) => scl(sub(q, gm), sh[i])), xs };
}
function uField(x, E, V, n, kind) { const { sh, gr, xs } = shares(x, E, n); let u = add(scl(V, sh[0]), scl(VG, sh[2])); if (kind === 'irr') u = add(add(u, scl(gr[0], dot(xs[0], V))), scl(gr[2], dot(x, VG))); return u; }
const basis = (st) => { const a = Math.abs(st[2]) < .9 ? [0, 0, 1] : [1, 0, 0]; let e = crs(a, st); e = scl(e, 1 / nrm(e)); return [e, crs(st, e)]; };
const orbit = (t) => { const w = 2 * Math.PI / YR; return [[AU * Math.cos(w * t), AU * Math.sin(w * t), 0], [-V0 * Math.sin(w * t), V0 * Math.cos(w * t), 0]]; };
const eq2ecl = (v) => { const o = I.oblDeg * RD; return [v[0], Math.cos(o) * v[1] + Math.sin(o) * v[2], -Math.sin(o) * v[1] + Math.cos(o) * v[2]]; };
const site = (th) => [eq2ecl([Math.cos(th), Math.sin(th), 0]), eq2ecl([-Math.sin(th), Math.cos(th), 0])];
/** 当てはめ: 列 v(ベクトルの並び)+ 定数 2 つ → 係数と、残りの最大(秒角)*/
function fit(d, e, vs) {
  const m = d.length, stack = (q) => [...q.map((x) => dot(x, e[0])), ...q.map((x) => dot(x, e[1]))], cols = [...vs.map(stack), [...Array(m).fill(1), ...Array(m).fill(0)], [...Array(m).fill(0), ...Array(m).fill(1)]], b = stack(d).map((x) => x / AS);
  const use = cols.map((c) => c.some((x) => Math.abs(x) > 1e-9)), x0 = lsq(cols.filter((_, i) => use[i]), b); let j = 0; const x = use.map((u) => (u ? x0[j++] : 0)); let rs = 0; for (let i = 0; i < 2 * m; i++) { let s = b[i]; cols.forEach((c, k) => { s -= c[i] * x[k]; }); rs = Math.max(rs, Math.abs(s)); } return [x, rs];
}
const S0 = [0, ...geom(1, I.sMax, I.nS)];
/** mut = true で、R1 と渦を抜いた像の、遠方の空間の速度の符号を裏返す(変異)*/
function shift(E, V, xo, k, n, kind, mut) {
  const x0 = add(E, xo), uE = uField(x0, E, V, n, kind), uI = uField(sub(x0, scl(k, 1e17)), E, V, n, kind), A = scl(perp(sub(V, uE), k), 1 / C), R1 = mut ? scl(perp(add(scl(V, -1), uI), k), 1 / C) : scl(perp(sub(V, uI), k), 1 / C);
  if (kind === 'irr') return { rayA: A, rayR1: R1, image: R1, uE };
  const a = dot(V, k), b = dot(VG, k), F = [[], [], []]; for (const s of S0) { const { gr } = shares(sub(x0, scl(k, s)), E, n); for (let q = 0; q < 3; q++) F[q].push(a * gr[0][q] + b * gr[2][q]); }
  return { rayA: A, rayR1: R1, image: add(A, scl(perp(F.map((f) => trapz(f, S0)), k), 1 / C)), uE };
}
const Q3 = ['rayA', 'rayR1', 'image'];
export function firstRow(kind, n, mut = false) {
  const r = { rayA: [], rayR1: [], image: [] }; let wMax = 0;
  for (const st of [ecl(0, 90), ecl(0, 0)]) {
    const t = Array.from({ length: 24 }, (_, i) => (i + .5) / 24 * YR).filter((t) => -dot(orbit(t)[0], st) / AU < .5), e = basis(st), k = scl(st, -1), EV = t.map(orbit);
    for (const [z, az] of [[0, 0], ...[30, 60].flatMap((z) => [0, 90, 180, 270].map((a) => [z, a]))]) {
      const nh = add(scl(st, Math.cos(z * RD)), scl(add(scl(e[0], Math.cos(az * RD)), scl(e[1], Math.sin(az * RD))), Math.sin(z * RD))), res = EV.map(([E, V]) => shift(E, V, scl(nh, I.R + 1), k, n, kind, mut)), vs = [EV.map(([, V]) => scl(perp(V, k), 1 / V0)), EV.map(([E]) => scl(perp(scl(E, -1), k), 1 / AU))];
      for (const q of Q3) { const [x, rs] = fit(res.map((a) => a[q]), e, vs); r[q].push([x[0], x[1], rs]); }
      EV.forEach(([, V], i) => { wMax = Math.max(wMax, nrm(sub(V, res[i].uE))); });
    }
  }
  const o = Object.fromEntries(Q3.map((q) => [q, { K: [Math.min(...r[q].map((v) => v[0])), Math.max(...r[q].map((v) => v[0]))], S: Math.max(...r[q].map((v) => Math.abs(v[1]))), res: Math.max(...r[q].map((v) => v[2])) }])); o.ground_residual_m_s = wMax;
  const vr = I.Omega * I.R; { const st = ecl(0, 0), e = basis(st), k = scl(st, -1), ss = Array.from({ length: 48 }, (_, i) => site((i + .5) / 48 * 2 * Math.PI)).filter(([nn]) => dot(nn, st) >= .5), [E, V] = orbit(.75 * YR), res = ss.map(([nn]) => shift(E, V, scl(nn, I.R + 1), k, n, kind, mut));
    for (const q of Q3) { const [x, rs] = fit(res.map((a, i) => add(a[q], scl(perp(ss[i][1], k), vr / C))), e, [ss.map(([, ee]) => perp(ee, k))]); o[q].diurnal = [x[0], rs]; } }
  let dev = 0; for (let sn = 0; sn < 8; sn++) { const [E, V] = orbit(sn / 8 * YR), d = [], g = []; for (let i = 0; i < 96; i++) { const [nn, ee] = site(i / 96 * 2 * Math.PI), no = crs(nn, ee), w = sub(V, uField(add(E, scl(nn, I.R + 1)), E, V, n, kind)), be = (dot(w, ee) + vr) / C, bn = dot(w, no) / C; d.push((be ** 2 - bn ** 2) / 2); g.push(be * bn); } for (const a of [d, g]) { const m = a.reduce((x, y) => x + y, 0) / 96; for (const x of a) dev = Math.max(dev, Math.abs(x - m)); } }
  o.arm_daily = dev; o.arm_fixed = (vr / C) ** 2 / 2; return o;
}
function sharp() {
  const o = {}; for (const [nm, Rb] of [['half1/r2', AU / Math.sqrt(I.Ms)], ['half1/r3', AU / I.Ms ** (1 / 3)], ['100km 上', I.R + 1e5]]) {
    const im = (V) => { let m = 0; for (const z of [0, 30, 60]) for (const az of [0, 90, 180, 270]) { const sz = Math.sin(z * RD), x = I.R * sz * Math.cos(az * RD), y = I.R * sz * Math.sin(az * RD), h = Math.sqrt(Rb ** 2 - x * x - y * y), Vk = -V[2], kn = -h / Rb, f = Vk / (C * kn * Rb); m = Math.max(m, Math.hypot(f * x, f * y) / AS); } return m; };
    o['sharp|' + nm] = { Rb, image_perp: im([V0, 0, 0]), image_parallel: im([0, 0, V0]) };
  } return o;
}
/** t1・t2(尺度の走り直しに入れる)*/
export function first(mut = false, only = null) { const o = {}; for (const n of [1, 2, 3]) for (const kind of ['mean', 'irr']) if (!only || only.includes(kind + '|' + n)) o[`${kind}|${n}`] = firstRow(kind, n, mut); return only ? o : Object.assign(o, sharp()); }
/** t3 の軽い行 */
export function misc() {
  const o = {}, lam = I.wavelength, D = .1, V = I.V2, beta = V / C; o.ray_tilt_arcsec = beta / AS; o.phase_mismatch_waves_10cm = D * beta / lam; o.airy_arcsec = 1.22 * lam / D / AS; o.beam_drift_expected_beta_d = beta * 50;
  for (const [nm, b] of [['地球の半径', 6.371e6], ['7405 km', 7.405e6], ['100 m', 100]]) o['delay_' + nm] = V * b / C ** 2;
  for (const [nm, Rb] of [['2.59e+08', 2.5926e8], ['2.16e+09', 2.1584e9]]) o[`jump_${nm}m`] = [V * Rb / C ** 2, V * Rb / C];
  const rJ = 5.3 * AU, dJ = 5.9 * AU, ph = Math.acos((5.3 ** 2 + 5.9 ** 2 - 1) / (2 * 5.3 * 5.9)), vl = 13e3 * Math.sin(ph), g = geom(1e3, 1e14, 20001), s = [...g.slice().reverse().map((x) => -x), ...g]; o.jup_phase_deg = ph / RD; o.jup_vlos = vl;
  for (const n of [1, 2, 3]) { const r0 = rJ / 1047.35 ** (1 / n), f = (b, x) => 1 / (1 + (Math.sqrt(b * b + x * x) / r0) ** n), dF = (b) => trapz(s.map((x) => f(b * 1.001, x) - f(b * .999, x)), s), bs = [3.7 / 60, .25, 1, 2, 4].map((x) => x * RD * dJ); o[`jupiter_mean${n}_mas(3.7分,15分,1,2,4度)`] = bs.map((b) => dF(b) / (.002 * b) * vl / C / AS * 1e3); o[`jupiter_r0_deg_n${n}`] = r0 / dJ / RD; if (r0 > bs[0]) o[`jupiter_sharp${n}_mas_3.7arcmin`] = -2 * bs[0] / Math.sqrt(r0 ** 2 - bs[0] ** 2) * vl / C / AS * 1e3; }
  const a = I.Vgal ** 2 / RG; o.galactic_accel = a; o.secular_uas_yr = a * 3.15576e7 / C / AS * 1e6; for (const n of [1, 2, 3]) { const q = 1e11 / (RG / AU) ** n; o[`galaxy_share_at_Earth_n${n}`] = q / (1 + q); }
  for (const [nm, r0, v, L] of [['近い連星', AU, 1e5, 100 * I.pc], ['広めに 1 pc を取る', I.pc, 3e4, 100 * I.pc]]) o['star_' + nm] = { shift_mas: r0 * v / C / L / AS * 1e3, time_s: r0 * v / C ** 2 };
  return o;
}
/** t3 の口径の像と、幅の在る光(波の足し合わせ)*/
export function lens() {
  const lam = I.wavelength, D = .1, x = lin(-D / 2, D / 2, 4001), th = lin(-40, 40, 16001).filter((_, i) => i % 4 === 0), beta = I.V2 / C, k0 = 2 * Math.PI / lam;
  const peak = (tilt) => { let bI = -1, b = 0; for (const t of th) { const s = 2 * Math.PI * (tilt - Math.sin(t * AS)) / lam; let c = 0, q = 0; for (const u of x) { c += Math.cos(s * u); q += Math.sin(s * u); } const a = Math.hypot(c, q); if (a > bI) { bI = a; b = t; } } return b; };
  const w = .02, d = 50, kx = lin(-6 / w, 6 / w, 4001), A = kx.map((k) => Math.exp(-((k * w) ** 2) / 4)), phi = kx.map((k) => (Math.sqrt((k0 - k * beta) ** 2 - k ** 2) - k0) * d), X = lin(-.05, .05, 2001), P = [], In = [];
  for (const xx of X) { let c = 0, q = 0; for (let i = 0; i < kx.length; i++) { const a = kx[i] * xx + phi[i]; c += A[i] * Math.cos(a); q += A[i] * Math.sin(a); } P.push(Math.atan2(q, c)); In.push(c * c + q * q); }
  for (let i = 1; i < P.length; i++) { const j = P[i] - P[i - 1]; P[i] -= 2 * Math.PI * Math.round(j / (2 * Math.PI)); }
  const sI = In.reduce((a, b) => a + b, 0), cen = X.reduce((a, xx, i) => a + xx * In[i], 0) / sI, mx = Math.max(...In), sel = X.map((_, i) => i).filter((i) => In[i] > .1 * mx), [slope] = lsq([sel.map((i) => X[i] * In[i]), sel.map((i) => In[i])], sel.map((i) => P[i] * In[i]));
  return { lens_flat_front: peak(0), lens_tilted_front: peak(beta), beam_drift_m: cen, front_tilt_arcsec: slope / k0 / AS };
}
/** t4 別に書いた計算(着く時刻の差だけ・往復の丁度の式・幅の在る光・動く望遠鏡・測位の衛星・惑星までの往復)*/
export function second({ heavy = true, sumFirst = false } = {}) {
  const vg = (() => { const q = [.49, -.11, .865]; return scl(q, -232e3 / nrm(q)); })(), ms = I.Ms, mg = I.Mg, o = {}, ph0 = (ph) => [[AU * Math.cos(ph), AU * Math.sin(ph), 0], [-V0 * Math.sin(ph), V0 * Math.cos(ph), 0]];
  const u = (x, E, V, n, irr) => { const y = sub(x, E), re2 = dot(y, y), rs2 = dot(x, x), a = re2 ** (-n / 2), b = ms * rs2 ** (-n / 2), g = mg / RG ** n, T = a + b + g, ce = a / T; let U = add(scl(V, ce), scl(vg, g / T)); if (irr) { const yv = dot(y, V), A1 = -n * a / re2 * (1 / T - a / T ** 2), B1 = (a / T ** 2) * n * b / rs2; U = add(scl(V, ce), add(scl(y, yv * A1), scl(x, yv * B1))); } return U; };
  // 着く時刻の差は、2 つの端の速度の差を先に取ってから足す(前の計算は、2 つの和の差 —— 銀河の速さの長い道の丸めが混じる)
  if (heavy) {
    const { x: gx, w: gw } = gauss(24), ed = [0, ...geom(1e4, 1e17, 260)], S = [], W = []; for (let i = 1; i < ed.length; i++) for (let j = 0; j < 24; j++) { const h = (ed[i] - ed[i - 1]) / 2; S.push((ed[i] + ed[i - 1]) / 2 + h * gx[j]); W.push(h * gw[j]); }
    o.front = {};
    for (const [n, irr] of [[1, 0], [2, 0], [3, 0], [2, 1], [3, 1]]) for (const [nm, st] of [['pole', [0, 0, 1]], ['plane', [1, 0, 0]]]) {
      const rows = []; for (const z of [0, 60]) for (const az of (z === 0 ? [0] : [0, 90, 180, 270])) {
        const cols = [[], [], [], []], b = []; for (let i = 0; i < 24; i++) {
          const [E, V] = ph0(i * 2 * Math.PI / 24 + .13); if (-dot(E, st) / AU > .5) continue; let t1 = crs(st, Math.abs(st[1]) < .9 ? [0, 1, 0] : [1, 0, 0]); t1 = scl(t1, 1 / nrm(t1)); const t2 = crs(st, t1), xo = scl(add(scl(st, Math.cos(z * RD)), scl(add(scl(t1, Math.cos(az * RD)), scl(t2, Math.sin(az * RD))), Math.sin(z * RD))), 1.0000001 * I.R);
          let e1 = crs(st, [.3, .5, .81]); e1 = scl(e1, 1 / nrm(e1)); const e2 = crs(st, e1), u0 = u(add(E, xo), E, V, n, irr), d = 3e4;
          [e1, e2].forEach((e, j) => { const p = add(add(E, xo), scl(e, d)), q = add(add(E, xo), scl(e, -d)); let s = 0, sp = 0, sq = 0; for (let g = 0; g < S.length; g++) { const l = scl(st, S[g]), up = u(add(p, l), E, V, n, irr), uq = u(add(q, l), E, V, n, irr); if (sumFirst) { sp += W[g] * -dot(up, st); sq += W[g] * -dot(uq, st); } else s += W[g] * -dot(sub(up, uq), st); } if (sumFirst) s = sp - sq; cols[0].push(dot(V, e) / V0); cols[1].push(-dot(E, e) / AU); cols[2].push(j === 0 ? 1 : 0); cols[3].push(j === 1 ? 1 : 0); b.push((dot(sub(V, u0), e) / C + s / (2 * d) / C) / AS); });
        }
        const x = lsq(cols, b); let rs = 0; for (let i = 0; i < b.length; i++) rs = Math.max(rs, Math.abs(b[i] - cols.reduce((a, c, k) => a + c[i] * x[k], 0))); rows.push([x[0], x[1], rs]);
      }
      o.front[`${irr ? 'irr' : 'mean'}|${n}|${nm}`] = [Math.min(...rows.map((r) => r[0])), Math.max(...rows.map((r) => r[0])), Math.max(...rows.map((r) => Math.abs(r[1]))), Math.max(...rows.map((r) => r[2]))];
    }
  }
  o.arm = {}; { const vr = 2 * Math.PI * I.R / 86164.0905, ob = 23.44 * RD, rot = (v) => [v[0], Math.cos(ob) * v[1] + Math.sin(ob) * v[2], -Math.sin(ob) * v[1] + Math.cos(ob) * v[2]], [E, V] = ph0(1);
    for (const [n, irr] of [[2, 0], [3, 0], [2, 1], [3, 1]]) { const ds = []; for (let k = 0; k < 96; k++) { const th = 2 * Math.PI * k / 96, nn = rot([Math.cos(th), Math.sin(th), 0]), ee = rot([-Math.sin(th), Math.cos(th), 0]), no = rot([0, 0, 1]), w = sub(sub(u(add(E, scl(nn, I.R)), E, V, n, irr), V), scl(ee, vr)), p1 = dot(w, ee) / C, p2 = dot(w, no) / C, Q = dot(w, w) / C ** 2; ds.push((p1 * p1 - p2 * p2) / ((1 - Q) * (Math.sqrt(1 - Q + p1 * p1) + Math.sqrt(1 - Q + p2 * p2)))); } const m = ds.reduce((a, b) => a + b, 0) / 96; o.arm[(irr ? 'irr' : 'mean') + '|' + n] = [m, Math.max(...ds.map((d) => Math.abs(d - m)))]; } }
  const b = I.V2 / C, k0 = 2 * Math.PI / I.wavelength;
  if (heavy) {
    const w0 = .02, kx = lin(-6 / w0, 6 / w0, 6001), A = kx.map((k) => Math.exp(-((k * w0) ** 2) / 4)), field = (X, d) => { const kz = kx.map((k) => (Math.sqrt((k0 - k * b) ** 2 - k ** 2) - k0) * d); return X.map((x) => { let c = 0, s = 0; for (let i = 0; i < kx.length; i++) { const a = kx[i] * x + kz[i]; c += A[i] * Math.cos(a); s += A[i] * Math.sin(a); } return c * c + s * s; }); };
    o.beam = [50, 200].map((d) => { const X = lin(-.06, .06, 1601), In = field(X, d), cen = X.reduce((a, x, i) => a + x * In[i], 0) / In.reduce((a, q) => a + q, 0); return [d, cen * 1e3, b * d * 1e3, (cen - b * d) * 1e3]; });
    { const x = lin(-.05, .05, 2001), In = field(x.map((q) => q + b * 200), 200), tot = In.reduce((a, q) => a + q, 0); o.pipe = [0, -b * 200].map((t) => In.reduce((a, q, i) => a + (Math.abs(x[i] - t) < .005 ? q : 0), 0) / tot); }
    const f = 10, xa = lin(-.05, .05, 4001), Xs = lin(-3e-3, 3e-3, 6001), img = (wv, tilt) => { let bA = -1, at = 0; for (const X0 of Xs) { let c = 0, s = 0; for (const q of xa) { const dd = X0 + wv / C * f - q, a = k0 * (dd ** 2 / 2 / f - q ** 2 / 2 / f + tilt * q); c += Math.cos(a); s += Math.sin(a); } const m = Math.hypot(c, s); if (m > bA) { bA = m; at = X0; } } return at / f / AS; };
    o.img = [img(0, 0), img(7600, 0), img(b * C, 0), img(0, b)]; const amp = (X0) => { let c = 0, s = 0; for (const q of xa) { const a = k0 * ((X0 - q) ** 2 - q ** 2) / 2 / f; c += Math.cos(a); s += Math.sin(a); } return (c * c + s * s) / xa.length ** 2; }; o.peak = [amp(-b * f) / amp(0), 2 * .05 * b / I.wavelength];
  }
  o.delay = b * I.R / C;
  const V = I.V2, up = (x, n, irr) => { const q = nrm(x), z = (q / (AU / ms ** (1 / n))) ** n, chi = 1 / (1 + z), U = [(chi - 1) * V, 0, 0]; return irr ? add(U, scl(x, x[0] * V * (-n * z / (1 + z) ** 2 / q ** 2))) : U; };
  o.gps = {}; for (const n of [1, 2, 3]) for (const irr of [0, 1]) { const t = lin(0, 1, 4001), T = []; for (let i = 0; i < 72; i++) { const th = lin(0, 2 * Math.PI, 73)[i], s = [2.656e7 * Math.cos(th), 2.656e7 * Math.sin(th), 0], l = sub(scl(s, I.R / 2.656e7), s); T.push(-trapz(t.map((q) => dot(up(add(s, scl(l, q)), n, irr), l)), t) / C ** 2); } const a = (Math.max(...T) - Math.min(...T)) / 2; o.gps[(irr ? 'irr' : 'mean') + '|' + n] = [a * 1e9, a * C]; }
  const two = (L, n, irr, al) => { const e = [Math.cos(al), Math.sin(al), 0], s = [1, ...geom(I.R, L, 40001)], ve = V * e[0]; return 2 * trapz(s.map((q) => { const w = up(scl(e, q), n, irr), p = dot(w, e); return p * p + (dot(w, w) - p * p) / 2 - (ve ** 2 + (V ** 2 - ve ** 2) / 2); }), s) / C ** 2; };
  if (heavy) { o.roundtrip = {}; for (const n of [2, 3]) for (const irr of [0, 1]) { const D = lin(0, Math.PI, 37).map((x) => two(1.5 * AU, n, irr, x)), a = Math.min(...D), z = Math.max(...D); o.roundtrip[(irr ? 'irr' : 'mean') + '|' + n] = [a, z, z - a]; } }
  return o;
}
/** 前の記録(1 次の積分・口径と惑星)の葉の幅: 0 と比べる種類の葉(S・残り・日周の残り)は、置いていた絶対の幅 */
const zeroOf = (p) => (/\/(S|res)$/.test(p) ? DECL.S : /\/diurnal\/1$/.test(p) ? DECL.diurnalRes : undefined);
/** 0 と比べる種類の葉(S・残り)のうち、前の記録との相対差が 1e-9 を超える物(名と 2 つの値 —— 記録)*/
export const zeroKindOver = (M) => compare(PREV.first, M, { keep: 99 }).over.filter(([p]) => zeroOf(p) !== undefined);
export const vsPrev = (M, prev = { first: PREV.first, misc: PREV.misc }) => compare(prev, M, { zero: zeroOf });
const half = (a, d) => 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(a) || 1)) - d + 1);
/** 別に書いた計算の、印字の桁(有効数字の最後の桁の半分)。front(着く時刻の差)は、渦を抜いた形が印字の桁・平均のままが、別に書いた計算どうしの幅(K は 2 % か 0.03 秒角・S と残りは 0.205 秒角 —— 前の計算の丸めが混じる)*/
export function vsSecond(S) { const { fit: _f, beam, ...P } = PREV.second, z = (p, a) => (/^\/front\/irr/.test(p) ? 5e-5 : /^\/front\/.*\/[01]$/.test(p) ? Math.max(DECL.desk.abs, DECL.desk.rel * Math.abs(a)) : /^\/front\//.test(p) ? DECL.S : /^\/arm\//.test(p) ? half(a, 4) : /^\/pipe\//.test(p) ? 5e-4 : /^\/gps\//.test(p) ? half(a, 4) : /^\/roundtrip\//.test(p) ? 5e-4 : undefined); return { rest: compare(P, S, { zero: z }), beam: S.beam ? compare({ beam }, S, { zero: (p) => (/\/3$/.test(p) ? 5e-6 : /\/[12]$/.test(p) ? 5e-5 : undefined) }) : null }; }
/** 置いていた幅での読み(行ごと)*/
export function judge(F) {
  const D = DECL, o = {}; for (const kind of ['mean', 'irr']) for (const n of [1, 2, 3]) { const r = F[kind + '|' + n], im = r.image, ok = (q) => q.K.every((k) => Math.abs(k - D.K) <= D.Krel * D.K) && q.S <= D.S && q.res <= D.S;
    o[kind + '|' + n] = { imageAnnual: ok(im), rayAAnnual: ok(r.rayA), rayR1Annual: ok(r.rayR1), diurnalImage: Math.abs(im.diurnal[0] - D.diurnal) <= D.diurnalRel * D.diurnal && im.diurnal[1] <= D.diurnalRes, arm: r.arm_daily <= D.armDaily }; } return o;
}
/** 尺度の走り直しに入れる部 */
export function runCore() { const f = first(), m = misc(), bad = vsPrev({ first: first(true, ['irr|2']) }, { first: { 'irr|2': PREV.first['irr|2'] } }), jm = judge({ ...f, ...first(true, ['irr|2']) }); return { first: f, misc: m, judge: judge(f), mutation: { what: '光線 R1 と像の、視線に直角な速度の差の符号を裏返す(渦を抜いた形・n = 2)', over: bad.nOver, imageAnnual: jm['irr|2'].imageAnnual, falls: bad.nOver > 0 && jm['irr|2'].imageAnnual === false } }; }
export function gatesOf(J) {
  const M = { first: J.first, misc: { ...J.misc, ...J.lens } }, s = vsSecond(J.second), D = DECL, S = J.second;
  return {
    vsPrev: vsPrev(M).nOver === 0, vsSecond: s.rest.nOver === 0 && s.beam.nOver === 0,
    imageIrr: ['irr|2', 'irr|3'].every((k) => J.judge[k].imageAnnual && J.judge[k].diurnalImage), imageMeanNot: ['mean|2', 'mean|3'].every((k) => !J.judge[k].imageAnnual),
    frontMeans: Object.entries(S.front).filter(([k]) => !k.startsWith('mean|1')).every(([k, v]) => { const [kd, n] = k.split('|'), im = J.first[kd + '|' + n].image; return [v[0], v[1]].every((x) => x >= im.K[0] - Math.max(D.desk.abs, D.desk.rel * Math.abs(im.K[0])) && x <= im.K[1] + Math.max(D.desk.abs, D.desk.rel * Math.abs(im.K[1]))); }),
    armNear: ['mean|2', 'mean|3', 'irr|2', 'irr|3'].every((k) => Math.abs(S.arm[k][0] - 1.2e-12) <= .05 * 1.2e-12), beamFollowsSpace: S.beam.every((r) => Math.abs(r[3]) <= D.drift * r[2]), mutationFalls: J.mutation.falls === true,
  };
}
export const CODE = ['tests/exp-w373a-teleaberr.mjs', 'tests/lib-w373a-records.mjs', 'tests/lib-w373a-teleaberrprev.mjs', 'tests/lib-w338c-recheck.mjs', 'tests/lib-w272e-provenance.mjs'];
export async function main() {
  const OUT = process.env.W373A_OUT ? path.resolve(ROOT, process.env.W373A_OUT) : path.join(ROOT, OUT_MAIN), t0 = Date.now();
  console.log('第373便a teleaberr(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  const L = lens(), S = second(), raw = runCore(); console.log('  口径と別に書いた計算 ' + (Date.now() - t0) / 1000 + ' s');
  const St = settleRun(() => runCore());
  const R = { ...St.value, lens: L, second: S }; R.gates = gatesOf(R); R.ok = Object.values(R.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, generator: TARGET, target: TARGET, check: 'R593', condition: COND, input: INPUT, formula: FORMULA, decl: DECL, prior: PRIOR, notClaim: NOT_CLAIM, ...R, vsPrev: vsPrev({ first: raw.first, misc: { ...raw.misc, ...L } }), zeroKindOver: zeroKindOver(raw.first), vsSecond: vsSecond(S), frontNote: FRONT_NOTE, node: process.version };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第373便a', target: TARGET, code: CODE, inputs: [] }), { harnessVersion: HARNESS_VERSION, stage: 'teleaberr', engine: 'Node(html を読まない —— 純関数)・1 プロセス', condition: COND, notClaim: NOT_CLAIM, recheck: { ...St.meta, decl: 'tests/lib-w338c-recheck.mjs の DECL' } });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '前の記録との差', JSON.stringify(out.vsPrev), JSON.stringify(out.vsSecond), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第373便a teleaberr: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
