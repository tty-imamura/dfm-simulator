// 第367便b(統括の検証項目 R561・AI_SPEC §453): 道具の直し —— 器の零試験と、記録との照らしの行の門の、締める向きの直しの検査(QA lint.gateRows367b・docs.gateRows367b)の本体 —— 純関数。
// 呼び手(qa.mjs)が、器と lib の module・正本と入力の JSON・ファイルの字を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 零試験(tests/exp-w361h-kqio.mjs の runAll の零試験 t1): 出典の行を、並びの順(添字)ではなく、鍵で引いて照らす・入力の出典の鍵が重なれば偽。
//    字の照らし(KQIO —— 足した字が runAll の中に 1 回ずつ・添字で引く字が無い)と、振る舞いの試し(元の入力・各行の出典の並びを逆にした入力・出典の鍵が重なる入力)。
// ② 行の門(ROWS —— 3 つの lib の gatesOf の門 rec): 行の鍵の組が、lib の宣言から作った全部と、ちょうど 1 対 1 で、値が有限の数(typeof === 'number' && Number.isFinite)。
//    字の照らし(門 rec の行 = 足す前の行の字 + 足した条件・足した条件の中に名の字を手で並べていない)と、変異の試し(行の重なり・温度の入れ替え・値が ""・false・"0")。
//    検査そのものの変異: 足した条件を外した gatesOf の写し(lib の gatesOf の字から added を外して作る)は、5 通りとも通ってしまう(足す前の形を見分けられる)。
// ③ 同じ型の洗い出しの表(SURVEY —— 第359便から後の器と lib の、零試験と門のうち、添字で照らす所と、件数と大きさだけの行の門)。
// ④ PHYSICS〔第367便b〕の位置と必須の語と表・AI_SPEC §453・post-merge の塊・書かない語。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';

export const DOC_LIB_VERSION = 'w367b-gaterows-lib-1';

const clone = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const allPass = (G) => !!G && Object.values(G).every(Boolean);
const safe = (fn, ...a) => { try { return fn(...a); } catch (e) { return null; } };
/** 形と字と真偽は同じ・数は |a − b| ≤ 1e-9·max(1, |a|, |b|)(正本は尺度の走り直しの後の数 —— Node の版で末の桁が揺れる)。 */
export function nearDeep(a, b, t = 1e-9) {
  if (typeof a === 'number' && typeof b === 'number') return Object.is(a, b) || (Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b)));
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k, i) => k === kb[i] && nearDeep(a[k], b[k], t));
}

