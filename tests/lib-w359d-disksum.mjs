// 第359便d(原仮定者の回答(2026-11-26)「多粒子のスピンの近似の候補。銀河の円盤にも通じる」・原仮定者の指示(2026-11-26)の論文 4 の流れ・統括の検証項目 R532):
//   **銀河の円盤の器(第355便f の列・第356便h の量の候補 4 つ)に、「多粒子のスピンの近似の候補」—— 引きずりを、重みの和で割らない形・距離に反比例で数える形 —— を、
//   候補の列として足す純関数**。いまの定義(重みつきの平均・距離の 2 乗に反比例)は主の列のまま。アプリの式は変えない。列を選ばない。
//
// ■ 形(FORMS —— 走行の前に並べた):
//   (a) mean = いまの定義の形: d_i = Σ_j w_ij (C_ij − v_i) ÷ (B_i + W_i)・w_ij = m_j K_n(r_ij)・K_n(r) = (r² + ε²)^(−n/2)・n 2
//   (b) sum2 = 和の形・距離の 2 乗に反比例: d_i = Σ_j w_ij (C_ij − v_i) ÷ W_ref・n 2
//   (c) sum1 = 和の形・距離に反比例(候補 —— 多粒子のスピンの近似の候補): 同じ・n 1
//   W_ref は時刻 0 の Σ_i m_i (B_i + W_i) ÷ Σ m_i(同じ n の核 —— 第337便e の共通の分母 W̄ の時刻 0 の値。固定)。B_i は第337便e の体積の内の積分(時刻 0 の k 近傍の密度・同じ n)。
// ■ 源の置き方(PLACES —— 円盤の要素の「スピン」を何と置くか):
//   v  = 要素の速さそのもの: C_ij = v_j(並進引きずり —— 第355便f の B1 の対の和。mean は第335便f の行ごとの正規化 row と同じ —— 零試験)
//   om = 要素の公転の角速度: C_ij = u_cm + Ω_j ẑ × (p_i − c)・Ω_j = ((p_j − c) × (v_j − u_cm))_z ÷ max(R_j, ε)²(第355便f の A1・A2 の「源の自転」を、要素ごとに置いた形)
// ■ 作用は押し(dv/dt = a + γ d —— 第355便f の runCol と同じ蛙跳び KDK・同じ順)。重力は第337便e の evalForces(drag none)を呼ぶ(写さない)。
// ■ 量の候補・効果・幅は第356便h の corotOf・effectOf・widthOf を呼ぶ。模型は第355便f の modelOf。
// ■ 単位: G = M = a = 1。N は解像の要素の数(実在の星の数ではない)。
// ■ 言わないこと: 表は宣言した形・置き方・ノブの組の、この器・この粒の数の数(銀河の解・回転曲線の当否ではない)。候補の列を採る形と書かない。現実の銀河を主張しない。
import * as G from './lib-w355f-g4cols.mjs';
import * as H from './lib-w356h-corot.mjs';
import * as F7 from './lib-w337e-fluid.mjs';
import * as E5 from './lib-w335f-elliptical.mjs';

export const LIB_VERSION = 'w359d-disksum-lib-1';
export const FORMS = Object.freeze(['mean', 'sum2', 'sum1']);
export const PLACES = Object.freeze(['v', 'om']);
const FORM_N = Object.freeze({ mean: 2, sum2: 2, sum1: 1 });
/** 新しい列の名(S-a・S-b・S-c × 置き方) */
export const NEWCOLS = Object.freeze(['Sa-v', 'Sb-v', 'Sc-v', 'Sa-om', 'Sb-om', 'Sc-om']);
export const colSpec = (col) => { const [f, p] = col.split('-'); return { form: { Sa: 'mean', Sb: 'sum2', Sc: 'sum1' }[f], place: p }; };
/** 宣言(走行の前に置く —— 結果を見て変えない) */
export const DECL = Object.freeze({
  idTol: 1e-12,
  eps: G.DECL.eps,
  /** 押しの係数(第356便h と同じ)と、合わせた係数の作り(下の gammaMatch) */
  gammas: G.DECL.gammas,
  /** 合わせの物差し: 円盤・粒 192・種 1 の時刻 0 で、⟨γ abs(d)⟩_m ÷ ⟨abs(v)⟩_m を、同じ置き方の S-a の γ 0.3 と同じにする */
  match: Object.freeze({ model: 'disk', N: 192, seed: 1, refGamma: 0.3 }),
  models: G.MODELS, Ns: G.DECL.Ns, seeds: G.DECL.seeds,
  /** 式の 1 枚の数値の積分(薄い円盤 z 0・中点の則) */
  sheet: Object.freeze({ nR: 2000, nPhi: 1024, Rd: 1, hExp: 1, RmaxExp: 10 }),
  digits: 9,
});
const fin = (x) => typeof x === 'number' && Number.isFinite(x);
export const r9 = (x) => (x === null || x === undefined ? null : Number(x.toFixed(DECL.digits)));

