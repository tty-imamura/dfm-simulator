// 第372便b(統括の検証項目 R589): 光ファイバージャイロ(円周)の読み口 HP.dfmRingPhase と本 ringFogToy の器(段 ring-372b —— 正本 tests/out/ring-w372b.json・
//   lib tests/lib-w372b-ring.mjs)。**診断だけ** —— html・内蔵の本・エンジン・受理器は変えない。
// Node だけ(対象 html の inline script を tests/lib-w279b-headless.mjs の loadHtmlHeadless で vm に読み、受理器・build をそのまま実行)。1 プロセス。
// ■ 何をするか(宣言の値と幅は lib の DECL —— 走らせる前に置いた)
//   門 ① 静止で差 0 ② 台と場ごとの移動(場が台の移動に一致する)で差 0 ③ 台に固定・台の回転 Ω 0.1(版 2 の主 —— 場は回転と一緒に回らない)で差 25.386607・逆回り・3 巻き
//      ④ 回転だけと、場が移動に一致する + 回転で、宣言の値(Δt 1.269330・差 25.386607)と、積分と閉じた式の一致(相対 1e-12)
//      ⑤ 回転の符号で差が反転 ⑥ 巻き数に比例 ⑦ 正対照(反時計回りの道に ΔL —— 差 ΔL·f₁/c)を先に ⑨ 決定性・門(受けない入力は null)
//   ⑧ 名の付いた比べる列: 場が台と一緒に回る割合 1(差 0)・0.5。本の形(回転台・重い源 0・警告 0)
//   記録だけ(門にしない): 円周を場に対して移動させる置き方(移動だけ・移動 + 回転 —— 干渉計の角 2 つ)・
//     光が保持する波長 λ₀ で割る数・λ₀ を通る所ごとに引き直す数・発光体の時計で数えた列・取り下げた定義(2026-12-21)の 2026-12-19 の列・
//     共に動く受け手が読む振動数
// ■ 言わないこと: 割る波長は、発光体の c/f₁ で割る列と、光が保持する波長 λ₀ で割る列の 2 つを並べる(2026-12-21 —— どちらが観測に近いかは、分からない)。コリオリの項は入れていない(主の置き方では経路として要らない)。
//   観測を説明した・導いた、とは言わない(地表に固定した環状の干渉計の観測の値とは照らしていない)。
// 版 2(第372便b の続き): 主の置き方を、地表付近の決定力場についての 2026-12-21 の答え〈並進にはほぼ一致するが、自転には一致しない〉「観測に合わせる」で、場が台と一緒に回る割合 1 → 0 へ。
// 標準の形(渡す型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を settleRun で包む(包む関数の中で html を毎回 新しく読む)。
//   正本に書く値は St.value・門は lib の finish が置く。門が落ちたら終了コード 1。
// 使い方: node tests/exp-w372b-ring.mjs   W372B_OUT=<json>(試走)・W372B_TARGET=<html>(既定 beta/index.html)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadHtmlHeadless } from './lib-w279b-headless.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { scopeStamp as w281aScopeStamp, stableInputs as w281aStableInputs } from './lib-w281a-scope.mjs';
import * as L from './lib-w372b-ring.mjs';
// 領域 hash の宣言(器と lib から deriveScope で引いた下限 —— 本は ringFogToy だけ〔宣言と bodies を読む〕・受理器と build を走らせる〔core:true〕・
//   純関数 HP.dfmRingPhase を読む・本の A/B の印の有無を門 g10 で読むので、A/B の欄は領域に入れる・説明の字は読まない)
const REGEN_SCOPE = {"presets":["ringFogToy"],"roots":["HP.allPresets","HP.dfmRingPhase","HP.sim","HP.validatePreset","ctx"],"core":true,"consts":[],"complete":true};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w372b-ring-3';   // 第374便b: 版 3 —— 時計の因子は全速さ。前の数え方(clockSpeed:"component")の行と、並進の無い行のビットの比べを足した
export const OUT_MAIN = 'tests/out/ring-w372b.json';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '割る波長は、発光体の c/f₁ で割る列と、光が保持する波長 λ₀ で割る列の 2 つを並べる(2026-12-21 —— どちらが観測に近いかは、分からない。読み口の初めの列は c/f₁)',
  'コリオリの項は入れていない(主の置き方 —— 場は回転と一緒に回らない —— では経路として要らない。式は作っていない)',
  '観測を説明した・導いた、とは言わない —— 地表に固定した環状の干渉計の観測の値とは照らしていない',
  '内蔵の本・エンジン・受理器は変えない(写しは器の中だけ)']);

const pick = (r) => ({ dN: r.dN, dt: r.dt, Nccw: r.Nccw, Ncw: r.Ncw, source: r.source, dNEmitter: r.dNEmitter, dNHeld: r.dNHeld,
  integDt: r.integ.dt, integDN: r.integ.dN, dNHeldLocal: r.integ.dNHeldLocal, dN1219: (r.closed ? r.closed.dN1219 : r.integ.dN1219),
  dNProper: (r.closed ? r.closed.dNProper : null), f2: [r.integ.ccw.f2, r.integ.cw.f2], f2T: [r.integ.ccw.f2T, r.integ.cw.f2T],
  NEmitterEach: [r.integ.ccw.NEmitter, r.integ.cw.NEmitter] });
