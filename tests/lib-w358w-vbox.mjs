// 第358便w(前倒し —— 探索の第 1 ラウンドの版): **体積の変わる箱で、圧力・体積・温度の関係を、スピンと並進引きずりで当てはめる —— 純関数の lib**
//   原仮定者の回答(2026-11-26)「…粒子と壁も、気体では接触していない。…体積の変わる箱を用意し、圧力、体積、温度の関係を、スピンと並進引きずりでフィットさせる。
//   それにより、温度をスピンと密度で表現出来る。異なるスピンの粒子が混ざっても、互いの軸引きずりで平衡になる。…」(引用の中の語はそのまま)。
//   第356便d の lib(スピンの大きさ・置き方・条件の名)・第356便i の lib(dragVelP —— 零試験の照合だけ)・第355便g の lib(種・冪の傾き)・第337便e の lib(自分の重み B)を import して使い、本文は変えない。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。アナロジーとしての玩具の量。乱数は使わない(定めた種の線形合同)。
//
// ■ 箱: x の向きは周期でない(0 ≤ x ≤ L_x)・y と z は一辺 L の周期(最近の像)。斥力 0・接触の力 0・硬い反射 0・ばね 0。
//   気体の粒: 位置の進み x ← x + h (v + u)(引きずりは座標変換 —— 慣性の速さ v・スピン s は引きずりで変わらない)。
//   (r1) 主 = 慣性の速さ 0(T = 0 —— スピンだけの箱)/比べる列 = 慣性の速さあり(T > 0 —— 並進 + スピン)。
// ■ 壁と仕切り: 粒を面に並べたもの(y・z の格子 —— 間隔 a_w・層 nL 枚・層の間隔 a_w・質量 M_w)。気体の粒とは接触しない(力なし)。
//   壁の粒は並進引きずりの源(速さ 0 か仕切りの速さ・スピン 0)で、気体の粒の重みと分母に入る: w = M_w ÷ (d² + ε²)^(n/2)。
//   壁の粒は受け手でもある(気体の粒から引きずりの速さ u_k を受ける)。止めた壁では u_k を打ち消す(その量を「壁を止めておくのに打ち消す速さ」として数える)。
//   仕切りは剛体で x の向きにだけ動く: 仕切りの位置の進み = 仕切りの粒の u_k の x の成分の、面での平均 U_p(X_p ← X_p + h U_p)。
//   壁の重みの届く距離の切り wRc(読みを確かめる道具 —— 当てはめのノブにしない。既定 ∞): d > wRc の壁の粒は気体の粒の重みと分母に入れない。
//   ジャイロトルクの口(候補 E —— gyroStep の注): gyro null(G0)で、これまでの箱と bit で同じ(零試験 w7)。partDrag 偽で仕切りの位置の進みから引きずりの分 U_p を外す。forcePart 真で、仕切りの粒に返った力積で仕切りの慣性の速さ V_p が変わる(質量 M_w × 粒の数 —— X_p ← X_p + h (U_p + V_p))。
//   ピストン(候補 C の (c1)): 右の壁を仕切りと同じ口で動かし、位置の進みに一定の速さ −u₀ を足す(X_p ← X_p + h (U_p − u₀) —— 座標変換の世界の押し)。
// ■ 気体の粒 i の引きずりの速さ(定義の (D)・(S1) —— 同じ重みと分母):
//   u_i = [c_D Σ_j w_ij (C_j − v_i) + c_S1 Σ_j w_ij s_j × (p_i − p_j)] ÷ W_i・W_i = B + Σ_j w_ij(j は気体の粒と壁・仕切りの粒)
//   (r2) 相手の速さ C_j の 2 つの読み: 'coord'(主)= 相手の位置の進み C_j = v_j + u_j(前の步の u —— 壁は 0・仕切りは U_p)/'inertial'(比べる列)= 慣性の速さ C_j = v_j(壁・仕切りは 0 —— 第356便i の (D) と同じ)。
// ■ 壁・仕切りの粒 k が受ける引きずりの速さ: u_k = [c_D Σ_g w_kg (C_g − 0) + c_S1 Σ_g w_kg s_g × (p_k − p_g)] ÷ (B + Σ_g w_kg)(g は気体の粒だけ —— 壁どうしは同じ剛体か、ともに止まっている)。
// ■ 数える量(A): 箱の外(x < 0 か x > L_x)に居る粒の割合(抜けた割合)・x の帯ごとの密度・壁の粒の u_k の法線の成分(外向きを正 —— 平均と 2 乗の平均)・位置の進みの速さの大きさの分布。
//   数える量(B・C): 仕切りの位置 X_p の時間の進み・落ち着く位置(V₁ ÷ V₂ = X_p ÷ (L_x − X_p))・仕切りを抜けた粒の数。
// ■ 軸引きずり(D の箱 —— 候補の則): 受け手 i の近い面と遠い面(半径 R の両端 p_i ± R û・û = 受け手から源 j への向き)での、源 j の並進引きずりの速さの差分を、受け手に課す回転と読む:
//   ω_ax,i = Σ_j û × [F_j(p_i + R û) − F_j(p_i − R û)] ÷ (2R)・F_j(p) = w_j(p) [C_j + s_j × (p − p_j) − (v_i + s_i × (p − p_i))] ÷ W_i(W_i は受け手の位置の値で固定)
//   (受け手の面の速さとの相対 —— 〔第337便a〕の「差分だけ」の型を、受け手のスピンを含む相対の速さで書いたもの)。スピンの進み: s_i ← s_i + h κ_a ω_ax,i(κ_a = 課す割合 —— 候補のノブ)。
// 記号: N = 気体の粒の数/L = y・z の一辺/L_x = x の長さ/ρ = N ÷ (L² L_x)/h = 刻み/a_w = 壁の粒の間隔/M_w = 壁の粒の質量/nL = 壁の層の数/X_p = 仕切りの位置/U_p = 仕切りの位置の進みの速さ/E = スピンのエネルギー I ω²(粒 1 つあたり —— 三次元で 3 T_s)。
export const LIB_VERSION = 'w358w-vbox-lib-1';
import * as D from './lib-w356d-drageos.mjs';
import * as Li from './lib-w356i-dragbox.mjs';
import * as H from './lib-w355g-heat3d.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';
import * as Y from './lib-w358y-spinheat.mjs';

const I_MOM = D.DECL.I;
export const DECL = Object.freeze({
  h: 0.02, steps: 3000, warm: 800, rho: 0.08, N0: 64, R: H.DECL.R,
  aW: 1, Mw: 1, nL: 1, nW: 2, eps: 0, cD: 1, cS1: 1, reading: 'coord',
  seedK: Object.freeze([0, 1, 2]), nBin: 10, window: H.DECL.window,
  seedBase: 358701, spinSeedBase: 358703, stride: 7919,
});
/** スピンの大きさ(三次元 —— T_s のとき I ω² = 3 T_s) */
export const s0Of = (Ts) => D.s0Of(Ts);
export const eOfTs = (Ts) => 3 * Ts;

