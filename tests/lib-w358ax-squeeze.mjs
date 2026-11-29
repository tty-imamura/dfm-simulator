// 第359便ax(前倒し —— 論文 5 の探索の第 37 ラウンドの版): **熱の補足を、主の候補の箱で数える —— 圧縮の箱・熱を逃がす・仕事 → 回転の経路・圧力から読む温度と運動から読む温度**
// 注(2026-11-29): この lib の注の「主の候補」「並べる列」は、書いた時点の呼び名(「主の候補」= 鏡の形 —— 指数 0・冪 1/3)。原仮定者の回答(2026-11-29)で、気体の圧力の主の候補は、力の形(冪 12)に替わり、鏡の形は並べる列に成った。式と数の行は、書いた時点のまま。
//   原仮定者の文(2026-11-28・熱の補足)「「p_0*V_0=n*R*T_0」から、Vを1/2倍すると、pが2倍になる。実際は、両辺で圧縮の仕事量の「p_0*V_0/2=n*R*T_0/2」が増えて、pとTが上がる。
//     つまり、「(p_k*2)*(V_0/2)=n*R*T_k」「p_k=p_0*1.5」「T_k=T_0*1.5」になる。外部との熱交換でTが元に戻るとpも下がる。つまり、「(p_0*2)*(V_0/2)=n*R*T_0」になる。
//     このpがスピンで決まる時、外部からの仕事量で、スピンが上がる経路がある」
//   同「スピンからpの換算が、スピンからTの換算にも使われる。ただし、Tは「T=p*(V/n)/R」で密度の逆数に比例する(V/n)も影響する結果で有り、熱交換での平衡状態を示す指標である」
//   前の版の lib(tests/lib-w358av-line.mjs・tests/lib-w358as-spinT.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (B) 圧縮の箱: x の向きに 2 枚の壁(x = 0 は止まる・x = X_w(t) は動く)・y・z は周期(一辺 L₀ = (N ÷ n₀)^{1/3}・始め X_w = L₀)。
//     壁は重心に当たる(硬い・滑らか —— 二原子の回転には触れない。回転へは粒どうしの返しだけで渡る —— 置いた形)。
//     動く壁(速さ −v_w)に当たった粒: V_x' = 2(−v_w) − V_x(壁に対して弾む —— 壁の速さの分だけ速く返る)。壁が粒にした仕事 ΔW = ½M(V_x'² − V_x²) を足し上げる。
//     止まる壁: V_x' = −V_x(仕事 0)。壁に渡る力積 J = M |V_x − V_x'| を、2 枚の壁で足し上げる → p = ΣJ ÷ (2 L₀² t)(窓の内)。
//     段: ① 掛け直し(始めの thSteps 步 —— 100 步ごとに並進〔(H) は回転も別に〕を T₀ へ)② 熱を逃がさない落ち着き ③ 窓 0(V₀・p₀・T₀)
//         ④ 圧縮(X_w を L₀ → L₀/2 へ、一定の速さ v_w —— 熱を逃がさない: 掛け直しは切る)⑤ 落ち着き ⑥ 窓 1(V₀/2)
//         ⑦(heat を入れたとき)熱を通す壁: 2 枚の壁を温度 T₀ の拡散の壁にする(当たった粒の速さを、壁の温度の流れの分布から引き直す —— 法線はレイリー・接線はガウス)。
//            壁へ出た熱 Q = Σ(当たる前の並進の運動エネルギー − 当たった後)。時刻の列で T_kin が元へ戻る時間を読む ⑧ 窓 2。
//     帳簿: 箱のエネルギー E = 並進 + 回転 + 引き合いの位置のエネルギー。E(t) − E(0′) = W(t) − Q(t)(0′ = 掛け直しの終わり)—— 硬い球(引き合い 0)では丸めの内で等しい(零試験)。
// (T) 2 つの温度: T_kin = 2 E_並進 ÷ (3N)(運動から読む温度)・T_p = p × (V ÷ N)(壁の力積から読んだ p で —— 圧力から読む温度)。比 T_p ÷ T_kin = 圧縮因子。
//     (H) の回転 ÷ 並進 = E_rot ÷ (3/2 N T_kin)(つり合いで 2/3)。並べる列(s 1/3)では、決まりの中の「スピンの速さ」u_X を、箱の T_kin から uEvery 步ごとに引き直す(u_X ∝ T^s)。
//     主の候補(s 0)では u_X は温度に依らない(引き直しても同じ数)。熱としての回転と、決まりの中の u_X を、同じ量と決めつけない(列を分ける)。
// (F) 的(走行の前に固定 —— 物理化学の断熱の式の値・薄い側の極限): He(単原子・c_v 3/2)T 2^{2/3} = 1.587・p 2^{5/3} = 3.175・仕事 (3/2)(2^{2/3} − 1) = 0.881 p₀V₀
//     H₂(長さを固定した一対・c_v 5/2)T 2^{2/5} = 1.320・p 2^{7/5} = 2.639・仕事 (5/2)(2^{2/5} − 1) = 0.799 p₀V₀。熱を逃がした後: p 2 倍(× 押しの外れの比)。
//     概算の行(原仮定者の文の例の数 —— 仕組みを示す概算): 仕事 0.5 p₀V₀・T 1.5 倍・p 3.0 倍(並べる)。
//     押しの外れの 1 次(読み —— 式): p = nT(1 + B n)・e = c_v T − n T² B′ の断熱から d ln T ÷ d ln n = (1/c_v)[1 + n(B + T B′) + (n ÷ c_v)(2 T B′ + T² B″)]。
//     n₀ → 2n₀ で積むと ln(T_f ÷ T₀) ≈ [ln 2 + n₀(B + T B′) + (n₀ ÷ c_v)(2 T B′ + T² B″)] ÷ c_v(B は温度の幾何平均で —— 1 次の読み)。
//     硬い球: B = 2πσ³/3 一定 → T 倍率 2^{1/c_v} exp(B n₀ ÷ c_v)。p 倍率 = 2 × T 倍率 × (1 + 2Bn₀) ÷ (1 + Bn₀)。
// (T′) 比べの列(読み —— 低い揺れ): ビリアルの押し p_vir = [N T_kin + Σ_返し D·J ÷ t + ⟨Σ_対 D·F⟩] ÷ (3V)(x は壁の向き —— 壁に渡る力積の p とつり合いで等しい式の形)。主は壁の力積の p。
// (A) 引き合いは前の版の attractT と同じ式(1/r の引き合い・r_c で 0 へずらす)を、格子で対を集める形で(attractC)—— 力と U が前の版の全対の形と 1e-12 の内(零試験)。
// (X) 返しは前の版の collideT の写し(テンソルの帳簿を外しただけ —— 運動は同じ式・同じ順)。周期の箱(壁なし・全対の引き合い)では、前の版の simViscF と時刻の列が bit で同じ(零試験)。
//   lib-2: 壁の返しを、自由な運動の半歩の所(返しと同じ所)へ移した(wallAt 'mid' —— 既定)。lib-1 の形(步の終わりで返す)は wallAt 'end' で残す。
//     訳: 步の終わりで返すと、引き合いの力の半分の蹴りが返しを跨いで、壁に当たるたびに F|v|h の向きのそろった増えが出た(引き合い 0 では出ない —— 硬い球の帳簿は 1e-15)。
//     半歩の所で返すと、その步の x の進みが打ち消し合い、ずれは h² の次数に下がる(周期の箱の帳簿の大きさへ —— 器の診断で確かめた)。
export const LIB_VERSION = 'w358ax-squeeze-lib-2';
import * as V from './lib-w358av-line.mjs';
import * as Lt from './lib-w358at-soft.mjs';
import * as S from './lib-w358as-spinT.mjs';
import * as H2 from './lib-w358h-diatom2.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';

