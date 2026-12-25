// 第374便e(検証項目 R601): **論文に印字した数を、計算の核の値と、公開の記録に当てる門の lib** —— 核と頁の関数を走らせる所・印字の幅・照らす所・変異の写し・自己試験。
// 計算の核は変えない・新しい式は無い。一覧は tests/data-w374e-papernums.json。
//   歳差: 太陽系 16 体の写しで、太陽の自転だけの軸引きずりを、惑星の道の 24 点(真近点角で等分)で核から読み、公転で時間平均する(prec24)。
//         もう 1 つは、初めの位置の核の値から係数を当てて、sinθ の因子を持つ式を公転で平均した値(precForm)。背景(銀河の側)は〈置いた〉値で、記録 omega_app.json から読む。
//         核の Ω は、位置の末の桁(1e-15)が違うだけで、1 点で 1e-5〜5e-4・24 点の平均で 2e-6 ほど動く(丸めの敏感さ。訳は分けていない)。記録と 1e-6 で照らす為に、
//         点の作り方の算術は、記録の台本 tests/repro/p3/precession/orbit_points.mjs と同じ順にしてある。
//   近点: 本 2 冊は tests/lib-w374a-main1pn.mjs の走り。水星の 2 体は、引きずりと局所重力を外して 1PN の式を置いた写しの、刻み 1/16。
//   光  : 頁の HP.dfmMMPhaseCount・HP.dfmRingPhase。
export const LIB_VERSION = 'w374e-papernums-lib-1';
const cl = (x) => JSON.parse(JSON.stringify(x));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.hypot(...a), mul = (a, k) => a.map((q) => q * k), add = (a, b) => a.map((q, i) => q + b[i]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => mul(a, 1 / len(a));
const G = 6.674, N = 24;
export const FAMILY = Object.freeze({ 水星: [1], 金星: [2], 地球: [3, 4], 火星: [5], 木星: [6, 7, 8, 9, 10], 土星: [11, 12], 天王星: [13], 海王星: [14, 15] });

/** 印字の幅 = 最後の桁の半分('6.87' → 0.005・'5e-5' → 5e-6) */
export function halfDigit(s) { const m = /^(\d+)(?:\.(\d+))?(?:e(-?\d+))?$/.exec(s); if (!m) throw new Error('印字の形 ' + s); return 0.5 * 10 ** (Number(m[3] || 0) - (m[2] || '').length); }
/** 値が印字に丸まるか(境の上は内。浮動小数の丸めの分だけ 1e-9 倍) */
export const inPrint = (v, s) => Number.isFinite(v) && Math.abs(v - Number(s)) <= halfDigit(s) * (1 + 1e-9);
/** 記録の欄を引く(道の中の {鍵:値} は、配列から、その値の行を選ぶ) */
export function pick(J, p) { return p.reduce((o, k) => (o === undefined || o === null ? undefined : (typeof k === 'object' ? o.find((r) => Object.entries(k).every(([a, b]) => r[a] === b)) : o[k])), J); }

/** 衛星ごとの重心の、太陽から見た位置・速さと、楕円の要素 */
function family(S, ids) {
  let M = 0, x = [0, 0, 0], w = [0, 0, 0];
  for (const i of ids) { M += S.m[i]; x = add(x, mul([S.x[i] - S.x[0], S.y[i] - S.y[0], S.z[i] - S.z[0]], S.m[i])); w = add(w, mul([S.vx[i] - S.vx[0], S.vy[i] - S.vy[0], S.vz[i] - S.vz[0]], S.m[i])); }
  x = mul(x, 1 / M); w = mul(w, 1 / M);
  const mu = G * (S.m[0] + M), h = cross(x, w), ev = add(mul(cross(w, h), 1 / mu), mul(x, -1 / len(x))), e = len(ev), a = dot(h, h) / mu / (1 - e * e), p1 = unit(ev), p2 = cross(unit(h), p1);
  return { x, a, e, p1, p2 };
}
/** 核を、初めの位置(k = −1)と道の 24 点で 1 歩ずつ走らせ、太陽の自転だけの Ω を読む */
export function corePoints(HP) {
  const b = cl(HP.allPresets().find((p) => p.id === 'solarSystem16Inertial3d')); delete b.abBody; delete b.fitRecord; b.id = '__w374e-points';
  b.physics.relativeDrag = { law: 'inertial', invSq: { kernel: 'k1', rdRule: 'kappaM' }, pairs: 'all', history: 'positions', initMotion: 'observed', spinDrag: { rot: 'off', axial: 'on', axialModel: 'bevel' } };
  b.bodies.forEach((q, i) => { if (i) q.spin = 0; });
  const v = HP.validatePreset(b); if (!v.ok) throw new Error('16 体の写し: ' + v.errors.join(' / '));
  const pts = []; let axis = null; const el = {};
  for (let k = -1; k < N; k++) {
    const S = HP.coord3d.makeSim(); S.build(cl(v.preset)); axis = mul([S.sax[0], S.say[0], S.saz[0]], Math.sign(S.spin[0])); const o = {};
    for (const [n, ids] of Object.entries(FAMILY)) {
      const f = family(S, ids); el[n] = f;
      if (k >= 0) { const t = 2 * Math.PI * (k + 0.5) / N, r = f.a * (1 - f.e * f.e) / (1 + f.e * Math.cos(t)), d = add(add(mul(f.p1, r * Math.cos(t)), mul(f.p2, r * Math.sin(t))), mul(f.x, -1)); for (const i of ids) { S.x[i] += d[0]; S.y[i] += d[1]; S.z[i] += d[2]; } }
      const i = ids[0]; o[n] = { d: [S.x[i] - S.x[0], S.y[i] - S.y[0], S.z[i] - S.z[0]] };
    }
    S.step(b.physics.stepDt); for (const [n, ids] of Object.entries(FAMILY)) o[n].W = [S._rdWX[ids[0]], S._rdWY[ids[0]], S._rdWZ[ids[0]]];
    pts.push(o);
  }
  return { axis, el, pts };
}
/** 背景(銀河の側)の Ω —— 置いた値。記録 omega_app.json の、背景が在る走りと無い走りの差(金星の行) */
export const background = (omega) => omega.main.W[2].map((q, i) => q - omega.none.W[2][i]);
/** 24 点の核の値の時間平均(真近点角で等分なので、重みは r²)。式は使わない */
export function precCore(cp, bg) {
  const K = len(bg), g = mul(bg, 1 / K), out = {};
  for (const n of Object.keys(FAMILY)) { let s = [0, 0, 0], ws = 0; cp.pts.slice(1).forEach((q, k) => { const w = (1 + cp.el[n].e * Math.cos(2 * Math.PI * (k + 0.5) / N)) ** -2; s = add(s, mul(q[n].W, w)); ws += w; }); const av = mul(s, 1 / ws / K); out[n] = { avgLoc: len(av), avgComp: len(add(av, g)) }; }
  return out;
}
/** 式 Ω = −(A/r³) sinθ (ŝ − k (n·ŝ) n) の公転の平均。A と k は、初めの位置の核の値から当てる。sinPow = 0 で sinθ を外す(変異) */
export function precForm(cp, bg, sinPow = 1, M = 4000) {
  const K = len(bg), g = mul(bg, 1 / K), s = cp.axis, out = {};
  const sinT = (n) => len(cross(s, n)) ** sinPow;
  for (const name of Object.keys(FAMILY)) {
    const { a, e, p1, p2 } = cp.el[name], { d, W } = cp.pts[0][name], r = len(d), n = mul(d, 1 / r), q = sinT(n) / r ** 3, u = mul(s, -q), w = mul(n, dot(n, s) * q);
    const uu = dot(u, u), ww = dot(w, w), uw = dot(u, w), uW = dot(u, W), wW = dot(w, W), D = uu * ww - uw * uw, A = (uW * ww - wW * uw) / D, B = (wW * uu - uW * uw) / D;   // 2 つの係数の最小二乗
    let sum = [0, 0, 0];
    for (let j = 0; j < M; j++) { const E = (j + 0.5) * 2 * Math.PI / M, X = mul(add(mul(p1, Math.cos(E) - e), mul(p2, Math.sqrt(1 - e * e) * Math.sin(E))), a), R = len(X), m = mul(X, 1 / R), f = sinT(m) / R ** 3 * (1 - e * Math.cos(E)) / M; sum = add(sum, add(mul(s, -A * f), mul(m, B * dot(m, s) * f))); }
    const av = mul(sum, 1 / K); out[name] = { avgLoc: len(av), avgComp: len(add(av, g)) };
  }
  return out;
}
/** 水星の 2 体: 引きずりと局所重力を外し、1PN の式を置いた写しを、刻み 1/16 で走らせる。近点は、位置と速さの内積が負から正へ替わる所 */
export function mercury(HP, on = 1) {
  const run = (lam) => {
    const p = cl(HP.allPresets().find((q) => q.id === 'mercurySunInertial3d')); p.id = '__w374e-mercury'; delete p.fitRecord; delete p.abBody; delete p.physics.relativeDrag; delete p.physics.gLoc; Object.assign(p.physics, { geoPN: 1, lambdaPN: lam, kFrame: 0 });
    const v = HP.validatePreset(p); if (!v.ok) throw new Error('水星の写し: ' + v.errors.join(' / ')); const S = HP.coord3d.makeSim(); S.build(cl(v.preset)); const c = v.preset.physics.cLight, dt = p.physics.stepDt / 16;
    const st = () => [[S.x[1] - S.x[0], S.y[1] - S.y[0], S.z[1] - S.z[0]], [S.vx[1] - S.vx[0], S.vy[1] - S.vy[0], S.vz[1] - S.vz[0]]];
    const [x0, w0] = st(), mu = G * (S.m[0] + S.m[1]), h = cross(x0, w0), a = 1 / (2 / len(x0) - dot(w0, w0) / mu), e = Math.sqrt(1 - dot(h, h) / (mu * a)), e1 = unit(x0), e2 = cross(unit(h), e1), P = 2 * Math.PI * Math.sqrt(a ** 3 / mu);
    let rv0 = dot(x0, w0), th = 0; const ps = [], cap = 6.6 * P / dt;
    for (let k = 0; ps.length < 6 && k < cap; k++) { S.step(dt); const [x, w] = st(), rv = dot(x, w); let d = Math.atan2(dot(x, e2), dot(x, e1)) - th; d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); if (rv0 < 0 && rv >= 0) ps.push(th + d * (-rv0 / (rv - rv0))); th += d; rv0 = rv; }
    return { formula: 6 * Math.PI * mu / (c * c * a * (1 - e * e)), P, adv: ps.length === 6 ? (ps[5] - ps[0]) / 5 - 2 * Math.PI : NaN };
  };
  const A = run(on), B = run(0), d = A.adv - B.adv, sec = 1e4;   // 本の時間の単位は 1e4 秒(scaleExp の T = 4)
  return { ratio: d / A.formula, arcsec: d * 180 * 3600 / Math.PI * (36525 * 86400) / (A.P * sec) };
}
/** 頁の光の読み口(腕 6・c 1・λ 1・光速の半分/環 R 1・f₁ 20・β 0.1 —— 環の既定) */
export function light(HP) {
  const m = HP.dfmMMPhaseCount({ L: 6, c: 1, lambda0: 1, beta: 0.5 }), r = HP.dfmRingPhase({ omegaPlat: 0.1, kR: 0 });
  return { armParA: m.NEmitter, armPerpA: m.NperpEmitter, armDiffA: m.dNEmitter, armDiffClock: m.dNProper, armParB: m.NHeld, armPerpB: m.NperpHeld, ringA: r.dNEmitter, ringB: r.dNHeld, ringClock: r.closed.dNProper };
}
/** 一覧の行を照らす。V = 走らせた値の木・read = 記録の JSON を引く関数。落ちた所を {id, why} で返す */
export function judge(D, V, read, topics = null) {
  const bad = []; let n = 0;
  for (const r of D.rows) { if (topics && !topics.includes(r.topic)) continue;
    const core = r.core.map((k) => pick(V, k.split('.'))), rec = r.records.map(([f, p]) => pick(read(f), p));
    core.forEach((v, i) => { n++; if (!inPrint(v, r.printed)) bad.push({ id: r.id, why: '核と印字', core: r.core[i], v, printed: r.printed }); });
    rec.forEach((v, i) => { n++; if (!inPrint(v, r.printed)) bad.push({ id: r.id, why: '記録と印字', core: r.records[i][0], v, printed: r.printed }); });
    // 同じ量どうし: 核の値の並びと、記録の欄の並びは同じ順(光は、1 つの値を、どの記録とも)
    rec.forEach((q, i) => { const v = core.length > 1 ? core[i] : core[0]; if (v === undefined) return; n++; if (!(Math.abs(v - q) <= D.width[r.topic === 'prec' ? 'recordRelPrec' : 'recordRel'] * Math.max(Math.abs(v), Math.abs(q)))) bad.push({ id: r.id, why: '核と記録', core: r.records[i][0], v, printed: String(q) }); });
    if (!core.length && !r.coreNote) bad.push({ id: r.id, why: '核の値の無い行に、訳の字が無い' }); }
  return { bad, n };
}
/** 変異の写しの頁の字(計算の核の 1 か所か、頁の定数 1 つを替える。公開の木には書かない) */
export function mutantText(tx, kind) {
  const [a, b] = kind === 'coef4' ? ['return (10*G)/(REL_DRAG_INVSQ_C1*c*c);', 'return (4*G)/(REL_DRAG_INVSQ_C1*c*c);'] : kind === 'clock-component' ? ['const DFM_CLOCK_SPEED="full";', 'const DFM_CLOCK_SPEED="component";'] : [null, null];
  if (!a || tx.split(a).length !== 2) throw new Error('変異の目印が 1 つでない ' + kind);
  return tx.split(a).join(b);
}
export function selfTest() {
  const bad = [], t = (n, x) => { if (!x) bad.push(n); };
  t('幅', Math.abs(halfDigit('6.87') - 0.005) < 1e-15 && Math.abs(halfDigit('5e-5') - 5e-6) < 1e-18 && halfDigit('16') === 0.5 && Math.abs(halfDigit('1.000') - 0.0005) < 1e-15);
  t('印字の内と外', inPrint(6.8730, '6.87') && !inPrint(6.8751, '6.87') && inPrint(1.36e-5, '1e-5') && !inPrint(1.51e-5, '1e-5') && !inPrint(NaN, '1.0') && !inPrint(undefined, '1.0'));
  t('欄を引く', pick({ a: [{ d: 1, v: 3 }, { d: 2, v: 4 }] }, ['a', { d: 2 }, 'v']) === 4 && pick({}, ['a', 'b']) === undefined);
  const D = { width: { recordRel: 1e-9 }, rows: [{ id: 'x', topic: 'light', printed: '1.50', core: ['q'], records: [['f', ['v']]] }] };
  t('照らす', judge(D, { q: 1.5 }, () => ({ v: 1.5 })).bad.length === 0 && judge(D, { q: 1.51 }, () => ({ v: 1.5 })).bad.length === 2 && judge(D, { q: 1.5 }, () => ({})).bad.length === 2);
  return { ok: bad.length === 0, cases: 4, bad };
}
