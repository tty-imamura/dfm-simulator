// 第365便d(統括の検証項目 R559・AI_SPEC §451): **論文 5 の気体の圧力 —— 2 つの形を、同じ大きさの 2 列で並べる表の文書の lib(器・正本・段は作らない —— 文書と検査だけ)**
//   純関数(ファイルを読まない・ネットへ取りに行かない)。呼び手(qa.mjs の docs.twocol365d)が、JSON を渡す:
//   D = { a: tests/data-w365a-h2rot2rec.json, b: tests/data-w365b-gasrowsrec.json, c: tests/data-w365c-formgridrec.json, he: tests/out/r96he-361a.json }。
//   表の数は、全部、記録の行(と〔第361便a〕の正本の与えられた値の葉)から引く —— この lib に、数を手で打たない(行の宣言は「どの記録の、どの行か」だけ)。
//   2 つの形を、同じ大きさの 2 列で並べる: 両方の列が数えてある行だけ・桁と注の書き方をそろえる・「差が小さい方」の印や列を置かない・
//   数えた行の数と、幅の内に入った行の数は、表の下に、両方の列について、同じ書き方で 1 行ずつ。どちらが良い、とは書かない。
export const DOC_VERSION = 'w365d-twocoldoc-1';
export const HEAD = '〔第365便d — 論文 5 の気体の圧力: 2 つの形を、同じ大きさの 2 列で並べる表 —— 主の候補は替えない〕(統括の検証項目 R559)';
export const COL_MAIN = '主の候補(押し返し 12 乗 + これまでの引き合い)';
export const COL_ONE = '並べる列 1(押し返し 9 乗 + 引き合い 6 乗)';
export const COL_GIVEN = '与えられた値(文献の値・未照合)';
export const COL_SEE = '見る所(差 = 数えた数 − 与えられた値)';
export const COL_SRC = '出どころ';
export const COLH1 = Object.freeze([COL_SEE, COL_MAIN, COL_ONE, COL_GIVEN, COL_SRC]);
export const CORNER = Object.freeze({ c12r6: '押し返し 12 乗 + 引き合い 6 乗(角)', c9old: '押し返し 9 乗 + これまでの引き合い(角)' });
/** 原仮定者の文(言葉を変えずに引く) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の回答(2026-11-30)', '主の候補は替えない。改めて検討する']),
  Object.freeze(['原仮定者の文(2026-11-30)', '「9乗+6乗」と「12乗」の物理的な意味と、「単原子のヘリウム」と「二原子分子の水素」の関係を、比較する']),
  Object.freeze(['原仮定者の文(2026-11-30)', '酸素分子と水分子を比較対象に加える。主体はヘリウムと水素なので、深掘りはしない']),
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
]);
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const KEEP_NOTE = '〔第361便b〕〔第361便d〕の数は、書き換えていない';
export const MIRROR_NOTE = '鏡の形(並べる列 2)は、この表に入れない —— 〔第361便d〕を指すだけ';
export const SHALLOW_NOTE = '酸素と水は、浅い比べ(1 回の比べで区切った —— 深掘りはしない)';
export const NO_RANK = 'どちらの形が良い、とは書かない(どの形も「候補」)';
export const SAME_SIZE = '2 つの列の、桁・注・太字の使い方をそろえた(表の中に太字を使わない)。差の大小を示す印や列は置かない。';

/* ───────── 数の書式(負の符号は U+2212) ───────── */
const MI = '−';
const sg = (x, d) => { const s = Math.abs(x).toFixed(d); return Number(s) === 0 ? s : (x < 0 ? MI : '+') + s; };
const gv = (x) => (x < 0 ? MI : '') + String(Math.abs(x));   // 与えられた値と幅は、記録の字のまま(桁を足さない)