/* ───────── 壁・仕切りの粒の並べ方 ───────── */
/** x = x0 の面の y・z の格子(間隔は L ÷ round(L ÷ a_w) —— 周期と合う)。dir = 外向きの符号(層は外向きに a_w ずつ重ねる) */
export function wallSheet(L, x0, aW, nL, dir) {
  const n = Math.max(1, Math.round(L / aW)), a = L / n, P = [];
  for (let l = 0; l < nL; l++) for (let iy = 0; iy < n; iy++) for (let iz = 0; iz < n; iz++) P.push([x0 + dir * l * a, (iy + 0.5) * a, (iz + 0.5) * a]);
  return { pos: P, a, n };
}

/* ───────── 初めの気体(部屋 [x0, x1] × [0, L)² に、ずらした格子 + 揺らし) ───────── */
export function gasInit(N, L, x0, x1, seed, spinSeed, T, Ts, spinMode = 'rand') {
  const rnd = H.lcg(seed), x = [], v = [], s = new Float64Array(3 * N);
  const lx = x1 - x0, ny = Math.max(1, Math.round(Math.cbrt(N * L * L / (lx * lx)) * 1)), nx = Math.max(1, Math.ceil(N / (ny * ny)));
  const ax = lx / nx, ay = L / ny;
  for (let i = 0; i < N; i++) { const ix = i % nx, r = Math.floor(i / nx), iy = r % ny, iz = Math.floor(r / ny) % ny;
    x.push(x0 + (ix + 0.5) * ax + (rnd() - 0.5) * 0.2 * ax, (iy + 0.5) * ay + (rnd() - 0.5) * 0.2 * ay, (iz + 0.5) * ay + (rnd() - 0.5) * 0.2 * ay); }
  for (let i = 0; i < N; i++) for (let a = 1; a < 3; a++) x[3 * i + a] = ((x[3 * i + a] % L) + L) % L;
  for (let i = 0; i < 3 * N; i++) v.push(0);
  if (T > 0) { for (let i = 0; i < 3 * N; i++) { const u1 = rnd(), u2 = rnd(); v[i] = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); }
    for (let a = 0; a < 3; a++) { let sm = 0; for (let i = 0; i < N; i++) sm += v[3 * i + a]; sm /= N; for (let i = 0; i < N; i++) v[3 * i + a] -= sm; }
    const t = H.kinT(v, N, 3, 1); const f = Math.sqrt(T / t); for (let i = 0; i < 3 * N; i++) v[i] *= f; }
  if (Ts > 0) { D.spinsInit(s, N, s0Of(Ts), spinMode === 'x' ? 'z' : spinMode, spinSeed); if (spinMode === 'x') for (let i = 0; i < N; i++) { s[3 * i] = s[3 * i + 2]; s[3 * i + 2] = 0; } }
  return { x, v, s: Array.from(s) };
}

/* ───────── 気体の粒の引きずりの速さ ───────── */
/**
 * g: { N, x, v, s, C(相手の速さ —— 長さ 3N)}・w: { pos(長さ 3K), M, C(長さ 3K —— 源の速さ)}・prm: { cD, cS1, nW, eps, selfW, m, L, perX(x も周期 —— 零試験だけ)}
 * 戻り u(長さ 3N)。和の順は第356便i の dragVelP と同じ(気体の粒 j の順 → 壁の粒)—— 壁なし・x も周期・C = v で dragVelP と同じ数(零試験 w1)。
 */
export function dragGas(g, w, prm, u) {
  const { cD = 0, cS1 = 0, nW = 2, eps = 0, selfW, m = 1, L, perX = false, wRc = Infinity } = prm, N = g.N, x = g.x, v = g.v, s = g.s, C = g.C;
  const e2 = eps * eps, half = nW / 2, iL = 1 / L, K = w ? w.pos.length / 3 : 0, wRc2 = wRc * wRc;
  u.fill(0);
  if (!(cD || cS1)) return u;
  for (let i = 0; i < N; i++) {
    const xi = x[3 * i], yi = x[3 * i + 1], zi = x[3 * i + 2];
    let W = selfW, nx = 0, ny = 0, nz = 0, sx = 0, sy = 0, sz = 0;
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      let dx = xi - x[3 * j], dy = yi - x[3 * j + 1], dz = zi - x[3 * j + 2];
      if (perX) dx -= L * Math.round(dx * iL);
      dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
      const qq = dx * dx + dy * dy + dz * dz + e2, ww = m / (half === 1 ? qq : Math.pow(qq, half));
      W += ww;
      if (cD) { nx += ww * (C[3 * j] - v[3 * i]); ny += ww * (C[3 * j + 1] - v[3 * i + 1]); nz += ww * (C[3 * j + 2] - v[3 * i + 2]); }
      if (cS1) { const a = s[3 * j], b = s[3 * j + 1], c = s[3 * j + 2]; sx += ww * (b * dz - c * dy); sy += ww * (c * dx - a * dz); sz += ww * (a * dy - b * dx); }
    }
    for (let k = 0; k < K; k++) {
      const dx = xi - w.pos[3 * k]; let dy = yi - w.pos[3 * k + 1], dz = zi - w.pos[3 * k + 2];
      dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
      const d2w = dx * dx + dy * dy + dz * dz; if (d2w > wRc2) continue;
      const qq = d2w + e2, ww = w.M / (half === 1 ? qq : Math.pow(qq, half));
      W += ww;
      if (cD) { nx += ww * (w.C[3 * k] - v[3 * i]); ny += ww * (w.C[3 * k + 1] - v[3 * i + 1]); nz += ww * (w.C[3 * k + 2] - v[3 * i + 2]); }
    }
    u[3 * i] = (cD * nx + cS1 * sx) / W; u[3 * i + 1] = (cD * ny + cS1 * sy) / W; u[3 * i + 2] = (cD * nz + cS1 * sz) / W;
  }
  return u;
}

/** 壁・仕切りの粒 k(添字 ks)が気体から受ける引きずりの速さの x の成分(受け手の慣性の速さ 0)。戻り: 長さ ks.length の配列 */
export function dragWallX(g, w, ks, prm) {
  const { cD = 0, cS1 = 0, nW = 2, eps = 0, selfW, m = 1, L } = prm, N = g.N, x = g.x, s = g.s, C = g.C;
  const e2 = eps * eps, half = nW / 2, iL = 1 / L, out = new Float64Array(ks.length);
  for (let q = 0; q < ks.length; q++) {
    const k = ks[q], px = w.pos[3 * k], py = w.pos[3 * k + 1], pz = w.pos[3 * k + 2];
    let W = selfW, nx = 0, sx = 0;
    for (let j = 0; j < N; j++) {
      const dx = px - x[3 * j]; let dy = py - x[3 * j + 1], dz = pz - x[3 * j + 2];
      dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
      const qq = dx * dx + dy * dy + dz * dz + e2, ww = m / (half === 1 ? qq : Math.pow(qq, half));
      W += ww;
      if (cD) nx += ww * C[3 * j];
      if (cS1) { const b = s[3 * j + 1], c = s[3 * j + 2]; sx += ww * (b * dz - c * dy); }
    }
    out[q] = (cD * nx + cS1 * sx) / W;
  }
  return out;
}

