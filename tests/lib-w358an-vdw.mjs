// 第358便an(前倒し —— 論文 5 の探索の第 27 ラウンドの版): **主の列の箱(長さを固定した対・単原子)を、ファンデルワールスの状態方程式の形で読む純関数の lib**
//   原仮定者の文(2026-11-27)「「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー」
//   原仮定者の文(2026-11-27)「「ファンデルワールスの状態方程式」に合わせる検証をする」「単原子のヘリウムHeと、二原子分子の水素H_2のフィットが目標」
//   原仮定者の文(2026-11-27)「容器の壁は、粒子が結合した固体であり、壁の粒子もスピンしている。引きずりによる近づけない力は、固体と気体の間にも発生する。固体と気体は圧倒的に密度が違うので、固体の壁は近似で扱う」
//   第 8〜13 ラウンドの lib(tests/lib-w358i-diatom.mjs・tests/lib-w358h-diatom2.mjs・tests/lib-w358d-balance.mjs・tests/lib-w358c-realgas.mjs)を import して口を借り、本文は変えない。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//
// ■ 式の 1 枚(走行の前に書いた —— どれも「候補」の置き方)
// (0) 箱(主の列): (H) 分子 = 質量 1 の粒 2 つ・長さ d 0.6 の剛体の対(M 2・I 0.18)/(M) 原子 = 質量 4 の点 1 つ(回転なし)。
//     原子どうし(違う分子の)は、近づく向きで距離が σ より小さいと弾性に返す(端の粒の力積 J = −2 g_n ÷ k —— 第 8 ラウンドの式・(M) では k = 2/M)。
//     引き合い: 違う分子の原子どうしに ε ÷ r²(U = −ε(1/r − 1/r_c)・r_c 4 の定数 —— 第 10・13 ラウンドの形)。熱のやり取りの口は置かない。
//     積分: 半歩の蹴り → 半歩の運動 → 返し(→ 面)→ 半歩の運動 → 力 → 半歩の蹴り(第 13 ラウンドの simRG の ε > 0 の道と同じ順 —— 零試験 v1 で bit で同じ)。
//     掛け直し: 步 thUntil の前だけ、100 步ごとに V・ω を √(T₀ ÷ T) 倍(分け前を変えない —— 第 12 ラウンドと同じ)。窓は掛け直しなし。
//       thSep(最初の点の後に足した口 —— 既定は切ってある): (H) の ω を、別に √(T₀ ÷ E_rot) 倍(回転の揺れが掛け直しの後の T をずらすのを除く —— 分子 108 で ±4〜10%)。
// (1) 押し: P = n T + (1 ÷ (3 V t)) Σ_返し (R_B − R_A)·J ê + ⟨Σ_対 (R_B − R_A)·F_AB⟩ ÷ (3 V)(分子の重心のビリアル)。Z = P ÷ (n T)・n = 分子(原子)の数密度。
// (2) ファンデルワールスの形(的): (P + a n²)(1 − b n) = n T。薄い側: Z = 1 + (b − a/T) n + b² n² + …。→ B(T) ≡ lim_{n→0} (Z − 1)/n = b − a/T。
//     比熱(体積一定): E = c N T − a N n → c_v = c(密度に依らない)。押しが理想と同じになる温度 T_B = a/b。
//     絞って膨らませたとき冷える側と温まる側が入れ替わる温度(薄い側): T B′(T) = B(T) → ファンデルワールスでは T_inv = 2a/b = 2 T_B。臨界の温度 T_c = 8a/(27b)。
// (3) 2 体の式(B は 2 つの粒の間の積分 —— 近づけない距離が速さに依らないとき、古典の第 2 ビリアル係数は配置だけで決まる):
//     (M) B_M(T) = 2π [ σ³/3 + ∫_σ^{r_c} r² (1 − e^{ε(1/r − 1/r_c)/T}) dr ]。
//     (H) B_H(T) = ½ ∫ d³R ⟨1 − e^{−U₂(R, n̂₁, n̂₂)/T}⟩_{n̂₁, n̂₂}・U₂ = ∞(端の粒の 4 組のどれかが σ の内)/Σ_4 −ε(1/r − 1/r_c)(r < r_c の組)。
//         向きの平均は、決めた種の一様な向きの組 K 個(R を z の向きに置く)・R は 0〜r_c + d を台形で。向きの組を 2 つに分けた差を、式の誤差として載せる。
//     a・b の読み: B(T) を 1/T の直線に当てはめる(温度の範囲を宣言)—— 残差(直線からの外れ)を温度ごとに載せる(井戸の深さ ÷ 温度が大きい側で指数の形に曲がる)。
// (4) 近づけない距離の形(この枝 —— 6 の列):
//     (a) 'const': σ = σ₀(定数)。
//     (b) 'rotP'(スピンを蔵として数える形 (B) —— (H) だけ): 第 12 ラウンドの (P-p) σ = σ₀ clamp((ē ÷ E_ref)^p, 0.5, 2.5)・ē = ½ I s̄²・s̄ = √((ω_A² + ω_B²)/2)。
//         (A) の形(温度に従って決まる量 —— 蔵として数えない)では、ē = T₀ を入れた σ(T₀) = σ₀ clamp(T₀^p, 0.5, 2.5) の定数の芯(sig0 に入れて (a) で回す —— 2 体の式がそのまま使える)。
//     (c) 'enc'(枝 al の (た-2) の型): 原子の対が D_s の内へ入る步で σ_ij = σ(g)(g = その步の、2 つの原子の相対の速さ)を覚え、D_s の外へ出た步で忘れる。
//         σ(g) は (さ) の根の形 σ = A(g) ln(D_s ÷ σ)・A(g) = A₀ (ḡ ÷ g)(スピン = 温度に従う量 (A): s̄ ∝ √T₀ なので A は ḡ ÷ g だけ)。
//         宣言: D_s 2.5・A₀ = 1 ÷ ln 2.5(g = ḡ で σ = σ₀ 1)・ḡ = √(8 T₀ ÷ (π μ_s))(μ_s = 原子の質量 ÷ 2 —— (H) は端の粒の質量 1 で数える〔回転の分を入れない —— 宣言〕)・下の端 σ ≥ 0.5(clamp —— 第 12 ラウンドと同じ下の端)。
//         式から(走行の前に書いた): σ(g) は g ÷ ḡ(T₀) だけの関数 → 引き合い 0 では、B は温度に依らない(速さの尺度を消す形)。(M) の薄い側の運動論の式:
//         P_返し = n² (2π/9) ⟨μ g² σ(g)³⟩(相対の速さの重み —— マクスウェルの分布)→ B_enc = (2π/9) ⟨μ g² σ(g)³⟩ ÷ T(g³ の重み f(g) g² × g² で σ³ を平均)。
// (5) 壁の近似(7 の列): x の向きに壁 2 枚(x = 0・L_x)・y z は周期。気体の原子は、壁の面から σ_w の所で返る(壁の粒は置かない)。
//     'mirror': 弾性(端の粒の x の力積 J = 2 u ÷ k)。'therm': 枝 a の (W-c) —— 返る分子の (V, ω) を壁の温度 T_w の正規から引き直し、端の粒の法線の速さを √(T_w k) のレイリーへ(力積 j = (u* − u₀)/k)。
//     壁で測った押し P_w = (壁が受けた x の力積) ÷ (2 L² t)。中ほどの密度 n_mid(x の真ん中の 1/3 の数の平均)・体積を引く形 V_eff = (L_x − 2δ) L²(δ = σ_w —— (M) の重心の来られない層・(H) は δ = σ_w − (d/2)⟨abs(n_x)⟩ ≈ σ_w − 0.15 を並べる)。
export const LIB_VERSION = 'w358an-vdw-lib-1';
import * as Li from './lib-w358i-diatom.mjs';
import * as H from './lib-w358h-diatom2.mjs';
import * as C from './lib-w358c-realgas.mjs';

