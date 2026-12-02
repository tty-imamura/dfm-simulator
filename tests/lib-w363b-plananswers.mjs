// 第363便b(統括の検証項目 R553): **構成案 docs/PAPER_PLAN.md に、2026-11-30 の回答 3 本(論文 1 の初版・論文 3 は太陽系まで・太陽系の外の天体は論文 4)を継ぐ —— 文書の lib**
// 継ぐ塊 3 つ(論文 1 の ⑨・論文 3 の ⑩・論文 4 の ⑪ の、第362便c の塊の後ろ —— 見出しは足さない)・§7〜§9 に継ぐ行(第362便c の行の後ろ)・論文 4 の材料の候補の表(在位の本を指すだけ)・
// PHYSICS〔第363便b〕の節・AI_SPEC §445 の項の字と、構成案を照らす判定(checkPlan363b)と変異の自己試験(mutate363b)を持つ。QA docs.planAnswers363b が、構成案・節・項と逐語で照らす。
// ファイルを読まない(字と判定の関数だけ)。第362便c の文書の lib の字(塊・行・書かない語)を import して、その後ろに継ぐ。
import { HEADS, BLOCKS, ADD_LINES, NOT_SAY_362C, NOT_DARK_362C, PRIV_WORDS_362C, checkPlan362c } from './lib-w362c-plandoc.mjs';

export const DOC_VERSION = 'w363b-plananswers-1';
export const ANS = '原仮定者の回答(2026-11-30)';

/** 原仮定者の回答 3 本(字を変えずに —— 全角の数字も、そのまま) */
export const ANSWERS = Object.freeze({
  p1: '「Dated: July 20, 2026」',
  p3: '含めない。論文３は、太陽系まで',
  p4: 'パルサーの連星など、太陽系外の天体は、論文４に置く。銀河を構成する星々は、銀河ついて考える上で関係する',
});
export const ansQ = (k) => ANS + '「' + ANSWERS[k] + '」';

/** 継ぐ塊の頭(見出しではなく、太字の 1 行) */
export const TOP = '**2026-11-30 の回答の後(〔第363便b〕)**';

/** 論文 1 の原稿の `\date` の頭の字(読んだだけ —— 原稿は変えない) */
export const P1_DATE_HEAD = 'July 20, 2026';
export const P1_DATE_PAREN = '(v0.9, version of record)';

export const ADD_P1 = [TOP, '',
  ansQ('p1') + '。',
  '',
  '- 読み: **初版 = 版の記録の版 v0.9(2026-07-20 —— リポジトリのタグ paper-v1)**(上の「これから伺う所」の候補 (A) の側)。表紙の初版の日付の字は「Dated: July 20, 2026」(いまの原稿の `\\date` の頭の字 `' + P1_DATE_HEAD + '` が、組版で、この形に出る)。改訂版は v2 の扱い。日本語版の版の名も、v2 の扱いにそろえる。',
  '- まだ決めていない所(これから伺う所 —— 自分で寄せない): 初版の日付の後ろの括弧の字(いまの原稿は `' + P1_DATE_PAREN + '`)を、残すか・替えるか。日本語版の版の名の形。',
  '- 原稿は、この便では変えない(構成案に書くだけ)。論文 1 を v2 にする便で、上の表の 5 か所の日付と版の字と、記号の行を、まとめて直す。',
].join('\n');

export const ADD_P3 = [TOP, '',
  ansQ('p3') + '。' + ansQ('p4') + '。',
  '',
  '- 読み: **論文 3 は、太陽系まで。** パルサーの連星(📟 `psrDoubleABInertial3d`)を含む、太陽系の外の天体は、論文 4 の ⑪(上に並べた 2 つの読みのうち、読み (P1)「論文 3 に残す」の側は、採らない)。③ の 6 章・⑤ の本の行・⑨ の表 4f は、書き換えない(この行から指す)。',
  '- 表 4f の、太陽系の外の天体の行(🌠 `siriusABInertial3d`・🔶 `alphaCenABInertial3d`)は、表は、そのまま置き、論文 4 の ⑪ の材料として読む。論文 3 の本文で使うのは、天体の名の無い、確かめの本の行(♊ `binaryCheckEqualInertial3d`・⚖️ `binaryCheckRatio3Inertial3d`)—— 読み(本文をどう書くかは、論文 3 を書く便で決める)。',
].join('\n');