/* ───────── 記録の行を引く ───────── */
/** 記録 R の行で、q の欄が全部同じものを 1 つ引く(ちょうど 1 行でなければ投げる) */
export function pick(R, q) {
  const h = R.rows.filter((r) => Object.entries(q).every(([k, v]) => r[k] === v));
  if (h.length !== 1) throw new Error('記録の行が 1 つでない: ' + JSON.stringify(q) + ' → ' + h.length);
  return h[0].value;
}
/** 参照 ref の値: { r: 'a'|'b'|'c', q } は記録の行・{ r: 'heBM', K } と { r: 'heEta', K } は〔第361便a〕の正本の与えられた値の葉・{ op: 'sub', x, y } は 2 つの葉の引き算 */
export function val(D, ref) {
  if (ref.op === 'sub') return val(D, ref.x) - val(D, ref.y);
  if (ref.r === 'heBM') return D.he.givenValues.BM.rows[String(ref.K)][0];
  if (ref.r === 'heEta') { const G = D.he.givenValues.etaM; return G.v[G.K.indexOf(ref.K)]; }
  return pick(D[ref.r], ref.q);
}

/* ───────── 表 1 の行の宣言(どの記録の、どの行か —— 数は持たない) ───────── */
const A = (q) => ({ r: 'a', q }), B = (q) => ({ r: 'b', q }), C = (q) => ({ r: 'c', q });
const SRC = { a: '〔第365便a〕の記録', b: '〔第365便b〕の記録', c: '〔第365便c〕の記録' };
const rows1 = [];
// ヘリウム(量子の効きを入れて当てた数)—— 5・10 K は「間の条件」の格子の角の点 (12, 0)・(9, 1)(走行の前に決めた格子)、ほかは〔第365便c〕の残りの行
for (const [K, key] of [[5, 'He5'], [10, 'He10']])
  rows1.push({ id: 'He-B' + K, label: 'ヘリウムの押しの外れ ' + K + ' K(cm³/mol —— 量子の効きを入れて当てた数)', d: 3, main: C({ set: 'grid-key', qty: key, nu: 12, a: 0 }), col1: C({ set: 'grid-key', qty: key, nu: 9, a: 1 }), given: { r: 'heBM', K }, src: SRC.c + '(格子の角の点)・〔第361便a〕の正本(与えられた値)' });
for (const K of [15, 20, 23, 24, 100, 200, 300, 400, 500])
  rows1.push({ id: 'He-B' + K, label: 'ヘリウムの押しの外れ ' + K + ' K(cm³/mol —— 量子の効きを入れて当てた数)', d: 3, main: C({ set: 'rest', qty: 'B', id: 'He-B' + K, col: 'main' }), col1: C({ set: 'rest', qty: 'B', id: 'He-B' + K, col: 'col1' }), given: C({ set: 'rest', qty: 'B', id: 'He-B' + K, col: 'given' }), src: SRC.c });
for (const K of [100, 200, 300, 400, 500]) {
  if (K === 300) rows1.push({ id: 'He-eta300', label: 'ヘリウムの粘性 300 K(差は % —— 与えられた値は μPa·s)', d: 2, main: C({ set: 'grid-key', qty: 'eta300', nu: 12, a: 0 }), col1: C({ set: 'grid-key', qty: 'eta300', nu: 9, a: 1 }), given: { r: 'heEta', K: 300 }, src: SRC.c + '(格子の角の点)・〔第361便a〕の正本(与えられた値)' });
  else rows1.push({ id: 'He-eta' + K, label: 'ヘリウムの粘性 ' + K + ' K(差は % —— 与えられた値は μPa·s)', d: 2, main: C({ set: 'rest', qty: 'eta', id: 'He-eta' + K, col: 'main' }), col1: C({ set: 'rest', qty: 'eta', id: 'He-eta' + K, col: 'col1' }), given: C({ set: 'rest', qty: 'eta', id: 'He-eta' + K, col: 'given' }), src: SRC.c });
}
rows1.push({ id: 'He-slope', label: 'ヘリウムの粘性の温度への依り方(傾きの差)', d: 4, main: C({ set: 'grid-key', qty: 'slope', nu: 12, a: 0 }), col1: C({ set: 'grid-key', qty: 'slope', nu: 9, a: 1 }), given: B({ set: 'twoby2', qty: 'heSlope', col: 'given' }), src: SRC.c + '(格子の角の点)・' + SRC.b + '(与えられた値)' });
for (const [n, w] of [[1, '1 つめ'], [2, '2 つめ']])
  rows1.push({ id: 'He-rDe-' + n, label: 'ヘリウムの自己拡散 × 密度 ÷ 粘性 300 K(与えられた値の ' + w + ')', d: 4, main: C({ set: 'rest', qty: 'rDe', id: 'He-rDe-' + n, col: 'main' }), col1: C({ set: 'rest', qty: 'rDe', id: 'He-rDe-' + n, col: 'col1' }), given: C({ set: 'rest', qty: 'rDe', id: 'He-rDe-' + n, col: 'given' }), src: SRC.c });
