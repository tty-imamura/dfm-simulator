// 第358便d(前倒し —— 探索の第 12 ラウンドの版): **二原子の箱 —— 釣り合いの列(近づけない距離が、分子のスピンとともに伸び縮みする)・圧し縮める箱・冷やす壁の箱**
//   第 8〜10 ラウンドの lib(tests/lib-w358i-diatom.mjs・tests/lib-w358h-diatom2.mjs —— 長さを固定した対・端の粒の返し・格子の候補の対・引き合い)を import して口を借り、本文は変えない。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の回答(2026-11-27)「電磁気的な引き合う力と、スピンによる引きずりの近づかせない力が釣り合い、定数に近い形になる。スピンが大きく増加すれば粒子が分離し、スピンが大きく減少すればさらに他の粒子と結合する」
//   原仮定者の回答(2026-11-27)「摩擦熱は、容器の圧縮などで、気体間や、気体と壁面の間で発生し得る。圧縮で粒子間の距離が縮まる際の圧縮反力でスピン＝熱が増加し、熱が容器の外に逃げるとスピンが減少する」
//   原仮定者の回答(2026-11-27): 引き合いは「電磁気的な力なので、遠方では打ち消し合う」(届く長さは定数で置く)。「摩擦熱は、主に固体同士や、固体が高速で気体に衝突した時の現象」。
//   原仮定者の回答(2026-11-26): 「平均的な反発力」=「近づく 2 粒の、近づける最小の距離」。
//
// ■ 式の 1 枚(どれも「候補」の置き方 —— 採る形とは書かない):
//   (0) 分子 = 質量 1 の粒 2 つ・長さ d 0.6 の剛体の対(M 2・I 0.18)。分子のスピン = 対が互いを回る回転・E_rot,A = ½ I abs(ω_A)²(粒 1 つ 1 つの自転は持たせない)。
//       返しは第 8 ラウンドと同じ式(端の粒の力積 J = −2 g_n ÷ k・k = Σ (1/M + abs(ρ × ê)² ÷ I))。
//   (1) 釣り合いの列 (P-p): 違う分子の端の粒 a・b の近づけない距離
//         σ_AB = σ₀ × clamp( (ē_AB ÷ E_ref)^p , s_lo , s_hi )・ē_AB = (E_rot,A + E_rot,B) ÷ 2(返しの直前の値)・σ₀ 1・E_ref 1(温度 1 の等分配の回転のエネルギー —— 物差しの宣言)
//         p = 0(定数 —— 第 8〜10 ラウンドの (D-1))・0.1・0.23・0.5(振った値 —— 合わせる値ではない)。clamp の宣言 s_lo 0.5・s_hi 2.5(芯が 0 へ潰れて引き合いの −ε/r が発散するのを止める —— 当たった返しの割合を数える)。
//       引き合い: 第 9・10 ラウンドの形(違う分子の端の粒の間に ε ÷ r²・U = −ε (1/r − 1/r_c)・r_c 4 の定数)。積分: 半歩の蹴り → 半歩の運動 → 返し → 半歩の運動 → 力 → 半歩の蹴り。
//   (1′) 返しの前後で何が保たれるか(式から —— 走行の前に書いた):
//       保たれる: 運動量(力積は対で打ち消す)・エネルギー(弾性の力積・位置は返しで動かない → U も同じ)・原点のまわりの角運動量(力積が端の粒を結ぶ線の上)・abs(g_n)(符号だけ変わる)。
//       保たれない: E_rot,A・E_rot,B(返しで並進とやり取りする)→ ē_AB → σ_AB。返しの後の ē′ で決まる σ′ は σ と違う。
//       → 時を逆にした返しは「r < σ′ で返る」になり、元の返し「r < σ で返る」と同じ所で起きない(σ が状態に依る固い返しは、詳しい釣り合いを持たない —— 位相の体積を保つ正準の形〔ハミルトンの形〕に書けない)。
//         枝 h の表 (2)(芯の規則の中の量を替えた切り分け)と同じ種類: σ が「保たれない量」に依る。よって等分配(回転 ÷ 並進 2/3)は、p > 0 では器から保証されない。
//       → ただ一つの釣り合いが在るかを、器で確かめる: エネルギーを揃えた始め 2 通り(並進が熱い / 回転が熱い)から、同じ窓の値(T・E_rot・分け前・Z・結び付いた割合)へ行くか。
//       p = 0 では σ = σ₀(定数)で、第 10 ラウンドの simBox2(ε・r_c 4)と bit で同じ道(零試験 d1)。
//   (2) 結び付いた分子(宣言 —— エネルギーの判定): 違う分子 A・B の対について、E_AB ≡ ½ μ abs(V_B − V_A)² + U_AB < 0 なら「結び付いた対」
//       (μ = M/2 = 1・U_AB = 端の粒の 4 つの組の −ε (1/r − 1/r_c) の和 —— 引き合いの届く内 r < r_c の組だけ。回転のエネルギーは入れない —— 重心の相対だけ)。
//       集まり = 結び付いた対でつながる分子の組(つながりの成分)。結び付いた割合 f_b = (大きさ ≥ 2 の集まりに居る分子の数) ÷ N。重みつきの大きさ S_w = Σ s² ÷ N・いちばん大きい集まり S_max。
//       いちばん近い相手までの距離 r_nn = 分子ごとに、違う分子の端の粒までの距離の最小(端の粒どうし)の平均。結び付いた対の中の距離 r_b = 結び付いた対の、端の粒の最小の距離の平均。
//   (3) 掛け直し(温度を振る箱): 窓の前(t < t_th)だけ、100 步ごとに V と ω を同じ倍率 √(T₀ ÷ T) で替える(分け前を変えない形 —— 宣言)。窓では掛け直さない(エネルギーを保つ)。
//   (4) 圧し縮める箱(x の両端に面 —— y z は周期): 端の粒が面から a_w 0.5 の内で面へ近づくと、面の枠で弾性に返す(k = 1/M + abs(ρ × x̂)² ÷ I・J = 2 u_n ÷ k)。
//       右の面を一定の速さ v_R で動かす(時間 t_move から t_stop)。面の仕事 W = Σ (返しの前後の分子の運動のエネルギーの増え)(動く面の返しだけ)。
//       測る: ΔE_rot ÷ W・ΔE_tr ÷ W・ΔU ÷ W(押し縮めの区間の前後の窓)。x = −d ln T ÷ d ln V(T V^x 一定)・x_E = −d ln E_k ÷ d ln V。
//       比べる列 —— 摩擦熱の口(運動 → スピン・慣性モーメントを入れない形 —— 枝 f の ② を分子の回転へ): 返しの後の接する点の滑り g_t・K_t = t̂ᵀ (K_A + K_B) t̂・
//         K_X = (1/M) 𝟙 + (1/I)(abs(ρ)² 𝟙 − ρ ρᵀ)・j = η abs(g_t) ÷ K_t を A に +j t̂・B に −j t̂。抜ける分 ΔE_f = j abs(g_t) − ½ K_t j²(丁度)を、A・B の分子の回転へ半分ずつ(ω の大きさを替え、向きは保つ)。
//         面との間も同じ形(面は滑らない —— 抜ける分は全部その分子の回転へ)。エネルギーは返しごとに丁度保たれる・運動量は気体どうしで保たれる・角運動量は保たない。強さ η 0.1・0.3。
//   (5) 冷やす壁の箱(新しく作る —— x の両端の面が冷たい): 主の形 = 「壁の温度」T_w: 端の粒が面で返った後、その分子の重心の速さを面の温度から引き直す
//         (面に垂直な成分 = 面から離れる向きの √(T_w/M) × √(−2 ln u)〔流れの分布〕・沿う 2 成分 = √(T_w/M) × 正規)。分子の回転は替えない(面は並進だけに触る —— 宣言)。
//         **主にした理由**: 行き着く所が式で決まる(気体の全部が T_w へ —— 釣り合いの見込みが在る)・熱が逃げる量が気体の温度と面の温度の差で決まる(割合を外から決めない)。
//       比べる形 = 「逃げる割合」f: 面で弾性に返した後、重心の速さを √(1 − f) 倍(運動のエネルギーの割合 f が外へ —— 行き着く所は 0)。
//       どちらも、外へ出たエネルギー Q_out を帳簿に積む(E(t) + Q_out(t) = E(0) の残りを数える)。分子の回転は、気体どうしの返しを通してだけ減る —— 「熱が外へ逃げると、スピンが減るか」を数える。
//   (6) 分子の中の 2 つの粒も同じ釣り合いで結ぶ列(lib-2 —— 比べる列 —— 長さを固定する条件を外す): 粒 1 つ 1 つ(質量 1)に自転 s(I_p 0.1 の宣言)。粒どうしの引き合い ε/r²(U = −ε(1/r − 1/r_c)・r_c 4)。
//       近づけない距離 σ_ij = σ₀ × clamp((ē_s ÷ E_ref)^p, 0.5, 2.5)・ē_s = (E_s,i + E_s,j)/2・E_s = ½ I_p abs(s)²(**スピン = 粒の自転に読む列**)。
//       自転と運動のやり取り(宣言): 返しを「完全に粗い球」の形にする —— 接する点(各々 σ_ij/2 の腕)の相対の速さの法線の分も接線の分も、向きを反す(法線 J_n = −2 g_n ÷ (2/m)・
//       接線 j_t = −2 g_t ÷ K_t・K_t = 2/m + 2 (σ/2)² ÷ I_p)。エネルギー・運動量・角運動量(軌道 + 自転)は返しごとに丁度保たれる。σ が状態に依る所は (1′) と同じく詳しい釣り合いを持たない(p > 0)。
//       結び付いた粒の対: ½ μ abs(v_j − v_i)² + U_ij < 0(μ = 1/2)。集まり = つながりの成分。f_2 = 大きさ 2 の集まりに居る粒の割合(「分子」)・f_b = 大きさ ≥ 2。
//       結ばれた対の粒の間の距離 r の平均と幅(標準偏差)—— 「定数に近い」かを数える。
export const LIB_VERSION = 'w358d-balance-lib-2';   // lib-2: 粒の箱 simAtom(6)と零試験 d6 を足した —— B・U・C・K・BH の正本は lib-1 で作った(その口は変えていない)
import * as Li from './lib-w358i-diatom.mjs';
import * as H from './lib-w358h-diatom2.mjs';