/** 論文 4 の材料の候補の表(組 | 在位の本〔絵文字と id〕| 今、指されている所)—— 指すだけ・数えていない */
export const CAND = Object.freeze([
  { g: '恒星の連星', books: [['🌠', 'siriusABInertial3d'], ['🔶', 'alphaCenABInertial3d'], ['🔸', 'alphaCenABInertial3dJ']], at: '論文 3 の ⑤・⑨(表 4f —— 🌠・🔶 の 2 行)・⑩・論文 4 の ⑪', pointed: true },
  { g: '恒星の連星(これまで、どの論文からも指されていない)', books: [['✨', 'alphaCenAB'], ['🌟', 'siriusAB']], at: '無い(論文 1 の ⑤ の 🌟 は、同じ絵文字の別の本 `grcalLight`)', pointed: false },
  { g: 'パルサーの連星', books: [['📟', 'psrDoubleABInertial3d']], at: '論文 3 の ⑤・⑩', pointed: true },
  { g: 'パルサーの連星(同 —— 指されていない)', books: [['📻', 'psrDoubleAB'], ['🧮', 'psrJ1757DFM'], ['🩺', 'psrJ1946DFM'], ['📿', 'psrB1534']], at: '無い', pointed: false },
  { g: 'ブラックホールの連星(同)', books: [['🎐', 'gw150914'], ['⏰', 'gw150914Merge4s']], at: '無い', pointed: false },
  { g: '星団・銀河・恒星の終わり(同 —— 実在の天体のアナロジー)', books: [['🍇', 'tuc47'], ['🌃', 'ngc3198'], ['🥀', 'supernovaProg'], ['🦀', 'crabRemnant']], at: '無い', pointed: false },
]);
export const CAND_UNPOINTED = 12;
const candRow = (r) => '| ' + r.g + ' | ' + r.books.map(([e, id]) => e + ' `' + id + '`').join('・') + ' | ' + r.at + ' |';
export const CAND_HEAD = '| 組 | 在位の本 | 今、指されている所 |';
export const DISCLAIMER = '在位の本を指すだけ —— **数えていない・論文 4 で使うと決めたものではない**';

export const ADD_P4 = [TOP, '',
  ansQ('p3') + '。' + ansQ('p4') + '。',
  '',
  '- **太陽系の外の天体(恒星の連星・パルサーの連星 ほか)は、論文 4 に置く**(論文 3 は、太陽系まで —— 論文 3 の ⑩ の後ろ)。上の ④ の「パルサーの連星の置き場は、論文 3 の ⑩ の「これから伺う所」」は、この回答で閉じた(④ の字は変えない)。銀河を構成する星々は、銀河ついて考える上で関係する(回答の字のまま)。',
  '- **⑥ の行「§太陽系実較正: ゼロフィット転写 → 移す(論文3 か 6 本目 —— 太陽系の照合)」への但し書き**(⑥ の行は変えない): 太陽系の部分は、論文 3(太陽系まで)。同じ節(`paper/dfm-paper4.tex` の `\\section{Solar-system real calibration: zero-fit transcriptions}`)の段落「Stellar binaries, and a precession you can see.」に在る、α Cen AB・Sirius AB の転写は、論文 4 に残る(この節に、パルサーの連星の転写は無い —— 原稿を読んだだけ。原稿は変えない)。',
  '- **材料の候補の表**(' + DISCLAIMER + '。在位 = アプリの退役の一覧 `RETIRED_PRESETS` に無い本。「今、指されている所」は、この塊を継ぐ前の本書を、本の id と絵文字で読んだもの。銀河の群・形状の本・光の本は、⑤ と論文 1 から、もう指されているので、この表に入れない):',
  '',
  CAND_HEAD,
  '|---|---|---|',
  ...CAND.map(candRow),
].join('\n');

export const ADDS = Object.freeze({ p1: ADD_P1, p3: ADD_P3, p4: ADD_P4 });
/** 各塊が持つ回答 */
export const ADD_ANS = Object.freeze({ p1: ['p1'], p3: ['p3', 'p4'], p4: ['p3', 'p4'] });

