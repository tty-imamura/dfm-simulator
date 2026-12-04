// 第361便h(原仮定者の回答(2026-11-29)・統括の検証項目 R547):
//   **背景の大きさの範囲の 6 組の共通部分の、k₂/Q の候補の表を、イオの 2 つの値に潮の種類(公転の周期の潮)と周期(42.5 時間 —— 別の読み 1.769138 日は並べる列)を
//   入れた表で数え直す器 —— 零試験 z1〜z3/表 1 イオの周期の照らし/表 2 列 × 筋書きの割り当てと端**(段 kqio-361h —— 正本 tests/out/kqio-361h.json・lib tests/lib-w361h-kqio.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本と節(〔第360便d〕を含む)は変えない。physics の鍵を足さない。線は引かない(候補の表)。
//   規則(そろう・周期の種類がそろう・比 0.9〜1.1)は〔第360便d〕のまま。イオの 2 つの値は別の筋書き(平均しない・どちらも主にしない)。係数は選ばない・どの列も主にしない。
//   Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w361h-kqio.mjs —— 領域の宣言なし)。入力のファイルは 1 本(〔第360便d〕の正本 tests/out/kqbody-360d.json —— 零試験 z1)。
//   1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入る(正本の最上位に provisional: true と鍵の一覧)。乱数は使わない。
//   門が落ちたら、または尺度の走り直しで構造が変わる葉が在れば、終了コード 1(例外は 2)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w361h-kqio.mjs';
import * as K from './lib-w360d-kqbody.mjs';
import * as E from './lib-w347e-spintorque.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w361h-kqio-1';
export const OUT_MAIN = 'tests/out/kqio-361h.json';
export const TARGET = 'tests/lib-w361h-kqio.mjs';
export const INPUTS = Object.freeze(['tests/out/kqbody-360d.json']);
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '共通部分が開く・開かないことを当否の語で書かない —— 「この入力の列では、共通部分は …」',
  '共通部分が開くことを理由に係数(u・k₂/Q)を選ばない —— 線は引かない(候補の表)',
  'イオの 2 つの値は別の筋書き —— 平均しない・どちらも主にしない',
  'どの列も主にしない(ア・ア′・イ・いまの置き方は並べる列)・周期の別の読みも並べる列',
  '水星の模型の上限(< 0.003)は入力にしない —— 並べる線(〔第360便d〕の線の照らしを指すだけ)',
  'イオの潮の種類と周期は与えられた値(文献の値・未照合)—— 原仮定者の回答(2026-11-29)',
  '背景の大きさの範囲について、新しい主張をしない']);
export const PLAN = Object.freeze({
  pure: '零試験: (z1) 元の表を渡すと、周期の照らしと列ごとの割り当て・両端が〔第360便d〕の正本と同じ(相対 1e-9)(z2) 周期の比(与えられた値の潮 ÷ 要る潮)の数(z3) イオの値を 2 つとも外すと、列 ア・ア′・いまの置き方 2 つが (z1) と同じ',
  t1: '表 1: イオの周期の照らし(筋書きごと —— 周期・比・印(ア)・印(ア′))',
  t2: '表 2: 列 × 筋書きの、割り当て・入れる前から変わった天体・下の端・上の端・開いているか・端を決める天体・水星の条件・記号の条件の数',
  t2added: '後から足した列(数えた後に足した): イオの値の X の端(ロックの側 —— 置き方 3 の最小の a × k)と上の端との比・記号の条件の両端が入れる前と同じか・消えた記号',
});
export const PROV_KEYS = Object.freeze(['earth.precSense', 'earth.psiA.rate', 'mars.prec.rate', 'venus.prec.rate', 'venus.spin.period']);
const near = (a, b, t = 1e-9) => a === b || (Number.isFinite(a) && Number.isFinite(b) && L.rel(a, b) <= t);
const nz = (x) => (Number.isFinite(x) ? x : null);
const at = (e) => (e ? { mode: e.mode, body: e.id } : null);