export const DECL = Object.freeze({ h: 0.01, d: 0.6, mAtom: 1, mHe: 4, sig0: 1.0, rc: 4, Eref: 1.0, sLo: 0.5, sHi: 2.5, Ds: 2.5, thEvery: 100 });
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mkRnd = (seed) => { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd()); return { rnd, gauss }; };

/** 状態: (H) は Li.makeState のまま・(M) は d 0・回転止め・質量 mHe(速さは √(2/mHe) 倍 —— 並進の温度 T₀ に揃える) */
export function makeGas(kind, N, L, o = {}) {
  if (kind === 'H') { const S = Li.makeState(N, L, o); S.ns = 2; return S; }
  const S = Li.makeState(N, L, Object.assign({}, o, { d: 0, frozen: true, Tr: 0 })), f = Math.sqrt(2 / DECL.mHe);
  for (let i = 0; i < 3 * N; i++) S.V[i] *= f;
  S.M = DECL.mHe; S.I = 0; S.ns = 1; S.frozen = true; return S;
}
/** σ(g) —— (c) 'enc' の根(σ = A ln(D_s/σ)・A = A₀ ḡ/g)。下の端 sLo */
export function sigEnc(g, gbar, o = {}) {
  const Ds = o.Ds || DECL.Ds, A0 = o.A0 || 1 / Math.log(Ds), sLo = o.sLo || DECL.sLo;
  if (!(g > 0)) return Ds; const A = A0 * gbar / g;
  let lo = 1e-12, hi = Ds; for (let it = 0; it < 60; it++) { const m = 0.5 * (lo + hi); if (m - A * Math.log(Ds / m) > 0) hi = m; else lo = m; }
  return Math.max(sLo, 0.5 * (lo + hi));
}

