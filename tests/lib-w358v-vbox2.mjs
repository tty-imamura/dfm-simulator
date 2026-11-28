// 第358便v(前倒し —— 探索の第 2 ラウンドの版): **体積の変わる箱で、ジャイロトルクの口で生まれる力が、理想気体の形に寄るか —— 純関数の lib**
//   第 1 ラウンドの lib(tests/lib-w358w-vbox.mjs)を import して口を借り、本文は変えない。足りない口はここに置き、同じ入力で第 1 ラウンドの数と同じになる零試験を置く(v1〜v4)。
//   原仮定者の回答(2026-11-26)「…新しい解釈として、回転体に、別の回転を加えると発生する力をジャイロトルクとする。ジャイロトルクにより、座標変換である引きずりから、力を生み出す事が出来る。
//   位置エネルギーが運動エネルギーに変わる現象に似ている」/これまでの整理「「トルク=慣性モーメント*自転速度*直交する回転成分」が、自転方向に90度ズレた力で現れる」(引用の中の語はそのまま)。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。乱数は使わない(定めた種の線形合同)。
//
// ■ 足した口(どれも「候補」):
//   (1) ジャイロの步 G2(第 1 ラウンドの gyroStep の写し —— 壁に渡る力積を、押された粒の壁からの距離の帯ごとに分けて積む)。零試験 v2 で gyroStep と bit で同じ。
//   (2) 力の形 GF(戻りの道の候補 R-b): トルク τ_i = I ω_i abs(Ω⊥,i)(整理の文の式)を、粒の半径 R を腕として力 f_i = k_F τ_i ÷ R・向き ê_i(F-n)に読む。
//       Δv_i = f_i ê_i h ÷ m。慣性の運動エネルギーの増減 ΔK_i を、その粒のスピンのエネルギーから引く(ΔK_i < 0 ならスピンへ戻る —— 符号つきの帳簿)。
//       反作用 'wE': −m Δv_i を源へ重みの割合で返し、源の粒の運動エネルギーの増減も、その源のスピンから引く(帳簿が閉じる —— スピンが 0 で足りない分は漏れとして数える)。
//   (3) 戻りの道の候補 R-a: 慣性の速さの相対の場の局所の回転 Ω_v(curlOmega に c_S1 0・相手の速さ C = v を渡したもの)の直交成分の仕事率
//       P_back = k_R I max(ω, abs(Ω_v)) abs(Ω_v⊥)² を、その粒の慣性の運動エネルギーからスピンへ渡す(第 1 ラウンドの口の逆向きの帳簿)。
//   (4) 保ち方: 'H1' スピンのエネルギーの和を步ごとに初めの値へ掛け直し、同じ分を慣性の運動エネルギーから引く(全体の v を一様に縮める —— 足りなければ 0 で止め、数える)/
//       'H2' スピンのエネルギーの和を初めの値・慣性の運動エネルギーの和を K* = q E_s0 へ、步ごとに掛け直す(2 つの溜め —— 分け前を入力にする比べる列)。
//   (5) 引きずりの形: 'mean'(定義 —— 重みつきの平均 ÷ (B + Σ w))/'sum'(候補 —— 重みの和で割らず、物差しの定数 W_ref = B(ρ_ref) + Σ_ref で割る)。
//   (6) 仕切りの減衰(候補): 力で進める仕切りの慣性の速さに V_p ← V_p − γ V_p h。
// 記号は第 1 ラウンドの lib と同じ。E = 粒 1 つあたりのスピンのエネルギー I ω²(三次元で 3 T_s)。
export const LIB_VERSION = 'w358v-vbox2-lib-1';
import * as V from './lib-w358w-vbox.mjs';
import * as D from './lib-w356d-drageos.mjs';
import * as Li from './lib-w356i-dragbox.mjs';
import { selfWeightB } from './lib-w337e-fluid.mjs';

const I_MOM = D.DECL.I;
export const DECL = Object.freeze({ h: 0.02, rho: 0.08, R: V.DECL.R, I: I_MOM, bands: Object.freeze([1, 2, 3]), seedK: Object.freeze([0, 1, 2, 3, 4, 5]) });

/* ───────── 引きずりの速さ(平均の形と和の形)───────── */
/** 第 1 ラウンドの dragGas の写し。prm.Wref が在れば「和の形」(W_i の代わりに定数 W_ref で割る)。Wref なしで dragGas と bit で同じ(零試験 v1) */
export function dragGas2(g, w, prm, u, Wout) {
  const { cD = 0, cS1 = 0, nW = 2, eps = 0, selfW, m = 1, L, perX = false, wRc = Infinity, Wref = null } = prm, N = g.N, x = g.x, v = g.v, s = g.s, C = g.C;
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
    if (Wout) Wout[i] = W;
    const Wd = Wref == null ? W : Wref;
    u[3 * i] = (cD * nx + cS1 * sx) / Wd; u[3 * i + 1] = (cD * ny + cS1 * sy) / Wd; u[3 * i + 2] = (cD * nz + cS1 * sz) / Wd;
  }
  return u;
}
/** 壁・仕切りの粒の受ける引きずりの速さの x の成分(第 1 ラウンドの dragWallX の写し + 和の形) */
export function dragWallX2(g, w, ks, prm) {
  if (prm.Wref == null) return V.dragWallX(g, w, ks, prm);
  const { cD = 0, cS1 = 0, nW = 2, eps = 0, m = 1, L, Wref } = prm, N = g.N, x = g.x, s = g.s, C = g.C;
  const e2 = eps * eps, half = nW / 2, iL = 1 / L, out = new Float64Array(ks.length);
  for (let q = 0; q < ks.length; q++) {
    const k = ks[q], px = w.pos[3 * k], py = w.pos[3 * k + 1], pz = w.pos[3 * k + 2];
    let nx = 0, sx = 0;
    for (let j = 0; j < N; j++) {
      const dx = px - x[3 * j]; let dy = py - x[3 * j + 1], dz = pz - x[3 * j + 2];
      dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL);
      const qq = dx * dx + dy * dy + dz * dz + e2, ww = m / (half === 1 ? qq : Math.pow(qq, half));
      if (cD) nx += ww * C[3 * j];
      if (cS1) { const b = s[3 * j + 1], c = s[3 * j + 2]; sx += ww * (b * dz - c * dy); }
    }
    out[q] = (cD * nx + cS1 * sx) / Wref;
  }
  return out;
}