export const TARGET = Object.freeze({
  M: { cv: 1.5, T: Math.pow(2, 2 / 3), p: Math.pow(2, 5 / 3), W: 1.5 * (Math.pow(2, 2 / 3) - 1) },
  H: { cv: 2.5, T: Math.pow(2, 2 / 5), p: Math.pow(2, 7 / 5), W: 2.5 * (Math.pow(2, 2 / 5) - 1) },
  approx: { T: 1.5, p: 3.0, W: 0.5 },
});
/** 押しの外れの 1 次の断熱(B(T) = 関数 —— 器の単位)。戻り: T 倍率・p 倍率・仕事 ÷ p₀V₀・p 倍率(熱を逃がした後) */
export function adiabat1(cv, n0, T0, Bf, fac = 2) {
  // 1 次の読みを、小さな刻みで積む(B・TB′・T²B″ は ln T の差で)
  const K = 400, dln = Math.log(fac) / K; let lnT = Math.log(T0), n = n0;
  const dB = (T) => { const h = 0.01, a = Bf(T * Math.exp(-h)), b = Bf(T), c = Bf(T * Math.exp(h)); return { B: b, TB1: (c - a) / (2 * h), TB2: (c - 2 * b + a) / (h * h) - (c - a) / (2 * h) }; };
  let W = 0, E0 = null;
  const eOf = (T, nn) => { const q = dB(T); return cv * T - nn * T * q.TB1; };   // T² B′ = T (T B′)
  E0 = eOf(T0, n0);
  for (let k = 0; k < K; k++) { const T = Math.exp(lnT), q = dB(T); const f = (1 + n * (q.B + q.TB1) + (n / cv) * (2 * q.TB1 + q.TB2)) / cv; lnT += f * dln; n *= Math.exp(dln); }
  const Tf = Math.exp(lnT), nf = n0 * fac, Z0 = 1 + Bf(T0) * n0, Zf = 1 + Bf(Tf) * nf;
  return { T: Tf / T0, p: fac * (Tf / T0) * Zf / Z0, W: (eOf(Tf, nf) - E0) / (T0 * Z0), pIso: fac * (1 + Bf(T0) * nf) / Z0, Z0, Zf };
}
/** ln T の 2 次で 3 点を通す B(T) */
export function Binterp(pts) { const x = pts.map((q) => Math.log(q[0])), y = pts.map((q) => q[1]);
  return (T) => { const t = Math.log(T); let s = 0; for (let i = 0; i < 3; i++) { let l = 1; for (let j = 0; j < 3; j++) if (j !== i) l *= (t - x[j]) / (x[i] - x[j]); s += l * y[i]; } return s; }; }

