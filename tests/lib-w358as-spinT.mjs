// 第359便as(前倒し —— 論文 5 の探索の第 32 ラウンドの版): **スピンの速さが温度とどう上がるか(指数 s)を 1 つの置く数にして、粘性と押しの外れを並べる**
//   原仮定者の文(2026-11-27)「気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する」
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」
//   原仮定者の回答(2026-11-27)「「熱」と「温度」は測り方が違う。熱はエネルギーであり、「スピン＝熱」では運動エネルギーでもある。温度は密度が関係し、熱がどの方向に流れるのかを決める」「計算が合えば良い」
//   前の枝の lib(tests/lib-w358ar-pairE.mjs・tests/lib-w358aq-enc.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (S) 置く数は 1 つ: スピンの速さの温度への依り方の指数 s(u_X ∝ T^s)。T_s = T_B,X (T ÷ T_B,X)^{2s}・u_X = √(8 T_s ÷ (π μ_X))。
//     s = 1/2 は前の枝の S1(T_s = T をそのまま —— 同じ分岐で bit で同じ)・s = 1/4 は Sq(Math.pow の指数 0.5 —— bit で同じ)。T = T_B,X では、どの s も同じ u。
//     格子は 7 つ(走行の前に固定): 1/2・0.45・5/12・0.40・0.35・0.30・1/4。κ 1.2777・ρ 0.847(A_H 1.0816)・単位(長さ 2.647 Å・温度 25.29 K)・引き合い・σ の比・結びの長さは前の枝のまま。
//     σ の決まりは前の枝の 'cmE'(対の全エネルギーの速さ g_E で σ = A_X (u_X ÷ g_E) ln(D_s ÷ σ) の根・下の端 0.5 σ_X(u)・上の端 D_s)。
// (V) 粘性の 2 つの粒の出会いの式(薄い気体の第 1 近似 —— 自分で書き下した形):
//       η = 5T ÷ (8 Ω)・Ω = √(T ÷ (2π μ)) ∫₀^∞ e^{−γ²} γ⁷ Q⁽²⁾(g) dγ・γ² = μ g² ÷ (2T)・Q⁽²⁾(g) = 2π ∫ W b db。
//       x = γ² と置くと γ⁷ dγ = x³ dx ÷ 2 → Ω = 3 √(T ÷ (2π μ)) ⟨Q⁽²⁾⟩_{x ~ ガンマ(4)}(x = −ln(u₁u₂u₃u₄))。Q⁽²⁾ = ⟨(面積) W⟩(b を面積で一様に引く)。
//       単原子: W = 1 − cos²χ(χ = 出会いの前と後の、相対の速さの向きの角 —— 引き合いの力を入れた軌道で数える)。
//       硬い球(σ 定数): Q⁽²⁾ = (2/3) π σ² → η = (5/16) √(π m T) ÷ (π σ²)(零試験の線)。
//       b の引き方: 2 つの層(内 b < b_in・外 b_in〜b_max —— b_max = max(r_c, σ) + d・b_in = min(b_max, 1.1 (σ + d) √(1 + n_A² ε (1/σ − 1/r_c) ÷ (½ μ g²))))。
//       内を 0.75・外を 0.25 の割合で引き、面積 ÷ 割合 を重みに(どの b_in でも偏らない —— 揺れを抑えるだけ)。束ねられた対は粘性の第 1 近似に入らない(数えない —— 宣言)。
//       同じ種の乱数を、温度と s で共通に使う(差と傾きの揺れを抑える)。標本の誤差は、10 の塊に分けた塊ごとの数の散りから。
// (H) 二原子の扱い(走行の前の宣言 —— 置いた形): 粘性の流れは重心の並進だけが運ぶ(回転は運ばない)・第 1 近似のずれは並進の速さの形だけに置く。
//       W を、相対の速さの 2 つの組の、跡を抜いたテンソルの変わり Δ = (g'g' − g'²I/3) − (gg − g²I/3) の、対称な形 W_sym = ½ |Δ|² ÷ g⁴
//       = [ (g⁴ + g'⁴)/3 − (g·g')² + g² g'²/3 ] ÷ g⁴(g = 入る相対の速さ・g' = 出る相対の速さ —— 重心どうし)。返しで回転とエネルギーを分け合うので g' ≠ g。
//       弾む出会い(g' = g)で W_sym = 1 − cos²χ に戻る(単原子と同じ式)。比べる列: W_el = 1 − cos²χ(向きだけ)を同じ軌道で並べる。
//       回転の始めの分布は回転の温度 = 並進の温度。g_E² = g² + 2 E_rot ÷ μ(始めは引き合いの外 —— U = 0)。質量 (H) 2・(M) 4(器の単位)。
// (U) 物の単位: η_物 = η_器 × √(m₀ k τ) ÷ ℓ²(m₀ = 物の質量 ÷ 器の質量: He 4.0026 u ÷ 4・H₂ 2.016 u ÷ 2 —— 与えられた値(文献の値・未照合))。
//       ℓ 2.647 Å・τ 25.29 K(前の枝の主の列の単位)。B は器の B × 11.168 cm³/mol。
// (G) 箱での確かめ(走行の前の宣言 —— 測り方を 1 つ): **押しのテンソルの非対角の、時間で積んだ流れの揺らぎ(グリーン・久保のアインシュタインの形)**。
//       G_ab(t) = ∫₀^t V P_ab dt' = Σ_步 Σ_i M V_a V_b h + Σ_返し D_a J ê_b + Σ_步 Σ_対 D_a F_b h(D = 重心どうしの差・F = 引き合いの力・ab = xy・xz・yz、ab と ba の平均)。
//       塊(10 步)ごとの増分 p_k の自己相関を、切る長さ t_c まで和にして η = (h_塊 ÷ (V T)) [½ C₀ + Σ_{j=1}^{J} C_j](3 成分の平均)。t_c は、平均の自由時間 t_f の 8 倍(走行の前に固定)。
//       t_f = 箱で数えた返しの率から N t ÷ (2 返しの数)(lib-2 で、箱を書くときに「硬い球の」を、この数え方に定めた —— 箱の走行の前)。η(t_c) を t_f の 2・4・8・12 倍でも載せる(台の平らさを見る)。
//       'cmE' の比べ: 2 つの粒の式との比べは、T_B と 4 T_B の比 η(4 T_B) ÷ η(T_B)(密度の補正が大きくは打ち消し合う量)を主に。大きさは、エンスコッグの形を覚えた σ の平均で置いた読みとして添える。
//       密度の補正(宣言): エンスコッグの形 η ÷ η₀ = 1/χ + 0.8 y + 0.761 y² χ(y = (2π/3) n σ³ χ・χ = (1 − φ/2) ÷ (1 − φ)³・φ = π n σ³/6)。
//       第 1 近似と、その先の近似の差(硬い球 1.016 倍 —— 物理化学の側の数・与えられた値〔文献の値・未照合〕)を、比べの線に添える。
export const LIB_VERSION = 'w358as-spinT-lib-2';   // lib-2: 箱の口(simVisc —— 頭の (G) の宣言どおり)を足した。lib-1 の口(uSpinS・sigFnS・etaKin・etaQuadM)は変えていない(Z-v1・V-*・B-* の正本は lib-1)
import * as H2 from './lib-w358h-diatom2.mjs';
import * as E from './lib-w358ar-pairE.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';