export const DECL = Object.freeze({ h: 0.01, d: 0.6, sig0: 1.0, Eref: 1.0, sLo: 0.5, sHi: 2.5, rc: 4, aw: 0.5, thEvery: 100 });
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mkRnd = (seed) => { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-300)) * Math.cos(2 * Math.PI * rnd()); return { rnd, gauss }; };

/** 釣り合いの列の σ(sbar = √((ω_A² + ω_B²)/2) —— collide2 の sMode 'rms' と同じ量。ē = ½ I sbar²) */
export function balSigma(p, I, o = {}) {
  const c = Object.assign({ sig0: DECL.sig0, Eref: DECL.Eref, sLo: DECL.sLo, sHi: DECL.sHi }, o);
  if (!(p > 0)) return { sigma: () => c.sig0, Dmax: c.sig0 * 1.0000001, p: 0 };
  return { sigma: (sbar) => { const e = 0.5 * I * sbar * sbar / c.Eref; let f = Math.pow(e, p); if (f < c.sLo) f = c.sLo; else if (f > c.sHi) f = c.sHi; return c.sig0 * f; }, Dmax: c.sig0 * c.sHi * 1.0000001, p, sLo: c.sLo, sHi: c.sHi, sig0: c.sig0 };
}

/**
 * 端の粒どうしの返し —— 第 9 ラウンドの collide2(gMode 'contact')と同じ式・同じ順。足した口: sMode 'rms'(ē)・摩擦熱 eta・返しの σ の帳簿(acc.sSum・acc.nLo・acc.nHi)。
 * eta 0・sigma 定数で collide2 と bit で同じ(零試験 d0)。
 */
