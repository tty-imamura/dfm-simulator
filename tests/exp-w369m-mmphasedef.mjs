// 第369便m(統括の検証項目 R572): 🪞 mmPhaseToy(水平の面の回転台)と定義の器 HP.dfmMMPhaseDef の器(段 mmphasedef-369m —— 正本 tests/out/mmphasedef-w369m.json・
//   lib tests/lib-w369m-mmphasedef.mjs)。**診断だけ** —— html・内蔵の本・エンジン・受理器は変えない。
// Node だけ(対象 html の inline script を tests/lib-w279b-headless.mjs の loadHtmlHeadless で vm に読み、受理器・build・步をそのまま実行)。1 プロセス。
// ■ 何をするか(門の床・幅は lib の DECL —— 走らせる前に置いた)
//   1a〜1e 走っている本の 12 の方位(30° 刻み)の腕の長さの差・直交・器の位相の差・宣言の腕でビット 0・本の形(B 不動・重い源 0・回転台)
//   2a〜2c 殺しの試験(ΔL = 1 mm・λ₀ = 500 nm/割り切れる長さ/本の写しで鏡 M1 を 0.5 外へ)
//   3・3′  往復の数え方 stretch の 6・6・0 と定義の器が同じ/比べる列 classicalMedium と旧名 galilean がビット同一
//   4      到着の時刻の差(秒 —— 位相に換算しない)
// ■ 言わないこと: 観測を説明した・導いた、とは書かない(等しい腕の 0 は、2026-12-11 の定義の帰結)。
// 標準の形(渡す型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を第338便c の settleRun で包む(包む関数の中で html を毎回 新しく読む)。
//   正本に書く値は St.value・門は lib の finish が置く(尺度の走り直しで構造が変わる葉の数を門に入れる)。門が落ちたら終了コード 1。
// 使い方: node tests/exp-w369m-mmphasedef.mjs   W369M_OUT=<json>(試走)・W369M_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w369m-mmphasedef.mjs';
// 第281便a の領域 hash の宣言(器と lib から deriveScope で引いた下限 —— 本は 🪞 だけ〔宣言と bodies を読む〕・エンジンを走らせる〔core:true〕・
//   純関数 HP.dfmMMPhaseDef・HP.dfmMMPhaseCount・HP.dfmMMPhase を読む・本の abBody と説明の字は読まない)
const REGEN_SCOPE = {"presets":["mmPhaseToy"],"roots":["HP.allPresets","HP.dfmMMPhase","HP.dfmMMPhaseCount","HP.dfmMMPhaseDef","HP.sim","HP.validatePreset","ctx"],"core":true,"consts":[],"complete":true,"abBody":false};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w369m-mmphasedef-3';   // 第374便b: 版 3 —— λ₀ で割る列の前の数え方(clockSpeed:"component")の測り(field.cmpComponent)を足した。第372便b: 版 2 —— 主の規約 fieldDistance の測り(field の欄)を足した(前の測りは変えていない)
export const OUT_MAIN = 'tests/out/mmphasedef-w369m.json';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '観測を説明した・導いた、とは書かない —— 等しい腕の 0 は、2026-12-11 の定義の帰結',
  '到着の時刻の差の器の位相(2πcΔt/λ)は古典の換算(比べる列)で、DFM の位相ではない',
  '内蔵の本・エンジン・受理器は変えない(写しは器の中だけ)']);