/* ───────── 課される回転・向き・反作用の分け方(共通の口)───────── */
function omegaOf(g, w, prm, G, Wi, R) {
  const N = g.N, om = new Float64Array(3 * N), Wd = prm.Wref == null ? Wi : Float64Array.from({ length: N }, () => prm.Wref);
  if (G.omega === 'a') V.axialOmega(g, w, prm, Wd, R, true, om, true); else V.curlOmega(g, w, prm, Wd, om);
  return om;
}
/** F-n の向き(重みつきの源の向きから離れる向き)。norm 偽なら規格化しない(W_i で割った異方の大きさ —— 比べる列) */
function awayDir(g, w, prm, i, Wi, norm) {
  const { nW = 2, eps = 0, m = 1, L } = prm, N = g.N, x = g.x, e2 = eps * eps, half = nW / 2, iL = 1 / L, K = w ? w.pos.length / 3 : 0;
  let ex = 0, ey = 0, ez = 0;
  for (let j = 0; j < N; j++) { if (j === i) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const d = Math.sqrt(dx * dx + dy * dy + dz * dz), ww = m / (half === 1 ? d * d + e2 : Math.pow(d * d + e2, half)); ex += ww * dx / d; ey += ww * dy / d; ez += ww * dz / d; }
  for (let k = 0; k < K; k++) { const dx = x[3 * i] - w.pos[3 * k]; let dy = x[3 * i + 1] - w.pos[3 * k + 1], dz = x[3 * i + 2] - w.pos[3 * k + 2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const d = Math.sqrt(dx * dx + dy * dy + dz * dz), ww = w.M / (half === 1 ? d * d + e2 : Math.pow(d * d + e2, half)); ex += ww * dx / d; ey += ww * dy / d; ez += ww * dz / d; }
  const en = Math.hypot(ex, ey, ez);
  if (!(en > 0)) return null;
  if (norm) return [ex / en, ey / en, ez / en];
  return [ex / Wi[i], ey / Wi[i], ez / Wi[i]];
}
/** 反作用: 粒 i の運動量の変わり q を、源へ w_ij ÷ W_i の割合で負にして返す。壁の粒の x の力積は acc.wallImp[k] と、帯 band の acc.bandImp[side][band] に積む */
function giveBack(g, w, prm, i, qx, qy, qz, Wi, back, acc, band) {
  const { nW = 2, eps = 0, m = 1, L } = prm, N = g.N, x = g.x, e2 = eps * eps, half = nW / 2, iL = 1 / L, K = w ? w.pos.length / 3 : 0;
  const iW = 1 / Wi[i]; let used = 0;
  for (let j = 0; j < N; j++) { if (j === i) continue; let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; if (prm.perX) dx -= L * Math.round(dx * iL); dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const qq = dx * dx + dy * dy + dz * dz + e2, f = m / (half === 1 ? qq : Math.pow(qq, half)) * iW; used += f; back[3 * j] -= f * qx / m; back[3 * j + 1] -= f * qy / m; back[3 * j + 2] -= f * qz / m; }
  for (let k = 0; k < K; k++) { const dx = x[3 * i] - w.pos[3 * k]; let dy = x[3 * i + 1] - w.pos[3 * k + 1], dz = x[3 * i + 2] - w.pos[3 * k + 2]; dy -= L * Math.round(dy * iL); dz -= L * Math.round(dz * iL); const qq = dx * dx + dy * dy + dz * dz + e2, f = w.M / (half === 1 ? qq : Math.pow(qq, half)) * iW; used += f; acc.wallImp[k] -= f * qx;
    if (acc.bandImp && band >= 0) { const sd = acc.sideOf[k]; if (sd >= 0) acc.bandImp[sd][band] -= f * qx; } }
  const rest = 1 - used; acc.bg[0] -= rest * qx; acc.bg[1] -= rest * qy; acc.bg[2] -= rest * qz;
}

/* ───────── ジャイロの步 G2(第 1 ラウンドの gyroStep の写し + 帯)と、力の形 GF(R-b)───────── */
/** bandOf(i) → 帯の番号(−1 で数えない)。G2 の数は第 1 ラウンドの gyroStep と同じ(零試験 v2) */
export function gyroStep2(g, w, prm, G, u, dt, acc, R, bandOf) {
  const N = g.N, v = g.v, s = g.s, m = prm.m || 1, Wi = V.weightsW(g, w, prm), om = omegaOf(g, w, prm, G, Wi, R);
  const dv = new Float64Array(3 * N), dKown = new Float64Array(N);
  let sumOp = 0, sumTau = 0, nOp = 0;
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    let sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2]; const sm = Math.hypot(sx, sy, sz);
    if (!(sm > 0)) continue;
    const hx = sx / sm, hy = sy / sm, hz = sz / sm, par = hx * Ox + hy * Oy + hz * Oz, px = Ox - par * hx, py = Oy - par * hy, pz = Oz - par * hz, Op2 = px * px + py * py + pz * pz;
    sumOp += Math.sqrt(Op2); nOp++;
    [sx, sy, sz] = rotV(sx, sy, sz, Ox / Om, Oy / Om, Oz / Om, Om * dt);
    if (G.mode === 'G2' && G.kG > 0 && Op2 > 0) {
      let Ph = G.kG * I_MOM * sm * Op2 * dt;
      if (G.src === 'self') { const es = 0.5 * I_MOM * sm * sm; if (Ph > es) Ph = es; const f = Math.sqrt(Math.max(0, 1 - Ph / es)); sx *= f; sy *= f; sz *= f; }
      const e = G.dir === 'n' ? awayDir(g, w, prm, i, Wi, true) : unit(u[3 * i], u[3 * i + 1], u[3 * i + 2]);
      if (e) { const ve = v[3 * i] * e[0] + v[3 * i + 1] * e[1] + v[3 * i + 2] * e[2], a = -ve + Math.sqrt(ve * ve + 2 * Ph / m);
        dv[3 * i] = a * e[0]; dv[3 * i + 1] = a * e[1]; dv[3 * i + 2] = a * e[2]; acc.work += Ph; sumTau += Ph / dt; }
    } else if (G.mode === 'GF' && G.kF > 0 && Op2 > 0) {
      // 力の形(R-b): f = k_F I ω abs(Ω⊥) ÷ R・向き ê(F-n)。エネルギーは下でまとめてスピンから引く(符号つき)
      const tau = I_MOM * sm * Math.sqrt(Op2), fm = G.kF * tau / R, e = awayDir(g, w, prm, i, Wi, G.norm !== false);
      sumTau += tau;
      if (e) { dv[3 * i] = fm * e[0] * dt / m; dv[3 * i + 1] = fm * e[1] * dt / m; dv[3 * i + 2] = fm * e[2] * dt / m; }
    }
    s[3 * i] = sx; s[3 * i + 1] = sy; s[3 * i + 2] = sz;
  }
  acc.sumOp += sumOp; acc.nOp += nOp; acc.sumTau += sumTau;
  const back = new Float64Array(3 * N);
  if (G.react === 'w' || G.react === 'wE') {
    for (let i = 0; i < N; i++) { const qx = m * dv[3 * i], qy = m * dv[3 * i + 1], qz = m * dv[3 * i + 2]; if (!(qx || qy || qz)) continue;
      giveBack(g, w, prm, i, qx, qy, qz, Wi, back, acc, bandOf ? bandOf(i) : -1); }
  }
  if (G.mode === 'GF') {
    // 符号つきの帳簿: 粒ごとの運動エネルギーの増減を、その粒のスピンから引く(wE では反作用の分も)。スピンが足りなければ 0 にして漏れを数える
    for (let i = 0; i < N; i++) {
      const ox = v[3 * i], oy = v[3 * i + 1], oz = v[3 * i + 2];
      const tx = dv[3 * i] + (G.react === 'wE' ? back[3 * i] : 0), ty = dv[3 * i + 1] + (G.react === 'wE' ? back[3 * i + 1] : 0), tz = dv[3 * i + 2] + (G.react === 'wE' ? back[3 * i + 2] : 0);
      const dK = 0.5 * m * ((ox + tx) ** 2 + (oy + ty) ** 2 + (oz + tz) ** 2 - ox * ox - oy * oy - oz * oz);
      if (dK === 0) continue;
      const sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2], es = 0.5 * I_MOM * (sx * sx + sy * sy + sz * sz);
      let es1 = es - dK; if (es1 < 0) { acc.leak += -es1; es1 = 0; }
      if (es > 0) { const f = Math.sqrt(es1 / es); s[3 * i] *= f; s[3 * i + 1] *= f; s[3 * i + 2] *= f; }
      else if (es1 > 0) { acc.leak -= es1; }   // スピン 0 の粒は向きが無い —— 戻る分は漏れ(負)として数える
      if (dK > 0) acc.work += dK; else acc.workBack += -dK;
    }
  }
  for (let i = 0; i < 3 * N; i++) v[i] += dv[i] + back[i];
  return om;
}
function unit(a, b, c) { const n = Math.hypot(a, b, c); return n > 0 ? [a / n, b / n, c / n] : null; }
function rotV(sx, sy, sz, ax, ay, az, th) { const c = Math.cos(th), sn = Math.sin(th), d = ax * sx + ay * sy + az * sz; return [sx * c + (ay * sz - az * sy) * sn + ax * d * (1 - c), sy * c + (az * sx - ax * sz) * sn + ay * d * (1 - c), sz * c + (ax * sy - ay * sx) * sn + az * d * (1 - c)]; }

/** 戻りの道の候補 R-a: Ω_v = 慣性の速さの相対の場の局所の回転(c_S1 0・C = v)。P_back = k_R I max(ω, abs(Ω_v)) abs(Ω_v⊥)² を慣性 → スピン */
export function returnRa(g, w, prm, kR, dt, acc) {
  const N = g.N, v = g.v, s = g.s, m = prm.m || 1;
  const gv = { N, x: g.x, v: g.v, s: g.s, C: g.v };
  const wv = w ? { pos: w.pos, M: w.M, C: new Float64Array(w.pos.length) } : null;
  const p2 = Object.assign({}, prm, { cS1: 0, cD: 1 });
  const Wi = V.weightsW(g, w, prm), Wd = prm.Wref == null ? Wi : Float64Array.from({ length: N }, () => prm.Wref), om = new Float64Array(3 * N);
  V.curlOmega(gv, wv, p2, Wd, om);
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    const sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2], sm = Math.hypot(sx, sy, sz);
    let hx, hy, hz, Op2;
    if (sm > 0) { hx = sx / sm; hy = sy / sm; hz = sz / sm; const par = hx * Ox + hy * Oy + hz * Oz; Op2 = Om * Om - par * par; } else { hx = Ox / Om; hy = Oy / Om; hz = Oz / Om; Op2 = Om * Om; }
    const ke = 0.5 * m * (v[3 * i] ** 2 + v[3 * i + 1] ** 2 + v[3 * i + 2] ** 2); if (!(ke > 0) || !(Op2 > 0)) continue;
    let Ph = kR * I_MOM * Math.max(sm, Om) * Op2 * dt; if (Ph > ke) Ph = ke;
    const f = Math.sqrt(Math.max(0, 1 - Ph / ke)); v[3 * i] *= f; v[3 * i + 1] *= f; v[3 * i + 2] *= f;
    const es1 = 0.5 * I_MOM * sm * sm + Ph, s1 = Math.sqrt(2 * es1 / I_MOM);
    s[3 * i] = hx * s1; s[3 * i + 1] = hy * s1; s[3 * i + 2] = hz * s1;
    acc.workBack += Ph;
  }
}

