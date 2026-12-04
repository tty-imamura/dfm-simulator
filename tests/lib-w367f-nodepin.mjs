// 第367便f(統括の検証項目 R565・AI_SPEC §457): 道具の直し —— Node の版を、小さい版まで 1 か所に宣言する + 零試験の「正本との差」の幅を、門より締める。
// 検査(QA lint.nodePin367f・docs.nodePin367f)の本体 —— 純関数。呼び手(qa.mjs)が、ファイルの字と正本の JSON を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 宣言 DECL(凍結): node.ci = workflows の `node-version` の値(7 か所 —— 全部この字)・node.canon = 正本(tests/out/*.json)を作る版・zeroWidth = 零試験の、正本との差の幅。
// ② zeroWithin: qa の比べ(behavior.gasrows365b の ②・behavior.formgrid365c の ②)が読む式 —— 2 つとも有限の数で、差の絶対値が幅の内。文字の "0" は数でないので false。
// ③ checkWorkflows: workflows の字(ファイルの名 → 字)の `node-version` の値の全部が node.ci と同じ字・数が 7・`.nvmrc` が無い。
// ④ checkQaText: qa の 2 か所の比べが、この lib の幅を読む字(QA_EXPR)を、ちょうど 1 回ずつ持つ・直す前の条件の字(QA_PRE)も残る・job ごとの宣言(第356便f)の Node の字が node.ci。
// ⑤ zeroMutations: 正本の零試験の値を、幅の 2 倍ずらした写し → 落ちる・幅の半分ずらした写し → 通る・値を "0"(文字)にした写し → 落ちる(4 つの零試験のそれぞれ)。
// ⑥ checkDocs: PHYSICS〔第367便f〕の位置と必須の語と表の数・AI_SPEC §457・post-merge の塊・書かない語。
// 門(各器の DECL.zero)・正本の数・器・各器の lib は、変えていない。CI の Node は、いま解決されている版と同じ字なので、CI の結果は変わらない。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';

export const LIB_VERSION = 'w367f-nodepin-lib-1';

const deepFreeze = (o) => { for (const v of Object.values(o)) if (v && typeof v === 'object') deepFreeze(v); return Object.freeze(o); };

// ① 宣言。zeroWidth の決め(走行の前に固定): 幅 = 門 ÷ 100。測った差(Node 22.23.5 と 24.22.3 の大きい方)が幅 ÷ 4 を超える時は、幅 = 門 ÷ 10。
//    それでも測った差が幅 ÷ 2 を超える時は、締めない。measured = 測った差(Node 24.22.3 —— Node 22.23.5 では 4 つとも 0)。
export const DECL = deepFreeze({
  node: { ci: '24.22.3', canon: '22.23.5' },
  workflowsNodeCount: 7,
  workflows: { 'ci.yml': 3, 'nightly.yml': 2, 'paper2.yml': 1, 'paper3.yml': 1 },
  zeroWidth: {
    '365b': { z1: 1e-14, z2: 1e-14, z3: 1e-8 },
    '365c': { z1: 1e-13 },
  },
  gate: { '365b': { z1: 1e-12, z2: 1e-12, z3: 1e-6 }, '365c': { z1: 1e-12 } },
  measured: { '365b': { z1: 0, z2: 1.5906303563513732e-16, z3: 0 }, '365c': { z1: 4.0476949032360774e-14 } },
  canonFile: { '365b': 'tests/out/gasrows-365b.json', '365c': 'tests/out/formgrid-365c.json' },
  // 締めない零試験(いまの比べが、決めの幅より、もう狭いか同じ)
  kept: [
    { wave: '365a', k: 'z3', gate: 1e-3, now: '差 ≤ 1e-6(門の 1000 分の 1)', measured: 4.238020445690438e-8 },
    { wave: '365c', k: 'z3', gate: 1e-6, now: '相対 1e-6', measured: 0 },
    { wave: '365c', k: 'z4', gate: 1e-14, now: '相対 1e-6', measured: 0 },
  ],
});

/** 幅の決め(DECL の幅を作り直す式 —— 検査が、宣言の幅とこの式の答えが同じかを見る)。締めない時は null。 */
export function widthRule(gate, measured) {
  let w = gate / 100;
  if (measured > w / 4) w = gate / 10;
  if (measured > w / 2) return null;
  return w;
}

