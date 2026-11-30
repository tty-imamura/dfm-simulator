// 第362便d(統括の検証項目 R551・AI_SPEC §443): 道具の直し —— 表を持つ器の門 gatesOf が「行の数と行の形」だけを見ていて、表の行が 1 つ、別の行の写しに替わっても通る所を、
// 「決まった一覧の全部を、ちょうど 1 回ずつ持つ」条件を足して塞いだ直しの、検査(QA lint.gateCover362d・docs.gateCover362d)の本体 —— 純関数。
// 呼び手(qa.mjs)が、器の module と正本の JSON とファイルの字を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 直した器と門の一覧(FIXED)と、足した条件の字(ADDED —— 器の gatesOf の中に、同じ字で 1 回ずつ在る)。
// ② 変異の試し: 表の末尾の行を、先頭の行の写しに替える → 直した門だけが落ちる(ほかの門は、いまの正本と同じ)/行の順を逆にする → 門は全部通る。
//    検査そのものの変異: 足した条件を外した gatesOf の写し(器の gatesOf の字から ADDED を外して作る)に、写しに替えた表を渡す → 通ってしまう(直しの前の形を見分けられる)。
// ③ ほかの器の調べの表(SURVEY —— 直さない。標準の形の器の門のうち「行の数 + 行の形」だけを見て、行を名指ししていない門)。
// ④ PHYSICS〔第362便d〕の位置と必須の語・AI_SPEC §443・post-merge の塊・書かない語。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';

export const DOC_LIB_VERSION = 'w362d-gatecover-lib-1';

// ① 直した器と門(器の版の字は上げていない(前の便の同じ種の直しと同じ —— 門の条件を足しただけで、正本の数の葉は変わらない)—— version は、変えない版の字。器と正本の版が、この字のままであることを見る)
export const FIXED = Object.freeze({
  'exp-w361h-kqio.mjs': Object.freeze({
    out: 'tests/out/kqio-361h.json', lib: 'lib-w361h-kqio.mjs', version: 'w361h-kqio-1',
    gates: Object.freeze(['pure', 't1', 't2']),
    added: Object.freeze({
      t1: ' && L.SCEN.every((s) => J.t1.filter((r) => r.scen === s).length === 1)',
      t2: ' && L.COLS.every((c) => L.SCEN.every((s) => J.t2.filter((r) => r.col === c && r.scen === s).length === 1))',
    }),
    condJa: Object.freeze({
      t1: '表 1 の行の筋書き(`scen`)が、`L.SCEN` の全部を、ちょうど 1 回ずつ持つ',
      t2: '表 2 の行の(列 `col`・筋書き `scen`)の組が、`L.COLS` × `L.SCEN` の全部を、ちょうど 1 回ずつ持つ',
    }),
  }),
  'exp-w360d-kqbody.mjs': Object.freeze({
    out: 'tests/out/kqbody-360d.json', lib: 'lib-w360d-kqbody.mjs', version: 'w360d-kqbody-1',
    gates: Object.freeze(['pure', 't1', 't2', 't3', 't4', 't5', 't6', 't7']),
    added: Object.freeze({
      t1: ' && L.DECL.bodies.every((id) => J.t1.filter((r) => r.id === id).length === 1)',
      t2: ' && L.DECL.cols.every((c) => L.DECL.modes.every((m) => J.t2.filter((r) => r.col === c && r.mode === m).length === 1)) && J.t2.every((r) => L.DECL.bodies.every((id) => r.rows.filter((q) => q.id === id).length === 1))',
    }),
    condJa: Object.freeze({
      t1: '表 1 の行の天体(`id`)が、`L.DECL.bodies` の全部を、ちょうど 1 回ずつ持つ',
      t2: '表 2 の行の(列 `col`・置き方 `mode`)の組が、`L.DECL.cols` × `L.DECL.modes` の全部を、ちょうど 1 回ずつ持ち、各行の中の天体(`id`)が `L.DECL.bodies` の全部を、ちょうど 1 回ずつ持つ',
    }),
    // 照らす一覧が lib に無い表(この便では、一覧を作らない)
    noList: Object.freeze({
      t3: '列の名(`A`・`Ap`・`I1`・`I2`・`I12`)の一覧は器の中だけ(lib の `DECL.cols` には `I12` が無い)',
      t4: '列の名(`now_c`・`now_s`・`six`・`A`・`Ap`・`I1`・`I2`)の一覧は器の中だけ',
      t5: '行の数が正であることだけを見る門(行は〔第360便b〕の正本の行と列の行を並べたもの —— lib の一覧は無い)',
      t6: '列の名(`I1`・`I2`)の一覧は器の中だけ・各行の端 2 つは札の字で、lib の一覧は無い',
      t7: '字の並び(置いた物・与えられた値)が空でないことだけを見る門 —— lib の一覧は無い',
    }),
  }),
});
export const FIXED_GATES = Object.freeze(Object.entries(FIXED).flatMap(([h, f]) => Object.keys(f.added).map((g) => h + ':' + g)));

