// 第358便c(前倒し —— 探索の第 13 ラウンドの版): **二原子の箱 —— 保たれる量に依る釣り合いの列・理想気体と実在気体の差(自由に膨らむ箱・圧し縮めの冪・熱を逃がしながら圧し縮める箱)**
//   第 8〜12 ラウンドの lib(tests/lib-w358i-diatom.mjs・tests/lib-w358h-diatom2.mjs・tests/lib-w358d-balance.mjs —— 長さを固定した対・端の粒の返し・引き合い・集まり)を import して口を借り、本文は変えない。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の回答(2026-11-27)「ある程度、理想気体に近づいたら、理想気体と実在気体との差に着目する」「気体は二原子分子が多い、つまり、天体なら連星が多い。理想気体も２原子分子を想定する」
//   原仮定者の回答(2026-11-27)「電磁気的な引き合う力と、スピンによる引きずりの近づかせない力が釣り合い、定数に近い形になる。スピンが大きく増加すれば粒子が分離し、スピンが大きく減少すればさらに他の粒子と結合する」
//   原仮定者の回答(2026-11-27)「摩擦熱は、容器の圧縮などで、気体間や、気体と壁面の間で発生し得る。圧縮で粒子間の距離が縮まる際の圧縮反力でスピン＝熱が増加し、熱が容器の外に逃げるとスピンが減少する」
//   原仮定者の回答(2026-11-27): 引き合いは「電磁気的な力なので、遠方では打ち消し合う」(届く長さは定数で置く)。
//
// ■ 式の 1 枚(どれも「候補」の置き方 —— 採る形とは書かない):
//   (0) 分子 = 質量 1 の粒 2 つ・長さ d 0.6 の剛体の対(M 2・I 0.18)。スピン = 分子の回転(E_rot = ½ I abs(ω)²)。引き合い = 違う分子の端の粒の間の ε/r²(U = −ε(1/r − 1/r_c)・r_c 4 の定数)。
//       返しは第 8 ラウンドの式(端の粒の力積 J = −2 g_n ÷ k)。積分は第 12 ラウンドと同じ(半歩の蹴り → 半歩の運動 → 返し〔→ 面〕→ 半歩の運動 → 力 → 半歩の蹴り)。
//   (1) 保たれる量に依る釣り合いの列 (C-p): 分子の対 A・B の近づけない距離
//         σ_AB = σ₀ × clamp( (E_pair ÷ E_ref′)^p , s_lo , s_hi )
//         (C-p・K 形)E_pair = E_rot,A + E_rot,B + ½ μ abs(V_B − V_A)²(μ = M/2 = 1 —— 重心どうしの相対の運動)
//         (C-p・KU 形)E_pair = 上 + U_AB(U_AB = 端の粒の 4 組の −ε(1/r − 1/r_c) の和・r < r_c の組だけ)
//         E_ref′ = 7/2(温度 1 の等分配で、E_pair の運動の部分〔相対の並進 3・回転 2 + 2 の 7 つ〕の平均 —— 物差しの宣言)。s_lo 0.5・s_hi 2.5(第 12 ラウンドと同じ clamp の宣言)。
//         KU 形で E_pair ≤ 0 のときは (E_pair/E_ref′)^p を 0 と読み、clamp の下の端 s_lo に置く(宣言)。
//   (1′) 返しの前後で何が保たれるか(式から —— 走行の前に書いた):
//       2 つの分子の運動のエネルギーの和 K_A + K_B は保たれる(弾性の力積)。対の運動量 M(V_A + V_B) も保たれる → 重心の運動のエネルギー ½(2M) abs(V_cm)² も保たれる。
//       → 差の K_A + K_B − ½(2M) abs(V_cm)² = E_rot,A + E_rot,B + ½ μ abs(V_B − V_A)² = E_pair(K 形)は、返しの前後で丁度保たれる。
//       位置は返しで動かない → U_AB も同じ → E_pair(KU 形)も保たれる。**どちらの形も、返しの前後で変わらない。**
//       時を逆にする(V → −V・ω → −ω)と、E_pair は 2 次の式なので変わらない → 返しの後の状態を逆にした状態も、同じ σ の所に居て、近づく向き → 同じ返しで元へ戻る
//       (第 12 ラウンドの (P-p) σ(ē)・ē = (E_rot,A + E_rot,B)/2 は返しの前後で変わる → 逆にした状態は σ′ ≠ σ の所 —— 戻らない)。
//       2 つの形の違いは返しの間(近づく途中)に出る: 2 つの分子だけの近づきでは、KU 形は引き合いの力の下でも保たれる(相対の運動 + U_AB が 2 体の保たれる量)・K 形は引き合いで近づくと増える。
//       第 3 の分子の力・返しが入ると、どちらも保たれない(2 体の量だから)—— 返しの瞬間に保たれることだけが、どちらの形にも言える。
//       見込み(候補 —— 走行の前に書いた): 2 体の返しが時を逆にして戻る形は、硬い極限で、制約 r_AB ≥ σ(E_pair) の付いたギブスの重み e^{−H/T} を釣り合いに持つ候補。
//         ただ、制約が運動量に依るので、運動量の分布はマクスウェルの形から外れ得る —— 2/3 に戻るかは器で数える(対称の議論は 2 体の内でしか言えない: E_pair は 7 つの 2 次の自由度に同じ重みで入る)。
//   (1″) 返しの決め方の曖昧さ(宣言): 1 つの刻みの中で、分子の対を決まった順(番号の対の昇順)に 1 つずつ処理する。E_pair は、その対を処理し始める時刻の状態で 1 回だけ測る
//         (その前の対の返しで替わった速さを使う —— 第 3 の分子が同じ刻みに関わると、時を逆にして戻らない所が出る。その割合は、時を逆にする試験の残りに入る)。
//   (2) 時を逆にする試験: 時間 t_f 走らせ、全部の V と ω の符号を返し、同じ步だけ走らせる。戻りの残り = 初めの位置からの外れの最大(最小の像)・速さの残り abs(V + V₀) の最大。
//       積分の刻み(半歩の形)は時を逆にして戻る形(掛け直しなし・壁なしの周期の箱)。ε 0 でも半歩の形で回す(sym)。丸めの誤りは、混ざり(リアプノフ)で増える —— p 0 の列が物差し。
//   (3) 自由に膨らむ箱(x を固い面で閉じる・y z は周期の一辺 L): 初めは右の面を Lx/2 に置いて気体を半分に閉じ、時間 t_rel に右の面を Lx へ一度に移す(仕切りを消す —— 面は動かさない・仕事なし・
//       外との熱のやり取りなし)。帳簿: E_tr + E_rot + U は丁度保たれる(残りを数える)。並べる式(候補): U/N = −a′ n なら、5/2 ΔT = −ΔU/N = a′ (n_後 − n_前)・ΔT = −(a′ ÷ c)(n_前 − n_後)・c = 5/2。
//       a′ は周期の箱で U/N を密度で振った走行から別に数え、第 10 ラウンドの a(Z − 1 = (b₀ − a/T) n)と並べる。見積り(一様・相関なし)a_mf = (4π/3) ε r_c²。
//   (4) 圧し縮めの冪(第 12 ラウンドの圧し縮める箱 —— 面で閉じた箱・右の面を一定の速さで動かす): x = −d ln T ÷ d ln V。並べる線(候補): ファン・デル・ワールスの形
//       E = c N T − a N²/V・P = N T/(V − N b) − a N²/V² を dE = −P dV に入れると、a の項が打ち消し、c dT = −T dV/(V − N b) → **T (V − N b)^{1/c} 一定**(c = 5/2 → 2/5)。
//       → 体積を V₀ から V₀/2 へ縮める間の x の線 = (2/5) × ln((V₀ − N b)/(V₀/2 − N b)) ÷ ln 2(b = 第 10 ラウンドの b₀)。この線では、x − 2/5 は b n に依り、引き合いの強さに依らない(式の見込み)。
//       面の近くの粒が来られない層(面から a_e = a_w − (d/2)〈abs(n_x)〉= 0.5 − 0.15 = 0.35 —— 宣言)の分も線に入れた形を並べる。
//   (5) 熱を逃がしながら圧し縮める箱: 両端の面 = 壁の温度 T_w(第 12 ラウンドの形 —— 面で返った分子の重心の速さを、面の温度から引き直す・回転は替えない)。
//       動く面では、**面の枠で**引き直す(V_x = v_w + 面から離れる向きの √(T_w/M) √(−2 ln u))—— 止まった面では第 12 ラウンドと bit で同じ(零試験)。
//       動く面の仕事 W = v_w × (面が分子に渡した x の力積の和)・外へ出た熱 Q_out = W − (分子の運動のエネルギーの増え)(返しごと)。帳簿 E(t) − E(0) = W − Q_out。
//       押し = 止まった左の面が受けた力積の率 ÷ 面積(区間ごと)。
export const LIB_VERSION = 'w358c-realgas-lib-2';   // lib-2: 冷やす壁の比べる形 wallRot(回転も面の温度から引き直す)を足した —— Z・Q・U2・R・W・X・P・K の正本は lib-1 で作った(その口は変えていない)
import * as Li from './lib-w358i-diatom.mjs';
import * as H from './lib-w358h-diatom2.mjs';
import * as D from './lib-w358d-balance.mjs';