/** ② qa の比べが読む式: 2 つとも有限の数で、差の絶対値が幅の内。 */
export function zeroWithin(mine, canon, width) {
  return typeof mine === 'number' && typeof canon === 'number' && typeof width === 'number'
    && Number.isFinite(mine) && Number.isFinite(canon) && Number.isFinite(width) && width > 0 && Math.abs(mine - canon) <= width;
}

// ④ qa の 2 か所の字(直す前の条件 QA_PRE は残し、足した条件 QA_EXPR を後ろに足した)。
export const QA_IMPORT = "const NP367f = await import('file://' + path.join(ROOT, 'tests', 'lib-w367f-nodepin.mjs'));   // 第367便f: 零試験の、正本との差の幅";
export const QA_PRE = Object.freeze({
  '365b': "['z1', 'z2', 'z3'].every((k) => Z[k].ok && J.pure.scenes[k].ok === true && Math.abs(Z[k].max - J.pure.scenes[k].max) <= L.DECL.zero[k]",
  '365c': "Z.z1.max <= L.DECL.zero.z1 && J.pure.scenes.z1.max <= L.DECL.zero.z1",
});
export const QA_EXPR = Object.freeze({
  '365b': " && NP367f.zeroWithin(Z[k].max, J.pure.scenes[k].max, NP367f.DECL.zeroWidth['365b'][k])",
  '365c': " && NP367f.zeroWithin(Z.z1.max, J.pure.scenes.z1.max, NP367f.DECL.zeroWidth['365c'].z1)",
});
/** qa の式を、その字のまま回す(変異の自己試験 —— Z = 作り直しの値・J = 正本の写し)。 */
export function qaExprFn(wave) {
  const body = QA_EXPR[wave].replace(/^ && /, '');
  if (wave === '365b') return (NP367f, Z, J) => ['z1', 'z2', 'z3'].every((k) => Function('NP367f', 'Z', 'J', 'k', 'return ' + body)(NP367f, Z, J, k));
  return (NP367f, Z, J) => Function('NP367f', 'Z', 'J', 'return ' + body)(NP367f, Z, J);
}