// ───────── ① 零試験(器 tests/exp-w361h-kqio.mjs の runAll)─────────
export const KQIO = Object.freeze({
  harness: 'exp-w361h-kqio.mjs', out: 'tests/out/kqio-361h.json', input: 'tests/out/kqbody-360d.json', version: 'w361h-kqio-1',
  added: Object.freeze([
    '    if (new Set(q.given.map((x) => x.key)).size !== q.given.length) return false;',
    '    return r.given.every((g) => { const h = q.given.find((x) => x.key === g.key); nT1++; if (!h) return false; return h.key === g.key && h.match === g.match',
  ]),
  removed: Object.freeze(['q.given[i]', 'r.given.every((g, i) =>']),
});
/** 入力の操作(〔第360便d〕の正本の写しに当てる)。before = 直す前の器の零試験 t1(基点の器で数えた数 —— 走行の前に置いた)・after = 直した後に成るはずの真偽。 */
export const KQIO_OPS = Object.freeze([
  Object.freeze({ id: 'orig', ja: '元の入力', before: true, after: true, make: (Jk) => clone(Jk) }),
  Object.freeze({ id: 'reverse', ja: '各行の出典の並びを逆にした入力', before: false, after: true, make: (Jk) => { const X = clone(Jk); for (const r of X.t1) r.given = r.given.slice().reverse(); return X; } }),
  Object.freeze({ id: 'dupKey', ja: '出典が 2 件以上の行の 2 つめを 1 つめの写しにした入力(鍵が重なる)', before: false, after: false,
    make: (Jk) => { const X = clone(Jk); let n = 0; for (const r of X.t1) if (r.given.length >= 2) { r.given[1] = clone(r.given[0]); n++; } return n ? X : null; } }),
]);
const runAllOf = (t) => { const a = t.indexOf('\nexport function runAll('), b = t.indexOf('\nexport function codeClosure('); return a >= 0 && b > a ? t.slice(a, b) : ''; };
/** 器の字の照らし: 足した字が runAll の中に 1 回ずつ・器の中にも 1 回ずつ・添字で引く字が runAll に無い・版の字は変えない。t = 器の字。 */
export function checkKqioText(t) {
  const bad = [], cases = [], s = String(t || ''), ra = runAllOf(s);
  if (!ra) bad.push('① ' + KQIO.harness + ' に runAll が無い');
  let n = 0;
  for (const a of KQIO.added) { if (s.split(a).length === 2 && ra.indexOf(a) >= 0) n++; else bad.push('① ' + KQIO.harness + ' の零試験の足した字が、runAll の中に同じ字で 1 回でない(' + a.trim().slice(0, 30) + ')'); }
  for (const w of KQIO.removed) if (ra.indexOf(w) >= 0) bad.push('① ' + KQIO.harness + ' の runAll に、添字で照らす字が残る(' + w + ')');
  if (s.split("export const HARNESS_VERSION = '" + KQIO.version + "';").length !== 2) bad.push('① ' + KQIO.harness + ' の版の字の行が ' + KQIO.version + ' でない');
  cases.push(`① ${KQIO.harness} の零試験 t1: 足した字 ${n}/${KQIO.added.length}(runAll の中に同じ字で 1 回)・添字で照らす字 ${KQIO.removed.filter((w) => ra.indexOf(w) >= 0).length} 件・版の字(変えない)${KQIO.version}`);
  return { bad, cases };
}
/**
 * 振る舞いの試し。X = 器の module(runAll・gatesOf)・Jk = 入力(〔第360便d〕の正本)・C = 器の正本。
 * @returns {{bad:string[], cases:string[], rows:Array}}  rows: { op, ja, applied, before, now, ok }
 */
export function checkKqioRun(X, Jk, C) {
  const bad = [], cases = [], rows = [];
  if (!X || typeof X.runAll !== 'function' || !Jk || !C) { bad.push('① 器か入力か正本が読めない'); return { bad, cases, rows }; }
  for (const op of KQIO_OPS) {
    const I = op.make(Jk);
    if (!I) { rows.push({ op: op.id, ja: op.ja, applied: false, before: op.before, now: null }); bad.push('① 「' + op.ja + '」の種が無い(空振り)'); continue; }
    const R = safe(X.runAll, I);
    if (R) delete R.timing;
    const now = R ? R.pure.gates.t1 === true : null;
    rows.push({ op: op.id, ja: op.ja, applied: true, before: op.before, now });
    if (now !== op.after) bad.push('① 「' + op.ja + '」で、零試験 t1 が ' + op.after + ' でない(' + now + ')');
    if (op.id === 'orig' && R) {
      if (!(nearDeep(R.pure, C.pure) && same(R.pure.gates, C.pure.gates) && R.pure.nT1 === C.pure.nT1)) bad.push('① 元の入力の零試験の葉(pure)が、正本と違う(数は相対 1e-9)');
      if (!(nearDeep(R.t1, C.t1) && nearDeep(R.t2, C.t2) && same(R.gates, C.gates) && R.ok === C.ok)) bad.push('① 元の入力の表 1・表 2・門が、正本と違う(数は相対 1e-9)');
    }
    if (op.id === 'reverse' && R && !(R.ok === true && same(R.pure.gates, C.pure.gates) && R.pure.nT1 === C.pure.nT1)) bad.push('① 並びを逆にした入力で、零試験の門と照らした数が、元の入力と同じに成らない');
  }
  cases.push(`① 零試験 t1 の振る舞い ${rows.filter((r) => r.applied).length} 入力: ` + rows.map((r) => r.op + ' 前 ' + r.before + '・後 ' + r.now).join(' / ') + `(元の入力の葉は正本と同じ —— 数は相対 1e-9・照らした数 nT1 = ${C.pure ? C.pure.nT1 : '?'})`);
  return { bad, cases, rows };
}

