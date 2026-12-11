// 第369便p: **論文1 の主役の本 6 本(⏱️ gclock・🛰️ grcal・🕰️ grcalGps・🌟 grcalLight・⏲️ grcalShapiro・🔭 blens)の宣言 geoPN=1(1PN 準拠)と、照合の表の器**
//   (段 paper1decl-369p —— 正本 tests/out/paper1decl-369p.json・lib tests/lib-w369p-paper1decl.mjs)。**診断だけ** —— html・内蔵の本・エンジン・受理器は変えない。
//
// Node だけ(対象 html の inline script を tests/lib-w279b-headless.mjs の loadHtmlHeadless で vm に読み、html の本文の受理器・build・步をそのまま実行)。1 プロセス。
// ■ 何をするか
//   t1 6 本を、宣言のまま(geoPN=1)と、geoPN だけを 0 にした写し(比べる列)で走らせ、既存の鍵(grcal.clocks・behavior.grcal3・behavior.blens)が見ている量を並べる
//      (差・相対の差・受理・走る法則)。🔭 は光線 36 本の終端と向き・上下の 2 本の向き・600 步の後の天体の位置。
//   t2 照合の表: 式の値(HP.grSI —— 地上の時計を自転で動かした欄)と、印字(入力の表の字から作り直した値)・印字の最後の桁の半分(幅は走らせる前に lib に置いた)・
//      🛰️ の説明文の数との相対の差・地上の時計を止めた前の欄(検査の列)と前の印字・国際天文学連合の名目の値の組の偏向。
// ■ 言わないこと: 1PN 準拠の宣言で観測の値に届いた・論文の主張が確かめられた、とは書かない(宣言の量・写しの量・式の値・印字を並べるだけ)。
// 標準の形(渡す型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を第338便c の settleRun で包む(包む関数の中で html を毎回 新しく loadHtmlHeadless で読む)。
//   正本に書く値は St.value・門は lib の finish が置く(尺度の走り直しで構造が変わる葉の数を門に入れる)。門が落ちたら終了コード 1。
//   走り直しで Math をずらすのは、器と lib の側の式だけ(html の步は vm の中の Math で走る —— 走り直しでは同じ値)。
//
// 使い方: node tests/exp-w369p-paper1decl.mjs   W369P_OUT=<json>(試走)・W369P_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w369p-paper1decl.mjs';
// 第281便a の領域 hash の宣言(版 8 —— 器と lib から deriveScope で引いた下限。器が引く本は 6 本〔.find —— physics・bodies を読む〕・エンジンを走らせる〔core:true〕・
//   式の出力 HP.grSI と入力の表 HP.GR_SI_INPUTS・光線の traceRay を読む・本の abBody は読まない〔abBody:false —— A/B は走らせない〕)
const REGEN_SCOPE = {"presets":["blens","gclock","grcal","grcalGps","grcalLight","grcalShapiro"],"roots":["$","HP.GR_SI_INPUTS","HP.allPresets","HP.geoLawOfSim","HP.grSI","HP.sim","HP.validatePreset","T","camScale","ch","traceRay"],"core":true,"consts":[],"complete":true,"abBody":false,"keepProse":["description","en"]};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w369p-paper1decl-1';
export const OUT_MAIN = 'tests/out/paper1decl-369p.json';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const clone = (x) => JSON.parse(JSON.stringify(x));
export const NOT_CLAIM = Object.freeze([
  '1PN 準拠の宣言で観測の値に届いたという結論は書かない —— 宣言のままの値と geoPN だけを 0 にした写しの値を並べただけ',
  '論文の主張が確かめられたとは書かない —— 照合の表は、式の値・印字・印字の最後の桁の半分を並べただけ',
  '国際天文学連合の名目の値の組は文献の値・未照合 —— 入力の組(M☉ 1.989e30・R☉ 6.96e8)は替えていない',
  '内蔵の本・エンジン・受理器は変えない(geoPN=0 の写しは器の中だけ)']);
export const PLAN = Object.freeze({
  t1: '本 6 つ × geoPN 1(宣言)・0(写し)—— 受理・走る法則・既存の鍵の量の差と相対の差',
  t2: '式の値(地上の時計の自転を含む欄)÷ 印字・印字の最後の桁の半分・説明文の数・前の欄 ÷ 前の印字・名目の値の組の偏向',
});