// 通常の水素の押しの外れ(低い温度は、離れた回転の準位を経る効きを入れた道で当てた数)
for (const K of [50, 75, 100])
  rows1.push({ id: 'H-B' + K, label: '通常の水素の押しの外れ ' + K + ' K(cm³/mol —— 離れた回転の準位を経る効きを入れた道)', d: 3, main: A({ set: 'derived', qty: 'd-normal', form: 'main', K }), col1: A({ set: 'derived', qty: 'd-normal', form: 'col1', K }), given: A({ set: 'given', qty: 'B-normal-calc', K }), width: A({ set: 'given', qty: 'B-normal-calcErr', K }), wk: '±', src: SRC.a });
rows1.push({ id: 'H-B113.15', label: '通常の水素の押しの外れ 113.15 K(cm³/mol —— 離れた回転の準位を経る効きを入れた道)', d: 3, main: A({ set: 'derived', qty: 'd-normal', form: 'main', K: 113.15 }), col1: A({ set: 'derived', qty: 'd-normal', form: 'col1', K: 113.15 }), given: A({ set: 'given', qty: 'B-normal-meas', K: 113.15 }), src: SRC.a });
for (const K of [200, 400])
  rows1.push({ id: 'H-B' + K, label: '通常の水素の押しの外れ ' + K + ' K(cm³/mol —— 同じ当ての数)', d: 3, main: C({ set: 'rest', qty: 'B', id: 'H-B' + K, col: 'main' }), col1: C({ set: 'rest', qty: 'B', id: 'H-B' + K, col: 'col1' }), given: C({ set: 'rest', qty: 'B', id: 'H-B' + K, col: 'given' }), width: A({ set: 'one-read', qty: 'width', K }), wk: '±', src: SRC.c + '・' + SRC.a + '(幅)' });
// パラ水素(パラ–パラの組)と、模型の「パラ − 通常」
for (const K of [50, 80, 100])
  rows1.push({ id: 'P-B' + K, label: 'パラ水素の押しの外れ ' + K + ' K(cm³/mol —— パラ–パラの組・採った与えられた値との差)', d: 3, main: A({ set: 'derived', qty: 'd-para', form: 'main', K }), col1: A({ set: 'derived', qty: 'd-para', form: 'col1', K }), given: A({ set: 'given', qty: 'B-para-take', K }), src: SRC.a });
for (const K of [50, 100]) {
  const g = A({ set: 'derived', qty: 'paraMinusNormal-given', K });
  rows1.push({ id: 'PmN' + K, label: '模型の「パラ水素 − 通常の水素」' + K + ' K(cm³/mol —— 数えた数の引き算 − 与えられた値の引き算)', d: 3, main: { op: 'sub', x: A({ set: 'derived', qty: 'paraMinusNormal', form: 'main', K }), y: g }, col1: { op: 'sub', x: A({ set: 'derived', qty: 'paraMinusNormal', form: 'col1', K }), y: g }, given: g, gsig: true, src: SRC.a });
}
// 通常の水素の粘性(球に均す道)と依り方
for (const K of [100, 200, 300, 400, 500])
  rows1.push({ id: 'H-eta' + K, label: '通常の水素の粘性 ' + K + ' K(差は % —— 与えられた値は μPa·s・球に均す道)', d: 2, main: B({ set: 'etaH', qty: 'etaPct', col: 'main', K }), col1: B({ set: 'etaH', qty: 'etaPct', col: 'col1', K }), given: B({ set: 'etaH', qty: 'eta', col: 'given', K }), src: SRC.b });
{ const g = B({ set: 'etaH', qty: 'slope', col: 'given' });
  rows1.push({ id: 'H-slope', label: '通常の水素の粘性の温度への依り方(傾きの差・球に均す道)', d: 4, main: { op: 'sub', x: B({ set: 'etaH', qty: 'slope', col: 'main' }), y: g }, col1: { op: 'sub', x: B({ set: 'etaH', qty: 'slope', col: 'col1' }), y: g }, given: g, src: SRC.b }); }