/** 返し。o: { rule('const'|'rotP'|'enc'), sig0, p, Dmax, per, mem(Map), stamp, gbar, sigE } */
export function collideV(S, o, acc) {
  const { N, R, V: Vv, n, w, d } = S, h2 = 0.5 * d, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const one = S.ns === 1, Dmax = o.Dmax, cut2 = (Dmax + d) * (Dmax + d), M = S.M, I = S.I, rule = o.rule;
  const wm = new Float64Array(N); if (!one) for (let i = 0; i < N; i++) wm[i] = Math.hypot(w[3 * i], w[3 * i + 1], w[3 * i + 2]);
  const pairs = H.cellPairs(R, N, per, Math.max(Dmax + d, 1.0)), nP = pairs.length, Ds2 = rule === 'enc' ? o.Ds * o.Ds : 0;
  for (let p = 0; p < nP; p++) {
    const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cut2) continue;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      if (one && (sa > 0 || sb > 0)) continue;
      const ra = one ? [0, 0, 0] : [sa * h2 * n[3 * A], sa * h2 * n[3 * A + 1], sa * h2 * n[3 * A + 2]], rb = one ? [0, 0, 0] : [sb * h2 * n[3 * B], sb * h2 * n[3 * B + 1], sb * h2 * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = one ? [0, 0, 0] : cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = one ? [0, 0, 0] : cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      let sgv;
      if (rule === 'enc') {   // 覚え: D_s の内に居る対(近づく・離れるに依らず)を、この步の印で残す
        const key = (A * N + B) * 4 + (sa + 1) + ((sb + 1) >> 1);
        let q = o.mem.get(key); if (q === undefined) { q = { s: sigEnc(Math.sqrt(gx * gx + gy * gy + gz * gz), o.gbar, o.sigE), t: o.stamp }; o.mem.set(key, q); acc.nEnc++; acc.sEnc += q.s; } else q.t = o.stamp;
        sgv = q.s;
      }
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2);
      if (rule === 'const') sgv = o.sig0;
      else if (rule === 'rotP') { const sbar = Math.sqrt(0.5 * (wm[A] * wm[A] + wm[B] * wm[B])), e = 0.5 * I * sbar * sbar / DECL.Eref; let f = Math.pow(e, o.p); if (f < DECL.sLo) f = DECL.sLo; else if (f > DECL.sHi) f = DECL.sHi; sgv = o.sig0 * f; }
      if (!(r < sgv)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / M, kB = 1 / M; if (!one) { const ca = cr(ra, [ex, ey, ez]), cb = cr(rb, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I; kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
      const k = kA + kB, gn = gr / r, J = -2 * gn / k;
      Vv[3 * A] -= J * ex / M; Vv[3 * A + 1] -= J * ey / M; Vv[3 * A + 2] -= J * ez / M;
      Vv[3 * B] += J * ex / M; Vv[3 * B + 1] += J * ey / M; Vv[3 * B + 2] += J * ez / M;
      if (!one) {
        w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I;
        w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / I; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / I; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / I;
        wm[A] = Math.hypot(w[3 * A], w[3 * A + 1], w[3 * A + 2]); wm[B] = Math.hypot(w[3 * B], w[3 * B + 1], w[3 * B + 2]);
      }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
    }
  }
  if (rule === 'enc') for (const [kk, q] of o.mem) if (q.t !== o.stamp) o.mem.delete(kk);
}
/** 引き合い(H は D.attractP と同じ式・同じ順 —— 零試験 v1)。(M) は原子 1 つ */
export function attractV(S, eps, rc, per, F, Tq) {
  const { N, R, n, d } = S, one = S.ns === 1, h2 = 0.5 * d, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); Tq.fill(0);
  let U = 0, vir = 0; const rc2 = rc * rc, irc = 1 / rc, cutC = (rc + d) * (rc + d);
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cutC) continue;
    if (one) { const r2 = Dx * Dx + Dy * Dy + Dz * Dz; if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * Dx / r, fy = -f * Dy / r, fz = -f * Dz / r;
      U += -eps * (1 / r - irc); vir += Dx * fx + Dy * fy + Dz * fz; F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz; continue; }
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const rax = sa * h2 * n[3 * A], ray = sa * h2 * n[3 * A + 1], raz = sa * h2 * n[3 * A + 2], rbx = sb * h2 * n[3 * B], rby = sb * h2 * n[3 * B + 1], rbz = sb * h2 * n[3 * B + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r;
      U += -eps * (1 / r - irc) - 0; vir += Dx * fx + Dy * fy + Dz * fz;
      F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      Tq[3 * B] += rby * fz - rbz * fy; Tq[3 * B + 1] += rbz * fx - rbx * fz; Tq[3 * B + 2] += rbx * fy - rby * fx;
      Tq[3 * A] -= ray * fz - raz * fy; Tq[3 * A + 1] -= raz * fx - rax * fz; Tq[3 * A + 2] -= rax * fy - ray * fx;
    }
  }
  return { U, vir };
}
function kick(S, F, Tq, hh) { const { N, M, I } = S, one = S.ns === 1; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; if (!one) S.w[i] += hh * Tq[i] / I; } }

/**
 * 箱。cfg: { kind 'H'|'M', N, n, T(T₀), eps, rc, sig0, rule, p, k(種), steps, warm, thUntil, dt, every,
 *   geom 'box'|'slab', L(slab の y z の一辺), wall 'mirror'|'therm', sigW(壁の面からの返しの距離), Tw, prof(x の密度の形の区切りの数) }
 * 戻り: 窓の平均(T・E_rot・E/N・U/N・Z・Zcol・Zatt)・帳簿(eRel —— 掛け直しの後)・返しの数・(enc)覚えた σ の平均・(slab)壁の押し・中ほどの密度
 */
