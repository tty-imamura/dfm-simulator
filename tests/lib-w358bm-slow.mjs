// 第359便bm: 濃い側の圧縮の箱を、壁をゆっくり動かして回し直す口 —— 壁を有限の速さで動かす分を、数で分ける。診断だけ。
//   箱の走行は、前の枝の lib(tests/lib-w358bl-box96.mjs)の口 simSqueeze をそのまま import して使う(本文は変えない・写さない)。
//   この lib が足すのは: 走行 1 本の数の組み(前の器の段 SQ と同じ式)・壁の分の式 w(u)・判定の線 (ii′) の数え方・種の一覧。
//
// ■ 走行の前に固定(組 1 の最初の走行の前にコミットする —— 動かさない)
// (C) 圧縮の箱の条件: He・粒 216・密度 0.05 → 0.1(fac 0.5)・dt 0.001・掛け直し 4000 步・落ち着き 20・窓 80(前後とも)・熱を逃がさない。
//     替えるのは、壁の速さ u と、種だけ。
// (P) 形と数の組(当て直さない):
//     P = 押し返し 9 乗 + 引き合い 6 乗(箱の形 —— r_c 4 で切ってずらす): E 2.296478736267264・C 1.9283001625632934
//     Q = 押し返し 12 乗 + これまでの引き合い(ν 12・r_c 4): E 0.6694133809382612・ε 0.15244362638202988
// (M) 見込み(数え直さない): P は tests/out/box96-358bl-PRED-M.json・Q は tests/out/box-358be-PRED-M.json の pred(A・A′・A″・B)と slope。
//     箱 − 見込み = T1 − (見込み.T + 傾き × (T 始め ÷ T₀ − 1))(前の器と同じ —— 始めの T のずれを見込みの傾きで直す)。
//     壁の仕事の見込み: W_A ÷ (N T₀) × (T 始め ÷ T₀)(見込み A の仕事を、始めの T に比例させて直す —— 読みの列・判定に使わない)。
// (S) 種: 新しい遠い種 8 本 SEEDS_NEW = 11・2003・30011・400009・5000011・60000011・7000003・80021
//         これまでの種 8 本 SEEDS_OLD = 1・1009・20011・300007・4000037・50000017・6000011・70001
// (R) 走行(この順): 組 1 P・u 0.0025・新しい種/組 2 P・u 0.005・新しい種/組 3 Q・u 0.005・これまでの種/組 4 Q・u 0.0025・新しい種
// (L) 判定の線 (ii′): 組 1 の 8 本の 箱 − B の平均 d と、σ = √((種の標準偏差 ÷ √8)² + sB²)(sB = 見込み B の揺らしの散り boot.B_T.sd —— P は 0.0010399…)。
//     |d| ≤ 3σ なら「線の内」・そうでなければ「線の外」。組 2・3・4 と w(u) は判定に使わない(記録と読み)。組 4 にも同じ形の数を並べる(記録)。
// (G) 門: エネルギーの帳簿 |(E1 − E0 − (W − Q)) ÷ E0| ≤ 1e-4(緩めない —— 越えた走行は「門を越えた」と書き、数は捨てない)。比べは ≤。
//
// ■ 壁の分の式(読み —— 器の壁の作りに合わせて、走行の前に導いた)
// (W0) 器の壁の作り(前の lib の simSqueeze を読んだ所): x 向きだけが壁(y・z は周期)。x = 0 の壁は止まったまま・鏡の跳ね返し(vx → −vx)。
//     x = X の壁 1 枚だけが動く(圧縮の間 速さ −u —— 内向き)。跳ね返しは、壁に乗った系での鏡: vx → 2(−u) − vx。
//     粒が受け取る仕事 ½M(v1² − vx²) を W に積む(動く壁 1 枚だけが仕事をする)。
// (W1) 動く壁が受ける押し(1 粒の速さの分布 = 熱の分布〔x 向き f(v) = e^{−v²/(2s²)} ÷ (s√(2π))・s² = T ÷ M〕・壁の前の数の濃さ n_w):
//     壁に当たるのは vx > −u の粒。単位時間・単位面積の当たりの数 n_w (vx + u) f dvx・1 回の力積 2M(vx + u)。
//     p(u) = 2 M n_w ∫_{−u}^{∞} (v + u)² f(v) dv。a = u ÷ s と置くと、閉じた形
//       p(u) ÷ p(0) = (1 + a²)(1 + erf(a ÷ √2)) + a √(2/π) e^{−a²/2}      (p(0) = n_w T —— 止まった壁)
//     a で開くと 1 + 2a√(2/π) + a² + O(a³) = 1 + 2u √(2M ÷ (πT)) + u² M ÷ T + …
//     1 次まで: δ(u, T) = 2u √(2M ÷ (πT))(はじめに置いた式と同じ形 —— 器の壁は 1 枚だけが動くので、因子はこの 1 枚分だけ)。
//     読みの前提: 壁の前の粒の速さの分布が、その時の T の熱の分布で、壁の前の濃さ n_w が u に依らない(止まった壁の押しを p とする)。
// (W2) w(u): 1 粒あたりのエネルギー e(T, n)・押し p(T, n) を、押しの外れの 1 次の式(前の器の adiabat1 と同じ —— e = c_v T − n T² B′・p = nT(1 + Bn)・
//     B は形ごとの箱の形の B の多項式)で置き、de = −p(1 + δ(u, T)) dv(v = 1 ÷ n)を n 0.05 → 0.1 で積む(ln n の 2000 刻み・RK4)。
//     w(u) = T の倍率(δ あり)− T の倍率(δ = 0)・ΔW(u) ÷ (N T₀) = 仕事(δ あり)− 仕事(δ = 0)。始めの T は T₀。
//     δ = 0 の積みは、前の lib の adiabat1 の T の倍率と並べる(零試験 z3c —— adiabat1 は傾きを n の 1 次に開いた式・wOf は 1 次の式の e・p を開かずに積む。違いは n の 2 次の分〔門 1e-3 は Z の走行の前に置いた〕)。
// (W3) 表には、箱 − B と、箱 − B − w(u) の両方を並べる(後の方は、読み)。
// (W4) 数えた w(u)(正本 tests/out/slow-358bm-W.json —— 組 1 の最初の走行の前に固定): δ(u, T₀) = 0.92656 u。
//       P: w(0.01) +0.006537・w(0.005) +0.003267・w(0.0025) +0.001633/ΔW ÷ (N T₀) +0.00995・+0.00498・+0.00249
//       Q: w(0.01) +0.006551・w(0.005) +0.003274・w(0.0025) +0.001637/ΔW ÷ (N T₀) +0.00996・+0.00498・+0.00249
//       (閉じた形の p(u) で積むと、どれも 1 次の分の 1.003 倍の内。w は u にほぼ比例 —— 1 次の式なので。)
export const LIB_VERSION = 'w358bm-slow-lib-1';
import * as L from './lib-w358bl-box96.mjs';
export { L };
const BE = L.BE, F = L.F;
export const T0 = L.T0, MHE = L.VW.DECL.mHe, ms = L.ms;