const nodeVersions = (t) => [...String(t).matchAll(/^\s*node-version:\s*([^\s#]+)/gm)].map((m) => m[1]);

/** ③ workflows の字(ファイルの名 → 字)と .nvmrc の有無。 */
export function checkWorkflows(W, nvmrcExists) {
  const bad = [], cases = [];
  let n = 0;
  const per = {};
  for (const [f, t] of Object.entries(W)) {
    const v = nodeVersions(t); if (!v.length) continue;
    per[f] = v.length; n += v.length;
    for (const x of v) if (x !== DECL.node.ci) bad.push('③ ' + f + ' の node-version ' + x + ' ≠ 宣言 ' + DECL.node.ci);
  }
  if (n !== DECL.workflowsNodeCount) bad.push('③ node-version の数 ' + n + ' ≠ 宣言 ' + DECL.workflowsNodeCount);
  const srt = (o) => JSON.stringify(Object.entries(o).sort());
  if (srt(per) !== srt(DECL.workflows)) bad.push('③ ファイルごとの node-version の数 ' + JSON.stringify(per) + ' ≠ 宣言 ' + JSON.stringify(DECL.workflows));
  if (nvmrcExists) bad.push('③ .nvmrc が在る(宣言は lib の 1 か所 + workflows の字)');
  cases.push('③ workflows の node-version ' + n + ' か所(' + Object.entries(per).map(([f, c]) => f + ' ' + c).join('・') + ')= ' + DECL.node.ci + '・.nvmrc なし');
  return { bad, cases };
}

/** ④ qa の字。 */
export function checkQaText(qa) {
  const bad = [], cases = [];
  const cnt = (s) => String(qa).split(s).length - 1;
  for (const w of ['365b', '365c']) {
    const full = QA_PRE[w] + QA_EXPR[w];
    if (cnt(full) !== 1) bad.push('④ qa の ' + w + ' の比べが「直す前の条件 + 足した条件」の字で 1 回でない(' + cnt(full) + ')');
    if (cnt(QA_EXPR[w]) !== 1) bad.push('④ qa の ' + w + ' の足した条件の字が 1 回でない(' + cnt(QA_EXPR[w]) + ')');
  }
  if (cnt(QA_IMPORT) !== 2) bad.push('④ qa の lib の読み込みの行が 2 回でない(' + cnt(QA_IMPORT) + ')');
  const d = /const DECL356F = \{[\s\S]*?\n {2}\};/.exec(String(qa));
  const nv = d ? [...d[0].matchAll(/\bnode: '([^']*)'/g)].map((m) => m[1]) : [];
  if (nv.length !== 2 || nv.some((x) => x !== DECL.node.ci)) bad.push('④ job ごとの宣言(第356便f)の Node の字 ' + (nv.join('・') || 'なし') + ' ≠ ' + DECL.node.ci);
  cases.push('④ qa の 2 か所の比べ(behavior.gasrows365b の ②・behavior.formgrid365c の ②)が、直す前の条件のまま、lib の幅を読む条件を足した字・job ごとの宣言の Node ' + nv.join('・'));
  return { bad, cases };
}

/** ⑤ 変異(正本の写しに当てる)。canon = { '365b': J, '365c': J }。Z = 正本の値そのもの(正本を作る版では、作り直しの値と同じ)。 */
export function zeroMutations(canon, NP) {
  const bad = [], cases = [], rows = [];
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const zOf = (J, ks) => Object.fromEntries(ks.map((k) => [k, { ok: true, max: J.pure.scenes[k].max }]));
  for (const [w, ks0] of [['365b', ['z1', 'z2', 'z3']], ['365c', ['z1']]]) {
    const J0 = canon[w]; if (!J0) { bad.push('⑤ 正本 ' + w + ' が読めない'); continue; }
    const fn = qaExprFn(w), Z = zOf(J0, ks0);
    const base = fn(NP, Z, J0);
    if (base !== true) bad.push('⑤ ' + w + ' 元のまま で落ちる');
    for (const k of ks0) {
      const wd = DECL.zeroWidth[w][k];
      for (const [op, f, want] of [['幅の 2 倍ずらす', (v) => v + 2 * wd, false], ['幅の半分ずらす', (v) => v + wd / 2, true], ['値を "0"(文字)に', () => '0', false]]) {
        const J = clone(J0); J.pure.scenes[k].max = f(J.pure.scenes[k].max);
        const got = fn(NP, Z, J);
        if (got !== want) bad.push('⑤ ' + w + ' ' + k + ' ' + op + ' → ' + (got ? '通る' : '落ちる') + '(期待 ' + (want ? '通る' : '落ちる') + ')');
        rows.push({ wave: w, k, op, width: wd, want, got });
      }
    }
  }
  cases.push('⑤ 変異 ' + rows.length + ' 通り(4 つの零試験 × 幅の 2 倍・半分・文字の "0")—— ' + rows.filter((r) => r.got === r.want).length + '/' + rows.length + ' が期待のとおり');
  return { bad, cases, rows };
}

/** ①' 宣言の幅が決めの式の答えと同じ・測った差が幅の 0.5 倍以下。 */
export function checkDecl() {
  const bad = [], cases = [];
  for (const [w, o] of Object.entries(DECL.zeroWidth)) for (const [k, wd] of Object.entries(o)) {
    const r = widthRule(DECL.gate[w][k], DECL.measured[w][k]);
    if (r !== wd) bad.push('① ' + w + ' ' + k + ' の幅 ' + wd + ' ≠ 決めの式の答え ' + r);
    if (!(DECL.measured[w][k] <= wd / 2)) bad.push('① ' + w + ' ' + k + ' の測った差が幅の半分を超える');
  }
  if (!/^\d+\.\d+\.\d+$/.test(DECL.node.ci) || !/^\d+\.\d+\.\d+$/.test(DECL.node.canon)) bad.push('① Node の版が小さい版までの字でない');
  cases.push('① 宣言: Node ' + DECL.node.ci + '(workflows)・' + DECL.node.canon + '(正本)・幅 ' + Object.entries(DECL.zeroWidth).map(([w, o]) => Object.entries(o).map(([k, v]) => w + ' ' + k + ' ' + v).join('・')).join('・') + '(決めの式の答えと同じ)');
  return { bad, cases };
}

// ⑥ 文書
export const SEC_HEAD = '〔第367便f — Node の版の固定と、零試験の、正本との差の幅〕';
export function secOf(ph) {
  const i = String(ph).indexOf('\n' + SEC_HEAD); if (i < 0) return '';
  const m = /\n〔第\d+便[a-z]* — |\n〔第\d+便 — |\n## /g; m.lastIndex = i + 2; const z = m.exec(ph);
  return ph.slice(i + 1, z ? z.index : ph.length);
}
export function specOf(spec) {
  const i = String(spec).search(/\n## 457\. 第367便f/); if (i < 0) return '';
  const r = spec.slice(i + 1), z = r.search(/\n## /); return z < 0 ? r : r.slice(0, z);
}
export const waveName = (w) => '第' + w.slice(0, 3) + '便' + w.slice(3);
export const fmt = (x) => x === 0 ? '0' : x.toExponential(2).replace(/\.?0+e/, 'e').replace('e+', 'e');
export function checkDocs(F) {
  const bad = [], cases = [];
  const ph = F.physics || '', sec = secOf(ph), ai = specOf(F.spec || ''), pm = F.postmerge || '';
  const iS = ph.indexOf('\n' + SEC_HEAD), iD = ph.indexOf('\n〔第365便d — '), iT = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iD >= 0 && iD < iS && iT >= 0 && iS < iT)) bad.push('① PHYSICS〔第367便f〕の位置(〔第365便d〕の後・〔第328便 — 統括〕の前)');
  const WANT = ['R565', '`tests/lib-w367f-nodepin.mjs`', '`lint.nodePin367f`', '`docs.nodePin367f`', '`node-version: ' + DECL.node.ci + '`', DECL.node.canon, '7 か所', '門 ÷ 100', '門 ÷ 10', '正本の数の葉は、前と同じ', '門の値は、変えていない', 'CI の結果は', '版を上げる時', '洗い出し'];
  for (const x of WANT) if (sec.indexOf(x) < 0) bad.push('① PHYSICS〔第367便f〕に「' + x + '」が無い');
  // 表の数(後の幅)が宣言と同じ
  for (const [w, o] of Object.entries(DECL.zeroWidth)) for (const [k, wd] of Object.entries(o)) {
    const row = sec.split('\n').find((l) => l.startsWith('| ' + waveName(w) + ' | ' + k + ' |'));
    if (!row || row.indexOf('差 ≤ ' + fmt(wd)) < 0 || row.indexOf(fmt(DECL.gate[w][k])) < 0) bad.push('② PHYSICS〔第367便f〕の表の行 ' + waveName(w) + ' ' + k + ' の幅か門が宣言と違う');
  }
  cases.push('① PHYSICS〔第367便f〕(〔第365便d〕の後・〔第328便 — 統括〕の前・必須の語 ' + WANT.length + ')/ ② 表の後の幅 4 つ = 宣言');
  if (!(ai && ['R565', 'lint.nodePin367f', 'docs.nodePin367f', DECL.node.ci, DECL.node.canon, 'SYSTEM_PROMPT には載せない'].every((x) => ai.indexOf(x) >= 0))) bad.push('③ AI_SPEC §457(必須の語)');
  for (const [w, o] of Object.entries(DECL.zeroWidth)) for (const [k, wd] of Object.entries(o)) if (ai.indexOf(fmt(wd)) < 0) bad.push('③ AI_SPEC §457 に幅 ' + w + ' ' + k + ' ' + fmt(wd) + ' が無い');
  const p0 = pm.indexOf('# ==== 第367便f の塊(ここから)===='), p1 = pm.indexOf('# ==== 第367便f の塊(ここまで)===='), pc = pm.indexOf('# ==== 第365便d の塊(ここまで)===='), pw = pm.indexOf('WAVE_IDS="${POST_MERGE_WAVE_IDS-');
  if (!(pc >= 0 && p0 > pc && p1 > p0 && pw > p1 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.nodePin367f docs\.nodePin367f"/.test(pm.slice(p0, p1)))) bad.push('③ post-merge に第367便f の塊(第365便d の塊の後・WAVE_IDS の前)');
  cases.push('③ AI_SPEC §457(必須の語・幅 4 つ)・post-merge の塊');
  const stripQ = (t) => String(t || '').replace(/「[^」]*」/g, '');
  for (const [nm, tx] of [['PHYSICS〔第367便f〕', sec], ['AI_SPEC §457', ai]]) {
    for (const w of NG) if (String(tx).indexOf(w) >= 0) bad.push('④ ' + nm + ' に禁句(' + w.length + ' 字)');
    for (const w of NOT_SAY) if (stripQ(tx).indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない語');
    if (/第\d+報|\bAN\d|\bBL-\d/.test(tx)) bad.push('④ ' + nm + ' に報や項の番号');
  }
  cases.push('④ 禁句・書かない語・報や項の番号');
  return { bad, cases };
}
