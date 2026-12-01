// 第360便d(原仮定者の指示(2026-11-25)「この結果を尊重する」・原仮定者の回答(2026-11-25)「推奨。ただし、必ず0.98 倍である必要は無い」・統括の検証項目 R538):
//   **背景の大きさの範囲の共通部分を、固体の天体の k₂/Q の、天体ごと・周期ごとの入力の列で数える器 —— 零試験/表 1 周期の照らし/表 2 天体ごとの X(u 1)/
//   表 3 共通部分(値の在る天体で出る端・値の無い天体の条件・水星の模型の上限・イオの 2 つの値)/表 4 いまの置き方との並び/表 5 全体の係数で読む題/表 6 不確かさの端/表 7 置いた数の 1 枚**
//   (段 kqbody-360d —— 正本 tests/out/kqbody-360d.json・lib tests/lib-w360d-kqbody.mjs)。**診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//   入力の列は ア(相手も周期の種類もそろう値だけ)・ア′(周期の種類がそろう値 —— 相手は問わない・周期の比 0.9〜1.1)・イ(その天体の値として —— 印つき)と、いまの置き方 2 つ(走行の前に固定)。
//   潮汐のトルクは全部「比べる列(DFM の式ではない)」。k₂/Q は与えられた値(文献の値・未照合 —— 札は種別と潮だけ)と仮の値・未照合。閉じた形 —— 乱数は使わない。
//   Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w360d-kqbody.mjs —— 領域の宣言なし)。入力のファイルは 2 本(〔第355便e〕の正本 tests/out/kqopen-355e.json —— 零試験と表 5・
//   〔第355便b〕の正本 tests/out/bgrange-355b.json —— 組ごとの範囲の照合)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入る(正本の最上位に provisional: true と鍵の一覧)。
//   門が落ちたら終了コード 1(正本を書けないときは、例外で Node が 0 以外で終わる)。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w360d-kqbody.mjs';
import * as B from './lib-w355b-bgrange.mjs';
import * as E from './lib-w347e-spintorque.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w360d-kqbody-1';
export const OUT_MAIN = 'tests/out/kqbody-360d.json';
export const TARGET = 'tests/lib-w360d-kqbody.mjs';
export const INPUTS = Object.freeze(['tests/out/kqopen-355e.json', 'tests/out/bgrange-355b.json']);
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '共通部分が開く・開かないことを当否の語で書かない —— 「この入力の列では、共通部分は …」',
  '共通部分が開くことを理由に係数(u・k₂/Q)を選ばない —— 開く条件は数として並べるだけ',
  '与えられた値は、その天体・その周期の値としてだけ使う(ほかの天体へ流用しない・イオの 2 つの値は平均しない)',
  '水星の模型の上限(< 0.003)は入力にしない —— 並べる線',
  '潮汐のトルクは比べる列(DFM の式ではない)—— k₂/Q は与えられた値(文献の値・未照合)か仮の値・未照合',
  '範囲を 1 つの値に置かない —— 「値の在る天体の区間 + 値の無い天体の条件」の形で書く',
  'どの入力の列が良い、とは書かない(ア・ア′・イは並べる列)']);
export const PLAN = Object.freeze({
  pure: '零試験: いまの置き方 2 つを天体ごとの k の口で渡した 6 組の端・組ごとの範囲・固体の開く下限が、〔第355便e〕〔第355便b〕の正本と相対 1e-9',
  t1: '表 1: 周期の照らし(X の要る潮・与えられた値の潮・そろうか)',
  t2: '表 2: 天体ごとの X(u 1)= a × k(置き方 3 × 入力の列)—— 値の無い天体は a だけ',
  t3: '表 3: 入力の列ごとの共通部分 (a) 値の在る天体だけの端 (b) 値の無い天体の条件 (c) 水星の模型の上限の位置 (d) イオの 2 つの値の違い',
  t4: '表 4: いまの置き方との並び(端・開く下限・地球の値の倍・下の端を決める天体)',
  t5: '表 5: 全体の係数で読む題と、入力の列の区間の重なり',
  t6: '表 6: 与えられた値の不確かさを端から端へ動かしたときの表 3 の動き',
  t7: '表 7: 置いた数・与えられた数・見る所・使っていない数',
});
export const PROV_KEYS = Object.freeze(['earth.precSense', 'earth.psiA.rate', 'mars.prec.rate', 'venus.prec.rate', 'venus.spin.period']);
const nz = (x) => (Number.isFinite(x) ? x : null);
const near = (a, b, t = 1e-9) => a === b || L.rel(a, b) <= t;
const at = (e) => (e ? { mode: e.mode, body: e.id } : null);