/* ───────── 軸引きずり(候補の則 —— 近い面と遠い面の差分)───────── */
/**
 * 受け手 i ごとに ω_ax,i = Σ_j û × [F_j(p_i + R û) − F_j(p_i − R û)] ÷ (2R)(源 j は気体の粒だけ —— 壁の粒はスピン 0・速さ 0 の源として、受け手の面の速さとの相対の項だけ入れる)。
 * F_j(p) = w_j(p) [C_j + s_j × (p − p_j) − v_i − s_i × (p − p_i)] ÷ W_i(W_i は受け手の位置の値 —— 呼ぶ側が渡す Wi)。withTrans 偽で C_j − v_i の項を入れない(スピンの分だけ)。
 */
export function axialOmega(g, w, prm, Wi, R, withTrans, out, noSelf = false) {
  const { nW = 2, eps = 0, m = 1, L } = prm, N = g.N, x = g.x, v = g.v, s = g.s, C = g.C;
  const epsA = prm.epsA == null ? Math.max(eps, R) : prm.epsA;   // 面の点の重みの軟化(既定 = 粒の半径 R —— 面の点が源の芯に重なるときの発散を抑える宣言)
  const e2 = epsA * epsA, half = nW / 2, iL = 1 / L, K = w ? w.pos.length / 3 : 0;
  out.fill(0);
  const wt = (qq, M) => M / (half === 1 ? qq : Math.pow(qq, half));
  for (let i = 0; i < N; i++) {
    let ox = 0, oy = 0, oz = 0;
    const src = (rx, ry, rz, M, cj, sj) => {   // r = p_j − p_i(最近の像)
      const d = Math.hypot(rx, ry, rz); if (!(d > 1e-12)) return;
      const ux = rx / d, uy = ry / d, uz = rz / d;
      // 面の点 p = p_i + σ R û(σ = +1 近い面・−1 遠い面): p − p_j = (σR − d) û・p − p_i = σ R û
      let fx = 0, fy = 0, fz = 0;
      for (const sg of [1, -1]) {
        const l = sg * R - d, ww = wt(l * l + e2, M) * sg;   // 近い面 − 遠い面
        let cx = 0, cy = 0, cz = 0;
        if (withTrans && cj) { cx += cj[0] - v[3 * i]; cy += cj[1] - v[3 * i + 1]; cz += cj[2] - v[3 * i + 2]; }
        if (sj) { cx += l * (sj[1] * uz - sj[2] * uy); cy += l * (sj[2] * ux - sj[0] * uz); cz += l * (sj[0] * uy - sj[1] * ux); }
        const si0 = s[3 * i], si1 = s[3 * i + 1], si2 = s[3 * i + 2], r0 = sg * R;
        if (!noSelf) { cx -= r0 * (si1 * uz - si2 * uy); cy -= r0 * (si2 * ux - si0 * uz); cz -= r0 * (si0 * uy - si1 * ux); }
        fx += ww * cx; fy += ww * cy; fz += ww * cz;
      }
      ox += (uy * fz - uz * fy); oy += (uz * fx - ux * fz); oz += (ux * fy - uy * fx);
    };
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      let rx = x[3 * j] - x[3 * i], ry = x[3 * j + 1] - x[3 * i + 1], rz = x[3 * j + 2] - x[3 * i + 2];
      if (prm.perX) rx -= L * Math.round(rx * iL);
      ry -= L * Math.round(ry * iL); rz -= L * Math.round(rz * iL);
      src(rx, ry, rz, m, [C[3 * j], C[3 * j + 1], C[3 * j + 2]], [s[3 * j], s[3 * j + 1], s[3 * j + 2]]);
    }
    for (let k = 0; k < K; k++) {
      const rx = w.pos[3 * k] - x[3 * i]; let ry = w.pos[3 * k + 1] - x[3 * i + 1], rz = w.pos[3 * k + 2] - x[3 * i + 2];
      ry -= L * Math.round(ry * iL); rz -= L * Math.round(rz * iL);
      src(rx, ry, rz, w.M, [w.C[3 * k], w.C[3 * k + 1], w.C[3 * k + 2]], null);
    }
    const f = 1 / (2 * R * Wi[i]);
    out[3 * i] = ox * f; out[3 * i + 1] = oy * f; out[3 * i + 2] = oz * f;
  }
  return out;
}
/** 受け手の位置での分母 W_i(dragGas と同じ和) */
export function weightsW(g, w, prm) {
  const { nW = 2, eps = 0, selfW, m = 1, L } = prm, N = g.N, x = g.x, e2 = eps * eps, half = nW / 2, iL = 1 / L, K = w ? w.pos.length / 3 : 0, Wi = new Float64Array(N);
  for (let i = 0; i < N; i++) { let W = selfW;
    for (let j = 0; j < N; j++) { if (j === i) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const qq = dx * dx + dy * dy + dz * dz + e2; W += m / (half === 1 ? qq : Math.pow(qq, half)); }
    for (let k = 0; k < K; k++) { const dx = x[3 * i] - w.pos[3 * k]; let dy = x[3 * i + 1] - w.pos[3 * k + 1], dz = x[3 * i + 2] - w.pos[3 * k + 2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const qq = dx * dx + dy * dy + dz * dz + e2; W += w.M / (half === 1 ? qq : Math.pow(qq, half)); }
    Wi[i] = W; }
  return Wi;
}


/* ───────── ジャイロトルクの口(候補 E —— 原仮定者の回答(2026-11-26)の「回転体に、別の回転を加えると発生する力」の読み) ───────── */
/** (Ω-b) 粒 i の所での、まわりの粒(i を除く)と壁の引きずりの速さの場の局所の回転 ½ ∇ × F(中心差分 δ・分母 W_i は固定) */
export function curlOmega(g, w, prm, Wi, out, delta = 0.05) {
  const { cD = 0, cS1 = 0, nW = 2, eps = 0, m = 1, L } = prm, N = g.N, x = g.x, v = g.v, s = g.s, C = g.C, e2 = eps * eps, half = nW / 2, iL = 1 / L, K = w ? w.pos.length / 3 : 0;
  const F = (i, px, py, pz, o) => { let fx = 0, fy = 0, fz = 0;
    for (let j = 0; j < N; j++) { if (j === i) continue; let dx = px - x[3 * j], dy = py - x[3 * j + 1], dz = pz - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
      const qq = dx * dx + dy * dy + dz * dz + e2, ww = m / (half === 1 ? qq : Math.pow(qq, half));
      if (cD) { fx += cD * ww * (C[3 * j] - v[3 * i]); fy += cD * ww * (C[3 * j + 1] - v[3 * i + 1]); fz += cD * ww * (C[3 * j + 2] - v[3 * i + 2]); }
      if (cS1) { const a = s[3 * j], b = s[3 * j + 1], c = s[3 * j + 2]; fx += cS1 * ww * (b * dz - c * dy); fy += cS1 * ww * (c * dx - a * dz); fz += cS1 * ww * (a * dy - b * dx); } }
    for (let k = 0; k < K; k++) { if (!cD) break; const dx = px - w.pos[3 * k]; let dy = py - w.pos[3 * k + 1], dz = pz - w.pos[3 * k + 2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
      const qq = dx * dx + dy * dy + dz * dz + e2, ww = w.M / (half === 1 ? qq : Math.pow(qq, half)); fx += cD * ww * (w.C[3 * k] - v[3 * i]); fy += cD * ww * (w.C[3 * k + 1] - v[3 * i + 1]); fz += cD * ww * (w.C[3 * k + 2] - v[3 * i + 2]); }
    o[0] = fx; o[1] = fy; o[2] = fz; };
  const a = [0, 0, 0], b = [0, 0, 0], J = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];   // J[q][r] = ∂F_q ÷ ∂x_r
  for (let i = 0; i < N; i++) {
    for (let r = 0; r < 3; r++) { const p = [x[3 * i], x[3 * i + 1], x[3 * i + 2]], q = p.slice(); p[r] += delta; q[r] -= delta; F(i, p[0], p[1], p[2], a); F(i, q[0], q[1], q[2], b); for (let qq = 0; qq < 3; qq++) J[qq][r] = (a[qq] - b[qq]) / (2 * delta); }
    const f = 0.5 / Wi[i]; out[3 * i] = f * (J[2][1] - J[1][2]); out[3 * i + 1] = f * (J[0][2] - J[2][0]); out[3 * i + 2] = f * (J[1][0] - J[0][1]);
  }
  return out;
}
/** Rodrigues: ベクトル s を軸 Ω̂ のまわりに角 θ 回す(長さを保つ) */
function rot(sx, sy, sz, ax, ay, az, th) { const c = Math.cos(th), sn = Math.sin(th), d = ax * sx + ay * sy + az * sz; return [sx * c + (ay * sz - az * sy) * sn + ax * d * (1 - c), sy * c + (az * sx - ax * sz) * sn + ay * d * (1 - c), sz * c + (ax * sy - ay * sx) * sn + az * d * (1 - c)]; }
/**
 * ジャイロの步(粒ごと)。G: { mode 'G1'|'G2', omega 'a'|'b', kG(= 1 − f —— 動かなかった分の割合), dir 'u'|'n', src 'self'|'free', react 'none'|'w' }
 * 課す回転 Ω(Ω-a 軸引きずりの差分〔受け手の面の速さを引かない形〕/Ω-b ½∇×F)→ Ω∥ = ŝ·Ω(引きずり回転 —— 座標変換のまま・何もしない)・Ω⊥ = Ω − Ω∥ ŝ。
 * G1: 自転軸を Ω のまわりに角 abs(Ω) h 回す(歳差 —— スピンの大きさを保つ)。G2: G1 + 仕事率 P = kG I ω abs(Ω⊥)² を慣性の速さへ(向き ê: 'u' = u_i の向き/'n' = 重みつきの源の向きから離れる向き)。
 * src 'self': スピンのエネルギーから P h を引く(大きさを縮める —— 足りなければ有るだけ)/'free': 引かない(帳簿が閉じない —— 比べる列)。
 * react 'w': 粒 i が得た運動量を、源 j(気体と壁の粒)へ w_ij ÷ W_i の割合で負にして返す(B ÷ W_i の分は背景へ —— 数える)/'none': 返さない。
 * acc: { wallImp(長さ K の x の力積の和), bg(背景へ行った運動量 3), work(渡した P h の和) } に積む。
 */
export function gyroStep(g, w, prm, G, u, dt, acc, R) {
  const N = g.N, x = g.x, v = g.v, s = g.s, Wi = weightsW(g, w, prm), om = new Float64Array(3 * N);
  if (G.omega === 'a') axialOmega(g, w, prm, Wi, R, true, om, true); else curlOmega(g, w, prm, Wi, om);
  const { nW = 2, eps = 0, m = 1, L } = prm, e2 = eps * eps, half = nW / 2, iL = 1 / L, K = w ? w.pos.length / 3 : 0;
  const dv = new Float64Array(3 * N);
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    let sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2]; const sm = Math.hypot(sx, sy, sz);
    if (!(sm > 0)) continue;
    const hx = sx / sm, hy = sy / sm, hz = sz / sm, par = hx * Ox + hy * Oy + hz * Oz, px = Ox - par * hx, py = Oy - par * hy, pz = Oz - par * hz, Op2 = px * px + py * py + pz * pz;
    [sx, sy, sz] = rot(sx, sy, sz, Ox / Om, Oy / Om, Oz / Om, Om * dt);
    if (G.mode === 'G2' && G.kG > 0 && Op2 > 0) {
      let Ph = G.kG * I_MOM * sm * Op2 * dt;
      if (G.src === 'self') { const es = 0.5 * I_MOM * sm * sm; if (Ph > es) Ph = es; const f = Math.sqrt(Math.max(0, 1 - Ph / es)); sx *= f; sy *= f; sz *= f; }
      let ex, ey, ez;
      if (G.dir === 'n') { ex = 0; ey = 0; ez = 0;
        for (let j = 0; j < N; j++) { if (j === i) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const d = Math.sqrt(dx * dx + dy * dy + dz * dz), ww = m / (half === 1 ? d * d + e2 : Math.pow(d * d + e2, half)); ex += ww * dx / d; ey += ww * dy / d; ez += ww * dz / d; }
        for (let k = 0; k < K; k++) { const dx = x[3 * i] - w.pos[3 * k]; let dy = x[3 * i + 1] - w.pos[3 * k + 1], dz = x[3 * i + 2] - w.pos[3 * k + 2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const d = Math.sqrt(dx * dx + dy * dy + dz * dz), ww = w.M / (half === 1 ? d * d + e2 : Math.pow(d * d + e2, half)); ex += ww * dx / d; ey += ww * dy / d; ez += ww * dz / d; }
      } else { ex = u[3 * i]; ey = u[3 * i + 1]; ez = u[3 * i + 2]; }
      const en = Math.hypot(ex, ey, ez);
      if (en > 0) { ex /= en; ey /= en; ez /= en; const ve = v[3 * i] * ex + v[3 * i + 1] * ey + v[3 * i + 2] * ez, a = -ve + Math.sqrt(ve * ve + 2 * Ph / m);
        dv[3 * i] = a * ex; dv[3 * i + 1] = a * ey; dv[3 * i + 2] = a * ez; acc.work += Ph; }
    }
    s[3 * i] = sx; s[3 * i + 1] = sy; s[3 * i + 2] = sz;
  }
  // 反作用(源へ重みの割合で返す)
  if (G.react === 'w') {
    const back = new Float64Array(3 * N);
    for (let i = 0; i < N; i++) { const qx = m * dv[3 * i], qy = m * dv[3 * i + 1], qz = m * dv[3 * i + 2]; if (!(qx || qy || qz)) continue; const iW = 1 / Wi[i]; let used = 0;
      for (let j = 0; j < N; j++) { if (j === i) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const qq = dx * dx + dy * dy + dz * dz + e2, f = m / (half === 1 ? qq : Math.pow(qq, half)) * iW; used += f; back[3 * j] -= f * qx / m; back[3 * j + 1] -= f * qy / m; back[3 * j + 2] -= f * qz / m; }
      for (let k = 0; k < K; k++) { const dx = x[3 * i] - w.pos[3 * k]; let dy = x[3 * i + 1] - w.pos[3 * k + 1], dz = x[3 * i + 2] - w.pos[3 * k + 2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const qq = dx * dx + dy * dy + dz * dz + e2, f = w.M / (half === 1 ? qq : Math.pow(qq, half)) * iW; used += f; acc.wallImp[k] -= f * qx; }
      const rest = 1 - used; acc.bg[0] -= rest * qx; acc.bg[1] -= rest * qy; acc.bg[2] -= rest * qz; }
    for (let i = 0; i < 3 * N; i++) dv[i] += back[i];
  }
  for (let i = 0; i < 3 * N; i++) v[i] += dv[i];
  return om;
}

/* ───────── 箱の積分器 ───────── */
/**
 * cfg: { mode: 'A'(止めた壁)|'B'(動く仕切り)|'C'(ピストン)|'P'(周期 —— 壁なし・零試験), N(A・C)・N1・N2(B), L, Lx, T(並進の温度 —— r1), Ts・Ts1・Ts2(スピン), spinMode,
 *        aW, Mw, nL, nW, eps, cD, cS1, reading, k(種), steps, warm, dt, xp0(仕切りの初めの位置の割合), u0(ピストンの押し), kA(軸引きずりの割合 —— 0 で無し), axTrans, track(仕切りの位置を何步ごとに記録) }
 */
export function simVbox(cfg) {
  const c = Object.assign({ mode: 'A', T: 0, Ts: 1, spinMode: 'rand', aW: DECL.aW, Mw: DECL.Mw, nL: DECL.nL, nW: DECL.nW, eps: DECL.eps, cD: DECL.cD, cS1: DECL.cS1, reading: DECL.reading,
    k: 0, steps: DECL.steps, warm: DECL.warm, dt: DECL.h, xp0: 0.5, u0: 0, kA: 0, axTrans: true, track: 50, R: DECL.R, gyro: null, forcePart: false, partDrag: true }, cfg);
  const L = c.L, Lx = c.Lx == null ? c.L : c.Lx, dt = c.dt, m = 1, coord = c.reading === 'coord', mode = c.mode;
  const seedOf = (n, add) => DECL.seedBase + n + add + DECL.stride * c.k, spinSeedOf = (n, add) => DECL.spinSeedBase + n + add + DECL.stride * c.k;
  // 気体
  let g, sideOf = null, N;
  if (mode === 'B') {
    const X0 = c.xp0 * Lx, a = gasInit(c.N1, L, 0.5, X0 - 0.5, seedOf(c.N1, 1), spinSeedOf(c.N1, 1), c.T1 == null ? c.T : c.T1, c.Ts1, c.spinMode), b = gasInit(c.N2, L, X0 + 0.5, Lx - 0.5, seedOf(c.N2, 2), spinSeedOf(c.N2, 2), c.T2 == null ? c.T : c.T2, c.Ts2, c.spinMode);
    N = c.N1 + c.N2; g = { N, x: a.x.concat(b.x), v: a.v.concat(b.v), s: a.s.concat(b.s) };
    sideOf = new Int8Array(N); for (let i = c.N1; i < N; i++) sideOf[i] = 1;
  } else if (mode === 'P') {
    N = c.N; const st = Li.initState(N, L, c.T, c.k, 1, c.spinMode);
    g = { N, x: Array.from(st.x), v: Array.from(st.v), s: Array.from(st.s) };
    if (c.Ts !== c.T) D.spinsInit(g.s, N, s0Of(c.Ts), c.spinMode, Li.spinSeedOf(N, c.k));
  } else {
    N = c.N; const a = gasInit(N, L, 0.5, (mode === 'C' ? c.xp0 * Lx : Lx) - 0.5, seedOf(N, 0), spinSeedOf(N, 0), c.T, c.Ts, c.spinMode);
    g = { N, x: a.x, v: a.v, s: a.s };
  }
  g.x = Float64Array.from(g.x); g.v = Float64Array.from(g.v); g.s = Float64Array.from(g.s);
  g.C = Float64Array.from(g.v);
  // 壁・仕切り
  let wl = null, wr = null, wp = null;
  if (mode !== 'P') { wl = wallSheet(L, 0, c.aW, c.nL, -1); wr = wallSheet(L, Lx, c.aW, c.nL, +1); }
  let Xp = mode === 'B' ? c.xp0 * Lx : mode === 'C' ? c.xp0 * Lx : null;
  if (mode === 'B') wp = wallSheet(L, Xp, c.aW, 1, +1);
  // 右の壁は C ではピストン(動く)
  const fixedPos = [], movPos = [];
  if (wl) for (const p of wl.pos) fixedPos.push(p);
  if (wr && mode !== 'C') for (const p of wr.pos) fixedPos.push(p);
  if (mode === 'C') for (const p of wr.pos) movPos.push([p[0] - Lx + Xp, p[1], p[2]]);
  if (wp) for (const p of wp.pos) movPos.push(p);
  const K = fixedPos.length + movPos.length, nFix = fixedPos.length;
  const w = K ? { pos: new Float64Array(3 * K), M: c.Mw, C: new Float64Array(3 * K) } : null;
  // movPos の x は初めの X_p に合わせてある —— off で今の X_p へ
  const movX0 = movPos.map((p) => p[0]);
  const setW2 = () => { if (!w) return; for (let q = 0; q < nFix; q++) for (let a = 0; a < 3; a++) w.pos[3 * q + a] = fixedPos[q][a];
    const X0 = c.xp0 * Lx; for (let q = 0; q < movPos.length; q++) { w.pos[3 * (nFix + q)] = movX0[q] + (Xp - X0); w.pos[3 * (nFix + q) + 1] = movPos[q][1]; w.pos[3 * (nFix + q) + 2] = movPos[q][2]; } };
  setW2();
  const movIdx = Array.from({ length: movPos.length }, (_, q) => nFix + q);
  const rIdx = mode === 'A' ? Array.from({ length: wr.pos.length }, (_, q) => wl.pos.length + q) : [], lIdx = wl ? Array.from({ length: wl.pos.length }, (_, q) => q) : [];
  const rho = N / (L * L * Lx);
  const prm = { cD: c.cD, cS1: c.cS1, nW: c.nW, eps: c.eps, selfW: selfWeightB(m, rho, c.eps, c.nW), m, L, perX: mode === 'P', wRc: c.wRc == null ? Infinity : c.wRc };
  const prmW = Object.assign({}, prm, { perX: false });
  const u = new Float64Array(3 * N), om = new Float64Array(3 * N);
  const KE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * g.v[i] * g.v[i]; return e; };
  const spinE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I_MOM * g.s[i] * g.s[i]; return e; };
  const ke0 = KE(), es0 = spinE();
  const nBin = DECL.nBin, prof = new Float64Array(nBin);
  let nMeas = 0, outFrac = 0, pushL = 0, pushR = 0, pushL2 = 0, pushR2 = 0, sp = 0, sp2 = 0, spNear = 0, nNear = 0, spBulk = 0, nBulk = 0, xpSum = 0, xpSq = 0, Up = 0, crossP = 0;
  const xpTrack = [], outTrack = [];
  const acc = { wallImp: new Float64Array(K), bg: [0, 0, 0], work: 0 }; let Vp = 0, impMeasL = 0, impMeasR = 0, impMeasP = 0, wallImpPrev = new Float64Array(K); const Mp = c.Mw * movIdx.length; const eTrack = [];
  const momTot = () => { const o = [0, 0, 0]; for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) o[a] += g.v[3 * i + a]; return o; }; const p0 = momTot();
  const sideNow = () => { let n1 = 0; for (let i = 0; i < N; i++) if (g.x[3 * i] < Xp) n1++; return n1; };
  for (let st = 0; st < c.steps; st++) {
    // 相手の速さ C(r2)
    if (coord) { for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i]; if (w) for (const q of movIdx) w.C[3 * q] = Up + Vp; }
    else { for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i]; if (w) for (const q of movIdx) w.C[3 * q] = Vp; }
    dragGas(g, w, prm, u);
    const meas = st >= c.warm;
    // 動く壁(仕切り・ピストン)
    if (movIdx.length) { const ux = dragWallX(g, w, movIdx, prmW); let sm = 0; for (let q = 0; q < ux.length; q++) sm += ux[q]; Up = c.partDrag ? sm / ux.length : 0; }
    if (meas && mode === 'A') {
      const a = dragWallX(g, w, lIdx, prmW), b = dragWallX(g, w, rIdx, prmW);
      let ml = 0, mr = 0, ql = 0, qr = 0; for (let q = 0; q < a.length; q++) { ml -= a[q]; ql += a[q] * a[q]; } for (let q = 0; q < b.length; q++) { mr += b[q]; qr += b[q] * b[q]; }
      pushL += ml / a.length; pushR += mr / b.length; pushL2 += ql / a.length; pushR2 += qr / b.length;
    }
    // ジャイロの步(候補 E —— 位置の進みの前の位置で Ω を作る。慣性の速さの変わりは次の步から効く)
    if (c.gyro && c.gyro.mode !== 'G0') {
      gyroStep(g, w, prm, c.gyro, u, dt, acc, c.R);
      if (K) { let dL = 0, dR = 0, dP = 0; for (const q of lIdx) dL += acc.wallImp[q] - wallImpPrev[q]; for (const q of rIdx) dR += acc.wallImp[q] - wallImpPrev[q]; for (const q of movIdx) dP += acc.wallImp[q] - wallImpPrev[q]; wallImpPrev.set(acc.wallImp);
        if (meas) { impMeasL -= dL; impMeasR += dR; impMeasP += dP; }
        if (c.forcePart && Mp > 0) Vp += dP / Mp; }
    }
    // 位置の進み
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < N; i++) { g.x[3 * i + 1] -= L * Math.floor(g.x[3 * i + 1] / L); g.x[3 * i + 2] -= L * Math.floor(g.x[3 * i + 2] / L); if (mode === 'P') g.x[3 * i] -= L * Math.floor(g.x[3 * i] / L); }
    if (movIdx.length) { Xp += dt * (Up + Vp - (mode === 'C' ? c.u0 : 0)); setW2(); }
    // 軸引きずり(候補の則)
    if (c.kA > 0) { const Wi = weightsW(g, w, prm); axialOmega(g, w, prm, Wi, c.R, c.axTrans, om); for (let i = 0; i < 3 * N; i++) g.s[i] += dt * c.kA * om[i]; }
    if (meas) {
      nMeas++;
      let out = 0;
      const xR = mode === 'C' ? Xp : Lx;
      for (let i = 0; i < N; i++) {
        const xi = g.x[3 * i]; if (xi < 0 || xi > xR) out++;
        else { const b = Math.min(nBin - 1, Math.floor(xi / xR * nBin)); prof[b]++; }
        const cs = Math.hypot(g.v[3 * i] + u[3 * i], g.v[3 * i + 1] + u[3 * i + 1], g.v[3 * i + 2] + u[3 * i + 2]);
        sp += cs; sp2 += cs * cs;
        const dw = Math.min(Math.abs(xi), Math.abs(xR - xi), Xp != null && mode === 'B' ? Math.abs(xi - Xp) : Infinity);
        if (dw < 1) { spNear += cs; nNear++; } else { spBulk += cs; nBulk++; }
      }
      outFrac += out / N;
      if (Xp != null) { xpSum += Xp; xpSq += Xp * Xp; }
    }
    if (c.track && st % c.track === 0) { eTrack.push([KE(), spinE()]); if (Xp != null) xpTrack.push(Xp); let out = 0; const xR = mode === 'C' ? Xp : Lx; for (let i = 0; i < N; i++) { const xi = g.x[3 * i]; if (xi < 0 || xi > xR) out++; } outTrack.push(out / N); }
  }
  if (mode === 'B') { let wrong = 0; for (let i = 0; i < N; i++) { const side = g.x[3 * i] < Xp ? 0 : 1; if (side !== sideOf[i]) wrong++; } crossP = wrong / N; }
  const area = L * L, profN = Array.from(prof, (t) => t / (nMeas * N));
  const r = { mode, N, L, Lx, rho, T: c.T, k: c.k, nMeas, outFrac: outFrac / nMeas, outEnd: outTrack.length ? outTrack[outTrack.length - 1] : null, prof: profN,
    pushL: pushL / nMeas, pushR: pushR / nMeas, pushL2: pushL2 / nMeas, pushR2: pushR2 / nMeas, area,
    spMean: sp / (nMeas * N), spRms: Math.sqrt(sp2 / (nMeas * N)), spNear: nNear ? spNear / nNear : null, spBulk: nBulk ? spBulk / nBulk : null, nearFrac: nNear / (nNear + nBulk),
    ke0, ke1: KE(), es0, es1: spinE(), dKE: KE() - ke0, dEs: spinE() - es0 };
  if (Xp != null) { const xm = xpSum / nMeas; Object.assign(r, { xpMean: xm, xpSd: Math.sqrt(Math.max(0, xpSq / nMeas - xm * xm)), xpEnd: Xp, xpTrack, crossP, nLeftEnd: sideNow() }); }
  r.outTrack = outTrack; r.eTrack = eTrack;
  { const tM = nMeas * dt; r.impL = impMeasL / (tM * area); r.impR = impMeasR / (tM * area); r.impP = impMeasP / (tM * area); r.work = acc.work; r.bg = acc.bg; r.mom0 = p0; r.mom1 = momTot(); r.eSum0 = ke0 + es0; r.eSum1 = KE() + spinE(); r.Vp = Vp; }
  if (c.keep) r.g = { x: Array.from(g.x), s: Array.from(g.s) };
  return r;
}