// ヘリウムと水素の違う種の対(置き方 ア)
for (const K of [50, 100, 200, 300, 400, 500])
  rows1.push({ id: 'X-B' + K, label: 'ヘリウムと水素の違う種の対の項 ' + K + ' K(cm³/mol —— 置き方 ア)', d: 3, main: B({ set: 'cross', qty: 'dB12', col: 'main', K }), col1: B({ set: 'cross', qty: 'dB12', col: 'col1', K }), given: B({ set: 'cross', qty: 'given', col: 'given', K }), width: K === 300 ? null : B({ set: 'crossK', qty: 'dB12', col: 'line', K }), wk: '線', src: SRC.b });
// 酸素 2 つと水の押しの外れ 3 行ずつ(浅い比べ)
for (const [sh, nm, Ks, sub, wk] of [['O1', '酸素(1 つの中心の粒)', [100, 300, 400], 'width', '幅'], ['O2', '酸素(原子 2 個をつないだ粒)', [100, 300, 400], 'width', '幅'], ['W1', '水(1 つの中心の粒)', [350, 550, 800], 'widthGuide', '幅の目安']])
  for (const K of Ks)
    rows1.push({ id: sh + '-B' + K, label: nm + 'の押しの外れ ' + K + ' K(cm³/mol —— 浅い比べ)', d: 3, main: B({ set: 'o2h2o', qty: 'dB', col: 'main', K, shape: sh }), col1: B({ set: 'o2h2o', qty: 'dB', col: 'col1', K, shape: sh }), given: B({ set: 'o2h2o', qty: 'dB', col: 'given', K, shape: sh }), width: B({ set: 'o2h2o', qty: 'dB', col: 'other', K, shape: sh, sub }), wk, src: SRC.b });
export const ROWS1 = Object.freeze(rows1.map((r) => Object.freeze(r)));

/* ───────── 表 1 ───────── */
const row = (cells) => '| ' + cells.join(' | ') + ' |';
const sep = (n) => '|' + '---|'.repeat(n);
/** 与えられた値の欄の字(幅の葉が在れば、記録の字のまま添える) */
export function givenCell(D, r) {
  const g = val(D, r.given), s = r.gsig ? sg(g, 2) : gv(g);
  if (!r.width) return s;
  const w = gv(val(D, r.width));
  return r.wk === '±' ? s + ' ± ' + w : s + '(' + r.wk + ' ' + w + ')';
}
/** 行ごとの数(表の字の元): { id, main, col1, width(葉が無ければ null), inMain, inCol1 } */
export function factsRows(D, rows = ROWS1) {
  return rows.map((r) => { const m = val(D, r.main), o = val(D, r.col1), w = r.width ? val(D, r.width) : null;
    return { id: r.id, label: r.label, d: r.d, main: m, col1: o, width: w, inMain: w === null ? null : Math.abs(m) <= w, inCol1: w === null ? null : Math.abs(o) <= w }; });
}
/** 数えた行の数と、幅の内の数の 2 行(両方の列について、同じ書き方) */
export function countLines(F, what) {
  const nW = F.filter((f) => f.width !== null).length, iM = F.filter((f) => f.inMain).length, iO = F.filter((f) => f.inCol1).length;
  return [`- ${COL_MAIN}: 数えた行 ${F.length} 行・幅の内 ${iM} / ${nW} 行(${what})。`,
    `- ${COL_ONE}: 数えた行 ${F.length} 行・幅の内 ${iO} / ${nW} 行(${what})。`].join('\n');
}
export const WIDTH_WHAT = '幅の葉が記録に在る行 —— |差| ≤ 幅で数えた。幅の葉が無い行は、内・外を数えていない';
export function table1(D) {
  const F = factsRows(D);
  const L = [row(COLH1), sep(5)].concat(ROWS1.map((r, n) => row([r.label, sg(F[n].main, r.d), sg(F[n].col1, r.d), givenCell(D, r), r.src])));
  return L.join('\n') + '\n\n' + countLines(F, WIDTH_WHAT);
}

