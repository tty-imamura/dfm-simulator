// 第361便f(統括の検証項目 R545・AI_SPEC §437): 道具の直し —— 標準の形の器の、単独の起動の終了コード(尺度の走り直しで構造が変わる葉)の守りの検査
// (QA lint.exitUnstable361f・docs.unstablefix361f)の本体 —— 純関数。呼び手(qa.mjs)がファイルの字を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 終了コード: 標準の形の器(tests/exp-w359*.mjs と、それより後の便の tests/exp-w<便の番号><枝>-<名>.mjs —— 名の型は HARNESS_RE)が、正本を書いた後(最後の writeFileSync( の後)に、
//    「尺度の走り直しで構造が変わる葉(不安定)が正なら終了コード 1」を立てる。型は 3 つ:
//    ・二行の型: 門の行「if (!out.ok) process.exitCode = 1;」(〔第360便c〕の型)と、不安定の行「if (<名>.meta.unstable > 0) { …; process.exitCode = 1; }」
//    ・一行の型: 「if (!out.ok || <名>.meta.unstable > 0) { …; process.exitCode = 1; }」(tests/exp-w360a-softgas.mjs の型)
//    ・渡す型: 器が「finish(<名>.value, <名>.meta.unstable)」と不安定の数を lib に渡し、lib の finish が「<J>.settleUnstable = unstable」と置き、
//      門の関数 gatesOf が「settle: <J>.settleUnstable === 0」を門に持ち、ok が門の全部(Object.values(<J>.gates).every(Boolean))—— 門の行で 1 が立つ。
//    ・宣言の型: 尺度の走り直しで構造が変わる葉を、型を決めて持つ段(tests/exp-w359d-disksum.mjs —— 門の真偽と縮んだ走りの傾きの欄。正本の不安定は 0 でない)。
//      器は門の行だけを持ち、不安定の行を持たない(持つと、単独の起動が毎回 1 で終わり、作り直しの鎖が止まる)—— 葉の型は qa.mjs の behavior.disksum359d が見る。
//    <名> は、器の中で settleRun の値を受ける名(const <名> = settleRun()。一覧 LIST は、在る器の全部と、その型(どちらも欠けたら落ちる)。
// ② PHYSICS〔第361便f〕の位置と必須の語・AI_SPEC §437・post-merge の塊・書かない語。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';

export const DOC_LIB_VERSION = 'w361f-unstablefix-lib-1';

