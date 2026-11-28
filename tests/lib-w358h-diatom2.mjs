// 第358便h(前倒し —— 探索の第 9 ラウンドの版): **二原子の箱の続き —— 「理想気体に近づいた」の線を合わせずに確かめる・芯の規則の外れの元・引き合いを足した箱の Z − 1・粒の自転**
//   第 8 ラウンドの lib(tests/lib-w358i-diatom.mjs —— 長さを固定した対・端の粒の返し・周期の箱・面で仕切った箱)を import して口を借り、本文は変えない。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//   原仮定者の回答(2026-11-27): 二原子分子の 2 つの粒を結ぶものは、当面、長さを固定した対。熱のやり取りの則に入れる慣性モーメントは、スピンどうしの伝達 = 源の側・摩擦熱 = 入れない。
//   原仮定者の指示(2026-11-27)「ある程度、理想気体に近づいたら、理想気体と実在気体との差に着目する」「気体は二原子分子が多い、つまり、天体なら連星が多い。理想気体も２原子分子を想定する」
//
// ■ 式の 1 枚(どれも「候補」の置き方):
//   (0) 返しの口は第 8 ラウンドと同じ(剛体の対の、端の粒での力積 J = −2 g_n ÷ k・k = Σ (1/M + abs(ρ × ê)² ÷ I))。
//       この版の collide2 は、候補の対を「箱の格子(一辺 ≥ 切りの長さ)」で集めて (A, B) の順に並べ直し、第 8 ラウンドの collide と同じ順で同じ式を回す(零試験 h1 で bit で同じ)。
//   (1) 気体の中の押しの式から出る、体積の比の冪(合わせない —— 状態の式だけから): 側ごとに押しが揃い P = n T Z(n)。
//       粒の数の冪 a ≡ ∂ln V/∂ln N(P・T 一定)= 1(どの状態の式でも —— 示量性)。温度の冪 b ≡ ∂ln V/∂ln T(P・N 一定)= 1 ÷ (1 + ∂ln Z/∂ln n)。
//       よって「b が 1 から 5% の内」⇔ ∂ln Z/∂ln n < 0.0526。a が 1 から外れるのは、壁と仕切りの面の層だけ(体積を V − 2 A δ に替えると戻る)。
//   (1c) 層の厚さ δ を走行の前に決める 2 つの形(どちらも、体積の比の当てはめとは別の量):
//       δ_geo(芯の距離と対の長さの式 —— 理想気体の極み): 分子の重心が面へ近づける最小の距離 x_min(y, z, 向き)の、面の上の位置と向きの平均。
//         端の粒 s = ± が面の点(格子 a × a・σ₀)と面そのもの(x ≥ 0)から返るので x_min = max_s [ h(y + s (d/2) n_y, z + s (d/2) n_z) − s (d/2) n_x ]・
//         h(y, z) = max_点 √(σ₀² − 横の距離²)(横の距離 < σ₀ の点)と 0 の大きい方。理想気体では、壁の近くの重心の数密度は、近づける所で一様・近づけない所で 0 なので、
//         数の上の体積は V − A Σ_面 ⟨x_min⟩ —— δ_geo = ⟨x_min⟩。
//       δ_prof(面の近くの密度の形 —— 別の走行): 仕切りの無い閉じた箱(止めた面 2 枚)の、面からの距離 x ごとの重心の数密度 ρ(x) から δ = ∫₀^{x_b} (1 − ρ(x) ÷ ρ_b) dx
//         (ρ_b = 面から 4〜7 の所の平均・x_b = 7)。Gibbs の余りの厚さ —— 側の数 N = ρ_b (V − 2 A δ) を定義で満たす。
//   (2) 芯の規則 (D-2) の切り分け(σ = A ln(D₀ ÷ σ)・A = κ s̄ ÷ (g B(ρ))): (i) g = abs(V_B − V_A)(重心の相対の速さ)/(ii) s̄ = √((abs(ω_A)² + abs(ω_B)²) ÷ 2)(回転のエネルギーの平方根で書く形)/
//       (iii) B・D₀ を、密度に依らない定数(n_ref 0.02 の値)に。足した列 (iv): g = abs(g_n)(返しの前後で大きさが保たれる唯一の速さ —— 式から先に書いた列)。
//       返しの前後で保たれるもの(式): 運動量・エネルギー(対の内のエネルギー ½ (M/2) abs(ΔV)² + E_rot,A + E_rot,B も)・原点のまわりの角運動量・abs(g_n)(符号だけ変わる)。
//       保たれないもの: abs(ΔV)・abs(ω_A)・abs(ω_B)・端の粒の相対の速さ abs(g)(接する点の速さの変わり −J [ê/M + (I⁻¹ (ρ × ê)) × ρ] は ê に平行でない)。
//       → σ が保たれない量に依ると、返す前の σ と、時を逆にした返しの σ が違い(詳しい釣り合いが崩れ)、等分配が保証されない。σ が abs(g_n) と定数だけに依れば、時を逆にした返しも同じ σ。
//   (3) 引き合い(違う分子の端の粒の間 —— 宣言): 力の大きさ ε ÷ r²(引き合う向き)・位置のエネルギー U = −ε (1/r − 1/r_c)(r < r_c・r_c = 箱の一辺の半分 —— 切る所で U が続く)。
//       近くは芯で返す((D-1) の σ₀)。積分: 半歩の蹴り(V += (h/2) F/M・ω += (h/2) τ/I・τ = Σ ρ × F ⊥ n̂)→ 自由な運動 → 芯の返し → 力 → 半歩の蹴り。
//       押し(周期・ビリアル): P = n T + [Σ_返し R_AB·J ê ÷ t + ⟨Σ_{A<B} R_AB·F_{B←A}⟩] ÷ (3 V)。帳簿: E = 並進 + 回転 + U。
//       一様で相関の無い気体の見積り(式): Z_引 = −(4π/3) ε n r_c² ÷ T。r_c = L/2 = (N/n)^{1/3}/2 なので n r_c² = n^{1/3} N^{2/3} ÷ 4 —— **粒の数を止めた箱では、引き合いの分は n の 1 乗ではなく n^{1/3}**(r_c を箱の半分に置く宣言からの帰結)。
//   (4) 粒の自転(別の版で足す —— lib-2)。
export const LIB_VERSION = 'w358h-diatom2-lib-1b';   // lib-1b: 引き合いの箱の返しを自由な運動の半歩の所に(mid —— G1・G2 の初めの走行は lib-1 の終わりの所で返す形だった)。ε 0 の道は変えていない
import * as Li from './lib-w358i-diatom.mjs';
import * as Q from './lib-w358q-vbox4.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