export function collideB(S, o, acc) {
  const { N, R, V: Vv, n, w, d } = S, h2 = 0.5 * d, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const Dmax = o.Dmax, cut2 = (Dmax + d) * (Dmax + d), M = S.M, I = S.I, eta = o.eta || 0, sg = o.sg;
  const wm = new Float64Array(N); for (let i = 0; i < N; i++) wm[i] = Math.hypot(w[3 * i], w[3 * i + 1], w[3 * i + 2]);
  const pairs = H.cellPairs(R, N, per, Dmax + d), nP = pairs.length;
  for (let p = 0; p < nP; p++) {
    const A = Math.floor(pairs[p] / N), B = pairs[p] - A * N;
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cut2) continue;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const ra = [sa * h2 * n[3 * A], sa * h2 * n[3 * A + 1], sa * h2 * n[3 * A + 2]], rb = [sb * h2 * n[3 * B], sb * h2 * n[3 * B + 1], sb * h2 * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2), sbar = Math.sqrt(0.5 * (wm[A] * wm[A] + wm[B] * wm[B])), sgv = o.sigma(sbar, 0);
      if (!(r < sgv)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / M, kB = 1 / M; { const ca = cr(ra, [ex, ey, ez]), cb = cr(rb, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I; kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
      const k = kA + kB, gn = gr / r, J = -2 * gn / k;
      const E0 = o.accE ? ePair(S, A, B) : 0;
      Vv[3 * A] -= J * ex / M; Vv[3 * A + 1] -= J * ey / M; Vv[3 * A + 2] -= J * ez / M;
      Vv[3 * B] += J * ex / M; Vv[3 * B + 1] += J * ey / M; Vv[3 * B + 2] += J * ez / M;
      w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I;
      w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / I; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / I; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / I;
      if (eta > 0) acc.fricE += fricPair(S, A, B, ra, rb, [ex, ey, ez], eta);
      wm[A] = Math.hypot(w[3 * A], w[3 * A + 1], w[3 * A + 2]); wm[B] = Math.hypot(w[3 * B], w[3 * B + 1], w[3 * B + 2]);
      if (o.accE) { const e1 = ePair(S, A, B); acc.dEmax = Math.max(acc.dEmax || 0, Math.abs(e1 - E0) / E0); }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
      if (acc.sSum !== undefined) { acc.sSum += sgv; if (sg && sg.p > 0) { if (sgv <= sg.sig0 * sg.sLo) acc.nLo++; else if (sgv >= sg.sig0 * sg.sHi) acc.nHi++; } }
    }
  }
}
function ePair(S, A, B) { let e = 0; for (const X of [A, B]) for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * X + a] ** 2 + 0.5 * S.I * S.w[3 * X + a] ** 2; return e; }
const Kq = (S, ra, j) => { const jj = j[0] * j[0] + j[1] * j[1] + j[2] * j[2], rr = ra[0] * ra[0] + ra[1] * ra[1] + ra[2] * ra[2], rj = ra[0] * j[0] + ra[1] * j[1] + ra[2] * j[2]; return jj / S.M + (rr * jj - rj * rj) / S.I; };
function impulse(S, A, ra, j) { const c = cr(ra, j); for (let a = 0; a < 3; a++) { S.V[3 * A + a] += j[a] / S.M; S.w[3 * A + a] += c[a] / S.I; } }
function addRot(S, A, dE, ax) {   // 分子 A の回転のエネルギーを丁度 dE 増やす(向きは保つ —— 0 なら ax の向き〔⊥ n̂ へ射影〕)
  const i = 3 * A, I = S.I, m2 = S.w[i] ** 2 + S.w[i + 1] ** 2 + S.w[i + 2] ** 2, t2 = m2 + 2 * dE / I;
  if (m2 > 0) { const f = Math.sqrt(t2 / m2); for (let a = 0; a < 3; a++) S.w[i + a] *= f; return; }
  const nn = [S.n[i], S.n[i + 1], S.n[i + 2]], pr = ax[0] * nn[0] + ax[1] * nn[1] + ax[2] * nn[2], b = [ax[0] - pr * nn[0], ax[1] - pr * nn[1], ax[2] - pr * nn[2]], bl = Math.hypot(...b) || 1;
  for (let a = 0; a < 3; a++) S.w[i + a] = Math.sqrt(t2) * b[a] / bl; }
function uEnd(S, A, ra) { const c = cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra); return [S.V[3 * A] + c[0], S.V[3 * A + 1] + c[1], S.V[3 * A + 2] + c[2]]; }
/** 摩擦熱の口(気体どうし): 戻り ΔE_f(運動 → 分子の回転へ移した分) */
function fricPair(S, A, B, ra, rb, e, eta) {
  const ua = uEnd(S, A, ra), ub = uEnd(S, B, rb), g = [ub[0] - ua[0], ub[1] - ua[1], ub[2] - ua[2]], gn = g[0] * e[0] + g[1] * e[1] + g[2] * e[2];
  const gt = [g[0] - gn * e[0], g[1] - gn * e[1], g[2] - gn * e[2]], gl = Math.hypot(...gt); if (!(gl > 1e-12)) return 0;
  const t = [gt[0] / gl, gt[1] / gl, gt[2] / gl], Kt = Kq(S, ra, t) + Kq(S, rb, t), j = eta * gl / Kt, dE = j * gl - 0.5 * Kt * j * j;
  impulse(S, A, ra, [j * t[0], j * t[1], j * t[2]]); impulse(S, B, rb, [-j * t[0], -j * t[1], -j * t[2]]);
  const ax = cr(e, t); addRot(S, A, 0.5 * dE, ax); addRot(S, B, 0.5 * dE, ax); return dE; }

/** 引き合い(H.attract と同じ式・同じ順 —— 軸ごとの周期〔x を面で閉じた箱のため〕)。per 全部が同じ L なら H.attract と bit で同じ(零試験 d0) */
export function attractP(S, eps, rc, per, F, Tq) {
  const { N, R, n, d } = S, h2 = 0.5 * d, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); Tq.fill(0);
  let U = 0, vir = 0; const rc2 = rc * rc, irc = 1 / rc;
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > (rc + d) * (rc + d)) continue;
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
function kick(S, F, Tq, hh) { const { N, M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; S.w[i] += hh * Tq[i] / I; } }