export function simV(cfg) {
  const c = Object.assign({ kind: 'H', N: 108, n: 0.01, T: 1, eps: 0.1, rc: DECL.rc, sig0: DECL.sig0, rule: 'const', p: 0, k: 0, steps: 20000, warm: 8000, thUntil: 4000, dt: DECL.h, every: 500,
    geom: 'box', L: 10, wall: 'mirror', sigW: 1.0, Tw: null, prof: 0, d: DECL.d, Ds: DECL.Ds, thSep: false, nbHist: false, nbR: 3 }, cfg);
  const N = c.N, slab = c.geom === 'slab', L = slab ? c.L : Math.cbrt(N / c.n), Lx = slab ? N / (c.n * c.L * c.L) : L, dt = c.dt, kind = c.kind;
  const S = makeGas(kind, N, L, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: slab ? Lx : null, margin: slab ? c.sigW + 0.5 * c.d : 0 });
  const one = S.ns === 1, h2 = 0.5 * S.d, per = slab ? [Infinity, L, L] : [L, L, L];
  const mu_s = (one ? DECL.mHe : DECL.mAtom) / 2, gbar = Math.sqrt(8 * c.T / (Math.PI * mu_s));
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.rule === 'rotP' ? c.sig0 * DECL.sHi * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, p: c.p, Dmax, per, mem: new Map(), stamp: 0, gbar, Ds: c.Ds, sigE: { Ds: c.Ds } };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  let fr = useF ? attractV(S, c.eps, c.rc, per, F, Tq) : { U: 0, vir: 0 };
  const Tw = c.Tw == null ? c.T : c.Tw, wrnd = mkRnd(271828 + 31 * c.k);
  let impL = 0, impR = 0, nWall = 0, Qout = 0;
  const Ek1 = (A) => { let e = 0; for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * A + a] ** 2 + (one ? 0 : 0.5 * S.I * S.w[3 * A + a] ** 2); return e; };
  const uEnd = (A, ra) => { if (one) return [S.V[3 * A], S.V[3 * A + 1], S.V[3 * A + 2]]; const q = cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra); return [S.V[3 * A] + q[0], S.V[3 * A + 1] + q[1], S.V[3 * A + 2] + q[2]]; };
  const impulse = (A, ra, j) => { for (let a = 0; a < 3; a++) S.V[3 * A + a] += j[a] / S.M; if (!one) { const q = cr(ra, j); for (let a = 0; a < 3; a++) S.w[3 * A + a] += q[a] / S.I; } };
  const hitWall = (A, ra, sx) => {   // sx: 面から離れる向き(+1: 左の面)
    const u = uEnd(A, ra), un = -u[0] * sx; if (!(un > 0)) return;
    const vx0 = S.V[3 * A], e0 = Ek1(A); let kk = 1 / S.M; if (!one) { const q = cr(ra, [sx, 0, 0]); kk += (q[0] ** 2 + q[1] ** 2 + q[2] ** 2) / S.I; }
    if (c.wall === 'mirror') impulse(A, ra, [sx * 2 * un / kk, 0, 0]);
    else { const s = Math.sqrt(Tw / S.M); S.V[3 * A] = s * wrnd.gauss(); S.V[3 * A + 1] = s * wrnd.gauss(); S.V[3 * A + 2] = s * wrnd.gauss();
      if (!one) { const sc = Math.sqrt(Tw / S.I); let bx = wrnd.gauss(), by = wrnd.gauss(), bz = wrnd.gauss(); const nx = S.n[3 * A], ny = S.n[3 * A + 1], nz = S.n[3 * A + 2], pr = bx * nx + by * ny + bz * nz; bx -= pr * nx; by -= pr * ny; bz -= pr * nz; S.w[3 * A] = sc * bx; S.w[3 * A + 1] = sc * by; S.w[3 * A + 2] = sc * bz; }
      const u0 = uEnd(A, ra)[0] * sx, ustar = Math.sqrt(Tw * kk) * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300)); impulse(A, ra, [sx * (ustar - u0) / kk, 0, 0]); Qout += e0 - Ek1(A); }
    const Px = S.M * (S.V[3 * A] - vx0); if (sx > 0) impL += Px; else impR += -Px; nWall++;
  };
  const walls = () => { for (let A = 0; A < N; A++) for (let sa = -1; sa <= 1; sa += 2) { if (one && sa > 0) continue; const ra = one ? [0, 0, 0] : [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]], xa = S.R[3 * A] + ra[0];
    if (xa < c.sigW) hitWall(A, ra, +1); else if (xa > Lx - c.sigW) hitWall(A, ra, -1); } };
  const en = () => Li.energies(S);
  let E0 = (() => { const e = en(); return e.et + e.er + fr.U; })(), dEmax = 0; const tr = [];
  const nbH = new Float64Array(60);   // 近くの数の分布(足した口 nbHist —— 半径 nbR の内の、ほかの分子の重心の数)
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, E: 0, E2: 0, n: 0, nMid: 0, nx: 0 }, nb = c.prof || 0, prof = nb ? new Float64Array(nb) : null;
  let vir0 = 0, t0 = 0, nC0 = 0, imp0 = [0, 0], enc0 = [0, 0];
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.er + fr.U + Qout; dEmax = 0; }
    if (st % c.every === 0) { const e = en(); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N]); if (st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U + Qout - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; imp0 = [impL, impR]; enc0 = [acc.nEnc, acc.sEnc]; }
    if (st >= c.warm && st % 10 === 0) { const e = en(), Et = (e.et + e.er + fr.U) / N; sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.E += Et; sum.E2 += Et * Et; sum.n++;
      if (c.nbHist && st % 100 === 0) { const rr = c.nbR * c.nbR; for (let A = 0; A < N; A++) { let q = 0; for (let B = 0; B < N; B++) { if (B === A) continue; let dx = S.R[3 * B] - S.R[3 * A], dy = S.R[3 * B + 1] - S.R[3 * A + 1], dz = S.R[3 * B + 2] - S.R[3 * A + 2]; if (!slab) { dx -= L * Math.round(dx / L); } dy -= L * Math.round(dy / L); dz -= L * Math.round(dz / L); if (dx * dx + dy * dy + dz * dz < rr) q++; } nbH[Math.min(nbH.length - 1, q)]++; } }
      if (slab) { let cm = 0, ax = 0; for (let A = 0; A < N; A++) { const x = S.R[3 * A]; if (x > Lx / 3 && x < 2 * Lx / 3) cm++; if (prof) { const b = Math.floor(x / Lx * nb); if (b >= 0 && b < nb) prof[b]++; } if (!one) ax += Math.abs(S.n[3 * A]); } sum.nMid += cm; sum.nx += ax / N; } }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; if (!one) S.w[i] *= fw; } }
    if (useF) kick(S, F, Tq, 0.5 * dt);
    Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); co.stamp = st; collideV(S, co, acc); if (slab) walls(); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per);
    if (useF) { fr = attractV(S, c.eps, c.rc, per, F, Tq); kick(S, F, Tq, 0.5 * dt); }
  }
  const e1 = en(), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = slab ? Lx * L * L : L * L * L, tw = c.steps * dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), P = Pkin + Pcol + Patt;
  const Em = sum.E / nw, Evar = sum.E2 / nw - Em * Em;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  const out = { kind, N, n: c.n, T0: c.T, eps: c.eps, rule: c.rule, p: c.p, sig0: c.sig0, dt, T: Tm, Er: Erm, ratio: one ? null : Erm / (1.5 * Tm), Em, Evar, Um: sum.U / nw / N,
    Uuni: -(one ? 1 : 4) * (2 * Math.PI / 3) * 0.5 * c.eps * c.n * c.rc * c.rc,
    P, Z: P / (c.n * Tm), Zcol: Pcol / (c.n * Tm), Zatt: Patt / (c.n * Tm), nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw),
    sigEncMean: acc.nEnc - enc0[0] > 0 ? (acc.sEnc - enc0[1]) / (acc.nEnc - enc0[0]) : null,
    eRel: (e1.et + e1.er + fr.U + Qout - E0) / Math.abs(E0), dEmax, nbHist: c.nbHist ? Array.from(nbH) : null, nbR: c.nbR, mom: S.M * Math.hypot(px, py, pz), track: tr };
  if (slab) { const A2 = L * L, Pw = [(impL - imp0[0]) / (A2 * tw), (impR - imp0[1]) / (A2 * tw)], nMid = sum.nMid / nw / (Lx / 3 * A2);
    Object.assign(out, { geom: 'slab', wall: c.wall, sigW: c.sigW, Tw, Lx, L, Pw, PwMean: 0.5 * (Pw[0] + Pw[1]), nMid, nxAbs: one ? 0 : sum.nx / nw, nWall, Qout, prof: prof ? Array.from(prof, (v) => v / nw / (Lx / nb * A2)) : null });
    delete out.Z; delete out.Zcol; delete out.Zatt; delete out.P; }
  return out;
}


