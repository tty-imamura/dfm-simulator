// 第367便c(統括の検証項目 R562・AI_SPEC §454): 道具の直し —— 門の網羅の検査の、2 つの抜けを塞いだ直しの、検査(QA lint.gateMut367c・docs.gateMut367c)の本体 —— 純関数。
// 呼び手(qa.mjs)が、器と lib の module・正本の JSON・ファイルの字を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 〔第362便d〕の足した条件(tests/lib-w362d-gatecover.mjs の FIXED.added —— 器の gatesOf の中に、同じ字で在ることを照らす)を、条件の 1 つごとに分けて(ATOMS)、
//    条件ごとに「その条件が見るはずの崩れ」(外側の末尾の行を先頭の行の写しに・行の鍵を知らない名に)を正本の写しに入れると、いまの門では**その門だけ**が落ち、
//    **その条件だけ**を外した gatesOf の写しでは門が全部通る、ことを見る(振る舞いの変異)。行の順を逆にした写しでは、門が全部通る。
//    字の照らし(tests/lib-w362d-gatecover.mjs の checkHarnessText)は、外さない —— この lib は、それを読むだけで、既存の口と字を変えない。
// ② 〔第360便a〕の lib tests/lib-w360a-softgas.mjs の門 5 行(fitHe・fitH —— 行の中の的・B・BHM —— 行の中の温度の点・eta —— 行の中の粘性の点)に足した、
//    「行の中の要素の温度(K)が、lib の宣言の温度の一覧(DECL.targets・DECL.TBM・DECL.TBH・DECL.TBHMmain・DECL.TBHMside・DECL.eta.TK)の全部を、ちょうど 1 回ずつ持つ」条件の、
//    字の照らし(門の行 = 足す前の行の字 + 足した条件)と、変異(写し・知らない温度・余分の要素 → その門だけが落ちる/順を逆に → 通る)。
// ③ PHYSICS〔第367便c〕の位置と必須の語と 2 つの表・AI_SPEC §454・post-merge の塊・書かない語。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';
import { FIXED as FIXED362D } from './lib-w362d-gatecover.mjs';

export const DOC_LIB_VERSION = 'w367c-gatemut-lib-1';

const clone = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const allPass = (G) => !!G && Object.values(G).every(Boolean);
const onlyFails = (G, base, g) => !!G && G[g] === false && Object.keys(base).every((k) => k === g || G[k] === base[k]);
const safe = (fn, X) => { try { return fn(X); } catch (e) { return null; } };
const kindOf = (G, base, g) => (G === null ? null : allPass(G) ? 'pass' : onlyFails(G, base, g) ? 'fail' : 'other');
export const UNKNOWN_NAME = '__unknown_key__';
export const UNKNOWN_K = -1;