// ③ ほかの器の調べの表(直さない —— 一覧だけ)。list: '在る' = lib の一覧と照らせる/'一部' = 一覧が一部だけ lib に在る/'無い' = 一覧が lib に無い/'鍵なし' = 行に名の鍵が無い(数の並び)
export const SURVEY = Object.freeze([
  ['exp-w359a-gasline.mjs', 'B', '数 = 2 ×(tbMult + TK)・各行の数が有限', '(gas・tag・倍率か温度)', '在る', 'DECL.tbMult・DECL.TK'],
  ['exp-w359a-gasline.mjs', 'ab', '行 5・半分 2・各行の比が有限', '(name)・(half)', '無い', ''],
  ['exp-w359a-gasline.mjs', 'boyle', '行 2・各行が有限', '(gas)', '無い', ''],
  ['exp-w359a-gasline.mjs', 'recPts', '数 = recPts.H2 + recPts.He・各行が有限', '(gas・mult)', '在る', 'DECL.recPts'],
  ['exp-w359b-gasrule.mjs', 'B', '数 = 2 ×(tbMult + TK)・各行が有限', '(gas・tag・倍率か温度)', '在る', 'DECL.tbMult・DECL.TK'],
  ['exp-w359b-gasrule.mjs', 's', '数 = sGrid + sH + 4・各行が有限', '(gas・col・s)', '一部', 'DECL.sGrid・DECL.sH(残りの 4 行は無い)'],
  ['exp-w359c-gyroadopt.mjs', 'rows', '数 = 12 × reads × dests × reacts', '(id・src・cand・read・dest・react)', '在る', 'DECL.reads・DECL.dests・DECL.reacts・DECL.bodyCombo'],
  ['exp-w359c-p3tables.mjs', 'shape', '表 5・各表の行と列の数が上限の内', '(key)', '在る', 'TABLES'],
  ['exp-w359c-p3tables.mjs', 'mutate', '数 = MUTATIONS + 2・全部が捕まる', '(key・path)', '無い', '器の MUTATIONS(lib ではない)'],
  ['exp-w359d-disksum.mjs', 'grid', '数 = models ×(OLD × gammas + 16)', '(model・col・gk)', '一部', 'DECL.models・DECL.gammas(器の OLD・16 の列は lib に無い)'],
  ['exp-w359d-disksum.mjs', 'gammaMatch', '鍵の数 = NEWCOLS・各値が有限で正', '物の鍵(同じ鍵は 2 つ持てない)', '在る', 'NEWCOLS'],
  ['exp-w360a-softgas.mjs', 'fitHe', '数 = nuList・各行の残差', '(kind・nu)', '在る', 'DECL.nuList'],
  ['exp-w360a-softgas.mjs', 'fitH', '数 = nuList・各行の残差', '(kind・nu)', '在る', 'DECL.nuList'],
  ['exp-w360a-softgas.mjs', 'inRange', '数 = 2 × nuList・各行が範囲の内', '(kind・nu)', '在る', 'DECL.nuList'],
  ['exp-w360a-softgas.mjs', 'B', '数 = 2 × nuList・各行の点の数', '(kind・nu)', '在る', 'DECL.nuList・DECL.TBM・DECL.TBH'],
  ['exp-w360a-softgas.mjs', 'BHM', '数 = nuList × rules・各行の点の数', '(nu・rule)', '在る', 'DECL.nuList・DECL.rules'],
  ['exp-w360a-softgas.mjs', 'eta', '数 = nuList・各行の点の数', '(kind・nu)', '在る', 'DECL.nuList・DECL.eta.TK'],
  ['exp-w360e-softgasq.mjs', 'zHT', '数 = zHT.K・各行の差が閾の内', '(K)', '在る', 'DECL.zHT.K'],
  ['exp-w360e-softgasq.mjs', 'B', '数 = TBM・各行が有限', '(K)', '在る', 'DECL.TBM'],
  ['exp-w360e-softgasq.mjs', 'BH', '数 = TBH・各行が有限', '(K)', '在る', 'DECL.TBH'],
  ['exp-w360e-softgasq.mjs', 'BHM', '数 = rules + 1・各行の点の数 = TBHM', '(set・rule)', '一部', 'DECL.rules・DECL.TBHM(+1 の行は無い)'],
  ['exp-w360e-softgasq.mjs', 'eta', '数 = eta.TK・cl の数 = eta.clK', '(K)', '在る', 'DECL.eta.TK・DECL.eta.clK'],
  ['exp-w361a-r96he.mjs', 'fit', '残差 2・閾の内', '数の並び', '鍵なし', ''],
  ['exp-w361a-r96he.mjs', 'zHT', '数 = zHT.K・各行の差が閾の内', '(K)', '在る', 'DECL.zHT.K'],
  ['exp-w361a-r96he.mjs', 'B', '数 = TBlo・TBhi・各行が有限', '(K)', '在る', 'DECL.TBlo・DECL.TBhi'],
  ['exp-w361a-r96he.mjs', 'eta', '数 = eta.TK・各行が有限', '(K)', '在る', 'DECL.eta.TK'],
  ['exp-w361b-r96h2.mjs', 'resid', '残差 2・閾の内', '数の並び', '鍵なし', ''],
  ['exp-w361b-r96h2.mjs', 'level', '数 = TL・各行が有限・組の数 3', '(K)', '在る', 'DECL.TL'],
  ['exp-w361b-r96h2.mjs', 'orient', '数 = TO・各行が有限', '(K)', '在る', 'DECL.TO'],
  ['exp-w361g-parah2.mjs', 'rec', '門の行の数 = gateK × forms・各行が閾の内', '(form・K)', '在る', 'DECL.gateK・DECL.forms'],
  ['exp-w361g-parah2.mjs', 'table', '数 = TK・各行が有限', '(K)', '在る', 'DECL.TK'],
].map((r) => Object.freeze({ harness: r[0], gate: r[1], cond: r[2], key: r[3], list: r[4], where: r[5] })));
export const SURVEY_COUNT = Object.freeze(SURVEY.reduce((a, r) => { a[r.list] = (a[r.list] || 0) + 1; return a; }, { '在る': 0, '一部': 0, '無い': 0, '鍵なし': 0 }));
// 「行の数 + 行の形」の門が無い器(門が、器の中の照らしの真偽だけ —— 調べの表に載らない)
export const SURVEY_NONE = Object.freeze(['exp-w359e-pcols.mjs', 'exp-w360b-thermorel.mjs', 'exp-w361c-r96box.mjs', 'exp-w361e-wallforce.mjs']);
// 重い器(箱・量子の効き)—— この便では直さない(正本の作り直しが長い)
export const HEAVY = Object.freeze(['exp-w360e-softgasq.mjs', 'exp-w361a-r96he.mjs', 'exp-w361b-r96h2.mjs', 'exp-w361c-r96box.mjs']);

