// 第364便b(統括の検証項目 R555・AI_SPEC §447): 道具の直し —— 表を持つ器の門 gatesOf の t1 が、各行の入れ子の一覧(出典の並び)を「件数と型」でしか見ていなくて、
// 出典の 1 つが別の出典の写しに替わっても・鍵が知らない名に替わっても通る所を、「lib の与えられた値の表から引いた出典の鍵の全部を、ちょうど 1 回ずつ持つ」条件を足して塞いだ直しの、
// 検査(QA lint.gateInner364b・docs.gateInner364b)の本体 —— 純関数。呼び手(qa.mjs)が、器の module と正本の JSON とファイルの字を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 直した器と門の一覧(FIXED)と、足した条件の字(added —— 器の gatesOf の門 t1 の行に、同じ字で 1 回。行の前半は、直す前の行の字のまま —— 既存の条件を変えていないことを見る)。
// ② 変異の試し(正本の写しに当てる): 元のまま/行の中の 2 つめの出典を 1 つめの写しに/2 つめの鍵を知らない名に/出典の順を逆に/外側の末尾の行を先頭の写しに/出典が 1 件の行を空に。
//    検査そのものの変異: 足した条件を外した gatesOf の写し(器の gatesOf の字から added を外して作る)は、写しと知らない名と空の変異で通ってしまう(直す前の形を見分けられる)。
// ③ 同じ構造の器の洗い出しの表(SURVEY —— 第359便から後の、表を持つ器の門のうち、行の中にさらに一覧を持つ所)。
// ④ PHYSICS〔第364便b〕の位置と必須の語・AI_SPEC §447・post-merge の塊・書かない語。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';

export const DOC_LIB_VERSION = 'w364b-gateinner-lib-1';

// ① 直した器と門(器の版の字は上げていない —— 門の条件を足しただけで、正本の数の葉は変わらない)
export const FIXED = Object.freeze({
  'exp-w361h-kqio.mjs': Object.freeze({
    out: 'tests/out/kqio-361h.json', lib: 'lib-w361h-kqio.mjs', version: 'w361h-kqio-1',
    gates: Object.freeze(['pure', 't1', 't2']), gate: 't1', table: 't1', inner: 'io',
    pre: "    t1: J.t1.length === L.SCEN.length && J.t1.every((r) => r.io.length === 2 && r.io.every((g) => typeof g.mark === 'string' && typeof g.markAp === 'string')) && L.SCEN.every((s) => J.t1.filter((r) => r.scen === s).length === 1)",
    added: " && J.t1.every((r) => { const ks = Object.entries(L.givenOf('before')).filter(([k, g]) => (g.body || k) === 'Io').map(([k]) => k); return ks.length > 0 && r.io.length === ks.length && ks.every((k) => r.io.filter((g) => g.key === k).length === 1); })",
    source: '`L.givenOf(\'before\')`(〔第360便d〕の lib の与えられた値の表の写し)のうち、天体がイオの鍵',
    condJa: '表 1 の各行の出典の並び(`io`)が、`L.givenOf(\'before\')` のうち天体がイオの鍵(`Io1`・`Io2`)の全部を、ちょうど 1 回ずつ持つ(件数も、その数と同じ)',
  }),
  'exp-w360d-kqbody.mjs': Object.freeze({
    out: 'tests/out/kqbody-360d.json', lib: 'lib-w360d-kqbody.mjs', version: 'w360d-kqbody-1',
    gates: Object.freeze(['pure', 't1', 't2', 't3', 't4', 't5', 't6', 't7']), gate: 't1', table: 't1', inner: 'given',
    pre: '    t1: J.t1.length === 10 && J.t1.every((r) => r.given.every((g) => typeof g.mark === "string")) && J.t1.every((r) => r.need.periodS > 0) && L.DECL.bodies.every((id) => J.t1.filter((r) => r.id === id).length === 1)',
    added: ' && J.t1.every((r) => { const ks = Object.entries(L.GIVEN).filter(([k, g]) => (g.body || k) === r.id).map(([k]) => k); return r.given.length === ks.length && ks.every((k) => r.given.filter((g) => g.key === k).length === 1); })',
    source: '`L.GIVEN`(〔第360便d〕の lib の与えられた値の表)のうち、天体がその行の天体の鍵',
    condJa: '表 1 の各行の出典の並び(`given`)が、`L.GIVEN` のうち天体がその行の天体(`id`)の鍵の全部を、ちょうど 1 回ずつ持つ(件数も、その数と同じ —— 値の無い天体は 0 件)',
  }),
});
export const FIXED_GATES = Object.freeze(Object.entries(FIXED).map(([h, f]) => h + ':' + f.gate));