/* ───────── 表 2: 原子 1 個の形にした水素(6 行・2 列) ───────── */
export const ROWS2 = Object.freeze([50, 75, 100, 200, 400, 500].map((K) => Object.freeze({ id: 'one-B' + K, label: '通常の水素 ' + K + ' K(cm³/mol)', d: 3,
  main: A({ set: 'one-d', qty: 'd-normal', form: 'main', K }), col1: A({ set: 'one-d', qty: 'd-normal', form: 'col1', K }), given: A({ set: 'given', qty: 'B-normal-one', K }), width: A({ set: 'one-read', qty: 'width', K }), wk: '±', src: SRC.a })));
export function table2(D) {
  const F = factsRows(D, ROWS2);
  const L = [row(['原子 1 個の形にした水素の押しの外れ(差 = 数えた数 − 与えられた値)', COL_MAIN, COL_ONE, COL_GIVEN]), sep(4)].concat(ROWS2.map((r, n) => row([r.label, sg(F[n].main, r.d), sg(F[n].col1, r.d), givenCell(D, r)])));
  return L.join('\n') + '\n\n' + countLines(F, '6 行とも幅の葉が記録に在る —— |差| ≤ 幅で数えた');
}

/* ───────── 表 3: 冪と引き合いの 2 × 2 の 4 つの角(4 列 —— 〔第365便b〕を指す) ───────── */
const T3 = [['he5', 'ヘリウム 5 K の押しの外れ(cm³/mol)', 2, false], ['h50', '水素 50 K の押しの外れ(2 個つないだ粒・離れた回転の準位を経る効きを入れた道・cm³/mol)', 2, false], ['heSlope', 'ヘリウムの粘性の温度への依り方(傾きの差)', 4, true]];
export function table3(D) {
  const q = (qty, col, sub) => B(Object.assign({ set: 'twoby2', qty, col }, sub ? { sub } : {}));
  const L = [row(['2 × 2 の行(差 = 数えた数 − 与えられた値)', COL_MAIN, CORNER.c12r6, CORNER.c9old, COL_ONE, COL_GIVEN]), sep(6)];
  for (const [qty, label, d, slope] of T3) {
    const g = val(D, q(qty, 'given')), cells = [q(qty, 'main'), q(qty, 'other', 'c12r6'), q(qty, 'other', 'c9old'), q(qty, 'col1')].map((rf) => { const v = val(D, rf); return sg(slope ? v - g : v, d); });
    L.push(row([label, ...cells, gv(g)]));
  }
  return L.join('\n');
}