/* ───────── t1: 本ごとの量 ───────── */
function build(HP, preset) {
  const v = HP.validatePreset(clone(preset));
  if (!v.ok) return { S: null, v };
  HP.sim.build(clone(v.preset));
  return { S: HP.sim, v };
}
const MEAS = {
  gclock(S, b) {
    for (let k = 0; k < b.steps; k++) S.step(b.dt);
    const out = [];
    for (let i = 0; i < S.n; i++) out.push([`粒子 ${i} の τ/t`, S.tau[i] / S.t]);
    out.push(['NaN', S.hasNaN()]);
    return out;
  },
  grcal(S, b) {
    for (let k = 0; k < b.steps; k++) S.step(b.dt);
    const eps = S.params.softening, c0 = S.params.cLight, M = S.m[0], PSI = (w) => w * S.params.kappaT;
    const psiG = PSI(M / Math.sqrt(60 * 60 + eps * eps) + 2 / Math.sqrt(120 * 120 + eps * eps));
    const rS = Math.hypot(S.x[2], S.y[2]), dG = Math.hypot(S.x[2] - S.x[1], S.y[2] - S.y[1]);
    const psiS = PSI(M / Math.sqrt(rS * rS + eps * eps) + 2 / Math.sqrt(dG * dG + eps * eps));
    const v = Math.hypot(S.vx[2], S.vy[2]), N = Math.exp(-psiS), A = Math.exp(psiS), thS = Math.sqrt(N * N - A * A * v * v / (c0 * c0));
    const g = S.tau[1] / S.t, sat = S.tau[2] / S.t;
    return [['地上の時計 τ/t', g], ['衛星の時計 τ/t', sat], ['地上の時計 ÷ e^(−ψ) − 1 の大きさ', Math.abs(g - Math.exp(-psiG)) / Math.exp(-psiG)],
      ['衛星の時計 ÷ √(N² − A²v²/c₀²) − 1 の大きさ', Math.abs(sat - thS) / thS], ['衛星が地上より速く進む', sat > g], ['衛星の軌道の半径(終わり)', rS], ['NaN', S.hasNaN()]];
  },
  grcalGps(S, b) {
    for (let k = 0; k < b.steps; k++) S.step(b.dt);
    const c0 = S.params.cLight, tG = S.tau[1] / S.t, tS = S.tau[2] / S.t, tR = S.tau[3] / S.t, vSat = Math.hypot(S.vx[2], S.vy[2]);
    return [['地上の時計 τ/t', tG], ['衛星の時計 τ/t', tS], ['参照の時計 τ/t', tR], ['順 地上 < 衛星 < 参照', tG < tS && tS < tR],
      ['重力項 ÷ 運動項(一次)', (Math.log(tR) - Math.log(tG)) / (vSat * vSat / (2 * c0 * c0))], ['衛星の軌道の半径(終わり)', Math.hypot(S.x[2], S.y[2])], ['NaN', S.hasNaN()]];
  },
  grcalLight(S, b) {
    const bL = Math.abs(S.y[1]), ML = S.m[0], GL = S.params.G, cL = S.params.cLight;
    let a0 = null, aF = null, yF = null;
    for (let k = 0; k < b.steps && aF === null; k++) {
      S.step(b.dt);
      if (S.photons && S.photons.length) { const ph = S.photons[0]; if (a0 === null) a0 = Math.atan2(ph.dy, ph.dx); if (ph.x >= S.x[2]) { aF = Math.atan2(ph.dy, ph.dx); yF = ph.y; } }
    }
    const defl = (a0 !== null && aF !== null) ? a0 - aF : null, an = 4 * GL * ML / (cL * cL * bL);
    return [['光子の偏向(rad)', defl], ['弱場一次 4GM/(c₀²b)(rad)', an], ['偏向 ÷ 弱場一次', defl === null ? null : defl / an], ['観測者を外す距離', yF === null ? null : Math.abs(bL - yF)], ['NaN', S.hasNaN()]];
  },
};
function shapiro(HP, preset, b) {
  const run = (kap) => {
    const { S } = build(HP, preset); S.params.kappaT = kap;
    for (let k = 0; k < b.steps; k++) { S.step(b.dt); if (S.photons && S.photons.length && S.photons[0].x >= L.DECL.shapiroX) return { t: S.t, nan: S.hasNaN() }; }
    return { t: null, nan: S.hasNaN() };
  };
  const { S, v } = build(HP, preset);
  const sp = S.params, bS = Math.abs(S.y[1]), x1 = Math.abs(S.x[1]), MS = S.m[0], kap = v.preset.physics.kappaT;
  const w1 = run(kap), w0 = run(0), asinh = (x) => Math.log(x + Math.sqrt(x * x + 1));
  const delay = w1.t !== null && w0.t !== null ? w1.t - w0.t : null, an = (2 * sp.G * MS / Math.pow(sp.cLight, 3)) * (asinh(x1 / bS) + asinh(L.DECL.shapiroX / bS));
  return [['x = 300 を通る時刻(X_k 宣言)', w1.t], ['x = 300 を通る時刻(X_k = 0)', w0.t], ['遅れ', delay], ['有限の幾何のシャピロ形', an], ['遅れ ÷ シャピロ形', delay === null ? null : delay / an], ['NaN', w1.nan || w0.nan]];
}
function blens(H, preset, b) {
  const { S } = build(H.HP, preset), traceRay = H.evalExpr('traceRay'), D = L.DECL.blens;
  const dl = D.camScale / 110, bx = D.camScale * 2.2;
  const ray = (y0) => { let ex = null, ey = null; const r = traceRay(S, -bx, y0, 1, 0, dl, D.maxSteps, (nx, ny) => { ex = nx; ey = ny; return !(Math.abs(nx) > bx || Math.abs(ny) > bx); }); return { cx: r.cx, cy: r.cy, ex, ey }; };
  const out = [];
  for (const y0 of D.y0s) { const r = ray(y0); out.push([`光線 y0=${y0} の終端 x`, r.ex], [`光線 y0=${y0} の終端 y`, r.ey], [`光線 y0=${y0} の向き cx`, r.cx], [`光線 y0=${y0} の向き cy`, r.cy]); }
  const top = ray(D.pair[0]), bot = ray(D.pair[1]);
  out.push(['上下 y0=200 の向き cy', top.cy], ['上下 y0=200 の向き cx', top.cx], ['上下 y0=−200 の向き cy', bot.cy], ['上下 y0=−200 の向き cx', bot.cx]);
  for (let k = 0; k < b.steps; k++) S.step(b.dt);
  for (let i = 0; i < S.n; i++) out.push([`天体 ${i} の x(${b.steps} 步の後)`, S.x[i]], [`天体 ${i} の y(${b.steps} 步の後)`, S.y[i]]);
  out.push(['NaN', S.hasNaN()]);
  return out;
}
export function t1Of(H) {
  const HP = H.HP, rows = [], books = [];
  for (const b of L.DECL.books) {
    const p0 = HP.allPresets().find((q) => q.id === b.id);
    const info = { id: b.id, key: b.key, steps: b.steps, dt: b.dt, decl: p0.physics.geoPN === undefined ? 0 : p0.physics.geoPN, kFrameDecl: p0.physics.kFrame };
    const res = {};
    for (const [tag, g] of [['Decl', L.DECL.geoPNDecl], ['Copy', L.DECL.geoPNCopy]]) {
      const q = clone(p0); q.physics.geoPN = g;
      const { S, v } = build(HP, q);
      info['ok' + tag] = v.ok === true;
      info['warn' + tag] = (v.warnings || []).length === 0 ? 'なし' : (v.warnings || []).length + ' 件';
      if (!S) { res[tag] = null; continue; }
      info['law' + tag] = HP.geoLawOfSim(S); info['geoPNRun' + tag] = S.params.geoPN;
      res[tag] = b.id === 'grcalShapiro' ? shapiro(HP, q, b) : (b.id === 'blens' ? blens(H, q, b) : MEAS[b.id](S, b));
    }
    books.push(info);
    const rD = res.Decl || [], rC = res.Copy || [];
    for (let j = 0; j < rD.length; j++) {
      const [qn, vD] = rD[j], vC = rC[j] ? rC[j][1] : null;
      const d = typeof vD === 'number' && typeof vC === 'number' ? L.relDiff(vC, vD) : { diff: null, rel: null };
      rows.push({ book: b.id, q: qn, vDecl: vD, vCopy: vC, diff: d.diff, rel: d.rel, same: typeof vD === 'number' ? L.sameOf(d.rel) : vD === vC });
    }
  }
  const si = HP.grSI(), siRatio = Math.abs(si.gpsGravity / si.gpsMotion);
  const rr = (k) => { const r = rows.find((x) => x.book === 'grcalGps' && x.q === '重力項 ÷ 運動項(一次)'); return r ? r[k] : null; };
  const nonBlens = rows.filter((r) => r.book !== 'blens' && r.q !== 'NaN');
  return { rows, books, nRows: rows.length, nSame: rows.filter((r) => r.same === true).length, nChanged: rows.filter((r) => r.same === false).length,
    nNonBlens: nonBlens.length, nChangedNonBlens: nonBlens.filter((r) => r.same === false).length,
    ratioDecl: rr('vDecl'), ratioCopy: rr('vCopy'), siRatio, ratioOverSI: rr('vDecl') / siRatio, ratioCopyOverSI: rr('vCopy') / siRatio };
}