export const DECL = Object.freeze({ h: 0.01, d: 0.6, sig0: 1.0, Eref: 1.0, ErefP: 3.5, sLo: 0.5, sHi: 2.5, rc: 4, aw: 0.5, ae: 0.35, thEvery: 100, c: 2.5 });
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mkRnd = (seed) => { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd()); return { rnd, gauss }; };

/** E_pair(K 形・KU 形)。Dx.. は A → B の重心の差(最小の像) */
export function ePairOf(S, A, B, Dx, Dy, Dz, withU, eps, rc) {
  const { V, w, M, I, n, d } = S, mu = M / 2;
  let e = 0.5 * mu * ((V[3 * B] - V[3 * A]) ** 2 + (V[3 * B + 1] - V[3 * A + 1]) ** 2 + (V[3 * B + 2] - V[3 * A + 2]) ** 2)
    + 0.5 * I * (w[3 * A] ** 2 + w[3 * A + 1] ** 2 + w[3 * A + 2] ** 2) + 0.5 * I * (w[3 * B] ** 2 + w[3 * B + 1] ** 2 + w[3 * B + 2] ** 2);
  if (withU && eps > 0) { const h2 = 0.5 * d, irc = 1 / rc, rc2 = rc * rc;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const dx = Dx + sb * h2 * n[3 * B] - sa * h2 * n[3 * A], dy = Dy + sb * h2 * n[3 * B + 1] - sa * h2 * n[3 * A + 1], dz = Dz + sb * h2 * n[3 * B + 2] - sa * h2 * n[3 * A + 2], r2 = dx * dx + dy * dy + dz * dz;
      if (r2 < rc2 && r2 > 0) e += -eps * (1 / Math.sqrt(r2) - irc); } }
  return e;
}
export function sigPair(c) {   // σ(E_pair)
  return (E) => { if (!(c.p > 0)) return c.sig0; let f = E > 0 ? Math.pow(E / c.ErefP, c.p) : 0; if (f < c.sLo) f = c.sLo; else if (f > c.sHi) f = c.sHi; return c.sig0 * f; };
}