export const SEEDS_NEW = Object.freeze([11, 2003, 30011, 400009, 5000011, 60000011, 7000003, 80021]);
export const SEEDS_OLD = Object.freeze([1, 1009, 20011, 300007, 4000037, 50000017, 6000011, 70001]);
export const GROUPS = Object.freeze([
  { g: 1, form: 'P', vw: 0.0025, seeds: 'new', role: '判定の線 (ii′)' },
  { g: 2, form: 'P', vw: 0.005, seeds: 'new', role: '記録' },
  { g: 3, form: 'Q', vw: 0.005, seeds: 'old', role: '記録' },
  { g: 4, form: 'Q', vw: 0.0025, seeds: 'new', role: '記録' }]);
export const LINE = Object.freeze({ group: 1, k: 3, gate: 1e-4 });
export const COND = Object.freeze({ kind: 'M', N: 216, n0: 0.05, dt: 0.001, th: 4000, r0: 20, w0: 80, r1: 20, w1: 80 });

export const PAR_P = Object.freeze({ E: 2.296478736267264, C: 1.9283001625632934 });
export const formP = () => L.formR96(PAR_P.E, PAR_P.C);
export const formQ = () => L.formOld(BE.PAR_NEW.M.E, BE.PAR_NEW.M.nu, BE.PAR_NEW.M.eps);
export const PRED_FILE = Object.freeze({ P: 'tests/out/box96-358bl-PRED-M.json', Q: 'tests/out/box-358be-PRED-M.json' });