// ① 見る器の名の型(第359便から後の標準の形の器の全部 —— 便の番号を、1 つずつ書かない: 359 と、360 から上の全部)
export const HARNESS_RE = /^exp-w(?:359|3[6-9]\d|[4-9]\d\d|[1-9]\d{3,})[a-z]+-[A-Za-z0-9]+\.mjs$/;
// 器の一覧と型(この便で、二行の型の 2 行目を足した 8 本・一行の型 4 本・渡す型 3 本・宣言の型 1 本 —— 全部で 16 本)
export const LIST = Object.freeze({
  'exp-w359a-gasline.mjs': 'two', 'exp-w359b-gasrule.mjs': 'two', 'exp-w359c-gyroadopt.mjs': 'two', 'exp-w359c-p3tables.mjs': 'two',
  'exp-w359d-disksum.mjs': 'decl', 'exp-w359e-pcols.mjs': 'two', 'exp-w360a-softgas.mjs': 'one', 'exp-w360b-thermorel.mjs': 'two',
  'exp-w360d-kqbody.mjs': 'two', 'exp-w360e-softgasq.mjs': 'pass', 'exp-w361a-r96he.mjs': 'pass', 'exp-w361b-r96h2.mjs': 'pass',
  'exp-w361c-r96box.mjs': 'two',
  'exp-w361e-wallforce.mjs': 'one', 'exp-w361g-parah2.mjs': 'one', 'exp-w361h-kqio.mjs': 'one',   // 統合で足した(この便の、後から入った器)
  'exp-w365a-h2rot2.mjs': 'pass', 'exp-w365b-gasrows.mjs': 'pass', 'exp-w365c-formgrid.mjs': 'pass',   // 統合で足した(第365便の器 —— 渡す型)
  'exp-w368a-gyro.mjs': 'one', 'exp-w368b-heatbudget.mjs': 'one', 'exp-w368b-solar16table.mjs': 'one',   // 統合で足した(第368便の器 —— 一行の型)
  'exp-w369p-paper1decl.mjs': 'pass',   // 第369便p の器(渡す型)
  'exp-w369q-boxrot.mjs': 'pass',   // 第369便q の器(渡す型)
  'exp-w372c-boxcarry.mjs': 'pass',   // 第372便c の器(渡す型)
  'exp-w369m-mmphasedef.mjs': 'pass',   // 第369便m の器(渡す型)
  'exp-w370a-carryforms.mjs': 'two',   // 第370便a の器(二行の型)
  'exp-w370b-twistdesk.mjs': 'one',   // 第370便b の器(一行の型)
  'exp-w370c-gyrodir.mjs': 'one',   // 第370便c の器(一行の型)
  'exp-w370d-dopplershift.mjs': 'one',   // 第370便d の器(一行の型)
  'exp-w370f-keplerdesk.mjs': 'one',   // 第370便f の器(一行の型)
  'exp-w372b-ring.mjs': 'pass',   // 第372便b の器(渡す型)
  'exp-w373a-wholerot.mjs': 'one', 'exp-w373a-pairk.mjs': 'one', 'exp-w373a-planetk.mjs': 'one', 'exp-w373a-ringhist.mjs': 'one', 'exp-w373a-teleaberr.mjs': 'one',   // 第373便a の器(一行の型)
  'exp-w373d-boxmove.mjs': 'pass',   // 第373便d の器(渡す型)
  'exp-w373d-pairsym.mjs': 'pass',   // 第373便d の器(渡す型)
  'exp-w373d-psrshape.mjs': 'pass',   // 第373便d の器(渡す型)
  'exp-w374a-main1pn.mjs': 'pass',   // 第374便a の器(渡す型)
});
export const FIXED_361F = Object.freeze(Object.keys(LIST).filter((n) => LIST[n] === 'two'));
export const GATE_LINE = '  if (!out.ok) process.exitCode = 1;';
export const unstableLine = (v) => `  if (${v}.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }`;

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** 器の中で settleRun の値を受ける名(1 つ)。 */
export function settleNameOf(text) {
  const m = [...String(text || '').matchAll(/\bconst[ \t]+([A-Za-z_$][\w$]*)[ \t]*=[ \t]*settleRun\(/g)];
  return m.length === 1 ? m[0][1] : null;
}
const gateRe = /^[ \t]*if[ \t]*\([ \t]*![ \t]*out\.ok[ \t]*\)[ \t]*process\.exitCode[ \t]*=[ \t]*1[ \t]*;?[ \t]*$/m;
const twoRe = (v) => new RegExp('^[ \\t]*if[ \\t]*\\([ \\t]*' + esc(v) + '\\.meta\\.unstable[ \\t]*>[ \\t]*0[ \\t]*\\)[ \\t]*\\{[^\\n]*\\bprocess\\.exitCode[ \\t]*=[ \\t]*1[ \\t]*;[^\\n]*\\}[ \\t]*$', 'm');
const oneRe = (v) => new RegExp('^[ \\t]*if[ \\t]*\\([ \\t]*![ \\t]*out\\.ok[ \\t]*\\|\\|[ \\t]*' + esc(v) + '\\.meta\\.unstable[ \\t]*>[ \\t]*0[ \\t]*\\)[ \\t]*\\{[^\\n]*\\bprocess\\.exitCode[ \\t]*=[ \\t]*1[ \\t]*;[^\\n]*\\}[ \\t]*$', 'm');
const passRe = (v) => new RegExp('\\bfinish\\([ \\t]*' + esc(v) + '\\.value[ \\t]*,[ \\t]*' + esc(v) + '\\.meta\\.unstable[ \\t]*\\)');
/** 渡す型の器が import する lib の名(「import * as L from './lib-….mjs'」)。 */
export function libOf(text) {
  const m = /^import \* as L from '\.\/(lib-[A-Za-z0-9-]+\.mjs)';$/m.exec(String(text || ''));
  return m ? m[1] : null;
}
/** lib の finish が、不安定の数を門に入れ、ok が門の全部か(字で読む)。 */
export function libPassOf(lib) {
  const t = String(lib || '');
  const f = /^export function finish\(([A-Za-z_$][\w$]*), unstable = 0\) \{\n([\s\S]*?)\n\}\n/m.exec(t);
  if (!f) return { finish: false, set: false, ok: false, gate: false };
  const J = f[1], body = f[2];
  const set = new RegExp('^[ \\t]*' + esc(J) + '\\.settleUnstable = unstable;$', 'm').test(body);
  const ok = new RegExp(esc(J) + '\\.gates = gatesOf\\(' + esc(J) + '\\); ' + esc(J) + '\\.ok = Object\\.values\\(' + esc(J) + '\\.gates\\)\\.every\\(Boolean\\);').test(body);
  const g = /^export function gatesOf\(([A-Za-z_$][\w$]*)\) \{\n([\s\S]*?)\n\}\n/m.exec(t);
  const gate = !!g && new RegExp('^[ \\t]*settle: ' + esc(g[1]) + '\\.settleUnstable === 0,', 'm').test(g[2]);
  return { finish: true, set, ok, gate };
}

/** 器の字 1 本の照らし(型を指定)。L = { 'lib-….mjs': 字 }(渡す型の lib)。 */
export function unstableOf(text, kind, L = {}) {
  const t = String(text || ''), v = settleNameOf(t), iW = t.lastIndexOf('writeFileSync(');
  const after = (re) => { const m = re.exec(t); return { has: !!m, after: !!m && iW >= 0 && m.index > iW }; };
  if (!v) return { ok: false, why: 'settleRun の値を受ける名が 1 つでない' };
  if (kind === 'one') { const r = after(oneRe(v)); return r.has ? (r.after ? { ok: true, v } : { ok: false, why: '一行の型の行が、正本を書く前に在る' }) : { ok: false, why: '一行の型の行(if (!out.ok || ' + v + '.meta.unstable > 0) …)が無い' }; }
  if (kind === 'two') {
    const g = after(gateRe), u = after(twoRe(v));
    if (!g.has || !g.after) return { ok: false, why: '門の行(if (!out.ok) process.exitCode = 1)が、正本を書いた後に無い' };
    if (!u.has) return { ok: false, why: '不安定の行(if (' + v + '.meta.unstable > 0) …)が無い' };
    if (!u.after) return { ok: false, why: '不安定の行が、正本を書く前に在る' };
    return { ok: true, v };
  }
  if (kind === 'decl') {
    const g = after(gateRe), u = after(twoRe(v)), o = after(oneRe(v));
    if (!g.has || !g.after) return { ok: false, why: '門の行(if (!out.ok) process.exitCode = 1)が、正本を書いた後に無い' };
    if (u.has || o.has) return { ok: false, why: '宣言の型の器に不安定の行が在る(単独の起動が毎回 1 で終わる —— 葉の型は qa.mjs の側で見る)' };
    return { ok: true, v };
  }
  if (kind === 'pass') {
    const g = after(gateRe);
    if (!g.has || !g.after) return { ok: false, why: '門の行(if (!out.ok) process.exitCode = 1)が、正本を書いた後に無い' };
    if (!passRe(v).test(t)) return { ok: false, why: '不安定の数を finish に渡す行(finish(' + v + '.value, ' + v + '.meta.unstable))が無い' };
    const ln = libOf(t);
    if (!ln || !(ln in L)) return { ok: false, why: '渡す先の lib が読めない(' + ln + ')' };
    const p = libPassOf(L[ln]);
    if (!(p.finish && p.set && p.ok && p.gate)) return { ok: false, why: '渡す先の lib ' + ln + ' が、不安定の数を門に入れていない(' + JSON.stringify(p) + ')' };
    return { ok: true, v, lib: ln };
  }
  return { ok: false, why: '型の名 ' + kind + ' が無い' };
}

/**
 * 終了コードの検査。H = { 'exp-w359a-gasline.mjs': 字, … }(tests/ の直下の名 → 字 —— 呼び手が HARNESS_RE の名だけを渡す)。
 * L = { 'lib-w360e-softgasq.mjs': 字, … }(渡す型の器が import する lib)。list = 一覧(既定は LIST —— 変異の自己試験で差し替える)。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkUnstable(H, L = {}, list = LIST) {
  const bad = [], cases = [];
  const names = Object.keys(H || {}).filter((n) => HARNESS_RE.test(n)).sort();
  for (const n of Object.keys(list)) if (!names.includes(n)) bad.push('① 一覧の器 ' + n + ' が無い');
  const cnt = { one: 0, two: 0, pass: 0, decl: 0 }, libs = [];
  let nOk = 0, nLine = 0;
  for (const n of names) {
    const k = list[n];
    if (!k) { bad.push('① 器 ' + n + ' が一覧に無い(型を決めて一覧に足す)'); continue; }
    const r = unstableOf(H[n], k, L);
    if (!r.ok) { bad.push('① ' + n + '(' + k + '): ' + r.why); continue; }
    nOk++; cnt[k]++; if (r.lib) libs.push(r.lib);
    if (k === 'two' && FIXED_361F.includes(n)) { const c = String(H[n]).split('\n').filter((l) => l === unstableLine(r.v)).length; if (c === 1) nLine++; else bad.push('① ' + n + ' の足した 1 行が同じ字で 1 つでない(' + c + ')'); }
  }
  cases.push(`① 器 ${names.length} 本(一覧 ${Object.keys(list).length})のうち ${nOk} 本が型どおり(不安定が正なら終了コード 1 —— 二行の型 ${cnt.two}・一行の型 ${cnt.one}・渡す型 ${cnt.pass} —— lib ${libs.length} 本の finish が門 settle に入れて ok は門の全部・宣言の型 ${cnt.decl} —— 門の行だけ)・この便で足した 1 行が同じ字 ${nLine}/${FIXED_361F.length}`);
  return { bad, cases };
}

// ② PHYSICS〔第361便f〕の必須の語
export const SEC_HEAD = '\n〔第361便f — ';
export const SEC_WANT = ['R545', '**① 何が抜けていたか。**', '**② 直した器。**', '**③ 変えていないもの。**', '**④ 正本の作り直し。**', '**⑤ 守りの検査。**', '**⑥ 言わないこと。**',
  '原仮定者の回答(2026-11-29)', '統括の点検で見つけた', '`St.meta.unstable`', '`unstable === 0`', '`tests/exp-w360a-softgas.mjs`', '`if (!out.ok) process.exitCode = 1;`',
  '`tests/exp-w359a-gasline.mjs`', '`tests/exp-w359b-gasrule.mjs`', '`tests/exp-w359c-gyroadopt.mjs`', '`tests/exp-w359c-p3tables.mjs`', '`tests/exp-w359d-disksum.mjs`',
  '`tests/exp-w359e-pcols.mjs`', '`tests/exp-w360b-thermorel.mjs`', '`tests/exp-w360d-kqbody.mjs`', '`tests/exp-w361c-r96box.mjs`',
  '`tests/exp-w360e-softgasq.mjs`', '`tests/exp-w361a-r96he.mjs`', '`tests/exp-w361b-r96h2.mjs`', '`settle`', '`pcols-359e`', 'Node 22', '不安定 0', '〔第360便c〕',
  '`lint.exitUnstable361f`', '`docs.unstablefix361f`', '`tests/lib-w361f-unstablefix.mjs`'];
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
export function a437Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 437. 第361便f');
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
  const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iD = ph.indexOf('\n〔第361便d — '), iT = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iD >= 0 && iD < iS && iT > iS)) bad.push('② PHYSICS〔第361便f〕の位置(〔第361便d〕の後・〔第328便 — 統括〕の前)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('② 節の前の空行が 1 つでない');
  if (sec && /\n\n$/.test(sec)) bad.push('② 節の後ろに空行');
  for (const w of SEC_WANT) if (sec.indexOf(w) < 0) bad.push('② PHYSICS〔第361便f〕に「' + w.slice(0, 24) + '」が無い');
  const A = a437Of(F.spec), s = String(F.spec || ''), a435 = s.indexOf('\n## 435. 第361便d'), a437 = s.indexOf('\n## 437. 第361便f');
  if (!(A && a435 >= 0 && a437 > a435 && ['R545', 'lint.exitUnstable361f', 'docs.unstablefix361f', 'process.exitCode', 'unstable', 'settle', 'SYSTEM_PROMPT には載せない'].every((w) => A.indexOf(w) >= 0))) bad.push('② AI_SPEC §437(§435 の後・必須の語)');
  const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第361便f の塊(ここから)===='), p1 = pm.indexOf('# ==== 第361便f の塊(ここまで)===='), pd = pm.indexOf('# ==== 第361便d の塊(ここまで)====');
  if (!(p0 > pd && pd >= 0 && p1 > p0 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.exitUnstable361f docs\.unstablefix361f"/.test(pm.slice(p0, p1)))) bad.push('② post-merge に第361便f の塊(第361便d の塊の後・2 鍵)');
  const texts = [['PHYSICS〔第361便f〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §437', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const w of NOT_SAY.concat(NG)) if (tx.indexOf(w) >= 0) bad.push('② ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+/.test(tx)) bad.push('② ' + nm + ' に報の番号か回答の番号');
  }
  cases.push('② PHYSICS〔第361便f〕(〔第361便d〕の後・空行 1・必須の語 ' + SEC_WANT.length + ')・AI_SPEC §437・post-merge の塊・書かない語と禁句と番号(節・§437)');
  return { bad, cases };
}
