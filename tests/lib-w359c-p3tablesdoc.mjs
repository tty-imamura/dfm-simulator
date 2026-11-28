// 第359便c(統括の検証項目 R531): 論文 3 の検証の表の文書の lib。
//   表 4b〜4f の字(見出し・本体・下の注)・門の表・表の行の取捨の表を、正本 tests/out/p3tables-359c.json から作る(import しない・ファイルを読まない)。
//   どの列が正しいかは選ばない(主の候補・比べる列・「現行の近似」の列を並べるだけ)。
export const DOC_VERSION = 'w359c-p3tablesdoc-1';

/** 原文(言葉を変えずに引く —— 公開の文書 docs/PHYSICS.md に在る字から写した。回答の番号は外した) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の回答(2026-11-21)', '推奨で進める。現状も近似として比較可能にする']),
]);
export const READINGS = Object.freeze([
  '当事者時間の換算の表には、「現行の近似」の列(絶対時間・指数 2)を必ず並べる。主の候補・比べる列と並べて、どの列が正しいかは選ばない',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}

/** 表の番号(構成案の論文 3 の節の表 —— 表 4a は採否の材料の表) */
export const LABELS = Object.freeze({ conv: '表 4b', drag: '表 4c', spin: '表 4d', win: '表 4e', bin: '表 4f' });

/** 表 1 枚の字(見出し・本体・下の注 —— 正本の tables[] の行から) */
export function blockOf(T) {
  return ['**' + LABELS[T.key] + ' ' + T.title + '(' + T.item + ')。**', '', T.markdown, '', ...T.notes.map((n) => '- ' + n)].join('\n');
}
export function blocksOf(J) { return J.tables.map(blockOf); }

/** 門の表(正本の gatesOk・check・mutations から) */
export function gatesTable(J) {
  const per = J.check.per, cells = Object.values(per).reduce((s, p) => s + p.cells, 0), num = Object.values(per).reduce((s, p) => s + p.num, 0);
  const shape = J.tables.map((t) => t.nRows + '×' + t.nCols).join('・'), pg = J.pure.gates;
  return ['| 門 | 何を見るか | 値 |', '|---|---|---|',
    `| pure | 零試験 ${Object.keys(pg).length}(葉の道・葉が無い道の拒否・桁・数でない葉の拒否・丸めの幅・変異が元を変えない・Markdown の縦棒の逃がし・字の写し) | ${Object.values(pg).filter(Boolean).length}/${Object.keys(pg).length} |`,
    `| leaves | 表のセル ${cells}(うち数の葉 ${num})が正本の葉と同じ —— 同じ桁で作り直した字と同じ・字を読み直した数と葉の差が最後の桁の半分の内。「測っていない」のセルは正本に行が無いこと | ${J.gatesOk.leaves ? '不一致 0' : '不一致あり'} |`,
    `| shape | 表 ${J.tables.length} 枚・どれも 1〜12 行・7 列以下・行の幅がそろう | ${shape} |`,
    `| current | 換算の多体の表の先頭の数の列が「(0) 現行の近似」・ほかの表は現行の近似に当たる列か行(D0 = 今のアプリの步・(S0) 今)が在る | ${J.gatesOk.current} |`,
    `| stamps | 入力の正本 ${Object.keys(J.stamps).length} つの版の名の型・lib の版の名の型・便の印・正本の ok・来歴の入力の sha256 | ${J.gatesOk.stamps} |`,
    `| mutate | 変異 ${J.mutations.length}(数の葉・床の葉・字の葉・真偽の葉・「測っていない」の行が正本に現れる・正本の版の名)が全部門を落とす | ${J.mutations.filter((m) => m.caught).length}/${J.mutations.length} |`].join('\n');
}

/** 入力の正本の版の印(表) */
export function stampsTable(J) {
  return ['| 入力 | 正本 | 版 | lib の版 | 便の印 |', '|---|---|---|---|---|'].concat(Object.values(J.stamps).map((s) => `| ${s.key} | \`${s.path}\` | ${s.version} | ${s.libVersion} | ${s.wave} |`)).join('\n');
}

/** 表の行の取捨(載せる行の取り方 —— 決断事項の候補の推奨のまま置いた。次点は並べて書く) */
export function choiceTable() {
  return ['| 取捨 | 置いた形(推奨) | 次点 |', '|---|---|---|',
    '| 表 4d の目標の回転の大きさの読み | 表 4d は読み (m1)(届く時間と同じ読み)・(m2) は熱の窓の表 4e だけ | 表 4d の向きの列を (m1)・(m2) の 2 組に(届く時間の列を 1 つにして 7 列に収める) |',
    '| 表 4d に載せない 3 行(月 —— 地球〔傾きの最小の交点〕・イオ —— 太陽・冥王星 —— 太陽) | 載せない(表の下に名を書く) | 15 行を 2 枚(太陽の項 8 + 3/母天体の項 3 + 月の位相)に |',
    '| 表 4b の枠 | 絶対の枠の 1 枚(今の点の時計の枠・主星の枠は正本の同じ欄に在る —— 表の下の注で指す) | (α)・(β) の今の点の時計の枠の 2 列を足した 2 枚目(月の型の 6 行だけ) |',
    '| 表 4f の「現行の近似」の列 | 列を足さず、表の下の注で「この題には無い」と書く | 表 4f に、天体が 2 つだけの宇宙の入口の本 👥 `twoBodyOnly3d`(質量比 1:10 —— 〔第357便e〕)の行を足す(入力の正本を 1 つ足す形 —— 本節では足していない) |'].join('\n');
}
