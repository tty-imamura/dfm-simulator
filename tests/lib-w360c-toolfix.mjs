// 第360便c(統括の検証項目 R537・AI_SPEC §429): 道具の直し 2 つの守りの検査(QA lint.exitCode360c・docs.toolfix360c)の本体 —— 純関数。
// 呼び手(qa.mjs)がファイルの字を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 終了コード: 標準の形の器(tests/exp-w359*.mjs・tests/exp-w360*.mjs —— 在るものだけ)が、正本を書いた後(最後の writeFileSync( の後)に、
//    判定が落ちたとき(正本の ok が false)の終了コードを立てる行を持つ。形は「if (!out.ok) process.exitCode = 1」(空白の違いは許す)。
//    条件が「!out.ok」で始まり「|| …」で落ちの条件を足す形(同じ行で process.exitCode = 1 を立てる)も同じ型として数える。
//    第358便までの器は見ない(直していない)。
// ② PHYSICS〔第360便c〕の位置と必須の語・AI_SPEC §429・post-merge の塊・書かない語。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';

export const DOC_LIB_VERSION = 'w360c-toolfix-lib-1';

// ① 見る器の名の型(第359便・第360便の標準の形の器)
export const HARNESS_RE = /^exp-w(?:359|360)[a-z]+-[A-Za-z0-9]+\.mjs$/;
// 終了コードの行(行の全体 —— 空白の違いは許す)。2 つめは「!out.ok || …」の条件で、同じ行で 1 を立てる形
export const EXIT_RE = [
  /^[ \t]*if[ \t]*\([ \t]*![ \t]*out\.ok[ \t]*\)[ \t]*process\.exitCode[ \t]*=[ \t]*1[ \t]*;?[ \t]*$/m,
  /^[ \t]*if[ \t]*\([ \t]*![ \t]*out\.ok[ \t]*\|\|[^\n]*\)[ \t]*\{[^\n]*\bprocess\.exitCode[ \t]*=[ \t]*1[ \t]*;[^\n]*\}[ \t]*$/m,
];
// 第359便の器 6 本(この便で 1 行を足した —— 在ることも見る)
export const FIXED_359 = Object.freeze(['exp-w359a-gasline.mjs', 'exp-w359b-gasrule.mjs', 'exp-w359c-gyroadopt.mjs', 'exp-w359c-p3tables.mjs', 'exp-w359d-disksum.mjs', 'exp-w359e-pcols.mjs']);
export const EXIT_LINE_359 = '  if (!out.ok) process.exitCode = 1;';

/** 器の字 1 本の照らし: 終了コードの行が在るか・最後の writeFileSync( の後か。 */
export function exitLineOf(text) {
  const t = String(text || '');
  let m = null;
  for (const re of EXIT_RE) { m = re.exec(t); if (m) break; }
  const iW = t.lastIndexOf('writeFileSync(');
  return { has: !!m, after: !!m && iW >= 0 && m.index > iW, line: m ? m[0].trim() : '' };
}

/**
 * 終了コードの検査。H = { 'exp-w359a-gasline.mjs': 字, … }(tests/ の直下の名 → 字 —— 呼び手が HARNESS_RE の名だけを渡す)。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkExitCode(H) {
  const bad = [], cases = [];
  const names = Object.keys(H || {}).filter((n) => HARNESS_RE.test(n)).sort();
  for (const n of FIXED_359) if (!names.includes(n)) bad.push('① 第359便の器 ' + n + ' が無い');
  let nOk = 0, n359 = 0;
  for (const n of names) {
    const r = exitLineOf(H[n]);
    if (!r.has) bad.push('① ' + n + ' に終了コードの行(if (!out.ok) process.exitCode = 1)が無い');
    else if (!r.after) bad.push('① ' + n + ' の終了コードの行が、正本を書く前に在る');
    else nOk++;
    if (FIXED_359.includes(n)) { const c = String(H[n]).split('\n').filter((l) => l === EXIT_LINE_359).length; if (c === 1) n359++; else bad.push('① ' + n + ' の足した 1 行が同じ字で 1 つでない(' + c + ')'); }
  }
  cases.push(`① 器 ${names.length} 本(tests/exp-w359*・exp-w360* の在るもの)のうち ${nOk} 本が、正本を書いた後に終了コードの行を持つ・第359便の 6 本の足した 1 行が同じ字 ${n359}/6`);
  return { bad, cases };
}

// ② PHYSICS〔第360便c〕の必須の語
export const SEC_HEAD = '\n〔第360便c — ';
export const SEC_WANT = ['R537', '**① 何を直したか。**', '**② 終了コード。**', '**③ Node の版をまたぐ作り直し。**', '**④ 守りの検査。**', '**⑤ 言わないこと。**',
  '`if (!out.ok) process.exitCode = 1;`', '`tests/exp-w359a-gasline.mjs`', '`tests/exp-w359e-pcols.mjs`', '第358便までの器', '`pcols-359e`', '〔第359便e〕',
  '`Math.pow`', 'v22.23.5', 'v24.22.3', '180', '114', '60', '20 万', '約 10%', '`settleRun`', 'Node 22', '`lint.exitCode360c`', '`docs.toolfix360c`', '`tests/lib-w360c-toolfix.mjs`'];
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
export function a429Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 429. 第360便c');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i + 1, j > i ? j : undefined);
}

/**
 * 文書の検査。F = { physics, spec, postmerge }。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkDocs(F) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iF = ph.indexOf('\n〔第359便f — '), iT = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iF >= 0 && iF < iS && iT > iS)) bad.push('② PHYSICS〔第360便c〕の位置(〔第359便f〕の後・〔第328便 — 統括〕の前)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('② 節の前の空行が 1 つでない');
  if (iS >= 0 && sec && sec.endsWith('\n')) bad.push('② 節の後ろに空行が在る');
  for (const w of SEC_WANT) if (sec.indexOf(w) < 0) bad.push('② PHYSICS〔第360便c〕に「' + w.slice(0, 24) + '」が無い');
  const A = a429Of(F.spec), s = String(F.spec || ''), a426 = s.indexOf('\n## 426. 第359便f'), a429 = s.indexOf('\n## 429. 第360便c');
  if (!(A && a426 >= 0 && a429 > a426 && ['R537', 'lint.exitCode360c', 'docs.toolfix360c', 'process.exitCode', 'Math.pow', 'Node 22', 'SYSTEM_PROMPT には載せない'].every((w) => A.indexOf(w) >= 0))) bad.push('② AI_SPEC §429(§426 の後・必須の語)');
  const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第360便c の塊(ここから)===='), p1 = pm.indexOf('# ==== 第360便c の塊(ここまで)===='), pf = pm.indexOf('# ==== 第359便f の塊(ここまで)====');
  if (!(p0 > pf && pf >= 0 && p1 > p0 && /lint\.exitCode360c docs\.toolfix360c/.test(pm.slice(p0, p1)))) bad.push('② post-merge に第360便c の塊(第359便f の塊の後・2 鍵)');
  const texts = [['PHYSICS〔第360便c〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §429', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const w of NOT_SAY.concat(NG)) if (tx.indexOf(w) >= 0) bad.push('② ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+/.test(tx)) bad.push('② ' + nm + ' に報の番号か回答の番号');
  }
  cases.push('② PHYSICS〔第360便c〕(〔第359便f〕の後・空行 1・必須の語 ' + SEC_WANT.length + ')・AI_SPEC §429・post-merge の塊・書かない語と禁句と番号(節・§429)');
  return { bad, cases };
}
