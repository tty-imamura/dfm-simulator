// 第359便az(前倒し): **主の候補の箱は、熱力学の関係 (∂e/∂v)_T = T(∂p/∂T)_v − p を満たすか —— 濃い側での直の確かめ**
// 注(2026-11-29): この lib の注の「主の候補」「並べる列」は、書いた時点の呼び名(「主の候補」= 鏡の形 —— 指数 0・冪 1/3)。原仮定者の回答(2026-11-29)で、気体の圧力の主の候補は、力の形(冪 12)に替わり、鏡の形は並べる列に成った。式と数の行は、書いた時点のまま。
//   前の版の lib(tests/lib-w358ax-squeeze.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (S) 面の箱: 周期の箱(壁なし)。前の版の圧縮の箱の、周期の道(walls false)の写し —— 段 ① 掛け直し ② 熱を逃がさない落ち着き ③ 窓。
//     窓で: T_kin・U(引き合いの位置のエネルギー)・p_vir(前の版と同じビリアルの式)・Z = p_vir V ÷ (N T_kin)。窓を nBlk の塊に分けて揺れを見る。
//     速さの分布: 1 粒の速さの 4 次 ÷ 2 次² = ⟨|v|⁴⟩ ÷ ⟨|v|²⟩²(マクスウェルなら 5/3)。
//     出会いの近づく速さ: 返しの決まりの σ(g) の口(sigFn)を包んで、出会いのたびの g(引き合いのエネルギーで直した、遠くの速さ —— 前の版の 'cmE' の g)を数える。
//       薄い極限の式(読み): x = μ g² ÷ (2T) の分布 ∝ (x + c) e^{−x}(c = |u(D)| ÷ T —— D は出会いを数える距離)。⟨x⟩ = (2 + c) ÷ (1 + c)・⟨x²⟩ = (6 + 2c) ÷ (1 + c)。
//     零試験: 同じ入力で、前の版の圧縮の箱の周期の道(X.simSqueeze・walls false)と窓の T_kin・U・p_vir が bit で同じ。
// (F) 面の当て(ln T の低い次数・密度の低い次数): L = ln(T ÷ T₀)
//     Z(n, T) = 1 + B(T) n + n² [c₀ + c₁ L + (d₀ + d₁ L) n](B(T) は 2 つの粒の式 —— 正本の 3 点の ln T の 2 次 —— 置く)
//     u(n, T) = U ÷ N = T n [a₀ + a₁ L + a₂ L² + (b₀ + b₁ L) n](濃い側の 9 点だけで当てる —— a₂ は面の当ての残りを見て足した —— 見込み A は、圧縮の道の上の u しか使わない)
// (A) 見込み A(箱の置き方): e = (3/2) T + u(n, T)・p = n T Z。熱を逃がさない道 de = (p ÷ n²) dn → dT/dn = (T Z ÷ n − ∂u/∂n) ÷ (3/2 + ∂u/∂T)。
// (B) 見込み B(熱力学の関係を満たす置き方): 同じ p。Q(n, T) = ∫₀ⁿ (Z − 1) dn′/n′(= 過剰の自由エネルギー ÷ T)・e_c = −T² ∂Q/∂T = −T² ∫₀ⁿ (∂Z/∂T) dn′/n′。
//     e = (3/2) T + e_c → dT/dn = (T Z ÷ n − ∂e_c/∂n) ÷ (3/2 + ∂e_c/∂T)。
//     どちらも ln n の刻みで RK4(4000 刻み)。微分は当てた式の ln T・n の中心差。
// (A′) 見込み A に、壁の箱の面の分(壁の向こうに引き合いの相手が居ない分)を足したもの —— 読み(式): 一様な密度・g(r) = 1 で、
//     壁から z の粒が失う相手の分 m(z) = ∫_z^{r_c} u(r) 2π r (r − z) dr・Δu = (n ÷ 2)(2 ÷ X) ∫₀^{min(r_c, X)} m(z) dz(X = 壁の間の距離)。圧縮の箱の X は n に反比例。
// (D) 外れの大きさ: Δ(n, T) = (∂e/∂v)_T − [T(∂p/∂T)_v − p] = −n² ∂u/∂n − n T² ∂Z/∂T(箱の置き方の e = 3/2 T + u で —— N あたり)。
//     1 周(n₀ → n₁ の熱を逃がさない圧縮 → n₁ で体積を保って T₀ へ冷ます → T₀ を保って n₀ へ膨らます)の ∮dQ ÷ T(N あたり)
//       = ∫_{T₁}^{T₀} (3/2 + ∂u/∂T) dT ÷ T(n₁ で)+ (1 ÷ T₀) ∫_{v₁}^{v₀} [(∂e/∂v)_T + p] dv(T₀ で)。熱力学の関係を満たす置き方では 0。
// (Y) 零試験(道具): 熱力学の関係を満たすことが分かっている式(ファン・デル・ワールスの形 Z = 1 ÷ (1 − b n) − a n ÷ T・u = −a n)で、A = B・Δ = 0・∮ = 0。
export const LIB_VERSION = 'w358az-thermo-lib-1';
import * as X from './lib-w358ax-squeeze.mjs';
import * as Lt from './lib-w358at-soft.mjs';
import * as S from './lib-w358as-spinT.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';

