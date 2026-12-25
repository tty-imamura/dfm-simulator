// 第374便a: **主の式の本 2 冊(三次元の 2 体に、1PN の式を置いた本)の lib** —— 走りの幅の宣言・近点を拾う所・門・自己試験。計算の核は変えない・新しい式は無い。
//
// ■ 量(どちらも、近点を通る時の角の 1 公転あたりの進みを、1PN の式 6πGM ÷ (c²a(1 − e²)) で割った値。a と e は、初めの置き方の接触軌道から):
//     画面の近点 = 本の宣言のまま走らせた時の進み ÷ 式。
//     1PN の分   = (1PN の項を入れた時の進み − 切った時の進み) ÷ 式。切った時 = 本の abBody の宣言(lambdaPN:0)。
//   近点は、相対の距離が最も小さくなる歩の前後 3 点に放物線を当てて、角を読む(9 回の通過 = 8 公転の平均)。
// ■ この本は 1PN の式を置いた本なので、値が 1PN の式に並ぶのは、作りの帰結。確かめに数えない。
import { MAIN1PN_3D_IDS } from './lib-w374a-ids.mjs';

export const LIB_VERSION = 'w374a-main1pn-lib-1';
/** 走らせる前に置いた幅(結果を見て動かさない)。元の本 = 初めの置き方を写した本 */
export const DECL = Object.freeze({ termRatio: 1, termTol: 0.001, screen: Object.freeze([0.9, 1.1]), orbits: 8,
  stepsPerOrbit: 5760, timeScale: 16, standardSteps: 360, softening: 0.01, softeningScan: Object.freeze([0.05, 0.02, 0.01]),
  source: Object.freeze({ mainEqual1pn3d: 'binarySymmetricEqualInertial3d', mainPulsarShape1pn3d: 'binaryPulsarShapeInertial3d' }) });