/**
 * 端の粒どうしの返し。o.mode: 'rot'(第 12 ラウンドの (P-p) —— D.collideB と同じ式・同じ順〔σ(s̄)〕)/'pair'(C-p・K 形)/'pairU'(C-p・KU 形)。
 * 'rot' で D.collideB(摩擦なし)と bit で同じ(零試験 c0)。o.chk: 返しごとに E_pair の前後の差を帳簿へ(零試験)。
 */
export function collideC(S, o, acc) {
  const { N, R, V: Vv, n, w, d } = S, h2 = 0.5 * d, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const Dmax = o.Dmax, cut2 = (Dmax + d) * (Dmax + d), M = S.M, I = S.I, sg = o.sg, mode = o.mode || 'rot', pm = mode !== 'rot';
  const wm = new Float64Array(N); for (let i = 0; i < N; i++) wm[i] = Math.hypot(w[3 * i], w[3 * i + 1], w[3 * i + 2]);
  const pairs = H.cellPairs(R, N, per, Dmax + d), nP = pairs.length;
  for (let p = 0; p < nP; p++) {
    const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cut2) continue;
    let sgP = null, Ep = null;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const ra = [sa * h2 * n[3 * A], sa * h2 * n[3 * A + 1], sa * h2 * n[3 * A + 2]], rb = [sb * h2 * n[3 * B], sb * h2 * n[3 * B + 1], sb * h2 * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2);
      let sgv;
      if (pm) { if (sgP === null) { Ep = ePairOf(S, A, B, Dx, Dy, Dz, mode === 'pairU', o.eps, o.rc); sgP = o.sigmaP(Ep); } sgv = sgP; }
      else { const sbar = Math.sqrt(0.5 * (wm[A] * wm[A] + wm[B] * wm[B])); sgv = o.sigma(sbar, 0); }
      if (!(r < sgv)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / M, kB = 1 / M; { const ca = cr(ra, [ex, ey, ez]), cb = cr(rb, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I; kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
      const k = kA + kB, gn = gr / r, J = -2 * gn / k;
      Vv[3 * A] -= J * ex / M; Vv[3 * A + 1] -= J * ey / M; Vv[3 * A + 2] -= J * ez / M;
      Vv[3 * B] += J * ex / M; Vv[3 * B + 1] += J * ey / M; Vv[3 * B + 2] += J * ez / M;
      w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I;
      w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / I; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / I; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / I;
      wm[A] = Math.hypot(w[3 * A], w[3 * A + 1], w[3 * A + 2]); wm[B] = Math.hypot(w[3 * B], w[3 * B + 1], w[3 * B + 2]);
      if (o.chk) { const e1 = ePairOf(S, A, B, Dx, Dy, Dz, mode === 'pairU', o.eps, o.rc), e0 = pm ? Ep : ePairOf(S, A, B, Dx, Dy, Dz, false, 0, 1); if (pm) acc.dPmax = Math.max(acc.dPmax || 0, Math.abs(e1 - e0) / Math.abs(e0)); }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
      if (acc.sSum !== undefined) { acc.sSum += sgv; if (sg && sg.p > 0) { if (sgv <= sg.sig0 * sg.sLo) acc.nLo++; else if (sgv >= sg.sig0 * sg.sHi) acc.nHi++; } }
    }
  }
}
function kick(S, F, Tq, hh) { const { N, M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; S.w[i] += hh * Tq[i] / I; } }
const uEnd = (S, A, ra) => { const c = cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra); return [S.V[3 * A] + c[0], S.V[3 * A + 1] + c[1], S.V[3 * A + 2] + c[2]]; };
function impulse(S, A, ra, j) { const c = cr(ra, j); for (let a = 0; a < 3; a++) { S.V[3 * A + a] += j[a] / S.M; S.w[3 * A + a] += c[a] / S.I; } }