/* ───────── ① 〔第362便d〕の足した条件を、条件の 1 つごとに ───────── */
// atom: 足した条件の字の 1 片(並べてつなぐと FIXED.added の字と同じ)。崩れ: copy = 外側の末尾の行を先頭の行の写しに(inner が在れば、先頭の行の中の表の末尾を、その先頭の写しに)/
//   key = 行の鍵(field)を知らない名に(pick で選んだ行 —— 既定は外側の末尾の行・inner が在れば先頭の行の中の表の末尾)。
export const ATOMS = Object.freeze([
  Object.freeze({ id: 'kqio.t1', harness: 'exp-w361h-kqio.mjs', gate: 't1', table: 't1', inner: null, field: 'scen',
    atom: ' && L.SCEN.every((s) => J.t1.filter((r) => r.scen === s).length === 1)', ja: '表 1 の行の筋書き(`scen`)が `L.SCEN` の全部を、ちょうど 1 回ずつ' }),
  Object.freeze({ id: 'kqio.t2', harness: 'exp-w361h-kqio.mjs', gate: 't2', table: 't2', inner: null, field: 'col',
    atom: ' && L.COLS.every((c) => L.SCEN.every((s) => J.t2.filter((r) => r.col === c && r.scen === s).length === 1))', ja: '表 2 の行の(列・筋書き)の組が `L.COLS` × `L.SCEN` の全部を、ちょうど 1 回ずつ' }),
  Object.freeze({ id: 'kqbody.t1', harness: 'exp-w360d-kqbody.mjs', gate: 't1', table: 't1', inner: null, field: 'id', pickEmpty: 'given',
    atom: ' && L.DECL.bodies.every((id) => J.t1.filter((r) => r.id === id).length === 1)', ja: '表 1 の行の天体(`id`)が `L.DECL.bodies` の全部を、ちょうど 1 回ずつ' }),
  Object.freeze({ id: 'kqbody.t2.combo', harness: 'exp-w360d-kqbody.mjs', gate: 't2', table: 't2', inner: null, field: 'col',
    atom: ' && L.DECL.cols.every((c) => L.DECL.modes.every((m) => J.t2.filter((r) => r.col === c && r.mode === m).length === 1))', ja: '表 2 の行の(列・置き方)の組が `L.DECL.cols` × `L.DECL.modes` の全部を、ちょうど 1 回ずつ' }),
  Object.freeze({ id: 'kqbody.t2.rows', harness: 'exp-w360d-kqbody.mjs', gate: 't2', table: 't2', inner: 'rows', field: 'id',
    atom: ' && J.t2.every((r) => L.DECL.bodies.every((id) => r.rows.filter((q) => q.id === id).length === 1))', ja: '表 2 の各行の中の天体(`id`)が `L.DECL.bodies` の全部を、ちょうど 1 回ずつ' }),
]);
export const ATOM_OPS = Object.freeze([
  Object.freeze({ id: 'copy', ja: '末尾の行を先頭の行の写しに', expect: 'fail', strippedPass: true }),
  Object.freeze({ id: 'key', ja: '行の鍵を知らない名に', expect: 'fail', strippedPass: true }),
]);
/** 崩れを入れた写し(当てる行が無ければ null)。 */
export function atomMutate(J, a, op) {
  const X = clone(J), T = X[a.table];
  if (!Array.isArray(T) || T.length < 2) return null;
  if (a.inner) {
    const R = T[0][a.inner];
    if (!Array.isArray(R) || R.length < 2) return null;
    if (op === 'copy') R[R.length - 1] = clone(R[0]); else R[R.length - 1][a.field] = UNKNOWN_NAME;
    return X;
  }
  if (op === 'copy') { T[T.length - 1] = clone(T[0]); return X; }
  // key: 既定は末尾の行。pickEmpty が在れば、その欄が空の行のうち末尾(行の鍵に結び付いた別の網羅の条件を巻き込まない行)
  let i = T.length - 1;
  if (a.pickEmpty) { i = -1; for (let k = T.length - 1; k >= 0; k--) if (Array.isArray(T[k][a.pickEmpty]) && T[k][a.pickEmpty].length === 0) { i = k; break; } }
  if (i < 0) return null;
  T[i][a.field] = UNKNOWN_NAME;
  return X;
}
/** gatesOf の字から、字の片 pieces を外した写し(どれも同じ字で 1 回ずつ在るときだけ —— 無ければ null)。scope の名を引数に取る。 */
export function stripGates(fn, pieces, names, values) {
  let s = String(fn && fn.toString() || '');
  for (const p of pieces) { if (s.split(p).length !== 2) return null; s = s.replace(p, ''); }
  if (!/^function gatesOf\(J\) \{/.test(s)) return null;
  return new Function(...names, 'return (' + s + ');')(...values);
}
/** 条件の片をつなぐと、〔第362便d〕の FIXED.added の字と同じか(器と門ごと)。 */
export function checkAtomsCover(fixed = FIXED362D, atoms = ATOMS) {
  const bad = [], cases = [];
  let n = 0;
  for (const [h, f] of Object.entries(fixed)) for (const [g, s] of Object.entries(f.added)) {
    const joined = atoms.filter((a) => a.harness === h && a.gate === g).map((a) => a.atom).join('');
    if (joined !== s) bad.push('① ' + h + ' の ' + g + ': 条件の片をつないだ字が、〔第362便d〕の足した条件の字と違う');
    else n++;
  }
  const known = new Set(Object.entries(fixed).flatMap(([h, f]) => Object.keys(f.added).map((g) => h + ':' + g)));
  for (const a of atoms) if (!known.has(a.harness + ':' + a.gate)) bad.push('① 条件の片 ' + a.id + ' の門が、〔第362便d〕の一覧に無い');
  cases.push(`① 〔第362便d〕の足した条件 ${n}/${known.size} 門を、条件の片 ${atoms.length} に分けた(つなぐと同じ字)`);
  return { bad, cases };
}
/**
 * 条件ごとの振る舞いの変異。M = { 'exp-…': { gatesOf } }・J = { 'exp-…': 正本 }・S = { 'exp-…': { L, near } }。
 * @returns {{bad:string[], cases:string[], rows:Array}}  rows: { id, harness, gate, op, ja, applied, now, stripped }
 */
export function checkAtomMutations(M, J, S) {
  const bad = [], cases = [], rows = [];
  for (const a of ATOMS) {
    const m = M[a.harness], j = J[a.harness], sc = S[a.harness] || {};
    if (!m || typeof m.gatesOf !== 'function' || !j) { bad.push('① ' + a.harness + ' の器か正本が読めない'); continue; }
    const base = m.gatesOf(j);
    if (!allPass(base)) { bad.push('① ' + a.harness + ' のいまの正本で落ちる門が在る'); continue; }
    const st = stripGates(m.gatesOf, [a.atom], ['L', 'near'], [sc.L, sc.near]);
    if (!st) bad.push('① ' + a.id + ': その条件だけを外した写しが作れない(器の gatesOf の中に、条件の片が同じ字で 1 回無い)');
    else if (!same(safe(st, j), base)) bad.push('① ' + a.id + ': その条件だけを外した写しが、いまの正本で、いまの門と違う');
    for (const op of ATOM_OPS) {
      const X = atomMutate(j, a, op.id);
      if (!X) { rows.push({ id: a.id, harness: a.harness, gate: a.gate, op: op.id, ja: op.ja, applied: false, now: null, stripped: null }); bad.push('① ' + a.id + ': 「' + op.ja + '」を当てる行が無い(変異が空振り)'); continue; }
      const now = kindOf(safe(m.gatesOf, X), base, a.gate), sp = st ? kindOf(safe(st, X), base, a.gate) : null;
      rows.push({ id: a.id, harness: a.harness, gate: a.gate, op: op.id, ja: op.ja, applied: true, now, stripped: sp });
      if (now !== op.expect) bad.push('① ' + a.id + ': 「' + op.ja + '」で、いまの門が ' + a.gate + ' だけが落ちる形にならない(' + now + ')');
      if (st && (sp === 'pass') !== op.strippedPass) bad.push('① ' + a.id + ': 「' + op.ja + '」で、その条件だけを外した写しが通らない(この条件の変異が、ほかの条件で捕まる —— 条件ごとの変異に成っていない)(' + sp + ')');
    }
  }
  // 行の順を逆に(外側と、行の中の表): 門が全部通る
  for (const h of [...new Set(ATOMS.map((a) => a.harness))]) {
    const m = M[h], j = J[h];
    if (!m || !j) continue;
    const X = clone(j);
    for (const a of ATOMS.filter((q) => q.harness === h)) { X[a.table] = X[a.table].slice().reverse(); if (a.inner) for (const r of X[a.table]) r[a.inner] = r[a.inner].slice().reverse(); }
    const G = safe(m.gatesOf, X), ok = allPass(G);
    rows.push({ id: h.replace(/^exp-|\.mjs$/g, ''), harness: h, gate: '(全部)', op: 'reverse', ja: '行の順を逆に', applied: true, now: ok ? 'pass' : 'other', stripped: null });
    if (!ok) bad.push('① ' + h + ': 行の順を逆にすると落ちる門が在る(' + JSON.stringify(G) + ')');
  }
  const ap = rows.filter((r) => r.applied && r.op !== 'reverse'), rv = rows.filter((r) => r.op === 'reverse');
  cases.push(`① 条件の片 ${ATOMS.length}: 崩れ ${ap.length} 種のうち ${ap.filter((r) => r.now === 'fail').length} 種で、その門だけが落ちる・その条件だけを外した写しは ${ap.filter((r) => r.stripped === 'pass').length} 種で通る・行の順を逆にした ${rv.length} 種のうち ${rv.filter((r) => r.now === 'pass').length} 種で門が全部通る`);
  return { bad, cases, rows };
}

/* ───────── ② 〔第360便a〕の lib の門 5 行 ───────── */
export const SOFT_LIB = 'lib-w360a-softgas.mjs';
export const SOFT_OUT = 'tests/out/softgas-360a.json';
export const SOFT_VERSION = 'w360a-softgas-1';
export const SOFT_LIB_VERSION = 'w360a-softgas-lib-1';
export const SOFT_REL = 'const rel = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300);';
// sel: 外側の行のうち、その門が見る行・list: 行に当てる宣言の温度の一覧(lib の DECL から読む)・extraOld: 余分の要素を足した写しで、足す前の門が通るか(件数を見ていない門だけ通る)
export const SOFT = Object.freeze({
  fitHe: Object.freeze({ table: 'fits', inner: 'targets', sel: (r) => r.kind === 'M', list: (D) => D.targets.M.map((q) => q[0]), listJa: '`DECL.targets.M` の温度', extraOld: true,
    pre: '    fitHe: fM.length === DECL.nuList.length && fM.every((f) => f.targets.every((t) => Math.abs(t.resid) <= 1e-9))',
    added: ' && fM.every((f) => f.targets.length === DECL.targets.M.length && DECL.targets.M.every(([K]) => f.targets.filter((t) => t.K === K).length === 1))',
    condJa: 'ヘリウムの当て直しの各行の的(`targets`)が、`DECL.targets.M` の温度の全部を、ちょうど 1 回ずつ持つ(件数も、その数と同じ)' }),
  fitH: Object.freeze({ table: 'fits', inner: 'targets', sel: (r) => r.kind === 'H', list: (D) => D.targets.H.map((q) => q[0]), listJa: '`DECL.targets.H` の温度', extraOld: true,
    pre: '    fitH: fH.length === DECL.nuList.length && fH.every((f) => f.targets.every((t) => Math.abs(t.B - t.want) <= t.err && t.err > 0))',
    added: ' && fH.every((f) => f.targets.length === DECL.targets.H.length && DECL.targets.H.every(([K]) => f.targets.filter((t) => t.K === K).length === 1))',
    condJa: '水素の当て直しの各行の的(`targets`)が、`DECL.targets.H` の温度の全部を、ちょうど 1 回ずつ持つ(件数も、その数と同じ)' }),
  B: Object.freeze({ table: 'B', inner: 'B', sel: () => true, list: (D, r) => (r.kind === 'M' ? D.TBM : D.TBH), listJa: '`DECL.TBM`(ヘリウム)か `DECL.TBH`(水素)', extraOld: false,
    pre: "    B: J.B.length === nF && J.B.every((b) => b.B.length === (b.kind === 'M' ? DECL.TBM.length : DECL.TBH.length) && b.B.every((q) => Number.isFinite(q.B))) && J.B.filter((b) => b.kind === 'M' || DECL.TzeroH.includes(b.nu)).every((b) => Number.isFinite(b.Tzero))",
    added: " && J.B.every((b) => (b.kind === 'M' ? DECL.TBM : DECL.TBH).every((K) => b.B.filter((q) => q.K === K).length === 1))",
    condJa: '押しの外れの各行の温度の点(`B`)が、`DECL.TBM`(ヘリウム)か `DECL.TBH`(水素)の全部を、ちょうど 1 回ずつ持つ' }),
  BHM: Object.freeze({ table: 'BHM', inner: 'B', sel: () => true, list: (D, r) => (r.nu === D.nuMain ? D.TBHMmain : D.TBHMside), listJa: '`DECL.TBHMmain`(主の冪)か `DECL.TBHMside`(隣の冪)', extraOld: false,
    pre: '    BHM: J.BHM.length === DECL.nuList.length * DECL.rules.length && J.BHM.every((h) => h.B.length === (h.nu === DECL.nuMain ? DECL.TBHMmain.length : DECL.TBHMside.length) && h.B.every((q) => Number.isFinite(q.B)))',
    added: ' && J.BHM.every((h) => (h.nu === DECL.nuMain ? DECL.TBHMmain : DECL.TBHMside).every((K) => h.B.filter((q) => q.K === K).length === 1))',
    condJa: '違う種の対の各行の温度の点(`B`)が、`DECL.TBHMmain`(主の冪)か `DECL.TBHMside`(隣の冪)の全部を、ちょうど 1 回ずつ持つ' }),
  eta: Object.freeze({ table: 'eta', inner: 'pts', sel: () => true, list: (D) => D.eta.TK, listJa: '`DECL.eta.TK`', extraOld: false,
    pre: '    eta: J.eta.length === DECL.nuList.length && J.eta.every((q) => q.pts.length === DECL.eta.TK.length && q.pts.every((p) => Number.isFinite(p.eta) && p.nGuard === 0) && Number.isFinite(q.slope) && q.rDe.n === DECL.eta.rDeSeeds.length && q.rDe.seeds.every((s) => s.nGuard === 0))',
    added: ' && J.eta.every((q) => DECL.eta.TK.every((K) => q.pts.filter((p) => p.K === K).length === 1))',
    condJa: '粘性の各行の点(`pts`)が、`DECL.eta.TK` の温度の全部を、ちょうど 1 回ずつ持つ' }),
});
export const SOFT_GATES = Object.freeze(Object.keys(SOFT));
export const SOFT_ALL_GATES = Object.freeze(['pure', 'fitHe', 'fitH', 'inRange', 'main', 'B', 'BHM', 'eta']);
// 変異(当てる行 = その門が見る外側の行のうち、行の中の要素が 2 つ以上の行の全部)
export const SOFT_OPS = Object.freeze([
  Object.freeze({ id: 'none', ja: '元のまま', expect: 'pass', make: (rows) => rows }),
  Object.freeze({ id: 'innerCopy', ja: '各行の 2 つめの要素を 1 つめの写しに', expect: 'fail', make: (rows, s) => { for (const r of rows) r[s.inner][1] = clone(r[s.inner][0]); return rows; } }),
  Object.freeze({ id: 'innerKey', ja: '各行の 2 つめの要素の温度を、一覧に無い温度に', expect: 'fail', make: (rows, s) => { for (const r of rows) r[s.inner][1].K = UNKNOWN_K; return rows; } }),
  Object.freeze({ id: 'innerExtra', ja: '各行の末尾に、一覧に無い温度の要素を足す', expect: 'fail', make: (rows, s) => { for (const r of rows) r[s.inner].push(Object.assign(clone(r[s.inner][0]), { K: UNKNOWN_K })); return rows; } }),
  Object.freeze({ id: 'innerReverse', ja: '各行の要素の順を逆に', expect: 'pass', make: (rows, s) => { for (const r of rows) r[s.inner] = r[s.inner].slice().reverse(); return rows; } }),
]);
/** 足す前の門の結果の期待(足した条件を外した写し): 写し・知らない温度・逆順は通る/余分の要素は、件数を見ている門だけ落ちる。 */
export const softOldExpect = (g, op) => (op === 'innerExtra' ? (SOFT[g].extraOld ? 'pass' : 'fail') : 'pass');
/** 足した条件を外した lib の gatesOf の写し(lib の gatesOf が読む名 DECL・MAIN・N_PURE と rel —— rel は lib の字と同じ式)。 */
export function softOldGatesOf(Ls, gates = SOFT_GATES) {
  const rel = new Function('return (' + SOFT_REL.replace(/^const rel = /, '').replace(/;$/, '') + ');')();
  return stripGates(Ls.gatesOf, gates.map((g) => SOFT[g].added), ['DECL', 'MAIN', 'N_PURE', 'rel'], [Ls.DECL, Ls.MAIN, Ls.N_PURE, rel]);
}
/** 宣言の温度の一覧が、どれも重なりなく、正本の行に当てる一覧として読めるか。 */
function declLists(D) {
  return [['targets.M', D.targets.M.map((q) => q[0])], ['targets.H', D.targets.H.map((q) => q[0])], ['TBM', D.TBM], ['TBH', D.TBH], ['TBHMmain', D.TBHMmain], ['TBHMside', D.TBHMside], ['eta.TK', D.eta.TK]];
}
/**
 * lib の門 5 行の変異。Ls = lib の module・J = 正本・old = 足した条件を外した写し(無ければ作る)。
 * @returns {{bad:string[], cases:string[], rows:Array}}  rows: { gate, op, ja, applied, nRows, now, old }
 */
export function checkSoftMutations(Ls, J, old = undefined) {
  const bad = [], cases = [], rows = [];
  if (!Ls || typeof Ls.gatesOf !== 'function' || !J) return { bad: ['② lib か正本が読めない'], cases, rows };
  if (Ls.LIB_VERSION !== SOFT_LIB_VERSION) bad.push('② lib の版の字が ' + SOFT_LIB_VERSION + ' でない(' + Ls.LIB_VERSION + ')');
  if (J.version !== SOFT_VERSION || J.libVersion !== SOFT_LIB_VERSION) bad.push('② 正本の版が ' + SOFT_VERSION + '・' + SOFT_LIB_VERSION + ' でない');
  for (const [nm, l] of declLists(Ls.DECL)) if (!(Array.isArray(l) && l.length >= 2 && new Set(l).size === l.length && l.every(Number.isFinite) && !l.includes(UNKNOWN_K))) bad.push('② 宣言の温度の一覧 ' + nm + ' が、重なりの無い 2 つ以上の有限の数でない(か、知らない温度の印と重なる)');
  const base = Ls.gatesOf(J);
  if (!same(Object.keys(base), SOFT_ALL_GATES)) bad.push('② lib の門の名と数が一覧と違う(' + Object.keys(base).join(',') + ')');
  if (!allPass(base)) bad.push('② いまの正本で落ちる門が在る');
  if (!same(base, J.gates)) bad.push('② 門が正本の gates と違う');
  // 正本の行の中の要素の温度が、宣言の一覧と同じ集まり(いまの正本で 0 件の外れ)
  let nIn = 0;
  for (const [g, s] of Object.entries(SOFT)) for (const r of J[s.table].filter(s.sel)) { nIn++; const ks = r[s.inner].map((q) => q.K).slice().sort((a, b) => a - b), want = s.list(Ls.DECL, r).slice().sort((a, b) => a - b); if (!same(ks, want)) bad.push('② 正本の ' + s.table + ' の行(' + g + ')の要素の温度が、' + s.listJa + ' と違う'); }
  const O = old === undefined ? softOldGatesOf(Ls) : old;
  if (!O) bad.push('② 足した条件を外した写しが作れない(lib の gatesOf の中に、足した条件の字が同じ字で 1 回ずつ無い)');
  else if (!same(safe(O, J), base)) bad.push('② 足した条件を外した写しが、いまの正本で、いまの門と違う');
  for (const [g, s] of Object.entries(SOFT)) {
    for (const op of SOFT_OPS) {
      const X = clone(J), tgt = X[s.table].filter(s.sel).filter((r) => Array.isArray(r[s.inner]) && r[s.inner].length >= 2);
      if (!tgt.length) { rows.push({ gate: g, op: op.id, ja: op.ja, applied: false, nRows: 0, now: null, old: null }); bad.push('② ' + g + ': 要素が 2 つ以上の行が無い(変異が空振り)'); continue; }
      op.make(tgt, s);
      const now = kindOf(safe(Ls.gatesOf, X), base, g), o = O ? kindOf(safe(O, X), base, g) : null;
      rows.push({ gate: g, op: op.id, ja: op.ja, applied: true, nRows: tgt.length, now, old: o });
      if (now !== op.expect) bad.push('② ' + g + ': 「' + op.ja + '」で、いまの門が ' + (op.expect === 'pass' ? '全部通る' : g + ' だけが落ちる') + '形にならない(' + now + ')');
      if (O && o !== softOldExpect(g, op.id)) bad.push('② ' + g + ': 「' + op.ja + '」で、足した条件を外した写しが ' + softOldExpect(g, op.id) + ' でない(' + o + ')');
    }
  }
  const ap = rows.filter((r) => r.applied), fx = ap.filter((r) => SOFT_OPS.find((q) => q.id === r.op).expect === 'fail');
  cases.push(`② lib の門 ${SOFT_GATES.length} 行(${SOFT_GATES.join('・')})・正本の行 ${nIn} の要素の温度が宣言の一覧と同じ集まり: 変異 ${ap.length} 種 —— 落ちるはずの ${fx.length} 種のうち ${fx.filter((r) => r.now === 'fail').length} 種でその門だけが落ちる・通るはずの ${ap.length - fx.length} 種のうち ${ap.filter((r) => SOFT_OPS.find((q) => q.id === r.op).expect === 'pass' && r.now === 'pass').length} 種で門が全部通る・足した条件を外した写しは ${ap.filter((r) => r.old === 'pass').length} 種で通る`);
  return { bad, cases, rows };
}
/** lib の字の照らし: gatesOf の門の行 = 足す前の行の字 + 足した条件 + ','・足した条件は lib の中に 1 回・rel の行が 1 行・版の字の行が 1 行。 */
export function checkSoftText(t) {
  const bad = [], cases = [];
  const s = String(t || ''), g = /^export function gatesOf\(J\) \{\n([\s\S]*?)\n\}/m.exec(s);
  if (!g) return { bad: ['② lib に gatesOf が無い'], cases };
  let n = 0;
  for (const [k, f] of Object.entries(SOFT)) {
    const line = g[1].split('\n').find((l) => l.startsWith('    ' + k + ': ')) || '';
    if (s.split(f.added).length !== 2) bad.push('② lib の門 ' + k + ' の足した条件が、lib の中に同じ字で 1 回でない');
    else if (line !== f.pre + f.added + ',') bad.push('② lib の門 ' + k + ' の行が「足す前の行の字 + 足した条件」でない(既存の条件が変わったか、足した条件の場所が違う)');
    else n++;
  }
  if (s.split('\n' + SOFT_REL + '\n').length !== 2) bad.push('② lib の rel の行が、足した条件を外した写しの式と違う');
  if (s.split("export const LIB_VERSION = '" + SOFT_LIB_VERSION + "';").length !== 2) bad.push('② lib の版の字の行が ' + SOFT_LIB_VERSION + ' でない');
  cases.push(`② lib の門 ${n}/${SOFT_GATES.length} 行が、足す前の行の字のまま + 足した条件(同じ字で 1 回)・rel の行・版の字(変えない)${SOFT_LIB_VERSION}`);
  return { bad, cases };
}

/* ───────── 表 ───────── */
const w = (k, g) => (k === null ? '(当てる行なし)' : k === 'pass' ? '通る' : k === 'fail' ? '`' + g + '` が落ちる' : 'ほかの門も落ちる');
/** ① の表: 条件の片 × 崩れ(字の照らしだけの前 = その条件だけを外した写し)。 */
export function atomTable(rows) {
  return ['| 器 | 条件 | 正本の写しに加えた崩れ | その条件だけを外した門 | いまの門 |', '|---|---|---|---|---|']
    .concat(rows.map((r) => { const a = ATOMS.find((q) => q.id === r.id); return `| \`${r.harness}\` | ${a ? a.ja : '(全部の条件)'} | ${r.ja} | ${r.stripped === null && r.op === 'reverse' ? '—' : w(r.stripped, r.gate)} | ${r.op === 'reverse' ? (r.now === 'pass' ? '通る' : '落ちる') : w(r.now, r.gate)} |`; })).join('\n');
}
/** ② の表: lib の門 × 変異(足す前 = 足した条件を外した写し)。 */
export function softTable(rows) {
  return ['| lib の門 | 正本の写しに加えた操作 | 当てた行 | 条件を足す前 | 条件を足した後 |', '|---|---|---|---|---|']
    .concat(rows.map((r) => `| \`${r.gate}\` | ${r.ja} | ${r.nRows} | ${w(r.old, r.gate)} | ${w(r.now, r.gate)} |`)).join('\n');
}

/* ───────── ③ 文書 ───────── */
export const SEC_HEAD = '\n〔第367便c — ';
export const IMPACT = '公開した数への影響は無い';
export const SAME_LEAVES = '正本の数の葉は、前と同じ';
export const LEFT = Object.freeze(['`tests/lib-w360e-softgasq.mjs`', '`tests/lib-w361b-r96h2.mjs`', '`tests/lib-w361g-parah2.mjs`']);
export const SEC_WANT = Object.freeze(['R562', '**① 何が抜けていたか。**', '**② 足した変異(条件ごと)。**', '**③ lib の門に足した条件。**', '**④ 変えていないもの。**', '**⑤ 正本の作り直し。**', '**⑥ 直す前と後の表。**', '**⑦ 守りの検査。**', '**⑧ 残る所。**',
  '〔第362便d〕', '〔第364便b〕', '〔第360便a〕', IMPACT, SAME_LEAVES, '`tests/lib-w360a-softgas.mjs`', '`tests/lib-w362d-gatecover.mjs`', '`gatesOf`', 'softgas-360a', ...Object.values(SOFT).map((f) => f.condJa), ...LEFT,
  '原仮定者の指示(2026-12-04)', 'Node 22', '`lint.gateMut367c`', '`docs.gateMut367c`', '`lint.gateCover362d`', '`lint.gateInner364b`', '`tests/lib-w367c-gatemut.mjs`']);
export const A454_WANT = Object.freeze(['R562', 'lint.gateMut367c', 'docs.gateMut367c', 'tests/lib-w360a-softgas.mjs', 'tests/lib-w362d-gatecover.mjs', 'gatesOf', IMPACT, SAME_LEAVES, 'SYSTEM_PROMPT には載せない']);
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
export function a454Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 454. 第367便c');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i + 1, j > i ? j : undefined);
}
/**
 * 文書の検査。F = { physics, spec, postmerge }・atomRows・softRows = 変異の rows(節の表と照らす —— 無ければ表は見ない)。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkDocs(F, atomRows = null, softRows = null) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iP = ph.indexOf('\n〔第365便d — '), iT = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iP >= 0 && iP < iS && iT > iS)) bad.push('③ PHYSICS〔第367便c〕の位置(〔第365便d〕の後・〔第328便 — 統括〕の前)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('③ 節の前の空行が 1 つでない');
  if (sec && /\n\n$/.test(sec)) bad.push('③ 節の後ろに空行');
  for (const x of SEC_WANT) if (sec.indexOf(x) < 0) bad.push('③ PHYSICS〔第367便c〕に「' + x.slice(0, 24) + '」が無い');
  if (sec && atomRows && sec.indexOf(atomTable(atomRows)) < 0) bad.push('③ PHYSICS〔第367便c〕の条件ごとの変異の表が、いまの器で作った表と違う');
  if (sec && softRows && sec.indexOf(softTable(softRows)) < 0) bad.push('③ PHYSICS〔第367便c〕の lib の門の変異の表が、いまの lib で作った表と違う');
  const A = a454Of(F.spec), s = String(F.spec || ''), a451 = s.indexOf('\n## 451. 第365便d'), a454 = s.indexOf('\n## 454. 第367便c');
  if (!(A && a451 >= 0 && a454 > a451)) bad.push('③ AI_SPEC §454(§451 の後)');
  for (const x of A454_WANT) if (A.indexOf(x) < 0) bad.push('③ AI_SPEC §454 に「' + x.slice(0, 24) + '」が無い');
  const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第367便c の塊(ここから)===='), p1 = pm.indexOf('# ==== 第367便c の塊(ここまで)===='), pd = pm.indexOf('# ==== 第365便d の塊(ここまで)===='), pw = pm.indexOf('WAVE_IDS="${POST_MERGE_WAVE_IDS-');
  if (!(pd >= 0 && p0 > pd && p1 > p0 && pw > p1 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.gateMut367c docs\.gateMut367c"/.test(pm.slice(p0, p1)))) bad.push('③ post-merge に第367便c の塊(第365便d の塊の後・WAVE_IDS の行の前・2 鍵)');
  const texts = [['PHYSICS〔第367便c〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §454', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const x of NOT_SAY.concat(NG)) if (tx.indexOf(x) >= 0) bad.push('③ ' + nm + ' に書かない語か禁句(' + x.length + ' 字)');
    if (/第\d+報|\bAN\d+|BL-\d+/.test(tx)) bad.push('③ ' + nm + ' に報の番号か回答の番号か宿題の番号');
  }
  cases.push('③ PHYSICS〔第367便c〕(〔第365便d〕の後・空行 1・必須の語 ' + SEC_WANT.length + (atomRows ? '・条件ごとの変異の表 ' + atomRows.length + ' 行' : '') + (softRows ? '・lib の門の変異の表 ' + softRows.length + ' 行' : '') + ')・AI_SPEC §454(必須の語 ' + A454_WANT.length + ')・post-merge の塊・書かない語と禁句と番号(節・§454)');
  return { bad, cases };
}