/* ───────── 文脈(時刻 0 で固定: 自己の重み B と W_ref)───────── */
/** 重みの和 W_i(同じ n の核 —— 自分を除く) */
export function weightSums(S, n, eps = DECL.eps) {
  const N = S.N, e2 = eps * eps, W = new Float64Array(N), { x, y, z, m } = S;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = x[j] - x[i], dy = y[j] - y[i], dz = z[j] - z[i], q = dx * dx + dy * dy + dz * dz + e2, k = n === 1 ? 1 / Math.sqrt(q) : 1 / q; W[i] += m[j] * k; W[j] += m[i] * k; }
  return W;
}
/** ctx[n] = { selfW: B(時刻 0)・Wref: Σ m (B + W) ÷ Σ m } —— n 1 と 2 */
export function contextOf(S0) {
  const out = {}, rho = F7.knnDensity(S0);
  for (const n of [1, 2]) {
    const sw = F7.selfWeightsOf(S0, 'B', { eps: DECL.eps, alpha: n, rho }), W = weightSums(S0, n);
    let M = 0, s = 0; for (let i = 0; i < S0.N; i++) { M += S0.m[i]; s += S0.m[i] * (sw[i] + W[i]); }
    out[n] = { selfW: sw, Wref: s / M };
  }
  return out;
}

/* ───────── 引きずり(新しい列)───────── */
/** 公転の角速度 Ω_j(重心の枠・z 軸のまわり・R < ε は ε で割る) */
export function omegaOf(S) {
  const N = S.N; let M = 0, cx = 0, cy = 0, ux = 0, uy = 0, uz = 0;
  for (let i = 0; i < N; i++) { M += S.m[i]; cx += S.m[i] * S.x[i]; cy += S.m[i] * S.y[i]; ux += S.m[i] * S.vx[i]; uy += S.m[i] * S.vy[i]; uz += S.m[i] * S.vz[i]; }
  cx /= M; cy /= M; ux /= M; uy /= M; uz /= M;
  const om = new Float64Array(N);
  for (let i = 0; i < N; i++) { const X = S.x[i] - cx, Y = S.y[i] - cy, R = Math.max(Math.hypot(X, Y), DECL.eps); om[i] = (X * (S.vy[i] - uy) - Y * (S.vx[i] - ux)) / (R * R); }
  return { om, cx, cy, ux, uy, uz };
}
/**
 * 引きずり d(と、受け手が止まっているときの源の項 src —— 「位置の進みの速さ」の口)。
 * spec = { form: FORMS, place: PLACES, selfW (mean のとき), Wref (sum のとき —— 数か 'dyn'〔その時の Σ m (B + W) ÷ Σ m —— 第337便e の symFull の W̄〕), omSrc (om のとき —— 源の Ω を外から与える列。無ければ omegaOf) }
 */