export const S_GRID = Object.freeze([0.5, 0.45, 5 / 12, 0.40, 0.35, 0.30, 0.25]);
export const DS = Q.DS;
export const mkRnd = Q.mkRnd;
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** スピンの速さの尺度 u_X(T; s)。s = 1/2 は前の枝の S1 の分岐そのもの(T_s = T)。 */
export function uSpinS(kind, T, s, TB) {
  if (s === 0.5) return Q.uSpin(kind, T, 'S1', TB);
  const Ts = TB * Math.pow(T / TB, 2 * s); return Math.sqrt(8 * Ts / (Math.PI * Q.MU[kind]));
}
/** 'cmE' の σ(g_E)。F = 前の枝の合わせ(kappa・AH・sLoM・sLoH) */
export function sigFnS(kind, T, s, TB, F) { const u = uSpinS(kind, T, s, TB), A = kind === 'H' ? F.AH : F.kappa, sLo = kind === 'H' ? F.sLoH : F.sLoM; return (g) => Q.sigOf(g, A, u, Q.DS, sLo); }

/** 硬い球の粘性(第 1 近似)—— m = 粒の質量 */
export const etaHS = (T, m, sig) => (5 / 16) * Math.sqrt(Math.PI * m * T) / (Math.PI * sig * sig);
/** エンスコッグの密度の補正(硬い球)*/
export function enskog(n, sig) { const phi = Math.PI * n * sig ** 3 / 6, chi = (1 - phi / 2) / (1 - phi) ** 3, y = (2 * Math.PI / 3) * n * sig ** 3 * chi; return { phi, chi, y, f: 1 / chi + 0.8 * y + 0.761 * y * y * chi }; }