/** 結び付いた分子と集まり((2) の定義)。戻り: { fb, Sw, Smax, nClus, nn, rb, nB, ErB, ErF(結び付いた / 離れた分子の回転のエネルギーの平均), TB, TF } */
export function clusters(S, eps, rc, per) {
  const { N, R, n, d, V, w, M, I } = S, h2 = 0.5 * d, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)), irc = 1 / rc, rc2 = rc * rc;
  const par = new Int32Array(N); for (let i = 0; i < N; i++) par[i] = i; const fd = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
  const nn = new Float64Array(N).fill(Infinity); let rbS = 0, nB = 0;
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    let U = 0, rmin = Infinity;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const dx = Dx + sb * h2 * n[3 * B] - sa * h2 * n[3 * A], dy = Dy + sb * h2 * n[3 * B + 1] - sa * h2 * n[3 * A + 1], dz = Dz + sb * h2 * n[3 * B + 2] - sa * h2 * n[3 * A + 2], r2 = dx * dx + dy * dy + dz * dz;
      if (r2 < rmin) rmin = r2; if (r2 < rc2 && r2 > 0) U += -eps * (1 / Math.sqrt(r2) - irc); }
    rmin = Math.sqrt(rmin); if (rmin < nn[A]) nn[A] = rmin; if (rmin < nn[B]) nn[B] = rmin;
    if (!(U < 0)) continue;
    const mu = M / 2, Er = 0.5 * mu * ((V[3 * B] - V[3 * A]) ** 2 + (V[3 * B + 1] - V[3 * A + 1]) ** 2 + (V[3 * B + 2] - V[3 * A + 2]) ** 2);
    if (Er + U < 0) { nB++; rbS += rmin; const a = fd(A), b = fd(B); if (a !== b) par[a] = b; }
  }
  const sz = new Int32Array(N); for (let i = 0; i < N; i++) sz[fd(i)]++;
  let inC = 0, s2 = 0, smax = 0, nC = 0; for (let i = 0; i < N; i++) if (sz[i] > 0) { s2 += sz[i] * sz[i]; if (sz[i] > smax) smax = sz[i]; if (sz[i] >= 2) { inC += sz[i]; nC++; } }
  let eB = 0, eF = 0, tB = 0, tF = 0, nBm = 0; for (let i = 0; i < N; i++) { const er = 0.5 * I * (w[3 * i] ** 2 + w[3 * i + 1] ** 2 + w[3 * i + 2] ** 2), et = 0.5 * M * (V[3 * i] ** 2 + V[3 * i + 1] ** 2 + V[3 * i + 2] ** 2); if (sz[fd(i)] >= 2) { eB += er; tB += et; nBm++; } else { eF += er; tF += et; } }
  let nnS = 0; for (let i = 0; i < N; i++) nnS += nn[i];
  return { fb: inC / N, Sw: s2 / N, Smax: smax, nClus: nC, nn: nnS / N, rb: nB ? rbS / nB : null, nB, ErB: nBm ? eB / nBm : null, ErF: N - nBm ? eF / (N - nBm) : null, TB: nBm ? 2 * tB / (3 * nBm) : null, TF: N - nBm ? 2 * tF / (3 * (N - nBm)) : null };
}

/**
 * 釣り合いの列の箱。cfg:
 *   N, n, d, p, sig0, Eref, sLo, sHi, eps, rc, T(並進の温度の物差し), Tr(回転の物差し), k(種), steps, warm(窓の始め), dt, every(時間の列), meas(集まりを数える步の間), thUntil(掛け直しの終わりの步 —— 0 で掛け直さない),
 *   geom: 'box'(周期)| 'slab'(x を面で閉じる・y z 周期 —— L は y z の一辺), L, eta(摩擦熱 —— 気体どうし), etaW(面との摩擦熱),
 *   move: { v, from, to }(右の面の速さ —— 步で), wall: 'elastic' | 'temp'(壁の温度 Tw)| 'frac'(逃げる割合 f)
 * 戻り: 窓の平均(T・E_rot・分け前・U/N・Z・f_b・S_w・S_max・r_nn・r_b ほか)・時間の列・帳簿
 */