/** 走行 1 本(前の器の段 SQ と同じ式で数を組む —— He だけ)*/
export function runOne(form, pr, o) {
  const c = Object.assign({}, COND, o), N = c.N, n0 = c.n0, cv = 1.5, Bf = L.BpolyBox(form).f;
  const cfg = { kind: 'M', N, n0, dt: c.dt, k: c.k, vw: c.vw, heat: false, thSteps: c.th, tRelax0: c.r0, tW0: c.w0, tRelax1: c.r1, tW1: c.w1, tHeat: 150, tW2: 100 };
  if (c.fac != null) cfg.fac = c.fac;
  const r = L.simSqueeze(cfg, form);
  return { r, q: qOf(r, pr, Bf, cv, N, n0) };
}
export function qOf(r, pr, Bf, cv, N, n0) {
  const w0 = r.win.W0, w1 = r.win.W1, ts = w0.Tkin / T0 - 1, a1 = F.adiabat1(cv, n0, w0.Tkin, Bf, 2);
  const q = { k: r.k, Ts: w0.Tkin / T0, T1: r.Tratio, pv1: r.pRatioVir, p1: w1.p / w0.p, Wn: r.ledger.W / (N * T0), dEn: r.ledger.dE / (N * T0), Qn: r.ledger.Q / (N * T0), ledger: r.ledger.rel, U0: w0.U / (N * T0), U1: w1.U / (N * T0), Zv0: w0.Zvir, Zv1: w1.Zvir, v1: a1.T, rv1: r.Tratio - a1.T, vcm0: w0.vcmRms, vcm1: w1.vcmRms,
    rot0: w0.rotRatio, rot1: w1.rotRatio, thin: Math.pow(2, 1 / cv) };
  if (pr) { const s = pr.slope, P0 = pr.pred; q.A = P0.A.T + s.A * ts; q.B = P0.B.T + s.B * ts; q.Ap = P0.Ap.T + s.Ap * ts; q.App = P0.App.T + s.App * ts; q.rA = q.T1 - q.A; q.rB = q.T1 - q.B; q.rAp = q.T1 - q.Ap; q.rApp = q.T1 - q.App;
    q.WA = P0.A.W / T0 * q.Ts; q.rW = q.Wn - q.WA; }
  q.gate = Math.abs(q.ledger) <= 1e-4;
  return q;
}

/* ───────── 壁の分の式 ───────── */
const erf = (x) => { // 数の積分で(シンプソン 4000 刻み —— 閉じた形の確かめの側と独立にしない所は z3 で積分と比べる)
  const n = 4000, h = x / n; let s = 1 + Math.exp(-x * x); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * Math.exp(-((i * h) ** 2)); return 2 / Math.sqrt(Math.PI) * s * h / 3; };