export const DECL = Object.freeze(Object.assign({}, Li.DECL, { nRef: 0.02, xb: 7, xbLo: 4 }));
export const spread = Li.spread, fit2 = Li.fit2, logSlope = Li.logSlope;
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** 候補の対(A < B)を箱の格子で集めて、(A, B) の順に並べた配列。per: 一辺(Infinity で周期なし) */
export function cellPairs(R, N, per, cut) {
  const nc = [0, 0, 0], lo = [0, 0, 0], sz = [0, 0, 0];
  for (let a = 0; a < 3; a++) {
    if (Number.isFinite(per[a])) { let k = Math.floor(per[a] / cut); if (k < 3) k = 1; nc[a] = k; lo[a] = 0; sz[a] = per[a] / k; }
    else { let mn = Infinity, mx = -Infinity; for (let i = 0; i < N; i++) { mn = Math.min(mn, R[3 * i + a]); mx = Math.max(mx, R[3 * i + a]); } const k = Math.max(1, Math.floor((mx - mn) / cut)); nc[a] = k; lo[a] = mn; sz[a] = (mx - mn) / k || 1; }
  }
  const nCell = nc[0] * nc[1] * nc[2], head = new Int32Array(nCell).fill(-1), next = new Int32Array(N), ci = new Int32Array(3 * N);
  for (let i = 0; i < N; i++) { let id = 0; for (let a = 0; a < 3; a++) { let c = Math.floor((R[3 * i + a] - lo[a]) / sz[a]); if (Number.isFinite(per[a])) { c %= nc[a]; if (c < 0) c += nc[a]; } else c = Math.min(nc[a] - 1, Math.max(0, c)); ci[3 * i + a] = c; } id = (ci[3 * i] * nc[1] + ci[3 * i + 1]) * nc[2] + ci[3 * i + 2]; next[i] = head[id]; head[id] = i; }
  const offs = [0, 1, 2].map((a) => (nc[a] === 1 ? [0] : [-1, 0, 1]));
  const out = [];
  for (let i = 0; i < N; i++) {
    for (const ox of offs[0]) for (const oy of offs[1]) for (const oz of offs[2]) {
      const c = [ci[3 * i] + ox, ci[3 * i + 1] + oy, ci[3 * i + 2] + oz]; let ok = true;
      for (let a = 0; a < 3; a++) { if (Number.isFinite(per[a])) { c[a] = (c[a] + nc[a]) % nc[a]; } else if (c[a] < 0 || c[a] >= nc[a]) ok = false; }
      if (!ok) continue;
      for (let j = head[(c[0] * nc[1] + c[1]) * nc[2] + c[2]]; j >= 0; j = next[j]) if (j > i) out.push(i * N + j);
    }
  }
  const arr = Float64Array.from(out); arr.sort();
  return arr;
}

/**
 * 端の粒どうしの返し —— 第 8 ラウンドの collide と同じ式・同じ順(候補の対を格子で集める)。
 * o: { sigma, Dmax, per, gMode('contact'|'cm'|'gn'), sMode('mean'|'rms'), cell(true で格子・false で全部の対) }
 */