/**
 * 密度の違う 2 つの部屋(足した口 —— 追加の (3)): 同じ気体を、x の向きの 2 つの部屋(y z は周期・一辺 L)に。外の壁 2 枚は鏡。
 *   仕切り = 位置を止めた面(x = X₁)で、x の向きの速さ v_p だけを持つ(質量 M_p —— 位置は動かないので仕事を通さない・運動のエネルギーだけを受け渡す —— 熱だけ通す仕切りの宣言)。
 *   返し: 端の粒の法線の相対の速さ un = (u_x − v_p)(向きは部屋の側)> 0 で、k = k_A + 1/M_p・J = 2 un/k(粒に −J・仕切りに +J)。部屋どうしの引き合いは無い(仕切りが遮る —— 宣言)。
 *   比べる形 part 'therm'(R-n4 の後に足した —— 止めた位置の速さの仕切りは、熱の流れが止まらず、仕切りの温度が 3〜5 に上がった): 仕切り = 熱の容れ物(温度 T_p・熱容量 C_p 20)。当たった分子を (W-c) で T_p から引き直し、受け渡した分 ΔE で T_p ← T_p + ΔE/C_p(全部のエネルギーは保たれる)。
 *   掛け直しなし。初めの温度 T₁・T₂ を違えて置き、熱の流れが止まった窓で、部屋ごとの並進の運動のエネルギー・回転のエネルギー・位置のエネルギーを数える。
 */