/** 物の単位の換算(μPa·s ÷ 器の単位)*/
export const UNITS = Object.freeze({ amu: 1.66053907e-27, kB: 1.380649e-23, mReal: { M: 4.0026, H: 2.016 }, mDev: { M: 4, H: 2 } });
export function etaUnit(kind, ell, tau) { const m0 = UNITS.mReal[kind] / UNITS.mDev[kind] * UNITS.amu, l = ell * 1e-10; return Math.sqrt(m0 * UNITS.kB * tau) / (l * l) * 1e6; }

/** (M) の引き合い 0 の求積(軌道なし —— 速さごとに直径 σ(g) の硬い球): η = 5T ÷ (8 √(T/2πμ) ∫ (x³ e^{−x}/2) (2/3)π σ(g(x))² dx) */
export function etaQuadM(T, sFn, o = {}) {
  const M = o.M ?? VW.DECL.mHe, mu = M / 2, nX = o.nX ?? 20000, X = o.X ?? 40, h = X / nX; let I = 0;
  for (let i = 1; i <= nX; i++) { const x = (i - 0.5) * h, g = Math.sqrt(2 * x * T / mu), s = sFn(g); I += 0.5 * x ** 3 * Math.exp(-x) * (2 / 3) * Math.PI * s * s * h; }
  const Om = Math.sqrt(T / (2 * Math.PI * mu)) * I; return { eta: 5 * T / (8 * Om), Q2mean: I / 3 };
}

/* ───────── (V) 粘性の 2 つの粒の出会いの式(軌道)—— 前の枝の B2kinAtt の軌道の写し(返し・引き合い・刻みは同じ形)─────────
 * o: { sFn(gE) → σ・eps・rc・d・nS・seed・cH・cF・nBlk・pIn } 返り: η(W_sym)・η_el(W_el)・塊ごとの ⟨Q⁽²⁾⟩ */