export function sumDrag(S, spec) {
  const { form, place, selfW = null, Wref = null, omSrc = null } = spec;
  if (!FORMS.includes(form)) throw new RangeError('sumDrag: 形は ' + FORMS.join('・'));
  if (!PLACES.includes(place)) throw new RangeError('sumDrag: 置き方は ' + PLACES.join('・'));
  const n = FORM_N[form], N = S.N, e2 = DECL.eps * DECL.eps, { x, y, z, vx, vy, vz, m } = S;
  const W = new Float64Array(N), sx = new Float64Array(N), sy = new Float64Array(N), sz = new Float64Array(N);
  const O = place === 'om' ? omegaOf(S) : null, om = O ? (omSrc || O.om) : null;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const ddx = x[j] - x[i], ddy = y[j] - y[i], ddz = z[j] - z[i], q = ddx * ddx + ddy * ddy + ddz * ddz + e2, k = n === 1 ? 1 / Math.sqrt(q) : 1 / q, wj = m[j] * k, wi = m[i] * k;
    W[i] += wj; W[j] += wi;
    if (place === 'v') { sx[i] += wj * vx[j]; sy[i] += wj * vy[j]; sz[i] += wj * vz[j]; sx[j] += wi * vx[i]; sy[j] += wi * vy[i]; sz[j] += wi * vz[i]; }
    else { sx[i] += wj * om[j]; sx[j] += wi * om[i]; }   // om: Σ w Ω を先に積み、後で ẑ × (p − c) を掛ける
  }
  if (place === 'om') for (let i = 0; i < N; i++) { const X = x[i] - O.cx, Y = y[i] - O.cy, so = sx[i]; sx[i] = W[i] * O.ux - so * Y; sy[i] = W[i] * O.uy + so * X; sz[i] = W[i] * O.uz; }
  let wr = Wref;
  if (form !== 'mean') {
    if (wr === 'dyn') { if (!selfW) throw new RangeError('sumDrag: dyn は selfW が要る'); let M = 0, s = 0; for (let i = 0; i < N; i++) { M += m[i]; s += m[i] * (selfW[i] + W[i]); } wr = s / M; }
    if (!(fin(wr) && wr > 0)) throw new RangeError('sumDrag: 和の形は W_ref > 0');
  }
  const out = { dx: new Float64Array(N), dy: new Float64Array(N), dz: new Float64Array(N), srcx: new Float64Array(N), srcy: new Float64Array(N), W, Wref: form === 'mean' ? null : wr };
  for (let i = 0; i < N; i++) {
    const den = form === 'mean' ? (selfW ? selfW[i] : 0) + W[i] : wr;
    if (!(den > 0)) throw new RangeError('sumDrag: 分母が 0');
    out.dx[i] = (sx[i] - vx[i] * W[i]) / den; out.dy[i] = (sy[i] - vy[i] * W[i]) / den; out.dz[i] = (sz[i] - vz[i] * W[i]) / den;
    out.srcx[i] = sx[i] / den; out.srcy[i] = sy[i] / den;
  }
  return out;
}
/** 列の力(重力 + 引きずり)。col は NEWCOLS。ctx = contextOf(時刻 0) */
export function colForces2(S, col, ctx) {
  if (!NEWCOLS.includes(col)) throw new RangeError('colForces2: 列は ' + NEWCOLS.join('・'));
  const { form, place } = colSpec(col), n = FORM_N[form];
  const F = F7.evalForces(S, { drag: 'none', alpha: G.DECL.alpha, eps: G.DECL.eps, selfW: null, spinMode: 'L' });
  const D = sumDrag(S, { form, place, selfW: ctx[n].selfW, Wref: ctx[n].Wref });
  let kmax = 0; for (let i = 0; i < S.N; i++) kmax = Math.max(kmax, D.W[i] / (form === 'mean' ? ctx[n].selfW[i] + D.W[i] : ctx[n].Wref));
  return { ax: F.ax, ay: F.ay, az: F.az, dx: D.dx, dy: D.dy, dz: D.dz, kmax };
}