/* ───────── t2: 照合の表 ───────── */
export const CANON_RE = Object.freeze({
  gpsNetWithGround: /正味進み \+(\d+\.\d+)μs\/日/, gpsGravity: /重力\+(\d+\.\d+)/, gpsMotionWithGround: /運動(?:−|-)(\d+\.\d+)/,
  deflectionArcsec: /太陽縁の光偏向 (\d+\.\d+)″/, shapiroMicros: /シャピロ遅延 ≈(\d+)μs/ });
export function t2Of(HP) {
  const si = HP.grSI(), d0 = (HP.allPresets().find((q) => q.id === 'grcal') || {}).description || '', canon = {};
  for (const [k, re] of Object.entries(CANON_RE)) { const m = d0.match(re); canon[k] = m ? parseFloat(m[1]) : null; }
  const T = L.t2Of(si, canon);
  T.inputs = clone(HP.GR_SI_INPUTS); T.si = clone(si);
  const light = HP.allPresets().find((q) => q.id === 'grcalLight');
  T.iauNote = { ja: ((light && light.description) || '').indexOf(L.IAU_NOTE_JA) >= 0, en: ((light && light.en && light.en.description) || '').indexOf(L.IAU_NOTE_EN) >= 0 };
  return T;
}

export function runAll(H) {
  const PS = L.pureScenes(), pure = { scenes: PS, gates: L.pureGates(PS) };
  const t1 = t1Of(H), t2 = t2Of(H.HP);
  return { pure, t1, t2 };
}
export function codeClosure() {
  return ['tests/exp-w369p-paper1decl.mjs', 'tests/lib-w369p-paper1decl.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
}

export async function main() {
  const TARGET = process.env.W369P_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W369P_OUT ? (path.isAbsolute(process.env.W369P_OUT) ? process.env.W369P_OUT : path.join(ROOT, process.env.W369P_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex');
  const W281A_SCOPE = REGEN_SCOPE ? w281aScopeStamp(html, REGEN_SCOPE) : {};
  console.log('第369便p paper1decl(版 ' + HARNESS_VERSION + ')・1 プロセス');
  let pageErrors = null;
  const St = settleRun(() => { const H = loadHtmlHeadless(html); if (pageErrors === null) pageErrors = H.errors.slice(0, 5); return runAll(H); });
  const R = L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w369p-paper1decl.mjs', target: TARGET, targetSha256,
    decl: L.DECL, printedRefs: L.PRINTED, prevRefs: L.PREV, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...R, pageErrors };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第369便p', target: TARGET, code: codeClosure(), inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'paper1decl-369p', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・步をそのまま実行)・本の宣言の写し(geoPN だけを 0)を走らせる・1 プロセス', notClaim: NOT_CLAIM,
    recheck: St.meta, settleScope: '走り直しで Math をずらすのは器と lib の側の式だけ(html の步は vm の中の Math で走る —— 走り直しでは同じ値)' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