export function gatesOf(J) {
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === 5,
    t1: J.t1.length === 10 && J.t1.every((r) => r.given.every((g) => typeof g.mark === "string")) && J.t1.every((r) => r.need.periodS > 0) && L.DECL.bodies.every((id) => J.t1.filter((r) => r.id === id).length === 1) && J.t1.every((r) => { const ks = Object.entries(L.GIVEN).filter(([k, g]) => (g.body || k) === r.id).map(([k]) => k); return r.given.length === ks.length && ks.every((k) => r.given.filter((g) => g.key === k).length === 1); }),
    t2: J.t2.length === 3 * L.DECL.cols.length && J.t2.every((r) => r.rows.length === 10) && L.DECL.cols.every((c) => L.DECL.modes.every((m) => J.t2.filter((r) => r.col === c && r.mode === m).length === 1)) && J.t2.every((r) => L.DECL.bodies.every((id) => r.rows.filter((q) => q.id === id).length === 1)),
    t3: J.t3.length === 5 && J.t3.every((r) => r.known.open === (r.known.lo < (r.known.hi === null ? Infinity : r.known.hi)) && r.free.every((f) => f.aExt > 0)),
    t4: J.t4.rows.length >= 5 && near(J.t4.now.six.lo, J.pure.six.lo),
    t5: J.t5.uV > 0 && J.t5.rows.length > 0,
    t6: J.t6.length === 2 && J.t6.every((r) => r.ends.length === 2),
    t7: J.t7.placed.length > 0 && J.t7.given.length > 0,
  };
}
const symRows = (S) => S.syms.map((s) => ({ sym: s.sym, lo: s.lo, hi: nz(s.hi), open: s.open, loAt: s.loAt ? { p: at(s.loAt.p), q: at(s.loAt.q) } : null, hiAt: s.hiAt ? { p: at(s.hiAt.p), q: at(s.hiAt.q) } : null }));
const consRows = (S) => S.cons.map((c) => ({ num: c.num, den: c.den, lo: c.lo, same: c.same, ok: c.ok, at: { p: at(c.at.p), q: at(c.at.q) } }));
const knownRow = (S) => ({ lo: S.known.lo, hi: nz(S.known.hi), open: S.known.open, gap: S.known.gap, loAt: at(S.known.loAt), hiAt: at(S.known.hiAt) });