export function simRooms(cfg) {
  const c = Object.assign({ kind: 'H', N1: 72, N2: 36, n1: 0.04, n2: 0.01, L: 8, eps: 0.1, rc: DECL.rc, sig0: DECL.sig0, T1: 1.4, T2: 0.6, Mp: 10, sigW: 1, k: 0, part: 'piston', Cp: 20, Tp0: 1, steps: 60000, warm: 30000, dt: DECL.h, every: 1000, d: DECL.d }, cfg);
  const L = c.L, X1 = c.N1 / (c.n1 * L * L), X2 = c.N2 / (c.n2 * L * L), dt = c.dt, per = [Infinity, L, L];
  const S1 = makeGas(c.kind, c.N1, L, { d: c.d, T: c.T1, Tr: c.T1, k: c.k, Lx: X1, margin: c.sigW + 0.5 * c.d }), S2 = makeGas(c.kind, c.N2, L, { d: c.d, T: c.T2, Tr: c.T2, k: c.k + 101, Lx: X2, margin: c.sigW + 0.5 * c.d });
  for (let i = 0; i < c.N2; i++) S2.R[3 * i] += X1;
  const parts = [S1, S2], one = S1.ns === 1, h2 = 0.5 * S1.d, pp = { v: 0, M: c.Mp, Tp: c.Tp0 }, wrnd = mkRnd(314159 + 17 * c.k);
  const co = { rule: 'const', sig0: c.sig0, p: 0, Dmax: c.sig0 * 1.0000001, per, mem: new Map(), stamp: 0 };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0 }, Fs = parts.map((S) => [new Float64Array(3 * S.N), new Float64Array(3 * S.N)]);
  let frs = parts.map((S, q) => (c.eps > 0 ? attractV(S, c.eps, c.rc, per, Fs[q][0], Fs[q][1]) : { U: 0, vir: 0 }));
  const uEnd = (S, A, ra) => { if (one) return [S.V[3 * A], S.V[3 * A + 1], S.V[3 * A + 2]]; const q = cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra); return [S.V[3 * A] + q[0], S.V[3 * A + 1] + q[1], S.V[3 * A + 2] + q[2]]; };
  const impulse = (S, A, ra, j) => { for (let a = 0; a < 3; a++) S.V[3 * A + a] += j[a] / S.M; if (!one) { const q = cr(ra, j); for (let a = 0; a < 3; a++) S.w[3 * A + a] += q[a] / S.I; } };
  let qFlow = 0, nPart = 0;   // qFlow: 部屋 1 から仕切りへ渡った運動のエネルギーの和(− は受け取り)
  const hit = (S, A, ra, sx, vw, Mw, q) => { const u = uEnd(S, A, ra), un = -(u[0] - vw) * sx; if (!(un > 0)) return; let kk = 1 / S.M; if (!one) { const z = cr(ra, [sx, 0, 0]); kk += (z[0] ** 2 + z[1] ** 2 + z[2] ** 2) / S.I; }
    if (c.part === 'therm' && Number.isFinite(Mw)) {   // 熱の容れ物の仕切り(枝 a の (W-c) を、仕切りの温度 T_p で —— 受け渡した分で T_p ← T_p + ΔE/C_p)
      const Ek = () => { let e = 0; for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * A + a] ** 2 + (one ? 0 : 0.5 * S.I * S.w[3 * A + a] ** 2); return e; }, e0 = Ek(), Tw = Math.max(1e-6, pp.Tp), s = Math.sqrt(Tw / S.M);
      S.V[3 * A] = s * wrnd.gauss(); S.V[3 * A + 1] = s * wrnd.gauss(); S.V[3 * A + 2] = s * wrnd.gauss();
      if (!one) { const sc = Math.sqrt(Tw / S.I); let bx = wrnd.gauss(), by = wrnd.gauss(), bz = wrnd.gauss(); const nx = S.n[3 * A], ny = S.n[3 * A + 1], nz = S.n[3 * A + 2], pr = bx * nx + by * ny + bz * nz; bx -= pr * nx; by -= pr * ny; bz -= pr * nz; S.w[3 * A] = sc * bx; S.w[3 * A + 1] = sc * by; S.w[3 * A + 2] = sc * bz; }
      const u0 = uEnd(S, A, ra)[0] * sx, ustar = Math.sqrt(Tw * kk) * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300)); impulse(S, A, ra, [sx * (ustar - u0) / kk, 0, 0]);
      const dE = e0 - Ek(); pp.Tp += dE / c.Cp; nPart++; if (q === 0) qFlow += dE; return; }
    const k = kk + (Number.isFinite(Mw) ? 1 / Mw : 0), J = 2 * un / k; const e0 = 0.5 * Mw * pp.v * pp.v; impulse(S, A, ra, [sx * J, 0, 0]); if (Number.isFinite(Mw)) { pp.v -= sx * J / Mw; nPart++; if (q === 0) qFlow += 0.5 * Mw * pp.v * pp.v - e0; else qFlow -= 0; } };
  const walls = () => parts.forEach((S, q) => { const lo = q === 0 ? 0 : X1, hi = q === 0 ? X1 : X1 + X2;
    for (let A = 0; A < S.N; A++) for (let sa = -1; sa <= 1; sa += 2) { if (one && sa > 0) continue; const ra = one ? [0, 0, 0] : [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]], xa = S.R[3 * A] + ra[0];
      if (xa < lo + c.sigW) { if (q === 0) hit(S, A, ra, +1, 0, Infinity, q); else hit(S, A, ra, +1, pp.v, pp.M, q); }
      else if (xa > hi - c.sigW) { if (q === 0) hit(S, A, ra, -1, pp.v, pp.M, q); else hit(S, A, ra, -1, 0, Infinity, q); } } });
  const Etot = () => { let e = 0.5 * pp.M * pp.v * pp.v + (c.part === 'therm' ? c.Cp * pp.Tp : 0); parts.forEach((S, q) => { const z = Li.energies(S); e += z.et + z.er + frs[q].U; }); return e; };
  const E0 = Etot(); let dEmax = 0; const tr = [], sum = { T: [0, 0], Er: [0, 0], U: [0, 0], Ep: 0, n: 0 };
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) { const z = parts.map((S) => Li.energies(S)); tr.push([+(st * dt).toFixed(3), z[0].T, z[0].Er, z[1].T, z[1].Er, 0.5 * pp.M * pp.v * pp.v]); dEmax = Math.max(dEmax, Math.abs(Etot() - E0) / Math.abs(E0)); }
    if (st >= c.warm && st % 10 === 0) { parts.forEach((S, q) => { const z = Li.energies(S); sum.T[q] += z.T; sum.Er[q] += z.Er; sum.U[q] += frs[q].U / S.N; }); sum.Ep += c.part === 'therm' ? 0.5 * pp.Tp : 0.5 * pp.M * pp.v * pp.v; sum.n++; }
    if (st === c.steps) break;
    parts.forEach((S, q) => { if (c.eps > 0) kick(S, Fs[q][0], Fs[q][1], 0.5 * dt); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); collideV(S, co, acc); });
    walls();
    parts.forEach((S, q) => { Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); if (c.eps > 0) { frs[q] = attractV(S, c.eps, c.rc, per, Fs[q][0], Fs[q][1]); kick(S, Fs[q][0], Fs[q][1], 0.5 * dt); } });
  }
  const nw = sum.n, side = [0, 1].map((q) => ({ N: parts[q].N, n: q ? c.n2 : c.n1, T: sum.T[q] / nw, Etr: 1.5 * sum.T[q] / nw, Er: sum.Er[q] / nw, U: sum.U[q] / nw }));
  return { kind: c.kind, eps: c.eps, Mp: c.Mp, part: c.part, Cp: c.Cp, qFlow, side, Tp: 2 * sum.Ep / nw, nPart, dEmax, eRel: (Etot() - E0) / Math.abs(E0), track: tr };
}