/* ───────── 表の下の行(数は記録から) ───────── */
export function notesOf(D) {
  const F = factsRows(D), lim = [50, 75, 100].map((K) => gv(pick(D.a, { set: 'line', qty: 'lim', route: 'rot2', K }))).join('・');
  const outM = F.filter((f) => f.inMain === false).map((f) => f.id), outO = F.filter((f) => f.inCol1 === false).map((f) => f.id);
  const nm = (ids) => ids.map((id) => { const l = ROWS1.find((r) => r.id === id).label; return l.slice(0, l.lastIndexOf('(')); }).join('・');
  const alt = [50, 80].map((K) => gv(pick(D.a, { set: 'given', qty: 'B-para-alt', K }))), take = [50, 80].map((K) => gv(pick(D.a, { set: 'given', qty: 'B-para-take', K })));
  return [
    `- ${MIRROR_NOTE}。`,
    `- 〔第361便d〕と数が替わる行(道と当ての数が違う —— この表の水素は、離れた回転の準位を経る効きを入れた道で当てた数): 通常の水素の 50〜100 K・パラ水素の 3 行・ヘリウムと水素の違う種の対・通常の水素の粘性の依り方。〔第361便d〕の水素の低い温度の数は「回転の準位を持つ道」で当てた数。${KEEP_NOTE}(この節は、それらの節に書き足していない)。`,
    `- 並べる列 1 の通常の水素の 50・75・100 K には、それぞれの道の走行の前に固定した線(${lim} cm³/mol —— 主の候補の列には線を固定していない)も在る。線を固定した道ごとの言い方は〔第365便a〕の表 6。この表の「幅の内」は、2 つの列に同じ幅を当てて数えた(通常の水素・酸素・水の行は与えられた値の幅の葉〔水は幅の目安〕・違う種の対の行は〔第365便b〕の記録の「線」の葉〔数を 1 つ足した列の線 —— 記録の字は「与えられた値の幅から」〕を、幅として使った —— 表の与えられた値の欄では「線」と札を付けた)。`,
    '- 2 つの形の「間」を 1 つの式で結んだ形の格子と、後から足した点・気体ごとの点の記録は〔第365便c〕(形は替えない・後から足した点は選びに使わない)。ヘリウム 5 K の主の候補の差は、格子の角の点 (12, 0) の数(割合 0 の線の表の数は、別の口で数えた数 —— この表には使わない)。',
    `- ${SHALLOW_NOTE}。量子の効きは入れていない・水は向きに依る引き合いを置かない(〔第365便b〕)。水の行の幅は、幅の目安。`,
    `- パラ水素の 50 K・80 K には、与えられた値の間で食い違う行が在る(採った値 ${take.join('・')} に対して、別の行 ${alt.join('・')})—— どちらも「未照合」の札のまま、表には採った値を書く。`,
    `- 残る所(幅の外の行を、隠さずに —— 両方の列): 主の候補の幅の外は ${outM.length} 行(${nm(outM)})。並べる列 1 の幅の外は ${outO.length} 行(${nm(outO)})。ヘリウムの行・パラ水素の行・模型の「パラ − 通常」・粘性の行には、記録に幅の葉が無い(内・外を数えていない)。訳は、数えていない。合わない所を、形の当て直しで埋めない。列をまとめる 1 つの点数を作らない。`,
  ].join('\n');
}

/* ───────── 節の全文 ───────── */
export function sectionOf(D) {
  const orig = ORIGINAL.map(([w, o]) => w + '「' + o + '」').join('。') + '。';
  return [HEAD, '',
    orig + '主の候補は、押し返し 12 乗 + これまでの引き合いのまま(〔第361便d〕)。この節は、2 つの形 —— ' + COL_MAIN + 'と' + COL_ONE + ' —— を、同じ大きさの 2 列で並べる 1 枚である(文書と検査だけ —— 器・正本・段は作らない。アプリ・既存の lib と器と正本は変えていない)。数は、〔第365便a〕〜〔第365便c〕の' + REC_NOTE + 'と、〔第361便a〕の正本の与えられた値の葉から、文書の lib `tests/lib-w365d-twocoldoc.mjs` が描く(節に数を手で打たない)。与えられた値は、文献の値・未照合(出典の名は照合の後に書く)。' + NO_RANK + '。',
    '',
    '**(1) 表 1 —— 同じ大きさの 2 列(両方の列が数えてある行だけ)。** ' + SAME_SIZE + '行の並びは、ヘリウム(押しの外れ・粘性・依り方・自己拡散 × 密度 ÷ 粘性)→ 通常の水素の押しの外れ → パラ水素 → 模型の「パラ − 通常」→ 通常の水素の粘性と依り方 → 違う種の対 → 酸素 2 つと水の押しの外れ 3 行ずつ。',
    '',
    table1(D),
    '',
    '**(2) 表 2 —— 原子 1 個の形にした水素。** 質量は水素の分子の質量・中心は 1 つ(向きも、回転も無い)。走行の前に決めた読み方(2 つの形の差の大きさの開きが、与えられた値の幅より小さい行は、2 つの形を分けない)は〔第365便a〕。',
    '',
    table2(D),
    '',
    '**(3) 表 3 —— 冪と引き合いの 2 × 2 の 4 つの角。** 押し返しの冪(12・9)× 引き合いの形(これまで・6 乗)。押し返し 12 乗 + 引き合い 6 乗と、押し返し 9 乗 + これまでの引き合いの 2 つの角は、形の候補ではない(効きの向きを見るための角)。行ごとの効き方と当ての数は〔第365便b〕。',
    '',
    table3(D),
    '',
    '**(4) 表の下に。**',
    '',
    notesOf(D),
    '',
    '**言わないこと。** ' + NO_RANK + '。「引きずり = 圧力」は、押し返す力の出どころの読みの位置のまま(この節は数えない)。形は替えない(主の候補・並べる列 1 の呼び名と位置づけは、〔第361便d〕の字のまま)。〔第361便d〕の節には、書き足していない。',
  ].join('\n');
}