// ───────── ② 行の門(3 つの lib の gatesOf の門 rec)─────────
//   pre = 足す前の門 rec の行の字(行の末の ',' を除く)・added = 足した条件の字(lib の中に 1 回)・rowsOf = 門が見る行(正本の写しの中の参照)・val = 値の欄。
export const ROWS = Object.freeze({
  'lib-w365a-h2rot2.mjs': Object.freeze({
    out: 'tests/out/h2rot2-365a.json', harness: 'exp-w365a-h2rot2.mjs', version: 'w365a-h2rot2-1', gate: 'rec', table: 'cmp', val: 'd', keysName: 'CMP_KEYS', nKeys: 10,
    gates: Object.freeze(['pure', 'recount', 'one', 'rec', 'conv', 'settle']),
    pre: '    rec: J0.cmp.length === DECL.forms.length * DECL.TK.length * 5 && J0.cmp.every((r) => r.d !== null && Math.abs(r.d) <= DECL.recTol)',
    added: " && keysOnce(J0.cmp.map((r) => JSON.stringify([r.what, r.form, r.K])), CMP_KEYS) && J0.cmp.every((r) => typeof r.d === 'number' && Number.isFinite(r.d))",
    keyJa: '(`what`・`form`・`K`)', declJa: '`CMP_KEYS`(`DECL.pairs`・`DECL.forms`・`DECL.TK` と、記録との照らしの行の種類 `CMP_WHAT` から作る —— 10 組)',
  }),
  'lib-w365b-gasrows.mjs': Object.freeze({
    out: 'tests/out/gasrows-365b.json', harness: 'exp-w365b-gasrows.mjs', version: 'w365b-gasrows-1', gate: 'rec', table: 'cmp', val: 'd', keysName: 'CMP_KEYS', nKeys: 34,
    gates: Object.freeze(['pure', 'recount', 'rec', 'settle']),
    pre: '    rec: J0.cmp.length === N_CMP && J0.cmp.every((r) => r.d !== null && Math.abs(r.d) <= DECL.recTol)',
    added: " && keysOnce(J0.cmp.map(cmpKey), CMP_KEYS) && J0.cmp.every((r) => typeof r.d === 'number' && Number.isFinite(r.d))",
    keyJa: '(`part`・`col`・`shape`・`K`)', declJa: '`CMP_KEYS`(`FORM_KEY`・`DECL.etaKs`・`DECL.crossKs`・`DECL.o2Rows` から作る —— 34 組 = `N_CMP`)',
  }),
  'lib-w361g-parah2.mjs': Object.freeze({
    out: 'tests/out/parah2-361g.json', harness: 'exp-w361g-parah2.mjs', version: 'w361g-parah2-1', gate: 'rec', table: 'rec', val: 'rel', keysName: 'REC_GATE_KEYS', nKeys: 4, onlyGate: true,
    gates: Object.freeze(['pure', 'rec', 'fit', 'table', 'bound', 'settle']),
    pre: '    rec: J0.rec.filter((q) => q.gate).length === DECL.gateK.length * DECL.forms.length && J0.rec.filter((q) => q.gate).every((q) => q.rel !== null && q.rel <= DECL.gateRel)',
    added: " && keysOnce(J0.rec.filter((q) => q.gate).map((q) => JSON.stringify([q.form, q.K])), REC_GATE_KEYS) && J0.rec.filter((q) => q.gate).every((q) => typeof q.rel === 'number' && Number.isFinite(q.rel))",
    keyJa: '(`form`・`K` —— 門の行 `gate: true` だけ)', declJa: '`REC_GATE_KEYS`(`DECL.forms`・`DECL.gateK` から作る —— 4 組)',
  }),
});
export const ROWS_GATES = Object.freeze(Object.entries(ROWS).map(([l, f]) => l + ':' + f.gate));
/** 門が見る行の、正本の写しの中の添字(parah2 は gate が真の行だけ) */
const idxOf = (X, f) => (X[f.table] || []).map((r, i) => (f.onlyGate && !r.gate ? -1 : i)).filter((i) => i >= 0);
/** 変異の名 → 写しを作る関数(当てる行が無ければ null)。expect: 'pass' = 門が全部通る/'fail' = 門 rec だけが落ちる。oldPass: 足した条件を外した写しが通るはずか。 */
export const ROW_OPS = Object.freeze([
  Object.freeze({ id: 'none', ja: '元のまま', expect: 'pass', oldPass: true, make: (J) => clone(J) }),
  Object.freeze({ id: 'dupRow', ja: '末尾の行を先頭の行の写しに(行の重なり)', expect: 'fail', oldPass: true,
    make: (J, f) => { const X = clone(J), ix = idxOf(X, f); if (ix.length < 2) return null; X[f.table][ix[ix.length - 1]] = clone(X[f.table][ix[0]]); return X; } }),
  Object.freeze({ id: 'swapK', ja: '先頭の行の温度を、ほかの行の温度に替える(ほかの温度が無ければ +25 K)', expect: 'fail', oldPass: true,
    make: (J, f) => { const X = clone(J), T = X[f.table], ix = idxOf(X, f); if (!ix.length) return null; const r0 = T[ix[0]], o = ix.map((i) => T[i].K).find((k) => k !== r0.K && typeof k === 'number');
      r0.K = o !== undefined ? o : r0.K + 25; return X; } }),
  ...[['valEmpty', '""', ''], ['valFalse', 'false', false], ['valStr0', '"0"', '0']].map(([id, lit, v]) => Object.freeze({ id, ja: '先頭の行の値を ' + lit + ' に', expect: 'fail', oldPass: true,
    make: (J, f) => { const X = clone(J), ix = idxOf(X, f); if (!ix.length) return null; X[f.table][ix[0]][f.val] = v; return X; } })),
]);
/** lib の gatesOf の字から、足した条件を外した字(同じ字で 1 回在るときだけ —— 無ければ null)。 */
export function stripAdded(src, added) {
  const s = String(src || '');
  return s.split(added).length === 2 ? s.replace(added, '') : null;
}
/** 足した条件を外した gatesOf の写し(Lm = lib の module —— gatesOf が読む名は、lib の export から渡す)。 */
export function oldGatesOf(Lm, added) {
  const s = stripAdded(Lm && Lm.gatesOf && Lm.gatesOf.toString(), added);
  if (s === null || !/^function gatesOf\(J0\) \{/.test(s)) return null;
  const names = Object.keys(Lm).filter((k) => /^[A-Za-z_$][\w$]*$/.test(k) && k !== 'gatesOf');
  return new Function(...names, 'return (' + s + ');')(...names.map((k) => Lm[k]));
}
const onlyFails = (G, base, g) => !!G && G[g] === false && Object.keys(base).every((k) => k === g || G[k] === base[k]);

/**
 * 変異の試し。M = { 'lib-…': lib の module }・J = { 'lib-…': 正本 }。
 * @returns {{bad:string[], cases:string[], rows:Array}}  rows: { lib, op, ja, applied, now, old }(now・old = 'pass' | 'fail' | 'other' | null)
 */
export function checkRowMutations(M, J) {
  const bad = [], cases = [], rows = [];
  for (const [l, f] of Object.entries(ROWS)) {
    const m = M[l], j = J[l];
    if (!m || typeof m.gatesOf !== 'function' || !j) { bad.push('② ' + l + ' の lib か正本が読めない'); continue; }
    if (j.version !== f.version) bad.push('② ' + l + ' の正本の版が ' + f.version + ' でない(' + j.version + ')');
    const keys = m[f.keysName];
    if (!(Array.isArray(keys) && keys.length === f.nKeys && new Set(keys).size === keys.length)) bad.push('② ' + l + ' の ' + f.keysName + ' が ' + f.nKeys + ' 組の重ならない鍵でない');
    const base = m.gatesOf(j);
    if (!same(Object.keys(base), f.gates)) bad.push('② ' + l + ' の門の名と数が一覧と違う(' + Object.keys(base).join(',') + ')');
    if (!allPass(base)) bad.push('② ' + l + ' のいまの正本で落ちる門が在る');
    if (!same(base, j.gates)) bad.push('② ' + l + ' の門が正本の gates と違う');
    if (idxOf(j, f).length !== f.nKeys) bad.push('② ' + l + ' の正本の門の行が ' + f.nKeys + ' 行でない');
    const old = oldGatesOf(m, f.added);
    if (!old) bad.push('② ' + l + ' の足した条件を外した写しが作れない(lib の gatesOf の中に、足した条件の字が同じ字で 1 回無い)');
    const kind = (G) => (G === null ? null : allPass(G) ? 'pass' : onlyFails(G, base, f.gate) ? 'fail' : 'other');
    for (const op of ROW_OPS) {
      const X = op.make(j, f);
      if (!X) { rows.push({ lib: l, op: op.id, ja: op.ja, applied: false, now: null, old: null }); bad.push('② ' + l + ' の「' + op.ja + '」の種が無い(空振り)'); continue; }
      const now = kind(safe(m.gatesOf, X)), o = old ? kind(safe(old, X)) : null;
      rows.push({ lib: l, op: op.id, ja: op.ja, applied: true, now, old: o });
      if (now !== op.expect) bad.push('② ' + l + ' の ' + f.gate + ': 「' + op.ja + '」で、いまの門が ' + (op.expect === 'pass' ? '全部通る' : f.gate + ' だけが落ちる') + '形にならない(' + now + ')');
      if (old && (o === 'pass') !== op.oldPass) bad.push('② ' + l + ' の ' + f.gate + ': 「' + op.ja + '」で、足した条件を外した写しが' + (op.oldPass ? '通らない(検査の変異が空振り)' : '通ってしまう') + '(' + o + ')');
    }
  }
  const ap = rows.filter((r) => r.applied), fx = ap.filter((r) => ROW_OPS.find((o) => o.id === r.op).expect === 'fail');
  cases.push(`② lib ${Object.keys(ROWS).length} 本・門 ${ROWS_GATES.length}: 変異 ${ap.length} 種を当てた —— 落ちるはずの ${fx.length} 種のうち ${fx.filter((r) => r.now === 'fail').length} 種で門 rec だけが落ちる・足した条件を外した写しは ${fx.filter((r) => r.old === 'pass').length}/${fx.length} 種で通ってしまう(足す前の形)・元のまま ${ap.filter((r) => r.op === 'none' && r.now === 'pass').length}/${Object.keys(ROWS).length} で全部通る`);
  return { bad, cases, rows };
}
/** lib の字の照らし: 門 rec の行 = 足す前の行の字 + 足した条件 + ','・足した条件は lib の中に 1 回・足した条件に名の字を手で並べていない(引用符の字は 'number' だけ)。T = { 'lib-…': 字 }。 */
export function checkRowText(T) {
  const bad = [], cases = [];
  let n = 0;
  for (const [l, f] of Object.entries(ROWS)) {
    const t = String(T[l] || ''), g = /^export function gatesOf\(J0\) \{\n([\s\S]*?)\n\}\n/m.exec(t);
    if (!g) { bad.push('① ' + l + ' に gatesOf が無い'); continue; }
    const line = g[1].split('\n').find((x) => x.startsWith('    ' + f.gate + ': ')) || '';
    if (t.split(f.added).length !== 2) bad.push('② ' + l + ' の ' + f.gate + ' の足した条件が、lib の中に同じ字で 1 回でない');
    else if (line !== f.pre + f.added + ',') bad.push('② ' + l + ' の門 ' + f.gate + ' の行が「足す前の行の字 + 足した条件」でない(既存の条件が変わったか、足した条件の場所が違う)');
    else n++;
    if (/['"`]/.test(f.added.split("'number'").join(''))) bad.push('② ' + l + ' の足した条件に、名の字が手で並ぶ');
    if (t.split('export const ' + f.keysName + ' = ').length !== 2) bad.push('② ' + l + ' に ' + f.keysName + ' の宣言が 1 つでない');
  }
  cases.push(`② lib ${Object.keys(ROWS).length} 本の gatesOf の門 rec の行が、足す前の行の字のまま + 足した条件 ${n}/${ROWS_GATES.length}(同じ字で 1 回・名の字を手で並べない・鍵の一覧は lib の宣言)`);
  return { bad, cases };
}

// ───────── ③ 同じ型の洗い出し(第359便から後の器と lib —— grep と読み)─────────
//   kind: '添字' = 零試験や照らしが、2 つの並びを添字で突き合わせる所/'行の門' = 件数と値の大きさ(または有限)だけで、行の鍵の組を見ない門/'型' = 鍵は見るが、値の大きさを型を見ずに比べる門
//   status: '直した' = この便で直した/'次へ' = 表に書いて、次の便へ/'鍵なし' = 名の鍵の無い数の並び(同じ出どころの並びどうし)で、鍵で引く形が当てはまらない
export const SURVEY = Object.freeze([
  ['exp-w361h-kqio.mjs', 'runAll の零試験 t1', '添字', '出典の行を添字で引き、鍵が同じことを照らす(並びが違えば偽)', '直した'],
  ['lib-w365a-h2rot2.mjs', 'gatesOf の門 rec', '行の門', '件数 = 形 × 温度 × 5・|d| ≤ 門', '直した'],
  ['lib-w365b-gasrows.mjs', 'gatesOf の門 rec', '行の門', '件数 = N_CMP・|d| ≤ 門', '直した'],
  ['lib-w361g-parah2.mjs', 'gatesOf の門 rec', '行の門', '門の行の件数 = 温度 × 形・rel ≤ 門', '直した'],
  ['lib-w361c-r96box.mjs', 'wTable の零試験(zero)', '添字', '記録の行を添字で引き、u が同じことを照らす(並びが違えば偽)', '次へ'],
  ['lib-w361a-r96he.mjs', '零試験 zBd', '添字', '束縛の状態を添字で突き合わせ、n が同じことを照らす(並びが違えば偽)', '次へ'],
  ['lib-w360e-softgasq.mjs', '合わせる表の行(76 行の辺り)', '添字', '行を添字で引き、k・lmax が違えば例外', '次へ'],
  ['lib-w360b-thermorel.mjs', 'zeroPred の D の行', '添字', '記録の見込みの D を添字で数え直しの D と突き合わせる(Dn の鍵を数え直しの側で見ない)', '次へ'],
  ['lib-w361c-r96box.mjs', 'zeroPred の D の行', '添字', '同上', '次へ'],
  ['lib-w361c-r96box.mjs', 'cross360b の種ごとの行', '添字', '種の並びが同じことを先に照らしてから、添字で突き合わせる', '次へ'],
  ['lib-w361c-r96box.mjs', 'recShape の組', '添字', '組の名を宣言の並び DECL.groups の添字で照らす(並びも宣言のとおりを求める)', '次へ'],
  ['lib-w361a-r96he.mjs', '零試験 z1', '添字', '同じ温度の一覧から作った 2 つの表を添字で突き合わせる', '鍵なし'],
  ['lib-w359a-gasline.mjs', '零試験 g4', '添字', '同じ格子の 2 つの表を添字で突き合わせる', '鍵なし'],
  ['lib-w360e-softgasq.mjs', 'gatesOf の門 zHT', '行の門', '件数 = 温度の数・|d| ≤ 門', '次へ'],
  ['lib-w361a-r96he.mjs', 'gatesOf の門 zHT', '行の門', '件数 = 温度の数・|d| ≤ 門', '次へ'],
  ['lib-w365c-formgrid.mjs', 'gatesOf の門 rec', '型', '鍵の網羅は在る・|d| ≤ 門(値の型を見ない)', '次へ'],
  ['lib-w360a-softgas.mjs', 'gatesOf の門 fitHe・fitH', '行の門', '的の行の |残差| ≤ 門(件数と温度の鍵を見ない)', '次へ'],
  ['lib-w359a-gasline.mjs', 'gatesOf の門 B・recPts', '行の門', '件数・有限', '次へ'],
  ['lib-w359b-gasrule.mjs', 'gatesOf の門 B・s', '行の門', '件数・有限', '次へ'],
  ['lib-w360e-softgasq.mjs', 'gatesOf の門 B・BH・BHM・eta', '行の門', '件数・有限', '次へ'],
  ['lib-w361a-r96he.mjs', 'gatesOf の門 B・eta', '行の門', '件数・有限', '次へ'],
  ['lib-w361b-r96h2.mjs', 'gatesOf の門 level・orient', '行の門', '件数・有限', '次へ'],
  ['lib-w361g-parah2.mjs', 'gatesOf の門 table', '行の門', '件数 = 温度の数・有限', '次へ'],
  ['exp-w359c-gyroadopt.mjs', 'gatesOf の門 rows・energy', '行の門', '件数・|残差| < 門', '次へ'],
  ['lib-w360e-softgasq.mjs', 'gatesOf の門 fitHe・fitH の residRaw', '行の門', '|残差| ≤ 門', '鍵なし'],
  ['lib-w361a-r96he.mjs', 'gatesOf の門 fit の residRaw', '行の門', '件数 2・|残差| ≤ 門', '鍵なし'],
  ['lib-w361b-r96h2.mjs', 'gatesOf の門 resid', '行の門', '件数 2・|残差| ≤ 門', '鍵なし'],
].map((r) => Object.freeze({ file: r[0], where: r[1], kind: r[2], cond: r[3], status: r[4] })));
export const SURVEY_COUNT = Object.freeze(SURVEY.reduce((a, r) => { a[r.status] = (a[r.status] || 0) + 1; return a; }, { '直した': 0, '次へ': 0, '鍵なし': 0 }));
export function surveyTable() {
  return ['| ファイル | 場所 | 型 | いまの見方 | この便 |', '|---|---|---|---|---|']
    .concat(SURVEY.map((r) => `| \`${r.file}\` | ${r.where} | ${r.kind} | ${r.cond} | ${r.status} |`)).join('\n');
}
/** 零試験の、直す前と後の表(rows = checkKqioRun の rows)。 */
export function kqioTable(rows) {
  const w = (v) => (v === null ? '(当てる行なし)' : v ? '通る' : '落ちる');
  return ['| 器に渡した入力 | 直す前の零試験 `t1` | 直した後の零試験 `t1` |', '|---|---|---|'].concat(rows.map((r) => `| ${r.ja} | ${w(r.applied ? r.before : null)} | ${w(r.applied ? r.now : null)} |`)).join('\n');
}
/** 行の門の、直す前と後の表(rows = checkRowMutations の rows —— 足す前 = 足した条件を外した写し)。 */
export function rowsTable(rows) {
  const w = (k) => (k === null ? '(当てる行なし)' : k === 'pass' ? '通る' : k === 'fail' ? '`rec` が落ちる' : 'ほかの門も落ちる');
  return ['| lib | 正本の写しに加えた操作 | 条件を足す前の `rec` | 条件を足した後の `rec` |', '|---|---|---|---|'].concat(rows.map((r) => `| \`${r.lib}\` | ${r.ja} | ${w(r.old)} | ${w(r.now)} |`)).join('\n');
}

// ───────── ④ 文書 ─────────
export const SEC_HEAD = '\n〔第367便b — ';
export const IMPACT = '公開した数への影響は無い';
export const SAME_LEAVES = '正本の数の葉は、前と同じ';
export const NO_BUMP = '器の版の字は上げていない';
export const SURVEY_TEXT = `洗い出しの表 ${SURVEY.length} 件`;
/** 回し直した段(PHYSICS の ④ に、段ごとに葉の数を書く —— 呼び手が正本から数えて照らす)。 */
export const STAGES = Object.freeze([['kqio-361h', 'tests/out/kqio-361h.json'], ['parah2-361g', 'tests/out/parah2-361g.json'], ['gasrows-365b', 'tests/out/gasrows-365b.json'], ['h2rot2-365a', 'tests/out/h2rot2-365a.json']]);
export const SEC_WANT = Object.freeze(['R561', '**① 何が抜けていたか。**', '**② 足した条件。**', '**③ 変えていないもの。**', '**④ 正本の回し直し。**', '**⑤ 直す前と後の表。**', '**⑥ 同じ型の洗い出し。**', '**⑦ 守りの検査。**', '**⑧ 残る所。**',
  '〔第364便b〕', '〔第362便d〕', IMPACT, SAME_LEAVES, NO_BUMP, SURVEY_TEXT, '`tests/exp-w361h-kqio.mjs`', '`runAll`', '`gatesOf`', ...Object.keys(ROWS).map((l) => '`tests/' + l + '`'), ...STAGES.map(([s]) => '`' + s + '`'),
  ...Object.values(ROWS).map((f) => f.declJa), 'Node 22', '`lint.gateRows367b`', '`docs.gateRows367b`', '`lint.gateInner364b`', '`lint.gateCover362d`', '`tests/lib-w367b-gaterows.mjs`']);
export const A453_WANT = Object.freeze(['R561', 'lint.gateRows367b', 'docs.gateRows367b', 'tests/exp-w361h-kqio.mjs', ...Object.keys(ROWS).map((l) => 'tests/' + l), 'gatesOf', 'runAll', IMPACT, SAME_LEAVES, SURVEY_TEXT, 'SYSTEM_PROMPT には載せない']);
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
export function a453Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 453. 第367便b');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i + 1, j > i ? j : undefined);
}
/** 正本の、来歴と計時を除いた葉の数(数の葉の数も)—— PHYSICS の ④ に書く数。 */
export function leafCount(J) {
  let n = 0, nNum = 0;
  const walk = (x, p) => { if (p === '/meta' || p === '/elapsedS' || /^\/timing\/[^/]+\/wallSec$/.test(p)) return;
    if (x !== null && typeof x === 'object') { const ks = Object.keys(x); if (!ks.length) n++; for (const k of ks) walk(x[k], p + '/' + k); } else { n++; if (typeof x === 'number') nNum++; } };
  walk(J, '');
  return { n, nNum };
}
export const leafText = (s, c) => `\`${s}\` の葉 ${c.n}・うち数の葉 ${c.nNum}`;

/**
 * 文書の検査。F = { physics, spec, postmerge }・kq = checkKqioRun の rows・rr = checkRowMutations の rows・L = { 段の名: leafCount }(無ければ見ない)。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkDocs(F, kq = null, rr = null, L = null) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iP = ph.indexOf('\n〔第365便d — '), iN = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iP >= 0 && iP < iS && (iN < 0 || iS < iN))) bad.push('④ PHYSICS〔第367便b〕の位置(〔第365便d〕の後・〔第328便〕の統括の節の前)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('④ 節の前の空行が 1 つでない');
  if (sec && /\n\n$/.test(sec)) bad.push('④ 節の後ろに空行');
  for (const w of SEC_WANT) if (sec.indexOf(w) < 0) bad.push('④ PHYSICS〔第367便b〕に「' + w.slice(0, 24) + '」が無い');
  if (sec && sec.indexOf(surveyTable()) < 0) bad.push('④ PHYSICS〔第367便b〕の洗い出しの表が lib の表と違う');
  if (sec && kq && sec.indexOf(kqioTable(kq)) < 0) bad.push('④ PHYSICS〔第367便b〕の零試験の表が、いまの器で作った表と違う');
  if (sec && rr && sec.indexOf(rowsTable(rr)) < 0) bad.push('④ PHYSICS〔第367便b〕の行の門の表が、いまの lib で作った表と違う');
  if (sec && L) for (const [s] of STAGES) if (!L[s] || sec.indexOf(leafText(s, L[s])) < 0) bad.push('④ PHYSICS〔第367便b〕の ④ に、段 ' + s + ' の葉の数がいまの正本の数で無い');
  const A = a453Of(F.spec), s = String(F.spec || ''), a451 = s.indexOf('\n## 451. 第365便d'), a453 = s.indexOf('\n## 453. 第367便b');
  if (!(A && a451 >= 0 && a453 > a451)) bad.push('④ AI_SPEC §453(§451 の後)');
  for (const w of A453_WANT) if (A.indexOf(w) < 0) bad.push('④ AI_SPEC §453 に「' + w.slice(0, 24) + '」が無い');
  const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第367便b の塊(ここから)===='), p1 = pm.indexOf('# ==== 第367便b の塊(ここまで)===='), pb = pm.indexOf('# ==== 第365便d の塊(ここまで)===='), pw = pm.indexOf('\nWAVE_IDS="${POST_MERGE_WAVE_IDS-');
  if (!(pb >= 0 && p0 > pb && p1 > p0 && pw > p1 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.gateRows367b docs\.gateRows367b"/.test(pm.slice(p0, p1)))) bad.push('④ post-merge に第367便b の塊(第365便d の塊の後・WAVE_IDS の行の前・2 鍵)');
  const texts = [['PHYSICS〔第367便b〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §453', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const w of NOT_SAY.concat(NG)) if (tx.indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+|BL-\d+/.test(tx)) bad.push('④ ' + nm + ' に報の番号か回答の番号');
  }
  cases.push('④ PHYSICS〔第367便b〕(〔第365便d〕の後・空行 1・必須の語 ' + SEC_WANT.length + '・洗い出しの表 ' + SURVEY.length + ' 行' + (kq ? '・零試験の表 ' + kq.length + ' 行' : '') + (rr ? '・行の門の表 ' + rr.length + ' 行' : '') + (L ? '・段 ' + STAGES.length + ' の葉の数' : '') + ')・AI_SPEC §453(必須の語 ' + A453_WANT.length + ')・post-merge の塊・書かない語と禁句と番号(節・§453)');
  return { bad, cases };
}