export function measure(HP) {
  const D = HP.dfmMMPhaseDef, S0 = L.DECL.si, out = {};
  const e = D({ L1: S0.L, L2: S0.L, lambda0: S0.lambda0 });
  out.eq = { N1: e.N1, N2: e.N2, dN: e.dN, dphi: e.dphi, def: e.definition };
  out.gate = D({ L1: NaN, L2: S0.L, lambda0: S0.lambda0 }) === null && D({ L1: S0.L, L2: S0.L, lambda0: 0 }) === null
    && D({ L1: -1, L2: S0.L, lambda0: S0.lambda0 }) === null && D({ L1: S0.L, L2: S0.L, lambda0: Infinity }) === null && D(null) === null;
  const cfg = { L1: 7.25, L2: 3.5, lambda0: 0.3 }, k1 = D(cfg), k2 = D(cfg);
  out.det = ['N1', 'N2', 'dN', 'dphi'].every((k) => Object.is(k1[k], k2[k]));
  out.kill = { dphi: D({ L1: S0.L + S0.dL, L2: S0.L, lambda0: S0.lambda0 }).dphi };
  out.killExact = Object.is(D({ L1: 0.75, L2: 0.5, lambda0: 0.25 }).dphi, 4 * Math.PI);
  const ST = L.DECL.stretch;
  const st = HP.dfmMMPhaseCount(Object.assign({}, ST, { rule: 'stretch' })), d3 = D({ L1: ST.L, L2: ST.L, lambda0: ST.lambda0 });
  out.stretch = { N: st.N, Np: st.Nperp, dN: st.dN, dN1: d3.N1, dN2: d3.N2, ddN: d3.dN };
  const g = HP.dfmMMPhaseCount(Object.assign({}, ST, { rule: 'galilean' })), cm = HP.dfmMMPhaseCount(Object.assign({}, ST, { rule: 'classicalMedium' }));
  const strip = (r) => { const o = Object.assign({}, r); delete o.rule; return JSON.stringify(o); };
  out.cm = { same: strip(g) === strip(cm), name: cm.ruleName, nameOld: g.ruleName, N: cm.N, Np: cm.Nperp, dN: cm.dN };
  const a4 = HP.dfmMMPhase({ c: S0.c, lambda: S0.lambda0, L1: S0.L, L2: S0.L, vx: S0.beta * S0.c });
  out.dt = { dtExact: a4.dtExact, dt: a4.dt };
  // 第372便b: 主の規約 fieldDistance(決定力場に対して光が進んだ距離 ÷ 割る波長)—— 装置が場に対して止まる主の置き方と、動くと置いた比べる列
  const F = L.DECL.field, fz = HP.dfmMMPhaseCount(Object.assign({}, F, { beta: 0 })), fc = HP.dfmMMPhaseCount(Object.assign({}, F));
  const s6 = HP.dfmMMPhaseCount(Object.assign({}, F, { rule: 'stretch' })), fdef = HP.dfmMMPhaseCount({ L: F.L, lambda0: F.lambda0, c: F.c, beta: F.beta });
  const fk = HP.dfmMMPhaseCount(Object.assign({}, F, { clockSpeed: 'component' }));   // 第374便b: 前の数え方(時計の因子に、光が進む方向の成分)
  out.field = { defaultRule: fdef.ruleName, divisor: fc.divisor, clockSpeed: fc.clockSpeed,
    cmpComponent: { clockSpeed: fk.clockSpeed, N: fk.N, Np: fk.Nperp, dN: fk.dN, NHeld: fk.NHeld, NpHeld: fk.NperpHeld, dNHeld: fk.dNHeld },
    main: { N: fz.N, Np: fz.Nperp, dN: fz.dN },
    cmp: { N: fc.N, Np: fc.Nperp, dN: fc.dN, NEmitter: fc.NEmitter, N1219: fc.N1219, Np1219: fc.Nperp1219,
      NHeld: fc.NHeld, NpHeld: fc.NperpHeld, dNHeld: fc.dNHeld, NProper: fc.NProper, NpProper: fc.NperpProper, dNProper: fc.dNProper },
    st6: { N: s6.N, Np: s6.Nperp, dN: s6.dN, match: s6.perpMatchesN } };
  const pd = JSON.parse(JSON.stringify(HP.allPresets().find((q) => q.id === 'mmPhaseToy')));
  const v = HP.validatePreset(JSON.parse(JSON.stringify(pd))); const S = HP.sim; S.build(v.preset);
  out.warn = (v.warnings || []).length; out.n = S.n;
  out.heavy = pd.bodies.filter((b) => !(b.m <= 1e-6)).length;
  out.rail = [1, 2].map((i) => [S.railCx[i], S.railCy[i], S.railOmega[i], S.railR[i]]);
  out.declL = [Math.hypot(pd.bodies[1].x - pd.bodies[0].x, pd.bodies[1].y - pd.bodies[0].y), Math.hypot(pd.bodies[2].x - pd.bodies[0].x, pd.bodies[2].y - pd.bodies[0].y)];
  out.declDphi = D({ L1: out.declL[0], L2: out.declL[1], lambda0: L.DECL.lambdaSim }).dphi;
  const B0 = [S.x[0], S.y[0]]; let bMoved = false; const rows = []; let ti = 0;
  for (let step = 0; step <= L.DECL.maxSteps && ti < L.DECL.nAzimuth; step++) {
    if (!(Object.is(S.x[0], B0[0]) && Object.is(S.y[0], B0[1]))) bMoved = true;
    const ax = S.x[1] - S.x[0], ay = S.y[1] - S.y[0], bx = S.x[2] - S.x[0], by = S.y[2] - S.y[0];
    const ang = ((Math.atan2(ay, ax) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    if (step === 0 || (ti > 0 && ang >= ti * Math.PI / 6 && ang < ti * Math.PI / 6 + 0.5)) {
      const L1 = Math.hypot(ax, ay), L2 = Math.hypot(bx, by);
      rows.push({ step, deg: ang * 180 / Math.PI, L1, dL: L1 - L2, cos: (ax * bx + ay * by) / (L1 * L2), dphi: D({ L1, L2, lambda0: L.DECL.lambdaSim }).dphi });
      ti++;
    }
    S.step(L.DECL.dt);
  }
  out.rows = rows; out.bMoved = bMoved;
  const pk = JSON.parse(JSON.stringify(pd)); pk.bodies[1].x += L.DECL.killCopyDL;
  const vk = HP.validatePreset(pk); S.build(vk.preset);
  const kL1 = Math.hypot(S.x[1] - S.x[0], S.y[1] - S.y[0]), kL2 = Math.hypot(S.x[2] - S.x[0], S.y[2] - S.y[0]);
  out.killCopy = { dphi: D({ L1: kL1, L2: kL2, lambda0: L.DECL.lambdaSim }).dphi };
  return out;
}
export function codeClosure() {
  return ['tests/exp-w369m-mmphasedef.mjs', 'tests/lib-w369m-mmphasedef.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
}
export async function main() {
  const TARGET = process.env.W369M_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W369M_OUT ? (path.isAbsolute(process.env.W369M_OUT) ? process.env.W369M_OUT : path.join(ROOT, process.env.W369M_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex');
  const W281A_SCOPE = REGEN_SCOPE ? w281aScopeStamp(html, REGEN_SCOPE) : {};
  console.log('第369便m mmphasedef(版 ' + HARNESS_VERSION + ')・1 プロセス');
  let pageErrors = null;
  const St = settleRun(() => { const H = loadHtmlHeadless(html); if (pageErrors === null) pageErrors = H.errors.slice(0, 5); return { m: measure(H.HP) }; });
  const R = L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w369m-mmphasedef.mjs', target: TARGET, targetSha256,
    decl: L.DECL, notClaim: NOT_CLAIM, ...R, table: L.tableOf(R), pageErrors };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第369便m', target: TARGET, code: codeClosure(), inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'mmphasedef-369m', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build・步をそのまま実行)・1 プロセス',
    recheck: St.meta, settleScope: '走り直しで Math をずらすのは器と lib の側の式だけ(html の步は vm の中の Math で走る —— 走り直しでは同じ値)' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