/* ───────── 箱の積分器(第 1 ラウンドの simVbox の写し + 口)───────── */
/**
 * cfg は第 1 ラウンドの simVbox と同じ鍵に、次を足す:
 *   gyro.mode 'GF'(力の形)・gyro.kF・gyro.norm / hold null|'H1'|'H2'・holdQ(K* = q E_s0)/ kR(R-a の係数 —— 0 で無し)/ form 'mean'|'sum'(引きずりの形)・rhoRef(和の形の物差しの密度)/
 *   gammaP(仕切りの減衰)/ Tinit(慣性の速さの初めの温度 —— T と同じ)/ Ismall(2 種の慣性モーメントの比べ —— D の箱だけ)
 * 戻りに足す: 帯ごとの壁に渡る力積 bandImp(左右 × 帯)・課される回転の大きさの平均 opMean・トルクの平均 tauMean・引きずりの速さの大きさの平均 uMean・分け前の列 shareTrack・帳簿(leak・workBack・holdCut)。
 */
export function simV2(cfg) {
  const c = Object.assign({ mode: 'A', T: 0, Ts: 1, spinMode: 'rand', aW: 1, Mw: 1, nL: 1, nW: 2, eps: 0, cD: 1, cS1: 1, reading: 'coord',
    k: 0, steps: 3000, warm: 800, dt: DECL.h, xp0: 0.5, u0: 0, track: 50, R: DECL.R, gyro: null, forcePart: false, partDrag: true, hold: null, holdQ: 1, kR: 0, form: 'mean', rhoRef: DECL.rho, gammaP: 0 }, cfg);
  const L = c.L, Lx = c.Lx == null ? c.L : c.Lx, dt = c.dt, m = 1, coord = c.reading === 'coord', mode = c.mode;
  const seedOf = (n, add) => 358701 + n + add + 7919 * c.k, spinSeedOf = (n, add) => 358703 + n + add + 7919 * c.k;
  let g, sideOf = null, N;
  if (mode === 'B') {
    const X0 = c.xp0 * Lx, a = V.gasInit(c.N1, L, 0.5, X0 - 0.5, seedOf(c.N1, 1), spinSeedOf(c.N1, 1), c.T1 == null ? c.T : c.T1, c.Ts1, c.spinMode), b = V.gasInit(c.N2, L, X0 + 0.5, Lx - 0.5, seedOf(c.N2, 2), spinSeedOf(c.N2, 2), c.T2 == null ? c.T : c.T2, c.Ts2, c.spinMode);
    N = c.N1 + c.N2; g = { N, x: a.x.concat(b.x), v: a.v.concat(b.v), s: a.s.concat(b.s) };
    sideOf = new Int8Array(N); for (let i = c.N1; i < N; i++) sideOf[i] = 1;
  } else {
    N = c.N; const a = V.gasInit(N, L, 0.5, (mode === 'C' ? c.xp0 * Lx : Lx) - 0.5, seedOf(N, 0), spinSeedOf(N, 0), c.T, c.Ts, c.spinMode);
    g = { N, x: a.x, v: a.v, s: a.s };
  }
  g.x = Float64Array.from(g.x); g.v = Float64Array.from(g.v); g.s = Float64Array.from(g.s); g.C = Float64Array.from(g.v);
  const wl = V.wallSheet(L, 0, c.aW, c.nL, -1), wr = V.wallSheet(L, Lx, c.aW, c.nL, +1);
  let Xp = mode === 'B' || mode === 'C' ? c.xp0 * Lx : null;
  const wp = mode === 'B' ? V.wallSheet(L, Xp, c.aW, 1, +1) : null;
  const fixedPos = [], movPos = [];
  for (const p of wl.pos) fixedPos.push(p);
  if (mode !== 'C') for (const p of wr.pos) fixedPos.push(p);
  if (mode === 'C') for (const p of wr.pos) movPos.push([p[0] - Lx + Xp, p[1], p[2]]);
  if (wp) for (const p of wp.pos) movPos.push(p);
  const K = fixedPos.length + movPos.length, nFix = fixedPos.length;
  const w = { pos: new Float64Array(3 * K), M: c.Mw, C: new Float64Array(3 * K) };
  const movX0 = movPos.map((p) => p[0]);
  const setW2 = () => { for (let q = 0; q < nFix; q++) for (let a = 0; a < 3; a++) w.pos[3 * q + a] = fixedPos[q][a];
    const X0 = c.xp0 * Lx; for (let q = 0; q < movPos.length; q++) { w.pos[3 * (nFix + q)] = movX0[q] + (Xp - X0); w.pos[3 * (nFix + q) + 1] = movPos[q][1]; w.pos[3 * (nFix + q) + 2] = movPos[q][2]; } };
  setW2();
  const movIdx = Array.from({ length: movPos.length }, (_, q) => nFix + q);
  const nL0 = wl.pos.length, rIdx = mode === 'A' ? Array.from({ length: wr.pos.length }, (_, q) => nL0 + q) : [], lIdx = Array.from({ length: nL0 }, (_, q) => q);
  const rho = N / (L * L * Lx);
  const selfW = selfWeightB(m, rho, c.eps, c.nW);
  // 和の形の物差し: 密度 ρ_ref の一様な気体の分母 B(ρ_ref) + Σ(粒 1 つの像の和 —— 4π ρ_ref ∫ r² w dr を半径 (3/(4π ρ_ref))^(1/3) から箱の半分の長さまで —— n 2 で 4π ρ_ref (L_ref/2 − R_B))
  let Wref = null;
  if (c.form === 'sum') { const RB = Math.cbrt(3 / (4 * Math.PI * c.rhoRef)), Lr = Math.cbrt(64 / c.rhoRef); Wref = selfWeightB(m, c.rhoRef, c.eps, c.nW) + (c.nW === 2 ? 4 * Math.PI * c.rhoRef * (Lr / 2 - RB) : 2 * Math.PI * c.rhoRef * ((Lr / 2) ** 2 - RB * RB)); }
  const prm = { cD: c.cD, cS1: c.cS1, nW: c.nW, eps: c.eps, selfW, m, L, perX: false, wRc: c.wRc == null ? Infinity : c.wRc, Wref };
  const prmW = Object.assign({}, prm);
  const u = new Float64Array(3 * N);
  const KE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * g.v[i] * g.v[i]; return e; };
  const spinE = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I_MOM * g.s[i] * g.s[i]; return e; };
  const ke0 = KE(), es0 = spinE();
  const nBin = 10, prof = new Float64Array(nBin), nB = DECL.bands.length + 1;
  const bandOf = (i) => { const xi = g.x[3 * i]; let d = Math.min(Math.abs(xi), Math.abs(Lx - xi)); if (mode === 'B') d = Math.min(d, Math.abs(xi - Xp)); for (let b = 0; b < DECL.bands.length; b++) if (d < DECL.bands[b]) return b; return nB - 1; };
  const wallSide = new Int8Array(K).fill(-1); for (const q of lIdx) wallSide[q] = 0; for (const q of rIdx) wallSide[q] = 1; for (const q of movIdx) wallSide[q] = 2;
  const acc = { wallImp: new Float64Array(K), bg: [0, 0, 0], work: 0, workBack: 0, leak: 0, sumOp: 0, nOp: 0, sumTau: 0, bandImp: [new Float64Array(nB), new Float64Array(nB), new Float64Array(nB)], sideOf: wallSide };
  let nMeas = 0, outFrac = 0, xpSum = 0, xpSq = 0, Up = 0, Vp = 0, impMeasL = 0, impMeasR = 0, impMeasP = 0, crossP = 0, uSum = 0, holdCut = 0, opMeas = 0, nOpMeas = 0, tauMeas = 0, keMeas = 0, esMeas = 0, holdIn = 0;
  const bandMeas0 = [new Float64Array(nB), new Float64Array(nB), new Float64Array(nB)], bandCount = new Float64Array(nB);
  const wallImpPrev = new Float64Array(K), Mp = c.Mw * movIdx.length, xpTrack = [], outTrack = [], shareTrack = [], vpTrack = [], impTrack = []; let impCum = 0;
  const Kstar = c.holdQ * es0;
  for (let st = 0; st < c.steps; st++) {
    if (coord) { for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i]; for (const q of movIdx) w.C[3 * q] = Up + Vp; }
    else { for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i]; for (const q of movIdx) w.C[3 * q] = Vp; }
    dragGas2(g, w, prm, u);
    const meas = st >= c.warm;
    if (movIdx.length) { const ux = dragWallX2(g, w, movIdx, prmW); let sm = 0; for (let q = 0; q < ux.length; q++) sm += ux[q]; Up = c.partDrag ? sm / ux.length : 0; }
    if (c.gyro && c.gyro.mode !== 'G0') {
      const op0 = acc.sumOp, n0 = acc.nOp, t0 = acc.sumTau, bsnap = meas ? acc.bandImp.map((a) => Float64Array.from(a)) : null;
      gyroStep2(g, w, prm, c.gyro, u, dt, acc, c.R, bandOf);
      let dL = 0, dR = 0, dP = 0; for (const q of lIdx) dL += acc.wallImp[q] - wallImpPrev[q]; for (const q of rIdx) dR += acc.wallImp[q] - wallImpPrev[q]; for (const q of movIdx) dP += acc.wallImp[q] - wallImpPrev[q]; wallImpPrev.set(acc.wallImp);
      if (meas) { impMeasL -= dL; impMeasR += dR; impMeasP += dP; opMeas += acc.sumOp - op0; nOpMeas += acc.nOp - n0; tauMeas += acc.sumTau - t0;
        for (let sd = 0; sd < 3; sd++) for (let b = 0; b < nB; b++) bandMeas0[sd][b] += (acc.bandImp[sd][b] - bsnap[sd][b]) * (sd === 0 ? -1 : 1); }
      impCum += -dL + dR;
      if (c.forcePart && Mp > 0) Vp += dP / Mp;
    }
    if (c.kR > 0) returnRa(g, w, prm, c.kR, dt, acc);
    if (c.hold) {
      const es = spinE(), d = es0 - es;
      if (es > 0) { const f = Math.sqrt(es0 / es); for (let i = 0; i < 3 * N; i++) g.s[i] *= f; }
      const ke = KE(), target = c.hold === 'H1' ? ke - d : Kstar;
      if (meas) holdIn += d;
      if (target <= 0) { holdCut += -target; for (let i = 0; i < 3 * N; i++) g.v[i] = 0; } else if (ke > 0) { const f = Math.sqrt(target / ke); for (let i = 0; i < 3 * N; i++) g.v[i] *= f; }
    }
    if (c.forcePart && c.gammaP > 0) Vp -= c.gammaP * Vp * dt;
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < N; i++) { g.x[3 * i + 1] -= L * Math.floor(g.x[3 * i + 1] / L); g.x[3 * i + 2] -= L * Math.floor(g.x[3 * i + 2] / L); }
    if (movIdx.length) { Xp += dt * (Up + Vp - (mode === 'C' ? c.u0 : 0)); setW2(); }
    if (meas) {
      nMeas++; let out = 0; const xR = mode === 'C' ? Xp : Lx;
      for (let i = 0; i < N; i++) { const xi = g.x[3 * i]; if (xi < 0 || xi > xR) out++; else { const b = Math.min(nBin - 1, Math.floor(xi / xR * nBin)); prof[b]++; } bandCount[bandOf(i)]++; uSum += Math.hypot(u[3 * i], u[3 * i + 1], u[3 * i + 2]); }
      outFrac += out / N; if (Xp != null) { xpSum += Xp; xpSq += Xp * Xp; }
      keMeas += KE(); esMeas += spinE();
    }
    if (c.track && st % c.track === 0) { const ke = KE(), es = spinE(); shareTrack.push(ke / (ke + es)); impTrack.push(impCum / (2 * L * L)); if (Xp != null) { xpTrack.push(Xp); vpTrack.push(Vp); } let out = 0; const xR = mode === 'C' ? Xp : Lx; for (let i = 0; i < N; i++) { const xi = g.x[3 * i]; if (xi < 0 || xi > xR) out++; } outTrack.push(out / N); }
  }
  if (mode === 'B') { let wrong = 0; for (let i = 0; i < N; i++) { const side = g.x[3 * i] < Xp ? 0 : 1; if (side !== sideOf[i]) wrong++; } crossP = wrong / N; }
  const area = L * L, tM = nMeas * dt;
  const r = { mode, N, L, Lx, rho, k: c.k, nMeas, outFrac: outFrac / nMeas, outEnd: outTrack[outTrack.length - 1], prof: Array.from(prof, (t) => t / (nMeas * N)),
    ke0, es0, ke1: KE(), es1: spinE(), eSum0: ke0 + es0, eSum1: KE() + spinE(), keMean: keMeas / nMeas, esMean: esMeas / nMeas,
    impL: impMeasL / (tM * area), impR: impMeasR / (tM * area), impP: impMeasP / (tM * area),
    bandImp: bandMeas0.map((a) => Array.from(a, (t) => t / (tM * area))), bandOcc: Array.from(bandCount, (t) => t / (nMeas * N)),
    opMean: nOpMeas ? opMeas / nOpMeas : 0, tauMean: nMeas ? tauMeas / (nMeas * N) : 0, uMean: uSum / (nMeas * N),
    work: acc.work, workBack: acc.workBack, leak: acc.leak, bg: acc.bg, holdCut, holdIn, Vp, shareTrack, outTrack, impTrack, selfW, Wref };
  if (Xp != null) { const xm = xpSum / nMeas; Object.assign(r, { xpMean: xm, xpSd: Math.sqrt(Math.max(0, xpSq / nMeas - xm * xm)), xpEnd: Xp, xpTrack, vpTrack, crossP }); }
  if (c.keep) r.g = { x: Array.from(g.x), v: Array.from(g.v), s: Array.from(g.s) };
  return r;
}