export function gatesOf(J) {
  return {
    pure: Object.keys(J.pure.gates).length === 6 && Object.values(J.pure.gates).every(Boolean),
    t1: J.t1.length === L.SCEN.length && J.t1.every((r) => r.io.length === 2 && r.io.every((g) => typeof g.mark === 'string' && typeof g.markAp === 'string')) && L.SCEN.every((s) => J.t1.filter((r) => r.scen === s).length === 1) && J.t1.every((r) => { const ks = Object.entries(L.givenOf('before')).filter(([k, g]) => (g.body || k) === 'Io').map(([k]) => k); return ks.length > 0 && r.io.length === ks.length && ks.every((k) => r.io.filter((g) => g.key === k).length === 1); }),
    t2: J.t2.length === L.COLS.length * L.SCEN.length && J.t2.every((r) => r.open === (r.lo < (r.hi === null ? Infinity : r.hi)) && Array.isArray(r.changed)) && L.COLS.every((c) => L.SCEN.every((s) => J.t2.filter((r) => r.col === c && r.scen === s).length === 1)),
  };
}
export function runAll(Jk) {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const U = L.unitRows({ T1: E.t1Table(), GEO: E.geometry() }); mark('input');
  const S = Object.fromEntries([...L.SCEN, 'none'].map((s) => [s, L.assignOf(s)]));
  /* 零試験 */
  const B = S.before, ptSame = JSON.stringify(B.PT) === JSON.stringify(K.periodTable());
  let nT1 = 0;
  //   出典の行は、並びの順ではなく、鍵で引いて照らす(見付からなければ偽)。入力の出典の鍵が重なれば偽(第367便b —— 並びを入れ替えた入力でも、照らす相手は同じ鍵の行)
  const t1ok = B.PT.every((r) => { const q = Jk.t1.find((x) => x.id === r.id); if (!q || !near(q.need.periodS, r.need.periodS) || q.given.length !== r.given.length) return false;
    if (new Set(q.given.map((x) => x.key)).size !== q.given.length) return false;
    return r.given.every((g) => { const h = q.given.find((x) => x.key === g.key); nT1++; if (!h) return false; return h.key === g.key && h.match === g.match && h.matchAp === g.matchAp && h.mark === g.mark && h.markAp === g.markAp
      && (g.periodRatio === null ? h.periodRatio === null : near(h.periodRatio, g.periodRatio)); }); });
  const z1cols = [['A', ['A']], ['Ap', ['Ap']], ['I1', ['I1']], ['I2', ['I2']], ['I12', ['I1', 'I2']]];
  const z1 = z1cols.map(([id, cs]) => { const as = cs.map((c) => B.A[c]), R = K.solve(as, U), q = Jk.t3.find((x) => x.col === id);
    const hiQ = q.known.hi === null ? Infinity : q.known.hi;
    return { col: id, lo: R.known.lo, hi: nz(R.known.hi), loJ: q.known.lo, hiJ: q.known.hi, relLo: R.known.lo === q.known.lo ? 0 : L.rel(R.known.lo, q.known.lo), relHi: R.known.hi === hiQ ? 0 : L.rel(R.known.hi, hiQ),
      same: near(R.known.lo, q.known.lo) && (R.known.hi === hiQ || near(R.known.hi, hiQ)) && R.known.open === q.known.open && JSON.stringify(at(R.known.loAt)) === JSON.stringify(q.known.loAt)
        && JSON.stringify(at(R.known.hiAt)) === JSON.stringify(q.known.hiAt) && JSON.stringify(as) === JSON.stringify(q.assign) && R.syms.length === q.syms.length && R.cons.length === q.cons.length }; });
  const ioNeed = B.PT.find((r) => r.id === 'Io').need.periodS;
  const z2 = { needS: ioNeed, needH: ioNeed / L.HOUR, needD: ioNeed / L.DAY, mainS: L.IO_TIDE.periodMainS, altS: L.IO_TIDE.periodAltS,
    ratioMain: L.IO_TIDE.periodMainS / ioNeed, ratioAlt: L.IO_TIDE.periodAltS / ioNeed, altOverMain: L.IO_TIDE.periodAltS / L.IO_TIDE.periodMainS,
    rows: ['io1', 'io2', 'io1alt', 'io2alt'].map((s) => { const g = S[s].PT.find((r) => r.id === 'Io').given.find((q) => q.tide !== null); return { scen: s, key: g.key, periodS: g.periodS, ratio: g.periodRatio }; }) };
  const z2ok = z2.rows.every((r) => near(r.ratio, (/alt$/.test(r.scen) ? z2.altS : z2.mainS) / ioNeed));
  const z3 = L.COLS.map((c) => { const a = L.cellOf(S.none.A[c], B.A[c], U), b = L.cellOf(B.A[c], B.A[c], U);
    return { col: c, same: near(a.lo, b.lo) && a.hi === b.hi && a.open === b.open && JSON.stringify(a.loAt) === JSON.stringify(b.loAt) && JSON.stringify(a.hiAt) === JSON.stringify(b.hiAt) && JSON.stringify(a.assign) === JSON.stringify(b.assign),
      changed: a.changed, lo: a.lo, hi: a.hi, loB: b.lo, hiB: b.hi }; });
  const z3want = ['A', 'Ap', 'now_c', 'now_s'];
  const G = { ptSame, t1: t1ok, z1: z1.every((r) => r.same), z2: z2ok, z3: z3.filter((r) => z3want.includes(r.col)).every((r) => r.same), z3io: z3.filter((r) => !z3want.includes(r.col)).every((r) => r.changed.length === 1 && r.changed[0].id === 'Io') };
  const pure = { gates: G, nT1, z1, z2, z3, z3want }; mark('pure');
  /* 表 1: イオの周期の照らし */
  const t1 = L.SCEN.map((s) => { const r = S[s].PT.find((q) => q.id === 'Io');
    return { scen: s, label: L.SCEN_LABEL[s], need: { partner: r.need.partner, tide: r.need.tide, periodS: r.need.periodS, periodH: r.need.periodS / L.HOUR },
      io: r.given.map((g) => ({ key: g.key, k: g.k, tide: g.tide, periodS: g.periodS, periodH: g.periodS === null ? null : g.periodS / L.HOUR, periodRatio: g.periodRatio, samePartner: g.samePartner, sameTide: g.sameTide,
        match: g.match, matchAp: g.matchAp, mark: g.mark, markAp: g.markAp, given: g.given })) }; }); mark('t1');
  /* 表 2: 列 × 筋書き */
  //   後から足した列(数えた後に足した —— 走行の前に固定した見る所ではない): イオの値の X の端(置き方 3 の最小の a × k —— ロックの側)と、記号の条件の両端が入れる前と同じか
  const aIo = Math.min(...L.DECL.modes.map((m) => U[m].find((r) => r.id === 'Io').a));
  const symKey = (as) => { const R = L.solve([as], U); return Object.fromEntries(R.syms.map((y) => [y.sym, [y.lo, nz(y.hi)]])); };
  const t2 = L.COLS.flatMap((c) => L.SCEN.map((s) => { const cell = L.cellOf(S[s].A[c], B.A[c], U), a = symKey(S[s].A[c]), b = symKey(B.A[c]);
    const kept = Object.keys(a).every((y) => y in b && near(a[y][0], b[y][0]) && (a[y][1] === b[y][1] || near(a[y][1], b[y][1])));
    return { col: c, scen: s, ...cell, added: { ioX: typeof S[s].A[c].Io === 'number' ? aIo * S[s].A[c].Io : null, ioXOverHi: typeof S[s].A[c].Io === 'number' && cell.hi !== null ? aIo * S[s].A[c].Io / cell.hi : null,
      symsKept: kept, symsGone: Object.keys(b).filter((y) => !(y in a)) } }; })); mark('t2');
  const J = { pure, t1, t2, timing: tm };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w361h-kqio.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/from '\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}
export const readInputs = () => INPUTS.map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')));
export async function main() {
  const OUT = process.env.W361H_OUT ? (path.isAbsolute(process.env.W361H_OUT) ? process.env.W361H_OUT : path.join(ROOT, process.env.W361H_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第361便h kqio(版 ' + HARNESS_VERSION + ')');
  const [Jk] = readInputs();
  let tm = null;
  const St = settleRun(() => { const R = runAll(Jk); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, baseLibVersion: K.LIB_VERSION, generator: 'tests/exp-w361h-kqio.mjs', target: TARGET,
    ruling: '原仮定者の回答(2026-11-29)・統括の検証項目 R547', provisional: true, provKeys: PROV_KEYS.slice(),
    provMark: '仮・未照合(閉包の〔第360便d〕の lib → 〔第355便b〕の lib → 第353便zk の lib が仮の値の lib を import する —— 本器は値を読まない。いまの k₂/Q も仮の値・未照合)',
    givenMark: K.GIVEN_MARK, io: L.IO_TIDE, copied: L.COPIED, decl: L.DECL, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第361便h', target: TARGET, code: codeClosure(), inputs: INPUTS.slice() }), {
    harnessVersion: HARNESS_VERSION, stage: 'kqio', engine: 'Node(html を読まない —— 純関数の lib・〔第360便d〕の lib を呼ぶ)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
