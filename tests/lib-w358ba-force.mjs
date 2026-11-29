// 第359便ba: **「近づけない力」を、距離で決まる押し返す力として置く形(物理化学の側の「柔らかい球」の形)を、並べる列として数える**
// 注(2026-11-29): この lib の注の「並べる列」は、書いた時点の呼び名。原仮定者の回答(2026-11-29)で、この力の形(冪 12)が、気体の圧力の主の候補に成った(物理化学の側の「柔らかい球」と同じ形 —— 形そのものに、仮説に固有の所は無い)。式と数の行は、書いた時点のまま。
//   この形は、物理化学の側の形(位置のエネルギー V(r) を持つ押し返し)を、比べるために並べた列(候補)である。原仮定者の文から出た形ではない。
//   前の枝の lib(tests/lib-w358aw-ends.mjs・tests/lib-w358as-spinT.mjs・tests/lib-w358an-vdw.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (V) 力の形: 同じ種の原子の対(ヘリウムの原子どうし・水素の分子の端の原子どうし —— 4 つの対の和)に
//       u(r) = E_X (r_u ÷ r)^ν − ε_X (1/r − 1/r_c)(r < r_c)・u = 0(r ≥ r_c)。r_u = 1(器の長さの単位)・r_c = 4(前の枝の引き合いの届く長さのまま)。
//       押し返しも r_c で切り、位置のエネルギーは r_c で 0 へずらす(E_X r_c^{−ν} —— ν 6 で E の 2.4e-4 倍)。力は ずらす前の式の微分(引き合いと同じ取り決め)。
//       水素は長さを固定した一対(結びの長さ d = 前の枝の値のまま)。質量 He 4・H 1(器の単位)。単位(長さ 2.647 Å・温度 25.29 K)は前の枝のまま。
// (B) 押しの外れ B(T) = −2π ∫ (e^{−u/T} − 1) r² dr(古典の配置の積分 —— 束ねられた対も入る)。He は台形 4 万点(0〜r_c —— 乱数なし)。
//       H₂ は向きの組の表(前の枝の VW.tableH と同じ向きの引き方: mkRnd(97531 + 種)の正規 3 つ × 2・種 2・K 8000)× 重心の距離の格子 nR 960(0〜r_c + d)。
//       表は E = 1・ε = 1 の 2 つの和(Σ(r^{−ν} − r_c^{−ν})・Σ −(1/r − 1/r_c))を持ち、B は E・ε の掛け算で出す(当て直しで表を作り直さない)。表の誤差は向きの半分ずつの差の ½。
// (F) 当て直し: 気体ごとに 2 つの数(E_X・ε_X)を、2 つの的に(He B(293.153 K) 11.863・B(23 K) 0/H₂ B(298.15 K) 14.38・B(100 K) −2.52 —— cm³/mol)。
//       ν は格子(走行の前に固定): 6・9・12・18。解く範囲(走行の前に固定): E_X は 300 K の正面の出会いの折り返しの距離 r_t = (E_X ÷ 2T)^{1/ν}(押し返しだけ・
//       出会いの流束の平均の相対の運動エネルギー 2T で読む —— 置いた読み)が 0.3〜3 に成る範囲・ε_X は主の列の値(0.1・0.1798)の 0〜5 倍。
//       解き方: (ln E, ε) のニュートン(ヤコビアンは中心差分)・歩みを半分に(4 回まで)・範囲へ切る。B は乱数なしの積分なので、収まり 1e-7(器)。端に張り付いたら「解なし」。
// (K) 粘性と自己拡散(2 つの粒の出会いの式の第 1 近似 —— 前の枝の etaDiffKin と同じ重み・同じ乱数の引き方の順):
//       η = 5T/(8 Ω⁽²²⁾)・n D = 3T/(16 μ Ω⁽¹¹⁾)・ρD/η = (3/5) Ω⁽²²⁾/Ω⁽¹¹⁾。x = μ g²/2T をガンマ(4) から(rnd 4 つ)・水素は向きと回転を引く(前の枝の drawOrient と同じ順)・
//       当たりの径 b は 2 つの層(内 0.75・外 0.25 の割合・面積 ÷ 割合 を重み)。外の端 b_max = r_c + d。内の端 b_in = min(b_max, 1.1 (s_g + d) √(1 + dep ÷ KE))・
//       s_g = (E ÷ KE_E)^{1/ν}(KE_E = ½ μ g_E² —— 押し返しだけの正面の折り返し。層の切り方だけに使う・重みは偏らない)・dep = n_A² ε (1/s_g − 1/r_c)。
//       単原子: W⁽²⁾ = 1 − cos²χ・W⁽¹⁾ = 1 − cos χ。水素: 前の枝の W_sym(並進の速さの跡を抜いたテンソルの変わり)・W⁽¹⁾ = 1 − g·g′/g²(前の枝のまま)。束ねられた対は数えない。
// (I) 出会いの道の積み方: 速度ベルレ(半步の蹴り → 自由な運動〔水素は剛体の回転を厳密に —— 前の枝の Li.freeMove〕→ 力 → 半步の蹴り)。
//       刻み h = min(c_F, c_N r_min ÷ (ν + 1)) ÷ v_cur(r_min = 原子どうしの最も近い距離・v_cur = 相対の並進の速さ + 回転の縁の速さ)。c_N 0.03・c_F 0.05(走行の前に固定 —— 下ごしらえの 1 本の道で c_N 0.04 が保ち 1.2e-5 で (iii) の門を越えたので、正本の走行の前に 0.03 へ)。
//       終わり: 重心の距離が b_max の外で、離れる向き。エネルギーの保ちを、道ごとの外れの最大で載せる(始めの運動エネルギーで割った数と、温度 T で割った数 dEmaxT)。
// (Z) 零試験(走行の前に固定): (i) 引き合い 0 の B は、式から出る B = (2π/3)(E/T)^{3/ν} Γ(1 − 3/ν) に来る(ν 6・12・200)・ν 200 で 2π/3 の 2% の内。
//       (ii) 引き合い 0・ν 12・6 で、粘性の 100〜500 K の傾きが 1/2 + 2/ν に(2 つの粒の式の相似から出る —— 標本の誤差の 3 倍の内)。
//       (iii) 1 本の道: エネルギーの外れ ≤ 1e-5・角運動量の外れ ≤ 1e-6(He)・速さを逆にして戻ると始めの位置へ ≤ 1e-6(He・H₂)。
//       (iv) ν 200・E 1・引き合い 0 で、前の枝の鏡の口(etaDiffKin・σ 1・引き合い 0)と同じ標本・同じ重み(b_max = 1 に揃える)で、η と ρD/η が 3% の内。
// (X) 箱(ヘリウム・周期・粒 216): 速度ベルレ・全対の力(r_c 4)。刻み dt は、エネルギーの保ち(100 単位時間の窓の外れの最大 ÷ |E|)が 1e-4 の内に成るものを選ぶ。
//       圧縮の箱: 前の枝の lib-2 の圧縮の箱の写し(x に 2 枚の硬い滑らかな壁・動く壁は −v_w・壁の返しは自由な運動の半歩の所・y z は周期)—— 返しの代わりに (V) の力。
//       的は前の枝の押しの外れの 1 次の式(adiabat1 —— B は (B) の積分そのもの)。
// ■ lib-2(零試験 Z の後・正本の走行の前に直した): 刻みの速さ v_cur に床 v_0 = √(2 K_0 ÷ μ)(K_0 = 道の始めの運動エネルギー —— 並進 + 回転)を置く。
//     lib-1 は、正面に近い出会いの折り返しで相対の速さが 0 へ近づき、刻みが大きく成って芯の奥へ跳んだ(Z の (ii)(iv) の保ち 0.1〜12 T・(iii) ν 18 b 0.3 の 1e-4)。
//     床を置いても (iii) ν 18 b 0.3 が 1.4e-5(門 1e-5)—— c_N を 0.03 → 0.02 へ(門は変えない)。
// ■ lib-3(箱の刻みの確かめ DT-004 の後・箱の正本の走行の前に足した): 箱の力に、近い対の表(ベルレの表 —— 届く長さ r_c + 余り 0.6・
//     粒の動きの最大が余りの半分を越えたら作り直す)を足した(既定。nl false で全対)。式・順は同じ(足す順は表の順 —— 全対と丸めの差だけ)。零試験 ZNL: 力・U・ビリアルが全対と 1e-12 の内。
// ■ lib-4(圧縮の箱の種 11 本の後): 圧縮の箱の時刻の列に、x の向きの運動の温度の比 T_x ÷ T と、重心の x の速さを足した(帳簿だけ —— 運動は同じ)。
export const LIB_VERSION = 'w358ba-force-lib-4';
import * as VW from './lib-w358an-vdw.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as Li from './lib-w358i-diatom.mjs';
import * as S from './lib-w358as-spinT.mjs';
import * as AX from './lib-w358ax-squeeze.mjs';