/* ───────── AI_SPEC §451 ───────── */
export function aiSpecOf() {
  return ['## 451. 第365便d —— 論文 5 の気体の圧力: 2 つの形を、同じ大きさの 2 列で並べる表(主の候補は替えない —— 器・正本・段は作らない)', '',
    '- 統括の検証項目 R559。文書の lib `tests/lib-w365d-twocoldoc.mjs`(純関数)が、〔第365便a〕〜〔第365便c〕の探索の走行の記録(`tests/data-w365a-h2rot2rec.json`・`tests/data-w365b-gasrowsrec.json`・`tests/data-w365c-formgridrec.json`)と〔第361便a〕の正本 `tests/out/r96he-361a.json` の与えられた値の葉から、PHYSICS〔第365便d〕の表 3 つを描く。QA `docs.twocol365d`。',
    '- 表 1 は、' + COL_MAIN + 'と' + COL_ONE + 'を同じ大きさの 2 列で並べる(両方の列が数えてある行だけ・桁と注をそろえる・差の大小を示す印や列を置かない・数えた行の数と幅の内の数を両方の列について同じ書き方で)。どちらが良い、とは書かない。',
    '- 鏡の形は〔第361便d〕を指すだけ。〔第361便b〕〔第361便d〕の数は書き換えていない(水素の低い温度は道と当ての数が違う)。構成案は、論文 5 の ㉕ の塊の後ろに、見出しを足さずに段落 1 つ。',
    '- アプリ・SYSTEM_PROMPT には載せない。'].join('\n');
}

/* ───────── 構成案の段落(論文 5 の ㉕ の塊の後ろ —— 見出しを足さない) ───────── */
export const PLAN_TOP = '**2 つの形を、同じ大きさの 2 列で並べる表は、〔第365便d〕。主の候補は替えていない。材料の節は 〔第365便a〕〜〔第365便c〕。**';
export const PLAN_PARA = PLAN_TOP + ' 原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」。表の行は、ヘリウムと水素の押しの外れ・粘性ほかと、違う種の対・酸素と水の押しの外れ(両方の列が数えてある行だけ)。㉕ の対応の表の行は増やしていない。';
/** ㉕ の塊(論文 5 の節の最後の ###)の後ろ・次の ## の前に、空行 1 つを置いて 1 回だけ在るか */
export function planBad(pp) {
  const out = [], i = pp.indexOf('\n### ㉕ '), j = i >= 0 ? pp.indexOf('\n## ', i + 1) : -1;
  if (i < 0 || j < 0) return ['㉕ の塊か、次の ## が無い'];
  const blk = pp.slice(i, j);
  if (!blk.replace(/\n+$/, '').endsWith('\n\n' + PLAN_PARA)) out.push('㉕ の塊の末尾に、段落が文書の lib の字のまま無い');
  if (pp.split(PLAN_TOP).length !== 2) out.push('段落の頭の太字が 1 回でない');
  if (blk.slice(blk.indexOf(PLAN_TOP)).split('\n').some((l) => /^#{1,6} /.test(l))) out.push('段落の後に見出しが在る');
  return out;
}