/** §7・§8・§9 に継ぐ行(各 1 行 —— 第362便c の行の後ろ) */
export const ADD_LINES_363B = Object.freeze([
  ['## 7. ', '- 2026-11-30 の回答(' + ANS + '): 論文 1 の初版は v0.9(2026-07-20)・論文 3 は太陽系まで・太陽系の外の天体(パルサーの連星を含む)は論文 4(論文 1 の ⑨・論文 3 の ⑩・論文 4 の ⑪ の後ろに継いだ)。上の表の順と行は変えていない。'],
  ['## 8. ', '10. **2026-11-30 の回答で閉じた所と、残る所**: 項 9 の 2 つ(論文 1 の「初版」の読み・パルサーの連星の置き場)は、回答で閉じた(論文 1 の ⑨・論文 3 の ⑩ の後ろ)。残るのは、論文 1 の表紙の括弧の字と、日本語版の版の名の形(論文 1 を v2 にする便で伺う)。'],
  ['## 9. ', '- 太陽系の外の天体(パルサーの連星を含む)を、論文 3 の題として書かない(論文 4 の ⑪)。'],
]);

const rvC = (t) => t.split('').reverse().join('');
const stripQ = (t) => String(t || '').replace(/「[^」]*」/g, '');
const secOf = (pp, head) => { const i = pp.indexOf('\n' + head + '\n'); if (i < 0) return null; const j = pp.indexOf('\n## ', i + 2); return { i: i + 1, j: j < 0 ? pp.length : j, s: pp.slice(i + 1, j < 0 ? pp.length : j) }; };
const sec2 = (pp, h) => { const i = pp.indexOf('\n' + h); if (i < 0) return ''; const j = pp.indexOf('\n## ', i + 2); return pp.slice(i, j < 0 ? pp.length : j); };