/** 面の箱(周期)。cfg は前の版の simSqueeze と同じ名(walls は使わない)+ tRelax・tWin・nBlk・encHist */
export function simBox(cfg) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.05, T: 1, rule: 'const', sig0: 1, eps: 0, rc: P.RC, A: null, s: 0, p: 1, Ds: Q.DS, TB: 1, d: VW.DECL.d, dt: 0.01, k: 0, attrCell: true,
    thSteps: 2000, tRelax: 50, tWin: 500, nBlk: 5, thSep: false, bound: 'top', gFloorF: 0.1, sLo: null, rec: true }, cfg);
  const N = c.N, L0 = Math.cbrt(N / c.n0), dt = c.dt, kind = c.kind;
  const S0 = VW.makeGas(kind, N, L0, { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S0.ns === 1, M = S0.M, per = [L0, L0, L0];
  const u = S.uSpinS(kind, c.T, c.s, c.TB);
  const A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, Dmax, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, gFloor: c.gFloorF * u, sigFn: null };
  const base = c.p === 1 && !c.forceP ? (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) : (ta, tb, g) => Lt.sigP(g, A, u, sLo, c.p, c.Ds);
  let recOn = false; const gs = [];
  co.sigFn = (ta, tb, g) => { if (recOn && c.rec) gs.push(g); return base(ta, tb, g); };
  const acc = { nColl: 0, nEnc: 0, sEnc: 0, nBound: 0, vir: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const attr = () => X.attractC(S0, c.eps, c.rc, per, F, Tq, c.attrCell);
  const kick = (hh) => { for (let i = 0; i < 3 * N; i++) { S0.V[i] += hh * F[i] / M; if (!one) S0.w[i] += hh * Tq[i] / S0.I; } };
  let fr = useF ? attr() : { U: 0, vir: 0 };
  const en = () => Li.energies(S0);
  const nOf = (t) => Math.round(t / dt);
  const ph = [['th', c.thSteps], ['relax0', nOf(c.tRelax)], ['W0', nOf(c.tWin)]];
  let st = 0, tNow = 0; const win = {}, blocks = [];
  for (const [name, nSt] of ph) {
    const isW = name === 'W0', w0 = { t: tNow, vir: acc.vir, nEnc: acc.nEnc, nBound: acc.nBound };
    const sm = { T: 0, Er: 0, U: 0, E: 0, n: 0, Fv: 0, v2: 0, v4: 0 }, bl = Math.max(1, Math.floor(nSt / c.nBlk)); let bs = null;
    recOn = isW;
    for (let j = 0; j < nSt; j++, st++) {
      if (isW && j % bl === 0 && blocks.length + (bs ? 1 : 0) < c.nBlk) { if (bs) blocks.push(bs); bs = { t: tNow, vir: acc.vir, T: 0, U: 0, Fv: 0, n: 0 }; }
      if (name === 'th' && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(c.T / e.T), fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S0.V[i] *= f; if (!one) S0.w[i] *= fw; } }
      if (useF) kick(0.5 * dt);
      Li.freeMove(S0, 0.5 * dt); Li.wrap(S0, per); co.stamp = st; X.collideW(S0, co, acc);
      Li.freeMove(S0, 0.5 * dt); Li.wrap(S0, per);
      if (useF) { fr = attr(); kick(0.5 * dt); }
      tNow += dt;
      if (isW && st % 10 === 0) { const e = en(); sm.T += e.T; sm.Er += e.Er; sm.U += fr.U; sm.E += e.et + e.er + fr.U; sm.Fv += fr.vir; sm.n++;
        let q2 = 0, q4 = 0; for (let i = 0; i < N; i++) { const v2 = S0.V[3 * i] ** 2 + S0.V[3 * i + 1] ** 2 + S0.V[3 * i + 2] ** 2; q2 += v2; q4 += v2 * v2; } sm.v2 += q2 / N; sm.v4 += q4 / N;
        if (bs) { bs.T += e.T; bs.U += fr.U; bs.Fv += fr.vir; bs.n++; } }
    }
    if (isW) {
      if (bs) blocks.push(bs);
      const tw = tNow - w0.t, Vol = L0 ** 3, Tk = sm.T / sm.n;
      const pVir = N * Tk / Vol + (acc.vir - w0.vir) / (3 * Vol * tw) + sm.Fv / sm.n / (3 * Vol);
      win[name] = { tw, V: Vol, n: N / Vol, Tkin: Tk, pVir, Zvir: pVir * Vol / (N * Tk), Er: sm.Er / sm.n, U: sm.U / sm.n, E: sm.E / sm.n, kurt: (sm.v4 / sm.n) / (sm.v2 / sm.n) ** 2, nEnc: acc.nEnc - w0.nEnc, nBound: acc.nBound - w0.nBound };
      // 塊ごとの Z(塊の終わりの vir は、次の塊の始め —— 最後は窓の終わり)
      for (let b = 0; b < blocks.length; b++) { const B = blocks[b], t1 = b + 1 < blocks.length ? blocks[b + 1].t : tNow, v1 = b + 1 < blocks.length ? blocks[b + 1].vir : acc.vir, Tb = B.T / B.n;
        B.Tkin = Tb; B.Ub = B.U / B.n; B.pVir = N * Tb / Vol + (v1 - B.vir) / (3 * Vol * (t1 - B.t)) + B.Fv / B.n / (3 * Vol); B.Zvir = B.pVir * Vol / (N * Tb); }
    }
  }
  // 出会いの近づく速さの分布(x = μ g² ÷ (2 T_kin))
  const mu = M / 2, Tk = win.W0.Tkin, nb = 24, xmax = 8, hist = new Array(nb).fill(0); let sx = 0, sx2 = 0;
  for (const g of gs) { const x = mu * g * g / (2 * Tk); sx += x; sx2 += x * x; const b = Math.floor(x / xmax * nb); if (b < nb) hist[b]++; }
  const enc = { n: gs.length, mx: sx / gs.length, mx2: sx2 / gs.length, hist, xmax, nb };
  return { kind, N, n: c.n0, L0, T0: c.T, dt, k: c.k, win, blocks: blocks.map((b) => ({ Tkin: b.Tkin, U: b.Ub, Zvir: b.Zvir })), enc, nColl: acc.nColl, sigEncMean: acc.nEnc > 0 ? acc.sEnc / acc.nEnc : null, boundFrac: acc.nEnc > 0 ? acc.nBound / acc.nEnc : null };
}
/** 薄い極限の式: x の分布 ∝ (x + c) e^{−x}(x > 0)の、ビン [x₀, x₁] の確率と 2 つの能率 */
export function encDilute(c) {
  const F = (x) => -(x + c + 1) * Math.exp(-x) / (1 + c); // 原始関数(正規化済み)
  return { bin: (x0, x1) => F(x1) - F(x0), mx: (2 + c) / (1 + c), mx2: (6 + 2 * c) / (1 + c) };
}