/* ───────── 積分(第355便f の runCol と同じ順の蛙跳び KDK)───────── */
export function runCol2(S0, spec) {
  const { col, gamma = 0, h = G.DECL.h, steps = G.DECL.steps } = spec;
  if (!(fin(h) && h > 0 && Number.isInteger(steps) && steps > 0)) throw new RangeError('runCol2: h > 0・steps は正の整数');
  if (!(fin(gamma) && gamma >= 0)) throw new RangeError('runCol2: γ ≥ 0');
  const S = E5.cloneState(S0), N = S.N, ctx = contextOf(S0), g = gamma;
  let F = colForces2(S, col, ctx);
  const kick = (Fk) => { for (let i = 0; i < N; i++) { S.vx[i] += 0.5 * h * (Fk.ax[i] + g * Fk.dx[i]); S.vy[i] += 0.5 * h * (Fk.ay[i] + g * Fk.dy[i]); S.vz[i] += 0.5 * h * (Fk.az[i] + g * Fk.dz[i]); } };
  for (let s = 1; s <= steps; s++) {
    kick(F);
    for (let i = 0; i < N; i++) { S.x[i] += h * S.vx[i]; S.y[i] += h * S.vy[i]; S.z[i] += h * S.vz[i]; }
    F = colForces2(S, col, ctx);
    kick(F);
  }
  return { state: S, ctx: { Wref1: ctx[1].Wref, Wref2: ctx[2].Wref, kmaxT: F.kmax, ghk: g * h * F.kmax } };
}
/** 1 本の走り(第356便h の runOne と同じ形 —— 既存の列は第356便h の runOne を呼ぶ) */
export function runOne2(model, N, seed, col, gamma, opts = {}) {
  if (!NEWCOLS.includes(col)) return H.runOne(model, N, seed, col, gamma, opts);
  const S0 = G.modelOf(model, N, seed), r = runCol2(S0, { col, gamma, ...opts }), c0 = H.corotOf(S0), cT = H.corotOf(r.state);
  return { q0: H.pick4(c0), q: H.pick4(cT), wref: r.ctx, diag: diagOf(c0, cT) };
}
/** 縮みの印(宣言 —— 走行の前): 外の帯 [0.7, 0.9] の ⟨R⟩ が終わりに 2ε を下回る走りを「縮んだ」とする(帯の log の傾きが測れない状態) */
export function diagOf(c0, cT) {
  const R0 = c0.bands.map((b) => b.R), RT = cT.bands.map((b) => b.R);
  return { bandR0: R0, bandRT: RT, collapsed: RT[3] < 2 * DECL.eps };
}

/* ───────── 合わせた係数 ───────── */
/** ⟨abs(d)⟩_m ÷ ⟨abs(v)⟩_m(時刻 0 —— 面内と z の全成分) */
export function dragOverSpeed(S, col, ctx) {
  const F = colForces2(S, col, ctx); let a = 0, b = 0;
  for (let i = 0; i < S.N; i++) { a += S.m[i] * Math.hypot(F.dx[i], F.dy[i], F.dz[i]); b += S.m[i] * Math.hypot(S.vx[i], S.vy[i], S.vz[i]); }
  return a / b;
}
/** γ_match(col) = refGamma × ρ(S-a 同じ置き方) ÷ ρ(col)(S-a では refGamma そのもの) */
export function gammaMatch() {
  const M = DECL.match, S0 = G.modelOf(M.model, M.N, M.seed), ctx = contextOf(S0), out = {};
  for (const p of PLACES) { const ra = dragOverSpeed(S0, 'Sa-' + p, ctx);
    for (const f of ['Sa', 'Sb', 'Sc']) { const c = f + '-' + p, rc = dragOverSpeed(S0, c, ctx); out[c] = { ratio: rc, gamma: M.refGamma * ra / rc }; } }
  return out;
}

/* ───────── 時刻 0 の「課される回転」の帯の傾き(式の 1 枚と器を繋ぐ)───────── */
/** 受け手が止まっているときの源の項の φ の成分(位置の進みの速さ)を、第355便f の帯で平均し、4 帯の log の傾き。omSrc で源の Ω を一様に与えられる(思考実験 —— 空間ごと回転) */
export function imposedBands(S, col, ctx, omSrc = null) {
  const { form, place } = colSpec(col), n = FORM_N[form], D = sumDrag(S, { form, place, selfW: ctx[n].selfW, Wref: ctx[n].Wref, omSrc });
  const T = E5.cloneState(S), O = omegaOf(S);
  // 帯は rotCurve の作りを借りる: 速さの代わりに源の項を入れた状態(重心の速さは 0 に)で rotCurve を呼ぶ
  for (let i = 0; i < S.N; i++) { T.vx[i] = D.srcx[i] - (place === 'om' ? O.ux * D.W[i] / (form === 'mean' ? ctx[n].selfW[i] + D.W[i] : ctx[n].Wref) : 0); T.vy[i] = D.srcy[i] - (place === 'om' ? O.uy * D.W[i] / (form === 'mean' ? ctx[n].selfW[i] + D.W[i] : ctx[n].Wref) : 0); T.vz[i] = 0; }
  const q = H.corotOf(T);
  return { slope4: q.slope4, bands: q.bands };
}