const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function pairU1(S0, A, B, Dx, Dy, Dz, eps, rc) {
  const isM = S0.ns === 1, hA = isM ? 0 : 0.5 * S0.d, hB = isM ? 0 : 0.5 * S0.d, n = S0.n; let U = 0;
  for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) { if ((isM && sa > 0) || (isM && sb > 0)) continue;
    const dx = Dx + sb * hB * n[3 * B] - sa * hA * n[3 * A], dy = Dy + sb * hB * n[3 * B + 1] - sa * hA * n[3 * A + 1], dz = Dz + sb * hB * n[3 * B + 2] - sa * hA * n[3 * A + 2], r = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (r < rc && r > 0) U += -eps * (1 / r - 1 / rc); }
  return U;
}
/** 返し —— 前の版の collideT の写し(テンソルの帳簿を外した)。acc: nColl・nEnc・sEnc・nBound */
export function collideW(S0, o, acc) {
  const { N, R, V: Vv, n, w } = S0, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const rule = o.rule, Dmax = o.Dmax, dH = S0.d, one = S0.ns === 1;
  const MA = S0.M, MB = S0.M, IA = S0.I, IB = S0.I, hA = one ? 0 : 0.5 * dH, hB = hA, tt = one ? 1 : 0;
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
          if (o.eps > 0) X += pairU1(S0, A, B, Dx, Dy, Dz, o.eps, o.rc);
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
    }
  }
  if (cm) for (const [kk, q] of o.mem) if (q.t !== o.stamp) o.mem.delete(kk);
}
/** 引き合い —— 前の版の attractT と同じ式。cell true で格子で対を集める(順が違う —— 和の丸めだけが違う)・false で全対(前の版と同じ順) */
export function attractC(S0, eps, rc, per, F, Tq, cell = true) {
  const { N, R, n, d } = S0, one = S0.ns === 1, h2 = 0.5 * d, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0)); F.fill(0); Tq.fill(0);
  let U = 0, vir = 0; const rc2 = rc * rc, irc = 1 / rc, cutC = (rc + d) * (rc + d);
  const body = (A, B) => {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cutC) return;
    if (one) { const r2 = Dx * Dx + Dy * Dy + Dz * Dz; if (!(r2 < rc2) || !(r2 > 0)) return;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * Dx / r, fy = -f * Dy / r, fz = -f * Dz / r;
      U += -eps * (1 / r - irc); vir += Dx * fx + Dy * fy + Dz * fz; F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz; return; }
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
  };
  if (cell) { const pairs = H2.cellPairs(R, N, per, rc + d); for (let p = 0; p < pairs.length; p++) { const A = Math.floor(pairs[p] / N); body(A, pairs[p] - A * N); } }
  else for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) body(A, B);
  return { U, vir };
}