/* ───────── 混ぜた箱(5 —— 周期の箱・2 種・慣性モーメントの違う 2 種も)───────── */
/**
 * 第 1 ラウンドの mixRun の形に、ジャイロの口(G2・GF)・戻りの道 R-a を入れ、2 種の慣性モーメント I₁・I₂ を別にできる形(質量は同じ・半径を変えたと宣言 —— I = ½ m R²)。
 * 軸引きずりの則は第 1 ラウンドの形のまま(axialOmega)。種 1 = 偶数番・種 2 = 奇数番。初めのスピンは E₁ = I₁ ω₁²・E₂ = I₂ ω₂² を Ts1・Ts2 から(E = 3 T_s)。
 * 慣性モーメントを粒ごとに変えるため、ジャイロの步はここで粒ごとに I_i を使う(GF だけ —— G2 は同じ I の箱だけ)。
 */
export function mixRun2(cfg) {
  const c = Object.assign({ steps: 1500, every: 50, dt: DECL.h, k: 0, T: 0, kA: 0, axTrans: false, axSelf: true, cD: 1, cS1: 1, nW: 2, eps: 0, I1: I_MOM, I2: I_MOM, gyro: null, kR: 0, R: DECL.R }, cfg);
  const N = c.N, L = c.L, dt = c.dt, st = Li.initState(N, L, c.T, c.k, 1, 'rand');
  const g = { N, x: Float64Array.from(st.x), v: Float64Array.from(st.v), s: new Float64Array(3 * N), C: new Float64Array(3 * N) };
  D.spinsInit(g.s, N, 1, 'rand', Li.spinSeedOf(N, c.k));
  const Ii = Float64Array.from({ length: N }, (_, i) => (i % 2 === 0 ? c.I1 : c.I2)), Ri = Float64Array.from(Ii, (t) => Math.sqrt(2 * t));
  for (let i = 0; i < N; i++) { const E = 3 * (i % 2 === 0 ? c.Ts1 : c.Ts2), om = Math.sqrt(E / Ii[i]), n = Math.hypot(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2]); for (let a = 0; a < 3; a++) g.s[3 * i + a] *= om / n; }
  const prm = { cD: c.cD, cS1: c.cS1, nW: c.nW, eps: c.eps, selfW: selfWeightB(1, N / (L * L * L), c.eps, c.nW), m: 1, L, perX: true };
  const u = new Float64Array(3 * N), om = new Float64Array(3 * N), acc = { wallImp: new Float64Array(0), bg: [0, 0, 0], work: 0, workBack: 0, leak: 0 };
  const sums = () => { const o = { e1: 0, e2: 0, w1: 0, w2: 0, k1: 0, k2: 0 }; for (let i = 0; i < N; i++) { let ss = 0, vv = 0; for (let a = 0; a < 3; a++) { ss += g.s[3 * i + a] ** 2; vv += g.v[3 * i + a] ** 2; }
    const e = 0.5 * Ii[i] * ss, wq = Math.sqrt(ss), k = 0.5 * vv; if (i % 2 === 0) { o.e1 += e; o.w1 += wq; o.k1 += k; } else { o.e2 += e; o.w2 += wq; o.k2 += k; } }
    const n1 = Math.ceil(N / 2), n2 = Math.floor(N / 2); return [o.e1 / n1, o.e2 / n2, o.w1 / n1, o.w2 / n2, o.k1 / n1, o.k2 / n2]; };
  const tr = [];
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) tr.push(sums());
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    dragGas2(g, null, prm, u);
    if (c.gyro) mixGyroF(g, prm, c.gyro, u, dt, acc, Ii, Ri);
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    if (c.kA > 0) { const Wi = V.weightsW(g, null, prm); V.axialOmega(g, null, prm, Wi, c.R, c.axTrans, om, !c.axSelf); for (let i = 0; i < 3 * N; i++) g.s[i] += dt * c.kA * om[i]; }
    if (c.kR > 0) mixReturnRa(g, prm, c.kR, dt, acc, Ii);
  }
  tr.push(sums());
  return { N, L, track: tr, acc: { work: acc.work, workBack: acc.workBack, leak: acc.leak } };
}
/** 混ぜた箱の力の形(粒ごとの I_i・半径 R_i)—— 反作用は 'wE'(源のスピンから帳簿) */
function mixGyroF(g, prm, G, u, dt, acc, Ii, Ri) {
  const N = g.N, v = g.v, s = g.s, m = 1, Wi = V.weightsW(g, null, prm), om = new Float64Array(3 * N);
  V.curlOmega(g, null, prm, Wi, om);
  const dv = new Float64Array(3 * N), back = new Float64Array(3 * N), acc2 = { wallImp: new Float64Array(0), bg: [0, 0, 0] };
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    let sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2]; const sm = Math.hypot(sx, sy, sz); if (!(sm > 0)) continue;
    const hx = sx / sm, hy = sy / sm, hz = sz / sm, par = hx * Ox + hy * Oy + hz * Oz, Op2 = Math.max(0, Om * Om - par * par);
    [sx, sy, sz] = rotV(sx, sy, sz, Ox / Om, Oy / Om, Oz / Om, Om * dt); s[3 * i] = sx; s[3 * i + 1] = sy; s[3 * i + 2] = sz;
    const fm = G.kF * Ii[i] * sm * Math.sqrt(Op2) / Ri[i], e = awayDir(g, null, prm, i, Wi, true);
    if (e) for (let a = 0; a < 3; a++) dv[3 * i + a] = fm * e[a] * dt / m;
  }
  for (let i = 0; i < N; i++) { const qx = dv[3 * i], qy = dv[3 * i + 1], qz = dv[3 * i + 2]; if (qx || qy || qz) giveBack(g, null, prm, i, qx, qy, qz, Wi, back, acc2, -1); }
  for (let i = 0; i < N; i++) {
    const ox = v[3 * i], oy = v[3 * i + 1], oz = v[3 * i + 2], tx = dv[3 * i] + back[3 * i], ty = dv[3 * i + 1] + back[3 * i + 1], tz = dv[3 * i + 2] + back[3 * i + 2];
    const dK = 0.5 * ((ox + tx) ** 2 + (oy + ty) ** 2 + (oz + tz) ** 2 - ox * ox - oy * oy - oz * oz);
    const ss = s[3 * i] ** 2 + s[3 * i + 1] ** 2 + s[3 * i + 2] ** 2, es = 0.5 * Ii[i] * ss; let es1 = es - dK; if (es1 < 0) { acc.leak += -es1; es1 = 0; }
    if (es > 0) { const f = Math.sqrt(es1 / es); for (let a = 0; a < 3; a++) s[3 * i + a] *= f; }
    if (dK > 0) acc.work += dK; else acc.workBack -= dK;
    v[3 * i] = ox + tx; v[3 * i + 1] = oy + ty; v[3 * i + 2] = oz + tz;
  }
}
function mixReturnRa(g, prm, kR, dt, acc, Ii) {
  const N = g.N, v = g.v, s = g.s, gv = { N, x: g.x, v: g.v, s: g.s, C: g.v }, p2 = Object.assign({}, prm, { cS1: 0, cD: 1 }), Wi = V.weightsW(g, null, prm), om = new Float64Array(3 * N);
  V.curlOmega(gv, null, p2, Wi, om);
  for (let i = 0; i < N; i++) {
    const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
    const sm = Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]); let hx, hy, hz, Op2;
    if (sm > 0) { hx = s[3 * i] / sm; hy = s[3 * i + 1] / sm; hz = s[3 * i + 2] / sm; const par = hx * Ox + hy * Oy + hz * Oz; Op2 = Om * Om - par * par; } else { hx = Ox / Om; hy = Oy / Om; hz = Oz / Om; Op2 = Om * Om; }
    const ke = 0.5 * (v[3 * i] ** 2 + v[3 * i + 1] ** 2 + v[3 * i + 2] ** 2); if (!(ke > 0) || !(Op2 > 0)) continue;
    let Ph = kR * Ii[i] * Math.max(sm, Om) * Op2 * dt; if (Ph > ke) Ph = ke;
    const f = Math.sqrt(1 - Ph / ke); for (let a = 0; a < 3; a++) v[3 * i + a] *= f;
    const s1 = Math.sqrt(2 * (0.5 * Ii[i] * sm * sm + Ph) / Ii[i]); s[3 * i] = hx * s1; s[3 * i + 1] = hy * s1; s[3 * i + 2] = hz * s1; acc.workBack += Ph;
  }
}