/* ───────── 2 体の式 ───────── */
/** (M) B(T) —— 台形(r を σ〜r_c で nR 区切り) */
export function B2M(T, o = {}) {
  const sig = o.sig ?? DECL.sig0, eps = o.eps ?? 0.1, rc = o.rc ?? DECL.rc, nR = o.nR ?? 4000; let s = 0;
  if (eps > 0 && rc > sig) { const h = (rc - sig) / nR; for (let i = 0; i <= nR; i++) { const r = sig + i * h, wgt = i === 0 || i === nR ? 0.5 : 1; s += wgt * r * r * (1 - Math.exp(eps * (1 / r - 1 / rc) / T)) * h; } }
  return 2 * Math.PI * (sig * sig * sig / 3 + s);
}
/** (H) の向きの組の表: R の区切りごとに、K 組の (重なり・U)。戻り: { Rs, wR, ov(Uint8), U(Float64), K } */
export function tableH(o = {}) {
  const sig = o.sig ?? DECL.sig0, d = o.d ?? DECL.d, rc = o.rc ?? DECL.rc, K = o.K ?? 4000, nR = o.nR ?? 240, Rmax = o.Rmax ?? (Math.max(rc, sig) + d), seed = o.seed ?? 1;
  const { gauss } = mkRnd(97531 + seed), dirs = [];
  for (let q = 0; q < K; q++) { const u = []; for (let t = 0; t < 2; t++) { let x = gauss(), y = gauss(), z = gauss(); const m = Math.hypot(x, y, z); u.push([x / m, y / m, z / m]); } dirs.push(u); }
  const Rs = [], wR = []; const h = Rmax / nR; for (let i = 0; i <= nR; i++) { Rs.push(i * h); wR.push((i === 0 || i === nR ? 0.5 : 1) * h); }
  const ov = new Uint8Array((nR + 1) * K), U = new Float64Array((nR + 1) * K), h2 = 0.5 * d, s2 = sig * sig, rc2 = rc * rc, irc = 1 / rc;
  for (let i = 0; i <= nR; i++) { const Rz = Rs[i]; for (let q = 0; q < K; q++) { const [n1, n2] = dirs[q]; let over = false, u = 0;
    for (let sa = -1; sa <= 1 && !over; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { const dx = sb * h2 * n2[0] - sa * h2 * n1[0], dy = sb * h2 * n2[1] - sa * h2 * n1[1], dz = Rz + sb * h2 * n2[2] - sa * h2 * n1[2], r2 = dx * dx + dy * dy + dz * dz;
      if (r2 < s2) { over = true; break; } if (r2 < rc2) u += -(1 / Math.sqrt(r2) - irc); }
    ov[i * K + q] = over ? 1 : 0; U[i * K + q] = u; } }
  return { Rs, wR, ov, U, K, sig, d, rc };
}
/** (H) B(T) を表から(U は ε 1 の単位 —— ε 倍)。half: 0 全部・1 前半・2 後半 */
export function B2H(T, tab, eps, half = 0) {
  const { Rs, wR, ov, U, K } = tab, q0 = half === 2 ? K / 2 : 0, q1 = half === 1 ? K / 2 : K; let s = 0;
  for (let i = 0; i < Rs.length; i++) { let a = 0; for (let q = q0; q < q1; q++) { const j = i * K + q; a += ov[j] ? 1 : 1 - Math.exp(-eps * U[j] / T); } s += wR[i] * Rs[i] * Rs[i] * a / (q1 - q0); }
  return 2 * Math.PI * s;
}
/** B(T) を 1/T の直線に(b − a/T)。戻り: { b, a, res: [[T, B − 線]] , TB: a/b } */
export function fitBA(Ts, Bs) { const x = Ts.map((t) => 1 / t), n = x.length, mx = x.reduce((s, v) => s + v, 0) / n, my = Bs.reduce((s, v) => s + v, 0) / n;
  let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (Bs[i] - my); sxx += (x[i] - mx) ** 2; } const sl = sxy / sxx, b = my - sl * mx, a = -sl;
  return { b, a, TB: a / b, res: Ts.map((t, i) => [t, Bs[i] - (b - a / t)]) }; }