/** 閉じた形 p(u) ÷ p(0) */
export const wallRatio = (u, T, M = MHE) => { const s = Math.sqrt(T / M), a = u / s; return (1 + a * a) * (1 + erf(a / Math.SQRT2)) + a * Math.sqrt(2 / Math.PI) * Math.exp(-a * a / 2); };
/** 1 次まで */
export const wallDelta1 = (u, T, M = MHE) => 2 * u * Math.sqrt(2 * M / (Math.PI * T));
/** 熱の分布の数の積分(シンプソン —— 閉じた形とは別の道)*/
export function wallRatioNum(u, T, M = MHE, o = {}) {
  const s = Math.sqrt(T / M), f = (v) => Math.exp(-v * v / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI)), lo = -u, hi = 12 * s, n = o.n ?? 200000, h = (hi - lo) / n;
  const g = (v) => 2 * (v + u) ** 2 * f(v); let S = g(lo) + g(hi); for (let i = 1; i < n; i++) S += (i % 2 ? 4 : 2) * g(lo + i * h);
  return (S * h / 3) / (s * s); // p(u) ÷ (n_w M s²) = p(u) ÷ p(0)
}
/** w(u)(W2): 押しの外れの 1 次の式の道に沿って δ を積む */
export function wOf(u, form, o = {}) {
  const Bf = o.Bf ?? L.BpolyBox(form).f, cv = 1.5, n0 = o.n0 ?? 0.05, fac = o.fac ?? 2, K = o.K ?? 2000, Ts = o.Ts ?? T0, M = o.M ?? MHE, first = o.exact !== true;
  const dB = (T) => { const h = 0.01, a = Bf(T * Math.exp(-h)), b = Bf(T), c = Bf(T * Math.exp(h)); return { B: b, TB1: (c - a) / (2 * h), TB2: (c - 2 * b + a) / (h * h) - (c - a) / (2 * h) }; };
  const eOf = (T, n) => cv * T - n * T * dB(T).TB1;
  const dlnT = (lnT, lnn) => { const T = Math.exp(lnT), n = Math.exp(lnn), q = dB(T), Z = 1 + n * q.B, eT = cv - n * (2 * q.TB1 + q.TB2), en = -T * q.TB1;
    const del = u === 0 ? 0 : (first ? wallDelta1(u, T, M) : wallRatio(u, T, M) - 1);
    return (Z * T * (1 + del) - n * en) / (T * eT); }; // de/dln n = (p ÷ n)(1 + δ) = Z T (1 + δ)
  const dl = Math.log(fac) / K; let lnT = Math.log(Ts), ln = Math.log(n0);
  for (let i = 0; i < K; i++) { const k1 = dlnT(lnT, ln), k2 = dlnT(lnT + 0.5 * dl * k1, ln + 0.5 * dl), k3 = dlnT(lnT + 0.5 * dl * k2, ln + 0.5 * dl), k4 = dlnT(lnT + dl * k3, ln + dl); lnT += dl * (k1 + 2 * k2 + 2 * k3 + k4) / 6; ln += dl; }
  const Tf = Math.exp(lnT); return { T: Tf / Ts, W: (eOf(Tf, n0 * fac) - eOf(Ts, n0)) / T0 };
}
export function wTable(form, us = [0.01, 0.005, 0.0025]) {
  const Bf = L.BpolyBox(form).f, z = wOf(0, form, { Bf });
  return { base: z, rows: us.map((u) => { const a = wOf(u, form, { Bf }), b = wOf(u, form, { Bf, exact: true }); return { u, w: a.T - z.T, dW: a.W - z.W, wExact: b.T - z.T, dWExact: b.W - z.W, delta0: wallDelta1(u, T0), delta1: wallDelta1(u, T0 * a.T) }; }) };
}

/** 組の数(判定の線の形)*/
export function groupStat(qs, sB) {
  const rB = ms(qs.map((q) => q.rB)), T1 = ms(qs.map((q) => q.T1)), sig = Math.sqrt(rB.se ** 2 + sB ** 2);
  return { n: qs.length, T1, B: ms(qs.map((q) => q.B)), rB, sigma: sig, ratio: rB.m / sig, inside: Math.abs(rB.m) <= LINE.k * sig, Wn: ms(qs.map((q) => q.Wn)), rW: ms(qs.map((q) => q.rW)), ledgerMax: Math.max(...qs.map((q) => Math.abs(q.ledger))), gateAll: qs.every((q) => q.gate) };
}