/* ───────── 冪(log の最小二乗)───────── */
export const fit2 = V.fit2, spread = V.spread;
export function logSlope(xs, ys) { const lx = xs.map(Math.log), ly = ys.map(Math.log), n = lx.length, mx = lx.reduce((a, b) => a + b) / n, my = ly.reduce((a, b) => a + b) / n; let a = 0, b = 0; for (let i = 0; i < n; i++) { a += (lx[i] - mx) * (ly[i] - my); b += (lx[i] - mx) ** 2; } return a / b; }

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // v1: 平均の形の dragGas2 は第 1 ラウンドの dragGas と bit で同じ(壁つき)
  { const L = 5, w = { pos: Float64Array.from(V.wallSheet(L, 0, 1, 1, -1).pos.flat()), M: 2, C: new Float64Array(75) }, N = 7, xs = Float64Array.from({ length: 21 }, (_, i) => ((i * 0.37) % 4) + 0.3), vs = Float64Array.from({ length: 21 }, (_, i) => Math.sin(i)), ss = Float64Array.from({ length: 21 }, (_, i) => Math.cos(1.3 * i));
    const gg = { N, x: xs, v: vs, s: ss, C: vs }, p = { cD: 1, cS1: 1, nW: 2, eps: 0, selfW: 0.7, m: 1, L }, a = V.dragGas(gg, w, p, new Float64Array(21)), b = dragGas2(gg, w, p, new Float64Array(21));
    z.v1 = Math.max(...a.map((t, i) => Math.abs(t - b[i]))); }
  // v2: G2(Ω-b・F-n・返す)・G0 の箱の走行は、第 1 ラウンドの simVbox と bit で同じ(終わりの位置・壁に渡る力積)
  { const cf = { mode: 'A', N: 20, L: 5, Lx: 5, Ts: 1, steps: 80, warm: 10, keep: true, gyro: { mode: 'G2', omega: 'b', kG: 1, dir: 'n', src: 'self', react: 'w' } };
    const a = V.simVbox(cf), b = simV2(cf), a0 = V.simVbox(Object.assign({}, cf, { gyro: null })), b0 = simV2(Object.assign({}, cf, { gyro: null }));
    z.v2 = { x: a.g.x.every((t, i) => t === b.g.x[i]), imp: a.impL === b.impL && a.impR === b.impR, x0: a0.g.x.every((t, i) => t === b0.g.x[i]), impVal: a.impL }; }
  // v3: 仕切りを力で進める箱(G2・Ω-a)も同じ
  { const cf = { mode: 'B', N1: 12, N2: 8, L: 5, Lx: 8, Ts1: 1, Ts2: 1, steps: 60, warm: 10, gyro: { mode: 'G2', omega: 'a', kG: 1, dir: 'n', src: 'self', react: 'w' }, forcePart: true, partDrag: false };
    const a = V.simVbox(cf), b = simV2(cf); z.v3 = a.xpEnd === b.xpEnd && a.Vp === b.Vp; }
  // v4: 力の形 GF・反作用 wE・壁なしの寄与を除いた帳簿: スピン + 慣性の和の残り(漏れを足し戻して)が丸めの内。壁の粒は止まっているので、壁へ返った運動量は運動エネルギーを持たない
  { const r = simV2({ mode: 'A', N: 20, L: 5, Lx: 5, Ts: 1, steps: 200, warm: 10, gyro: { mode: 'GF', omega: 'b', kF: 1, react: 'wE' } }); z.v4 = { rel: Math.abs(r.eSum1 - r.leak - r.eSum0) / r.eSum0, leak: r.leak, work: r.work, back: r.workBack }; }
  // v5: 引きずりだけ(ジャイロなし・保ちなし・戻りなし)の走行は、熱の 3 つの量の増減が丁度 0・壁に渡る力積が丁度 0(和の形でも)
  z.v5 = ['mean', 'sum'].map((form) => { const r = simV2({ mode: 'A', N: 20, L: 5, Lx: 5, Ts: 1, steps: 100, warm: 10, form }); return { dKE: r.ke1 - r.ke0, dEs: r.es1 - r.es0, imp: r.impL + r.impR }; });
  // v6: R-a の帳簿(慣性 → スピンの和が保たれる)
  { const r = simV2({ mode: 'A', N: 20, L: 5, Lx: 5, Ts: 1, T: 1, steps: 100, warm: 10, kR: 1 }); z.v6 = { rel: Math.abs(r.eSum1 - r.eSum0) / r.eSum0, back: r.workBack }; }
  return z;
}
export function pureGates(z) {
  return { v1_dragSame: z.v1 === 0, v2_gyroSame: z.v2.x && z.v2.imp && z.v2.x0 && z.v2.impVal !== 0, v3_partSame: z.v3, v4_GFenergy: z.v4.rel <= 1e-12 && z.v4.work > 0 && z.v4.back > 0, v5_noHeat: z.v5.every((t) => t.dKE === 0 && t.dEs === 0 && t.imp === 0), v6_RaEnergy: z.v6.rel <= 1e-12 && z.v6.back > 0 };
}

