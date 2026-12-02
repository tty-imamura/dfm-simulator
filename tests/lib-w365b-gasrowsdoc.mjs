// 第365便b(統括の検証項目 R557): **論文 5 の気体の圧力 —— 2 列の表の、残りの行の節の文書の lib(PHYSICS〔第365便b〕・AI_SPEC §449 の字を、正本と探索の走行の記録から作る —— 純関数)**
//   呼び手(qa.mjs の docs.gasrows365b)が、正本 tests/out/gasrows-365b.json と探索の走行の記録 tests/data-w365b-gasrowsrec.json の JSON を渡す(この lib はファイルを読まない・import しない)。
//   2 つの形を並べる表は、同じ大きさの 2 列で(両方の列が数えてある行だけ・桁と注の書き方をそろえる・「差が小さい方」の印や列を置かない・数えた行の数は表の下に、両方の列について同じ書き方で)。
export const DOC_VERSION = 'w365b-gasrowsdoc-1';
export const HEAD = '〔第365便b — 論文 5 の気体の圧力: 2 列の表の、残りの行 —— 通常の水素の粘性・違う種の対・冪と引き合いの 2 × 2 と行ごとの効き方・酸素と水(浅く)(形は替えない)〕';
export const COLH = Object.freeze(['主の候補(押し返し 12 乗 + これまでの引き合い)', '並べる列 1(押し返し 9 乗 + 引き合い 6 乗)', '与えられた値(文献の値・未照合)']);
/** 2 × 2 の、ほかの 2 つの角の見出し(形の候補ではない) */
export const CORNER = Object.freeze({ c12r6: '押し返し 12 乗 + 引き合い 6 乗(角)', c9old: '押し返し 9 乗 + これまでの引き合い(角)' });
/** 原仮定者の文(言葉を変えずに引く) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の回答(2026-11-30)', '主の候補は替えない。改めて検討する']),
  Object.freeze(['原仮定者の文(2026-11-30)', '「9乗+6乗」と「12乗」の物理的な意味と、「単原子のヘリウム」と「二原子分子の水素」の関係を、比較する']),
  Object.freeze(['原仮定者の文(2026-11-30)', '酸素分子と水分子を比較対象に加える。主体はヘリウムと水素なので、深掘りはしない']),
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
]);
export const ROUTE_NOTE = '水素の当ての数は、離れた回転の準位を経る効きを入れた道で当てた数(〔第361便b〕〔第361便d〕の数とは、道と当ての数が違う —— 〔第361便b〕〔第361便d〕の数は、書き換えていない)';
export const SEED_NOTE = '向きの表は種つきの擬似乱数(向き 8000 本・既定の種 2)の 1 本 —— 種を重ねた平均と幅は数えていない';
export const KRES = '2 つの形とも、線の外。採らない';
export const SHALLOW = '酸素と水は、1 回の比べで区切った(深掘りはしない)';
export const ETA_NOTE = '粘性は、数え方がヘリウム・水素と違う(古典の出会いの積分 —— ヘリウム・水素は量子の断面積)ので、温度への依り方だけを並べる';
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';

const MINUS = '−';
const sg = (x, d = 3) => (x < 0 ? MINUS : '+') + Math.abs(x).toFixed(d);
const nm = (x, d = 3) => (x < 0 ? MINUS : '') + Math.abs(x).toFixed(d);
const ex = (x) => { const s = Math.abs(x).toExponential(2).replace('e-', 'e−').replace('e+', 'e'); return (x < 0 ? MINUS : '') + s; };
const exz = (x) => (x === 0 ? '0(bit で同じ)' : ex(x));
const gv = (x) => (x < 0 ? MINUS : '') + String(Math.abs(x));   // 与えられた値は、記録の字のまま(桁を足さない)
/** 記録の行を 1 つ引く(ちょうど 1 行でなければ投げる) */
export function pick(R, q) {
  const h = R.rows.filter((r) => Object.entries(q).every(([k, v]) => r[k] === v));
  if (h.length !== 1) throw new Error('記録の行が 1 つでない: ' + JSON.stringify(q) + ' → ' + h.length);
  return h[0].value;
}
const row = (cells) => '| ' + cells.join(' | ') + ' |';
const cnt = (n) => `数えた行: 主の候補 ${n} 行・並べる列 1 ${n} 行`;
const SHN = { O1: '酸素(1 つの中心の粒)', O2: '酸素(原子 2 個をつないだ粒)', W1: '水(1 つの中心の粒)' };