/* ───────── 混ぜた箱(D —— 周期の箱・スピンの大きさの違う 2 種・軸引きずりの候補の則) ───────── */
/**
 * cfg: { N, L, Ts1, Ts2(偶数番の粒 / 奇数番の粒), kA, axTrans, axSelf(偽で受け手の面の速さを引かない), kx(枝 y の則の係数 —— 比べる列), k, steps, every, dt, gyro(在れば同時に入れる), T }
 * 戻り: esTrack([種 1 の平均のスピンのエネルギー, 種 2 の平均, 慣性の運動エネルギーの平均] の時間の列)・Ltot0/1(Σ I ω)・es0/es1・stag0/1(Σ (−1)^i I ω の大きさ —— 交互の和)
 */
export function mixRun(cfg) {
  const c = Object.assign({ steps: 1500, every: 50, dt: DECL.h, k: 0, T: 0, kA: 0, axTrans: false, axSelf: true, kx: 0, cD: 1, cS1: 1, nW: 2, eps: 0, spinMode: 'rand', R: DECL.R }, cfg);
  const N = c.N, L = c.L, dt = c.dt, st = Li.initState(N, L, c.T, c.k, 1, 'rand');
  const g = { N, x: Float64Array.from(st.x), v: Float64Array.from(st.v), s: new Float64Array(3 * N), C: new Float64Array(3 * N) };
  D.spinsInit(g.s, N, 1, c.spinMode, Li.spinSeedOf(N, c.k));
  for (let i = 0; i < N; i++) { const f = s0Of(i % 2 === 0 ? c.Ts1 : c.Ts2); for (let a = 0; a < 3; a++) g.s[3 * i + a] *= f; }
  const prm = { cD: c.cD, cS1: c.cS1, nW: c.nW, eps: c.eps, selfW: selfWeightB(1, N / (L * L * L), c.eps, c.nW), m: 1, L, perX: true };
  const u = new Float64Array(3 * N), om = new Float64Array(3 * N), acc = { wallImp: new Float64Array(0), bg: [0, 0, 0], work: 0 };
  const sums = () => { let e1 = 0, e2 = 0, ke = 0; const Lt = [0, 0, 0], Sg = [0, 0, 0]; for (let i = 0; i < N; i++) { let q = 0; for (let a = 0; a < 3; a++) { q += 0.5 * I_MOM * g.s[3 * i + a] ** 2; Lt[a] += I_MOM * g.s[3 * i + a]; Sg[a] += (i % 2 ? -1 : 1) * I_MOM * g.s[3 * i + a]; ke += 0.5 * g.v[3 * i + a] ** 2; } if (i % 2 === 0) e1 += q; else e2 += q; }
    return { e1: e1 / Math.ceil(N / 2), e2: e2 / Math.floor(N / 2), ke: ke / N, Lt, Sg, es: e1 + e2, keT: ke }; };
  const s0 = sums(), esTrack = [];
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) { const q = sums(); esTrack.push([q.e1, q.e2, q.ke]); }
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    dragGas(g, null, prm, u);
    if (c.gyro) gyroStep(g, null, prm, c.gyro, u, dt, acc, c.R);
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    if (c.kA > 0) { const Wi = weightsW(g, null, prm); axialOmega(g, null, prm, Wi, c.R, c.axTrans, om, !c.axSelf); for (let i = 0; i < 3 * N; i++) g.s[i] += dt * c.kA * om[i]; }
    if (c.kx > 0) Y.exchangeSpins(3, g.x, g.s, N, prm, c.kx, dt, L);   // 比べる列: 枝 y の候補の則(回転の口を対称に —— Σ I ω を保つ)
  }
  const s1 = sums(); esTrack.push([s1.e1, s1.e2, s1.ke]);
  return { N, L, esTrack, Ltot0: s0.Lt, Ltot1: s1.Lt, stag0: Math.hypot(...s0.Sg), stag1: Math.hypot(...s1.Sg), es0: s0.es, es1: s1.es, ke0: s0.keT, ke1: s1.keT };
}