export const RC = 4;
export const NU_GRID = Object.freeze([6, 9, 12, 18]);
export const UNITS = Object.freeze({ tau: 25.28554761181218, vol: 11.167628181539936, ell: 2.646894802761274, d: 0.27957287884203885 });
export const EPS_REF = Object.freeze({ M: 0.1, H: 0.17980892372736657 });
export const TARGETS = Object.freeze({ M: [[293.153, 11.863], [23, 0]], H: [[298.15, 14.38], [100, -2.52]] });
export const OBS = Object.freeze({ M: { eta300: 19.9, slope: 0.66, B: [[223.152, 12.091]] }, H: { eta300: 8.9, slope: 0.67, B: [[80, -10.42], [50, -33.85]] } });
export const T_ETA = Object.freeze([100, 200, 300, 500]);
export const T_BLIST = Object.freeze([50, 100, 200, 300, 400, 500]);
export const BAND = Object.freeze({ eta: 0.10, nSigB: 2 });
export const toT = (K) => K / UNITS.tau;
export const toB = (cm3) => cm3 / UNITS.vol;
export const mkRnd = Q.mkRnd;
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/* ───────── (V) 力の形 ───────── */
/** 原子の対の u と f(= −du/dr)。E・nu・eps・rc */
export function pot(r, E, nu, eps, rc = RC) {
  if (!(r < rc)) return { u: 0, f: 0 };
  const ir = 1 / r, rn = E * Math.pow(ir, nu);
  return { u: rn - E * Math.pow(1 / rc, nu) - eps * (ir - 1 / rc), f: nu * rn * ir - eps * ir * ir };
}
/** 押し返しだけの正面の折り返しの距離(運動エネルギー KE) */
export const rTurn = (E, nu, KE) => Math.pow(E / KE, 1 / nu);
/** E の範囲(300 K で r_t 0.3〜3) */
export function Erange(nu, T300 = toT(300)) { return [2 * T300 * Math.pow(0.3, nu), 2 * T300 * Math.pow(3, nu)]; }