export function etaKin(T, kind, o = {}) {
  const isH = kind === 'H', d = isH ? (o.d ?? 0.28) : 0, eps = o.eps ?? 0.1, rc = o.rc ?? P.RC, nS = o.nS ?? 4000, cH = o.cH ?? 0.004, cF = o.cF ?? 0.02, sFn = o.sFn, nBlk = o.nBlk ?? 10, pIn = o.pIn ?? 0.75;
  const mA = VW.DECL.mAtom, M = isH ? 2 * mA : VW.DECL.mHe, I = isH ? 0.5 * mA * d * d : 0, mu = M / 2, h2 = 0.5 * d, nA = isH ? 2 : 1, irc = 1 / rc;
  const rn = mkRnd(50003 + 131 * (o.seed ?? 5));
  const S = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  const arm = (i, s) => (isH ? [s * h2 * S.n[3 * i], s * h2 * S.n[3 * i + 1], s * h2 * S.n[3 * i + 2]] : [0, 0, 0]);
  const sgn = isH ? [-1, 1] : [-1];
  const F = new Float64Array(6), Tq = new Float64Array(6);
  const force = () => { F.fill(0); Tq.fill(0); let U = 0; const Dx = S.R[3] - S.R[0], Dy = S.R[4] - S.R[1], Dz = S.R[5] - S.R[2];
    for (const sa of sgn) for (const sb of sgn) { const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc * rc) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r; U += -eps * (1 / r - irc);
      F[3] += fx; F[4] += fy; F[5] += fz; F[0] -= fx; F[1] -= fy; F[2] -= fz;
      if (isH) { Tq[3] += rb[1] * fz - rb[2] * fy; Tq[4] += rb[2] * fx - rb[0] * fz; Tq[5] += rb[0] * fy - rb[1] * fx; Tq[0] -= ra[1] * fz - ra[2] * fy; Tq[1] -= ra[2] * fx - ra[0] * fz; Tq[2] -= ra[0] * fy - ra[1] * fx; } }
    return { U }; };
  const kick = (hh) => { for (let j = 0; j < 6; j++) { S.V[j] += hh * F[j] / M; if (isH) S.w[j] += hh * Tq[j] / I; } };
  const move = (hh) => { if (isH) Li.freeMove(S, hh); else for (let j = 0; j < 6; j++) S.R[j] += hh * S.V[j]; };
  const drawOrient = () => { if (!isH) return 0; let Er = 0; for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); S.n[3 * i] = a / m; S.n[3 * i + 1] = b / m; S.n[3 * i + 2] = cc / m;
      let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S.n[3 * i] + by * S.n[3 * i + 1] + bz * S.n[3 * i + 2]; bx -= pr * S.n[3 * i]; by -= pr * S.n[3 * i + 1]; bz -= pr * S.n[3 * i + 2]; const sc = Math.sqrt(T / I); S.w[3 * i] = sc * bx; S.w[3 * i + 1] = sc * by; S.w[3 * i + 2] = sc * bz; }
    for (let j = 0; j < 6; j++) Er += 0.5 * I * S.w[j] * S.w[j]; return Er; };
  let dEmax = 0, nGuard = 0, nC = 0, nSteps = 0, sSum = 0, nInCore = 0;
  const traj = (sg, bmax, g, Er) => {
    const wmax = isH ? Math.max(Math.hypot(S.w[0], S.w[1], S.w[2]), Math.hypot(S.w[3], S.w[4], S.w[5])) : 0, depth = nA * nA * eps * Math.max(0, 1 / Math.min(sg, rc) - irc);
    const vmax = Math.sqrt(g * g + 2 * (depth + Er) / mu) + (isH ? 2 * wmax * h2 + 2 * Math.sqrt(2 * (depth + Er) / I) * h2 : 0) + 1e-12, hNear = cH * Math.min(sg, 1) / vmax, hFar = cF / vmax;
    let fr = eps > 0 ? force() : { U: 0 }; const E0 = 0.5 * mu * g * g + Er + fr.U; let guard = 0, hit = 0;
    for (;;) {
      const Dx0 = S.R[3] - S.R[0], Dy0 = S.R[4] - S.R[1], Dz0 = S.R[5] - S.R[2], R0 = Math.sqrt(Dx0 * Dx0 + Dy0 * Dy0 + Dz0 * Dz0), gap = R0 - d - sg;
      const hh = gap > 0 ? Math.max(hNear, Math.min(hFar, 0.25 * gap / vmax)) : hNear;
      if (eps > 0) kick(0.5 * hh);
      move(0.5 * hh); nSteps++;
      const Dx = S.R[3] - S.R[0], Dy = S.R[4] - S.R[1], Dz = S.R[5] - S.R[2], R2 = Dx * Dx + Dy * Dy + Dz * Dz;
      if (R2 < (sg + d) * (sg + d)) for (const sa of sgn) for (const sb of sgn) {
        const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < sg * sg)) continue;
        const wa = isH ? cr([S.w[0], S.w[1], S.w[2]], ra) : [0, 0, 0], wb = isH ? cr([S.w[3], S.w[4], S.w[5]], rb) : [0, 0, 0], gx = S.V[3] + wb[0] - S.V[0] - wa[0], gy = S.V[4] + wb[1] - S.V[1] - wa[1], gz = S.V[5] + wb[2] - S.V[2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
        if (!(gr < 0)) continue;
        const r = Math.sqrt(r2), ex = dx / r, ey = dy / r, ez = dz / r; let k = 2 / M, ca = null, cb = null; if (isH) { ca = cr(ra, [ex, ey, ez]); cb = cr(rb, [ex, ey, ez]); k += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I + (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
        const J = -2 * (gr / r) / k;
        S.V[0] -= J * ex / M; S.V[1] -= J * ey / M; S.V[2] -= J * ez / M; S.V[3] += J * ex / M; S.V[4] += J * ey / M; S.V[5] += J * ez / M;
        if (isH) { S.w[0] -= J * ca[0] / I; S.w[1] -= J * ca[1] / I; S.w[2] -= J * ca[2] / I; S.w[3] += J * cb[0] / I; S.w[4] += J * cb[1] / I; S.w[5] += J * cb[2] / I; }
        nC++; hit = 1; }
      move(0.5 * hh);
      if (eps > 0) { fr = force(); kick(0.5 * hh); }
      const Dx2 = S.R[3] - S.R[0], Dy2 = S.R[4] - S.R[1], Dz2 = S.R[5] - S.R[2], vr = (S.V[3] - S.V[0]) * Dx2 + (S.V[4] - S.V[1]) * Dy2 + (S.V[5] - S.V[2]) * Dz2;
      if (Dx2 * Dx2 + Dy2 * Dy2 + Dz2 * Dz2 > bmax * bmax && vr > 0) break;
      if (++guard > 4e5) { nGuard++; break; }
    }
    let Ek = 0; for (let j = 0; j < 6; j++) Ek += 0.5 * M * S.V[j] * S.V[j] + (isH ? 0.5 * I * S.w[j] * S.w[j] : 0); dEmax = Math.max(dEmax, Math.abs(Ek + (eps > 0 ? fr.U : 0) - E0) / E0);
    nInCore += hit; };
  const blk = Array.from({ length: nBlk }, () => ({ n: 0, Ws: 0, We: 0 }));
  let sWs = 0, sWs2 = 0, sWe = 0, sWe2 = 0, sGp = 0;
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu), Er = drawOrient(), gE = Math.sqrt(g * g + 2 * Er / mu), sg = sFn(gE); sSum += sg;
    const bmax = (eps > 0 ? Math.max(rc, sg) : sg) + d, KE = 0.5 * mu * g * g, dep = nA * nA * eps * Math.max(0, 1 / sg - irc);
    const bin = Math.min(bmax, 1.1 * (sg + d) * Math.sqrt(1 + dep / KE)), Ain = Math.PI * bin * bin, Aout = Math.PI * (bmax * bmax - bin * bin);
    const uL = rn.rnd(), uB = rn.rnd(), ph = 2 * Math.PI * rn.rnd(); let rr, wt;
    if (Aout <= 0 || uL < pIn) { rr = bin * Math.sqrt(uB); wt = Aout > 0 ? Ain / pIn : Ain; } else { rr = Math.sqrt(bin * bin + uB * (bmax * bmax - bin * bin)); wt = Aout / (1 - pIn); }
    const z0 = Math.sqrt(Math.max(0, bmax * bmax - rr * rr)) + 1e-9;
    S.R.fill(0); S.V.fill(0); S.R[3] = rr * Math.cos(ph); S.R[4] = rr * Math.sin(ph); S.R[5] = z0; S.V[2] = 0.5 * g; S.V[5] = -0.5 * g;
    traj(sg, bmax, g, Er);
    const gx = S.V[3] - S.V[0], gy = S.V[4] - S.V[1], gz = S.V[5] - S.V[2], gp2 = gx * gx + gy * gy + gz * gz, gdot = -g * gz, g2 = g * g;
    const Wsym = ((g2 * g2 + gp2 * gp2) / 3 - gdot * gdot + g2 * gp2 / 3) / (g2 * g2), Wel = 1 - gdot * gdot / (g2 * gp2);
    const vs = wt * Wsym, ve = wt * Wel; sWs += vs; sWs2 += vs * vs; sWe += ve; sWe2 += ve * ve; sGp += Math.sqrt(gp2 / g2);
    const b = blk[q % nBlk]; b.n++; b.Ws += vs; b.We += ve;
  }
  const pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)), mS = sWs / nS, mE = sWe / nS, sdS = Math.sqrt(Math.max(0, sWs2 / nS - mS * mS) / nS), sdE = Math.sqrt(Math.max(0, sWe2 / nS - mE * mE) / nS);
  const eta = 5 * T / (8 * pre * mS), etaEl = 5 * T / (8 * pre * mE);
  return { T, kind, M, eta, err: eta * sdS / mS, etaEl, errEl: etaEl * sdE / mE, Q2: mS, Q2el: mE, blocks: blk.map((b) => ({ eta: 5 * T / (8 * pre * b.Ws / b.n), etaEl: 5 * T / (8 * pre * b.We / b.n) })),
    sigMean: sSum / nS, gRatioMean: sGp / nS, nS, nC, nSteps, nGuard, dEmax, fCore: nInCore / nS };
}

