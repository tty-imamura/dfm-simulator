// 第368便b(原仮定者の文(2026-12-07)「内部熱は未解決とする」「軸引きずりの捻れは、ジャイロトルク効果やパワーボール効果などを介した、歳差運動や内部熱の発生経路。
//   内部熱は未解決なので、エネルギーの収支が合えば良い」・2026-12-07 のお答え・統括の検証項目 R567): **内部熱の収支の本 📒 internalHeatBudget3d の器**
//   (段 heatbudget-368b —— 正本 tests/out/heatbudget-w368b.json・lib tests/lib-w368b-heatbudget.mjs)。
// ■ 何をするか: 内蔵の本の宣言を lib の作り方と照らし(builtin)、本と写し 7 本(主・対照 (ア)・〈向き〉・銀河の向きの入れ替え・τ_hold × 1440・h/2・天体が 1 つ)を走らせ、
//   収支の表(①a 背景の駆動・①b 場の正の分・本の熱・直交の分〔軸のコスト〕・ΔK_自転・残り)と門 ①〜⑫ を出す。純関数の零試験(axisHoldSourceSum に ω と −ω)も同じ器。
// ■ 決まり: 計算の本体(エンジン・受理器・维持の型)は変えない。本に火星・月を足さない。〈捻れ〉の式・量・列は作らない。観測の熱流との比は並べるだけ(門にしない)。
// Node だけ(対象 html の inline script を tests/lib-w280b-emgrid.mjs の loadHtmlMain で読み、validatePreset・coord3d.makeSim・build・step と読み口
//   inertialDrag3MaintStateOf・tideState・inertialDragIsqState・axisHoldSourceSum・inertialDrag3MaintCell をそのまま呼ぶ)。入力は html だけ。1 プロセス(子プロセスなし)。
// ■ 言わないこと: 内部熱を〈解いた〉〈解決した〉〈観測に合った〉〈説明した〉〈再現した〉と書かない。金星で等大は宣言の置き方。τ_hold = h₀ は規約。観測の熱流は文献の値・未照合。
// 標準の形(一行の型 —— tests/lib-w361f-unstablefix.mjs の LIST —— 第365便a の器の形): 重い測り(html の步 —— runAll)は、loadHtmlMain で読んだ html で 1 回だけ(Math をずらさない)。
//   第338便c の settleRun が包むのは、その生の値から表・比・門を導く部分(deriveAll —— 器と lib の式)だけ(html の步に Math のずらしは届かない)。範囲は正本の meta の settleScope に 1 行。
//   正本に書く値は St.value・門はその値から作る。門が落ちたら、または尺度の走り直しで構造が変わる葉が在れば、終了コード 1。
// 第371便c(原仮定者の文「その観測結果が、太陽系の公転の向きと極である」(2026-12-13)・「「観測値は釣り合った結果」なので、観測値に沿った方式を採用する」(2026-11-25)・
//   統括の検証項目 R583)—— 版 3: 本の galaxyAxial の向きを、太陽系の公転の極 +L̂(lib の refAxisOf)に置いた(大きさ・rdPow・refRadius・massPow・refMass は前のまま)。
//   主・対照 (ア)・τ_hold × 1440・h/2 は +L̂ の向き・銀河の向きの入れ替えは −L̂。〈向き〉の比べる列(+L̂)は、主と同じ宣言(門 ⑬ —— 表の数の列が主と同じ)。
//   比べる列(記録 —— 門にしない): 前の宣言の向き(銀河の回転の軸の逆向き −ĝ —— 版 2 までの主)。
//   直交の分の列(記録 —— 閾を置かない): 銀河の項の、L̂ に直交する成分だけを置いた写しの、銀河の源の熱 ÷ その本の熱(主の向きと、前の宣言の向きの 2 つ)。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlMain } from './lib-w280b-emgrid.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import { galaxyAxis, unitsOf } from './lib-w319a-axisheat.mjs';
import * as L from './lib-w368b-heatbudget.mjs';
// 第281便a の領域 hash の宣言(器と lib から deriveScope で引いた下限)
const REGEN_SCOPE = {"presets":["galaxy","internalHeatBudget3d","solarSystem16Inertial3d"],"roots":["HP.allPresets","HP.axisHoldSourceSum","HP.coord3d","HP.dfmMeshVelocityFieldAt","HP.inertialDrag3MaintCell","HP.inertialDrag3MaintStateOf","HP.inertialDragIsqState","HP.sim","HP.tideState","HP.validatePreset","T","ctx","cw"],"complete":true};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w368b-heatbudget-3';
export const OUT_MAIN = 'tests/out/heatbudget-w368b.json';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const clone = (x) => JSON.parse(JSON.stringify(x));
const nrm = (a) => Math.hypot(a[0], a[1], a[2]);
const ang = (a, b) => Math.atan2(nrm(L.cross(a, b)), a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
export const NOT_CLAIM = Object.freeze(['内部熱を解いた・解決した・観測に合った・説明した・再現したとは書かない(帳簿が閉じた事を解決と書かない —— 札は未解決)',
  '金星で等大は宣言の置き方(合わせた値ではない)', 'τ_hold = h₀ は規約', '観測の熱流は文献の値・未照合(並べるだけ —— 門にしない)', '〈捻れ〉の式・量・列は作らない',
  '対照 (イ) は数え直さない(前の計算の数・本の数ではない)', '金星の逆回転とロックは計算しない(観測の自転を置く)',
  '前の宣言の向き(銀河の回転の軸の逆向き)の列と、直交の分の列は、比べる列・記録(門にしない・閾を置かない)']);
/** 第371便c: 走らせる前に置いた見込みの数(目安 —— 門にしない。版 2 の正本の〈向き〉の列の数 —— 主を +L̂ に置いた後の主と並べる) */
export const DECLARED371 = Object.freeze({ venusOverEarthMain: 4.674e-3, galShare: Object.freeze({ 金星: 0.500, 地球: 0.713, 木星: 0.997, イオ: 0.527 }), angleMainLDeg: '0.00', anglePrevLDeg: '61.69' });
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
/** 宣言の、L̂ に直交する成分だけ(大きさの鍵は同じ) */
export function perpDeclOf(gal, Lh) { const w = [gal.wx, gal.wy, gal.wz], p = w[0] * Lh[0] + w[1] * Lh[1] + w[2] * Lh[2], q = sub3(w, [Lh[0] * p, Lh[1] * p, Lh[2] * p]); return Object.assign({}, gal, { wx: q[0], wy: q[1], wz: q[2] }); }

/* ───────── 走り ───────── */
function build(HP, preset) {
  const v = HP.validatePreset(clone(preset));
  if (!v.ok) return { ok: false, errors: v.errors };
  const S = HP.coord3d.makeSim(); S.build(clone(v.preset));
  return { ok: true, S, preset: v.preset, warnings: v.warnings || [] };
}
let nanCount = 0;
const walkNaN = (x) => { if (typeof x === 'number') { if (!Number.isFinite(x)) nanCount++; } else if (x && typeof x === 'object') for (const k of Object.keys(x)) walkNaN(x[k]); };
/** 1 本を走らせ、帳簿を SI で読む(第2版 §6 の表の列) */
export function runOf(HP, preset, steps, names = L.NAMES) {
  const r = build(HP, preset);
  if (!r.ok) return { ok: false, errors: r.errors };
  const S = r.S, n = S.n, h = r.preset.physics.stepDt, U = unitsOf(r.preset.scaleExp);
  const s0 = Array.from(S.spin.subarray(0, n)), a0 = [...Array(n).keys()].map((i) => [S.sax[i], S.say[i], S.saz[i]]);
  for (let k = 0; k < steps; k++) S.step(h);
  const m = HP.inertialDrag3MaintStateOf(S), td = HP.tideState(S);
  const s1 = Array.from(S.spin.subarray(0, n)), a1 = [...Array(n).keys()].map((i) => [S.sax[i], S.say[i], S.saz[i]]);
  const bal = m.balance, src = m.source, Tsec = steps * h * U.time;
  const bodies = [];
  for (let i = 0; i < n; i++) {
    const Ii = m.inertia[i], dK = 0.5 * Ii * (s1[i] * s1[i] - s0[i] * s0[i]) * U.E;
    const rv = src ? src.receivers.find((q) => q.i === i) : null;
    const sources = rv ? rv.sources.map((z) => {
      const D = z.cum.axisCost + z.cum.supply, Fp = z.cum.speedPos, Q = z.cum.heat;
      return { src: typeof z.src === 'string' ? z.src : names[z.src], axisCost: z.cum.axisCost * U.E, supply: z.cum.supply * U.E, D: D * U.E, Fp: Fp * U.E, heat: Q * U.E,
        resRel: Math.abs(D + Fp - Q) / Math.max(Math.abs(D), Math.abs(Fp), Math.abs(Q), 1e-300), magSI: z.mag * U.W, angleDeg: z.angleDeg };
    }) : [];
    const D = sources.reduce((a, z) => a + z.D, 0), Fp = sources.reduce((a, z) => a + z.Fp, 0), Q = sources.reduce((a, z) => a + z.heat, 0), AC = sources.reduce((a, z) => a + z.axisCost, 0);
    const gal = sources.find((z) => z.src === 'galaxy');
    bodies.push({ i, name: names[i], receiver: !!rv, spinSame: Object.is(s0[i], s1[i]), axisSame: a0[i].every((v, k) => Object.is(v, a1[i][k])), axisAngleRad: ang(a0[i], a1[i]),
      drive: D, fieldPos: Fp, heat: Q, axisCost: AC, dK, resNoTide: Math.abs(D + Fp - Q) / Math.max(Math.abs(D), Math.abs(Fp), Math.abs(Q), 1e-300),
      galShare: gal && Q !== 0 ? gal.heat / Q : null, heatW: Q / Tsec, sources });
  }
  const out = { ok: true, steps, h_s: h * U.time, T_s: Tsec, warnings: r.warnings.length,
    balance: bal ? { drive: bal.drive * U.E, fieldPos: bal.fieldPos * U.E, radiation: bal.radiation * U.E, toInternal: bal.toInternal * U.E, residual: bal.residual * U.E,
      closeRel: Math.abs(bal.residual) / Math.max(Math.abs(bal.drive), Math.abs(bal.fromField), Math.abs(bal.radiation), 1e-300) } : null,
    heatTotal: m.heat.total * U.E, residualE: m.residual.E * U.E,
    tide: td ? { heat: td.heat * U.E, work: td.work * U.E, ioSpin0: s0[L.IO], ioSpin1: s1[L.IO] } : null, bodies };
  const before = nanCount; walkNaN(out); walkNaN(m); out.nonFinite = nanCount - before;
  return out;
}
/** 金星の、最後の步の源の abs(ω) の比(銀河 ÷ 太陽) */
const venusRatioOf = (R) => { const v = R.bodies[L.VENUS], g = v.sources.find((z) => z.src === 'galaxy'), s = v.sources.find((z) => z.src === '太陽'); return g && s ? g.magSI / s.magSI : null; };

/** 収支の表(数の列 —— 札は bg の定数から。門 ⑪ は bg を替えて数の列が同じかを見る) */
export function tableOf(R, bg = L.BG_LABEL368B, st = L.HEAT_STATUS368B) {
  const T = L.textsOf(st, bg), E = R.bodies[L.EARTH];
  const rows = [L.VENUS, L.EARTH, 3, L.IO].map((i) => { const b = R.bodies[i], ob = L.OBS_HEAT[b.name];
    return { name: b.name, drive: b.drive, fieldPos: b.fieldPos, heat: b.heat, axisCost: b.axisCost, dK: b.dK, resRel: b.resNoTide, overEarth: b.heat / E.heat, axisCostOverEarth: b.axisCost / E.axisCost,
      galShare: b.galShare, heatW: b.heatW, obsW: ob ? ob.mid : null, overObs: ob ? b.heatW / ob.mid : null }; });
  return { head: T.bgHead, status: T.label, rows };
}

/* ───────── 純関数の零試験(門 ③ —— 逆向きを打ち消さない) ───────── */
export function zeroPure(HP) {
  const I = 1, s0 = 2, ax = 0.6, ay = 0, az = 0.8, w = [0.3, -0.1, 0.05];
  const V2 = new Float64Array(8); V2.set([w[0], w[1], w[2], 0, -w[0], -w[1], -w[2], 0]);
  const Vp = new Float64Array(4); Vp.set([w[0], w[1], w[2], 0]); const Vm = new Float64Array(4); Vm.set([-w[0], -w[1], -w[2], 0]);
  const S2 = new Float64Array(27), Sp = new Float64Array(27), Sm = new Float64Array(27), out = new Float64Array(9);
  HP.axisHoldSourceSum(I, s0, ax, ay, az, false, V2, 2, S2, null, 0, true);
  HP.axisHoldSourceSum(I, s0, ax, ay, az, false, Vp, 1, Sp, null, 0, true);
  HP.axisHoldSourceSum(I, s0, ax, ay, az, false, Vm, 1, Sm, null, 0, true);
  HP.inertialDrag3MaintCell(I, s0, ax, ay, az, 0, 0, 0, 0, out, 0);
  const sum = Sp[2] + Sm[2];
  return { sourceSum: S2[2], hPlus: Sp[2], hMinus: Sm[2], sumRel: Math.abs(S2[2] - sum) / Math.abs(sum), composite: out[2] };
}

/* ───────── 全部 ───────── */
export function runAll(HP) {
  const t = {}; let tA = Date.now(); const tick = (k) => { t[k] = { wallSec: (Date.now() - tA) / 1000 }; tA = Date.now(); };
  const src = clone(HP.allPresets().find((p) => p.id === L.SRC_ID));
  // galaxyAxial の宣言の材料(第320便a の galaxyDeclOf と同じ型 —— 5 体の写しを素の新則で build して太陽の R_d とエンジンの質量を読む)
  const q = clone(src); q.bodies = L.bodiesOf(src); q.physics = Object.assign(clone(src.physics), { relativeDrag: { law: 'inertial', invSq: { kernel: 'k1', rdRule: 'kappaM' }, pairs: 'all', history: 'positions' } });
  const bq = build(HP, q); if (!bq.ok) throw new Error('素の写しが受理されない: ' + JSON.stringify(bq.errors));
  const isq = HP.inertialDragIsqState(bq.S), ga = galaxyAxis(), U = unitsOf(bq.preset.scaleExp);
  const C = { g0: ga.g, OmRefTime: ga.OmRefSI * U.time, Rref: isq.rdRule.bodies.find((z) => z.i === 0).Rd, mRef: bq.S.m[0] };
  const Lhat = L.refAxisOf(src);
  const galMain = L.galaxyDeclOf(C, { lambda: L.LAMBDA_BAL, dirVec: Lhat });   // 第371便c: 向き = 太陽系の公転の極 +L̂
  const galPrev = L.galaxyDeclOf(C, { lambda: L.LAMBDA_BAL, sign: -1 });         // 前の宣言の向き(−ĝ —— 比べる列)
  const ref = L.bookOf(src, galMain);
  const builtin = HP.allPresets().find((p) => p.id === L.BOOK_ID) || null;
  const keysSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const B = { present: !!builtin, physicsSame: builtin ? keysSame(builtin.physics, ref.physics) : false, bodiesSame: builtin ? keysSame(builtin.bodies, ref.bodies) : false,
    timeRefSame: builtin ? keysSame(builtin.timeRef, ref.timeRef) : false, scaleExpSame: builtin ? keysSame(builtin.scaleExp, ref.scaleExp) : false };
  const vb = builtin ? HP.validatePreset(clone(builtin)) : null; B.accept = vb ? vb.ok : false; B.warnings = vb && vb.ok ? (vb.warnings || []).length : null;
  const mainBook = builtin || ref; tick('decl');
  const runs = {};
  runs.main = runOf(HP, mainBook, L.STEPS); tick('main');
  runs.ext = runOf(HP, L.bookOf(src, L.galaxyDeclOf(C, { lambda: L.LAMBDA_EXT, dirVec: Lhat }), { suffix: '_ext' }), L.STEPS); tick('ext');
  runs.dir = runOf(HP, L.bookOf(src, L.galaxyDeclOf(C, { lambda: L.LAMBDA_BAL, dirVec: Lhat }), { suffix: '_dir' }), L.STEPS); tick('dir');
  runs.flip = runOf(HP, L.bookOf(src, L.galaxyDeclOf(C, { lambda: L.LAMBDA_BAL, dirVec: Lhat.map((x) => -x) }), { suffix: '_flip' }), L.STEPS); tick('flip');
  // 第371便c: 比べる列(前の宣言の向き −ĝ)と、直交の分の写し 2 本(主・前の宣言の、L̂ に直交する成分だけ)
  runs.prev = runOf(HP, L.bookOf(src, galPrev, { suffix: '_prev' }), L.STEPS); tick('prev');
  runs.perp = runOf(HP, L.bookOf(src, perpDeclOf(galMain, Lhat), { suffix: '_perp' }), L.STEPS); tick('perp');
  runs.perpPrev = runOf(HP, L.bookOf(src, perpDeclOf(galPrev, Lhat), { suffix: '_perpPrev' }), L.STEPS); tick('perpPrev');
  runs.tau = runOf(HP, L.bookOf(src, galMain, { suffix: '_tau', tauMul: 1440 }), L.STEPS); tick('tau');
  runs.half = runOf(HP, L.bookOf(src, galMain, { suffix: '_half', hScale: 0.5 }), 2 * L.STEPS); tick('half');
  // 記録(門にしない): 潮汐を外した写しの h/2 の比(イオの刻みの依り方が、明示潮汐の步から来るかを読む)
  const diagNoTide = runOf(HP, L.bookOf(src, galMain, { suffix: '_nt', noTide: true }), L.STEPS), diagNoTideHalf = runOf(HP, L.bookOf(src, galMain, { suffix: '_nth', noTide: true, hScale: 0.5 }), 2 * L.STEPS); tick('diagNoTide');
  // 天体が 1 つ(源 0・銀河 0)—— 金星だけ・受け手 [0]・潮汐なし
  runs.one = runOf(HP, L.bookOf(src, null, { suffix: '_one', bodies: [L.bodiesOf(src)[L.VENUS]].map((b) => Object.assign(b, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 })), receivers: [0], noTide: true }), 60, ['金星']); tick('one');
  const zp = zeroPure(HP); tick('zero');
  return { C, Lhat, galMain, galPrev, B, runs, diagNoTide, diagNoTideHalf, zp, timing: t };
}
/** 生の値(runAll —— html の步・1 回だけ)から、表・比・門を導く(器と lib の式だけ —— 標準の形で settleRun が包む部分)。raw は呼ぶたびに写しを渡す */
export function deriveAll(raw) {
  const { C, Lhat, galMain, galPrev, B, runs, diagNoTide, diagNoTideHalf, zp } = raw, builtin = B.present;
  // λ の出どころ: 対照 (ア)(λ = 1)の最後の步の比から(主の列の宣言の値と照らす —— 記録)
  const rExt = venusRatioOf(runs.ext), lamFromExt = rExt ? 1 / rExt : null;
  const M = runs.main;
  const tbl = { main: tableOf(M), ext: tableOf(runs.ext), dir: tableOf(runs.dir), prev: tableOf(runs.prev) };
  // 第371便c: 直交の分の列(記録 —— 閾を置かない): L̂ に直交する成分だけの写しの、銀河の源の熱 ÷ その本(主・前の宣言)の熱
  const galHeatOf = (R, i) => { const z = (R.bodies[i].sources || []).find((q) => q.src === 'galaxy'); return z ? z.heat : 0; };
  const recv4 = [L.VENUS, L.EARTH, 3, L.IO];
  const ga3 = (d) => [d.wx, d.wy, d.wz], angL = (d) => ang(ga3(d), Lhat) * 180 / Math.PI;
  const orthL = { def: '銀河の項の、太陽系の公転の極 L̂ に直交する成分だけを置いた写し(大きさの鍵は同じ)の、銀河の源の熱 ÷ その本の熱(受け手ごと —— 記録・閾を置かない)',
    angleMainLDeg: angL(galMain), anglePrevLDeg: angL(galPrev), perpMagRelMain: nrm(ga3(perpDeclOf(galMain, Lhat))) / nrm(ga3(galMain)), perpMagRelPrev: nrm(ga3(perpDeclOf(galPrev, Lhat))) / nrm(ga3(galPrev)),
    rows: recv4.map((i) => ({ name: M.bodies[i].name, main: galHeatOf(runs.perp, i) / M.bodies[i].heat, prev: galHeatOf(runs.perpPrev, i) / runs.prev.bodies[i].heat,
      mainGalHeat: galHeatOf(runs.perp, i), prevGalHeat: galHeatOf(runs.perpPrev, i),
      axisCostShareMain: M.bodies[i].axisCost / M.bodies[i].heat, axisCostSharePrev: runs.prev.bodies[i].axisCost / runs.prev.bodies[i].heat })),   // 直交の分(軸のコスト —— 受け手の軸に垂直な成分)÷ 熱(並べるだけ)
    axisCostNote: '表の列 axisCost は、受け手の軸に垂直な成分の軸のコスト(エンジンの源ごとの帳簿の E_axis^cost)—— orthL の rows の axisCostShare* は、その熱に対する比(並べるだけ)' };
  // 門 ⑪ ⑫ —— 札の定数を替えた写し(数の列は同じ・札だけが入れ替わる)
  const bgAlt = Object.assign({}, L.BG_LABEL368B, { main: '仮の札', ctrlA: '(ア)仮の対照' }), stAlt = Object.assign({}, L.HEAT_STATUS368B, { src1: '仮の文 1 の字', cut1: '仮の', src2: '仮の文 2 の末の字', cut2: '末の字' });
  const tA1 = tableOf(M, bgAlt), tA2 = tableOf(M, L.BG_LABEL368B, stAlt);
  const T0 = L.textsOf(), TA = L.textsOf(L.HEAT_STATUS368B, bgAlt), TS = L.textsOf(stAlt);
  const label = L.statusLabelOf();
  const g = {};
  const recv = [L.VENUS, L.EARTH, 3, L.IO];
  const closeOf = (R) => Math.max(R.balance.closeRel, ...recv.map((i) => R.bodies[i].resNoTide), ...recv.flatMap((i) => R.bodies[i].sources.map((z) => z.resRel)));
  const closeMax = Math.max(closeOf(M), closeOf(runs.ext), closeOf(runs.dir));
  g.g01_close = closeMax <= L.GATE_TOL.close;
  g.g02_bitSame = [0, L.VENUS, L.EARTH, 3].every((i) => M.bodies[i].spinSame && M.bodies[i].axisSame);
  g.g03_zero = zp.composite === 0 && zp.sumRel <= 1e-15;
  const tauRel = Math.max(Math.abs(runs.tau.heatTotal * 1440 / M.heatTotal - 1), ...recv.map((i) => Math.abs(runs.tau.bodies[i].heat * 1440 / M.bodies[i].heat - 1)));
  const halfRel = Math.max(...recv.map((i) => Math.abs(runs.half.bodies[i].heat / M.bodies[i].heat - 1)));
  g.g04_tau = tauRel <= L.GATE_TOL.tauScale && halfRel <= L.GATE_TOL.halfStep;
  const flipRows = recv.map((i) => ({ name: M.bodies[i].name, main: M.bodies[i].heat, flip: runs.flip.bodies[i].heat, same4: M.bodies[i].heat.toPrecision(4) === runs.flip.bodies[i].heat.toPrecision(4) }));
  g.g05_flip = flipRows.every((r) => r.same4);
  const nonFinite = Object.values(runs).reduce((a, R) => a + (R.ok ? R.nonFinite : 1), 0);
  g.g06_finite = nonFinite === 0;
  g.g07_accept = Object.values(runs).every((R) => R.ok && R.warnings === 0) && (!builtin || (B.accept && B.warnings === 0));
  const vr = venusRatioOf(M);
  g.g08_venusRatio = vr !== null && Math.abs(vr - 1) <= L.GATE_TOL.venusRatio;
  const O = runs.one;
  g.g09_oneBody = O.ok && O.heatTotal === 0 && O.bodies[0].heat === 0 && (!O.balance || O.balance.residual === 0) && O.residualE === 0;
  g.g10_axisCost = recv.every((i) => Number.isFinite(M.bodies[i].axisCost));
  g.g11_bgLabel = JSON.stringify(tA1.rows) === JSON.stringify(tbl.main.rows) && tA1.head !== tbl.main.head && TA.bgHead !== T0.bgHead && TA.label === T0.label;
  g.g12_status = JSON.stringify(tA2.rows) === JSON.stringify(tbl.main.rows) && TS.label !== T0.label && TS.bgHead === T0.bgHead
    && L.HEAT_STATUS368B.src1.includes(L.HEAT_STATUS368B.cut1) && L.HEAT_STATUS368B.src2.endsWith(L.HEAT_STATUS368B.cut2) && label === '未解決 —— エネルギーの収支が合えば良い';
  g.g13_dirSame = JSON.stringify(tbl.main.rows) === JSON.stringify(tbl.dir.rows);   // 第371便c: 〈向き〉の比べる列(+L̂)は主と同じ宣言 —— 表の数の列が主と同じ
  g.builtin = !builtin ? false : B.physicsSame && B.bodiesSame && B.timeRefSame && B.scaleExpSame;
  const nums = { closeMax, tauRel, halfRel, venusRatio: vr, lamFromExt, lamDeclared: L.LAMBDA_BAL, lamRel: lamFromExt ? Math.abs(lamFromExt / L.LAMBDA_BAL - 1) : null, nonFinite,
    halfRows: recv.map((i) => ({ name: M.bodies[i].name, rel: runs.half.bodies[i].heat / M.bodies[i].heat - 1, relNoTide: diagNoTideHalf.bodies[i].heat / diagNoTide.bodies[i].heat - 1 })),
    flipRows, zero: zp, Lhat, galMain, galPrev, C, oneBody: { heat: O.heatTotal, residualE: O.residualE, balance: O.balance } };
  // 宣言した比べる数との並べ(目安 —— 門にしない)
  const vs = { venusOverEarthMain: [L.DECLARED.venusOverEarthMain, tbl.main.rows[0].overEarth], axisCostVenusOverEarth: [L.DECLARED.axisCostVenusOverEarth, tbl.main.rows[0].axisCostOverEarth],
    venusOverEarthExt: [L.DECLARED.venusOverEarthExt, tbl.ext.rows[0].overEarth], galShare: Object.fromEntries(['金星', '地球', '木星'].map((k) => [k, [L.DECLARED.galShare[k], tbl.main.rows.find((r) => r.name === k).galShare]])),
    closeMax: [L.DECLARED.closeMax, closeMax],
    // 第371便c: lib の DECLARED は版 2 の主(−ĝ)の見込み —— 前の宣言の向きの列(prev)と並べる/版 3 の主の見込みは DECLARED371
    prevVenusOverEarth: [L.DECLARED.venusOverEarthMain, tbl.prev.rows[0].overEarth], prevGalShare: Object.fromEntries(['金星', '地球', '木星'].map((k) => [k, [L.DECLARED.galShare[k], tbl.prev.rows.find((r) => r.name === k).galShare]])),
    v371VenusOverEarth: [DECLARED371.venusOverEarthMain, tbl.main.rows[0].overEarth], v371GalShare: Object.fromEntries(['金星', '地球', '木星', 'イオ'].map((k) => [k, [DECLARED371.galShare[k], tbl.main.rows.find((r) => r.name === k).galShare]])),
    v371AngleMainL: [DECLARED371.angleMainLDeg, orthL.angleMainLDeg.toFixed(2)], v371AnglePrevL: [DECLARED371.anglePrevLDeg, orthL.anglePrevLDeg.toFixed(2)] };
  const ok = Object.values(g).every(Boolean);
  for (const R of Object.values(runs)) if (R.ok) for (const b of R.bodies) delete b.sources;   // 正本は表の列だけ(源ごとの細目は落とす)
  return { ok, gates: g, nums, declared: vs, tables: tbl, orthL, texts: T0, builtin: B, runs, ctrlB: L.CTRL_B, answer1207: L.ANSWER_1207 };
}
export const CODE = ['tests/exp-w368b-heatbudget.mjs', 'tests/lib-w368b-heatbudget.mjs', 'tests/lib-w319a-axisheat.mjs', 'tests/lib-w280b-emgrid.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
export async function main() {
  const TARGET = process.env.W368B_TARGET || 'beta/index.html';
  const OUT = process.env.W368B_OUT ? (path.isAbsolute(process.env.W368B_OUT) ? process.env.W368B_OUT : path.join(ROOT, process.env.W368B_OUT)) : path.join(ROOT, OUT_MAIN);
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex');
  const W281A_SCOPE = REGEN_SCOPE ? w281aScopeStamp(html, REGEN_SCOPE) : {};
  const { HP } = loadHtmlMain(html);
  console.log('第368便b heatbudget(版 ' + HARNESS_VERSION + ')・1 プロセス');
  const raw = runAll(HP), timing = raw.timing; delete raw.timing;
  const St = settleRun(() => deriveAll(clone(raw)));
  const R = St.value; R.ok = Object.values(R.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w368b-heatbudget.mjs', target: TARGET, targetSha256,
    ruling: '原仮定者の文(2026-12-07)「内部熱は未解決とする」・2026-12-07 のお答え(背景の主の列 = 金星で等大)・統括の検証項目 R567/版 3: 原仮定者の文「その観測結果が、太陽系の公転の向きと極である」(2026-12-13)—— 向き = 太陽系の公転の極 +L̂・統括の検証項目 R583', status: L.textsOf().label, notClaim: NOT_CLAIM, ...R, timing };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第368便b', target: TARGET, code: CODE, inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'heatbudget', engine: 'Node(tests/lib-w280b-emgrid.mjs の loadHtmlMain —— html の本文をそのまま実行・1 プロセス)', notClaim: NOT_CLAIM,
    recheck: St.meta, settleScope: '表・比・門を導く部分(deriveAll —— 器と lib の式・settleRun)だけ。html の步(runAll —— 本と写し 12 本・零試験)は loadHtmlMain で 1 回だけ(Math をずらさない)' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