/* ───────── (B) 押しの外れ ───────── */
/** He: 台形 nR 点 */
export function B2Mf(T, E, nu, eps, o = {}) {
  const rc = o.rc ?? RC, nR = o.nR ?? 40000, h = rc / nR, x = Math.pow(1 / rc, nu); let s = 0;
  for (let i = 1; i <= nR; i++) { const r = i * h, wgt = i === nR ? 0.5 : 1, u = E * (Math.pow(r, -nu) - x) - eps * (1 / r - 1 / rc); s += wgt * r * r * (1 - Math.exp(-u / T)); }
  return 2 * Math.PI * s * h;
}
/** 式から出る、引き合い 0・切らない柔らかい球の B */
export function B2soft(T, E, nu) { return (2 * Math.PI / 3) * Math.pow(E / T, 3 / nu) * gammaFn(1 - 3 / nu); }
/** ガンマ関数(ランチョス) */
export function gammaFn(z) {
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z));
  const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  z -= 1; let x = c[0]; for (let i = 1; i < g + 2; i++) x += c[i] / (z + i); const t = z + g + 0.5; return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
}
/** H₂: 向きの組の表(VW.tableH と同じ向きの引き方)。nu ごとに 1 枚 */
export function tableHf(nu, o = {}) {
  const d = o.d ?? UNITS.d, rc = o.rc ?? RC, K = o.K ?? 8000, nR = o.nR ?? 960, Rmax = o.Rmax ?? (rc + d), seed = o.seed ?? 2;
  const { gauss } = mkRnd(97531 + seed), dirs = [];
  for (let q = 0; q < K; q++) { const u = []; for (let t = 0; t < 2; t++) { let x = gauss(), y = gauss(), z = gauss(); const m = Math.hypot(x, y, z); u.push([x / m, y / m, z / m]); } dirs.push(u); }
  const Rs = [], wR = [], h = Rmax / nR; for (let i = 0; i <= nR; i++) { Rs.push(i * h); wR.push((i === 0 || i === nR ? 0.5 : 1) * h); }
  const Ur = new Float64Array((nR + 1) * K), Ua = new Float64Array((nR + 1) * K), h2 = 0.5 * d, xr = Math.pow(1 / rc, nu), irc = 1 / rc;
  for (let i = 0; i <= nR; i++) { const Rz = Rs[i]; for (let q = 0; q < K; q++) { const [n1, n2] = dirs[q]; let ur = 0, ua = 0;
    for (const sa of [-1, 1]) for (const sb of [-1, 1]) { const dx = sb * h2 * n2[0] - sa * h2 * n1[0], dy = sb * h2 * n2[1] - sa * h2 * n1[1], dz = Rz + sb * h2 * n2[2] - sa * h2 * n1[2], r = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (!(r < rc)) continue; if (!(r > 1e-12)) { ur = Infinity; continue; } ur += Math.pow(r, -nu) - xr; ua += -(1 / r - irc); }
    Ur[i * K + q] = ur; Ua[i * K + q] = ua; } }
  return { nu, d, rc, K, nR, Rs, wR, Ur, Ua, seed };
}
export function B2Hf(T, tab, E, eps, half = 0) {
  const { Rs, wR, Ur, Ua, K } = tab, q0 = half === 2 ? K / 2 : 0, q1 = half === 1 ? K / 2 : K; let s = 0;
  for (let i = 0; i < Rs.length; i++) { let a = 0; for (let q = q0; q < q1; q++) { const j = i * K + q, u = E * Ur[j] + eps * Ua[j]; a += 1 - Math.exp(-u / T); } s += wR[i] * Rs[i] * Rs[i] * a / (q1 - q0); }
  return 2 * Math.PI * s;
}
/** B と、その標本の誤差(He 0・H₂ 向きの半分ずつの差の ½) */
export function Bf(kind, T, E, eps, ctx) {
  if (kind === 'M') return { B: B2Mf(T, E, ctx.nu, eps), err: 0 };
  const B = B2Hf(T, ctx.tab, E, eps), b1 = B2Hf(T, ctx.tab, E, eps, 1), b2 = B2Hf(T, ctx.tab, E, eps, 2); return { B, err: 0.5 * Math.abs(b1 - b2) };
}

/* ───────── (F) 当て直し ───────── */
export function solveEF(kind, nu, ctx, o = {}) {
  const t0 = Date.now(), tg = (o.targets ?? TARGETS[kind]).map(([K, b]) => [toT(K), toB(b)]), Er = Erange(nu), er = [0, 5 * EPS_REF[kind]], lEr = Er.map(Math.log), tol = o.tol ?? 1e-7;
  const F = (y) => { const E = Math.exp(y[0]); return tg.map(([T, b]) => B2(kind, T, E, y[1], ctx) - b); };
  const B2 = (k, T, E, e, c) => (k === 'M' ? B2Mf(T, E, c.nu, e) : B2Hf(T, c.tab, E, e));
  const starts = o.starts ?? [[Math.log(2 * toT(300)), EPS_REF[kind]], [Math.log(2 * toT(300) * Math.pow(0.8, nu)), 2.5 * EPS_REF[kind]], [Math.log(2 * toT(300) * Math.pow(1.3, nu)), 0.5 * EPS_REF[kind]]];
  const tries = [];
  for (let si = 0; si < starts.length; si++) {
    let y = starts[si].slice(), f = F(y), it = 0, status = 'running', nEval = 1;
    while (it < (o.maxIt ?? 40)) {
      if (Math.abs(f[0]) < tol && Math.abs(f[1]) < tol) { status = 'ok'; break; }
      it++; const hA = 1e-4, he = 1e-4 * Math.max(y[1], 0.1 * EPS_REF[kind]);
      const fa1 = F([y[0] + hA, y[1]]), fa0 = F([y[0] - hA, y[1]]), fe1 = F([y[0], y[1] + he]), fe0 = F([y[0], Math.max(0, y[1] - he)]); nEval += 4;
      const heL = y[1] - Math.max(0, y[1] - he) + he;
      const J = [[(fa1[0] - fa0[0]) / (2 * hA), (fe1[0] - fe0[0]) / heL], [(fa1[1] - fa0[1]) / (2 * hA), (fe1[1] - fe0[1]) / heL]], det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
      let dy = [-(J[1][1] * f[0] - J[0][1] * f[1]) / det, -(-J[1][0] * f[0] + J[0][0] * f[1]) / det];
      let t = 1; for (let i = 0; i < 2; i++) { const R = i === 0 ? lEr : er, yn = y[i] + dy[i]; if (yn < R[0]) t = Math.min(t, (R[0] - y[i]) / dy[i]); if (yn > R[1]) t = Math.min(t, (R[1] - y[i]) / dy[i]); }
      dy = dy.map((v) => v * Math.max(0, t));
      let yn = [y[0] + dy[0], y[1] + dy[1]], fn = F(yn), bt = 0; nEval++;
      while (Math.hypot(...fn) > Math.hypot(...f) && bt < 4) { bt++; dy = dy.map((v) => 0.5 * v); yn = [y[0] + dy[0], y[1] + dy[1]]; fn = F(yn); nEval++; }
      if (Math.hypot(dy[0], dy[1]) < 1e-14) { status = 'stuck'; y = yn; f = fn; break; }
      y = yn; f = fn;
    }
    if (status === 'running') status = Math.abs(f[0]) < tol && Math.abs(f[1]) < tol ? 'ok' : 'maxIt';
    const onEdge = y[0] <= lEr[0] + 1e-9 || y[0] >= lEr[1] - 1e-9 || y[1] <= 1e-12 || y[1] >= er[1] * (1 - 1e-9);
    if (status !== 'ok' && onEdge) status = 'none-in-range';
    tries.push({ start: si, E: Math.exp(y[0]), eps: y[1], f, it, nEval, status, onEdge });
    if (status === 'ok') break;
  }
  const best = tries.find((q) => q.status === 'ok') ?? tries[tries.length - 1];
  return { kind, nu, E: best.E, eps: best.eps, epsRatio: best.eps / EPS_REF[kind], rT300: rTurn(best.E, nu, 2 * toT(300)), status: best.status, f: best.f, tries, range: { E: Er, eps: er }, sec: (Date.now() - t0) / 1000 };
}