/**
 * 箱(第 12 ラウンドの simBal を写して口を足した —— mode 'rot'・摩擦なしで simBal と bit で同じ〔零試験 c0・c1〕)。cfg に足した口:
 *   mode('rot' | 'pair' | 'pairU')・ErefP・sym(ε 0 でも半歩の形)・rev(この步で V・ω の符号を返す —— 時を逆にする試験)・
 *   release: { at, X }(自由に膨らむ箱 —— この步で右の面を X へ)・X0(右の面の初めの位置 —— 省けば N/(n L²))・wall 'temp' の動く面は面の枠で引き直す。
 * 戻り: simBal と同じ窓の値 + revErr(時を逆にする試験)・track の列 [t, T, Er, U/N, fb, Sw, Smax, nn, X, Wmov, Qout, 0, impL, impR, rb]
 */
export function simRG(cfg) {
  const c = Object.assign({ N: 64, n: 0.02, d: DECL.d, p: 0, mode: 'rot', sig0: DECL.sig0, Eref: DECL.Eref, ErefP: DECL.ErefP, sLo: DECL.sLo, sHi: DECL.sHi, eps: 0.1, rc: DECL.rc, T: 1, Tr: null, k: 0, steps: 30000, warm: 15000, dt: DECL.h, every: 100, meas: 100, thUntil: 0,
    geom: 'box', L: 8, move: null, wall: 'elastic', Tw: 0.2, f: 0.1, aw: DECL.aw, sym: false, rev: 0, release: null, X0: null, accE: false, chk: false, wallRot: false }, cfg);
  const N = c.N, slab = c.geom === 'slab', L = slab ? c.L : Math.cbrt(N / c.n), Lx0 = slab ? (c.X0 != null ? c.X0 : N / (c.n * c.L * c.L)) : L, h2 = 0.5 * c.d, dt = c.dt;
  const S = Li.makeState(N, L, { d: c.d, T: c.T, Tr: c.Tr == null ? c.T : c.Tr, k: c.k, Lx: slab ? Lx0 : null, margin: slab ? c.aw + h2 : 0 });
  const per = slab ? [Infinity, L, L] : [L, L, L], sg = D.balSigma(c.mode === 'rot' ? c.p : 0, S.I, c), wl = { X: 0 }, wr = { X: Lx0, v: 0 };
  const pm = c.mode !== 'rot', sigmaP = sigPair(c), DmaxP = c.p > 0 ? c.sig0 * c.sHi * 1.0000001 : c.sig0 * 1.0000001, sgP = { p: c.p, sig0: c.sig0, sLo: c.sLo, sHi: c.sHi };
  const co = { sigma: sg.sigma, sg: pm ? sgP : sg, Dmax: pm ? DmaxP : sg.Dmax, per, mode: c.mode, sigmaP, eps: c.eps, rc: c.rc, chk: c.chk };
  const acc = { nColl: 0, vir: 0, sSum: 0, nLo: 0, nHi: 0, dEmax: 0, dPmax: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  let fr = useF ? D.attractP(S, c.eps, c.rc, per, F, Tq) : { U: 0, vir: 0 };
  const wrnd = mkRnd(271828 + 31 * c.k);
  let Wmov = 0, Qout = 0, nWall = 0, impR = 0, impL = 0;
  const Ekin = () => { const e = Li.energies(S); return e.et + e.er; };
  const Ekin1 = (A) => { let e = 0; for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * A + a] ** 2 + 0.5 * S.I * S.w[3 * A + a] ** 2; return e; };
  const hitWall = (A, ra, sx, vw) => {
    const u = uEnd(S, A, ra), un = -(u[0] - vw) * sx; if (!(un > 0)) return;
    const e0 = (c.wall !== 'elastic' || vw !== 0) ? Ekin1(A) : 0, vx0 = S.V[3 * A];
    const ca = cr(ra, [sx, 0, 0]), k = 1 / S.M + (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / S.I, J = 2 * un / k;
    impulse(S, A, ra, [sx * J, 0, 0]); nWall++;
    if (c.wall === 'temp') {
      const e1 = Ekin1(A), s = Math.sqrt(c.Tw / S.M);
      if (vw === 0) { S.V[3 * A] = sx * s * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300)); S.V[3 * A + 1] = s * wrnd.gauss(); S.V[3 * A + 2] = s * wrnd.gauss(); if (c.wallRot) rotResample(A); Qout += e1 - Ekin1(A); if (sx > 0) impL += J; else impR += J; }
      else { S.V[3 * A] = vw + sx * s * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300)); S.V[3 * A + 1] = s * wrnd.gauss(); S.V[3 * A + 2] = s * wrnd.gauss(); if (c.wallRot) rotResample(A);
        const Px = S.M * (S.V[3 * A] - vx0), Wd = vw * Px; Wmov += Wd; Qout += Wd - (Ekin1(A) - e0); if (sx > 0) impL += Px * sx; else impR += -Px; }
      // 止まった面の力積は弾性の分 J(第 12 ラウンドと同じ)。押しは引き直しの後の分で数える → impLt
      if (vw === 0) { const Px = S.M * (S.V[3 * A] - vx0); if (sx > 0) impLt += Px; else impRt += -Px; }
      return;
    }
    if (sx > 0) impL += J; else impR += J;
    if (vw !== 0) Wmov += Ekin1(A) - e0;
    if (c.wall === 'frac') { const e1 = Ekin1(A), f = Math.sqrt(1 - c.f); for (let a = 0; a < 3; a++) S.V[3 * A + a] *= f; Qout += e1 - Ekin1(A); }
  };
  let impLt = 0, impRt = 0;
  // 比べる形(wallRot): 面で返った分子の回転も、面の温度から引き直す(ω ⊥ n̂・各成分 √(T_w/I) の正規 —— 宣言)。主の形(第 12 ラウンド)は回転を替えない
  const rotResample = (A) => { const sc = Math.sqrt(c.Tw / S.I); let bx = wrnd.gauss(), by = wrnd.gauss(), bz = wrnd.gauss(); const nx = S.n[3 * A], ny = S.n[3 * A + 1], nz = S.n[3 * A + 2], pr = bx * nx + by * ny + bz * nz; bx -= pr * nx; by -= pr * ny; bz -= pr * nz; S.w[3 * A] = sc * bx; S.w[3 * A + 1] = sc * by; S.w[3 * A + 2] = sc * bz; };
  const walls = () => { for (let A = 0; A < N; A++) for (let sa = -1; sa <= 1; sa += 2) { const ra = [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]], xa = S.R[3 * A] + ra[0];
    if (xa < wl.X + c.aw) hitWall(A, ra, +1, 0); else if (xa > wr.X - c.aw) hitWall(A, ra, -1, wr.v); } };
  let E0 = Ekin() + fr.U, dEmax = 0; const tr = [];
  const R0 = Float64Array.from(S.R), V0 = Float64Array.from(S.V), w0 = Float64Array.from(S.w), n0 = Float64Array.from(S.n);
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, fb: 0, Sw: 0, Smax: 0, nn: 0, rb: 0, nrb: 0, ErB: 0, nErB: 0, ErF: 0, nErF: 0, TB: 0, TF: 0, n: 0, nm: 0 };
  let vir0 = 0, t0 = 0, nC0 = 0, s0 = 0, imp0 = [0, 0], nCrev = 0;
  for (let st = 0; st <= c.steps; st++) {
    const meas = st % c.meas === 0, rec = st % c.every === 0;
    let cl = null; if (meas && (rec || st >= c.warm) && c.eps > 0) cl = D.clusters(S, c.eps, c.rc, per);
    if (rec) { const e = Li.energies(S); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N, cl ? cl.fb : null, cl ? cl.Sw : null, cl ? cl.Smax : null, cl ? cl.nn : null, slab ? wr.X : L, Wmov, Qout, 0, slab && c.wall === 'temp' ? impLt : impL, slab && c.wall === 'temp' ? impRt : impR, cl ? cl.rb : null]); dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0 + Qout - Wmov) / Math.abs(E0)); }
    if (c.thUntil > 0 && st === c.thUntil) { E0 = Ekin() + fr.U + Qout - Wmov; dEmax = 0; }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; s0 = acc.sSum; imp0 = [impL, impR]; }
    if (st >= c.warm && st % 10 === 0) { const e = Li.energies(S); sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.n++; }
    if (cl && st >= c.warm) { sum.fb += cl.fb; sum.Sw += cl.Sw; sum.Smax += cl.Smax; sum.nn += cl.nn; if (cl.rb != null) { sum.rb += cl.rb; sum.nrb++; } if (cl.ErB != null) { sum.ErB += cl.ErB; sum.TB += cl.TB; sum.nErB++; } if (cl.ErF != null) { sum.ErF += cl.ErF; sum.TF += cl.TF; sum.nErF++; } sum.nm++; }
    if (st === c.steps) break;
    if (c.rev > 0 && st === c.rev) { for (let i = 0; i < 3 * N; i++) { S.V[i] = -S.V[i]; S.w[i] = -S.w[i]; } nCrev = acc.nColl; }
    if (c.release && st === c.release.at) wr.X = c.release.X;
    if (c.thUntil > 0 && st < c.thUntil && st % DECL.thEvery === 0 && st > 0) { const e = Li.energies(S), f = Math.sqrt(c.T / e.T); for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; S.w[i] *= f; } }
    if (c.move) wr.v = (st >= c.move.from && st < c.move.to) ? c.move.v : 0;
    if (useF) kick(S, F, Tq, 0.5 * dt);
    if (c.eps > 0 || c.sym) { Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); collideC(S, co, acc); if (slab) walls(); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); }
    else { Li.freeMove(S, dt); Li.wrap(S, per); collideC(S, co, acc); if (slab) walls(); }
    wr.X += dt * wr.v;
    if (useF) { fr = D.attractP(S, c.eps, c.rc, per, F, Tq); kick(S, F, Tq, 0.5 * dt); }
  }
  const e1 = Li.energies(S), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = slab ? wr.X * L * L : L * L * L, tw = c.steps * dt - t0, nNow = N / V;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), P = Pkin + Pcol + Patt, nZ = slab ? nNow : c.n;
  const Pwall = slab ? [(impL - imp0[0]) / (L * L * tw), (impR - imp0[1]) / (L * L * tw)] : null, nm = sum.nm || 1;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  let revErr = null;
  if (c.rev > 0) { let dR = 0, dV = 0, dW = 0, dN = 0;
    for (let i = 0; i < 3 * N; i++) { const a = i % 3; let x = S.R[i] - R0[i]; if (Number.isFinite(per[a])) x -= per[a] * Math.round(x / per[a]); dR = Math.max(dR, Math.abs(x)); dV = Math.max(dV, Math.abs(S.V[i] + V0[i])); dW = Math.max(dW, Math.abs(S.w[i] + w0[i])); dN = Math.max(dN, Math.abs(S.n[i] - n0[i])); }
    let nBad = 0; for (let i = 0; i < N; i++) { let q = 0; for (let a = 0; a < 3; a++) { let x = S.R[3 * i + a] - R0[3 * i + a]; if (Number.isFinite(per[a])) x -= per[a] * Math.round(x / per[a]); q += x * x; } if (Math.sqrt(q) > 1e-3) nBad++; }
    revErr = { dR, dV, dW, dN, nBad, collFwd: nCrev, collBack: acc.nColl - nCrev }; }
  return { N, n: c.n, nNow, L, Lx: slab ? wr.X : L, geom: c.geom, p: c.p, mode: c.mode, eps: c.eps, rc: c.rc, wall: c.wall, T0: c.T, T: Tm, Er: Erm, ratio: Erm / (1.5 * Tm), ErT: Erm / Tm, Um: sum.U / nw / N,
    P, Pkin, Pcol, Patt, Z: P / (nZ * Tm), Zcol: Pcol / (nZ * Tm), Zatt: Patt / (nZ * Tm), Pwall,
    fb: c.eps > 0 ? sum.fb / nm : null, Sw: c.eps > 0 ? sum.Sw / nm : null, Smax: c.eps > 0 ? sum.Smax / nm : null, nn: c.eps > 0 ? sum.nn / nm : null, rb: sum.nrb ? sum.rb / sum.nrb : null,
    ErB: sum.nErB ? sum.ErB / sum.nErB : null, ErF: sum.nErF ? sum.ErF / sum.nErF : null,
    sigMean: (acc.nColl - nC0) > 0 ? (acc.sSum - s0) / (acc.nColl - nC0) : null, fLo: acc.nColl ? acc.nLo / acc.nColl : 0, fHi: acc.nColl ? acc.nHi / acc.nColl : 0,
    nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw), Wmov, Qout, nWall, dPmax: acc.dPmax,
    eRel: (e1.et + e1.er + fr.U - E0 + Qout - Wmov) / Math.abs(E0), dEmax: Math.max(dEmax, acc.dEmax || 0), mom: S.M * Math.hypot(px, py, pz), revErr, track: tr };
}