/* ═════════ 組み替え後(2026-11-26 の組み替え)—— 2 粒の表・対の和の圧力・スピンの伝達・摩擦熱 ═════════ */
// 原仮定者の回答(2026-11-26)「…引きずりによる「引きずり回転」は座標変換なので、源に依存する。ただし、別の回転でジャイロトルクが発生すると、「慣性回転＝スピン」に変換されて、熱エネルギーになる」
//   「熱エネルギーが平衡になるには、スピンの伝達による収支が揃う必要がある」「…自転軸の向きの組み合わせから、平均的な反発力を計算する。反発力と密度に応じた力が「圧力」」(引用の中の語はそのまま)。
// ■ 変換の則の候補(C-a): 受け手 i に課された回転 Ω_i の、自転軸に直交する成分の仕事率 P_i = k_c I ω_i abs(Ω⊥,i)² を、受け手のスピンのエネルギーへ足す(向きは今の ŝ_i のまま —— 大きさを増す)。
//   Ω_i = Σ_j Ω_ij(源ごとの寄与 —— (Ω-b) の局所の回転も (Ω-a) の差分も、源について線形)。源から引く形 'src': 源 j は P_i c_ij を払う(c_ij = Ω_ij·Ω⊥,i ÷ abs(Ω⊥,i)² —— Σ_j c_ij = 1・負なら受け取る)/'mag': c_ij = abs(Ω_ij)² ÷ Σ_j abs(Ω_ij)²(正の分け前)/引かない形 'free'。
export const TWO = Object.freeze({ s0: D.s0Of(1), rhoRef: DECL.rho });
const pairPrm = (o = {}) => Object.assign({ cD: 1, cS1: 1, nW: 2, eps: 0, selfW: selfWeightB(1, DECL.rho, 0, o.nW || 2), m: 1, L: 1e9, perX: false }, o);
/** 1 対の瞬間の量。s1・s2 は 3 成分。源ごとの寄与を分けるため、粒 2 つだけの箱で Ω を作る(相手が 1 つなので Ω_i = Ω_ij) */
export function pairQuant(r, s1, s2, o = {}) {
  const prm = pairPrm(o), R = o.R || DECL.R;
  const g = { N: 2, x: Float64Array.from([0, 0, 0, r, 0, 0]), v: new Float64Array(6), s: Float64Array.from([...s1, ...s2]), C: new Float64Array(6) };
  const u = dragGas2(g, null, prm, new Float64Array(6));
  if (o.iter) { g.C.set(u); dragGas2(g, null, prm, u); }   // 'coord' の 2 回目(相手の位置の進み u を相手の速さに)
  const Wi = V.weightsW(g, null, prm), ob = new Float64Array(6), oa = new Float64Array(6);
  V.curlOmega(g, null, prm, Wi, ob); V.axialOmega(g, null, prm, Wi, R, true, oa, true);
  const per = (om, i) => { const sx = g.s[3 * i], sy = g.s[3 * i + 1], sz = g.s[3 * i + 2], w = Math.hypot(sx, sy, sz), Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz);
    const par = w > 0 ? (sx * Ox + sy * Oy + sz * Oz) / w : 0, perp = Math.sqrt(Math.max(0, Om * Om - par * par));
    const tq = [I_MOM * (sy * Oz - sz * Oy), I_MOM * (sz * Ox - sx * Oz), I_MOM * (sx * Oy - sy * Ox)];   // I s × Ω(歳差の率 × I ω)
    return { Om, par, perp, torque: Math.hypot(...tq), Pc: I_MOM * w * perp * perp, Fgf: I_MOM * w * perp / R }; };
  const rel = [u[3] - u[0], u[4] - u[1], u[5] - u[2]];
  return { radial: rel[0], tang: Math.hypot(rel[1], rel[2]), u1: [u[0], u[1], u[2]], u2: [u[3], u[4], u[5]], b: [per(ob, 0), per(ob, 1)], a: [per(oa, 0), per(oa, 1)] };
}
/** 2 粒を時間で進める(慣性の速さ v1・v2 —— 引きずりで変わらない。'coord' の読み)。prec: null | 'a' | 'b'(自転軸を Ω のまわりに abs(Ω) h 回す —— ジャイロトルクの歳差)。
 *  戻り: 距離の列・最も近い距離・相対の位置の進みの向きの曲がり(初めと終わりの相対の速さの角) */