/* ───────── (K)(I) 粘性と自己拡散 —— 前の枝の etaDiffKin の写し(乱数の引き方・重みは同じ)・返しの代わりに (V) の力を積む ───────── */
export function etaDiffF(T, kind, o = {}) {
  const isH = kind === 'H', d = isH ? (o.d ?? UNITS.d) : 0, E = o.E, nu = o.nu, eps = o.eps ?? 0, rc = o.rc ?? RC, nS = o.nS ?? 4000, cN = o.cN ?? 0.02, cF = o.cF ?? 0.05, nBlk = o.nBlk ?? 10, pIn = o.pIn ?? 0.75;
  const M = isH ? 2 * VW.DECL.mAtom : VW.DECL.mHe, I = isH ? 0.5 * VW.DECL.mAtom * d * d : 0, mu = M / 2, h2 = 0.5 * d, nA = isH ? 2 : 1, irc = 1 / rc, xr = Math.pow(irc, nu);
  const rn = mkRnd(50003 + 131 * (o.seed ?? 5));
  const St = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  const arm = (i, s) => (isH ? [s * h2 * St.n[3 * i], s * h2 * St.n[3 * i + 1], s * h2 * St.n[3 * i + 2]] : [0, 0, 0]);
  const sgn = isH ? [-1, 1] : [-1];
  const F = new Float64Array(6), Tq = new Float64Array(6); let rMin = Infinity;
  const force = () => { F.fill(0); Tq.fill(0); let U = 0; rMin = Infinity; const Dx = St.R[3] - St.R[0], Dy = St.R[4] - St.R[1], Dz = St.R[5] - St.R[2];
    for (const sa of sgn) for (const sb of sgn) { const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz, r = Math.sqrt(r2); if (r < rMin) rMin = r; if (!(r < rc) || !(r > 0)) continue;
      const ir = 1 / r, rp = E * Math.pow(ir, nu), f = nu * rp * ir - eps * ir * ir, fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir; U += rp - E * xr - eps * (ir - irc);
      F[3] += fx; F[4] += fy; F[5] += fz; F[0] -= fx; F[1] -= fy; F[2] -= fz;
      if (isH) { Tq[3] += rb[1] * fz - rb[2] * fy; Tq[4] += rb[2] * fx - rb[0] * fz; Tq[5] += rb[0] * fy - rb[1] * fx; Tq[0] -= ra[1] * fz - ra[2] * fy; Tq[1] -= ra[2] * fx - ra[0] * fz; Tq[2] -= ra[0] * fy - ra[1] * fx; } }
    return { U }; };
  const kick = (hh) => { for (let j = 0; j < 6; j++) { St.V[j] += hh * F[j] / M; if (isH) St.w[j] += hh * Tq[j] / I; } };
  const move = (hh) => { if (isH) Li.freeMove(St, hh); else for (let j = 0; j < 6; j++) St.R[j] += hh * St.V[j]; };
  const drawOrient = () => { if (!isH) return 0; let Er = 0; for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); St.n[3 * i] = a / m; St.n[3 * i + 1] = b / m; St.n[3 * i + 2] = cc / m;
      let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * St.n[3 * i] + by * St.n[3 * i + 1] + bz * St.n[3 * i + 2]; bx -= pr * St.n[3 * i]; by -= pr * St.n[3 * i + 1]; bz -= pr * St.n[3 * i + 2]; const sc = Math.sqrt(T / I); St.w[3 * i] = sc * bx; St.w[3 * i + 1] = sc * by; St.w[3 * i + 2] = sc * bz; }
    for (let j = 0; j < 6; j++) Er += 0.5 * I * St.w[j] * St.w[j]; return Er; };
  let dEmax = 0, dEmaxT = 0, nGuard = 0, nSteps = 0, sSum = 0;
  let v0 = 0; const vcur = () => { let v = Math.hypot(St.V[3] - St.V[0], St.V[4] - St.V[1], St.V[5] - St.V[2]); if (isH) v += h2 * (Math.hypot(St.w[0], St.w[1], St.w[2]) + Math.hypot(St.w[3], St.w[4], St.w[5])); return Math.max(v, v0) + 1e-12; };
  const traj = (bmax) => {
    let fr = force(); const Ek0 = (() => { let k = 0; for (let j = 0; j < 6; j++) k += 0.5 * M * St.V[j] * St.V[j] + (isH ? 0.5 * I * St.w[j] * St.w[j] : 0); return k; })(), E0 = Ek0 + fr.U; let guard = 0; v0 = Math.sqrt(2 * Ek0 / mu);
    for (;;) {
      const hh = Math.min(cF, cN * rMin / (nu + 1)) / vcur();
      kick(0.5 * hh); move(hh); fr = force(); kick(0.5 * hh); nSteps++;
      const Dx2 = St.R[3] - St.R[0], Dy2 = St.R[4] - St.R[1], Dz2 = St.R[5] - St.R[2], vr = (St.V[3] - St.V[0]) * Dx2 + (St.V[4] - St.V[1]) * Dy2 + (St.V[5] - St.V[2]) * Dz2;
      if (Dx2 * Dx2 + Dy2 * Dy2 + Dz2 * Dz2 > bmax * bmax && vr > 0) break;
      if (++guard > (o.maxSteps ?? 2e5)) { nGuard++; break; }
    }
    let Ek = 0; for (let j = 0; j < 6; j++) Ek += 0.5 * M * St.V[j] * St.V[j] + (isH ? 0.5 * I * St.w[j] * St.w[j] : 0); dEmax = Math.max(dEmax, Math.abs(Ek + fr.U - E0) / Ek0); dEmaxT = Math.max(dEmaxT, Math.abs(Ek + fr.U - E0) / T); };
  const blk = Array.from({ length: nBlk }, () => ({ n: 0, Ws: 0, W1: 0 }));
  let sWs = 0, sWs2 = 0, sWe = 0, sWe2 = 0, sW1 = 0, sW12 = 0, sX1 = 0;
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu), Er = drawOrient(), gE = Math.sqrt(g * g + 2 * Er / mu);
    const KEE = 0.5 * mu * gE * gE, sg = o.sgLayer ?? Math.min(rc, Math.max(0.3, rTurn(E, nu, KEE))); sSum += sg;
    const bmax = o.bmax ?? (rc + d), KE = 0.5 * mu * g * g, dep = nA * nA * eps * Math.max(0, 1 / sg - irc);
    const bin = Math.min(bmax, 1.1 * (sg + d) * Math.sqrt(1 + dep / KE)), Ain = Math.PI * bin * bin, Aout = Math.PI * (bmax * bmax - bin * bin);
    const uL = rn.rnd(), uB = rn.rnd(), ph = 2 * Math.PI * rn.rnd(); let rr, wt;
    if (Aout <= 0 || uL < pIn) { rr = bin * Math.sqrt(uB); wt = Aout > 0 ? Ain / pIn : Ain; } else { rr = Math.sqrt(bin * bin + uB * (bmax * bmax - bin * bin)); wt = Aout / (1 - pIn); }
    const z0 = Math.sqrt(Math.max(0, bmax * bmax - rr * rr)) + 1e-9;
    St.R.fill(0); St.V.fill(0); St.R[3] = rr * Math.cos(ph); St.R[4] = rr * Math.sin(ph); St.R[5] = z0; St.V[2] = 0.5 * g; St.V[5] = -0.5 * g;
    traj(bmax);
    const gx = St.V[3] - St.V[0], gy = St.V[4] - St.V[1], gz = St.V[5] - St.V[2], gp2 = gx * gx + gy * gy + gz * gz, gdot = -g * gz, g2 = g * g;
    const Wsym = ((g2 * g2 + gp2 * gp2) / 3 - gdot * gdot + g2 * gp2 / 3) / (g2 * g2), Wel = 1 - gdot * gdot / (g2 * gp2);
    const vs = wt * Wsym, ve = wt * Wel; sWs += vs; sWs2 += vs * vs; sWe += ve; sWe2 += ve * ve;
    const v1 = wt * (1 - gdot / g2) * 3 / x; sW1 += v1; sW12 += v1 * v1; sX1 += vs * v1;
    const b = blk[q % nBlk]; b.n++; b.Ws += vs; b.W1 += v1;
  }
  const pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)), mS = sWs / nS, mE = sWe / nS, sdS = Math.sqrt(Math.max(0, sWs2 / nS - mS * mS) / nS), sdE = Math.sqrt(Math.max(0, sWe2 / nS - mE * mE) / nS);
  const eta = 5 * T / (8 * pre * mS), etaEl = 5 * T / (8 * pre * mE);
  const m1 = sW1 / nS, sd1 = Math.sqrt(Math.max(0, sW12 / nS - m1 * m1) / nS), cov = (sX1 / nS - mS * m1) / nS;
  const Om22 = pre * mS, Om11 = (pre / 3) * m1, rDe = 0.6 * Om22 / Om11, rDeErr = rDe * Math.sqrt(Math.max(0, (sdS / mS) ** 2 + (sd1 / m1) ** 2 - 2 * cov / (mS * m1)));
  return { T, kind, M, E, nu, eps, eta, err: eta * sdS / mS, etaEl, errEl: etaEl * sdE / mE, rhoDoverEta: rDe, rhoDoverEtaErr: rDeErr, nD: 3 * T / (16 * mu * Om11), Om11, Om22,
    blocks: blk.map((b) => ({ eta: 5 * T / (8 * pre * b.Ws / b.n), rDe: 0.6 * (b.Ws / b.n) * 3 / (b.W1 / b.n) })), sgMean: sSum / nS, nS, nSteps, stepsPer: nSteps / nS, nGuard, dEmax, dEmaxT };
}