/** ファン・デル・ワールスの形の線: V₀ → V₀/2 の間の実効の x(T (V − N b)^{2/5} 一定)。ae: 面の層(宣言)・L: 面の一辺 */
export function xLine(N, V0, b, opt = {}) { const c = opt.c || DECL.c, ex = opt.ae ? 2 * opt.ae * opt.L * opt.L : 0, Va = V0 - ex - N * b, Vb = V0 / 2 * (1 + 0) - (opt.ae ? 2 * opt.ae * opt.L * opt.L : 0) - N * b; return (1 / c) * Math.log(Va / Vb) / Math.log(2); }

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  const same = (a, b) => JSON.stringify(a.track.map((q) => q.slice(0, 11))) === JSON.stringify(b.track.map((q) => q.slice(0, 11))) && a.Z === b.Z && a.T === b.T && a.Er === b.Er && a.nColl === b.nColl;
  // c0: mode 'rot'(p 0.5・ε 0.1・周期)は第 12 ラウンドの simBal と bit で同じ
  { const cfg = { N: 32, n: 0.04, eps: 0.1, p: 0.5, T: 1, Tr: 1, k: 1, steps: 2000, warm: 1000, every: 100, meas: 100 };
    const a = D.simBal(cfg), b = simRG(cfg); z.c0 = { what: 'simRG(rot・p 0.5・ε 0.1)と第 12 ラウンドの simBal —— 時間の列・Z・T・E_rot・返しの数', Z: [a.Z, b.Z], nColl: [a.nColl, b.nColl], ok: same(a, b) && a.nColl > 50 }; }
  // c1: 止まった冷やす壁(壁の温度 0.4)・面で閉じた箱 —— simBal と bit で同じ(Q_out も)
  { const cfg = { geom: 'slab', N: 32, n: 0.02, L: 6, eps: 0.1, p: 0, T: 1, k: 2, steps: 2000, warm: 1500, wall: 'temp', Tw: 0.4, every: 100, meas: 100 };
    const a = D.simBal(cfg), b = simRG(cfg); z.c1 = { what: '止まった冷やす壁(T_w 0.4)—— simBal と bit で同じ(Q_out の列を含む)', Qout: [a.Qout, b.Qout], ok: same(a, b) && a.Qout === b.Qout && a.Qout !== 0 }; }
  // c2: mode 'pair' / 'pairU' の p 0 は mode 'rot' の p 0 と bit で同じ
  { const cfg = { N: 32, n: 0.04, eps: 0.1, p: 0, T: 1, k: 3, steps: 1500, warm: 1000 };
    const a = simRG(Object.assign({ mode: 'rot' }, cfg)), b = simRG(Object.assign({ mode: 'pair' }, cfg)), c2 = simRG(Object.assign({ mode: 'pairU' }, cfg));
    z.c2 = { what: 'C-p の p 0(K 形・KU 形)は (P-p) の p 0 と bit で同じ道', ok: same(a, b) && same(a, c2) && a.nColl > 30 }; }
  // c3: 返しの前後で E_pair が保たれる(K 形・KU 形 —— p 0.5)・全部のエネルギーと運動量
  for (const mode of ['pair', 'pairU']) { const r = simRG({ N: 32, n: 0.04, eps: 0.1, p: 0.5, mode, T: 1, k: 2, steps: 3000, warm: 1500, chk: true });
    z['c3' + mode] = { what: `返しの前後の E_pair の相対の差(${mode})・帳簿`, dPmax: r.dPmax, eRel: r.eRel, mom: r.mom, nColl: r.nColl, ok: r.dPmax < 1e-12 && Math.abs(r.eRel) < 1e-3 && r.mom < 1e-10 && r.nColl > 50 }; }
  // c4: 自由に膨らむ箱(ε 0.1)—— E_tr + E_rot + U の帳簿・面の仕事 0
  { const r = simRG({ geom: 'slab', N: 32, n: 0.04, L: 6, X0: 32 / (0.04 * 36), eps: 0.1, T: 1, k: 2, steps: 3000, warm: 2500, release: { at: 1000, X: 2 * 32 / (0.04 * 36) } });
    z.c4 = { what: '自由に膨らむ箱 —— 帳簿・仕事 0・右の面が移った', eRel: r.eRel, Wmov: r.Wmov, Lx: r.Lx, ok: Math.abs(r.eRel) < 2e-3 && r.Wmov === 0 && Math.abs(r.Lx - 2 * 32 / (0.04 * 36)) < 1e-9 }; }
  // c5: 動く冷やす壁(面の枠で引き直す)—— E(t) − E(0) = W − Q_out
  { const r = simRG({ geom: 'slab', N: 32, n: 0.04, L: 6, eps: 0, p: 0, T: 1, k: 2, steps: 3000, warm: 2500, wall: 'temp', Tw: 0.5, move: { v: -0.1, from: 500, to: 2500 } });
    z.c5 = { what: '動く冷やす壁 —— E − E₀ = W − Q_out の帳簿', eRel: r.eRel, Wmov: r.Wmov, Qout: r.Qout, ok: Math.abs(r.eRel) < 1e-12 && r.Wmov > 0 }; }
  // c6: 時を逆にする —— 周期の箱・p 0・ε 0.1・短い時間(2)で戻る
  { const r = simRG({ N: 32, n: 0.04, eps: 0.1, p: 0, T: 1, k: 2, steps: 400, warm: 300, rev: 200 });
    z.c6 = { what: '時を逆にする試験の道具(p 0・時間 2 で戻る)', revErr: r.revErr, ok: r.revErr.dR < 1e-6 && r.revErr.collFwd > 0 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