// ② 変異の試し
const clone = (x) => JSON.parse(JSON.stringify(x));
export const UNKNOWN_KEY = '__unknown_source__';
/** 変異の名 → 写しを作る関数(当てる行が無ければ null)。expect: 'pass' = 門が全部通る/'fail' = 直した門だけが落ちる。oldPass: 足した条件を外した写しが通るはずか。 */
export const OPS = Object.freeze([
  Object.freeze({ id: 'none', ja: '元のまま', expect: 'pass', oldPass: true, make: (J) => clone(J) }),
  Object.freeze({ id: 'innerCopy', ja: '各行の 2 つめの出典を 1 つめの写しに', expect: 'fail', oldPass: true, make: (J, f) => { const X = clone(J); let n = 0; for (const r of X[f.table]) if (r[f.inner].length >= 2) { r[f.inner][1] = clone(r[f.inner][0]); n++; } return n ? X : null; } }),
  Object.freeze({ id: 'innerKey', ja: '各行の 2 つめの出典の鍵だけを知らない名に', expect: 'fail', oldPass: true, make: (J, f) => { const X = clone(J); let n = 0; for (const r of X[f.table]) if (r[f.inner].length >= 2) { r[f.inner][1].key = UNKNOWN_KEY; n++; } return n ? X : null; } }),
  Object.freeze({ id: 'innerReverse', ja: '各行の出典の順を逆に', expect: 'pass', oldPass: true, make: (J, f) => { const X = clone(J); for (const r of X[f.table]) r[f.inner] = r[f.inner].slice().reverse(); return X; } }),
  Object.freeze({ id: 'outerCopy', ja: '外側の末尾の行を先頭の行の写しに', expect: 'fail', oldPass: false, make: (J, f) => { const X = clone(J), T = X[f.table]; if (T.length < 2) return null; T[T.length - 1] = clone(T[0]); return X; } }),
  Object.freeze({ id: 'innerEmpty', ja: '出典が 1 件の行を空に', expect: 'fail', oldPass: true, make: (J, f) => { const X = clone(J); let n = 0; for (const r of X[f.table]) if (r[f.inner].length === 1) { r[f.inner] = []; n++; } return n ? X : null; } }),
]);
/** 器の gatesOf の字から、足した条件を外した字(同じ字で 1 回在るときだけ —— 無ければ null)。 */
export function stripAdded(src, added) {
  const s = String(src || '');
  return s.split(added).length === 2 ? s.replace(added, '') : null;
}
/** 足した条件を外した gatesOf の写し(scope = { L, near } —— 器の gatesOf が読む名)。 */
export function oldGatesOf(fn, added, scope) {
  const s = stripAdded(fn && fn.toString(), added);
  if (s === null || !/^function gatesOf\(J\) \{/.test(s)) return null;
  return new Function('L', 'near', 'return (' + s + ');')(scope.L, scope.near);
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const onlyFails = (G, base, g) => !!G && G[g] === false && Object.keys(base).every((k) => k === g || G[k] === base[k]);
const allPass = (G) => !!G && Object.values(G).every(Boolean);
const safe = (fn, X) => { try { return fn(X); } catch (e) { return null; } };

/**
 * 変異の試し。M = { 'exp-…': { gatesOf, HARNESS_VERSION } }・J = { 'exp-…': 正本 }・S = { 'exp-…': { L, near } }。
 * @returns {{bad:string[], cases:string[], rows:Array}}  rows: { harness, op, applied, now, old }(now・old = 'pass' | 'fail' | 'other' | null)
 */
export function checkMutations(M, J, S) {
  const bad = [], cases = [], rows = [];
  for (const [h, f] of Object.entries(FIXED)) {
    const m = M[h], j = J[h];
    if (!m || typeof m.gatesOf !== 'function' || !j) { bad.push('② ' + h + ' の器か正本が読めない'); continue; }
    if (m.HARNESS_VERSION !== f.version) bad.push('② ' + h + ' の版の字が ' + f.version + ' でない(' + m.HARNESS_VERSION + ')');
    if (j.version !== f.version) bad.push('② ' + h + ' の正本の版が ' + f.version + ' でない(' + j.version + ')');
    const base = m.gatesOf(j);
    if (!same(Object.keys(base), f.gates)) bad.push('② ' + h + ' の門の名と数が一覧と違う(' + Object.keys(base).join(',') + ')');
    if (!allPass(base)) bad.push('② ' + h + ' のいまの正本で落ちる門が在る');
    if (!same(base, j.gates)) bad.push('② ' + h + ' の門が正本の gates と違う');
    const old = oldGatesOf(m.gatesOf, f.added, S[h] || {});
    if (!old) bad.push('② ' + h + ' の足した条件を外した写しが作れない(器の gatesOf の中に、足した条件の字が同じ字で 1 回無い)');
    const kind = (G) => (G === null ? null : allPass(G) ? 'pass' : onlyFails(G, base, f.gate) ? 'fail' : 'other');
    for (const op of OPS) {
      const X = op.make(j, f);
      if (!X) { rows.push({ harness: h, op: op.id, ja: op.ja, applied: false, now: null, old: null }); continue; }
      const now = kind(safe(m.gatesOf, X)), o = old ? kind(safe(old, X)) : null;
      rows.push({ harness: h, op: op.id, ja: op.ja, applied: true, now, old: o });
      if (now !== op.expect) bad.push('② ' + h + ' の ' + f.gate + ': 「' + op.ja + '」で、いまの門が ' + (op.expect === 'pass' ? '全部通る' : f.gate + ' だけが落ちる') + '形にならない(' + now + ')');
      if (old && (o === 'pass') !== op.oldPass) bad.push('② ' + h + ' の ' + f.gate + ': 「' + op.ja + '」で、足した条件を外した写しが' + (op.oldPass ? '通らない(検査の変異が空振り)' : '通ってしまう') + '(' + o + ')');
    }
    // 出典が 2 件以上の行が 1 つも無いと、写しと知らない名の変異が空振りする
    if (!rows.some((r) => r.harness === h && r.op === 'innerCopy' && r.applied)) bad.push('② ' + h + ': 出典が 2 件以上の行が無い(写しの変異が空振り)');
  }
  const ap = rows.filter((r) => r.applied), fx = ap.filter((r) => OPS.find((o) => o.id === r.op).expect === 'fail');
  cases.push(`② 器 ${Object.keys(FIXED).length} 本・直した門 ${FIXED_GATES.length}: 変異 ${ap.length} 種を当てた(当てる行の無い変異 ${rows.length - ap.length})—— 落ちるはずの ${fx.length} 種のうち ${fx.filter((r) => r.now === 'fail').length} 種で直した門だけが落ちる・通るはずの ${ap.length - fx.length} 種のうち ${ap.filter((r) => OPS.find((o) => o.id === r.op).expect === 'pass' && r.now === 'pass').length} 種で門が全部通る・足した条件を外した写しは ${ap.filter((r) => r.old === 'pass').length} 種で通る`);
  return { bad, cases, rows };
}

/** 器の字の照らし: gatesOf の門 t1 の行 = 直す前の行の字 + 足した条件 + ','・足した条件は器の中に 1 回・版の字の行が 1 行。T = { 'exp-…': 字 }。 */
export function checkHarnessText(T) {
  const bad = [], cases = [];
  let n = 0;
  for (const [h, f] of Object.entries(FIXED)) {
    const t = String(T[h] || ''), g = /^export function gatesOf\(J\) \{\n([\s\S]*?)\n\}\n/m.exec(t);
    if (!g) { bad.push('① ' + h + ' に gatesOf が無い'); continue; }
    const line = g[1].split('\n').find((l) => l.startsWith('    ' + f.gate + ': ')) || '';
    if (t.split(f.added).length !== 2) bad.push('① ' + h + ' の ' + f.gate + ' の足した条件が、器の中に同じ字で 1 回でない');
    else if (line !== f.pre + f.added + ',') bad.push('① ' + h + ' の門 ' + f.gate + ' の行が「直す前の行の字 + 足した条件」でない(既存の条件が変わったか、足した条件の場所が違う)');
    else n++;
    if (t.split("export const HARNESS_VERSION = '" + f.version + "';").length !== 2) bad.push('① ' + h + ' の版の字の行が ' + f.version + ' でない');
  }
  cases.push(`① 器 ${Object.keys(FIXED).length} 本の gatesOf の門 t1 の行が、直す前の行の字のまま + 足した条件 ${n}/${FIXED_GATES.length}(同じ字で 1 回)・版の字(変えない)${Object.values(FIXED).map((f) => f.version).join('・')}`);
  return { bad, cases };
}

// ③ 同じ構造の器の洗い出しの表(第359便から後の、表を持つ器の門のうち、行の中にさらに一覧を持つ所)。
//   status: '足した' = この便で条件を足した/'済み' = 前の便で網羅の条件が在る/'一覧なし' = 行ごとに変わる計算の結果か札の字で、lib から引ける定めた一覧が無い/'lib の門' = 門が器ではなく lib に在る(この便では足していない)
export const SURVEY = Object.freeze([
  ['exp-w361h-kqio.mjs', 't1[].io', '件数 2・印の型', '足した', '`L.givenOf(\'before\')` の天体がイオの鍵'],
  ['exp-w361h-kqio.mjs', 't2[].changed', '配列であること', '一覧なし', '入れる前から変わった天体(行ごとの計算の結果)'],
  ['exp-w360d-kqbody.mjs', 't1[].given', '印の型', '足した', '`L.GIVEN` の天体がその行の天体の鍵'],
  ['exp-w360d-kqbody.mjs', 't2[].rows', '件数 10・天体の網羅', '済み', '`L.DECL.bodies`(〔第362便d〕)'],
  ['exp-w360d-kqbody.mjs', 't3[].free', '各要素の aExt が正', '一覧なし', '列ごとの値の無い天体の記号(行の割り当てから出る計算の結果)'],
  ['exp-w360d-kqbody.mjs', 't6[].ends', '件数 2', '一覧なし', '端の札の字(lib の一覧は無い)'],
  ['exp-w360a-softgas.mjs', 'fits[].targets', '各要素の残差が閾の内', 'lib の門', '門は `tests/lib-w360a-softgas.mjs`(要素の鍵は温度 K)'],
  ['exp-w360a-softgas.mjs', 'B[].B', '件数 = TBM か TBH・各要素が有限', 'lib の門', '門は `tests/lib-w360a-softgas.mjs`(DECL.TBM・DECL.TBH)'],
  ['exp-w360a-softgas.mjs', 'BHM[].B', '件数 = TBHMmain か TBHMside・各要素が有限', 'lib の門', '門は `tests/lib-w360a-softgas.mjs`(DECL.TBHMmain・DECL.TBHMside)'],
  ['exp-w360a-softgas.mjs', 'eta[].pts', '件数 = eta.TK・各要素が有限', 'lib の門', '門は `tests/lib-w360a-softgas.mjs`(DECL.eta.TK)'],
  ['exp-w360e-softgasq.mjs', 'BHM[].rows', '件数 = TBHM・各要素が有限', 'lib の門', '門は `tests/lib-w360e-softgasq.mjs`(DECL.TBHM)'],
  ['exp-w361b-r96h2.mjs', 'curves.*.curves[].nb', '件数 2 以上・先頭 2 つが 1・残りが 0', 'lib の門', '門は `tests/lib-w361b-r96h2.mjs`(数の並び —— 名の鍵なし)'],
  ['exp-w361g-parah2.mjs', 'pp.*[].nb', '配列で件数 2 以上', 'lib の門', '門は `tests/lib-w361g-parah2.mjs`(数の並び —— 名の鍵なし)'],
].map((r) => Object.freeze({ harness: r[0], nest: r[1], cond: r[2], status: r[3], where: r[4] })));
export const SURVEY_COUNT = Object.freeze(SURVEY.reduce((a, r) => { a[r.status] = (a[r.status] || 0) + 1; return a; }, { '足した': 0, '済み': 0, '一覧なし': 0, 'lib の門': 0 }));
// 行の中に一覧を持つ門が無い器(第359便から後 —— 門が、表の行の数と形か、器の中の照らしの真偽だけ)
export const SURVEY_NONE = Object.freeze(['exp-w359a-gasline.mjs', 'exp-w359b-gasrule.mjs', 'exp-w359c-gyroadopt.mjs', 'exp-w359c-p3tables.mjs', 'exp-w359d-disksum.mjs', 'exp-w359e-pcols.mjs',
  'exp-w360b-thermorel.mjs', 'exp-w361a-r96he.mjs', 'exp-w361c-r96box.mjs', 'exp-w361e-wallforce.mjs']);
export function surveyTable() {
  return ['| 器 | 行の中の一覧 | いまの見方 | この便 | 一覧の出所・門の在りか |', '|---|---|---|---|---|']
    .concat(SURVEY.map((r) => `| \`${r.harness}\` | \`${r.nest}\` | ${r.cond} | ${r.status} | ${r.where} |`)).join('\n');
}
/** 直す前と後の、変異の表(Markdown —— 1 行 = 器 × 変異)。rowsNow = checkMutations の rows。足す前 = 足した条件を外した写し。 */
export function opsTable(rows) {
  const w = (k) => (k === null ? '(当てる行なし)' : k === 'pass' ? '通る' : k === 'fail' ? '`t1` が落ちる' : 'ほかの門も落ちる');
  return ['| 器 | 正本の写しに加えた操作 | 条件を足す前の `t1` | 条件を足した後の `t1` |', '|---|---|---|---|']
    .concat(rows.map((r) => `| \`${r.harness}\` | ${r.ja} | ${w(r.old)} | ${w(r.now)} |`)).join('\n');
}

// ④ 文書
export const SEC_HEAD = '\n〔第364便b — ';
export const IMPACT = '公開した数への影響は無い';
export const NO_BUMP = '器の版の字は上げていない(門の条件を足しただけで、正本の数の葉は変わらない)';
export const SURVEY_TEXT = `洗い出しの表 ${SURVEY.length} 件`;
export const SEC_WANT = Object.freeze(['R555', '**① 何が抜けていたか。**', '**② 足した条件。**', '**③ 変えていないもの。**', '**④ 正本の作り直し。**', '**⑤ 変異の表。**', '**⑥ 同じ構造の器の洗い出し。**', '**⑦ 守りの検査。**', '**⑧ 残る所。**',
  '〔第362便d〕', IMPACT, SURVEY_TEXT, '`tests/exp-w361h-kqio.mjs`', '`tests/exp-w360d-kqbody.mjs`', '`gatesOf`', ...Object.values(FIXED).map((f) => f.condJa), NO_BUMP,
  'Node 22', '`lint.gateInner364b`', '`docs.gateInner364b`', '`lint.gateCover362d`', '`tests/lib-w364b-gateinner.mjs`']);
export const A447_WANT = Object.freeze(['R555', 'lint.gateInner364b', 'docs.gateInner364b', 'tests/exp-w361h-kqio.mjs', 'tests/exp-w360d-kqbody.mjs', 'gatesOf', IMPACT, SURVEY_TEXT, NO_BUMP, 'SYSTEM_PROMPT には載せない']);
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
export function a447Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 447. 第364便b');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i + 1, j > i ? j : undefined);
}

/**
 * 文書の検査。F = { physics, spec, postmerge }・rows = checkMutations の rows(節の変異の表と照らす —— 無ければ表は見ない)。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkDocs(F, rows = null) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iP = ph.indexOf('\n〔第363便b — ');
  if (!(iS >= 0 && iP >= 0 && iP < iS)) bad.push('④ PHYSICS〔第364便b〕の位置(〔第363便b〕の後)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('④ 節の前の空行が 1 つでない');
  if (sec && /\n\n$/.test(sec)) bad.push('④ 節の後ろに空行');
  for (const w of SEC_WANT) if (sec.indexOf(w) < 0) bad.push('④ PHYSICS〔第364便b〕に「' + w.slice(0, 24) + '」が無い');
  if (sec && sec.indexOf(surveyTable()) < 0) bad.push('④ PHYSICS〔第364便b〕の洗い出しの表が lib の表と違う');
  if (sec && rows && sec.indexOf(opsTable(rows)) < 0) bad.push('④ PHYSICS〔第364便b〕の変異の表が、いまの器で作った表と違う');
  const A = a447Of(F.spec), s = String(F.spec || ''), a445 = s.indexOf('\n## 445. 第363便b'), a447 = s.indexOf('\n## 447. 第364便b');
  if (!(A && a445 >= 0 && a447 > a445)) bad.push('④ AI_SPEC §447(§445 の後)');
  for (const w of A447_WANT) if (A.indexOf(w) < 0) bad.push('④ AI_SPEC §447 に「' + w.slice(0, 24) + '」が無い');
  const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第364便b の塊(ここから)===='), p1 = pm.indexOf('# ==== 第364便b の塊(ここまで)===='), pb = pm.indexOf('# ==== 第363便b の塊(ここまで)====');
  if (!(pb >= 0 && p0 > pb && p1 > p0 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.gateInner364b docs\.gateInner364b"/.test(pm.slice(p0, p1)))) bad.push('④ post-merge に第364便b の塊(第363便b の塊の後・2 鍵)');
  const texts = [['PHYSICS〔第364便b〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §447', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const w of NOT_SAY.concat(NG)) if (tx.indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+/.test(tx)) bad.push('④ ' + nm + ' に報の番号か回答の番号');
  }
  cases.push('④ PHYSICS〔第364便b〕(〔第363便b〕の後・空行 1・必須の語 ' + SEC_WANT.length + '・洗い出しの表 ' + SURVEY.length + ' 行' + (rows ? '・変異の表 ' + rows.length + ' 行' : '') + ')・AI_SPEC §447(必須の語 ' + A447_WANT.length + ')・post-merge の塊・書かない語と禁句と番号(節・§447)');
  return { bad, cases };
}