export function pairRun(p0, q0, v1, v2, s1, s2, steps, dt, prec = null, o = {}) {
  const prm = pairPrm(o), R = o.R || DECL.R;
  const g = { N: 2, x: Float64Array.from([...p0, ...q0]), v: Float64Array.from([...v1, ...v2]), s: Float64Array.from([...s1, ...s2]), C: new Float64Array(6) };
  const u = new Float64Array(6), om = new Float64Array(6); let rmin = Infinity, rel0 = null, relEnd = null; const dist = [];
  for (let st = 0; st < steps; st++) {
    for (let i = 0; i < 6; i++) g.C[i] = g.v[i] + u[i];
    dragGas2(g, null, prm, u);
    if (prec) { const Wi = V.weightsW(g, null, prm); if (prec === 'a') V.axialOmega(g, null, prm, Wi, R, true, om, true); else V.curlOmega(g, null, prm, Wi, om);
      for (let i = 0; i < 2; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    const rv = [g.v[3] + u[3] - g.v[0] - u[0], g.v[4] + u[4] - g.v[1] - u[1], g.v[5] + u[5] - g.v[2] - u[2]]; if (!rel0) rel0 = rv; relEnd = rv;
    for (let i = 0; i < 6; i++) g.x[i] += dt * (g.v[i] + u[i]);
    const d = Math.hypot(g.x[3] - g.x[0], g.x[4] - g.x[1], g.x[5] - g.x[2]); rmin = Math.min(rmin, d); dist.push(d);
  }
  const cosA = (rel0[0] * relEnd[0] + rel0[1] * relEnd[1] + rel0[2] * relEnd[2]) / (Math.hypot(...rel0) * Math.hypot(...relEnd));
  return { dist, rmin, rEnd: dist[dist.length - 1], defl: Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI, s: Array.from(g.s) };
}
/** 等方に散らした単位ベクトル(定めた種) */
export function isoDirs(n, seed) { let st = seed >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296); const o = [];
  for (let k = 0; k < n; k++) { const zc = 2 * rnd() - 1, ph = 2 * Math.PI * rnd(), rr = Math.sqrt(1 - zc * zc); o.push([rr * Math.cos(ph), rr * Math.sin(ph), zc]); } return o; }

/** スピンの伝達(C-a)を 1 步 —— 周期の箱の N 粒。Ii は粒ごとの慣性モーメント。pay 'src' | 'free'。om の形 'a' | 'b'。戻り: 粒ごとの受け取り rec・払い pay(この步のエネルギー) */
export function transferStep(g, prm, Ii, kc, dt, form, pay, R) {
  const N = g.N, s = g.s, Wi = V.weightsW(g, null, prm), rec = new Float64Array(N), paid = new Float64Array(N);
  // 源ごとの寄与 Ω_ij: 相手 j だけを残した 2 粒の場を作るのは重いので、(Ω-b) は線形性で Σ_j を分けて作る —— 源 j の s_j・C_j だけを残した場の局所の回転
  const omTot = new Float64Array(3 * N); const prmC = prm; const gj = { N, x: g.x, v: g.v, s: new Float64Array(3 * N), C: new Float64Array(3 * N) };
  const part = []; const tmp = new Float64Array(3 * N);
  for (let j = 0; j < N; j++) {   // 源 j の寄与(受け手 i ≠ j の所)
    gj.s.fill(0); gj.C.fill(0); for (let a = 0; a < 3; a++) { gj.s[3 * j + a] = s[3 * j + a]; gj.C[3 * j + a] = g.C[3 * j + a]; }
    // 受け手の慣性の速さは引く項(C_j − v_i)に入る —— 源ごとに分けると重複するので、慣性の速さ 0 の箱だけで使う(呼ぶ側が v = 0 を保つ)
    if (form === 'a') V.axialOmega(gj, null, prmC, Wi, R, true, tmp, true); else V.curlOmega(gj, null, prmC, Wi, tmp);
    part.push(Float64Array.from(tmp)); for (let i = 0; i < 3 * N; i++) omTot[i] += tmp[i];
  }
  const dE = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const sx = s[3 * i], sy = s[3 * i + 1], sz = s[3 * i + 2], w = Math.hypot(sx, sy, sz); if (!(w > 0)) continue;
    const hx = sx / w, hy = sy / w, hz = sz / w, Ox = omTot[3 * i], Oy = omTot[3 * i + 1], Oz = omTot[3 * i + 2], par = hx * Ox + hy * Oy + hz * Oz;
    const px = Ox - par * hx, py = Oy - par * hy, pz = Oz - par * hz, pp = px * px + py * py + pz * pz; if (!(pp > 0)) continue;
    const Ph = kc * Ii[i] * w * pp * dt; rec[i] += Ph; dE[i] += Ph;
    if (pay === 'src') for (let j = 0; j < N; j++) { if (j === i) continue; const q = part[j], c = (q[3 * i] * px + q[3 * i + 1] * py + q[3 * i + 2] * pz) / pp; paid[j] += Ph * c; dE[j] -= Ph * c; }
    else if (pay === 'mag') { let sw = 0; for (let j = 0; j < N; j++) if (j !== i) { const q = part[j]; sw += q[3 * i] ** 2 + q[3 * i + 1] ** 2 + q[3 * i + 2] ** 2; }
      for (let j = 0; j < N; j++) { if (j === i) continue; const q = part[j], c = (q[3 * i] ** 2 + q[3 * i + 1] ** 2 + q[3 * i + 2] ** 2) / sw; paid[j] += Ph * c; dE[j] -= Ph * c; } }
  }
  let leak = 0;
  for (let i = 0; i < N; i++) { const ss = s[3 * i] ** 2 + s[3 * i + 1] ** 2 + s[3 * i + 2] ** 2, es = 0.5 * Ii[i] * ss; let e1 = es + dE[i]; if (e1 < 0) { leak += -e1; e1 = 0; } if (es > 0) { const f = Math.sqrt(e1 / es); for (let a = 0; a < 3; a++) s[3 * i + a] *= f; } }
  return { rec, paid, leak };
}
/** 混ぜた箱(周期・慣性の速さ 0)で、スピンの伝達(C-a)と歳差(Ω のまわりに回す —— 軸が変わりやすい)を進める。種 1 = 偶数番・種 2 = 奇数番 */
export function transferRun(cfg) {
  const c = Object.assign({ N: 64, steps: 600, every: 50, dt: DECL.h, k: 0, kc: 1, pay: 'src', form: 'b', prec: true, I1: I_MOM, I2: I_MOM, Ts1: 2, Ts2: 0.5, R: DECL.R, cD: 1, cS1: 1, nW: 2 }, cfg);
  const N = c.N, L = c.L, dt = c.dt, st = Li.initState(N, L, 0, c.k, 1, 'rand');
  const g = { N, x: Float64Array.from(st.x), v: new Float64Array(3 * N), s: new Float64Array(3 * N), C: new Float64Array(3 * N) };
  D.spinsInit(g.s, N, 1, 'rand', Li.spinSeedOf(N, c.k));
  const Ii = Float64Array.from({ length: N }, (_, i) => (i % 2 === 0 ? c.I1 : c.I2));
  for (let i = 0; i < N; i++) { const E = 3 * (i % 2 === 0 ? c.Ts1 : c.Ts2), om = Math.sqrt(E / Ii[i]), n = Math.hypot(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2]); for (let a = 0; a < 3; a++) g.s[3 * i + a] *= om / n; }
  const prm = { cD: c.cD, cS1: c.cS1, nW: c.nW, eps: 0, selfW: selfWeightB(1, N / (L * L * L), 0, c.nW), m: 1, L, perX: true };
  const u = new Float64Array(3 * N), om = new Float64Array(3 * N), tr = []; let recA = [0, 0], payA = [0, 0], leak = 0; const flow = [];
  const sums = () => { const o = [0, 0, 0, 0]; for (let i = 0; i < N; i++) { const ss = g.s[3 * i] ** 2 + g.s[3 * i + 1] ** 2 + g.s[3 * i + 2] ** 2, sp = i % 2; o[sp] += 0.5 * Ii[i] * ss; o[2 + sp] += Math.sqrt(ss); } const n1 = Math.ceil(N / 2), n2 = Math.floor(N / 2); return [o[0] / n1, o[1] / n2, o[2] / n1, o[3] / n2]; };
  for (let stp = 0; stp < c.steps; stp++) {
    if (stp % c.every === 0) { tr.push(sums().concat([recA[0], recA[1], payA[0], payA[1]])); }
    for (let i = 0; i < 3 * N; i++) g.C[i] = g.v[i] + u[i];
    dragGas2(g, null, prm, u);
    if (c.prec) { const Wi = V.weightsW(g, null, prm); if (c.form === 'a') V.axialOmega(g, null, prm, Wi, c.R, true, om, true); else V.curlOmega(g, null, prm, Wi, om);
      for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (Om > 0) { const t = rotV(g.s[3 * i], g.s[3 * i + 1], g.s[3 * i + 2], Ox / Om, Oy / Om, Oz / Om, Om * dt); g.s[3 * i] = t[0]; g.s[3 * i + 1] = t[1]; g.s[3 * i + 2] = t[2]; } } }
    if (c.kc > 0) { const r = transferStep(g, prm, Ii, c.kc, dt, c.form, c.pay, c.R); for (let i = 0; i < N; i++) { recA[i % 2] += r.rec[i]; payA[i % 2] += r.paid[i]; } leak += r.leak; }
    for (let i = 0; i < 3 * N; i++) g.x[i] += dt * (g.v[i] + u[i]);
    for (let i = 0; i < 3 * N; i++) g.x[i] -= L * Math.floor(g.x[i] / L);
  }
  tr.push(sums().concat([recA[0], recA[1], payA[0], payA[1]]));
  return { track: tr, leak };
}

/** P2: 一様に散らした気体(周期の箱・慣性の速さ 0・スピンは等方)で、対ごとの「平均の反発」(m4 —— 力の形の対ごとの寄与 f_ij = I ω_i abs(Ω⊥,ij) ÷ R・源から離れる向き)を足し上げたビリアルの押し
 *  P_ex = (1 ÷ 3V) Σ_i Σ_j r_ij f_ij(対の和の形)と、最も近い相手だけの形 P_nn。form 'mean'(W_i で割る)/'sum'(W_ref で割る)。Ω_ij は (Ω-b) の源ごとの寄与。
 *  さらに (Ω-a) の寄与の大きさ abs(Ω⊥) の平均と、W_i の平均を返す。 */
