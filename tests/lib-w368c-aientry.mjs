// 第368便c(統括の検証項目 R568・AI_SPEC §460): アプリの html の頭の、AI 向けの案内と、円盤引きずりの検証の経過の文書 —— 検査(QA docs.aiEntry368c・docs.diskdrag368c)の本体。
// 純関数。呼び手(qa.mjs)が、ファイルの字と「ファイルが在るか」の関数を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① checkHtml: html の 2 行めが AI 向けのコメント(`<html` の前)—— 日本語と英語・DFM まとめの raw の道と描いた頁の道・現実の宇宙を主張しない旨・コメントの中に
//    ASCII の二重のハイフンが無い・禁句と製品の名が無い。`theme-color` の直後に `<meta name="description">` と `<link rel="alternate" type="text/markdown">`(href = raw の道)。
//    道が指す `docs/DFM_SUMMARY.md` が実在する。前の名(決定力場モデル・英語の前の名)が 0 か所・新しい名が og の 2 行に在る。
// ② checkDocs: PHYSICS〔第368便c〕の位置(〔第367便 — 統括〕の後・「## 7.」の前)と、引いた原仮定者の文(原文のまま)と、必須の数・AI_SPEC §460・構成案の論文 3 の円盤引きずりの段・
//    post-merge の塊・書かない語(言い切りの語は鉤括弧の外・禁句は引用も含めて —— ただし語「フィット」は、原仮定者の文(2026-12-07)と節の題に在るので、この 2 つの検査の禁句から外す)。
// 計算・エンジン・内蔵の本・受理器・🛟 は、変えていない。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';

export const LIB_VERSION = 'w368c-aientry-lib-1';

const rv = (t) => t.split('').reverse().join('');
const deepFreeze = (o) => { for (const v of Object.values(o)) if (v && typeof v === 'object') deepFreeze(v); return Object.freeze(o); };

export const DECL = deepFreeze({
  summaryPath: 'docs/DFM_SUMMARY.md',
  rawUrl: 'https://raw.githubusercontent.com/tty-imamura/dfm-simulator/main/docs/DFM_SUMMARY.md',
  pageUrl: 'https://tty-imamura.github.io/dfm-simulator/docs/DFM_SUMMARY.html',
  newName: { ja: '決定力場力学', en: 'Determinacy-Field Mechanics' },
  // 前の名(逆さの字で持つ —— この lib の字が、前の名を数える走査に当たらないように)
  oldNames: [rv('ルデモ場力定決'), rv('ledoM dleiF ycanimreteD')],
  commentWant: ['AI の方へ', '決定力場力学(DFM)', '現実の宇宙を主張しません', 'DFM まとめ', 'For AI readers', 'Determinacy-Field Mechanics (DFM)',
    'makes no claim about the real universe'],
  metaDesc: '<meta name="description" content="',
  linkAlt: '<link rel="alternate" type="text/markdown" href="https://raw.githubusercontent.com/tty-imamura/dfm-simulator/main/docs/DFM_SUMMARY.md"',
  themeColor: '<meta name="theme-color" content="#0b0e1a">',
});

// 禁句(語「フィット」を外した写し)
const FIT = String.fromCodePoint(0x30d5, 0x30a3, 0x30c3, 0x30c8);
export const NG368C = NG.filter((w) => w !== FIT);