/** 4 点の傾き(前の枝の口) */
export const slopeLog = S.slopeLog;
export const etaUnit = S.etaUnit;

/* ───────── (Z)(iii) 1 本の道 —— 保ちと、時を逆にする ───────── */
export function oneTraj(cfg) {
  const c = Object.assign({ kind: 'M', E: 10, nu: 12, eps: 0.2, rc: RC, d: UNITS.d, T: toT(300), b: 0.8, Z0: 4.2, g: null, cN: 0.02, cF: 0.05, seed: 3, fixedH: null }, cfg);
  const isH = c.kind === 'H', d = isH ? c.d : 0, M = isH ? 2 : 4, I = isH ? 0.5 * d * d : 0, mu = M / 2, h2 = 0.5 * d, xr = Math.pow(1 / c.rc, c.nu), rn = mkRnd(777 + 13 * c.seed);
  const St = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  if (isH) for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); St.n[3 * i] = a / m; St.n[3 * i + 1] = b / m; St.n[3 * i + 2] = cc / m;
    let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * St.n[3 * i] + by * St.n[3 * i + 1] + bz * St.n[3 * i + 2]; bx -= pr * St.n[3 * i]; by -= pr * St.n[3 * i + 1]; bz -= pr * St.n[3 * i + 2]; const sc = Math.sqrt(c.T / I); St.w[3 * i] = sc * bx; St.w[3 * i + 1] = sc * by; St.w[3 * i + 2] = sc * bz; }
  const g = c.g ?? Math.sqrt(4 * c.T / mu); St.R[3] = c.b; St.R[5] = c.Z0; St.V[2] = 0.5 * g; St.V[5] = -0.5 * g;
  const F = new Float64Array(6), Tq = new Float64Array(6); let rMin = Infinity;
  const arm = (i, s) => (isH ? [s * h2 * St.n[3 * i], s * h2 * St.n[3 * i + 1], s * h2 * St.n[3 * i + 2]] : [0, 0, 0]), sgn = isH ? [-1, 1] : [-1];
  const force = () => { F.fill(0); Tq.fill(0); let U = 0; rMin = Infinity; const Dx = St.R[3] - St.R[0], Dy = St.R[4] - St.R[1], Dz = St.R[5] - St.R[2];
    for (const sa of sgn) for (const sb of sgn) { const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r = Math.hypot(dx, dy, dz); if (r < rMin) rMin = r; if (!(r < c.rc)) continue;
      const ir = 1 / r, rp = c.E * Math.pow(ir, c.nu), f = c.nu * rp * ir - c.eps * ir * ir, fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir; U += rp - c.E * xr - c.eps * (ir - 1 / c.rc);
      F[3] += fx; F[4] += fy; F[5] += fz; F[0] -= fx; F[1] -= fy; F[2] -= fz;
      if (isH) { Tq[3] += rb[1] * fz - rb[2] * fy; Tq[4] += rb[2] * fx - rb[0] * fz; Tq[5] += rb[0] * fy - rb[1] * fx; Tq[0] -= ra[1] * fz - ra[2] * fy; Tq[1] -= ra[2] * fx - ra[0] * fz; Tq[2] -= ra[0] * fy - ra[1] * fx; } }
    return U; };
  const kick = (hh) => { for (let j = 0; j < 6; j++) { St.V[j] += hh * F[j] / M; if (isH) St.w[j] += hh * Tq[j] / I; } };
  const move = (hh) => { if (isH) Li.freeMove(St, hh); else for (let j = 0; j < 6; j++) St.R[j] += hh * St.V[j]; };
  let v0 = 0; const vcur = () => { let v = Math.hypot(St.V[3] - St.V[0], St.V[4] - St.V[1], St.V[5] - St.V[2]); if (isH) v += h2 * (Math.hypot(St.w[0], St.w[1], St.w[2]) + Math.hypot(St.w[3], St.w[4], St.w[5])); return Math.max(v, v0) + 1e-12; };
  const Etot = (U) => { let k = 0; for (let j = 0; j < 6; j++) k += 0.5 * M * St.V[j] * St.V[j] + (isH ? 0.5 * I * St.w[j] * St.w[j] : 0); return k + U; };
  const Lz = () => { const D = [St.R[3] - St.R[0], St.R[4] - St.R[1], St.R[5] - St.R[2]], G = [St.V[3] - St.V[0], St.V[4] - St.V[1], St.V[5] - St.V[2]], l = cr(D, G).map((v) => mu * v);
    if (isH) for (let i = 0; i < 2; i++) for (let a = 0; a < 3; a++) l[a] += I * St.w[3 * i + a]; return l; };
  let U = force(); const E0 = Etot(U), L0 = Lz(); v0 = Math.sqrt(2 * (E0 - U) / mu); const R0 = Float64Array.from(St.R), n0 = Float64Array.from(St.n);
  const hs = []; let dE = 0, dL = 0, n = 0;
  for (;;) { const hh = c.fixedH ?? Math.min(c.cF, c.cN * rMin / (c.nu + 1)) / vcur(); hs.push(hh); kick(0.5 * hh); move(hh); U = force(); kick(0.5 * hh); n++;
    dE = Math.max(dE, Math.abs(Etot(U) - E0) / Math.abs(E0)); const l = Lz(); dL = Math.max(dL, Math.hypot(l[0] - L0[0], l[1] - L0[1], l[2] - L0[2]) / Math.hypot(...L0));
    const D = [St.R[3] - St.R[0], St.R[4] - St.R[1], St.R[5] - St.R[2]]; if (Math.hypot(...D) > c.Z0 + 0.5 && n > 10) break; if (n > 1e6) break; }
  // 逆へ: 速さを逆にし、同じ刻みの列を逆の順に(刻みを道の位置から決め直すと、刻みの列がずれる —— 列を持ち越す)
  for (let j = 0; j < 6; j++) { St.V[j] = -St.V[j]; St.w[j] = -St.w[j]; }
  for (let k = hs.length - 1; k >= 0; k--) { const hh = hs[k]; kick(0.5 * hh); move(hh); U = force(); kick(0.5 * hh); }
  let dR = 0, dn = 0; for (let j = 0; j < 6; j++) { dR = Math.max(dR, Math.abs(St.R[j] - R0[j])); dn = Math.max(dn, Math.abs(St.n[j] - n0[j])); }
  return { kind: c.kind, E: c.E, nu: c.nu, eps: c.eps, b: c.b, g, steps: n, dEmax: dE, dLmax: dL, revR: dR, revN: dn, rMinSeen: null };
}

