// 第361便g(統括の検証項目 R546): 気体の圧力 —— パラ水素の押しの外れ(50・80・100 K): 採る数と、パラ–パラの組の数の文書の lib。
//   表・数の文・表 6p・節の全文・AI_SPEC の項を、正本から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w361g-parah2doc-1';

export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const GIVEN_TAG = '与えられた値(文献の値・未照合)';
export const NO_LINE = '線は引かない(見る所 —— 当てに使っていない・行ごとの幅は、与えられていない)';
export const NOT_FIT = 'パラ–パラの組は、通常の水素の当て(298.15 K と 98.15 K の 2 点)から出た数で、パラ水素には当てていない';
export const SEC_HEAD = '〔第361便g — 論文 5 の気体の圧力: パラ水素の押しの外れ(50・80・100 K)—— 2 通りの読みのうち採る数と、回転の準位を持つ道のパラ–パラの組だけで数えた数との差(見る所 —— 線は引かない・統括の検証項目 R546)〕';
export const PP_HEAD = '### ㉔ 表 6p 気体の圧力 —— パラ水素の押しの外れ(50・80・100 K): 採る数と、パラ–パラの組の数(〔第361便g〕・統括の検証項目 R546)';
export const AS_HEAD = '## 438. 第361便g —— 論文 5 の気体の圧力: パラ水素の押しの外れ(50・80・100 K)—— 採る数と、パラ–パラの組の数(R546)';

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);
const fx = (k) => (x) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : nz(x.toFixed(k)).replace(/^-/, '−');
const f2 = fx(2), f3 = fx(3);
const sg = (x, k = 3) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : (Math.abs(x) < 0.5 * 10 ** -k ? '0.' + '0'.repeat(k) : (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(k));
const ex = (x, k = 1) => (x === 0 ? '0' : (x < 0 ? '−' : '') + Math.abs(x).toExponential(k).replace('e+', 'e'));

/** 表(正本 J から)—— 形は走行の前に固定(列: 温度・採る数・9 乗 + 6 乗の列のパラ–パラ・差・主の候補のパラ–パラ・差) */
export function tablesOf(J) {
  const T = {};
  T.main = ['| T(K) | 採る数(' + GIVEN_TAG + ') | 9 乗 + 6 乗の列のパラ–パラ | 差(数えた数 − 採る数) | 主の候補のパラ–パラ | 差(数えた数 − 採る数) |', '|---|---|---|---|---|---|']
    .concat(J.table.map((r) => `| ${r.K} | ${f2(r.take)} | ${f3(r.r6nu9)} | ${sg(r.d_r6nu9)} | ${f3(r.old12)} | ${sg(r.d_old12)} |`)).join('\n');
  T.side = ['| T(K) | 採らない読み | 並べる読み | 9 乗 + 6 乗の列 − 採らない読み | 9 乗 + 6 乗の列 − 並べる読み | 主の候補 − 採らない読み | 主の候補 − 並べる読み |', '|---|---|---|---|---|---|---|']
    .concat(J.side.map((r) => `| ${r.K} | ${f2(r.notTaken)} | ${f2(r.beside)} | ${sg(r.d_r6nu9_notTaken)} | ${sg(r.d_r6nu9_beside)} | ${sg(r.d_old12_notTaken)} | ${sg(r.d_old12_beside)} |`)).join('\n');
  T.rec = ['| 形 | T(K) | 器が数えた数 | 通常の水素の表の' + '探索の走行の記録の B-pp の行 | 相対の差 | 門 |', '|---|---|---|---|---|---|']
    .concat(J.rec.map((q) => `| ${q.form === 'r6nu9' ? '9 乗 + 6 乗の列' : '主の候補'} | ${q.K} | ${q.B.toFixed(9).replace(/^-/, '−')} | ${q.rec === null ? '—' : q.rec.toFixed(9).replace(/^-/, '−')} | ${q.rel === null ? '—' : ex(q.rel)} | ${q.gate ? '門(相対 ≤ ' + ex(J.decl.gateRel, 0) + ')' : '門にしない(新しく数えた数)'} |`)).join('\n');
  const Z = J.pure.scenes;
  T.zero = ['| 試験 | 数 | 門 | 判定 |', '|---|---|---|---|',
    `| 回転の定数 B_r = q0/(2I)・パラの中の準位の重みの和(50・80・100 K) | B_r ${Z.zRot.BROT.toFixed(6)} τ・和のずれ ${ex(Z.zRot.sumDev)} | 宣言の数と bit・≤ ${ex(J.decl.zero.zW, 0)} | ${Z.zRot.ok ? '通る' : '通らない'} |`,
    `| パラ–パラの組は曲線 1 本・重み 1/16 = x_p²(形 2 つ) | ${Z.zN.per.map((q) => q.N + ' 本・' + q.w * 16 + '/16').join('/')} | 1 本・1/16 | ${Z.zN.ok ? '通る' : '通らない'} |`,
    `| パラ–パラの曲線 = 向きで均した形(格子 40x40・形 2 つ・R ${J.decl.zPR[0]}〜${J.decl.zPR[J.decl.zPR.length - 1]}) | 最大 ${ex(Z.zP.max)}(相対) | ≤ ${ex(J.decl.zero.zP, 0)} | ${Z.zP.ok ? '通る' : '通らない'} |`].join('\n');
  return T;
}
/** 数の文(正本 J から) */
export function factsOf(J) {
  const F = {}, t = J.table, s = J.side, rr = (key) => J.rec.filter((q) => q.form === key);
  F.take = `採る数は ${t.map((r) => r.K + ' K ' + f2(r.take)).join('・')}(cm³/mol —— ${GIVEN_TAG}・行ごとの幅は、与えられていない)。`;
  F.diffNew = `9 乗 + 6 乗の列のパラ–パラの組の、採る数との差は ${t.map((r) => r.K + ' K ' + sg(r.d_r6nu9)).join('・')} cm³/mol。`;
  F.diffOld = `主の候補を同じ道で当てた数のパラ–パラの組の、採る数との差は ${t.map((r) => r.K + ' K ' + sg(r.d_old12)).join('・')} cm³/mol。`;
  F.side = `採らない読みとの差は、9 乗 + 6 乗の列で ${s.map((r) => r.K + ' K ' + sg(r.d_r6nu9_notTaken)).join('・')}・主の候補で ${s.map((r) => r.K + ' K ' + sg(r.d_old12_notTaken)).join('・')}。並べる読みとの差は、9 乗 + 6 乗の列で ${s.map((r) => r.K + ' K ' + sg(r.d_r6nu9_beside)).join('・')}・主の候補で ${s.map((r) => r.K + ' K ' + sg(r.d_old12_beside)).join('・')}(並べるだけ)。`;
  F.rec = `器が数えた 50 K と 100 K の数と、通常の水素の表の探索の走行の記録の B-pp の行との相対の差は、最大 ${ex(Math.max(...J.rec.filter((q) => q.gate).map((q) => q.rel)))}(門 —— 相対 ≤ ${ex(J.decl.gateRel, 0)})。80 K は新しく数えた数で、記録の同じ行との相対の差は ${['r6nu9', 'old12'].map((k) => ex(rr(k).find((q) => q.K === 80).rel)).join('・')}(9 乗 + 6 乗の列・主の候補 —— 門にしない)。`;
  return F;
}
/** 表 6p(PAPER_PLAN の ㉔) */
export function table6p(J) { return tablesOf(J).main; }
export function ppBlock(J) {
  return [PP_HEAD, '',
    `- 中身: ${GIVEN_TAG}のパラ水素の 50 K・80 K の 2 通りの読みのうち、原仮定者の回答(2026-11-29)で採る数(−33.39・−9.88 —— 100 K は −2.52)と、回転の準位を持つ道のパラ–パラの組だけで数えた数(9 乗 + 6 乗の列・主の候補)との差。${NO_LINE}。`,
    `- 正本: \`tests/out/parah2-361g.json\`(段 parah2-361g・器 \`tests/exp-w361g-parah2.mjs\`・lib \`tests/lib-w361g-parah2.mjs\`)。${NOT_FIT}。`,
    '', table6p(J)].join('\n');
}
/** AI_SPEC の項 */
export function aiSpecBlock(J) {
  return [AS_HEAD,
    `- 正本 \`tests/out/parah2-361g.json\`(器 \`tests/exp-w361g-parah2.mjs\`・lib \`tests/lib-w361g-parah2.mjs\`・文書の lib \`tests/lib-w361g-parah2doc.mjs\`・段 parah2-361g)。診断だけ —— SYSTEM_PROMPT には載せない。`,
    `- 数は、パラ水素の押しの外れの、採る数(原仮定者の回答(2026-11-29))と、回転の準位を持つ道のパラ–パラの組の数(形 2 つ —— どれも候補)との差だけ。${NOT_FIT}(当ての数は 〔第361便b〕 のまま)。${NO_LINE}。`,
    `- 50 K と 100 K の数は、通常の水素の表の探索の走行の記録(\`tests/data-w361b-r96h2rec.json\`)の B-pp の行と同じ(門 —— 相対 ≤ 1e-9)。80 K は新しく数えた数。統括の検証項目 R546。`,
    '- QA `behavior.parah2361g`(零試験 3 を作り直して全部真・表と差を正本の数から作り直して同じ・呼ぶだけ —— html を読まない)・`docs.parah2361g`(正本の門・節の全文が PHYSICS〔第361便g〕に逐語・表 6p が PAPER_PLAN の ㉔ に逐語・書かない語)。'].join('\n');
}
/** 節の全文 */
/** 採る数からの遠さの文(事実だけ —— 差の大きさを並べる) */
export function farOf(J) {
  const a = (x) => Math.abs(x).toFixed(3), all = J.table.every((r) => Math.abs(r.d_r6nu9) > Math.abs(r.d_old12));
  return 'パラ水素の表では、' + (all ? '9 乗 + 6 乗の列の方が、主の候補より、3 温度とも、採る数から遠い' : '採る数からの遠さは、温度で分かれる') + '(差の大きさ ' + J.table.map((r) => r.K + ' K ' + a(r.d_r6nu9) + ' 対 ' + a(r.d_old12)).join('・') + ')。通常の水素の列(〔第361便b〕)では、50 K と 75 K は 9 乗 + 6 乗の列の方が、計算値との差の大きさが小さく(0.27 対 0.44・0.27 対 0.35)、100 K は主の候補の方が小さい(0.12 対 0.13)—— 向きが分かれている(両方を書く)。';
}
export function sectionOf(J) {
  const T = tablesOf(J), F = factsOf(J), d = J.decl;
  return [SEC_HEAD, '',
    '**(1) 何を採ったか。** ' + GIVEN_TAG + 'のパラ水素の 50 K・80 K は、2 通りの読み(−33.85/−33.39・−10.42/−9.88)が在った。原仮定者の回答(2026-11-29)で、**−33.39・−9.88 を採る**(100 K は −2.52)。もう一方(−33.85・−10.42)は、採らない読み(第360便より前の表が使った数)。同じ出どころの、別の当ての列(−33.49・−9.96)は、並べる読み(並べるだけ)。札は「' + GIVEN_TAG + '」のまま。' + F.take,
    '',
    '**(2) 表(走行の前に、見る列と表の形を固定した —— ' + NO_LINE + ')。** 数える量は、回転の準位を持つ道(〔第361便b〕)の、パラ–パラの組(j 0 と j 0 の対 —— 曲線 1 本)だけの押しの外れ(cm³/mol)。形は、並べる列(押し返し 9 乗 + 引き合い 6 乗)と、主の候補(押し返し 12 乗 + これまでの引き合い)を同じ道で当てた数の 2 つ。主の候補は、押し返し 12 乗 + これまでの引き合いのまま(原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」)—— 9 乗 + 6 乗の列は、並べる列。当ての数は 〔第361便b〕 の正本と記録の数のまま(9 乗 + 6 乗の列 E ' + J.forms.r6nu9.E + '・C ' + J.forms.r6nu9.c + '/主の候補 E ' + J.forms.old12.E + '・ε ' + J.forms.old12.c + ' —— 当て直していない)。器 `tests/exp-w361g-parah2.mjs`(段 parah2-361g・正本 `tests/out/parah2-361g.json`・lib `tests/lib-w361g-parah2.mjs` —— 探索の lib `tests/lib-w358bk-rotlevel.mjs` の口を、`tests/lib-w361b-r96h2.mjs` の口から呼ぶ)が、その場で数えた。',
    '',
    T.main,
    '',
    F.diffNew + F.diffOld,
    '',
    '採らない読み・並べる読みに対する差(並べるだけ —— 100 K は読みが 1 つなので置かない):',
    '',
    T.side,
    '',
    F.side,
    '',
    '記録との照らし合わせ(入力のファイルは、通常の水素の表の' + REC_NOTE + ' `tests/data-w361b-r96h2rec.json` —— 門の照らし合わせだけに読む):',
    '',
    T.rec,
    '',
    F.rec,
    '',
    '零試験(軽いもの —— 〔第361便b〕 と同じ置き方を、パラ–パラの組だけで):',
    '',
    T.zero,
    '',
    '**(3) 読み方。** ' + NOT_FIT + '(的は、通常の水素の 298.15 K の 14.38 と 98.15 K の −2.98)。通常の水素の同じ温度の数(パラ–パラ・パラ–オルト・オルト–オルトを 1/16・6/16・9/16 で足した数 —— 計算値を的にした差は、9 乗 + 6 乗の列で −0.27・−0.27・−0.13・主の候補で −0.44・−0.35・−0.12 —— 50・75・100 K の数・〔第361便b〕)とは、別の列(混ぜない)。' + farOf(J) + '落としている効き(' + d.notCounted.slice(0, 4).join('・') + ')は、ここでも落としている。差は差の数だけを書く(訳は、数えていない)。どの形が良いかは書かない。',
    '',
    '**(4) これまでの節との関係。** 〔第360便a〕の表の「2 通りの表の読み」は、当時の字のまま(書き換えない)。採る数は、この節に置く。〔第361便b〕の節・lib・器・記録は変えていない(指すだけ)。',
    '',
    '**(5) ノブと決断事項の候補。** 足したノブは無い(当ての数・格子・温度の表は 〔第361便b〕 のまま)。決断事項の候補: パラ水素の行を、通常の水素の表と別の行として表 6p に置くか(推奨: 別の行のまま、差の数だけを置く/次点: パラ水素にも当てる列を足す —— 得るもの: パラ水素の行の差の訳を見る足場・失うもの: 当てる的が増え、通常の水素の当てと 2 つの数の組に成る)。',
  ].join('\n');
}