export function virialGas(cfg) {
  const c = Object.assign({ N: 96, rho: 0.08, k: 0, nW: 2, form: 'mean', sScale: 1, R: DECL.R }, cfg);
  const N = c.N, L = Math.cbrt(N / c.rho), Vol = L * L * L;
  let st = (358800 + 7919 * c.k) >>> 0; const rnd = () => ((st = (Math.imul(st, 1664525) + 1013904223) >>> 0) / 4294967296);
  const x = Float64Array.from({ length: 3 * N }, () => L * rnd()), dirs = isoDirs(N, 358900 + 31 * c.k), s0 = TWO.s0 * c.sScale, s = new Float64Array(3 * N);
  for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) s[3 * i + a] = s0 * dirs[i][a];
  const selfW = c.nW === 3 ? selfW3(c.rho) : selfWeightB(1, c.rho, 0, c.nW);
  let Wref = null; if (c.form === 'sum') { const RB = Math.cbrt(3 / (4 * Math.PI * DECL.rho)), Lr = Math.cbrt(N / DECL.rho); Wref = (c.nW === 3 ? selfW3(DECL.rho) : selfWeightB(1, DECL.rho, 0, c.nW)) + (c.nW === 2 ? 4 * Math.PI * DECL.rho * (Lr / 2 - RB) : c.nW === 1 ? 2 * Math.PI * DECL.rho * ((Lr / 2) ** 2 - RB * RB) : 4 * Math.PI * DECL.rho * Math.log(Lr / 2 / RB)); }
  const prm = { cD: 1, cS1: 1, nW: c.nW, eps: 0, selfW, m: 1, L, perX: true, Wref };
  const g = { N, x, v: new Float64Array(3 * N), s, C: new Float64Array(3 * N) };
  const Wi = V.weightsW(g, null, prm), Wd = Wref == null ? Wi : Float64Array.from({ length: N }, () => Wref);
  const gj = { N, x, v: g.v, s: new Float64Array(3 * N), C: g.C }, tmp = new Float64Array(3 * N), tmpA = new Float64Array(3 * N);
  let Pex = 0, Pnn = 0, opB = 0, opA = 0, nPair = 0; const nnD = new Float64Array(N).fill(Infinity), nnF = new Float64Array(N);
  for (let j = 0; j < N; j++) {
    gj.s.fill(0); for (let a = 0; a < 3; a++) gj.s[3 * j + a] = s[3 * j + a];
    V.curlOmega(gj, null, prm, Wd, tmp); V.axialOmega(gj, null, prm, Wd, c.R, true, tmpA, true);
    for (let i = 0; i < N; i++) { if (i === j) continue;
      let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]; dx -= L * Math.round(dx / L); dy -= L * Math.round(dy / L); dz -= L * Math.round(dz / L); const r = Math.hypot(dx, dy, dz);
      const w = s0, hx = s[3 * i] / w, hy = s[3 * i + 1] / w, hz = s[3 * i + 2] / w;
      const pp = (o) => { const par = hx * o[3 * i] + hy * o[3 * i + 1] + hz * o[3 * i + 2]; return Math.sqrt(Math.max(0, o[3 * i] ** 2 + o[3 * i + 1] ** 2 + o[3 * i + 2] ** 2 - par * par)); };
      const pB = pp(tmp), pA = pp(tmpA), f = I_MOM * w * pB / c.R;
      Pex += r * f; opB += pB; opA += pA; nPair++;
      if (r < nnD[i]) { nnD[i] = r; nnF[i] = f; } }
  }
  for (let i = 0; i < N; i++) Pnn += nnD[i] * nnF[i];
  let Wm = 0; for (let i = 0; i < N; i++) Wm += Wi[i]; Wm /= N;
  return { N, rho: c.rho, L, Pex: Pex / (3 * Vol), Pnn: Pnn / (3 * Vol), opB: opB / nPair, opA: opA / nPair, Wmean: Wm, selfW, Wref, Ekin: 0, Es: 0.5 * I_MOM * s0 * s0 };
}
/** n 3 の自分の重み(候補の宣言 —— 1/r³ の一様な積分は芯で発散するので、粒の半径 R で軟らげた 4πρ ∫_0^{R_B} r² ÷ (r² + R²)^{3/2} dr) */
export function selfW3(rho, R = DECL.R) { const RB = Math.cbrt(3 / (4 * Math.PI * rho)); return 4 * Math.PI * rho * (Math.asinh(RB / R) - RB / Math.hypot(RB, R)); }

/** P4 摩擦熱: 間隔 a の正方の格子の層を 2 枚(x = 0 と x = d —— y・z は一辺 Ly の周期)。上の層は慣性の速さ V ŷ ですれ違う(接触なし)。
 *  課される回転 = 軸引きずりの差分(Ω-a —— 並進の差分の項あり: F_j(p) = w_j(p) [C_j − v_i] ÷ W_i)。スピンへの変換 P_i = I max(ω_i, abs(Ω)) abs(Ω⊥,i)²(R-a と同じ形 —— 候補)。
 *  take 'ke': 上の層の慣性の速さを、渡した分だけ縮める(摩擦で遅くなる)/'none': 縮めない。戻り: 時間の列 [V, 粒 1 つあたりのスピンのエネルギー]・初めの率。 */
export function frictionRun(cfg) {
  const c = Object.assign({ d: 1, V: 1, a: 1, Ly: 6, steps: 200, dt: DECL.h, take: 'ke', nW: 2, s0: 0, R: DECL.R, ax: 'a' }, cfg);
  const n = Math.round(c.Ly / c.a), A = c.Ly / n, N = 2 * n * n, x = new Float64Array(3 * N), v = new Float64Array(3 * N), s = new Float64Array(3 * N);
  let q = 0; for (const [x0, vy] of [[0, 0], [c.d, c.V]]) for (let iy = 0; iy < n; iy++) for (let iz = 0; iz < n; iz++) { x[3 * q] = x0; x[3 * q + 1] = (iy + 0.5) * A + (x0 ? 0.37 * A : 0); x[3 * q + 2] = (iz + 0.5) * A + (x0 ? 0.21 * A : 0); v[3 * q + 1] = vy; q++; }
  if (c.s0 > 0) { const dirs = isoDirs(N, 358777); for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) s[3 * i + k] = c.s0 * dirs[i][k]; }
  const prm = { cD: 1, cS1: 1, nW: c.nW, eps: 0, selfW: selfWeightB(1, DECL.rho, 0, c.nW), m: 1, L: c.Ly, perX: false };
  const g = { N, x, v, s, C: Float64Array.from(v) }, om = new Float64Array(3 * N), tr = []; let rate0 = null; const half = N / 2;
  const es = () => { let e = 0; for (let i = 0; i < 3 * N; i++) e += 0.5 * I_MOM * s[i] * s[i]; return e / N; };
  for (let st = 0; st < c.steps; st++) {
    g.C.set(v);   // 引きずりの速さ u は層の中で打ち消し合う向き —— ここでは慣性の速さだけを相手の速さに('inertial' の読み —— 宣言)
    const Wi = V.weightsW(g, null, prm); if (c.ax === 'a') V.axialOmega(g, null, prm, Wi, c.R, true, om, true); else V.curlOmega(g, null, prm, Wi, om);
    let Psum = 0;
    for (let i = 0; i < N; i++) { const Ox = om[3 * i], Oy = om[3 * i + 1], Oz = om[3 * i + 2], Om = Math.hypot(Ox, Oy, Oz); if (!(Om > 0)) continue;
      const w = Math.hypot(s[3 * i], s[3 * i + 1], s[3 * i + 2]); let hx, hy, hz, pp; if (w > 0) { hx = s[3 * i] / w; hy = s[3 * i + 1] / w; hz = s[3 * i + 2] / w; const par = hx * Ox + hy * Oy + hz * Oz; pp = Om * Om - par * par; } else { hx = Ox / Om; hy = Oy / Om; hz = Oz / Om; pp = Om * Om; }
      const Ph = I_MOM * Math.max(w, Om) * pp * c.dt, s1 = Math.sqrt(w * w + 2 * Ph / I_MOM); s[3 * i] = hx * s1; s[3 * i + 1] = hy * s1; s[3 * i + 2] = hz * s1; Psum += Ph; }
    if (rate0 == null) rate0 = Psum / (c.dt * N);
    if (c.take === 'ke') { const ke = 0.5 * half * c.V * c.V, k1 = Math.max(0, ke - Psum); c.V = Math.sqrt(2 * k1 / half); for (let i = half; i < N; i++) v[3 * i + 1] = c.V; }
    for (let i = half; i < N; i++) { x[3 * i + 1] += c.dt * c.V; x[3 * i + 1] -= c.Ly * Math.floor(x[3 * i + 1] / c.Ly); }   // 上の層を進める(引きずりの速さは層の位置に入れない —— 宣言)
    if (st % 20 === 0) tr.push([c.V, es()]);
  }
  tr.push([c.V, es()]);
  return { rate0, track: tr, N };
}