/** T B′(T) = B(T) の根(入れ替わる温度)—— 数の微分・二分 */
export function tInv(Bf, lo, hi) { const g = (T) => { const h = 1e-4 * T; return T * (Bf(T + h) - Bf(T - h)) / (2 * h) - Bf(T); }; let a = lo, b = hi, ga = g(a), gb = g(b); if (ga * gb > 0) return null; for (let it = 0; it < 80; it++) { const m = 0.5 * (a + b), gm = g(m); if (ga * gm <= 0) { b = m; gb = gm; } else { a = m; ga = gm; } } return 0.5 * (a + b); }
/** B = 0 の根(押しが理想と同じになる温度) */
export function tBoyle(Bf, lo, hi) { let a = lo, b = hi, ga = Bf(a), gb = Bf(b); if (ga * gb > 0) return null; for (let it = 0; it < 80; it++) { const m = 0.5 * (a + b), gm = Bf(m); if (ga * gm <= 0) { b = m; gb = gm; } else { a = m; ga = gm; } } return 0.5 * (a + b); }
/** (c) 'enc' の (M) の運動論の B(式 (4))—— 相対の速さ g の分布 ∝ g² e^{−μg²/2T}・P_返し の重み g² → ⟨μ g² σ³⟩ */
export function Benc(T, mu, o = {}) { const gbar = Math.sqrt(8 * T / (Math.PI * mu)), s = Math.sqrt(T / mu); let num = 0, den = 0; const G = 12 * s, nG = 6000, h = G / nG;
  for (let i = 1; i <= nG; i++) { const g = i * h, f = g * g * Math.exp(-0.5 * mu * g * g / T); num += f * mu * g * g * sigEnc(g, gbar, o) ** 3 * h; den += f * h; }
  return (2 * Math.PI / 9) * (num / den) / T; }

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // v1: (H)・σ 一定・ε 0.1 —— 第 13 ラウンドの simRG(rot・p 0)と bit で同じ(時間の列・Z・T・E_rot・返しの数)
  { const cfg = { N: 32, n: 0.04, eps: 0.1, p: 0, T: 1, k: 1, steps: 2000, warm: 1000, every: 100, meas: 100, thUntil: 500 };
    const a = C.simRG(Object.assign({ mode: 'rot' }, cfg)), b = simV(Object.assign({ kind: 'H', rule: 'const', every: 100 }, cfg));
    const ta = a.track.map((q) => [q[0], q[1], q[2], q[3]]), tb = b.track; const same = JSON.stringify(ta) === JSON.stringify(tb);
    z.v1 = { what: '(H) σ 一定・ε 0.1・掛け直し 500 —— simRG(rot・p 0)と bit で同じ', Z: [a.Z, b.Z], T: [a.T, b.T], Er: [a.Er, b.Er], nColl: [a.nColl, b.nColl], sameTrack: same, ok: same && a.Z === b.Z && a.T === b.T && a.Er === b.Er && a.nColl === b.nColl && a.nColl > 50 }; }
  // v2: (H)・σ 一定・ε 0・sym —— simRG(sym)と bit で同じ
  { const cfg = { N: 32, n: 0.04, eps: 0, p: 0, T: 1, k: 2, steps: 2000, warm: 1000, every: 100, sym: true, thUntil: 0 };
    const a = C.simRG(Object.assign({ mode: 'rot' }, cfg)), b = simV(Object.assign({ kind: 'H', rule: 'const' }, cfg));
    z.v2 = { what: '(H) σ 一定・ε 0・半歩の形 —— simRG(sym)と bit で同じ', Z: [a.Z, b.Z], ok: a.Z === b.Z && a.T === b.T && a.nColl === b.nColl && a.nColl > 50 }; }
  // v3: (M) の帳簿 —— 運動量・エネルギー(掛け直しの後)
  { const r = simV({ kind: 'M', N: 32, n: 0.04, eps: 0.1, T: 1, k: 1, steps: 3000, warm: 1500, thUntil: 500 });
    z.v3 = { what: '(M) ε 0.1 —— 帳簿(エネルギーの漂い・運動量)', eRel: r.eRel, dEmax: r.dEmax, mom: r.mom, nColl: r.nColl, ok: r.dEmax < 1e-3 && r.mom < 1e-10 && r.nColl > 50 }; }
  // v4: 2 体の式の確かめ —— (M) ε 0 は 2πσ³/3・(H) の d 0 の極み(粒 2 つが同じ所)は ε 0 で 2πσ³/3・ε > 0 で U が 4 倍の (M)
  { const bm = B2M(1, { eps: 0 }), t0 = tableH({ d: 0, K: 50, nR: 4000 }), bh0 = B2H(1, t0, 0), bh1 = B2H(1, t0, 0.1), bm4 = B2M(1, { eps: 0.4, nR: 4000 });
    z.v4 = { what: '2 体の式 —— (M) ε 0 = 2π/3・(H) d 0 = (M)〔ε 0 と、U が 4 倍〕', bm, ref: 2 * Math.PI / 3, bh0, bh1, bm4, ok: Math.abs(bm - 2 * Math.PI / 3) < 1e-12 && Math.abs(bh0 - bm) < 0.02 && Math.abs(bh1 - bm4) < 0.03 }; }
  // v5: (c) enc の覚え —— g = ḡ で σ = 1・(M) ε 0 の箱で帳簿
  { const s1 = sigEnc(1, 1), r = simV({ kind: 'M', N: 32, n: 0.04, eps: 0, rule: 'enc', T: 1, k: 1, steps: 2000, warm: 1000, thUntil: 500 });
    z.v5 = { what: "(c) 'enc' —— σ(ḡ) = 1・(M) の箱の帳簿", s1, eRel: r.eRel, sigEncMean: r.sigEncMean, nColl: r.nColl, ok: Math.abs(s1 - 1) < 1e-9 && Math.abs(r.eRel) < 1e-12 && r.nColl > 20 }; }
  // v6: 壁(鏡)—— (M)・(H) の帳簿
  for (const kind of ['M', 'H']) { const r = simV({ kind, N: 32, n: 0.02, eps: 0.1, geom: 'slab', L: 6, wall: 'mirror', sigW: 1, T: 1, k: 1, steps: 8000, warm: 1000, thUntil: 500 });
    z['v6' + kind] = { what: `壁(鏡)・${kind} —— 帳簿`, dEmax: r.dEmax, nWall: r.nWall, ok: r.dEmax < 2e-3 && r.nWall > 20 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