/* ───────── 式の 1 枚(薄い円盤の数値の積分)───────── */
/** 面密度の型: point(中心の点 M 1)・uniform(半径 Rd の一様)・exp(指数関数 —— 尺度 hExp・RmaxExp で切る)。質量は 1 に規格化 */
export function sheetIntegrals(profile, R, n, eps = DECL.eps) {
  const C = DECL.sheet, e2 = eps * eps, K = (q) => (n === 1 ? 1 / Math.sqrt(q + e2) : 1 / (q + e2));
  if (profile === 'point') { const k = K(R * R); return { W: k, Pv: 0, Qf: 0, Pf: 0 }; }
  const Rmax = profile === 'uniform' ? C.Rd : C.RmaxExp, dR = Rmax / C.nR, dP = 2 * Math.PI / C.nPhi;
  const sig = profile === 'uniform' ? (r) => 1 / (Math.PI * C.Rd * C.Rd) : (r) => Math.exp(-r / C.hExp) / (2 * Math.PI * C.hExp * C.hExp * (1 - Math.exp(-Rmax / C.hExp) * (1 + Rmax / C.hExp)));
  const cosT = new Float64Array(C.nPhi); for (let k = 0; k < C.nPhi; k++) cosT[k] = Math.cos((k + 0.5) * dP);
  let W = 0, Pv = 0, Qf = 0, Pf = 0;
  for (let a = 0; a < C.nR; a++) {
    const r = (a + 0.5) * dR, w0 = sig(r) * r * dR * dP; let s0 = 0, s1 = 0;
    for (let k = 0; k < C.nPhi; k++) { const kk = K(R * R + r * r - 2 * R * r * cosT[k]); s0 += kk; s1 += kk * cosT[k]; }
    W += w0 * s0;
    Pv += w0 * s1 * r;               // 剛体の源(v_j = ẑ × p_j)の φ の成分: Σ w (p_j·R̂_i)
    Qf += w0 * s0 / Math.max(r, eps); // 平らな源(v_j = φ̂_j)の Ω_j = 1/R_j を om で: Σ w Ω_j
    Pf += w0 * s1;                   // 平らな源の v で: Σ w (φ̂_j·φ̂_i)
  }
  return { W, Pv, Qf, Pf };
}
/** 1 つの面密度の型の表: 半径の格子ごとの「位置の進みの速さ」v_imp(R)(受け手が止まっているときの源の項の φ の成分・Ω₀ 1 と v₀ 1)と、窓ごとの log の傾き */
export const SHEET_SOURCES = Object.freeze(['om-rigid', 'v-rigid', 'om-flat', 'v-flat']);
export const SHEET_WINDOWS = Object.freeze({ point: [[0.3, 1], [1, 5]], uniform: [[0.2, 0.8], [1.5, 5]], exp: [[0.5, 2], [2, 5], [5, 9]] });
export function formulaSheet(profiles = ['point', 'uniform', 'exp']) {
  const out = {};
  for (const pr of profiles) {
    const wins = SHEET_WINDOWS[pr], Rs = [...new Set(wins.flat())].sort((a, b) => a - b);
    const I = { 1: Rs.map((R) => sheetIntegrals(pr, R, 1)), 2: Rs.map((R) => sheetIntegrals(pr, R, 2)) };
    const Wref = { 1: 1, 2: 1 };   // 和の形の傾きは W_ref に依らない(定数) —— 値は 1 と置く
    const rows = {};
    for (const form of FORMS) { const n = FORM_N[form];
      for (const src of SHEET_SOURCES) {
        if (pr === 'point' && src !== 'om-rigid') continue;   // 中心の点の源は動かない(v の置き方の源の項は 0・平らな源は点に置けない)
        const v = Rs.map((R, k) => { const q = I[n][k], den = form === 'mean' ? q.W : Wref[n];   // mean は B ≪ W の極限(B 0)
          const num = src === 'om-rigid' ? q.W * R : src === 'v-rigid' ? q.Pv : src === 'om-flat' ? q.Qf * R : q.Pf; return num / den; });
        rows[form + '|' + src] = { v, slopes: wins.map(([a, b]) => { const ia = Rs.indexOf(a), ib = Rs.indexOf(b); return v[ia] > 0 && v[ib] > 0 ? Math.log(v[ib] / v[ia]) / Math.log(b / a) : null; }) };
      } }
    out[pr] = { Rs, wins, rows, W1: I[1].map((q) => q.W), W2: I[2].map((q) => q.W) };
  }
  return out;
}