/* ───────── (X) 箱(ヘリウム)—— 周期の箱・圧縮の箱 ───────── */
/** 全対の力(周期は per の有限な向きだけ)。返り: U・vir(Σ D·F) */
function forceBox(St, E, nu, eps, rc, per, F) {
  const N = St.N, R = St.R, rc2 = rc * rc, irc = 1 / rc, xr = E * Math.pow(irc, nu), usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); let U = 0, vir = 0;
  for (let a = 0; a < N; a++) { const ax = R[3 * a], ay = R[3 * a + 1], az = R[3 * a + 2];
    for (let b = a + 1; b < N; b++) { let dx = R[3 * b] - ax, dy = R[3 * b + 1] - ay, dz = R[3 * b + 2] - az;
      if (usePer[0]) dx -= per[0] * Math.round(dx * iL[0]); if (usePer[1]) dy -= per[1] * Math.round(dy * iL[1]); if (usePer[2]) dz -= per[2] * Math.round(dz * iL[2]);
      const r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2)) continue;
      const r = Math.sqrt(r2), ir = 1 / r, rp = E * Math.pow(ir, nu), f = nu * rp * ir - eps * ir * ir, fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
      U += rp - xr - eps * (ir - irc); vir += f * r;
      F[3 * b] += fx; F[3 * b + 1] += fy; F[3 * b + 2] += fz; F[3 * a] -= fx; F[3 * a + 1] -= fy; F[3 * a + 2] -= fz; } }
  return { U, vir };
}
/** 近い対の表(ベルレ)。per の有限な向きは周期 */
function makeNL(St, rc, skin, per) {
  const N = St.N, R = St.R, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)), rl2 = (rc + skin) ** 2, pairs = [];
  for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) { let dx = R[3 * b] - R[3 * a], dy = R[3 * b + 1] - R[3 * a + 1], dz = R[3 * b + 2] - R[3 * a + 2];
    if (usePer[0]) dx -= per[0] * Math.round(dx * iL[0]); if (usePer[1]) dy -= per[1] * Math.round(dy * iL[1]); if (usePer[2]) dz -= per[2] * Math.round(dz * iL[2]);
    if (dx * dx + dy * dy + dz * dz < rl2) pairs.push(a, b); }
  return { pairs: Int32Array.from(pairs), R0: Float64Array.from(R), skin, nBuild: 1 };
}
function forceNL(St, E, nu, eps, rc, per, F, nl) {
  const N = St.N, R = St.R; let mx = 0;
  for (let i = 0; i < N; i++) { let dx = R[3 * i] - nl.R0[3 * i], dy = R[3 * i + 1] - nl.R0[3 * i + 1], dz = R[3 * i + 2] - nl.R0[3 * i + 2];
    for (let a = 0; a < 3; a++) if (Number.isFinite(per[a])) { const q = [dx, dy, dz][a]; const w = q - per[a] * Math.round(q / per[a]); if (a === 0) dx = w; else if (a === 1) dy = w; else dz = w; }
    const d2 = dx * dx + dy * dy + dz * dz; if (d2 > mx) mx = d2; }
  if (Math.sqrt(mx) > 0.5 * nl.skin) { const q = makeNL(St, rc, nl.skin, per); nl.pairs = q.pairs; nl.R0 = q.R0; nl.nBuild++; }
  const P = nl.pairs, rc2 = rc * rc, irc = 1 / rc, xr = E * Math.pow(irc, nu), usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); let U = 0, vir = 0;
  for (let k = 0; k < P.length; k += 2) { const a = P[k], b = P[k + 1]; let dx = R[3 * b] - R[3 * a], dy = R[3 * b + 1] - R[3 * a + 1], dz = R[3 * b + 2] - R[3 * a + 2];
    if (usePer[0]) dx -= per[0] * Math.round(dx * iL[0]); if (usePer[1]) dy -= per[1] * Math.round(dy * iL[1]); if (usePer[2]) dz -= per[2] * Math.round(dz * iL[2]);
    const r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2)) continue;
    const r = Math.sqrt(r2), ir = 1 / r, rp = E * Math.pow(ir, nu), f = nu * rp * ir - eps * ir * ir, fx = f * dx * ir, fy = f * dy * ir, fz = f * dz * ir;
    U += rp - xr - eps * (ir - irc); vir += f * r;
    F[3 * b] += fx; F[3 * b + 1] += fy; F[3 * b + 2] += fz; F[3 * a] -= fx; F[3 * a + 1] -= fy; F[3 * a + 2] -= fz; }
  return { U, vir };
}
/** 零試験 ZNL: 近い対の表と全対の力の差 */
export function checkNL(o = {}) { const N = o.N ?? 216, L = Math.cbrt(N / (o.n ?? 0.05)), St = makeHe(N, L, 1, 3), per = o.walls ? [Infinity, L, L] : [L, L, L], F1 = new Float64Array(3 * N), F2 = new Float64Array(3 * N);
  const a = forceBox(St, 0.666, 12, 0.15, RC, per, F1), nl = makeNL(St, RC, 0.6, per), b = forceNL(St, 0.666, 12, 0.15, RC, per, F2, nl); let df = 0, fm = 0; for (let i = 0; i < 3 * N; i++) { df = Math.max(df, Math.abs(F1[i] - F2[i])); fm = Math.max(fm, Math.abs(F1[i])); }
  return { dF: df / fm, dU: Math.abs(a.U - b.U) / Math.abs(a.U), dV: Math.abs(a.vir - b.vir) / Math.abs(a.vir), nPairs: nl.pairs.length / 2 }; }