/** アプリの html から、本の宣言(id → 絵文字)と退役の一覧を読む(純関数) */
export function presetsOf(html) {
  html = String(html || '');
  const decl = new Map(), re = /^\{ id:"([A-Za-z0-9_]+)"/gm; let m; const pos = [];
  while ((m = re.exec(html))) pos.push([m[1], m.index]);
  pos.forEach(([id, p], n) => { const end = n + 1 < pos.length ? pos[n + 1][1] : Math.min(html.length, p + 20000); const e = /emoji:"([^"]*)"/.exec(html.slice(p, end)); if (!decl.has(id)) decl.set(id, e ? e[1] : null); });
  const r0 = html.indexOf('const RETIRED_PRESETS={'), r1 = r0 >= 0 ? html.indexOf('\n};', r0) : -1;
  const retired = new Set(); if (r0 >= 0 && r1 > r0) { const rr = /^\s+([A-Za-z0-9_]+):\{/gm, blk = html.slice(r0, r1); while ((m = rr.exec(blk))) retired.add(m[1]); }
  return { decl, retired };
}

/** 構成案(と beta の html)を照らす(違反の列を返す) */
export function checkPlan363b(pp, html) {
  const bad = [];
  pp = String(pp || '');
  // ⓪ 第362便c の検査(見出しを足していない・第362便c の塊と行を変えていない)
  for (const b of checkPlan362c(pp)) bad.push('⓪ 第362便c の検査: ' + b);
  // ① 継いだ塊: 決めた論文の節の内・第362便c の塊の直後(空行 1 つ)・1 回だけ
  for (const [k, A] of Object.entries(ADDS)) {
    const S = secOf(pp, HEADS[k].sec);
    if (!S) { bad.push('① ' + HEADS[k].sec + ' が無い'); continue; }
    const want = '\n' + BLOCKS[k] + '\n\n' + A;
    if (S.s.indexOf(want + '\n') < 0 && !S.s.endsWith(want)) bad.push('① ' + k + ' の継いだ塊が、第362便c の塊の直後(空行 1 つ)に、文書の lib の字のまま無い');
    if (pp.split(A).length !== 2) bad.push('① ' + k + ' の継いだ塊が 1 回でない');
    // ② 回答の字(塊の中に・字のまま)
    for (const a of ADD_ANS[k]) { const blk = S.s.slice(Math.max(0, S.s.indexOf(TOP))); if (S.s.indexOf(TOP) < 0 || blk.indexOf(ansQ(a)) < 0) bad.push('② ' + k + ' の塊に回答(' + a + ')が字のまま無い'); }
  }
  for (const [a, t] of Object.entries(ANSWERS)) if (pp.indexOf(ANS + '「' + t + '」') < 0) bad.push('② 回答(' + a + ')が字のまま無い');
  // ③ §7〜§9 に継いだ行: 節の内に 1 回・第362便c の行の直後
  ADD_LINES_363B.forEach(([h, line], n) => {
    const s = sec2(pp, h);
    if (s.split('\n' + line + '\n').length !== 2 && !s.endsWith('\n' + line)) bad.push('③ ' + h.trim() + ' に継いだ行が 1 回でない');
    if (s.indexOf('\n' + ADD_LINES[n][1] + '\n' + line) < 0) bad.push('③ ' + h.trim() + ' に継いだ行が、第362便c の行の直後でない');
  });
  // ④ 材料の候補の表: 表の行を構成案から読み、本の id が beta の html に在位の本として在る(絵文字も同じ)・「指されている所」が継ぐ前の本書と同じ
  const S4 = secOf(pp, HEADS.p4.sec), b4 = S4 && S4.s.indexOf(TOP) >= 0 ? S4.s.slice(S4.s.indexOf(TOP)) : '';
  const L = b4.split('\n'), t0 = L.indexOf(CAND_HEAD), rows = [];
  if (t0 >= 0) for (let n = t0 + 2; n < L.length && L[n].startsWith('|'); n++) rows.push(L[n]);
  if (rows.length !== CAND.length) bad.push('④ 材料の候補の表が ' + CAND.length + ' 行でない(' + rows.length + ' 行)');
  const P = presetsOf(html);
  if (P.decl.size < 100 || P.retired.size < 10) bad.push('④ beta の html の本の宣言か退役の一覧が読めない(宣言 ' + P.decl.size + '・退役 ' + P.retired.size + ')');
  // 継ぐ前の本書 = 継いだ塊(太字の頭から、その論文の節の終わりまで)と、継いだ行を除いた字
  let ppBefore = pp; for (let i = ppBefore.indexOf('\n' + TOP + '\n'); i >= 0; i = ppBefore.indexOf('\n' + TOP + '\n')) { const j = ppBefore.indexOf('\n## ', i + 1); ppBefore = ppBefore.slice(0, i) + (j < 0 ? '' : ppBefore.slice(j)); }
  for (const l of ADD_LINES_363B) ppBefore = ppBefore.split('\n' + l[1]).join('');
  let unp = 0;
  rows.forEach((row, n) => {
    const c = row.split(' | '), books = String(c[1] || '').split('・').map((b) => /^(\S+) `([A-Za-z0-9_]+)`$/.exec(b.trim())).filter(Boolean).map((m) => [m[1], m[2]]);
    if (!books.length) bad.push('④ 表の ' + (n + 1) + ' 行目に本が無い');
    const pointedRow = !/^無い/.test(String(c[2] || ''));
    for (const [e, id] of books) {
      if (!P.decl.has(id)) bad.push('④ 表の本 ' + id + ' が beta の html に宣言されていない');
      else if (P.decl.get(id) !== e) bad.push('④ 表の本 ' + id + ' の絵文字が html と違う');
      if (P.retired.has(id)) bad.push('④ 表の本 ' + id + ' が退役の本');
      const at = new RegExp('(^|[^A-Za-z0-9_])' + id + '(?![A-Za-z0-9_])').test(ppBefore);
      if (at !== pointedRow) bad.push('④ 表の本 ' + id + ' の「指されている所」が継ぐ前の本書と違う(本書に ' + (at ? '在る' : '無い') + ')');
      if (!pointedRow) unp++;
    }
  });
  if (unp !== CAND_UNPOINTED) bad.push('④ どの論文からも指されていない本が ' + CAND_UNPOINTED + ' 本でない(' + unp + ' 本)');
  // ⑤ 書かない語(継いだ字)・裸のカッパ・来歴の字
  const added = Object.values(ADDS).concat(ADD_LINES_363B.map((a) => a[1])).join('\n');
  for (const w of NOT_SAY_362C) if (stripQ(added).indexOf(w) >= 0) bad.push('⑤ 継いだ字に言い切りの語(' + w.length + ' 字)');
  for (const re of NOT_DARK_362C) if (re.test(stripQ(added))) bad.push('⑤ 継いだ字に言い切りの字 ' + re.source);
  if (/(^|[^_A-Za-z`])κ/.test(added.replace(/`[^`\n]*`/g, ''))) bad.push('⑤ 継いだ字にコードの書式でない κ');
  if (/第\d+報|\bAN\d+/.test(added) || added.indexOf(rvC('etavirp-rotalumis-mfd')) >= 0 || PRIV_WORDS_362C.some((w) => added.indexOf(w) >= 0)) bad.push('⑤ 継いだ字に報の番号・回答の番号か private の字');
  // ⑥ 但し書き(指すだけ)
  if (b4.indexOf('数えていない') < 0 || b4.indexOf('論文 4 で使うと決めたものではない') < 0) bad.push('⑥ 材料の候補の表に「数えていない」「論文 4 で使うと決めたものではない」の但し書きが無い');
  return bad;
}

/** 変異の自己試験: 各変異で期待の違反が出ること(出なければ違反の列に入れる) */
export function mutate363b(pp, html) {
  const out = [], cases = [];
  const M = [
    ['回答の字を 1 字変える', () => pp.split(ANSWERS.p3).join(ANSWERS.p3.replace('太陽系まで', '太陽系迄')), /^②/, 'own'],
    ['継いだ塊を、第362便c の塊の前に動かす', () => pp.replace('\n\n' + ADD_P3, '').replace('\n' + BLOCKS.p3, '\n' + ADD_P3 + '\n\n' + BLOCKS.p3), /^① p3 の継いだ塊が、第362便c の塊の直後|^⓪/, 'own'],
    ['表の本を退役の本に替える', () => pp.replace('📿 `psrB1534`', '🧶 `psrB1534DFM`'), /^④ 表の本 psrB1534DFM が退役の本/, 'own'],
    ['見出しを 1 つ足す', () => pp.replace('\n' + TOP + '\n', '\n### ⑫ 回答\n\n' + TOP + '\n'), /^①/, '362c'],
    ['但し書きを消す', () => pp.replace(DISCLAIMER, '在位の本を指す'), /^⑥/, 'own'],
    ['§8 に継いだ行を、第362便c の行の前に動かす', () => pp.replace('\n' + ADD_LINES_363B[1][1], '').replace('\n' + ADD_LINES[1][1], '\n' + ADD_LINES_363B[1][1] + '\n' + ADD_LINES[1][1]), /^③ ## 8\./, 'own'],
    ['「指されていない」本を、指されている側に書く', () => pp.replace('| 🎐 `gw150914`・⏰ `gw150914Merge4s` | 無い |', '| 🎐 `gw150914`・⏰ `gw150914Merge4s` | 論文 4 の ⑤ |'), /^④ 表の本 gw150914/, 'own'],
  ];
  for (const [nm, f, re, by] of M) {
    const x = f(); const r = x === pp ? ['(変異が当たらない)'] : (by === '362c' ? checkPlan362c(x) : checkPlan363b(x, html));
    const hit = r.some((b) => re.test(b));
    if (!hit) out.push('変異「' + nm + '」で期待の違反が出ない: ' + (r[0] || '通った'));
    cases.push(nm + ' → ' + (hit ? '落ちる' : '落ちない') + (by === '362c' ? '(docs.planReplace362c の判定)' : ''));
  }
  return { bad: out, cases, n: M.length };
}

/** README の版の名の確かめの結果(直していない —— 訳) */
export const README_NOTE = 'README.md の「提出版タグ」の行の `paper v0.8` は、直していない。タグ paper-v1 の原稿の頭の注記は `arXiv draft (v0.8, 2026-07-20)` で、`v0.9: version of record finalized` の行はタグ paper-v1.1 の原稿から在る。いまの原稿の頭の注記(`VERSION OF RECORD: v0.9 (2026-07-20) = repository tag paper-v1`)と `paper/README.md` と CHANGELOG の「v0.9 に単一化」の行は v0.9 —— 3 つが v0.9 でそろわないので、README の字は、そのまま置き、どちらの名で書くかを、これから伺う所にした';

/** PHYSICS〔第363便b〕の節 */
export const PHYS_HEAD = '〔第363便b — 構成案に、2026-11-30 の回答を継ぐ(論文 1 の初版・論文 3 と論文 4 の範囲)〕(統括の検証項目 R553)';
export function sectionOf() {
  return [PHYS_HEAD, '',
    '(**文書だけ —— アプリ(beta/index.html・index.html)・エンジン・内蔵の本・受理器・正本・論文の原稿(`paper/` の全部)・README は変えていない・physics の鍵は足していない**・文書の lib `tests/lib-w363b-plananswers.mjs`(版 ' + DOC_VERSION + ')・QA `docs.planAnswers363b`)', '',
    '**① 回答 3 本(字を変えずに)** ' + ansQ('p1') + '。' + ansQ('p3') + '。' + ansQ('p4') + '。',
    '',
    '**② 継いだ所(見出しは足していない —— 塊の頭は太字の 1 行「2026-11-30 の回答の後」)**',
    '',
    '| 継いだ所 | 何の後ろ | 行 |',
    '|---|---|---|',
    '| 論文 1 | ⑨ の塊(〔第362便c〕)の後ろ | ' + ADD_P1.split('\n').length + ' 行(初版 = v0.9〔2026-07-20〕・表紙の初版の日付の字・改訂版は v2 の扱い・まだ決めていない所) |',
    '| 論文 3 | ⑩ の塊の後ろ | ' + ADD_P3.split('\n').length + ' 行(論文 3 は太陽系まで・表 4f の太陽系の外の天体の行は論文 4 の材料として読む) |',
    '| 論文 4 | ⑪ の塊の後ろ | ' + ADD_P4.split('\n').length + ' 行(太陽系の外の天体は論文 4・⑥ の行への但し書き・材料の候補の表 ' + CAND.length + ' 行) |',
    '| §7・§8・§9 | 〔第362便c〕の行の後ろ | 1 行ずつ |',
    '',
    '**③ 変えていないもの** 既存の見出しと行(論文 3 の ③ の 6 章・⑤ の本の行・⑨ の表 4f・論文 4 の ④・⑤・⑥ ほか —— 継いだ行から指す)・〔第362便c〕の塊と行・論文の原稿(論文 1 の `\\date` と論文 4 の当の節は、読んだだけ)。',
    '',
    '**④ 材料の候補の表は、指すだけ** 論文 4 の ⑪ の後ろの表は、太陽系の外の天体の在位の本 ' + CAND.reduce((s, r) => s + r.books.length, 0) + ' 本(うち、これまでどの論文からも指されていない本 ' + CAND_UNPOINTED + ' 本)を並べた。数えていない・論文 4 で使うと決めたものではない。',
    '',
    '**⑤ README** ' + README_NOTE + '。',
  ].join('\n');
}
/** AI_SPEC §445 の項 */
export function aiItem() {
  return ['## 445. 第363便b —— 構成案に、2026-11-30 の回答を継ぐ(論文 1 の初版・論文 3 は太陽系まで・太陽系の外の天体は論文 4 —— ' + ANS + '・統括の検証項目 R553・**文書だけ** —— html・エンジン・内蔵の本・受理器・正本・論文の原稿・README・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)',
    '- **何を足したか**: `docs/PAPER_PLAN.md` の論文 1 の ⑨・論文 3 の ⑩・論文 4 の ⑪ の塊の後ろと、§7〜§9 の〔第362便c〕の行の後ろに、回答 3 本の読みを継いだ(見出しは足していない)。論文 4 の ⑪ の後ろに、太陽系の外の天体の在位の本の、材料の候補の表(指すだけ)。文書の lib `tests/lib-w363b-plananswers.mjs`・PHYSICS〔第363便b〕。',
    '- **AI が読むときの要点**: 論文 1 の初版は v0.9(2026-07-20 —— 表紙の初版の日付の字は「Dated: July 20, 2026」)・改訂版は v2 の扱い。論文 3 は太陽系まで。パルサーの連星を含む太陽系の外の天体は論文 4。材料の候補の表は、数えていない・論文 4 で使うと決めたものではない。表紙の括弧の字と日本語版の版の名の形は、これから伺う所。README の `paper v0.8` の字は、そのまま(名がそろわない —— これから伺う所)。',
    '- QA `docs.planAnswers363b`(継いだ塊 3 つが第362便c の塊の直後に文書の lib の字のまま・回答 3 本が字のまま・§7〜§9 の行が第362便c の行の直後・表の本が beta の html の在位の本・書かない語・但し書き・節とこの項が文書の lib の字・変異の自己試験 —— root は SKIP)。'].join('\n');
}