/* ───────── 零試験 ───────── */
const relD = (a, b) => (a === b ? 0 : Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300));
const maxRelArr = (A, B) => { let m = 0; for (let i = 0; i < A.length; i++) m = Math.max(m, relD(A[i], B[i])); return m; };
export function pureScenes(canon = null) {
  const Z = {};
  // z1: γ 0 で、新しい列はどれも対照(第355便f の runCol G0)と同じ状態(8 步 —— bit)
  { const S0 = G.diskModel({ N: 48, seed: 3 }), g = G.runCol(S0, { col: 'G0', h: G.DECL.h, steps: 8, every: 4, measure: false }).state;
    Z.gamma0 = Object.fromEntries(NEWCOLS.map((c) => { const s = runCol2(S0, { col: c, gamma: 0, steps: 8 }).state; return [c, Math.max(...['x', 'y', 'z', 'vx', 'vy', 'vz'].map((k) => maxRelArr(s[k], g[k])))]; })); }
  // z2: S-a-v は第335便f の行ごとの正規化(row)と同じ d(自己の重み B・n 2 と n 1)
  { const S0 = G.diskModel({ N: 64, seed: 5 }), ctx = contextOf(S0);
    // n 2: d の照合/n 1: mean は n 2 に固定の形なので、重みの和 W(n 1)の照合だけ
    const R2 = E5.forces(S0, DECL.eps, true, 2, ctx[2].selfW), D = sumDrag(S0, { form: 'mean', place: 'v', selfW: ctx[2].selfW }), R1 = E5.forces(S0, DECL.eps, true, 1, ctx[1].selfW);
    Z.row = [Math.max(maxRelArr(D.dx, R2.dx), maxRelArr(D.dy, R2.dy), maxRelArr(D.dz, R2.dz)), maxRelArr(weightSums(S0, 1), R1.W)]; }
  // z3: S-b-v で W_ref をその時の W̄('dyn')にすると、第337便e の symFull(第355便f の B1)と同じ d
  { const S0 = G.diskModel({ N: 64, seed: 5 }), ctx = contextOf(S0), sw = G.selfB(S0), D = sumDrag(S0, { form: 'sum2', place: 'v', selfW: sw, Wref: 'dyn' }), B = F7.evalForces(S0, { drag: 'symFull', alpha: 2, eps: DECL.eps, selfW: sw });
    Z.symFull = Math.max(maxRelArr(D.dx, B.dx), maxRelArr(D.dy, B.dy), maxRelArr(D.dz, B.dz)); void ctx;
    // B の n 2 の自己の重みは第355便f の selfB と同じ
    Z.selfB = maxRelArr(ctx[2].selfW, sw); }
  // z4: 和の形・v の置き方は運動量を保つ(abs(Σ m d) ÷ Σ m abs(d))
  { const S0 = G.diskModel({ N: 64, seed: 6 }), ctx = contextOf(S0);
    Z.mom = ['sum2', 'sum1'].map((form) => { const n = FORM_N[form], D = sumDrag(S0, { form, place: 'v', selfW: ctx[n].selfW, Wref: ctx[n].Wref }); let px = 0, py = 0, pz = 0, a = 0;
      for (let i = 0; i < S0.N; i++) { px += S0.m[i] * D.dx[i]; py += S0.m[i] * D.dy[i]; pz += S0.m[i] * D.dz[i]; a += S0.m[i] * Math.hypot(D.dx[i], D.dy[i], D.dz[i]); } return Math.hypot(px, py, pz) / a; }); }
  // z5: 剛体の回転の作りもの(第356便h の ringDisk —— 半径は全部 ε より大)では、om の置き方の d が 0(どの形でも)・v の置き方の mean は 0 にならない(曲がりの分 —— 比べ)
  { const S = H.ringDisk((R) => 0.5 * R), sw = new Float64Array(S.N).fill(0.5);
    Z.rigidOm = Math.max(...FORMS.map((form) => { const D = sumDrag(S, { form, place: 'om', selfW: sw, Wref: 3 }); let m = 0; for (let i = 0; i < S.N; i++) m = Math.max(m, Math.abs(D.dx[i]), Math.abs(D.dy[i]), Math.abs(D.dz[i])); return m; }));
    const Dv = sumDrag(S, { form: 'mean', place: 'v', selfW: sw }); let mv = 0; for (let i = 0; i < S.N; i++) mv = Math.max(mv, Math.hypot(Dv.dx[i], Dv.dy[i])); Z.rigidV = mv; }
  // z6: 式の 1 枚 —— 中心の点の源・om-rigid: mean の傾き +1・sum2 −1(外の窓 —— ε の分の残り)・sum1 0(外の窓)
  { const P = formulaSheet(['point']).point.rows; Z.point = { mean: P['mean|om-rigid'].slopes, sum2: P['sum2|om-rigid'].slopes, sum1: P['sum1|om-rigid'].slopes }; }
  // z7: 既存の列は第356便h の正本と同じ数(正本を渡したときだけ —— 円盤・粒 96・種 1 の G0 と B1 γ 0.3)
  if (canon) { Z.canon = ['G0', 'B1'].map((col) => { const g = col === 'G0' ? 0 : 0.3, r = canon.runs.find((q) => q.model === 'disk' && q.N === 96 && q.seed === 1 && q.col === col && q.gamma === g), mine = runOne2('disk', 96, 1, col, g);
      return Math.max(...H.QUANTS.map((k) => (r.q[k] === mine.q[k] ? 0 : relD(r.q[k], mine.q[k])))); }); }
  // z8: 入力の拒否
  { let n = 0; const S8 = G.diskModel({ N: 8, seed: 1 }); const tries = [() => sumDrag(S8, { form: 'x', place: 'v' }), () => sumDrag(S8, { form: 'sum1', place: 'q' }), () => sumDrag(S8, { form: 'sum1', place: 'v', Wref: 0 }), () => colForces2(S8, 'B1', contextOf(S8)), () => runCol2(S8, { col: 'Sc-v', gamma: -1 })];
    for (const f of tries) { try { f(); } catch (e) { if (e instanceof RangeError) n++; } } Z.reject = { n, of: tries.length }; }
  return Z;
}
export function pureGates(Z) {
  const T = DECL.idTol;
  const g = {
    gamma0: Object.keys(Z.gamma0).length === NEWCOLS.length && Object.values(Z.gamma0).every((v) => v === 0),
    row: Z.row.every((v) => v <= T),
    symFull: Z.symFull <= T && Z.selfB === 0,
    mom: Z.mom.every((v) => v <= 1e-12),
    rigid: Z.rigidOm <= 1e-12 && Z.rigidV > 1e-3,
    point: Math.abs(Z.point.mean[1] - 1) <= 1e-12 && Math.abs(Z.point.sum1[1]) <= 0.01 && Math.abs(Z.point.sum2[1] + 1) <= 0.01,
    reject: Z.reject.n === Z.reject.of,
  };
  if (Z.canon) g.canon = Z.canon.every((v) => v === 0);
  return g;
}