/* ───────── 冪の当てはめ(最小二乗 —— log の 2 変数) ───────── */
/** y = a x1 + b x2 + c の最小二乗(log をとった値を渡す) */
export function fit2(x1, x2, y) {
  const n = y.length; let s1 = 0, s2 = 0, sy = 0; for (let i = 0; i < n; i++) { s1 += x1[i]; s2 += x2[i]; sy += y[i]; } const m1 = s1 / n, m2 = s2 / n, my = sy / n;
  let a11 = 0, a12 = 0, a22 = 0, b1 = 0, b2 = 0; for (let i = 0; i < n; i++) { const p = x1[i] - m1, q = x2[i] - m2, r = y[i] - my; a11 += p * p; a12 += p * q; a22 += q * q; b1 += p * r; b2 += q * r; }
  const det = a11 * a22 - a12 * a12, a = (b1 * a22 - b2 * a12) / det, b = (a11 * b2 - a12 * b1) / det, cc = my - a * m1 - b * m2;
  let res = 0; for (let i = 0; i < n; i++) { const e = y[i] - (a * x1[i] + b * x2[i] + cc); res += e * e; }
  return { a, b, c: cc, rms: Math.sqrt(res / n) };
}
export const slope = H.slope;
export function spread(vals) { const f = vals.filter((t) => Number.isFinite(t)); const mean = f.reduce((t, x) => t + x, 0) / f.length; return { mean, half: (Math.max(...f) - Math.min(...f)) / 2, n: f.length, vals }; }

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {}, rnd = H.lcg(358711), N = 9, L = 5;
  const xs = Float64Array.from({ length: 3 * N }, () => 4 * rnd()), vs = Float64Array.from({ length: 3 * N }, () => rnd() - 0.5), ss = Float64Array.from({ length: 3 * N }, () => 2 * rnd() - 1);
  // w1: 壁なし・x も周期・C = v で、第356便i の dragVelP と同じ数((D)・(S1)・両方)
  z.w1 = [[1, 0], [0, 1], [1, 1]].map(([cD, cS1]) => { const a = Li.dragVelP(xs, vs, ss, N, { cD, cS1, cS2: 0, nW: 2, eps: 0, selfW: 0.7, m: 1 }, new Float64Array(3 * N), L);
    const b = dragGas({ N, x: xs, v: vs, s: ss, C: vs }, null, { cD, cS1, nW: 2, eps: 0, selfW: 0.7, m: 1, L, perX: true }, new Float64Array(3 * N)); return Math.max(...a.map((t, i) => Math.abs(t - b[i]))); });
  // w2: 周期の箱(mode P・reading inertial)の走行は、第356便i の simulatePBC と同じ終わりの位置((T+S1)・粒 27)
  { const Lp = H.boxL(27, 0.08, 3), a = Li.simulatePBC({ N: 27, L: Lp, T: 1, cond: 'TS', sKind: 'S1', steps: 200, warm: 0, keepX: true });
    const b = simVbox({ mode: 'P', N: 27, L: Lp, T: 1, Ts: 1, cD: 0, cS1: 1, reading: 'inertial', steps: 200, warm: 0, track: 0, keep: true });
    let mx = 0; for (let i = 0; i < 81; i++) { let d = a.x[i] - b.g.x[i]; d -= Lp * Math.round(d / Lp); mx = Math.max(mx, Math.abs(d)); } z.w2 = mx; }
  // w3: 座標変換の口は慣性の運動エネルギー・スピンのエネルギーを変えない(A・B の箱 —— 丁度 0)
  z.w3 = [simVbox({ mode: 'A', N: 27, L: 6, T: 1, Ts: 1, steps: 120, warm: 20 }), simVbox({ mode: 'B', N1: 14, N2: 13, L: 6, Lx: 8, T: 0, Ts1: 1, Ts2: 2, steps: 120, warm: 20 })].map((r) => ({ dKE: r.dKE, dEs: r.dEs }));
  // w4: 1 粒と止めた壁の 1 枚の閉じた形(c_D 1・C = v・スピン 0): u = −v Σ_k w_k ÷ (B + Σ_k w_k)
  { const wpos = wallSheet(4, 0, 1, 1, -1).pos, W = { pos: Float64Array.from(wpos.flat()), M: 3, C: new Float64Array(3 * wpos.length) }, v1 = Float64Array.from([0.4, -0.3, 0.2]), p = Float64Array.from([0.9, 1.3, 2.2]);
    const uu = dragGas({ N: 1, x: p, v: v1, s: new Float64Array(3), C: v1 }, W, { cD: 1, cS1: 0, nW: 2, eps: 0, selfW: 0.7, m: 1, L: 4 }, new Float64Array(3));
    let sw = 0; for (const q of wpos) { let dy = p[1] - q[1], dz = p[2] - q[2]; dy -= 4 * Math.round(dy / 4); dz -= 4 * Math.round(dz / 4); sw += 3 / ((p[0] - q[0]) ** 2 + dy * dy + dz * dz); }
    z.w4 = Math.max(...[0, 1, 2].map((a) => Math.abs(uu[a] + v1[a] * sw / (0.7 + sw)))); }
  // w5: 軸引きずりの赤道面の係数(静止の 2 粒・受け手のスピン 0・源のスピン s ⊥ û・遠い所 d ≫ R): ω_ax ÷ (w s ÷ W) → 1 − α(α = 2 で −1)
  { const d = 40, R = 0.5, x = Float64Array.from([0, 0, 0, d, 0, 0]), s = Float64Array.from([0, 0, 0, 0, 0, 1]), v0 = new Float64Array(6);
    const prm = { nW: 2, eps: 0, m: 1, L: 1e9, selfW: 0.7 }, Wi = Float64Array.from([0.7, 0.7]), o = new Float64Array(6);
    axialOmega({ N: 2, x, v: v0, s, C: v0 }, null, prm, Wi, R, true, o); z.w5 = o[2] / ((1 / (d * d)) * 1 / 0.7); }
  // w6: 定めた手順(同じ入力で同じ数)
  { const cf = { mode: 'B', N1: 10, N2: 10, L: 5, Lx: 7, Ts1: 1, Ts2: 1, steps: 60, warm: 10 }; z.w6 = [simVbox(cf).xpEnd, simVbox(cf).xpEnd]; }
  // w7: ジャイロの係数 0(G2・kG 0・react none)は G0 と同じ慣性の速さ(歳差は入る —— スピンの大きさは保つ)/ G0 の gyro null と mode 'G0' は bit で同じ
  { const cf = { mode: 'A', N: 20, L: 5, Lx: 5, Ts: 1, steps: 80, warm: 10, keep: true };
    const a = simVbox(cf), b = simVbox(Object.assign({ gyro: { mode: 'G0' } }, cf)), c = simVbox(Object.assign({ gyro: { mode: 'G2', omega: 'a', kG: 0, dir: 'u', src: 'self', react: 'none' } }, cf));
    z.w7 = { g0same: a.g.x.every((t, i) => t === b.g.x[i]), kG0dKE: c.dKE, kG0esRel: Math.abs(c.es1 - c.es0) / c.es0 }; }
  // w8: G2(S-self・react none)は「スピンのエネルギー + 慣性の運動エネルギー」の和を保つ(丸めの内)
  { const r = simVbox({ mode: 'A', N: 20, L: 5, Lx: 5, Ts: 1, steps: 150, warm: 10, gyro: { mode: 'G2', omega: 'a', kG: 1, dir: 'u', src: 'self', react: 'none' } }); z.w8 = { rel: Math.abs(r.eSum1 - r.eSum0) / r.eSum0, work: r.work, dKE: r.dKE }; }
  // w9: (Ω-b) の中心差分は、1 つの源の (S1) の場の閉じた形 ½∇×(w s × r ÷ W)と合う(粒 2 つ・x は周期でない)
  { const xx = Float64Array.from([0, 0, 0, 3, 0.5, -0.4]), ss = Float64Array.from([0, 0, 0, 0.3, -0.7, 1.1]), v0 = new Float64Array(6), o = new Float64Array(6), Wi = Float64Array.from([0.9, 0.9]);
    curlOmega({ N: 2, x: xx, v: v0, s: ss, C: v0 }, null, { cD: 0, cS1: 1, nW: 2, eps: 0, m: 1, L: 1e9 }, Wi, o, 1e-4);
    // 閉じた形: ∇×(f(r) s × r) = s (2 f + r f′) − (s·r̂) r̂ r f′ ・f = 1 ÷ r²(r = p_0 − p_1)
    const r = [-3, -0.5, 0.4], d = Math.hypot(...r), f = 1 / (d * d), fp = -2 / (d * d * d), sr = (0.3 * r[0] - 0.7 * r[1] + 1.1 * r[2]) / d, sv = [0.3, -0.7, 1.1];
    const ex = sv.map((t, a) => 0.5 / 0.9 * (t * (2 * f + d * fp) - sr * (r[a] / d) * d * fp)); z.w9 = Math.max(...[0, 1, 2].map((a) => Math.abs(o[a] - ex[a]))) / Math.max(...ex.map(Math.abs)); }
  return z;
}
export function pureGates(z) {
  return {
    w1_sameAsDragVelP: z.w1.every((t) => t === 0),
    w2_pbcSameAsI: z.w2 <= 1e-9,
    w3_noHeat: z.w3.every((r) => r.dKE === 0 && r.dEs === 0),
    w4_wallClosed: z.w4 <= 1e-15,
    w5_axialEquator: Math.abs(z.w5 + 1) <= 0.01,
    w6_determ: z.w6[0] === z.w6[1],
    w7_gyroOff: z.w7.g0same && z.w7.kG0dKE === 0 && z.w7.kG0esRel <= 1e-12,
    w8_gyroEnergy: z.w8.rel <= 1e-12 && z.w8.work > 0 && z.w8.dKE > 0,
    w9_curlClosed: z.w9 <= 1e-6,
  };
}