export function simBal(cfg) {
  const c = Object.assign({ N: 64, n: 0.02, d: DECL.d, p: 0, sig0: DECL.sig0, Eref: DECL.Eref, sLo: DECL.sLo, sHi: DECL.sHi, eps: 0.1, rc: DECL.rc, T: 1, Tr: null, k: 0, steps: 30000, warm: 15000, dt: DECL.h, every: 100, meas: 100, thUntil: 0,
    geom: 'box', L: 8, eta: 0, etaW: 0, move: null, wall: 'elastic', Tw: 0.2, f: 0.1, aw: DECL.aw, accE: false }, cfg);
  const N = c.N, slab = c.geom === 'slab', L = slab ? c.L : Math.cbrt(N / c.n), Lx0 = slab ? N / (c.n * c.L * c.L) : L, h2 = 0.5 * c.d, dt = c.dt;
  const S = Li.makeState(N, L, { d: c.d, T: c.T, Tr: c.Tr == null ? c.T : c.Tr, k: c.k, Lx: slab ? Lx0 : null, margin: slab ? c.aw + h2 : 0 });
  const per = slab ? [Infinity, L, L] : [L, L, L], sg = balSigma(c.p, S.I, c), wl = { X: 0 }, wr = { X: Lx0, v: 0 };
  const acc = { nColl: 0, vir: 0, sSum: 0, nLo: 0, nHi: 0, fricE: 0, dEmax: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  let fr = useF ? attractP(S, c.eps, c.rc, per, F, Tq) : { U: 0, vir: 0 };
  const wrnd = mkRnd(271828 + 31 * c.k);
  let Wmov = 0, Qout = 0, Wfric = 0, nWall = 0, impR = 0, impL = 0;
  const Ekin = () => { const e = Li.energies(S); return e.et + e.er; };
  const hitWall = (A, ra, sx, vw) => {   // sx = +1: 左の面(気体は +x 側)/ −1: 右の面。端の粒の x の速さ(面の枠)が面へ向くとき返す
    const u = uEnd(S, A, ra), un = -(u[0] - vw) * sx; if (!(un > 0)) return;
    const e0 = (c.wall !== 'elastic' || vw !== 0) ? Ekin1(A) : 0;
    const ca = cr(ra, [sx, 0, 0]), k = 1 / S.M + (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / S.I, J = 2 * un / k;
    impulse(S, A, ra, [sx * J, 0, 0]); nWall++; if (sx > 0) impL += J; else impR += J;
    if (c.etaW > 0) { const u2 = uEnd(S, A, ra), gt = [0, u2[1], u2[2]], gl = Math.hypot(...gt);
      if (gl > 1e-12) { const t = [0, gt[1] / gl, gt[2] / gl], Kt = Kq(S, ra, t), j = c.etaW * gl / Kt, dE = j * gl - 0.5 * Kt * j * j; impulse(S, A, ra, [0, -j * t[1], -j * t[2]]); addRot(S, A, dE, cr([sx, 0, 0], t)); Wfric += dE; } }
    if (vw !== 0) Wmov += Ekin1(A) - e0;
    if (c.wall === 'temp') { const e1 = Ekin1(A), s = Math.sqrt(c.Tw / S.M); S.V[3 * A] = sx * s * Math.sqrt(-2 * Math.log(wrnd.rnd() + 1e-300)); S.V[3 * A + 1] = s * wrnd.gauss(); S.V[3 * A + 2] = s * wrnd.gauss(); Qout += e1 - Ekin1(A); }
    else if (c.wall === 'frac') { const e1 = Ekin1(A), f = Math.sqrt(1 - c.f); for (let a = 0; a < 3; a++) S.V[3 * A + a] *= f; Qout += e1 - Ekin1(A); }
  };
  const Ekin1 = (A) => { let e = 0; for (let a = 0; a < 3; a++) e += 0.5 * S.M * S.V[3 * A + a] ** 2 + 0.5 * S.I * S.w[3 * A + a] ** 2; return e; };
  const walls = () => { for (let A = 0; A < N; A++) for (let sa = -1; sa <= 1; sa += 2) { const ra = [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]], xa = S.R[3 * A] + ra[0];
    if (xa < wl.X + c.aw) hitWall(A, ra, +1, 0); else if (xa > wr.X - c.aw) hitWall(A, ra, -1, wr.v); } };
  let E0 = Ekin() + fr.U, dEmax = 0; const tr = [];
  const sum = { T: 0, Er: 0, U: 0, Fv: 0, fb: 0, Sw: 0, Smax: 0, nn: 0, rb: 0, nrb: 0, ErB: 0, nErB: 0, ErF: 0, nErF: 0, TB: 0, TF: 0, n: 0, nm: 0 };
  let vir0 = 0, t0 = 0, nC0 = 0, s0 = 0, imp0 = [0, 0];
  for (let st = 0; st <= c.steps; st++) {
    const meas = st % c.meas === 0, rec = st % c.every === 0;
    let cl = null; if (meas && (rec || st >= c.warm) && c.eps > 0) cl = clusters(S, c.eps, c.rc, per);
    if (rec) { const e = Li.energies(S); tr.push([+(st * dt).toFixed(4), e.T, e.Er, fr.U / N, cl ? cl.fb : null, cl ? cl.Sw : null, cl ? cl.Smax : null, cl ? cl.nn : null, slab ? wr.X : L, Wmov, Qout, Wfric]); dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0 + Qout - Wmov) / Math.abs(E0)); }
    if (c.thUntil > 0 && st === c.thUntil) { E0 = Ekin() + fr.U + Qout - Wmov; dEmax = 0; }   // 掛け直しの後から帳簿を取る
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; s0 = acc.sSum; imp0 = [impL, impR]; }
    if (st >= c.warm && st % 10 === 0) { const e = Li.energies(S); sum.T += e.T; sum.Er += e.Er; sum.U += fr.U; sum.Fv += fr.vir; sum.n++; }
    if (cl && st >= c.warm) { sum.fb += cl.fb; sum.Sw += cl.Sw; sum.Smax += cl.Smax; sum.nn += cl.nn; if (cl.rb != null) { sum.rb += cl.rb; sum.nrb++; } if (cl.ErB != null) { sum.ErB += cl.ErB; sum.TB += cl.TB; sum.nErB++; } if (cl.ErF != null) { sum.ErF += cl.ErF; sum.TF += cl.TF; sum.nErF++; } sum.nm++; }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % DECL.thEvery === 0 && st > 0) { const e = Li.energies(S), f = Math.sqrt(c.T / e.T); for (let i = 0; i < 3 * N; i++) { S.V[i] *= f; S.w[i] *= f; } }
    if (c.move) wr.v = (st >= c.move.from && st < c.move.to) ? c.move.v : 0;
    if (useF) kick(S, F, Tq, 0.5 * dt);
    if (c.eps > 0) { Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); collideB(S, { sigma: sg.sigma, sg, Dmax: sg.Dmax, per, eta: c.eta, accE: c.accE }, acc); if (slab) walls(); Li.freeMove(S, 0.5 * dt); Li.wrap(S, per); }
    else { Li.freeMove(S, dt); Li.wrap(S, per); collideB(S, { sigma: sg.sigma, sg, Dmax: sg.Dmax, per, eta: c.eta, accE: c.accE }, acc); if (slab) walls(); }
    wr.X += dt * wr.v;
    if (useF) { fr = attractP(S, c.eps, c.rc, per, F, Tq); kick(S, F, Tq, 0.5 * dt); }
  }
  const e1 = Li.energies(S), nw = sum.n, Tm = sum.T / nw, Erm = sum.Er / nw, V = slab ? wr.X * L * L : L * L * L, tw = c.steps * dt - t0, nNow = N / V;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), P = Pkin + Pcol + Patt, nZ = slab ? nNow : c.n;
  const Pwall = slab ? [(impL - imp0[0]) / (L * L * tw), (impR - imp0[1]) / (L * L * tw)] : null, nm = sum.nm || 1;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  return { N, n: c.n, nNow, L, Lx: slab ? wr.X : L, geom: c.geom, p: c.p, eps: c.eps, rc: c.rc, eta: c.eta, etaW: c.etaW, wall: c.wall, T0: c.T, T: Tm, Er: Erm, ratio: Erm / (1.5 * Tm), ErT: Erm / Tm, Um: sum.U / nw / N,
    P, Pkin, Pcol, Patt, Z: P / (nZ * Tm), Zcol: Pcol / (nZ * Tm), Zatt: Patt / (nZ * Tm), Pwall, Zwall: Pwall ? Pwall.map((q) => q / (nNow * Tm)) : null,
    fb: c.eps > 0 ? sum.fb / nm : null, Sw: c.eps > 0 ? sum.Sw / nm : null, Smax: c.eps > 0 ? sum.Smax / nm : null, nn: c.eps > 0 ? sum.nn / nm : null, rb: sum.nrb ? sum.rb / sum.nrb : null,
    ErB: sum.nErB ? sum.ErB / sum.nErB : null, ErF: sum.nErF ? sum.ErF / sum.nErF : null, TB: sum.nErB ? sum.TB / sum.nErB : null, TF: sum.nErF ? sum.TF / sum.nErF : null,
    sigMean: (acc.nColl - nC0) > 0 ? (acc.sSum - s0) / (acc.nColl - nC0) : null, fLo: acc.nColl ? acc.nLo / acc.nColl : 0, fHi: acc.nColl ? acc.nHi / acc.nColl : 0,
    nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw), fricE: acc.fricE, Wmov, Qout, Wfric, nWall,
    eRel: (e1.et + e1.er + fr.U - E0 + Qout - Wmov) / Math.abs(E0), dEmax: Math.max(dEmax, acc.dEmax || 0), mom: S.M * Math.hypot(px, py, pz), track: tr };
}