/** 値の無い天体の閉じた形: 共通部分 = [max(値の端, max_m a_m(p) k_p), min(値の端, min_m a_m(q) k_q)] —— 係数 aExt(ロックしない側は最大・ロックの側は最小) */
function freeRows(as, U) {
  const ids = [...new Set(as.flatMap((A) => Object.entries(A).filter(([, k]) => typeof k !== 'number').map(([id]) => id)))];
  return ids.map((id) => { const r0 = U[L.DECL.modes[0]].find((r) => r.id === id), lockS = r0.state === 'lock' || r0.state === 'part', aa = L.DECL.modes.map((m) => ({ mode: m, a: U[m].find((r) => r.id === id).a }));
    const ext = aa.reduce((x, y) => (lockS ? (y.a < x.a ? y : x) : (y.a > x.a ? y : x)), aa[0]);
    return { id, sym: 'k_' + id, side: lockS ? 'lock' : 'not', aExt: ext.a, aExtMode: ext.mode, text: lockS ? '上の端 ≤ ' + ext.mode + ' の a × k' : '下の端 ≥ ' + ext.mode + ' の a × k' }; });
}
/** 水星を模型の線(0.003)に置いたときの端(ほかの値の無い天体は端を決めないとき —— 置いた数ではなく、線の位置の照らし)と、0.98 が内に入る水星の k の下限 */
function lineCase(as, U, S) {
  const fr = freeRows(as, U).find((r) => r.id === 'Mercury'); if (!fr) return null;
  const hiLine = Math.min(S.known.hi, fr.aExt * L.GIVEN.Mercury.k);
  return { kLine: L.GIVEN.Mercury.k, lo: S.known.lo, hi: hiLine, hiBody: hiLine < S.known.hi ? 'Mercury' : S.known.hiAt && S.known.hiAt.id, open: S.known.lo < hiLine,
    k098: 0.98 / fr.aExt, k098OverLine: 0.98 / fr.aExt / L.GIVEN.Mercury.k, in098AtLine: 0.98 > S.known.lo && 0.98 < hiLine };
}
export function runAll(Jq, Jb) {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const o = { T1: E.t1Table(), GEO: E.geometry() }; mark('input');
  const U = L.unitRows(o), PT = L.periodTable(), A = Object.fromEntries(L.DECL.cols.map((c) => [c, L.colAssign(c, PT)]));
  /* 零試験 */
  const six = L.commonWith([A.now_c, A.now_s], U), each = L.eachOf([A.now_c, A.now_s], U);
  const As = Object.fromEntries(Object.entries(A.now_s).map(([id, k]) => [id, k === L.DECL.k0.s ? 'k_s' : k]));
  const Ss = L.solve([A.now_c, As], U), ks = Ss.syms.find((s) => s.sym === 'k_s');
  const kMap = { common: 0, c337: 1 }, rowsB = Jb.t3.rows.filter((r) => r.build === L.DECL.build && r.ref === L.DECL.ref && r.partAsLock === L.DECL.partAsLock);
  const twice = L.commonWith([Object.fromEntries(Object.entries(A.now_c).map(([i, k]) => [i, 2 * k])), Object.fromEntries(Object.entries(A.now_s).map(([i, k]) => [i, 2 * k]))], U);
  const G = {
    six: near(six.lo, Jq.pure.cur.lo) && near(six.hi, Jq.pure.cur.hi) && six.open === Jq.pure.cur.open && six.loAt.id === Jq.pure.cur.loFrom.body && six.hiAt.id === Jq.pure.cur.hiFrom.body
      && six.loAt.mode === Jq.pure.cur.loFrom.mode && six.hiAt.mode === Jq.pure.cur.hiFrom.mode,
    each: each.length === 6 && each.every((e) => { const r = rowsB.find((q) => q.mode === e.mode && kMap[q.k2q] === e.col); return r && near(e.lo, r.lo) && near(e.hi, r.hi) && e.loBody === r.loBody && e.hiBody === r.hiBody; }),
    openLo: !!ks && near(ks.lo, Jq.t3.find((r) => r.sym === 's').lo) && near(ks.hi, Jq.t3.find((r) => r.sym === 's').hi),
    sameSym: Ss.cons.every((c) => !c.same || c.ok),
    scale: near(twice.lo, 2 * six.lo) && near(twice.hi, 2 * six.hi),
  };
  const pure = { gates: G, six: { lo: six.lo, hi: six.hi, open: six.open, gap: six.gap, loAt: at(six.loAt), hiAt: at(six.hiAt) }, openLo: { lo: ks.lo, hi: ks.hi },
    json: { lo: Jq.pure.cur.lo, hi: Jq.pure.cur.hi, openLo: Jq.t3.find((r) => r.sym === 's').lo }, relLo: L.rel(six.lo, Jq.pure.cur.lo), relHi: L.rel(six.hi, Jq.pure.cur.hi), relOpen: L.rel(ks.lo, Jq.t3.find((r) => r.sym === 's').lo) }; mark('pure');
  /* 表 1 */
  const t1 = PT.map((r) => ({ id: r.id, state: r.state, lockSide: r.lockSide, kindSG: r.kindSG, need: { partner: r.need.partner, tide: r.need.tide, periodS: r.need.periodS, periodH: r.need.periodS / L.HOUR, periodD: r.need.periodS / L.DAY, text: r.need.text },
    given: r.given.map((g) => ({ ...g, periodH: g.periodS === null ? null : g.periodS / L.HOUR })), none: r.none })); mark('t1');
  /* 表 2 */
  const t2 = L.DECL.cols.flatMap((c) => L.DECL.modes.map((m) => ({ col: c, mode: m, rows: U[m].map((r) => { const k = A[c][r.id]; return { id: r.id, state: r.state, a: r.a, k: typeof k === 'number' ? k : null, free: typeof k !== 'number', X1: typeof k === 'number' ? r.a * k : null }; }) }))); mark('t2');
  /* 表 3 */
  const cols3 = [['A', [A.A]], ['Ap', [A.Ap]], ['I1', [A.I1]], ['I2', [A.I2]], ['I12', [A.I1, A.I2]]];
  const t3 = cols3.map(([id, as]) => { const S = L.solve(as, U), hg = S.syms.find((s) => s.sym === 'k_Mercury');
    return { col: id, nSets: 3 * as.length, assign: as, known: knownRow(S), syms: symRows(S), cons: consRows(S),
      mercury: hg ? { line: L.GIVEN.Mercury.k, lo: hg.lo, hi: nz(hg.hi), loInsideLine: hg.lo < L.GIVEN.Mercury.k, loOverLine: hg.lo / L.GIVEN.Mercury.k,
        ratioCons: consRows(S).filter((c) => c.num === 'k_Mercury' || c.den === 'k_Mercury') } : null,
      free: freeRows(as, U), lineCase: lineCase(as, U, S) }; });
  const d = (() => { const a = t3.find((r) => r.col === 'I1'), b = t3.find((r) => r.col === 'I2');
    return { loSame: a.known.lo === b.known.lo, hiSame: a.known.hi === b.known.hi, hiAt1: a.known.hiAt, hiAt2: b.known.hiAt,
      ioMin1: Math.min(...L.DECL.modes.map((m) => U[m].find((r) => r.id === 'Io').a)) * L.GIVEN.Io1.k, ioMin2: Math.min(...L.DECL.modes.map((m) => U[m].find((r) => r.id === 'Io').a)) * L.GIVEN.Io2.k,
      symsSame: JSON.stringify(a.syms) === JSON.stringify(b.syms) }; })(); mark('t3');
  /* 表 4 */
  const maxX = (as, id) => Math.max(...L.DECL.modes.map((m) => U[m].find((r) => r.id === id).a * as[id]));
  const t4 = { now: { six: pure.six, c: knownRow(L.solve([A.now_c], U)), s: knownRow(L.solve([A.now_s], U)), openLoS: ks.lo, openHiS: ks.hi },
    earth: { given: L.GIVEN.Earth.k, overS: L.GIVEN.Earth.k / L.DECL.k0.s, overC: L.GIVEN.Earth.k / L.DECL.k0.c, overOpenLo: L.GIVEN.Earth.k / ks.lo },
    rows: [['now_c', [A.now_c]], ['now_s', [A.now_s]], ['six', [A.now_c, A.now_s]], ['A', [A.A]], ['Ap', [A.Ap]], ['I1', [A.I1]], ['I2', [A.I2]]].map(([id, as]) => { const S = L.solve(as, U);
      return { col: id, known: knownRow(S), earthMax: as.every((x) => typeof x.Earth === 'number') ? Math.max(...as.map((x) => maxX(x, 'Earth'))) : null, marsMax: as.every((x) => typeof x.Mars === 'number') ? Math.max(...as.map((x) => maxX(x, 'Mars'))) : null }; }) }; mark('t4');
  /* 表 5 */
  const uV = B.uVOf(true, o), rows5 = Jq.t5.rows.filter((r) => ['a', 'b', 'cTideInf', 'cTideMean', 'cEg', 'dCommon3', 'dSixOpen'].includes(r.id)).map((r) => ({ id: r.id, name: r.name, uLo: r.uLo, uHi: r.uHi }));
  const colRows = t3.map((r) => ({ id: 'col_' + r.col, name: '入力の列 ' + r.col + ' —— 値の在る天体だけで出る区間(値の無い天体が条件を満たすとき)', uLo: r.known.lo, uHi: r.known.hi === null ? Infinity : r.known.hi }));
  for (const r of t3) if (r.lineCase) colRows.push({ id: 'line_' + r.col, name: '入力の列 ' + r.col + ' —— 水星を模型の線 0.003 に置いた端の照らし', uLo: r.lineCase.lo, uHi: r.lineCase.hi });
  const all = [...rows5, ...colRows].map((r) => ({ ...r, uHi: nz(r.uHi), coefLo: r.uLo / uV, coefHi: nz(r.uHi / uV) }));
  const ov = (x, y) => { const lo = Math.max(x.uLo, y.uLo), hi = Math.min(x.uHi === null ? Infinity : x.uHi, y.uHi === null ? Infinity : y.uHi); return lo <= hi ? { lo, hi: nz(hi), coefLo: lo / uV, coefHi: nz(hi / uV) } : null; };
  const pairs = colRows.flatMap((c) => rows5.map((r) => ({ x: c.id, y: r.id, ov: ov(all.find((q) => q.id === c.id), all.find((q) => q.id === r.id)) })));
  const t5 = { uV, uVJson: Jq.t5.uV, uVSame: near(uV, Jq.t5.uV), rows: all, pairs }; mark('t5');
  /* 表 6 */
  const UE = L.uncEnds();
  const t6 = ['I1', 'I2'].map((c) => { const io = c === 'I1' ? 'Io1' : 'Io2';
    const mk = (tag, e, m, mo, i) => { const as = { ...A[c], Earth: e, Mars: m, Moon: mo, Io: i }, S = L.solve([as], U), hg = S.syms.find((s) => s.sym === 'k_Mercury');
      return { tag, k: { Earth: e, Mars: m, Moon: mo, Io: i }, known: knownRow(S), mercuryLo: hg ? hg.lo : null, mercuryLoInsideLine: hg ? hg.lo < L.GIVEN.Mercury.k : null, venusLo: (S.syms.find((s) => s.sym === 'k_Venus') || {}).lo ?? null,
        jupiterHi: nz((S.syms.find((s) => s.sym === 'k_Jupiter') || {}).hi ?? null) }; };
    return { col: c, ends: [mk('狭い端(ロックしない側を上の端・ロックの側を下の端)', UE.Earth.hi, UE.Mars.hi, UE.Moon.lo, UE[io].lo), mk('広い端(ロックしない側を下の端・ロックの側を上の端)', UE.Earth.lo, UE.Mars.lo, UE.Moon.hi, UE[io].hi)],
      moonAlt: mk('月の推定解の幅(6.4 ± 1.5)の下の端・ほかは狭い端', UE.Earth.hi, UE.Mars.hi, UE.Moon.loAlt, UE[io].lo), unc: UE }; }); mark('t6');
  /* 表 7 */
  const t7 = {
    placed: ['自転の置き方 3(obs・sync・syncAbs —— 〔第353便zk〕)', 'ロックの状態(観測の事実として —— ある程度ロックをロックの側に)', '主の作り M・物差しの半径 = 観測の半径(〔第355便b〕)', 'いまの k₂/Q: 共通 0.01・固体 0.003・気体 1e-5(仮・未照合)', 'そろうの決め(ア): ' + L.DECL.matchRule, '周期の種類がそろうの決め(ア′): ' + L.DECL.matchRuleAp],
    given: Object.entries(L.GIVEN).map(([k, g]) => ({ key: k, k: g.k, kind: g.kind, kindLabel: L.KIND_LABEL[g.kind], mark: L.GIVEN_MARK, note: g.note })),
    watch: ['表 3 の (a)(値の在る天体だけの端)', '表 3 の (b)(値の無い天体の条件)', '表 3 の (c)(水星の条件と 0.003 の線)', '表 4(下の端を決める天体)'],
    unused: ['月・イオの値を水星・金星に流用しない', 'イオの 2 つの値の平均', '水星の < 0.003 を入力にしない', '気体の惑星の値(与えられた値に無い —— 自由な数)', '金星の値(与えられた値に無い —— 自由な数)'],
  }; mark('t7');
  const J = { pure, t1, t2, t3, t3d: d, t4, t5, t6, t7, timing: tm };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w360d-kqbody.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/from '\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}
export const readInputs = () => INPUTS.map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')));
export async function main() {
  const OUT = process.env.W360D_OUT ? (path.isAbsolute(process.env.W360D_OUT) ? process.env.W360D_OUT : path.join(ROOT, process.env.W360D_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第360便d kqbody(版 ' + HARNESS_VERSION + ')');
  const [Jq, Jb] = readInputs();
  let tm = null;
  const S = settleRun(() => { const R = runAll(Jq, Jb); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w360d-kqbody.mjs', target: TARGET,
    ruling: '原仮定者の指示(2026-11-25)「この結果を尊重する」・原仮定者の回答(2026-11-25)「推奨。ただし、必ず0.98 倍である必要は無い」・統括の検証項目 R538', provisional: true, provKeys: PROV_KEYS.slice(),
    provMark: '仮・未照合(閉包の〔第355便b〕の lib → 第353便zk の lib が仮の値の lib を import する —— 本器は値を読まない。いまの k₂/Q も仮の値・未照合)',
    givenValues: Object.entries(L.GIVEN).map(([k, g]) => ({ key: k, body: g.body || k, k: g.k, kind: g.kind, kindLabel: L.KIND_LABEL[g.kind], partner: g.partner, tide: g.tide, mark: L.GIVEN_MARK })),
    noValue: L.NO_VALUE.map((id) => ({ body: id, kind: 'none', kindLabel: L.KIND_LABEL.none })),
    decl: L.DECL, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...S.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第360便d', target: TARGET, code: codeClosure(), inputs: INPUTS.slice() }), {
    harnessVersion: HARNESS_VERSION, stage: 'kqbody', engine: 'Node(html を読まない —— 純関数の lib・〔第355便e〕〔第355便b〕の lib を呼ぶ)・1 プロセス', notClaim: NOT_CLAIM, recheck: S.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + S.meta.zeroed + '・不安定 ' + S.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (S.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) await main();