/** 4 点の ln η − ln T の直線の傾き */
export function slopeLog(Ts, ys) { const x = Ts.map(Math.log), y = ys.map(Math.log), n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; } return sxy / sxx; }

/* ───────── (G) 箱の粘性(lib-2)—— 前の枝の collideE・simE2 の 1 つの種の道の写し + 押しのテンソルの非対角の流れ ─────────
 * 返し・引き合い・掛け直しは前の枝と同じ式・同じ順(零試験で E.simE2 と bit で同じ)。足したのは、テンソルの帳簿だけ(運動を変えない)。 */
function pairU1(S, A, B, Dx, Dy, Dz, eps, rc) {
  const isM = S.ns === 1, hA = isM ? 0 : 0.5 * S.d, hB = isM ? 0 : 0.5 * S.d, n = S.n; let U = 0;
  for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { if ((isM && sa > 0) || (isM && sb > 0)) continue;
    const dx = Dx + sb * hB * n[3 * B] - sa * hA * n[3 * A], dy = Dy + sb * hB * n[3 * B + 1] - sa * hA * n[3 * A + 1], dz = Dz + sb * hB * n[3 * B + 2] - sa * hA * n[3 * A + 2], r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (r < rc && r > 0) U += -eps * (1 / r - 1 / rc); }
  return U;
}
function collideT(S, o, acc) {
  const { N, R, V: Vv, n, w } = S, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const rule = o.rule, Dmax = o.Dmax, dH = S.d, one = S.ns === 1;
  const MA = S.M, MB = S.M, IA = S.I, IB = S.I, hA = one ? 0 : 0.5 * dH, hB = hA, tt = one ? 1 : 0;
  const dMax = one ? 0 : dH, cut2 = (Dmax + dMax) * (Dmax + dMax);
  const pairs = H2.cellPairs(R, N, per, Math.max(Dmax + dMax, 1.0)), nP = pairs.length, cm = rule === 'cm' || rule === 'cmE';
  for (let p = 0; p < nP; p++) {
    const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    const R2 = Dx * Dx + Dy * Dy + Dz * Dz;
    if (R2 > cut2) continue;
    let sgPair = o.sig0;
    if (cm) {
      const De = Dmax + hA + hB; if (!(R2 < De * De)) continue;
      const key = A * N + B; let q = o.mem.get(key);
      if (q === undefined) { const gx = Vv[3 * B] - Vv[3 * A], gy = Vv[3 * B + 1] - Vv[3 * A + 1], gz = Vv[3 * B + 2] - Vv[3 * A + 2], g2 = gx * gx + gy * gy + gz * gz; let g = Math.sqrt(g2), bound = false;
        if (rule === 'cmE') { const mu = MA * MB / (MA + MB); let X = 0; if (!one) X += 0.5 * IA * (w[3 * A] ** 2 + w[3 * A + 1] ** 2 + w[3 * A + 2] ** 2); if (!one) X += 0.5 * IB * (w[3 * B] ** 2 + w[3 * B + 1] ** 2 + w[3 * B + 2] ** 2);
          if (o.eps > 0) X += pairU1(S, A, B, Dx, Dy, Dz, o.eps, o.rc);
          const gE2 = g2 + 2 * X / mu; if (gE2 > 0) g = Math.sqrt(gE2); else { bound = true; g = o.bound === 'floor' ? (o.gFloor ?? 0) : 0; acc.nBound = (acc.nBound || 0) + 1; } }
        q = { s: bound && o.bound !== 'floor' ? o.Ds : o.sigFn(tt, tt, g), t: o.stamp }; o.mem.set(key, q); acc.nEnc++; acc.sEnc += q.s; } else q.t = o.stamp;
      sgPair = q.s;
    }
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      if ((one && sa > 0) || (one && sb > 0)) continue;
      const ra = one ? [0, 0, 0] : [sa * hA * n[3 * A], sa * hA * n[3 * A + 1], sa * hA * n[3 * A + 2]], rb = one ? [0, 0, 0] : [sb * hB * n[3 * B], sb * hB * n[3 * B + 1], sb * hB * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = one ? [0, 0, 0] : cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = one ? [0, 0, 0] : cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2);
      if (!(r < sgPair)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / MA, kB = 1 / MB; if (!one) { const ca = cr(ra, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / IA; } if (!one) { const cb = cr(rb, [ex, ey, ez]); kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / IB; }
      const k = kA + kB, gn = gr / r, J = -2 * gn / k;
      Vv[3 * A] -= J * ex / MA; Vv[3 * A + 1] -= J * ey / MA; Vv[3 * A + 2] -= J * ez / MA;
      Vv[3 * B] += J * ex / MB; Vv[3 * B + 1] += J * ey / MB; Vv[3 * B + 2] += J * ez / MB;
      if (!one) { w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / IA; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / IA; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / IA; }
      if (!one) { w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / IB; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / IB; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / IB; }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
      acc.G[0] += 0.5 * (Dx * ey + Dy * ex) * J; acc.G[1] += 0.5 * (Dx * ez + Dz * ex) * J; acc.G[2] += 0.5 * (Dy * ez + Dz * ey) * J;
    }
  }
  if (cm) for (const [kk, q] of o.mem) if (q.t !== o.stamp) o.mem.delete(kk);
}
/** 引き合い('r2')—— VW.attractV と同じ並び・同じ式 + 重心どうしの D ⊗ F の非対角(対称の平均) */
function attractT(S, eps, rc, per, F, Tq, Wt) {
  const { N, R, n, d } = S, one = S.ns === 1, h2 = 0.5 * d, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); Tq.fill(0); Wt.fill(0);
  let U = 0, vir = 0; const rc2 = rc * rc, irc = 1 / rc, cutC = (rc + d) * (rc + d);
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cutC) continue;
    if (one) { const r2 = Dx * Dx + Dy * Dy + Dz * Dz; if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * Dx / r, fy = -f * Dy / r, fz = -f * Dz / r;
      U += -eps * (1 / r - irc); vir += Dx * fx + Dy * fy + Dz * fz; F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      Wt[0] += 0.5 * (Dx * fy + Dy * fx); Wt[1] += 0.5 * (Dx * fz + Dz * fx); Wt[2] += 0.5 * (Dy * fz + Dz * fy); continue; }
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const rax = sa * h2 * n[3 * A], ray = sa * h2 * n[3 * A + 1], raz = sa * h2 * n[3 * A + 2], rbx = sb * h2 * n[3 * B], rby = sb * h2 * n[3 * B + 1], rbz = sb * h2 * n[3 * B + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r;
      U += -eps * (1 / r - irc) - 0; vir += Dx * fx + Dy * fy + Dz * fz;
      F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      Tq[3 * B] += rby * fz - rbz * fy; Tq[3 * B + 1] += rbz * fx - rbx * fz; Tq[3 * B + 2] += rbx * fy - rby * fx;
      Tq[3 * A] -= ray * fz - raz * fy; Tq[3 * A + 1] -= raz * fx - rax * fz; Tq[3 * A + 2] -= rax * fy - ray * fx;
      Wt[0] += 0.5 * (Dx * fy + Dy * fx); Wt[1] += 0.5 * (Dx * fz + Dz * fx); Wt[2] += 0.5 * (Dy * fz + Dz * fy);
    }
  }
  return { U, vir };
}
/** 箱の粘性。cfg は E.simE2 と同じ + s(スピンの指数)・blk(塊の步数)・cuts(t_f の倍の並び)。form は 'r2' だけ。 */
export function simVisc(cfg) {
  const c = Object.assign({ kind: 'M', N: 64, n: 0.05, T: 1, eps: 0.1, rc: P.RC, sig0: 1, form: 'r2', rule: 'const', k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: 0.01, every: 500,
    d: VW.DECL.d, Ds: DS, A: null, s: 0.5, TB: 1, sLo: null, thSep: false, bound: 'top', gFloorF: 0.1, blk: 10, cuts: [2, 4, 8, 12], cutMain: 8 }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), dt = c.dt, kind = c.kind;
  const S = VW.makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S.ns === 1, per = [L, L, L];
  const u = uSpinS(kind, c.T, c.s, c.TB), A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, Dmax, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, gFloor: c.gFloorF * u, sigFn: (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0, G: new Float64Array(3) }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N), Wt = new Float64Array(3);
  const attr = () => attractT(S, c.eps, c.rc, per, F, Tq, Wt);
  const kick = (hh) => { const { M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } };
  let fr = useF ? attr() : { U: 0, vir: 0 };
  const en = () => Li.energies(S);
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0; const tr = [];
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, E: 0, E2: 0, n: 0 };
  let vir0 = 0, t0 = 0, nC0 = 0, enc0 = [0, 0, 0];
  const flux = [[], [], []], cur = new Float64Array(3); let nb = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; enc0 = [acc.nEnc, acc.sEnc, acc.nBound]; acc.G.fill(0); cur.fill(0); nb = 0; }
    if (st >= c.warm && st % 10 === 0) { const e = en(), Et = (e.et + e.er + fr.U) / N; sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.E += Et; sum.E2 += Et * Et; sum.n++; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; if (!one) S.w[i] *= fw; } }
    if (useF) kick(0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; collideT(S, co, acc); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = attr(); kick(0.5 * dt); }
    if (st >= c.warm) { const M = S.M; let kxy = 0, kxz = 0, kyz = 0; for (let i = 0; i < N; i++) { const vx = S.V[3 * i], vy = S.V[3 * i + 1], vz = S.V[3 * i + 2]; kxy += M * vx * vy; kxz += M * vx * vz; kyz += M * vy * vz; }
      cur[0] += (kxy + (useF ? Wt[0] : 0)) * dt + acc.G[0]; cur[1] += (kxz + (useF ? Wt[1] : 0)) * dt + acc.G[1]; cur[2] += (kyz + (useF ? Wt[2] : 0)) * dt + acc.G[2]; acc.G.fill(0);
      if (++nb === c.blk) { for (let q = 0; q < 3; q++) flux[q].push(cur[q] / (c.blk * dt)); cur.fill(0); nb = 0; } }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = L * L * L, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), Pt = Pkin + Pcol + Patt;
  const nCw = acc.nColl - nC0, tf = N * tw / (2 * Math.max(1, nCw)), dB = c.blk * dt, K = flux[0].length;
  const etaAt = (mult) => { const J = Math.max(1, Math.round(mult * tf / dB)); const per3 = flux.map((p) => { const m = p.reduce((x, y) => x + y, 0) / K, z = p.map((v) => v - m); let s = 0;
      for (let j = 0; j <= J; j++) { let cj = 0; for (let i = 0; i + j < K; i++) cj += z[i] * z[i + j]; cj /= (K - j); s += (j === 0 ? 0.5 : 1) * cj; } return dB * s / (V * Tm); }); return { mult, J, eta: per3.reduce((x, y) => x + y) / 3, comps: per3 }; };
  const etas = c.cuts.map(etaAt), main = etas.find((q) => q.mult === c.cutMain) ?? etaAt(c.cutMain);
  // 時間を 4 つに割った塊ごとの η(主の切る長さで)—— 走行の内の揺れ
  const quarters = [0, 1, 2, 3].map((qq) => { const a0 = Math.floor(qq * K / 4), a1 = Math.floor((qq + 1) * K / 4), J = main.J; const v = flux.map((p) => { const sub = p.slice(a0, a1), Kq = sub.length, m = sub.reduce((x, y) => x + y, 0) / Kq, z = sub.map((x) => x - m); let s = 0;
      for (let j = 0; j <= J; j++) { let cj = 0; for (let i = 0; i + j < Kq; i++) cj += z[i] * z[i + j]; cj /= (Kq - j); s += (j === 0 ? 0.5 : 1) * cj; } return dB * s / (V * Tm); }); return v.reduce((x, y) => x + y) / 3; });
  const nEncW = acc.nEnc - enc0[0];
  return { kind, N, n: c.n, L, T0: c.T, eps: c.eps, rule: c.rule, s: c.s, u, A, dt, T: Tm, Er: Erm, ratio: one ? null : Erm / (1.5 * Tm), Z: Pt / (c.n * Tm), nColl: acc.nColl, tf, tw, K,
    eta: main.eta, etaComps: main.comps, etas, quarters, sigEncMean: nEncW > 0 ? (acc.sEnc - enc0[1]) / nEncW : null, boundFrac: nEncW > 0 ? (acc.nBound - enc0[2]) / nEncW : null,
    eRel: (e1.et + e1.er + fr.U - E0) / Math.abs(E0), dEmax, track: tr };
}