/* ───────── (6) 粒の箱(lib-2)───────── */
export function simAtom(cfg) {
  const c = Object.assign({ N: 128, n: 0.02, p: 0, sig0: DECL.sig0, Eref: DECL.Eref, sLo: DECL.sLo, sHi: DECL.sHi, eps: 0.5, rc: DECL.rc, Ip: 0.1, T: 1, k: 0, steps: 30000, warm: 15000, dt: DECL.h, every: 500, meas: 100, thUntil: 0, accE: false }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), per = [L, L, L], iL = 1 / L, dt = c.dt, Ip = c.Ip, { rnd, gauss } = mkRnd(358410 + 7919 * c.k + N);
  const R = new Float64Array(3 * N), V = new Float64Array(3 * N), Sp = new Float64Array(3 * N), F = new Float64Array(3 * N);
  const ng = Math.ceil(Math.cbrt(N)), hg = L / ng; for (let q = 0; q < N; q++) { const ix = q % ng, iy = Math.floor(q / ng) % ng, iz = Math.floor(q / (ng * ng)); R[3 * q] = (ix + 0.5) * hg + (rnd() - 0.5) * 0.1 * hg; R[3 * q + 1] = (iy + 0.5) * hg + (rnd() - 0.5) * 0.1 * hg; R[3 * q + 2] = (iz + 0.5) * hg + (rnd() - 0.5) * 0.1 * hg; }
  for (let i = 0; i < 3 * N; i++) { V[i] = Math.sqrt(c.T) * gauss(); Sp[i] = Math.sqrt(c.T / Ip) * gauss(); }
  { const m = [0, 0, 0]; for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) m[a] += V[3 * i + a] / N; for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) V[3 * i + a] -= m[a]; }
  const sgf = (i, j) => { if (!(c.p > 0)) return c.sig0; const e = 0.25 * Ip * (Sp[3 * i] ** 2 + Sp[3 * i + 1] ** 2 + Sp[3 * i + 2] ** 2 + Sp[3 * j] ** 2 + Sp[3 * j + 1] ** 2 + Sp[3 * j + 2] ** 2) / c.Eref; let f = Math.pow(e, c.p); if (f < c.sLo) f = c.sLo; else if (f > c.sHi) f = c.sHi; return c.sig0 * f; };
  const Dmax = c.p > 0 ? c.sig0 * c.sHi * 1.0000001 : c.sig0 * 1.0000001, rc2 = c.rc * c.rc, irc = 1 / c.rc;
  const md = (D) => D - L * Math.round(D * iL);
  const force = () => { F.fill(0); let U = 0, vir = 0; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = md(R[3 * j] - R[3 * i]), dy = md(R[3 * j + 1] - R[3 * i + 1]), dz = md(R[3 * j + 2] - R[3 * i + 2]), r2 = dx * dx + dy * dy + dz * dz;
    if (!(r2 < rc2) || !(r2 > 0)) continue; const r = Math.sqrt(r2), f = c.eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r; U += -c.eps * (1 / r - irc); vir += dx * fx + dy * fy + dz * fz; F[3 * j] += fx; F[3 * j + 1] += fy; F[3 * j + 2] += fz; F[3 * i] -= fx; F[3 * i + 1] -= fy; F[3 * i + 2] -= fz; } return { U, vir }; };
  const acc = { nColl: 0, vir: 0, sSum: 0, nLo: 0, dEmax: 0 };
  const collide = () => { const pairs = H.cellPairs(R, N, per, Dmax), nP = pairs.length;
    for (let q = 0; q < nP; q++) { const i = Math.floor(pairs[q] / N), j = pairs[q] - i * N, dx = md(R[3 * j] - R[3 * i]), dy = md(R[3 * j + 1] - R[3 * i + 1]), dz = md(R[3 * j + 2] - R[3 * i + 2]), r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue; const r = Math.sqrt(r2), sg = sgf(i, j); if (!(r < sg)) continue;
      const e = [dx / r, dy / r, dz / r], a = 0.5 * sg, si = [Sp[3 * i], Sp[3 * i + 1], Sp[3 * i + 2]], sj = [Sp[3 * j], Sp[3 * j + 1], Sp[3 * j + 2]];
      const ci = cr(si, [a * e[0], a * e[1], a * e[2]]), cj = cr(sj, [-a * e[0], -a * e[1], -a * e[2]]);
      const g = [V[3 * j] + cj[0] - V[3 * i] - ci[0], V[3 * j + 1] + cj[1] - V[3 * i + 1] - ci[1], V[3 * j + 2] + cj[2] - V[3 * i + 2] - ci[2]], gn = g[0] * e[0] + g[1] * e[1] + g[2] * e[2];
      if (!(gn < 0)) continue;
      const E0 = c.accE ? eAt(i) + eAt(j) : 0, gt = [g[0] - gn * e[0], g[1] - gn * e[1], g[2] - gn * e[2]], Kt = 2 + 2 * a * a / Ip;
      const Jn = -2 * gn / 2, jt = [-2 * gt[0] / Kt, -2 * gt[1] / Kt, -2 * gt[2] / Kt];   // 粒 j が受ける力積 = Jn ê + jt・粒 i は逆
      const P = [Jn * e[0] + jt[0], Jn * e[1] + jt[1], Jn * e[2] + jt[2]], tq = cr([a * e[0], a * e[1], a * e[2]], jt);   // i の腕 a ê に −P → Δs_i = (a ê × −P)/I・j の腕 −a ê に +P → Δs_j = (−a ê × P)/I = (a ê × −P)/I
      for (let k = 0; k < 3; k++) { V[3 * i + k] -= P[k]; V[3 * j + k] += P[k]; Sp[3 * i + k] -= tq[k] / Ip; Sp[3 * j + k] -= tq[k] / Ip; }
      if (c.accE) { const E1 = eAt(i) + eAt(j); acc.dEmax = Math.max(acc.dEmax, Math.abs(E1 - E0) / E0); }
      acc.nColl++; acc.vir += (dx * e[0] + dy * e[1] + dz * e[2]) * Jn; acc.sSum += sg; if (c.p > 0 && sg <= c.sig0 * c.sLo) acc.nLo++; } };
  const eAt = (i) => 0.5 * (V[3 * i] ** 2 + V[3 * i + 1] ** 2 + V[3 * i + 2] ** 2) + 0.5 * Ip * (Sp[3 * i] ** 2 + Sp[3 * i + 1] ** 2 + Sp[3 * i + 2] ** 2);
  const en = () => { let et = 0, es = 0; for (let i = 0; i < 3 * N; i++) { et += 0.5 * V[i] * V[i]; es += 0.5 * Ip * Sp[i] * Sp[i]; } return { et, es, T: 2 * et / (3 * N), Es: es / N }; };
  const clus = () => { const par = new Int32Array(N); for (let i = 0; i < N; i++) par[i] = i; const fd = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; }; const rs = [];
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = md(R[3 * j] - R[3 * i]), dy = md(R[3 * j + 1] - R[3 * i + 1]), dz = md(R[3 * j + 2] - R[3 * i + 2]), r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc2)) continue;
      const r = Math.sqrt(r2), U = -c.eps * (1 / r - irc), Er = 0.25 * ((V[3 * j] - V[3 * i]) ** 2 + (V[3 * j + 1] - V[3 * i + 1]) ** 2 + (V[3 * j + 2] - V[3 * i + 2]) ** 2); if (Er + U < 0) { rs.push(r); const x = fd(i), y = fd(j); if (x !== y) par[x] = y; } }
    const sz = new Int32Array(N); for (let i = 0; i < N; i++) sz[fd(i)]++; let n2 = 0, nb = 0, s2 = 0, smax = 0; for (let i = 0; i < N; i++) if (sz[i] > 0) { s2 += sz[i] ** 2; smax = Math.max(smax, sz[i]); if (sz[i] === 2) n2 += 2; if (sz[i] >= 2) nb += sz[i]; }
    // 大きさ 2 の集まり(分子)の中の距離
    const r2s = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (fd(i) === fd(j) && sz[fd(i)] === 2) { r2s.push(Math.sqrt(md(R[3 * j] - R[3 * i]) ** 2 + md(R[3 * j + 1] - R[3 * i + 1]) ** 2 + md(R[3 * j + 2] - R[3 * i + 2]) ** 2)); }
    return { f2: n2 / N, fb: nb / N, Sw: s2 / N, Smax: smax, rB: rs, rM: r2s }; };
  let fr = force(); const kickA = (h) => { for (let i = 0; i < 3 * N; i++) V[i] += h * F[i]; };
  let E0 = (() => { const e = en(); return e.et + e.es + fr.U; })(), dEmax = 0; const tr = [], sum = { T: 0, Es: 0, U: 0, Fv: 0, n: 0, f2: 0, fb: 0, Sw: 0, Smax: 0, nm: 0 }, rB = [], rM = []; let vir0 = 0, t0 = 0, nC0 = 0, s0 = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (c.thUntil > 0 && st === c.thUntil) { const e = en(); E0 = e.et + e.es + fr.U; dEmax = 0; }
    if (st % c.every === 0) { const e = en(), cl = clus(); tr.push([+(st * dt).toFixed(3), e.T, e.Es, fr.U / N, cl.f2, cl.fb, cl.Smax]); if (!(c.thUntil > 0 && st < c.thUntil)) dEmax = Math.max(dEmax, Math.abs(e.et + e.es + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * dt; nC0 = acc.nColl; s0 = acc.sSum; }
    if (st >= c.warm && st % 10 === 0) { const e = en(); sum.T += e.T; sum.Es += e.Es; sum.U += fr.U; sum.Fv += fr.vir; sum.n++; }
    if (st >= c.warm && st % c.meas === 0) { const cl = clus(); sum.f2 += cl.f2; sum.fb += cl.fb; sum.Sw += cl.Sw; sum.Smax += cl.Smax; sum.nm++; rB.push(...cl.rB); rM.push(...cl.rM); }
    if (st === c.steps) break;
    if (c.thUntil > 0 && st < c.thUntil && st % DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T); for (let i = 0; i < 3 * N; i++) { V[i] *= f; Sp[i] *= f; } }
    kickA(0.5 * dt); for (let i = 0; i < 3 * N; i++) R[i] += 0.5 * dt * V[i]; for (let i = 0; i < 3 * N; i++) R[i] -= L * Math.floor(R[i] / L);
    collide(); for (let i = 0; i < 3 * N; i++) R[i] += 0.5 * dt * V[i]; for (let i = 0; i < 3 * N; i++) R[i] -= L * Math.floor(R[i] / L);
    fr = force(); kickA(0.5 * dt);
  }
  const ms = (a) => { if (!a.length) return { m: null, sd: null, n: 0 }; const m = a.reduce((s, x) => s + x, 0) / a.length; return { m, sd: Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length), n: a.length }; };
  const nw = sum.n, Tm = sum.T / nw, Esm = sum.Es / nw, Vb = L ** 3, tw = c.steps * dt - t0, P = N * Tm / Vb + (acc.vir - vir0) / (3 * Vb * tw) + sum.Fv / nw / (3 * Vb), e1 = en();
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += V[3 * i]; py += V[3 * i + 1]; pz += V[3 * i + 2]; }
  return { N, n: c.n, p: c.p, eps: c.eps, T0: c.T, T: Tm, Es: Esm, spinRatio: Esm / (1.5 * Tm), Um: sum.U / nw / N, Z: P / (c.n * Tm), f2: sum.f2 / sum.nm, fb: sum.fb / sum.nm, Sw: sum.Sw / sum.nm, Smax: sum.Smax / sum.nm,
    rBound: ms(rB), rMol: ms(rM), sigMean: acc.nColl - nC0 ? (acc.sSum - s0) / (acc.nColl - nC0) : null, fLo: acc.nColl ? acc.nLo / acc.nColl : 0, nColl: acc.nColl, eRel: (e1.et + e1.es + fr.U - E0) / Math.abs(E0), dEmax: Math.max(dEmax, acc.dEmax), mom: Math.hypot(px, py, pz), track: tr };
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // d0: collideB(p 0・η 0)は collide2 と bit で同じ・attractP(全部周期)は H.attract と bit で同じ
  { const N = 64, n = 0.04, L = Math.cbrt(N / n), S1 = Li.makeState(N, L, { k: 3 }), S2 = Li.makeState(N, L, { k: 3 }), per = [L, L, L], sg = balSigma(0, S1.I), a1 = { nColl: 0, vir: 0 }, a2 = { nColl: 0, vir: 0, sSum: 0, nLo: 0, nHi: 0, fricE: 0 };
    for (let st = 0; st < 3000; st++) { Li.freeMove(S1, DECL.h); Li.wrap(S1, per); H.collide2(S1, { sigma: sg.sigma, Dmax: sg.Dmax, per, cell: true }, a1); Li.freeMove(S2, DECL.h); Li.wrap(S2, per); collideB(S2, { sigma: sg.sigma, Dmax: sg.Dmax, per }, a2); }
    let dv = 0; for (let i = 0; i < 3 * N; i++) dv = Math.max(dv, Math.abs(S1.V[i] - S2.V[i]), Math.abs(S1.w[i] - S2.w[i]));
    const F1 = new Float64Array(3 * N), T1 = new Float64Array(3 * N), F2 = new Float64Array(3 * N), T2 = new Float64Array(3 * N), u1 = H.attract(S1, 0.1, 4, per, F1, T1), u2 = attractP(S1, 0.1, 4, per, F2, T2);
    let df = 0; for (let i = 0; i < 3 * N; i++) df = Math.max(df, Math.abs(F1[i] - F2[i]), Math.abs(T1[i] - T2[i]));
    z.d0 = { what: 'collideB(p 0・η 0)と collide2 —— 3000 步の速さ・回転・返しの数・ビリアル/attractP と H.attract —— 力・トルク・U・ビリアル', dv, nColl: [a1.nColl, a2.nColl], df, U: [u1.U, u2.U], ok: dv === 0 && a1.nColl === a2.nColl && a1.vir === a2.vir && a1.nColl > 100 && df === 0 && u1.U === u2.U && u1.vir === u2.vir }; }
  // d1: simBal(p 0・掛け直しなし)は第 9・10 ラウンドの simBox2(ε 0.1・r_c 4)と bit で同じ(時間の列の T・E_rot・U・窓の Z)
  { const cfg = { N: 32, n: 0.02, eps: 0.1, T: 0.5, Tr: 0.5, k: 1, steps: 2000, warm: 1000, every: 100 };
    const a = H.simBox2(Object.assign({ sigKind: 'fixed', rcAbs: 4 }, cfg)), b = simBal(Object.assign({ p: 0, rc: 4, meas: 100 }, cfg));
    const same = JSON.stringify(a.track.map((q) => q.slice(0, 4))) === JSON.stringify(b.track.map((q) => q.slice(0, 4)));
    z.d1 = { what: 'simBal(p 0)と simBox2(ε 0.1・r_c 4)—— 時間の列・T・E_rot・Z・返しの数', Z: [a.Z, b.Z], nColl: [a.nColl, b.nColl], ok: same && a.Z === b.Z && a.T === b.T && a.Er === b.Er && a.nColl === b.nColl && a.nColl > 20 }; }
  // d2: p 0.5 の返しごとのエネルギーの残りと運動量(引き合いなし —— 返しだけ)
  { const r = simBal({ N: 32, n: 0.04, eps: 0, p: 0.5, T: 1, k: 2, steps: 3000, warm: 1500, accE: true });
    z.d2 = { what: 'p 0.5(ε 0)—— 返しごとのエネルギー・運動量', eRel: r.eRel, dEmax: r.dEmax, mom: r.mom, nColl: r.nColl, ok: Math.abs(r.eRel) < 1e-12 && r.dEmax < 1e-12 && r.mom < 1e-12 && r.nColl > 50 }; }
  // d3: 摩擦熱の口 η 0.3(ε 0)—— エネルギー(返しごと)・運動量
  { const r = simBal({ N: 32, n: 0.04, eps: 0, p: 0.23, eta: 0.3, T: 1, k: 2, steps: 3000, warm: 1500, accE: true });
    z.d3 = { what: '摩擦熱 η 0.3(ε 0)—— 返しごとのエネルギー・運動量・抜けた分', eRel: r.eRel, dEmax: r.dEmax, mom: r.mom, fricE: r.fricE, ok: Math.abs(r.eRel) < 1e-12 && r.dEmax < 1e-12 && r.mom < 1e-12 && r.fricE > 0 }; }
  // d4: 面で閉じた箱(弾性の面・ε 0)—— エネルギー / 動く面の仕事の帳簿(E(t) − E(0) = W)
  { const r = simBal({ geom: 'slab', N: 32, n: 0.04, L: 6, eps: 0, p: 0.23, T: 1, k: 2, steps: 3000, warm: 2500, move: { v: -0.05, from: 500, to: 2500 }, etaW: 0.3 });
    z.d4 = { what: '面で閉じた箱(右の面を動かす・面の摩擦熱 η_w 0.3)—— E(t) − E(0) = W の帳簿', eRel: r.eRel, Wmov: r.Wmov, Wfric: r.Wfric, nWall: r.nWall, ok: Math.abs(r.eRel) < 1e-12 && r.Wmov > 0 && r.nWall > 50 }; }
  // d5: 冷やす壁(壁の温度)—— E(t) + Q_out(t) = E(0) の帳簿
  { const r = simBal({ geom: 'slab', N: 32, n: 0.04, L: 6, eps: 0, p: 0, T: 1, k: 2, steps: 3000, warm: 2500, wall: 'temp', Tw: 0.2 });
    z.d5 = { what: '冷やす壁(T_w 0.2)—— E + Q_out の帳簿', eRel: r.eRel, Qout: r.Qout, ok: Math.abs(r.eRel) < 1e-12 && r.Qout > 0 }; }
  // d6: 粒の箱(完全に粗い球・p 0.5・ε 0)—— 返しごとのエネルギー・運動量
  { const r = simAtom({ N: 64, n: 0.05, eps: 0, p: 0.5, T: 1, k: 2, steps: 3000, warm: 1500, accE: true });
    z.d6 = { what: '粒の箱(完全に粗い球・p 0.5・ε 0)—— 返しごとのエネルギー・運動量', eRel: r.eRel, dEmax: r.dEmax, mom: r.mom, nColl: r.nColl, spinRatio: r.spinRatio, ok: Math.abs(r.eRel) < 1e-12 && r.dEmax < 1e-12 && r.mom < 1e-12 && r.nColl > 50 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