/** 表 1: 通常の水素の粘性(球に均す道) */
export function tableEta(R) {
  const out = [row(['通常の水素の粘性(球に均す道 —— 差 = 数えた数 ÷ 与えられた値 − 1)', COLH[0], COLH[1], COLH[2]]), '|---|---|---|---|'];
  for (const K of [100, 200, 300, 400, 500]) out.push(row([K + ' K(%)', sg(pick(R, { set: 'etaH', col: 'main', qty: 'etaPct', K }), 2), sg(pick(R, { set: 'etaH', col: 'col1', qty: 'etaPct', K }), 2), gv(pick(R, { set: 'etaH', col: 'given', qty: 'eta', K })) + ' μPa·s']));
  out.push(row(['温度への依り方(100・200・300・500 K の ln η の傾き)', nm(pick(R, { set: 'etaH', col: 'main', qty: 'slope' }), 4), nm(pick(R, { set: 'etaH', col: 'col1', qty: 'slope' }), 4), gv(pick(R, { set: 'etaH', col: 'given', qty: 'slope' }))]));
  return out.join('\n') + '\n\n' + cnt(6) + '(5 温度と依り方)。' + ROUTE_NOTE + '。' + SEED_NOTE + '。';
}
/** 表 2: 違う種の対の項(置き方 ア の 6 温度) */
export function tableCross(R) {
  const out = [row(['ヘリウムと水素の違う種の対の項(置き方 ア —— 差 = 数えた数 − 与えられた値・cm³/mol)', COLH[0], COLH[1], COLH[2]]), '|---|---|---|---|'];
  for (const K of [50, 100, 200, 300, 400, 500]) out.push(row([K + ' K' + (K <= 100 ? '(回転の準位を持つ曲線の道)' : '(向きを止めた位相のずれの和 + 回転の 1 次)'), sg(pick(R, { set: 'cross', col: 'main', qty: 'dB12', K }), 3), sg(pick(R, { set: 'cross', col: 'col1', qty: 'dB12', K }), 3), gv(pick(R, { set: 'cross', col: 'given', qty: 'given', K }))]));
  return out.join('\n') + '\n\n' + cnt(6) + '(6 温度)。' + ROUTE_NOTE + '。';
}
/** 表 3: 冪と引き合いの 2 × 2(4 つの角) */
export function tableTwoBy2(R) {
  const g = (qty, col, sub) => pick(R, sub ? { set: 'twoby2', qty, col: 'other', sub } : { set: 'twoby2', qty, col });
  const out = [row(['2 × 2 の行(差 = 数えた数 − 与えられた値)', COLH[0], CORNER.c12r6, CORNER.c9old, COLH[1], COLH[2]]), '|---|---|---|---|---|---|'];
  out.push(row(['ヘリウム 5 K の押しの外れ(cm³/mol)', sg(g('he5', 'main'), 2), sg(g('he5', null, 'c12r6'), 2), sg(g('he5', null, 'c9old'), 2), sg(g('he5', 'col1'), 2), gv(g('he5', 'given'))]));
  out.push(row(['水素 50 K の押しの外れ(2 個つないだ粒・離れた回転の準位を経る効きを入れた道・cm³/mol)', sg(g('h50', 'main'), 2), sg(g('h50', null, 'c12r6'), 2), sg(g('h50', null, 'c9old'), 2), sg(g('h50', 'col1'), 2), gv(g('h50', 'given'))]));
  out.push(row(['ヘリウムの粘性の温度への依り方', nm(g('heSlope', 'main'), 4), nm(g('heSlope', null, 'c12r6'), 4), nm(g('heSlope', null, 'c9old'), 4), nm(g('heSlope', 'col1'), 4), nm(g('heSlope', 'given'), 4)]));
  return out.join('\n');
}
/** 表 4: 行ごとの効き方(数を 1% 動かしたときの差の動き)と物差し */
export function tableSens(R) {
  const g = (qty, col) => pick(R, { set: 'sens', qty, col });
  const out = [row(['行ごとの効き方(当てた数のまま、1 つの数だけを 1% 動かした中心の差分 —— cm³/mol ÷ 1%)', COLH[0], COLH[1], '単位']), '|---|---|---|---|'];
  for (const [q, lab] of [['he5PerE', 'ヘリウム 5 K・押し返しの強さ'], ['he5PerC', 'ヘリウム 5 K・引き合いの強さ'], ['h50PerE', '水素 50 K・押し返しの強さ'], ['h50PerC', '水素 50 K・引き合いの強さ']]) out.push(row([lab, sg(g(q, 'main'), 3), sg(g(q, 'col1'), 3), 'cm³/mol ÷ 1%']));
  out.push(row(['物差し: 量子の度合いの比(ヘリウム ÷ 水素の分子 —— 井戸の底の距離と深さと質量から)', nm(g('lambdaRatio', 'main'), 3), nm(g('lambdaRatio', 'col1'), 3), '比']));
  return out.join('\n') + '\n\n' + cnt(5) + '(効き方 4 行と物差し 1 行)。';
}
/** 表 5: 酸素と水の押しの外れの残りの行(当てに使っていない 3 行ずつ) */
export function tableO2(R) {
  const out = [row(['酸素と水の押しの外れ(当てに使っていない行 —— 差 = 数えた数 − 与えられた値・cm³/mol)', COLH[0], COLH[1], COLH[2]]), '|---|---|---|---|'];
  for (const sh of ['O1', 'O2', 'W1']) for (const K of (sh === 'W1' ? [350, 550, 800] : [100, 300, 400])) {
    const w = sh === 'W1' ? pick(R, { set: 'o2h2o', qty: 'dB', col: 'other', sub: 'widthGuide', shape: sh, K }) : pick(R, { set: 'o2h2o', qty: 'dB', col: 'other', sub: 'width', shape: sh, K });
    out.push(row([SHN[sh] + ' ' + K + ' K', sg(pick(R, { set: 'o2h2o', qty: 'dB', col: 'main', shape: sh, K }), 3), sg(pick(R, { set: 'o2h2o', qty: 'dB', col: 'col1', shape: sh, K }), 3), gv(pick(R, { set: 'o2h2o', qty: 'dB', col: 'given', shape: sh, K })) + '(幅' + (sh === 'W1' ? 'の目安' : '') + ' ' + gv(w) + ')']));
  }
  return out.join('\n') + '\n\n' + cnt(9) + '(3 つの粒の形 × 3 行)。';
}
/** 表 6: 酸素と水の粘性の温度への依り方(5 点の ln η の傾き) */
export function tableO2Eta(R) {
  const out = [row(['酸素と水の粘性の温度への依り方(5 点の ln η の傾き —— 古典の出会いの積分)', COLH[0], COLH[1], COLH[2]]), '|---|---|---|---|'];
  for (const sh of ['O1', 'O2', 'W1']) out.push(row([SHN[sh], nm(pick(R, { set: 'o2h2o', qty: 'slope', col: 'main', shape: sh }), 4), nm(pick(R, { set: 'o2h2o', qty: 'slope', col: 'col1', shape: sh }), 4), nm(pick(R, { set: 'o2h2o', qty: 'slope', col: 'given', shape: sh }), 4)]));
  return out.join('\n') + '\n\n' + cnt(3) + '。';
}
/** 違う種の対に数を 1 つ足した列の数(記録だけ)—— 線は、押し返しの強さを動かす置き方 R にだけ引く(走行の前の決め)。R の線の内の行の数は |差| ≤ 線 で数える(記録の内外の葉と同じ数に成ることを QA が見る)。
 *  引き合いの強さを動かす置き方 C には、線を引かない(内外を数えない —— 数は記録に在る) */