/**
 * 圧縮の箱。cfg: kind('M'|'H')・N・n0・T(T₀)・rule('const'|'cmE')・sig0・eps・A・s・p・Ds・TB・d・dt・k(種)・
 *   walls(true で壁の箱・false で周期の箱 —— 零試験)・attrCell・thSteps・tRelax0・tW0・vw・fac(体積の倍 —— 既定 0.5)・tRelax1・tW1・heat(true で ⑦⑧)・tHeat・tW2・
 *   every(時刻の列の步)・uEvery(u_X の引き直しの步 —— 0 で引き直さない)・thSep
 */
export function simSqueeze(cfg) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.0125, T: 1, rule: 'const', sig0: 1, eps: 0, rc: P.RC, A: null, s: 0, p: 1, Ds: Q.DS, TB: 1, d: VW.DECL.d, dt: 0.01, k: 0, walls: true, attrCell: true,
    thSteps: 2000, tRelax0: 50, tW0: 500, vw: 0.02, fac: 0.5, tRelax1: 50, tW1: 500, heat: false, tHeat: 300, tW2: 500, every: 100, uEvery: 0, thSep: false, wallAt: 'mid', bound: 'top', gFloorF: 0.1, sLo: null, steps: null }, cfg);
  const N = c.N, L0 = Math.cbrt(N / c.n0), dt = c.dt, kind = c.kind;
  const S0 = VW.makeGas(kind, N, L0, c.walls ? { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: L0, margin: 0.5 } : { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S0.ns === 1, M = S0.M, per = c.walls ? [Infinity, L0, L0] : [L0, L0, L0];
  let u = S.uSpinS(kind, c.T, c.s, c.TB); const u0 = u;
  const A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, Dmax, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, gFloor: c.gFloorF * u, sigFn: null };
  const setSig = () => { co.sigFn = c.p === 1 && !c.forceP ? (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) : (ta, tb, g) => Lt.sigP(g, A, u, sLo, c.p, c.Ds); };
  setSig();
  const acc = { nColl: 0, nEnc: 0, sEnc: 0, nBound: 0, vir: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const attr = () => attractC(S0, c.eps, c.rc, per, F, Tq, c.attrCell);
  const kick = (hh) => { const { I } = S0; for (let i = 0; i < 3 * N; i++) { S0.V[i] += hh * F[i] / M; if (!one) S0.w[i] += hh * Tq[i] / S0.I; } };
  let fr = useF ? attr() : { U: 0, vir: 0 };
  const en = () => Li.energies(S0);
  // 段の步の数
  const nOf = (t) => Math.round(t / dt);
  const Xend = c.fac * L0, nComp = c.walls ? nOf((L0 - Xend) / c.vw) : 0;
  const ph = [['th', c.thSteps], ['relax0', nOf(c.tRelax0)], ['W0', nOf(c.tW0)], ['comp', nComp], ['relax1', nOf(c.tRelax1)], ['W1', nOf(c.tW1)]];
  if (c.heat) ph.push(['heat', nOf(c.tHeat)], ['W2', nOf(c.tW2)]);
  if (c.steps != null) { ph.length = 0; ph.push(['th', c.thSteps], ['run', c.steps - c.thSteps]); }
  let Xw = L0, vWall = 0, thermal = false;
  let Wsum = 0, Qsum = 0, Jsum = 0, nHit = 0, E0p = null;
  const rnd = Q.mkRnd(918273 + 104729 * c.k + N);
  const tr = [], win = {};
  const walls = () => {
    const R = S0.R, Vv = S0.V;
    for (let i = 0; i < N; i++) { const x = R[3 * i], vx = Vv[3 * i];
      if (x < 0 && vx < 0) { nHit++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vn - vx); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { Vv[3 * i] = -vx; Jsum += -2 * M * vx; } }
      else if (x > Xw && vx > vWall) { nHit++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = -sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vx - vn); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { const v1 = 2 * vWall - vx; Jsum += M * (vx - v1); Wsum += 0.5 * M * (v1 * v1 - vx * vx); Vv[3 * i] = v1; } }
    }
  };
  let st = 0, tNow = 0;
  const txOf = () => { let q = 0; for (let i = 0; i < N; i++) q += S0.V[3 * i] * S0.V[3 * i]; return M * q / N; };
  const Etot = () => { const e = en(); return e.et + e.er + fr.U; };
  for (const [name, nSt] of ph) {
    const isW = name[0] === 'W', w0 = { J: Jsum, hits: nHit, t: tNow, W: Wsum, Q: Qsum, vir: acc.vir };
    const sm = { T: 0, Er: 0, U: 0, E: 0, n: 0, Tx: 0, Fv: 0 };
    if (name === 'comp') vWall = -c.vw; else vWall = 0;
    if (name === 'heat') thermal = true;
    if (name === 'relax0' && E0p === null) { E0p = Etot(); Wsum = 0; Qsum = 0; }
    for (let j = 0; j < nSt; j++, st++) {
      if (st % c.every === 0) { const e = en(); tr.push([+tNow.toFixed(4), name, e.T, e.Er, fr.U / N, Xw, Wsum, Qsum, u / u0, txOf()]); }
      if (name === 'th' && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S0.V[i] *= f; if (!one) S0.w[i] *= fw; } }
      if (c.uEvery > 0 && st % c.uEvery === 0 && name !== 'th') { const e = en(); u = S.uSpinS(kind, e.T, c.s, c.TB); }
      if (useF) kick(0.5 * dt);
      Li.freeMove(S0, 0.5 * dt); Li.wrap(S0, per); co.stamp = st; collideW(S0, co, acc);
      if (c.walls && c.wallAt === 'mid') { const Xe = name === 'comp' && j === nSt - 1 ? Xend : Xw + vWall * dt; Xw = 0.5 * (Xw + Xe); walls(); Xw = Xe; }
      Li.freeMove(S0, 0.5 * dt); Li.wrap(S0, per);
      if (c.walls && c.wallAt === 'end') { Xw += vWall * dt; if (name === 'comp' && j === nSt - 1) Xw = Xend; walls(); }
      if (useF) { fr = attr(); kick(0.5 * dt); }
      tNow += dt;
      if (isW && st % 10 === 0) { const e = en(); sm.T += e.T; sm.Er += e.Er; sm.U += fr.U; sm.E += e.et + e.er + fr.U; sm.Tx += txOf(); sm.Fv += fr.vir; sm.n++; }
    }
    if (isW) { const tw = tNow - w0.t, Vol = Xw * L0 * L0, p = c.walls ? (Jsum - w0.J) / (2 * L0 * L0 * tw) : null, Tk = sm.T / sm.n;
      const pVir = N * Tk / Vol + (acc.vir - w0.vir) / (3 * Vol * tw) + sm.Fv / sm.n / (3 * Vol);
      win[name] = { t0: w0.t, tw, X: Xw, V: Vol, n: N / Vol, Tkin: Tk, pVir, Zvir: pVir * Vol / (N * Tk), Er: sm.Er / sm.n, rotRatio: one ? null : (sm.Er / sm.n) / (1.5 * Tk), U: sm.U / sm.n, E: sm.E / sm.n, TxRatio: sm.Tx / sm.n / Tk, p, Tp: p == null ? null : p * Vol / N, Z: p == null ? null : p * Vol / (N * Tk), hits: nHit - w0.hits }; }
  }
  const e1 = en(), E1 = e1.et + e1.er + fr.U;
  const ledger = E0p == null ? null : { dE: E1 - E0p, W: Wsum, Q: Qsum, rel: (E1 - E0p - (Wsum - Qsum)) / Math.abs(E0p) };
  return { kind, N, n0: c.n0, L0, T0: c.T, rule: c.rule, s: c.s, p: c.p, A, eps: c.eps, dt, vw: c.vw, k: c.k, u0, uEnd: u, phases: ph, win, ledger, nColl: acc.nColl, sigEncMean: acc.nEnc > 0 ? acc.sEnc / acc.nEnc : null, boundFrac: acc.nEnc > 0 ? acc.nBound / acc.nEnc : null, track: tr, E1 };
}
export { V as VLine };