// ---------- 面の当て ----------
/** 重みつきの最小二乗(設計 X・値 y・重み w)→ 係数・共分散 */
export function wls(Xm, y, w) {
  const m = Xm[0].length, A = Array.from({ length: m }, () => new Array(m).fill(0)), b = new Array(m).fill(0);
  for (let i = 0; i < y.length; i++) for (let j = 0; j < m; j++) { b[j] += w[i] * Xm[i][j] * y[i]; for (let k = 0; k < m; k++) A[j][k] += w[i] * Xm[i][j] * Xm[i][k]; }
  const inv = invert(A), beta = inv.map((row) => row.reduce((s, v, k) => s + v * b[k], 0));
  return { beta, cov: inv };
}
export function invert(A) {
  const n = A.length, M = A.map((r, i) => r.concat(Array.from({ length: n }, (x, j) => (i === j ? 1 : 0))));
  for (let i = 0; i < n; i++) { let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r; [M[i], M[p]] = [M[p], M[i]];
    const d = M[i][i]; for (let j = 0; j < 2 * n; j++) M[i][j] /= d;
    for (let r = 0; r < n; r++) if (r !== i) { const f = M[r][i]; for (let j = 0; j < 2 * n; j++) M[r][j] -= f * M[i][j]; } }
  return M.map((r) => r.slice(n));
}
/** 面の式: pts = [{n, T, Z, seZ, u, seU}](u = U ÷ N)。T0・Bf(2 つの粒の式)。戻り: Zf(n,T)・uf(n,T)・Qf(n,T)・当ての残り */
export function fitSurface(pts, T0, Bf) {
  const Lf = (T) => Math.log(T / T0);
  const XZ = pts.map((q) => { const L = Lf(q.T); return [1, L, q.n, q.n * L]; });
  const yZ = pts.map((q) => (q.Z - 1 - Bf(q.T) * q.n) / (q.n * q.n)), wZ = pts.map((q) => (q.n * q.n / q.seZ) ** 2);
  const fz = wls(XZ, yZ, wZ), [c0, c1, d0, d1] = fz.beta;
  // u: ln T の 2 次まで(1 次では当ての残りが塊の誤差の 10σ —— 走行の前の面だけを見て足した)
  const XU = pts.map((q) => { const L = Lf(q.T); return [1, L, L * L, q.n, q.n * L]; });
  const yU = pts.map((q) => q.u / (q.T * q.n)), wU = pts.map((q) => (q.T * q.n / q.seU) ** 2);
  const fu = wls(XU, yU, wU), [a0, a1, a2, b0, b1] = fu.beta;
  const Zf = (n, T) => { const L = Lf(T); return 1 + Bf(T) * n + n * n * (c0 + c1 * L + (d0 + d1 * L) * n); };
  const Qf = (n, T) => { const L = Lf(T); return Bf(T) * n + (c0 + c1 * L) * n * n / 2 + (d0 + d1 * L) * n * n * n / 3; };
  const uf = (n, T) => { const L = Lf(T); return T * n * (a0 + a1 * L + a2 * L * L + (b0 + b1 * L) * n); };
  const res = pts.map((q) => ({ n: q.n, T: q.T, rZ: (q.Z - Zf(q.n, q.T)) / q.seZ, rU: (q.u - uf(q.n, q.T)) / q.seU, dZ: q.Z - Zf(q.n, q.T), du: q.u - uf(q.n, q.T) }));
  const chi2Z = res.reduce((s, r) => s + r.rZ ** 2, 0), chi2U = res.reduce((s, r) => s + r.rU ** 2, 0);
  return { Zf, Qf, uf, cZ: fz.beta, cU: fu.beta, res, chi2Z, chi2U, dofZ: pts.length - 4, dofU: pts.length - 5 };
}
const dT_ = (f, n, T) => { const h = 1e-4; return (f(n, T * Math.exp(h)) - f(n, T * Math.exp(-h))) / (2 * h * T); };
const dn_ = (f, n, T) => { const h = 1e-4; return (f(n * Math.exp(h), T) - f(n * Math.exp(-h), T)) / (2 * h * n); };
/** 見込み B のエネルギーの配置の分 e_c = −T² ∂Q/∂T */
export const ecOf = (Qf) => (n, T) => -T * T * dT_(Qf, n, T);
/** 熱を逃がさない道を積む: e(n,T) = 3/2 T + ex(n,T)・p = n T Z(n,T)。n0 → n1・T 始め T0 */
export function adiabat(Zf, ex, n0, n1, T0, K = 4000) {
  const f = (ln, T) => { const n = Math.exp(ln); return n * (T * Zf(n, T) / n - dn_(ex, n, T)) / (1.5 + dT_(ex, n, T)); }; // dT/d ln n
  let ln = Math.log(n0), T = T0; const h = (Math.log(n1) - ln) / K;
  for (let k = 0; k < K; k++) { const k1 = f(ln, T), k2 = f(ln + h / 2, T + h / 2 * k1), k3 = f(ln + h / 2, T + h / 2 * k2), k4 = f(ln + h, T + h * k3); T += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); ln += h; }
  const e = (n, TT) => 1.5 * TT + ex(n, TT);
  return { T: T / T0, Tf: T, p: (n1 / n0) * (T / T0) * Zf(n1, T) / Zf(n0, T0), W: e(n1, T) - e(n0, T0) };
}
/** 外れ Δ = −n² ∂u/∂n − n T² ∂Z/∂T(N あたり) */
export function delta(Zf, uf, n, T) { return -n * n * dn_(uf, n, T) - n * T * T * dT_(Zf, n, T); }
/** 1 周の ∮dQ ÷ T(N あたり)—— 箱の置き方(e = 3/2 T + u) */
export function cycleQT(Zf, uf, n0, n1, T0, K = 2000) {
  const ad = adiabat(Zf, uf, n0, n1, T0), T1 = ad.Tf;
  let s1 = 0; { const h = (Math.log(T0) - Math.log(T1)) / K; for (let k = 0; k <= K; k++) { const T = T1 * Math.exp(k * h), w = k === 0 || k === K ? 0.5 : 1; s1 += w * (1.5 + dT_(uf, n1, T)) * h; } } // ∫ c dT/T = ∫ c d ln T
  let s2 = 0; { const v0 = 1 / n0, v1 = 1 / n1, h = (v0 - v1) / K; for (let k = 0; k <= K; k++) { const v = v1 + k * h, n = 1 / v, w = k === 0 || k === K ? 0.5 : 1; const dedv = -n * n * dn_(uf, n, T0), p = n * T0 * Zf(n, T0); s2 += w * (dedv + p) * h; } s2 /= T0; }
  return { cool: s1, iso: s2, sum: s1 + s2, T1: ad.T };
}
/** (A′) 壁の箱の面の分の Δu(読み —— 一様な密度・g = 1)。X = 壁の間の距離 */
export function surfU(n, X, eps, rc) {
  const m = (z) => { const K = 400, h = (rc - z) / K; let s = 0; for (let k = 0; k <= K; k++) { const r = z + k * h, w = k === 0 || k === K ? 0.5 : 1; s += w * (-eps * (1 - r / rc)) * 2 * Math.PI * (r - z) * h; } return s; }; // (1/r − 1/r_c) r = 1 − r/r_c(r → 0 で有限)
  const zm = Math.min(rc, X), K = 200, h = zm / K; let s = 0; for (let k = 0; k <= K; k++) { const w = k === 0 || k === K ? 0.5 : 1; s += w * m(k * h) * h; }
  return -(n / 2) * (2 / X) * s; // 失う分の符号を返す(m < 0 —— 失うと U が上がる)
}
/** 零試験の式(ファン・デル・ワールスの形 —— 熱力学の関係を満たす) */
export function vdwForms(a, b) {
  return { Zf: (n, T) => 1 / (1 - b * n) - a * n / T, uf: (n, T) => -a * n, Qf: (n, T) => -Math.log(1 - b * n) - a * n / T };
}