export const C_NOLINE = 'この置き方には、線を引かない決め(走行の前)—— 数は、記録に在る';
export function crossKFacts(R) {
  const Ks = [50, 100, 200, 400, 500], line = (K) => pick(R, { set: 'crossK', qty: 'dB12', col: 'line', K }), o = {};
  for (const col of ['main', 'col1']) for (const mode of ['R', 'C']) {
    const k = pick(R, { set: 'crossK', qty: 'k', col, mode }), ds = Ks.map((K) => pick(R, { set: 'crossK', qty: 'dB12', col, mode, K }));
    o[col + mode] = mode === 'R' ? { k, ds, nIn: Ks.filter((K, i) => Math.abs(ds[i]) <= line(K)).length } : { k, ds, nIn: null };
  }
  return { Ks, lines: Ks.map(line), o };
}
/** 数の文(節に逐語で入る) */
export function factsOf(J, R) {
  const d50 = (col, rule) => pick(R, { set: 'cross', col, qty: 'd50rule', rule }), s0 = (col) => pick(R, { set: 'cross', col, qty: 'd50set0' });
  const tb = J.twoByTwo.effect, KF = crossKFacts(R);
  const kl = (c) => { const x = KF.o[c]; return x.nIn === null ? `倍率 ${nm(x.k, 4)}(${C_NOLINE})` : `倍率 ${nm(x.k, 4)}・線の内 ${x.nIn} / ${KF.Ks.length} 行`; };
  return {
    cross: `置き方 3 つ(ア: 押し返しと引き合いの強さを 2 つの気体の積の平方根に/イ: 300 K の正面の折り返しの距離を 2 つの気体の算術平均に/ウ: 位置のエネルギーが 0 を横切る距離を算術平均に)の 50 K の差: 主の候補 ア ${sg(d50('main', 'a'))}・イ ${sg(d50('main', 'b'))}・ウ ${sg(d50('main', 'c'))}/並べる列 1 ア ${sg(d50('col1', 'a'))}・イ ${sg(d50('col1', 'b'))}・ウ ${sg(d50('col1', 'c'))} cm³/mol(与えられた値 7.33)。回転の準位の基底を広げる前(パラ j 0/オルト j 1)の差は、主の候補 ${sg(s0('main'))}・並べる列 1 ${sg(s0('col1'))}。置き方 3 つと基底の広げで、50 K の差は ${nm(Math.min(d50('main', 'a'), d50('main', 'b'), d50('main', 'c'), d50('col1', 'a'), d50('col1', 'b'), d50('col1', 'c'), s0('main'), s0('col1')))} 〜 ${nm(Math.max(d50('main', 'a'), d50('main', 'b'), d50('main', 'c'), d50('col1', 'a'), d50('col1', 'b'), d50('col1', 'c'), s0('main'), s0('col1')))} cm³/mol の間に在る(差は縮まない)。`,
    crossK: `**違う種の対に、数を 1 つ足した列(記録だけ —— 表に入れない)。** 違う種の対の数を 1 つだけ倍率で動かし(R: 押し返しの強さ・C: 引き合いの強さ)、300 K の 1 点(16.59 cm³/mol)に当てた。50・100・200・400・500 K の差を、線(与えられた値の幅から —— ${KF.lines.map((x) => gv(x)).join('・')} cm³/mol —— R にだけ引く)と比べると: 主の候補 R ${kl('mainR')}・C ${kl('mainC')}/並べる列 1 R ${kl('col1R')}・C ${kl('col1C')}。${KF_TAIL}`,
    twoBy2: `冪の効き(押し返し 9 乗 − 12 乗)は、これまでの引き合いで ${sg(tb.nuWithOld, 2)}・6 乗の引き合いで ${sg(tb.nuWith6, 2)} cm³/mol。引き合いの効き(6 乗 − これまで)は、冪 12 で ${sg(tb.attrAt12, 2)}・冪 9 で ${sg(tb.attrAt9, 2)} cm³/mol(どれもヘリウム 5 K —— 4 つの角の差の数から)。2 つの形は、この 2 × 2 の中の 2 つの角(対角)に在る。`,
  };
}
const KF_TAIL = '線の内の行は |差| ≤ 線 で数えた数(記録の内外の葉と同じ)。置き方 R で 5 行の全部が線の内に成る形は無い —— ' + KRES + '(形も、違う種の対の置き方も、替えない)。';
/** 表 7: 器の門と零試験 */
export function tableGate(J) {
  const zl = { z1: '違う種の対の置き方 3 つ: 2 つの気体が同じ数なら、同じ種の数に戻る(2 つの形 × 2 つの気体 × 3 つの置き方)', z2: '押しの外れの換算 N_A ℓ³ を、長さの単位から数え直す', z3: '写した口 Bone で、ヘリウム(主の候補)の 300 K の古典の押しの外れ = 前の器の正本の古典の列' };
  const gl = { z1: '相対 1e−12', z2: '相対 1e−12', z3: '相対 1e−6' };
  const out = [row(['零試験と照らし', '値', '門', '判定']), '|---|---|---|---|'];
  for (const k of ['z1', 'z2', 'z3']) out.push(row([k + ' ' + zl[k] + '(器の門 —— 探索で通ったものを、同じ門で)', exz(J.pure.scenes[k].max), gl[k], J.pure.gates[k] ? '内' : '外']));
  out.push(row([`数え直した ${J.summary.nCmp} 行(通常の水素の粘性 12・違う種の対の項 4・酸素と水の押しの外れ 18)− 記録の数(器の門)`, exz(J.summary.maxRecDiff) + '(最大)', '1e−9', J.gates.rec ? '内' : '外']));
  out.push(row(['尺度の走り直し(通常の水素の粘性)で構造が変わる葉(器の門)', String(J.settleUnstable), '0', J.gates.settle ? '内' : '外']));
  return out.join('\n');
}
/** 節の全文(PHYSICS〔第365便b〕—— 前に空行 1 つ・後ろの空行なしで置く) */
export function sectionOf(J, R) {
  const F = factsOf(J, R), O = ORIGINAL.map(([w, t]) => w + '「' + t + '」');
  return [
    HEAD + '(統括の検証項目 R557)',
    '',
    `${O[0]}。${O[1]}。${O[2]}。${O[3]}。主の候補は、押し返し 12 乗 + これまでの引き合いのまま(〔第361便d〕)。この節は、2 つの形 —— ${COLH[0]}と${COLH[1]} —— を同じ大きさの 2 列で並べる表の、残りの行(通常の水素の粘性・ヘリウムと水素の違う種の対・冪と引き合いの 2 × 2 と行ごとの効き方・酸素と水)を書く。数は全部、${REC_NOTE}から引き、器が、その一部を、記録の当ての数から数え直して、記録の数と照らした(当て直していない)。鏡の形(並べる列 2)は、この表に入れない(〔第361便d〕)。どの形も「候補」—— どちらが良い、とは書かない。`,
    '',
    `**(1) 通常の水素の粘性。** 向きで均した位置のエネルギー(球に均す道)の位相のずれから、区別できる粒の量子の断面積で数えた(向きに依る部分の粘性への効きと、回転の準位の移りは落としている)。`,
    '',
    tableEta(R),
    '',
    `**(2) ヘリウムと水素の、違う種の対。** ヘリウムの原子と、水素の端の原子 2 つの、原子どうしの力の和(原子どうしの力の形は、2 つの気体と同じ形・同じ冪)。置き方 ア(押し返しの強さと引き合いの強さを、それぞれ 2 つの気体の積の平方根に)の 6 温度。`,
    '',
    tableCross(R),
    '',
    F.cross,
    '',
    F.crossK,
    '',
    `**(3) 冪と引き合いの 2 × 2。** 押し返しの冪(12・9)× 引き合いの形(これまで・6 乗)の 4 つの角を、気体ごとに同じ 2 つの的に当てた(当ての数は探索のまま)。押し返し 12 乗 + 引き合い 6 乗と、押し返し 9 乗 + これまでの引き合いの 2 つの角は、形の候補ではない(効きの向きを見るための角)。`,
    '',
    tableTwoBy2(R),
    '',
    F.twoBy2 + 'ヘリウム 5 K の主の候補の差は、この表の数(格子の点 (12, 0) と同じ口)を使う。' + ROUTE_NOTE + '。',
    '',
    `**(4) 行ごとの効き方と物差し。**`,
    '',
    tableSens(R),
    '',
    `**(5) 酸素と水(浅く)。** ${SHALLOW}。ヘリウム・水素と同じ 2 つの形を、同じ当て方(押しの外れの 2 つの温度 —— 酸素 200・500 K/水 400・700 K —— に、2 つの数を古典の式で当てる)で当てた。酸素は 2 つの置き方(1 つの中心の粒・原子 2 個をつないだ粒 —— 向きは古典で均す)、水は 1 つの中心の粒だけ(向きに依る引き合いは置かない)。量子の効きは入れていない。`,
    '',
    tableO2(R),
    '',
    `${ETA_NOTE}。`,
    '',
    tableO2Eta(R),
    '',
    `**(6) 器の門。** 器(\`tests/exp-w365b-gasrows.mjs\`・段 \`gasrows-365b\`・正本 \`tests/out/gasrows-365b.json\`・lib \`tests/lib-w365b-gasrows.mjs\` —— 探索の lib \`tests/lib-w358bq-hmix.mjs\`・\`tests/lib-w358br-hmfit.mjs\`・\`tests/lib-w358bs-twoby2.mjs\` の口を呼ぶ・酸素と水の口は lib に写した)は、通常の水素の粘性 5 温度 × 2 つの形・違う種の対の項 50・100 K × 2 つの形・酸素と水の押しの外れの残りの行を、記録の当ての数から数え直し、記録の数と照らす。ほかの行は、${REC_NOTE}。`,
    '',
    tableGate(J),
    '',
    `**(7) 残る所。** 通常の水素の粘性の温度への依り方は、2 つの形とも与えられた値より小さい(${nm(J.summary.etaSlope.main, 4)}・${nm(J.summary.etaSlope.col1, 4)} 対 ${gv(J.summary.etaSlope.given)})。違う種の対の 50・100 K の差は、置き方 3 つ・基底の広げ・数を 1 つ足した列のどれでも残る。水の押しの外れの差は、1 つの中心の粒では、幅の目安の何倍にも成る行が在る。酸素と水の量子の効き・水の向きに依る引き合い・箱は数えていない。通常の水素の粘性の向きの表は、種 1 本。`,
    '',
    `**言わないこと。** どちらの形が良い、とは書かない(どの形も「候補」)。「引きずり = 圧力」は、押し返す力の出どころの読みの位置のまま(この節は数えない)。形は替えない(主の候補・並べる列 1 の呼び名と位置づけは、〔第361便d〕の字のまま)。`,
  ].join('\n');
}
/** AI_SPEC §449 の本文(項の見出しから次の見出しの前まで) */
export function aiSpecOf() {
  return [
    '## 449. 第365便b —— 論文 5 の気体の圧力: 2 列の表の、残りの行(通常の水素の粘性・違う種の対・冪と引き合いの 2 × 2 と行ごとの効き方・酸素と水 —— 形は替えない)',
    '',
    '- 統括の検証項目 R557。器 `tests/exp-w365b-gasrows.mjs`・段 `gasrows-365b`・正本 `tests/out/gasrows-365b.json`・lib `tests/lib-w365b-gasrows.mjs`・文書の lib `tests/lib-w365b-gasrowsdoc.mjs`・探索の走行の記録 `tests/data-w365b-gasrowsrec.json`。QA `behavior.gasrows365b`・`docs.gasrows365b`。',
    '- 主の候補(押し返し 12 乗 + これまでの引き合い)と並べる列 1(押し返し 9 乗 + 引き合い 6 乗)を、同じ大きさの 2 列で並べる表の残りの行。違う種の対に数を 1 つ足した列は、記録だけ(2 つの形とも線の外 —— 採らない)。2 × 2 の、ほかの 2 つの角は、形の候補ではない。',
    '- 酸素と水は 1 回の比べで区切った(粘性は古典の出会いの積分 —— 依り方だけ)。器は当て直さない: 通常の水素の粘性・違う種の対の項 50・100 K・酸素と水の押しの外れの残りの行を記録の当ての数から数え直し(門 1e-9)・零試験 3 つ。',
    '- アプリ・SYSTEM_PROMPT には載せない。',
  ].join('\n');
}