export const BOOK_IDS = MAIN1PN_3D_IDS;
const clone = (x) => JSON.parse(JSON.stringify(x));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nn = (a) => Math.sqrt(dot(a, a));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** 1PN の項を切った写し(本の abBody の宣言をそのまま当てる) */
export function offOf(book) {
  const p = clone(book); p.id = book.id + '__w374a-off';
  for (const k of Object.keys(book.abBody.physicsPatch)) { if (book.abBody.physicsPatch[k] === null) delete p.physics[k]; else p.physics[k] = clone(book.abBody.physicsPatch[k]); }
  return p;
}
/** 1 冊の走り(soft = 軟化・div = 刻みを何分の 1 に) */
export function periRun(HP, book, o = {}) {
  const p = clone(book); if (o.soft !== undefined) p.physics.softening = o.soft; if (o.id) p.id = o.id;
  const v = HP.validatePreset(p);
  if (!v.ok) return { ok: false, errors: (v.errors || []).slice(0, 3) };
  const ph = v.preset.physics, S = HP.coord3d.makeSim(); S.build(clone(v.preset));
  const mu = ph.G * (S.m[0] + S.m[1]), c = ph.cLight, h = ph.stepDt / (o.div || 1);
  const rel = () => [[S.x[1] - S.x[0], S.y[1] - S.y[0], S.z[1] - S.z[0]], [S.vx[1] - S.vx[0], S.vy[1] - S.vy[0], S.vz[1] - S.vz[0]]];
  const [x0, w0] = rel(), a = 1 / (2 / nn(x0) - dot(w0, w0) / mu), L = cross(x0, w0), e = Math.sqrt(Math.max(0, 1 - dot(L, L) / (mu * a))), P = 2 * Math.PI * Math.sqrt(a * a * a / mu);
  const n = L.map((q) => q / nn(L)), e1 = x0.map((q) => q / nn(x0)), e2 = cross(n, e1);
  const peri = [], buf = []; let prev = null, tot = 0, k = 0, finite = true; const need = DECL.orbits + 1, kMax = Math.ceil((need + 1) * P / h), k0 = 0.3 * P / h;
  while (peri.length < need && k < kMax) {
    S.step(h); k++;
    const x = rel()[0], r = nn(x); if (!Number.isFinite(r)) { finite = false; break; }
    const th = Math.atan2(dot(x, e2), dot(x, e1)); let d = prev === null ? th : th - prev; d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); tot += d; prev = th;
    buf.push([r, tot]); if (buf.length > 3) buf.shift();
    if (buf.length === 3 && k > k0 && buf[1][0] < buf[0][0] && buf[1][0] <= buf[2][0]) {
      const [A, B, C] = buf, s = (A[0] - C[0]) / (2 * (A[0] - 2 * B[0] + C[0]));
      peri.push(B[1] + s * (C[1] - A[1]) / 2 + s * s * (A[1] - 2 * B[1] + C[1]) / 2);
    }
  }
  const complete = finite && peri.length === need;
  return { ok: true, warnings: (v.warnings || []).length, soft: ph.softening, h, steps: k, complete, a, e, P, pn1: 6 * Math.PI * mu / (c * c * a * (1 - e * e)),
    advance: complete ? (peri[need - 1] - peri[0]) / (need - 1) - 2 * Math.PI : null };
}
/** 入れた時と切った時の 1 組 */
export function pairRow(HP, book, o = {}) {
  const on = periRun(HP, book, o), off = periRun(HP, offOf(book), o);
  if (!(on.ok && off.ok && on.complete && off.complete)) return { soft: o.soft, div: o.div || 1, ok: false, on, off };
  return { soft: on.soft, div: o.div || 1, ok: on.warnings === 0 && off.warnings === 0, a: on.a, e: on.e, P: on.P, pn1: on.pn1, on: on.advance, off: off.advance,
    screenRatio: on.advance / on.pn1, termRatio: (on.advance - off.advance) / on.pn1 };
}
export const inTerm = (x, d = DECL) => Number.isFinite(x) && Math.abs(x - d.termRatio) <= d.termTol;
export const inScreen = (x, d = DECL) => Number.isFinite(x) && x >= d.screen[0] && x <= d.screen[1];
/** 本の形(宣言)の事実 */
export function shapeOf(HP, id) {
  const b = HP.allPresets().find((q) => q.id === id), s = HP.allPresets().find((q) => q.id === DECL.source[id]); if (!b || !s) return { id, found: false };
  const v = HP.validatePreset(clone(b)), ph = v.ok ? v.preset.physics : {}, tr = (v.ok && v.preset.timeRef) || {};
  return { id, found: true, accepted: v.ok === true, warnings: (v.warnings || []).length, errors: (v.errors || []).length, geoPN: ph.geoPN, lambdaPN: ph.lambdaPN, coord: ph.coord, kFrame: ph.kFrame,
    hasDrag: ph.relativeDrag !== undefined, hasGLoc: ph.gLoc !== undefined, softening: ph.softening, timeScale: ph.timeScale, stepsPerOrbit: tr.stepsPerOrbit, realSteps: tr.pRef / ph.stepDt,
    bodiesSameAsSource: JSON.stringify(b.bodies) === JSON.stringify(s.bodies),
    physicsDiff: [...new Set(Object.keys(b.physics).concat(Object.keys(s.physics)))].filter((k) => JSON.stringify(b.physics[k]) !== JSON.stringify(s.physics[k])).sort(),
    abPatch: b.abBody && b.abBody.physicsPatch };
}
export const PHYSICS_DIFF = Object.freeze(['gLoc', 'geoPN', 'lambdaPN', 'relativeDrag', 'softening', 'stepDt', 'timeScale']);
export function gatesOf(J) {
  const D = J.decl, main = (b) => b.rows.find((r) => r.div === 1 && r.soft === D.softening);
  return {
    books: J.books.length === BOOK_IDS.length && J.books.every((b, i) => b.id === BOOK_IDS[i] && b.shape.found === true),
    accept: J.books.every((b) => b.shape.accepted === true && b.shape.warnings === 0 && b.shape.errors === 0),
    shape: J.books.every((b) => { const s = b.shape; return s.geoPN === 1 && s.lambdaPN === 1 && s.coord === '3d' && s.kFrame === 0 && s.hasDrag === false && s.hasGLoc === false && s.softening === D.softening
      && s.timeScale === D.timeScale && s.stepsPerOrbit === D.stepsPerOrbit && Math.abs(s.realSteps / D.stepsPerOrbit - 1) <= 1e-9 && s.bodiesSameAsSource === true
      && JSON.stringify(s.physicsDiff) === JSON.stringify(PHYSICS_DIFF) && JSON.stringify(s.abPatch) === '{"lambdaPN":0}'; }),
    runs: J.books.every((b) => b.rows.length === D.softeningScan.length + 1 && b.rows.every((r) => r.ok === true)),
    term: J.books.every((b) => { const r = main(b); return !!r && inTerm(r.termRatio, D); }),
    screen: J.books.every((b) => { const r = main(b); return !!r && inScreen(r.screenRatio, D); }),
    offOutside: J.books.every((b) => { const r = main(b); return !!r && !inTerm(0, D) && !inScreen(r.off / r.pn1, D); }),
    selfTest: J.selfTest.ok === true,
    settle: J.settleUnstable === 0,
  };
}
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function selfTest() {
  const bad = []; let cases = 0; const chk = (nm, c) => { cases++; if (!c) bad.push(nm); };
  chk('1PN の分の幅: 1.0009 は内・1.0011 と 0.9989 は外', inTerm(1.0009) && !inTerm(1.0011) && !inTerm(0.9989));
  chk('画面の近点の幅: 0.9 と 1.1 は内・0.899 と 1.101 と逆向きは外', inScreen(0.9) && inScreen(1.1) && !inScreen(0.899) && !inScreen(1.101) && !inScreen(-1));
  chk('数でない値は通さない', !inTerm(NaN) && !inScreen(NaN) && !inScreen(undefined));
  chk('歩数 ÷ 倍率 = 標準の歩数', DECL.stepsPerOrbit / DECL.timeScale === DECL.standardSteps);
  const o = offOf({ id: 'x', physics: { a: 1, b: 2, c: 3 }, abBody: { physicsPatch: { a: 0, b: null } } });
  chk('切った写し: 値は替え、null は鍵を外す', JSON.stringify(o.physics) === '{"a":0,"c":3}');
  return { ok: bad.length === 0, cases, bad };
}