export function measure(HP) {
  const RP = HP.dfmRingPhase, D = L.DECL, B = D.base, out = {};
  const run = (o) => RP(Object.assign({}, B, JSON.parse(JSON.stringify(o))));
  out.gate = RP({ R: 0 }) === null && RP({ c: -1 }) === null && RP({ f1: NaN }) === null && RP({ turns: 1.5 }) === null
    && RP({ dL: -0.1 }) === null && RP({ kR: 2 }) === null && RP({ omega: 1.2 }) === null && RP({ V: { x: Infinity, y: 0 } }) === null;
  const r0 = run(D.rot);
  out.divisor = r0.divisor; out.kRDefault = r0.kR; out.kTDefault = r0.kT;
  out.stat = pick(run({})); out.trans = pick(run(D.trans)); out.plat = pick(run(D.plat));
  out.platNeg = pick(run(D.platNeg)); out.platTurns3 = pick(run(D.platTurns3)); out.cmpKR1 = pick(run(D.cmpKR1)); out.cmpKR05 = pick(run(D.cmpKR05));
  out.rot = pick(r0); out.transRot = pick(run(D.transRot)); out.neg = pick(run(D.neg)); out.turns3 = pick(run(D.turns3)); out.ctrl = pick(run(D.ctrl));
  out.libDt = L.dtClosed(B.R, B.c, D.rot.omega * B.R);
  const a = JSON.stringify(run(D.detIn)), b = JSON.stringify(run(D.detIn));
  out.det = a === b;
  out.records = D.records.map((z) => Object.assign({ name: z.name }, pick(run(z.cfg))));
  // 第374便b: 前の数え方(時計の因子に、光が進む方向の成分)の同じ行と、並進の無い行のビットの比べ(時計の因子の名の欄だけを外して、返値の全部)
  out.recordsComponent = D.records.map((z) => Object.assign({ name: z.name }, pick(run(Object.assign({}, z.cfg, { clockSpeed: D.clockOld })))));
  const bits = (o, clk) => { const r = run(Object.assign({}, o, { n: D.stillN }, clk ? { clockSpeed: clk } : {})); delete r.clockSpeed; return JSON.stringify(r); };
  out.clock = { main: r0.clockSpeed, bad: RP({ clockSpeed: 'x' }) === null, stillSame: D.still.map((o) => bits(o) === bits(o, D.clockOld)) };
  const pd = JSON.parse(JSON.stringify(HP.allPresets().find((q) => q.id === L.BOOK_ID) || null));
  if (pd) {
    const v = HP.validatePreset(JSON.parse(JSON.stringify(pd))); const S = HP.sim; S.build(v.preset);
    out.book = { found: true, warn: (v.warnings || []).length, n: S.n, heavy: pd.bodies.filter((q) => !(q.m <= 1e-6)).length,
      rail: Array.from({ length: S.n }, (_, i) => [S.railCx[i], S.railCy[i], S.railOmega[i], S.railR[i]]), cls: pd.sampleClass, ab: !!pd.abBody };
  } else out.book = { found: false };
  return out;
}
export function codeClosure() {
  return ['tests/exp-w372b-ring.mjs', 'tests/lib-w372b-ring.mjs', 'tests/lib-w279b-headless.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs', 'tests/lib-w338c-recheck.mjs'];
}
export async function main() {
  const TARGET = process.env.W372B_TARGET || 'beta/index.html';
  const html = path.isAbsolute(TARGET) ? TARGET : path.join(ROOT, TARGET);
  const OUT = process.env.W372B_OUT ? (path.isAbsolute(process.env.W372B_OUT) ? process.env.W372B_OUT : path.join(ROOT, process.env.W372B_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now(), targetSha256 = crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex');
  const W281A_SCOPE = REGEN_SCOPE ? w281aScopeStamp(html, REGEN_SCOPE) : {};
  console.log('第372便b ring(版 ' + HARNESS_VERSION + ')・1 プロセス');
  let pageErrors = null;
  const St = settleRun(() => { const H = loadHtmlHeadless(html); if (pageErrors === null) pageErrors = H.errors.slice(0, 5); return { m: measure(H.HP) }; });
  const R = L.finish(St.value, St.meta.unstable);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w372b-ring.mjs', target: TARGET, targetSha256,
    decl: L.DECL, notClaim: NOT_CLAIM, ...R, table: L.tableOf(R), pageErrors };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第372便b', target: TARGET, code: codeClosure(), inputs: [TARGET] }), {
    harnessVersion: HARNESS_VERSION, stage: 'ring-372b', engine: 'Node(tests/lib-w279b-headless.mjs の loadHtmlHeadless —— html の本文の受理器・build と読み口をそのまま実行)・1 プロセス',
    recheck: St.meta, settleScope: '走り直しで Math をずらすのは器と lib の側の式だけ(html の読み口は vm の中の Math で走る —— 走り直しでは同じ値)' });
  Object.assign(out.meta, W281A_SCOPE, w281aStableInputs(ROOT, out.meta.inputs));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