// ② 変異の試し
const clone = (x) => JSON.parse(JSON.stringify(x));
/** 表 key の末尾の行を、先頭の行の写しに替えた写し(inner が在れば、先頭の行の中の表 inner の末尾を、その先頭の写しに替える)。 */
export function copyTail(J, key, inner = null) {
  const X = clone(J), T = X[key];
  if (!Array.isArray(T) || T.length < 2) return null;
  if (inner) { const R = T[0][inner]; if (!Array.isArray(R) || R.length < 2) return null; R[R.length - 1] = clone(R[0]); return X; }
  T[T.length - 1] = clone(T[0]);
  return X;
}
/** 表 keys の行の順を逆にした写し(inner が在れば、各行の中の表 inner の順も逆に)。 */
export function reverseRows(J, keys, inner = {}) {
  const X = clone(J);
  for (const k of keys) { X[k] = X[k].slice().reverse(); if (inner[k]) for (const r of X[k]) r[inner[k]] = r[inner[k]].slice().reverse(); }
  return X;
}
/** 器の gatesOf の字から、足した条件を外した字(同じ字で 1 回ずつ在るときだけ —— 無ければ null)。 */
export function stripAdded(src, added) {
  let s = String(src || '');
  for (const a of Object.values(added)) { if (s.split(a).length !== 2) return null; s = s.replace(a, ''); }
  return s;
}
/** 足した条件を外した gatesOf の写し(scope = { L, near } —— 器の gatesOf が読む名)。 */
export function oldGatesOf(fn, added, scope) {
  const s = stripAdded(fn && fn.toString(), added);
  if (s === null || !/^function gatesOf\(J\) \{/.test(s)) return null;
  return new Function('L', 'near', 'return (' + s + ');')(scope.L, scope.near);
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fails = (G, base, g) => G && G[g] === false && Object.keys(base).every((k) => k === g || G[k] === base[k]);

/**
 * 変異の試し。M = { 'exp-w361h-kqio.mjs': { gatesOf, HARNESS_VERSION }, … }・J = { 'exp-…': 正本 }・S = { 'exp-…': { L, near } }。
 * @returns {{bad:string[], cases:string[], rows:Array}}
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
    if (!Object.values(base).every(Boolean)) bad.push('② ' + h + ' のいまの正本で落ちる門が在る');
    if (!same(base, j.gates)) bad.push('② ' + h + ' の門が正本の gates と違う');
    const keys = Object.keys(f.added);
    const inner = h === 'exp-w360d-kqbody.mjs' ? { t2: 'rows' } : {};
    const old = oldGatesOf(m.gatesOf, f.added, S[h] || {});
    if (!old) bad.push('② ' + h + ' の足した条件を外した写しが作れない(器の gatesOf の中に、足した条件の字が同じ字で 1 回ずつ無い)');
    for (const g of keys) {
      const X = copyTail(j, g), G = X && m.gatesOf(X), O = X && old ? old(X) : null;
      const r = { harness: h, gate: g, mut: '末尾を先頭の写しに', fails: fails(G, base, g), oldPasses: !!(O && O[g] === true) };
      rows.push(r);
      if (!r.fails) bad.push('② ' + h + ' の ' + g + ': 末尾の行を先頭の行の写しに替えても、' + g + ' だけが落ちる形にならない(' + JSON.stringify(G) + ')');
      if (old && !r.oldPasses) bad.push('② ' + h + ' の ' + g + ': 足した条件を外した写しが、写しに替えた表で通らない(検査の変異が空振り)');
      if (inner[g]) {
        const Y = copyTail(j, g, inner[g]), GY = Y && m.gatesOf(Y), OY = Y && old ? old(Y) : null;
        const ri = { harness: h, gate: g, mut: '行の中の表の末尾を先頭の写しに', fails: fails(GY, base, g), oldPasses: !!(OY && OY[g] === true) };
        rows.push(ri);
        if (!ri.fails) bad.push('② ' + h + ' の ' + g + ': 行の中の表の末尾を先頭の写しに替えても、' + g + ' だけが落ちる形にならない');
        if (old && !ri.oldPasses) bad.push('② ' + h + ' の ' + g + ': 足した条件を外した写しが、行の中の表を写しに替えた表で通らない');
      }
    }
    const R = reverseRows(j, keys, inner), GR = m.gatesOf(R);
    const rr = { harness: h, gate: keys.join('・'), mut: '行の順を逆に', fails: !Object.values(GR).every(Boolean), oldPasses: null };
    rows.push(rr);
    if (rr.fails) bad.push('② ' + h + ': 行の順を逆にすると落ちる門が在る(' + JSON.stringify(GR) + ')');
  }
  const nCopy = rows.filter((r) => r.mut !== '行の順を逆に'), nRev = rows.filter((r) => r.mut === '行の順を逆に');
  cases.push(`② 器 ${Object.keys(FIXED).length} 本・直した門 ${FIXED_GATES.length}: 写しに替える変異 ${nCopy.length} 種のうち ${nCopy.filter((r) => r.fails).length} 種で、その門だけが落ちる・足した条件を外した写しは ${nCopy.filter((r) => r.oldPasses).length} 種で通る(直しの前の形)・行の順を逆にした変異 ${nRev.length} 種のうち ${nRev.filter((r) => !r.fails).length} 種で、門が全部通る`);
  return { bad, cases, rows };
}

/** 器の字の照らし: gatesOf の中に足した条件が同じ字で 1 回ずつ・版の字の行が 1 行。T = { 'exp-…': 字 }。 */
export function checkHarnessText(T) {
  const bad = [], cases = [];
  let n = 0;
  for (const [h, f] of Object.entries(FIXED)) {
    const t = String(T[h] || ''), g = /^export function gatesOf\(J\) \{\n([\s\S]*?)\n\}\n/m.exec(t);
    if (!g) { bad.push('① ' + h + ' に gatesOf が無い'); continue; }
    for (const [k, a] of Object.entries(f.added)) {
      if (t.split(a).length !== 2) bad.push('① ' + h + ' の ' + k + ' の足した条件が、器の中に同じ字で 1 回でない');
      else if (g[1].indexOf(a) < 0) bad.push('① ' + h + ' の ' + k + ' の足した条件が gatesOf の外に在る');
      else if (!new RegExp('^    ' + k + ': ').test(g[1].split('\n').find((l) => l.indexOf(a) >= 0) || '')) bad.push('① ' + h + ' の ' + k + ' の足した条件が、門 ' + k + ' の行に無い');
      else n++;
    }
    if (t.split("export const HARNESS_VERSION = '" + f.version + "';").length !== 2) bad.push('① ' + h + ' の版の字の行が ' + f.version + ' でない');
  }
  cases.push(`① 器 ${Object.keys(FIXED).length} 本の gatesOf に、足した条件 ${n}/${FIXED_GATES.length} が同じ字で 1 回ずつ・門の行に在る・版の字(変えない)${Object.values(FIXED).map((f) => f.version).join('・')}`);
  return { bad, cases };
}

// ④ 文書
export const NO_BUMP = '器の版の字は上げていない(前の便の同じ種の直しと同じ —— 門の条件を足しただけで、正本の数の葉は変わらない)';
export const SEC_HEAD = '\n〔第362便d — ';
export const IMPACT = '公開した数への影響は無い';
export const SURVEY_TEXT = `調べの表 ${SURVEY.length} 件`;
export const SEC_WANT = Object.freeze(['R551', '**① 何が抜けていたか。**', '**② 直した器と門。**', '**③ 変えていないもの。**', '**④ 正本の作り直し。**', '**⑤ ほかの器の調べ。**', '**⑥ 守りの検査。**', '**⑦ 残る所。**',
  '統括の点検で見つけた(原仮定者の回答(2026-11-30)を受けて)', IMPACT, SURVEY_TEXT, '`tests/exp-w361h-kqio.mjs`', '`tests/exp-w360d-kqbody.mjs`', '`gatesOf`',
  ...Object.values(FIXED).flatMap((f) => Object.values(f.condJa)), NO_BUMP,
  'Node 22', '`lint.gateCover362d`', '`docs.gateCover362d`', '`tests/lib-w362d-gatecover.mjs`', '〔第361便f〕']);
export const A443_WANT = Object.freeze(['R551', 'lint.gateCover362d', 'docs.gateCover362d', 'tests/exp-w361h-kqio.mjs', 'tests/exp-w360d-kqbody.mjs', 'gatesOf', IMPACT, SURVEY_TEXT, NO_BUMP, 'SYSTEM_PROMPT には載せない']);
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
export function a443Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 443. 第362便d');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i + 1, j > i ? j : undefined);
}
/** 節の調べの表(Markdown の表 —— 1 行 = 調べの 1 件)。 */
export function surveyTable() {
  return ['| 器 | 門 | 見ている条件 | 行を名指しできる鍵 | lib の一覧 |', '|---|---|---|---|---|']
    .concat(SURVEY.map((r) => `| \`${r.harness}\` | \`${r.gate}\` | ${r.cond} | ${r.key} | ${r.list}${r.where ? '(' + r.where + ')' : ''} |`)).join('\n');
}

/**
 * 文書の検査。F = { physics, spec, postmerge }。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkDocs(F) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iH = ph.indexOf('\n〔第361便h — '), iT = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iH >= 0 && iH < iS && iT > iS)) bad.push('④ PHYSICS〔第362便d〕の位置(〔第361便h〕の後・〔第328便 — 統括〕の前)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('④ 節の前の空行が 1 つでない');
  if (sec && /\n\n$/.test(sec)) bad.push('④ 節の後ろに空行');
  for (const w of SEC_WANT) if (sec.indexOf(w) < 0) bad.push('④ PHYSICS〔第362便d〕に「' + w.slice(0, 24) + '」が無い');
  if (sec && sec.indexOf(surveyTable()) < 0) bad.push('④ PHYSICS〔第362便d〕の調べの表が lib の表と違う');
  const A = a443Of(F.spec), s = String(F.spec || ''), a439 = s.indexOf('\n## 439. 第361便h'), a443 = s.indexOf('\n## 443. 第362便d');
  if (!(A && a439 >= 0 && a443 > a439)) bad.push('④ AI_SPEC §443(§439 の後)');
  for (const w of A443_WANT) if (A.indexOf(w) < 0) bad.push('④ AI_SPEC §443 に「' + w.slice(0, 24) + '」が無い');
  const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第362便d の塊(ここから)===='), p1 = pm.indexOf('# ==== 第362便d の塊(ここまで)===='), ph1 = pm.indexOf('# ==== 第361便h の塊(ここまで)====');
  if (!(ph1 >= 0 && p0 > ph1 && p1 > p0 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.gateCover362d docs\.gateCover362d"/.test(pm.slice(p0, p1)))) bad.push('④ post-merge に第362便d の塊(第361便h の塊の後・2 鍵)');
  const texts = [['PHYSICS〔第362便d〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §443', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const w of NOT_SAY.concat(NG)) if (tx.indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+/.test(tx)) bad.push('④ ' + nm + ' に報の番号か回答の番号');
  }
  cases.push('④ PHYSICS〔第362便d〕(〔第361便h〕の後・空行 1・必須の語 ' + SEC_WANT.length + '・調べの表 ' + SURVEY.length + ' 行)・AI_SPEC §443(必須の語 ' + A443_WANT.length + ')・post-merge の塊・書かない語と禁句と番号(節・§443)');
  return { bad, cases };
}