function makeHe(N, L, T, k, Lx = null, margin = 0) { return VW.makeGas('M', N, L, { d: 0, T, Tr: 0, k, Lx, margin }); }
const ekin = (St) => { let e = 0; for (let i = 0; i < 3 * St.N; i++) e += 0.5 * St.M * St.V[i] * St.V[i]; return e; };
/** 周期の箱: 掛け直し thSteps 步 → 窓。返り: T・Z(ビリアル)・エネルギーの保ち(100 単位時間ごとの窓の外れの最大)*/
export function simBoxF(cfg) {
  const c = Object.assign({ N: 216, n: 0.05, T: toT(300), E: 1, nu: 12, eps: 0.1, rc: RC, dt: 0.002, k: 0, thSteps: 2000, tRun: 200, every: 10 }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), per = [L, L, L], St = makeHe(N, L, c.T, c.k), F = new Float64Array(3 * N), M = St.M, dt = c.dt;
  const nl = c.nl === false ? null : makeNL(St, c.rc, 0.6, per), fB = () => (nl ? forceNL(St, c.E, c.nu, c.eps, c.rc, per, F, nl) : forceBox(St, c.E, c.nu, c.eps, c.rc, per, F));
  let fr = fB();
  const kick = (hh) => { for (let i = 0; i < 3 * N; i++) St.V[i] += hh * F[i] / M; };
  const step = () => { kick(0.5 * dt); for (let i = 0; i < 3 * N; i++) St.R[i] += dt * St.V[i]; Li.wrap(St, per); fr = fB(); kick(0.5 * dt); };
  for (let s = 0; s < c.thSteps; s++) { if (s % VW.DECL.thEvery === 0 && s > 0) { const T = 2 * ekin(St) / (3 * N), f = Math.sqrt(c.T / T); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; } step(); }
  const nRun = Math.round(c.tRun / dt), nWin = Math.round(100 / dt); let E0 = ekin(St) + fr.U, dE = 0, dEw = 0, Ew0 = E0; const sm = { T: 0, vir: 0, U: 0, n: 0 }; const blocks = []; let bk = { T: 0, vir: 0, n: 0 };
  for (let s = 0; s < nRun; s++) { step();
    if (s % c.every === 0) { const ek = ekin(St), Et = ek + fr.U, T = 2 * ek / (3 * N); sm.T += T; sm.vir += fr.vir; sm.U += fr.U; sm.n++; bk.T += T; bk.vir += fr.vir; bk.n++;
      dE = Math.max(dE, Math.abs(Et - E0) / Math.abs(E0)); dEw = Math.max(dEw, Math.abs(Et - Ew0) / Math.abs(E0)); if ((s + 1) % nWin < c.every) { Ew0 = Et; }
      if (bk.n === 1000) { blocks.push(bk); bk = { T: 0, vir: 0, n: 0 }; } } }
  const V = L ** 3, Tm = sm.T / sm.n, P = N * Tm / V + sm.vir / sm.n / (3 * V), Z = P * V / (N * Tm);
  const Zb = blocks.map((b) => { const Tb = b.T / b.n; return (N * Tb / V + b.vir / b.n / (3 * V)) * V / (N * Tb); });
  const mZ = Zb.length > 1 ? Zb.reduce((a, b) => a + b) / Zb.length : Z, seZ = Zb.length > 1 ? Math.sqrt(Zb.reduce((a, b) => a + (b - mZ) ** 2, 0) / (Zb.length - 1) / Zb.length) : null;
  return { N, n: c.n, L, T0: c.T, E: c.E, nu: c.nu, eps: c.eps, dt, k: c.k, T: Tm, Z, ZblockSe: seZ, nBlocks: Zb.length, Um: sm.U / sm.n / N, dEmax: dE, dEwin100: dEw, E0 };
}
/** 圧縮の箱(前の枝の lib-2 の simSqueeze の写し —— 壁・段・帳簿は同じ形。返しの代わりに (V) の力。ヘリウムだけ) */
export function simSqueezeF(cfg) {
  const c = Object.assign({ N: 216, n0: 0.0125, T: toT(300), E: 1, nu: 12, eps: 0.1, rc: RC, dt: 0.002, k: 0, thSteps: 2000, tRelax0: 50, tW0: 200, vw: 0.01, fac: 0.5, tRelax1: 50, tW1: 200, heat: false, tHeat: 150, tW2: 100, every: 500 }, cfg);
  const N = c.N, L0 = Math.cbrt(N / c.n0), dt = c.dt, St = makeHe(N, L0, c.T, c.k, L0, 0.5), M = St.M, per = [Infinity, L0, L0], F = new Float64Array(3 * N);
  const nl = c.nl === false ? null : makeNL(St, c.rc, 0.6, per), fB = () => (nl ? forceNL(St, c.E, c.nu, c.eps, c.rc, per, F, nl) : forceBox(St, c.E, c.nu, c.eps, c.rc, per, F));
  let fr = fB();
  const kick = (hh) => { for (let i = 0; i < 3 * N; i++) St.V[i] += hh * F[i] / M; };
  const drift = (hh) => { for (let i = 0; i < 3 * N; i++) St.R[i] += hh * St.V[i]; Li.wrap(St, per); };
  const nOf = (t) => Math.round(t / dt), Xend = c.fac * L0, nComp = nOf((L0 - Xend) / c.vw);
  const ph = [['th', c.thSteps], ['relax0', nOf(c.tRelax0)], ['W0', nOf(c.tW0)], ['comp', nComp], ['relax1', nOf(c.tRelax1)], ['W1', nOf(c.tW1)]];
  if (c.heat) ph.push(['heat', nOf(c.tHeat)], ['W2', nOf(c.tW2)]);
  let Xw = L0, vWall = 0, thermal = false, Wsum = 0, Qsum = 0, Jsum = 0, nHit = 0, E0p = null; const rnd = mkRnd(918273 + 104729 * c.k + N), tr = [], win = {};
  const walls = () => { const R = St.R, Vv = St.V;
    for (let i = 0; i < N; i++) { const x = R[3 * i], vx = Vv[3 * i];
      if (x < 0 && vx < 0) { nHit++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vn - vx); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { Vv[3 * i] = -vx; Jsum += -2 * M * vx; } }
      else if (x > Xw && vx > vWall) { nHit++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = -sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vx - vn); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { const v1 = 2 * vWall - vx; Jsum += M * (vx - v1); Wsum += 0.5 * M * (v1 * v1 - vx * vx); Vv[3 * i] = v1; } } } };
  let st = 0, tNow = 0; const Etot = () => ekin(St) + fr.U;
  for (const [name, nSt] of ph) {
    const isW = name[0] === 'W', w0 = { J: Jsum, hits: nHit, t: tNow }, sm = { T: 0, U: 0, E: 0, n: 0, Fv: 0 };
    vWall = name === 'comp' ? -c.vw : 0; if (name === 'heat') thermal = true;
    if (name === 'relax0' && E0p === null) { E0p = Etot(); Wsum = 0; Qsum = 0; }
    for (let j = 0; j < nSt; j++, st++) {
      if (st % c.every === 0) { let tx = 0, px = 0; for (let i = 0; i < N; i++) { tx += M * St.V[3 * i] ** 2; px += St.V[3 * i]; } const Tk = 2 * ekin(St) / (3 * N); tr.push([+tNow.toFixed(3), name, Tk, fr.U / N, Xw, Wsum, Qsum, tx / N / Tk, px / N]); }
      if (name === 'th' && st % VW.DECL.thEvery === 0 && st > 0) { const T = 2 * ekin(St) / (3 * N), f = Math.sqrt(c.T / T); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; }
      kick(0.5 * dt); drift(0.5 * dt);
      { const Xe = name === 'comp' && j === nSt - 1 ? Xend : Xw + vWall * dt; Xw = 0.5 * (Xw + Xe); walls(); Xw = Xe; }
      drift(0.5 * dt); fr = fB(); kick(0.5 * dt); tNow += dt;
      if (isW && st % 10 === 0) { const ek = ekin(St); sm.T += 2 * ek / (3 * N); sm.U += fr.U; sm.E += ek + fr.U; sm.Fv += fr.vir; sm.n++; }
    }
    if (isW) { const tw = tNow - w0.t, Vol = Xw * L0 * L0, p = (Jsum - w0.J) / (2 * L0 * L0 * tw), Tk = sm.T / sm.n, pVir = N * Tk / Vol + sm.Fv / sm.n / (3 * Vol);
      win[name] = { t0: w0.t, tw, X: Xw, V: Vol, n: N / Vol, Tkin: Tk, pVir, Zvir: pVir * Vol / (N * Tk), U: sm.U / sm.n, E: sm.E / sm.n, p, Tp: p * Vol / N, Z: p * Vol / (N * Tk), hits: nHit - w0.hits }; }
  }
  const E1 = Etot(), ledger = { dE: E1 - E0p, W: Wsum, Q: Qsum, rel: (E1 - E0p - (Wsum - Qsum)) / Math.abs(E0p) };
  return { N, n0: c.n0, L0, T0: c.T, E: c.E, nu: c.nu, eps: c.eps, dt, vw: c.vw, k: c.k, phases: ph, win, ledger, track: tr,
    Tratio: win.W1 ? win.W1.Tkin / win.W0.Tkin : null, pRatioVir: win.W1 ? win.W1.pVir / win.W0.pVir : null };
}
/** 1 次の式の断熱(前の枝の adiabat1 —— B は (B) の積分) */
export const adiabat1 = AX.adiabat1;