/** ① html の頭の案内 */
export function checkHtml(html, exists) {
  const bad = [], cases = [];
  const t = String(html || '');
  const lines = t.split('\n');
  if (lines[0] !== '<!DOCTYPE html>') bad.push('① 1 行めが <!DOCTYPE html> でない');
  if (!String(lines[1] || '').startsWith('<!--')) bad.push('① 2 行めが AI 向けのコメントの始まりでない');
  const c0 = t.indexOf('<!--'), c1 = t.indexOf('-->', c0 + 4), h0 = t.indexOf('<html');
  const com = c0 >= 0 && c1 > c0 ? t.slice(c0 + 4, c1) : '';
  if (!(c0 >= 0 && c1 > c0 && h0 > c1)) bad.push('① AI 向けのコメントが <html の前に無い');
  if (com.indexOf('--') >= 0) bad.push('① コメントの中に ASCII の二重のハイフン');
  for (const w of DECL.commentWant) if (com.indexOf(w) < 0) bad.push('① コメントに「' + w + '」が無い');
  for (const u of [DECL.rawUrl, DECL.pageUrl]) if (com.indexOf(u) < 0) bad.push('① コメントに道 ' + u + ' が無い');
  for (const w of NG368C) if (com.indexOf(w) >= 0) bad.push('① コメントに禁句(' + w.length + ' 字)');
  cases.push(`① 2 行めのコメント ${com.length} 字(<html の前・必須の字 ${DECL.commentWant.length}・道 2)`);
  const iT = t.indexOf(DECL.themeColor + '\n'), head = t.slice(0, t.indexOf('</head>') > 0 ? t.indexOf('</head>') : 0);
  const after = iT >= 0 ? t.slice(iT + DECL.themeColor.length + 1) : '';
  const l1 = after.split('\n')[0] || '', l2 = after.split('\n')[1] || '';
  if (!(l1.startsWith(DECL.metaDesc) && l1.indexOf(DECL.newName.ja) >= 0 && l1.indexOf('docs/DFM_SUMMARY') >= 0)) bad.push('② theme-color の直後に meta description(新しい名と docs/DFM_SUMMARY)が無い');
  if (!l2.startsWith(DECL.linkAlt)) bad.push('② meta の直後に link rel="alternate" type="text/markdown"(raw の道)が無い');
  if (head.split('<meta name="description"').length !== 2) bad.push('② head の meta description が 1 つでない');
  cases.push('② meta description と link alternate(theme-color の直後)');
  const pth = DECL.rawUrl.replace(/^https:\/\/raw\.githubusercontent\.com\/tty-imamura\/dfm-simulator\/main\//, '');
  if (pth !== DECL.summaryPath || !exists(DECL.summaryPath)) bad.push('③ 道が指す ' + DECL.summaryPath + ' が実在しない');
  const pg = DECL.pageUrl.replace(/^https:\/\/tty-imamura\.github\.io\/dfm-simulator\//, '');
  if (!exists(pg)) bad.push('③ 描いた頁の道が指す ' + pg + ' が実在しない');
  cases.push('③ 指す先 ' + DECL.summaryPath + '・' + pg + ' が実在');
  for (const w of DECL.oldNames) { const n = t.split(w).length - 1; if (n) bad.push('④ 前の名が ' + n + ' か所(' + w.length + ' 字)'); }
  const og = lines.filter((l) => l.startsWith('<meta property="og:title"') || l.startsWith('<meta property="og:description"'));
  if (!(og.length === 2 && og.every((l) => l.indexOf(DECL.newName.ja + '(DFM)') >= 0))) bad.push('④ og の 2 行に新しい名が無い');
  if (t.split(DECL.newName.en).length - 1 < 3) bad.push('④ 英語の新しい名が 3 か所より少ない(コメント・meta・説明)');
  cases.push('④ 前の名 0 か所・新しい名(og 2 行・英語)');
  return { bad, cases };
}

// ② 文書
export const SEC_HEAD = '〔第368便c — 円盤引きずり: 強い区間・環の形へのフィット・未解決〕';
// 原仮定者の文(原文のまま —— 日付つきで節に在る事)
export const QUOTES = [
  ['2026-12-07', '円盤引きずりは、引きずり半径の、手前と奥の差分になるので、赤道面からの距離が引きずり半径を超えると、急激に減衰する。ただし斜め方向も差分は有るので、厳密にはゼロではない'],
  ['2026-12-07', '円盤引きずりは、距離rにおいて、赤道面からの高さzが十分に小さい場合は、z/rに比例する。円盤引きずりは、角速度を維持するので、速度がrに比例する。組み合わせると、源の重力が十分に支配的な範囲では、円盤引きずりの速度がzに比例する区間がある'],
  ['2026-12-07', '扁平な天体は、赤道面方向の円盤引きずりが強いと想定する'],
  ['2026-12-07', '補足。円盤引きずりの影響が強い区間を、環の形状にフィットさせれば、赤道面に引き付ける力は未解決で良い。円盤引きずりに、軌道を安定させる効果があり、摩擦で赤道面に近付くのであれば、解決する'],
  ['2026-11-10', '回転引きずりは、引きずり半径の、手前と奥の差分になるので、赤道面からの距離が引きずり半径を超えると、急激に減衰する。ただし斜め方向も差分は有るので、厳密にはゼロではない'],
  ['2026-11-11', '回転引きずりは、距離rにおいて、赤道面からの高さzが十分に小さい場合は、z/rに比例する。回転引きずりは、角速度を維持するので、速度がrに比例する。組み合わせると、源の重力が十分に支配的な範囲では、回転引きずりの速度がzに比例する区間がある'],
  ['2026-11-15', '鉛直の型は有力。方位の型が同時に効いても良い。'],
  ['2026-12-07', '銀河の円盤部は、連鎖的に引きずられており、公転速度の遠心力への影響は見た目より小さい。この差を計算すれば、銀河の円盤部の引きずりを逆算出来る'],
];
export const SEC_WANT = ['R568', '`tests/lib-w368c-aientry.mjs`', '`docs.aiEntry368c`', '`docs.diskdrag368c`', '強い区間 → 環の形へのフィット → 未解決',
  '2R_eq = 10.36 m', '約 10 m', '自由にした数は 0', '6.560e-7', '528 倍', '0.211 倍', '3.97 倍', '0.94〜0.9994 倍', '**解決の条件は、まだ満たしていない。**',
  '引き付ける力の代わりに置いた、探索の型', '論文 4 で扱う'];
// 書かない字(この 2 つの検査 —— 取り消した字と、言い切り)
export const SEC_NOT = ['機構 → 現れ方 → 環の数', '機構から、強さと、一様な厚みの区間を導く事', rv('たれさ却棄で測観'), rv('いなわ合に測観'), rv('たい導らか構機')];

export function secOf(ph) {
  const s = String(ph || ''), i = s.indexOf('\n' + SEC_HEAD); if (i < 0) return '';
  const m = /\n〔第\d+便[a-z]* — |\n〔第\d+便 — |\n## /g; m.lastIndex = i + 2; const z = m.exec(s);
  return s.slice(i + 1, z ? z.index : s.length);
}
export function specOf(spec) {
  const s = String(spec || ''), i = s.search(/\n## 460\. 第368便c /); if (i < 0) return '';
  const r = s.slice(i + 1), z = r.search(/\n## /); return z < 0 ? r : r.slice(0, z);
}
export function planOf(plan) {
  const s = String(plan || ''), a = s.indexOf('\n## 4. 論文3\n'), b = s.indexOf('\n## 5. 論文4\n');
  if (!(a >= 0 && b > a)) return '';
  const p3 = s.slice(a, b), i = p3.indexOf('\n**円盤引きずりの段 —— ');
  if (i < 0) return '';
  const r = p3.slice(i + 1), z = r.search(/\n### |\n\*\*[^\n]*\*\*\n/); return z < 0 ? r : r.slice(0, z);
}

export function checkDocs(F) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf(ph), ai = specOf(F.spec), pl = planOf(F.plan), pm = String(F.postmerge || '');
  const iS = ph.indexOf('\n' + SEC_HEAD), iT = ph.indexOf('\n〔第367便 — 統括'), i7 = ph.indexOf('\n## 7. ');
  if (!(iS >= 0 && iT >= 0 && iT < iS && i7 > iS)) bad.push('① PHYSICS〔第368便c〕の位置(〔第367便 — 統括〕の後・「## 7.」の前)');
  for (const x of SEC_WANT) if (sec.indexOf(x) < 0) bad.push('① PHYSICS〔第368便c〕に「' + x + '」が無い');
  for (const [d, q] of QUOTES) if (sec.indexOf('(' + d + ')「' + q + '」') < 0) bad.push('② PHYSICS〔第368便c〕に原仮定者の文(' + d + ')「' + q.slice(0, 16) + '…」が原文のまま無い');
  cases.push(`① PHYSICS〔第368便c〕${sec.length} 字(位置・必須の語 ${SEC_WANT.length})/ ② 引いた原仮定者の文 ${QUOTES.length}(日付と原文のまま)`);
  if (!(ai && ['R568', 'docs.aiEntry368c', 'docs.diskdrag368c', 'lib-w368c-aientry.mjs', '10.36 m', '6.560e-7', '528 倍', 'SYSTEM_PROMPT には載せない'].every((x) => ai.indexOf(x) >= 0))) bad.push('③ AI_SPEC §460(必須の語)');
  if (!(pl && ['**強い区間**', '**環の形へのフィット**', '**未解決**', '10.36 m', '6.560e-7', '528 倍', '論文 4', '(' + QUOTES[3][0] + ')「' + QUOTES[3][1] + '」'].every((x) => pl.indexOf(x) >= 0))) bad.push('③ 構成案の論文 3 の円盤引きずりの段(3 段と数と補足の文)');
  const iSt = pl.indexOf('**強い区間**'), iFi = pl.indexOf('**環の形へのフィット**'), iUn = pl.indexOf('**未解決**');
  if (!(iSt >= 0 && iSt < iFi && iFi < iUn)) bad.push('③ 構成案の円盤引きずりの段 の 3 段の順(強い区間 → 環の形へのフィット → 未解決)');
  const p0 = pm.indexOf('# ==== 第368便c の塊(ここから)===='), p1 = pm.indexOf('# ==== 第368便c の塊(ここまで)===='), pw = pm.indexOf('WAVE_IDS="${POST_MERGE_WAVE_IDS-');
  if (!(p0 >= 0 && p1 > p0 && pw > p1 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS docs\.aiEntry368c docs\.diskdrag368c"/.test(pm.slice(p0, p1)))) bad.push('③ post-merge に第368便c の塊(WAVE_IDS の前)');
  cases.push('③ AI_SPEC §460・構成案の円盤引きずりの段(3 段の順)・post-merge の塊');
  const stripQ = (t) => String(t || '').replace(/「[^」]*」/g, '');
  for (const [nm, tx] of [['PHYSICS〔第368便c〕', sec], ['AI_SPEC §460', ai], ['構成案の円盤引きずりの段', pl]]) {
    for (const w of NG368C) if (String(tx).indexOf(w) >= 0) bad.push('④ ' + nm + ' に禁句(' + w.length + ' 字)');
    for (const w of NOT_SAY) if (stripQ(tx).indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない語');
    for (const w of SEC_NOT) if (String(tx).indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない字(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d|\bBL-\d|\bKC-\d|\bR\d-\d/.test(tx)) bad.push('④ ' + nm + ' に報や項の番号');
  }
  cases.push(`④ 禁句 ${NG368C.length}・書かない語 ${NOT_SAY.length}・書かない字 ${SEC_NOT.length}・報や項の番号`);
  return { bad, cases };
}