export function collide2(S, o, acc) {
  const { N, R, V: Vv, n, w, d } = S, h2 = 0.5 * d, per = o.per, usePer = per.map(Number.isFinite), iL = per.map((p) => (Number.isFinite(p) ? 1 / p : 0));
  const frz = S.frozen || !(S.I > 0), Dmax = o.Dmax, cut2 = (Dmax + d) * (Dmax + d), M = S.M, I = S.I, gMode = o.gMode || 'contact', sMode = o.sMode || 'mean';
  const wm = new Float64Array(N); for (let i = 0; i < N; i++) wm[i] = Math.hypot(w[3 * i], w[3 * i + 1], w[3 * i + 2]);
  const pairs = o.cell === false ? null : cellPairs(R, N, per, Dmax + d);
  const nP = pairs ? pairs.length : N * (N - 1) / 2;
  let A = 0, B = 0;
  for (let p = 0; p < nP; p++) {
    if (pairs) { A = Math.floor(pairs[p] / N); B = pairs[p] - A * N; } else { if (p === 0) { A = 0; B = 1; } else { B++; if (B >= N) { A++; B = A + 1; } } }
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    if (usePer[0]) Dx -= per[0] * Math.round(Dx * iL[0]); if (usePer[1]) Dy -= per[1] * Math.round(Dy * iL[1]); if (usePer[2]) Dz -= per[2] * Math.round(Dz * iL[2]);
    if (Dx * Dx + Dy * Dy + Dz * Dz > cut2) continue;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const ra = [sa * h2 * n[3 * A], sa * h2 * n[3 * A + 1], sa * h2 * n[3 * A + 2]], rb = [sb * h2 * n[3 * B], sb * h2 * n[3 * B + 1], sb * h2 * n[3 * B + 2]];
      const dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 > 0) || r2 >= Dmax * Dmax) continue;
      const wa = frz ? [0, 0, 0] : cr([w[3 * A], w[3 * A + 1], w[3 * A + 2]], ra), wb = frz ? [0, 0, 0] : cr([w[3 * B], w[3 * B + 1], w[3 * B + 2]], rb);
      const gx = Vv[3 * B] + wb[0] - Vv[3 * A] - wa[0], gy = Vv[3 * B + 1] + wb[1] - Vv[3 * A + 1] - wa[1], gz = Vv[3 * B + 2] + wb[2] - Vv[3 * A + 2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
      if (!(gr < 0)) continue;
      const r = Math.sqrt(r2);
      let g; if (gMode === 'contact') g = Math.sqrt(gx * gx + gy * gy + gz * gz); else if (gMode === 'cm') g = Math.hypot(Vv[3 * B] - Vv[3 * A], Vv[3 * B + 1] - Vv[3 * A + 1], Vv[3 * B + 2] - Vv[3 * A + 2]); else g = Math.abs(gr / r);
      const sbar = sMode === 'rms' ? Math.sqrt(0.5 * (wm[A] * wm[A] + wm[B] * wm[B])) : 0.5 * (wm[A] + wm[B]);
      const sg = o.sigma(sbar, g);
      if (!(r < sg)) continue;
      const ex = dx / r, ey = dy / r, ez = dz / r;
      let kA = 1 / M, kB = 1 / M; if (!frz) { const ca = cr(ra, [ex, ey, ez]), cb = cr(rb, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I; kB += (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
      const k = kA + kB, gn = gr / r, J = -2 * gn / k;
      Vv[3 * A] -= J * ex / M; Vv[3 * A + 1] -= J * ey / M; Vv[3 * A + 2] -= J * ez / M;
      Vv[3 * B] += J * ex / M; Vv[3 * B + 1] += J * ey / M; Vv[3 * B + 2] += J * ez / M;
      if (!frz) {
        w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I;
        w[3 * B] += J * (rb[1] * ez - rb[2] * ey) / I; w[3 * B + 1] += J * (rb[2] * ex - rb[0] * ez) / I; w[3 * B + 2] += J * (rb[0] * ey - rb[1] * ex) / I;
        wm[A] = Math.hypot(w[3 * A], w[3 * A + 1], w[3 * A + 2]); wm[B] = Math.hypot(w[3 * B], w[3 * B + 1], w[3 * B + 2]);
      }
      acc.nColl++; acc.vir += (Dx * ex + Dy * ey + Dz * ez) * J;
    }
  }
}

/** σ の規則: kind 'fixed' | 'main'(ρ = 端の粒の数密度)| 'mainConst'(B・D₀ を n_ref の値に止める —— (iii)) */
export function makeSigma2(kind, rhoA, sig0 = DECL.sig0) {
  if (kind === 'mainConst') return Li.makeSigma('main', 2 * DECL.nRef, sig0);
  return Li.makeSigma(kind, rhoA, sig0);
}

/** 引き合いの力(違う分子の端の粒の間・ε ÷ r²・r_c で切る)。F(Float64Array 3N)・T(トルク 3N)に書く。戻り: { U, vir(Σ_{A<B} R_AB·F_{B←A}) } */
export function attract(S, eps, rc, per, F, Tq, sf = false) {   // sf: 力を切る所で 0 に続ける形(比べる列 —— U_sf = −ε/r + ε/r_c − (r − r_c) ε/r_c²)
  const { N, R, n, d } = S, h2 = 0.5 * d, L = per[0], iL = 1 / L; F.fill(0); Tq.fill(0);
  let U = 0, vir = 0; const rc2 = rc * rc, irc = 1 / rc;
  for (let A = 0; A < N; A++) for (let B = A + 1; B < N; B++) {
    let Dx = R[3 * B] - R[3 * A], Dy = R[3 * B + 1] - R[3 * A + 1], Dz = R[3 * B + 2] - R[3 * A + 2];
    Dx -= L * Math.round(Dx * iL); Dy -= L * Math.round(Dy * iL); Dz -= L * Math.round(Dz * iL);
    if (Dx * Dx + Dy * Dy + Dz * Dz > (rc + d) * (rc + d)) continue;
    for (let sa = -1; sa <= 1; sa += 2) for (let sb = -1; sb <= 1; sb += 2) {
      const rax = sa * h2 * n[3 * A], ray = sa * h2 * n[3 * A + 1], raz = sa * h2 * n[3 * A + 2], rbx = sb * h2 * n[3 * B], rby = sb * h2 * n[3 * B + 1], rbz = sb * h2 * n[3 * B + 2];
      const dx = Dx + rbx - rax, dy = Dy + rby - ray, dz = Dz + rbz - raz, r2 = dx * dx + dy * dy + dz * dz;
      if (!(r2 < rc2) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = sf ? eps * (1 / r2 - irc * irc) : eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r;   // B が受ける力(A の向き)
      U += -eps * (1 / r - irc) - (sf ? eps * (r - rc) * irc * irc : 0); vir += Dx * fx + Dy * fy + Dz * fz;
      F[3 * B] += fx; F[3 * B + 1] += fy; F[3 * B + 2] += fz; F[3 * A] -= fx; F[3 * A + 1] -= fy; F[3 * A + 2] -= fz;
      Tq[3 * B] += rby * fz - rbz * fy; Tq[3 * B + 1] += rbz * fx - rbx * fz; Tq[3 * B + 2] += rbx * fy - rby * fx;
      Tq[3 * A] -= ray * fz - raz * fy; Tq[3 * A + 1] -= raz * fx - rax * fz; Tq[3 * A + 2] -= rax * fy - ray * fx;
    }
  }
  return { U, vir };
}
function kick(S, F, Tq, hh) { const { N, M, I } = S; for (let i = 0; i < 3 * N; i++) { S.V[i] += hh * F[i] / M; S.w[i] += hh * Tq[i] / I; } }

/**
 * 周期の箱(第 8 ラウンドの simBox と同じ作り + 規則の切り分け + 引き合い)。
 * cfg: { N, n, d, sigKind('fixed'|'main'|'mainConst'), sig0, gMode, sMode, eps(引き合い), rcFrac(r_c ÷ L —— 既定 0.5), T, Tr, k, steps, warm, dt, every, cell, forceKicks(零試験) }
 */
export function simBox2(cfg) {
  const c = Object.assign({ N: 64, n: 0.04, d: DECL.d, sigKind: 'fixed', sig0: DECL.sig0, gMode: 'contact', sMode: 'mean', eps: 0, rcFrac: 0.5, T: 1, Tr: 1, k: 0, steps: 20000, warm: 10000, dt: DECL.h, every: 200, cell: true, forceKicks: false, sf: false, mid: true }, cfg);
  const N = c.N, L = Math.cbrt(N / c.n), rhoA = 2 * c.n, sg = makeSigma2(c.sigKind, rhoA, c.sig0), per = [L, L, L], rc = c.rcAbs ? c.rcAbs : c.rcFrac * L;
  const S = Li.makeState(N, L, { d: c.d, T: c.T, Tr: c.Tr, k: c.k });
  const acc = { nColl: 0, vir: 0 }, useF = c.eps > 0 || c.forceKicks, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  let fr = useF ? attract(S, c.eps, rc, per, F, Tq, c.sf) : { U: 0, vir: 0 };
  const e0 = Li.energies(S), E0 = e0.et + e0.er + fr.U, tr = [];
  let sT = 0, sE = 0, sU = 0, sFv = 0, nw = 0, vir0 = 0, t0 = 0, nC0 = 0, dEmax = 0;
  for (let st = 0; st <= c.steps; st++) {
    if (st % c.every === 0) { const e = Li.energies(S); tr.push([+(st * c.dt).toFixed(4), e.T, e.Er, fr.U / N]); dEmax = Math.max(dEmax, Math.abs(e.et + e.er + fr.U - E0) / Math.abs(E0)); }
    if (st === c.warm) { vir0 = acc.vir; t0 = st * c.dt; nC0 = acc.nColl; }
    if (st >= c.warm && st % 10 === 0) { const e = Li.energies(S); sT += e.T; sE += e.Er; sU += fr.U; sFv += fr.vir; nw++; }
    if (st === c.steps) break;
    if (useF) kick(S, F, Tq, 0.5 * c.dt);
    if (c.eps > 0 && c.mid) {   // 引き合いの箱(lib-1b): 返しを自由な運動の半歩の所に置く(蹴りと動きの仕事が返しの前後で揃う —— 帳簿の残りが減る形)
      Li.freeMove(S, 0.5 * c.dt); Li.wrap(S, per);
      collide2(S, { sigma: sg.sigma, Dmax: sg.Dmax, per, gMode: c.gMode, sMode: c.sMode, cell: c.cell }, acc);
      Li.freeMove(S, 0.5 * c.dt); Li.wrap(S, per);
    } else {
    Li.freeMove(S, c.dt); Li.wrap(S, per);
    collide2(S, { sigma: sg.sigma, Dmax: sg.Dmax, per, gMode: c.gMode, sMode: c.sMode, cell: c.cell }, acc);
    }
    if (useF) { fr = attract(S, c.eps, rc, per, F, Tq, c.sf); kick(S, F, Tq, 0.5 * c.dt); }
  }
  const e1 = Li.energies(S), Tm = sT / nw, Erm = sE / nw, V = L * L * L, tw = c.steps * c.dt - t0;
  const Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sFv / nw / (3 * V), P = Pkin + Pcol + Patt;
  let px = 0, py = 0, pz = 0; for (let i = 0; i < N; i++) { px += S.V[3 * i]; py += S.V[3 * i + 1]; pz += S.V[3 * i + 2]; }
  return { N, n: c.n, L, rc, sf: c.sf, mid: c.mid, d: c.d, sigKind: c.sigKind, gMode: c.gMode, sMode: c.sMode, eps: c.eps, T: Tm, Er: Erm, ratio: Erm / (1.5 * Tm), ErT: Erm / Tm, Um: sU / nw / N, P, Pkin, Pcol, Patt, Z: P / (c.n * Tm), Zcol: Pcol / (c.n * Tm), Zatt: Patt / (c.n * Tm), Zrot: P / (c.n * Erm),
    nColl: acc.nColl, collRate: (acc.nColl - nC0) / (N * tw), eRel: (e1.et + e1.er + fr.U - E0) / Math.abs(E0), dEmax, mom: S.M * Math.hypot(px, py, pz), track: tr };
}

/* ───────── 面で仕切った箱(第 8 ラウンドの simSlab の写し —— 返しを collide2〔格子〕に替え、面の近くの重心の密度の形を足した) ───────── */
/** cfg は simSlab と同じ + { prof(true で密度の形 —— 面からの距離 0〜xb を 0.1 刻み), cell } */
export function simSlab2(cfg) {
  const c = Object.assign({ N1: 32, N2: 32, L: 8, n: 0.04, d: DECL.d, sigKind: 'fixed', sig0: DECL.sig0, piston: true, Mp: 10, X0frac: 0.5, T1: 1, T2: 1, Tr1: null, Tr2: null, k: 0, steps: 30000, warm: 15000, dt: DECL.h, every: 100, a: DECL.wallA, vR: 0, tMove: Infinity, tStop: Infinity, frozen: false, cell: true, prof: false }, cfg);
  const N = c.N1 + (c.piston ? c.N2 : 0), L = c.L, Lx = N / (c.n * L * L), h2 = 0.5 * c.d, dt = c.dt;
  const X0 = c.piston ? c.X0frac * Lx : Lx;
  const S1 = Li.makeState(c.N1, L, { d: c.d, T: c.T1, Tr: c.Tr1 == null ? c.T1 : c.Tr1, k: c.k, Lx: X0, margin: 0.5 + h2, frozen: c.frozen });
  const S2 = c.piston ? Li.makeState(c.N2, L, { d: c.d, T: c.T2, Tr: c.Tr2 == null ? c.T2 : c.Tr2, k: c.k + 101, Lx: Lx - X0, margin: 0.5 + h2, frozen: c.frozen }) : null;
  if (S2) for (let i = 0; i < c.N2; i++) S2.R[3 * i] += X0;
  const parts = S2 ? [S1, S2] : [S1];
  const nG = Math.max(1, Math.round(L / c.a)), grid = []; for (let p = 0; p < nG * nG; p++) grid.push([((p % nG) + 0.5) * L / nG, (Math.floor(p / nG) + 0.5) * L / nG]);
  const wl = { X: 0, v: 0, M: Infinity, imp: 0 }, wr = { X: Lx, v: 0, M: Infinity, imp: 0 }, pp = c.piston ? { X: X0, v: 0, M: c.Mp, imp: 0, imp0: 0, imp1: 0 } : null;
  const per = [Infinity, L, L], iL = 1 / L;
  let rules = [null, null];
  const setRules = () => { const XR = wr.X, V0 = (pp ? pp.X : XR) * L * L, V1 = pp ? (XR - pp.X) * L * L : 1; rules = parts.map((S, q) => Li.makeSigma(c.sigKind, 2 * S.N / (q === 0 ? V0 : V1), c.sig0)); };
  const acc = { nColl: 0, vir: 0 };
  let nWall = 0, nLeak = 0, leakImp = 0;
  const hitPlane = (S, A, ra, ex, ey, ez, P, leak) => {
    const I = S.I, M = S.M, frz = S.frozen || !(I > 0), wv = frz ? [0, 0, 0] : cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra);
    const un = (S.V[3 * A] + wv[0] - P.v) * ex + (S.V[3 * A + 1] + wv[1]) * ey + (S.V[3 * A + 2] + wv[2]) * ez; if (!(un > 0)) return;
    let kA = 1 / M; if (!frz) { const ca = cr(ra, [ex, ey, ez]); kA += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I; }
    const k = kA + (Number.isFinite(P.M) ? ex * ex / P.M : 0), J = 2 * un / k;
    S.V[3 * A] -= J * ex / M; S.V[3 * A + 1] -= J * ey / M; S.V[3 * A + 2] -= J * ez / M;
    if (!frz) { S.w[3 * A] -= J * (ra[1] * ez - ra[2] * ey) / I; S.w[3 * A + 1] -= J * (ra[2] * ex - ra[0] * ez) / I; S.w[3 * A + 2] -= J * (ra[0] * ey - ra[1] * ex) / I; }
    if (Number.isFinite(P.M)) P.v += J * ex / P.M;
    P.imp += Math.abs(J * ex); if (P === pp) { if (S === S1) pp.imp0 += Math.abs(J * ex); else pp.imp1 += Math.abs(J * ex); }
    if (leak) { nLeak++; leakImp += Math.abs(J * ex); } else nWall++; };
  const planesOf = (q) => (q === 0 ? [[wl, +1], [pp || wr, -1]] : [[pp, +1], [wr, -1]]);
  const E = () => { let e = 0; for (const S of parts) { const q = Li.energies(S); e += q.et + q.er; } if (pp) e += 0.5 * pp.M * pp.v * pp.v; return e; };
  const e0 = E();
  const nb = Math.round(DECL.xb / 0.1), hist = parts.map(() => [new Float64Array(nb), new Float64Array(nb)]);   // 側ごと・[左の面から, 右の面から]
  const tr = [], sum = { T: [0, 0], Er: [0, 0], X: 0, n: 0 }; let t0 = 0, impR0 = 0, impL0 = 0, pi00 = 0, pi10 = 0;
  setRules();
  for (let st = 0; st <= c.steps; st++) {
    const t = st * dt;
    if (st % c.every === 0) { const q = parts.map(Li.energies); tr.push([+t.toFixed(4), +(pp ? pp.X : wr.X).toFixed(5), q[0].T, q[0].Er, q[1] ? q[1].T : null, q[1] ? q[1].Er : null]); }
    if (st === c.warm) { t0 = t; impR0 = wr.imp; impL0 = wl.imp; if (pp) { pi00 = pp.imp0; pi10 = pp.imp1; } }
    if (st >= c.warm && st % 10 === 0) { parts.forEach((S, q) => { const e = Li.energies(S); sum.T[q] += e.T; sum.Er[q] += e.Er;
        if (c.prof) { const [P0] = planesOf(q)[0], [P1] = planesOf(q)[1]; for (let A = 0; A < S.N; A++) { const x0 = S.R[3 * A] - P0.X, x1 = P1.X - S.R[3 * A]; const b0 = Math.floor(x0 / 0.1), b1 = Math.floor(x1 / 0.1); if (b0 >= 0 && b0 < nb) hist[q][0][b0]++; if (b1 >= 0 && b1 < nb) hist[q][1][b1]++; } } });
      sum.X += pp ? pp.X : wr.X; sum.n++; }
    if (st === c.steps) break;
    if (st % 50 === 0) setRules();
    wr.v = t >= c.tMove && t < c.tStop ? c.vR : 0;
    for (const S of parts) { Li.freeMove(S, dt); Li.wrap(S, per); }
    if (pp) pp.X += dt * pp.v; { const dX = dt * wr.v; wr.X += dX; }
    parts.forEach((S, q) => collide2(S, { sigma: rules[q].sigma, Dmax: rules[q].Dmax, per, cell: c.cell }, acc));
    parts.forEach((S, q) => { const sg = rules[q];
      for (let A = 0; A < S.N; A++) { const XA = S.R[3 * A], wA = Math.hypot(S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]);
        for (const [P, side] of planesOf(q)) { if (Math.abs(XA - P.X) > sg.Dmax + h2) continue;
          for (let sa = -1; sa <= 1; sa += 2) { const ra = [sa * h2 * S.n[3 * A], sa * h2 * S.n[3 * A + 1], sa * h2 * S.n[3 * A + 2]], pa = [XA + ra[0], S.R[3 * A + 1] + ra[1], S.R[3 * A + 2] + ra[2]];
            const dx = P.X - pa[0];
            if (Math.abs(dx) < sg.Dmax) for (const [gy, gz] of grid) { let dy = gy - pa[1], dz = gz - pa[2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
              const r2 = dx * dx + dy * dy + dz * dz; if (!(r2 > 0) || r2 >= sg.Dmax * sg.Dmax) continue; const r = Math.sqrt(r2), ex = dx / r, ey = dy / r, ez = dz / r;
              const wv = S.frozen ? [0, 0, 0] : cr([S.w[3 * A], S.w[3 * A + 1], S.w[3 * A + 2]], ra), ux = S.V[3 * A] + wv[0] - P.v, uy = S.V[3 * A + 1] + wv[1], uz = S.V[3 * A + 2] + wv[2];
              if (!(ux * ex + uy * ey + uz * ez > 0)) continue; if (!(r < sg.sigma(0.5 * wA, Math.hypot(ux, uy, uz)))) continue;
              hitPlane(S, A, ra, ex, ey, ez, P, false); }
            const xa = XA + ra[0]; if (side > 0 && xa < P.X) hitPlane(S, A, ra, -1, 0, 0, P, true); else if (side < 0 && xa > P.X) hitPlane(S, A, ra, 1, 0, 0, P, true); } } } });
  }
  const tw = c.steps * dt - t0, A2 = L * L, nw = sum.n;
  const Xm = sum.X / nw, V0 = Xm * A2, V1 = pp ? (Lx - Xm) * A2 : null;
  const side = parts.map((S, q) => ({ N: S.N, T: sum.T[q] / nw, Er: sum.Er[q] / nw, ratio: sum.Er[q] / (1.5 * sum.T[q]) }));
  const out = { N1: c.N1, N2: pp ? c.N2 : 0, L, Lx, n: c.n, d: c.d, sigKind: c.sigKind, X0frac: c.X0frac, Xmean: Xm, V1: V0, V2: V1, side, nWall, nLeak, leakImp, nColl: acc.nColl, track: tr };
  if (c.prof) out.prof = hist.map((hh, q) => hh.map((h) => { const rho = Array.from(h, (v) => v / (nw * A2 * 0.1)); return { rho, ...excess(rho) }; }));
  if (pp) { out.P1 = (pp.imp0 - pi00) / (A2 * tw); out.P2 = (pp.imp1 - pi10) / (A2 * tw); out.PL = (wl.imp - impL0) / (A2 * tw); out.PR = (wr.imp - impR0) / (A2 * tw); out.eRel = (E() - e0) / e0; }
  else { out.E1 = E(); out.e0 = e0; out.XR = wr.X; out.eRel = (E() - e0) / e0; out.PL = (wl.imp - impL0) / (A2 * tw); out.PR = (wr.imp - impR0) / (A2 * tw); }
  return out;
}
/** 密度の形 ρ(x)(0.1 刻み・0〜xb)から Gibbs の余りの厚さ δ = Σ (1 − ρ/ρ_b) Δx(ρ_b = xbLo〜xb の平均) */
export function excess(rho) { const lo = Math.round(DECL.xbLo / 0.1), b = rho.slice(lo); const rb = b.reduce((s, v) => s + v, 0) / b.length; let dl = 0; for (const v of rho) dl += (1 - v / rb) * 0.1; return { rhoB: rb, delta: dl }; }

/** δ_geo(芯の距離と対の長さの式 —— 理想気体の極み): 面の点(a × a・σ₀)と面(x ≥ 0)の上で、重心の近づける最小の距離の、面の上の位置と向きの平均 */
export function deltaGeo(d = DECL.d, sig0 = DECL.sig0, a = DECL.wallA, nY = 40, nO = 600) {
  const hgt = (y, z) => { y -= a * Math.floor(y / a); z -= a * Math.floor(z / a); let m = 0; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const py = (i + 0.5) * a, pz = (j + 0.5) * a, r2 = (y - py) ** 2 + (z - pz) ** 2; if (r2 < sig0 * sig0) m = Math.max(m, Math.sqrt(sig0 * sig0 - r2)); } return m; };
  let s = 0, cnt = 0; const ga = Math.PI * (3 - Math.sqrt(5));
  for (let o = 0; o < nO; o++) { const nz = 1 - 2 * (o + 0.5) / nO, rr = Math.sqrt(1 - nz * nz), nx = rr * Math.cos(ga * o), ny = rr * Math.sin(ga * o);
    for (let iy = 0; iy < nY; iy++) for (let iz = 0; iz < nY; iz++) { const y = (iy + 0.5) * a / nY, z = (iz + 0.5) * a / nY; let xm = -Infinity;
      for (const s1 of [-1, 1]) xm = Math.max(xm, hgt(y + s1 * 0.5 * d * ny, z + s1 * 0.5 * d * nz) - s1 * 0.5 * d * nx);
      s += xm; cnt++; } }
  return s / cnt;
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // h1: collide2(格子)は第 8 ラウンドの collide と bit で同じ(周期の箱 —— (D-1)・(D-2))。simBox2(規則・引き合いの既定)は simBox と同じ数
  for (const sigKind of ['fixed', 'main']) { const cfg = { N: 64, n: 0.04, sigKind, T: 1, Tr: 1, steps: 2000, warm: 1000, every: 100, k: 3 };
    const a = Li.simBox(cfg), b = simBox2(cfg), b2 = simBox2(Object.assign({ cell: false }, cfg)), b3 = simBox2(Object.assign({ forceKicks: true }, cfg));
    const same = (x, y) => x.T === y.T && x.Er === y.Er && x.Z === y.Z && x.nColl === y.nColl && JSON.stringify(x.track.map((p) => p.slice(0, 3))) === JSON.stringify(y.track.map((p) => p.slice(0, 3)));
    z['h1_' + sigKind] = { what: 'simBox2(格子・全部の対・ε 0 で蹴りを通す)と第 8 ラウンドの simBox —— 時間の列・T・E_rot・Z・返しの数', Z: [a.Z, b.Z, b2.Z, b3.Z], nColl: [a.nColl, b.nColl, b2.nColl, b3.nColl], ok: same(a, b) && same(a, b2) && same(a, b3) && a.nColl > 50 }; }
  // h2: simSlab2(格子)は第 8 ラウンドの simSlab と同じ数(仕切りあり・(D-1)(D-2))
  for (const sigKind of ['fixed', 'main']) { const cfg = { N1: 24, N2: 24, n: 0.04, sigKind, steps: 2000, warm: 1000, k: 1, every: 100 };
    const a = Li.simSlab(cfg), b = simSlab2(cfg);
    z['h2_' + sigKind] = { what: 'simSlab2(格子)と simSlab —— 時間の列・仕切りの位置・押し', X: [a.Xmean, b.Xmean], P1: [a.P1, b.P1], ok: JSON.stringify(a.track) === JSON.stringify(b.track) && a.Xmean === b.Xmean && a.P1 === b.P1 && a.nColl === b.nColl && a.nColl > 20 }; }
  // h3: 引き合いの箱の帳簿(ε 0.05・N 32)—— エネルギー(並進 + 回転 + U)の残りが刻みの 2 乗で減る・運動量
  { const r1o = simBox2({ N: 32, n: 0.04, eps: 0.05, steps: 2000, warm: 1000, every: 20, k: 2, mid: false }), r1 = simBox2({ N: 32, n: 0.04, eps: 0.05, steps: 2000, warm: 1000, every: 20, k: 2 }), r2 = simBox2({ N: 32, n: 0.04, eps: 0.05, steps: 4000, warm: 2000, every: 40, k: 2, dt: DECL.h / 2 });
    z.h3 = { what: '引き合い ε 0.05 —— エネルギーの帳簿(半歩の所で返す形の h・h/2 の最大の外れ・終わりの所で返す形 r1old)と運動量', dEmax: [r1.dEmax, r2.dEmax], mom: [r1.mom, r2.mom], nColl: r1.nColl, r1old: r1o.dEmax, ok: r1.dEmax < 1e-4 && r2.dEmax < 1e-4 && r1o.dEmax > r1.dEmax && r1.mom < 1e-10 && r2.mom < 1e-10 }; }
  // h4: 引き合いの力とトルクは、位置のエネルギーの差分と合う(小さく動かして)
  { const N = 8, n = 0.04, L = Math.cbrt(N / n), S = Li.makeState(N, L, { k: 4 }), F = new Float64Array(3 * N), Tq = new Float64Array(3 * N), per = [L, L, L], rc = 0.5 * L;
    const U0 = attract(S, 0.1, rc, per, F, Tq).U, Fx = F[3 * 2], e = 1e-6; S.R[3 * 2] += e; const Up = attract(S, 0.1, rc, per, new Float64Array(3 * N), new Float64Array(3 * N)).U; S.R[3 * 2] -= 2 * e; const Um = attract(S, 0.1, rc, per, new Float64Array(3 * N), new Float64Array(3 * N)).U; S.R[3 * 2] += e;
    const num = -(Up - Um) / (2 * e);
    z.h4 = { what: '力 = −∂U/∂R(差分)', F: Fx, num, ok: Math.abs(Fx - num) < 1e-6 * Math.max(1, Math.abs(Fx)) && U0 < 0 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
