// 第365便a(統括の検証項目 R556): **論文 5 の気体の圧力 —— 水素の低い温度の節の文書の lib(PHYSICS〔第365便a〕・AI_SPEC §448 の字を、正本と探索の走行の記録から作る —— 純関数)**
//   呼び手(qa.mjs の docs.h2rot2365a)が、正本 tests/out/h2rot2-365a.json と探索の走行の記録 tests/data-w365a-h2rot2rec.json の JSON を渡す(この lib はファイルを読まない・import しない)。
//   2 つの形を、同じ大きさの 2 列で並べる(両方の列が数えてある行だけ・桁と注の書き方をそろえる・「差が小さい方」の印や列を置かない・数えた行の数は表の下に、両方の列について同じ書き方で)。
export const DOC_VERSION = 'w365a-h2rot2doc-1';
export const HEAD = '〔第365便a — 論文 5 の気体の圧力: 水素の低い温度 —— 離れた回転の準位を経る効きを入れた道(この表の代表の列)と、さらに、線が回る効きを入れた道(確かめの列)・パラ水素・原子 1 個の形にした水素(2 つの形を、同じ大きさの 2 列で)〕';
export const COLH = Object.freeze(['主の候補(押し返し 12 乗 + これまでの引き合い)', '並べる列 1(押し返し 9 乗 + 引き合い 6 乗)', '与えられた値(文献の値・未照合)']);
/** 原仮定者の文(言葉を変えずに引く) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の回答(2026-11-30)', '主の候補は替えない。改めて検討する']),
  Object.freeze(['原仮定者の文(2026-11-30)', '「9乗+6乗」と「12乗」の物理的な意味と、「単原子のヘリウム」と「二原子分子の水素」の関係を、比較する']),
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
]);
export const KEEP_NOTE = '〔第361便b〕〔第361便d〕の水素の低い温度の数は、書き換えていない(この節の数とは、道と当ての数が違う —— それらの節は「回転の準位を持つ道」で当てた数)';
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';

const MINUS = '−';
const sg = (x, d = 3) => (x < 0 ? MINUS : '+') + Math.abs(x).toFixed(d);
const nm = (x, d = 3) => (x < 0 ? MINUS : '') + Math.abs(x).toFixed(d);
const ex = (x) => { const s = Math.abs(x).toExponential(2).replace('e-', 'e−').replace('e+', 'e'); return (x < 0 ? MINUS : '') + s; };
const kf = (K) => String(K) + ' K';
const gv = (x) => (x < 0 ? MINUS : '') + String(Math.abs(x));   // 与えられた値は、表の字のまま(桁を足さない)
const exz = (x) => (x === 0 ? '0(bit で同じ)' : ex(x));
/** 記録の行を 1 つ引く(ちょうど 1 行でなければ投げる) */
export function pick(R, q) {
  const h = R.rows.filter((r) => Object.entries(q).every(([k, v]) => r[k] === v));
  if (h.length !== 1) throw new Error('記録の行が 1 つでない: ' + JSON.stringify(q) + ' → ' + h.length);
  return h[0].value;
}
const FORMS = ['main', 'col1'];
const row = (cells) => '| ' + cells.join(' | ') + ' |';
const head = (first) => row([first, ...COLH]) + '\n|---|---|---|---|';
const countLine = (n, what) => `数えた行: 主の候補 ${n} 行・並べる列 1 ${n} 行(${what})。`;

/** 表 1: 通常の水素 4 温度(離れた回転の準位を経る効きを入れた道・当て直した数) */
export function tableNormal(R) {
  const Ks = [50, 75, 100, 113.15], g = (K) => (K === 113.15 ? gv(pick(R, { set: 'given', qty: 'B-normal-meas', K })) : gv(pick(R, { set: 'given', qty: 'B-normal-calc', K })) + ' ± ' + String(pick(R, { set: 'given', qty: 'B-normal-calcErr', K })));
  const lines = Ks.map((K) => row([kf(K), ...FORMS.map((f) => nm(pick(R, { set: 'B-rot2', qty: 'B-normal', form: f, K })) + '(' + sg(pick(R, { set: 'derived', qty: 'd-normal', form: f, K })) + ')'), g(K)]));
  return [head('通常の水素の押しの外れ(cm³/mol —— 括弧は与えられた値との差)'), ...lines].join('\n') + '\n\n' + countLine(Ks.length, '離れた回転の準位を経る効きを入れた道・それぞれ 298.15 K の的 14.38 と 98.15 K の的 −2.98 に当てた数');
}
/** 表 2: パラ水素(パラ–パラの組)3 温度 */
export function tablePara(R) {
  const Ks = [50, 80, 100];
  const lines = Ks.map((K) => row([kf(K), ...FORMS.map((f) => nm(pick(R, { set: 'B-rot2-pair', qty: 'B-pp', form: f, K })) + '(' + sg(pick(R, { set: 'derived', qty: 'd-para', form: f, K })) + ')'), gv(pick(R, { set: 'given', qty: 'B-para-take', K }))]));
  return [head('パラ水素の押しの外れ(cm³/mol —— パラ–パラの組・括弧は採った与えられた値との差)'), ...lines].join('\n') + '\n\n' + countLine(Ks.length, '離れた回転の準位を経る効きを入れた道・表 1 と同じ当ての数');
}
/** 表 3: 模型の「パラ − 通常」 */
export function tablePmN(R) {
  const Ks = [50, 80, 100], g = (K) => (K === 80 ? '—' : sg(pick(R, { set: 'derived', qty: 'paraMinusNormal-given', K }), 2));
  const lines = Ks.map((K) => row([kf(K), ...FORMS.map((f) => sg(pick(R, { set: 'derived', qty: 'paraMinusNormal', form: f, K }))), g(K)]));
  return [head('模型の「パラ水素 − 通常の水素」(cm³/mol —— 数えた数の引き算)'), ...lines].join('\n') + '\n\n' + countLine(Ks.length, '表 1・表 2 の数の引き算。与えられた値の列は、採ったパラ水素の値 − 通常の水素の値');
}
/** 表 4: 確かめの列(さらに、線が回る効きを入れた道) */
export function tableCC(R) {
  const eff = row(['効きそのもの(50 K・通常の水素の重みつきの和 —— 同じ当ての数で、線が回る効きを入れた道 − 離れた回転の準位を経る効きを入れた道)', ...FORMS.map((f) => sg(pick(R, { set: 'derived', qty: 'effect-cc-sum', form: f, K: 50 }), 4)), '—']);
  const effp = row(['同・対ごと(パラ–オルト / オルト–オルト)', ...FORMS.map((f) => sg(pick(R, { set: 'effect-cc', qty: 'effect', form: f, pair: 'po' }), 4) + ' / ' + sg(pick(R, { set: 'effect-cc', qty: 'effect', form: f, pair: 'oo' }), 4)), '—']);
  const nrm = [50, 75, 100].map((K) => row(['通常の水素 ' + kf(K) + '(当て直した数)', ...FORMS.map((f) => nm(pick(R, { set: 'derived', qty: 'B-normal-cc', form: f, K })) + '(' + sg(pick(R, { set: 'derived', qty: 'd-normal-cc', form: f, K })) + ')'), gv(pick(R, { set: 'given', qty: 'B-normal-calc', K })) + ' ± ' + String(pick(R, { set: 'given', qty: 'B-normal-calcErr', K }))]));
  const par = [50, 80, 100].map((K) => row(['パラ水素 ' + kf(K) + '(当て直した数)', ...FORMS.map((f) => nm(pick(R, { set: 'B-cc-pair', qty: 'B-pp', form: f, K })) + '(' + sg(pick(R, { set: 'derived', qty: 'd-para-cc', form: f, K })) + ')'), gv(pick(R, { set: 'given', qty: 'B-para-take', K }))]));
  return [head('さらに、線が回る効きを入れた道(cm³/mol —— 括弧は与えられた値との差)'), eff, effp, ...nrm, ...par].join('\n') + '\n\n' + countLine(8, 'さらに、線が回る効きを入れた道。通常の水素とパラ水素の行は、この道で 98.15 K の的に当て直した数');
}
/** 表 5: 原子 1 個の形にした水素 */
export function tableOne(R) {
  const Ks = [50, 75, 100, 200, 400, 500], Kp = [50, 80, 100];
  const g = (K) => { const v = pick(R, { set: 'given', qty: 'B-normal-one', K }), w = { 50: 0.5, 75: 0.3, 100: 0.3, 200: 0.16, 400: 0.09, 500: 0.09 }[K]; return gv(v) + ' ± ' + String(w); };
  const a = Ks.map((K) => row(['通常の水素 ' + kf(K), ...FORMS.map((f) => nm(pick(R, { set: 'one-B', qty: 'B-normal', form: f, K })) + '(' + sg(pick(R, { set: 'one-d', qty: 'd-normal', form: f, K })) + ')'), g(K)]));
  const b = Kp.map((K) => row(['パラ水素 ' + kf(K), ...FORMS.map((f) => nm(pick(R, { set: 'one-B', qty: 'B-normal', form: f, K })) + '(' + sg(pick(R, { set: 'one-d', qty: 'd-para', form: f, K })) + ')'), gv(pick(R, { set: 'given', qty: 'B-para-take', K }))]));
  return [head('原子 1 個の形にした水素(cm³/mol —— 括弧は与えられた値との差。この形には、パラとオルトの別が無い —— パラ水素の行は、同じ B を採った値と比べた差)'), ...a, ...b].join('\n') + '\n\n' + countLine(Ks.length + Kp.length, '原子 1 個の形にした水素・それぞれ 2 つの的に当てた数');
}
/** 表 6: 走行の前に固定した線(線を固定した道ごと) */
export function tableLine(R) {
  const out = [row(['道(並べる列 1 の、通常の水素・当て直した数)', '50 K の差(線 1.5)', '75 K の差(線 0.9)', '100 K の差(線 0.9)', '線の内か']), '|---|---|---|---|---|'];
  for (const [route, label, q] of [['rot2', '離れた回転の準位を経る効きを入れた道', 'd-normal'], ['cc', 'さらに、線が回る効きを入れた道', 'd-normal-cc']]) {
    const ds = [50, 75, 100].map((K) => pick(R, { set: 'derived', qty: q, form: 'col1', K })), lims = [50, 75, 100].map((K) => pick(R, { set: 'line', qty: 'lim', route, K }));
    const ins = ds.map((d, i) => Math.abs(d) <= lims[i]);
    out.push(row([label, ...ds.map((d) => sg(d)), ins.every(Boolean) ? '3 つとも線の内' : '線の外が ' + ins.filter((x) => !x).length + ' つ']));
  }
  return out.join('\n');
}
/** 表 7: 器の門と零試験(正本)・基底を 1 段広げた版との差(記録)・門の外の零試験(記録) */
export function tableGate(J, R) {
  const zl = { z1: '基底を最低の組だけに切った曲線 = 前の lib の曲線', z2: '向きに依らない形で、広げた基底の曲線が全部その形', z3: '遠い R のパラ–パラの曲線のずれ ÷ 2 次の式(比の 1 からの外れ)', z4: '前の正本の B の 1 点ずつを数え直して同じ', z5: '回転の定数と準位の差' };
  const gl = { z1: '1e−10 × max(1, 曲線の大きさ)', z2: '1e−12 × max(1, 形の大きさ)', z3: '1e−3', z4: '1e−6 cm³/mol', z5: '相対 1e−12' };
  const out = [row(['零試験(器の門 —— 探索で通った 5 つを、同じ門で)', '数え直した値', '門', '判定']), '|---|---|---|---|'];
  for (const k of ['z1', 'z2', 'z3', 'z4', 'z5']) out.push(row([k + ' ' + zl[k], ex(J.pure.scenes[k].max), gl[k], J.pure.gates[k] ? '内' : '外']));
  const conv = FORMS.map((f) => ['pp', 'po', 'oo'].map((p) => sg(pick(R, { set: 'conv', form: f, pair: p }), 4)).join('・'));
  out.push(row(['基底を 1 段広げた版 − 基の版(50 K・パラ–パラ・パラ–オルト・オルト–オルト —— 記録の行で、器の門)', '主の候補 ' + conv[0] + '/並べる列 1 ' + conv[1], '0.05 cm³/mol', J.gates.conv ? '内' : '外']));
  out.push(row(['数え直した 50 K の数 − 記録の数(通常の水素と対ごと・原子 1 個の形 —— 2 つの形)', exz(J.summary.maxRecDiff) + '(最大)', '1e−6 cm³/mol', J.gates.rec ? '内' : '外']));
  const zo = R.rows.filter((r) => r.set === 'zero-cc' && r.qty === 'z1');
  out.push(row(['線が回る効きを入れた道の零試験 z1(向きに依らない形で、この道の B − 1 本の曲線の B —— 記録の行・器の門にしない)', zo.map((r) => (r.pair === 'po' ? 'パラ–オルト ' : 'オルト–オルト ') + ex(r.value)).join('・'), '1e−6 cm³/mol', '門の外(門は動かしていない)']));
  return out.join('\n');
}
/** 数の文(節に逐語で入る) */
export function factsOf(J, R) {
  const e = (f) => pick(R, { set: 'effect-rot2', qty: 'effect', form: f, K: 50 });
  return {
    effect: `離れた準位を経る効きそのもの(前の当ての数のまま、離れた回転の準位を経る効きを入れた道 − 回転の準位を持つ道・通常の水素・50 K): 主の候補 ${sg(e('main'))}・並べる列 1 ${sg(e('col1'))} cm³/mol。当て直した数では、この効きの大部分が当ての数の動きに入る、と読む(読み —— 分けては数えていない。当ての数の動き: 主の候補 E ${sg((pick(R, { set: 'FIT', qty: 'E', form: 'main' }) / 1.2903892867015982 - 1) * 100, 2)}%・並べる列 1 E ${sg((pick(R, { set: 'FIT', qty: 'E', form: 'col1' }) / 4.7831071542376264 - 1) * 100, 2)}%)。`,
    fit: `当ての数(この表の代表の列): 主の候補 E ${pick(R, { set: 'FIT', qty: 'E', form: 'main' })}・ε ${pick(R, { set: 'FIT', qty: 'c', form: 'main' })}/並べる列 1 E ${pick(R, { set: 'FIT', qty: 'E', form: 'col1' })}・C ${pick(R, { set: 'FIT', qty: 'c', form: 'col1' })}(的の残りは、どちらも 1e−3 cm³/mol の内)。`,
    recount: `器が数え直した 50 K の通常の水素(離れた回転の準位を経る効きを入れた道): 主の候補 ${nm(J.summary.normal50.main, 6)}・並べる列 1 ${nm(J.summary.normal50.col1, 6)} cm³/mol/原子 1 個の形にした水素: 主の候補 ${nm(J.summary.one50.main, 6)}・並べる列 1 ${nm(J.summary.one50.col1, 6)} cm³/mol(記録の数との差の最大 ${exz(J.summary.maxRecDiff)})。`,
    alt: `与えられた値の食い違い: パラ水素の 50 K・80 K には、与えられた値の間で食い違う行が在る(採った値 −33.39・−9.88 に対して、別の行 ${nm(pick(R, { set: 'given', qty: 'B-para-alt', K: 50 }), 2)}・${nm(pick(R, { set: 'given', qty: 'B-para-alt', K: 80 }), 2)})—— どちらも「未照合」の札のまま、表には採った値を書く。`,
    read: `原子 1 個の形にした水素の 6 行は、走行の前に決めた読み方(2 つの形の差の大きさの開きが、与えられた値の幅より小さい行は、2 つの形を分けない)で、${R.rows.filter((r) => r.set === 'one-read' && r.verdict === 'none').length} 行とも「分けない」—— この行では、2 つの形を分けない。2 個つないだ水素(表 1 の道)の同じ 6 行の読みも、探索の記録では 6 行とも「分けない」。`,
  };
}
/** 節の全文(PHYSICS〔第365便a〕—— 前に空行 1 つ・後ろの空行なしで置く) */
export function sectionOf(J, R) {
  const F = factsOf(J, R), O = ORIGINAL.map(([w, t]) => w + '「' + t + '」');
  return [
    HEAD + '(統括の検証項目 R556)',
    '',
    `${O[0]}。${O[1]}。${O[2]}。主の候補は、押し返し 12 乗 + これまでの引き合いのまま(〔第361便d〕)。この節は、2 つの形 —— ${COLH[0]}と${COLH[1]} —— を、同じ大きさの 2 列で並べる(鏡の形は、〔第361便d〕を指すだけ —— この表に入れない)。どの形も「候補」。量子の効きは、物理化学の側の決まった補正(入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。`,
    '',
    `**(1) 何を足した道か。** 〔第361便b〕の「回転の準位を持つ道」が落としていた効き 2 つ(曲線どうしの混ざり〔線が回る効き〕・離れた準位を経る 2 次の効き)のうち、**離れた回転の準位を経る効きを入れた道**(この表の代表の列)は、離れた準位を経る効きを入れた: 回転の基底をパラ j 0・2/オルト j 1・3 に広げ、回転の準位 + u の行列を、中心を結ぶ線を軸にした回りの量子数 M の塊ごとに、距離ごとに対角にした曲線(下から数えて同じ番めの固有の値を追う)で、曲線ごとに位相のずれの和を数える。通常の水素 = (1/16) パラ–パラ + (6/16) パラ–オルト + (9/16) オルト–オルト・パラ水素 = パラ–パラの組。**さらに、線が回る効きを入れた道**(確かめの列)は、最も低い回転の組の中の実効の行列を、全体の角運動量 J と相対の運動の l の基底へ回し、結合した動径の式を解く(パラ–パラの組は同じ式 —— 効きは 0)。落としているもの: 同じ粒の入れ替え(核のスピンの数え分け)・j 2・3 の分子・分子の伸び縮み・基底の打ち切り。${F.effect}`,
    '',
    `**(2) 表 1 —— 通常の水素(2 つの形を、同じ大きさの 2 列で)。** ${F.fit}`,
    '',
    tableNormal(R),
    '',
    `${KEEP_NOTE}。`,
    '',
    `**(3) パラ水素と、模型の「パラ − 通常」。** ${F.alt}`,
    '',
    tablePara(R),
    '',
    tablePmN(R),
    '',
    `**(4) 確かめの列 —— さらに、線が回る効きを入れた道。** 効きは小さい(表 4 の 1 行め)。この道の零試験のうち 1 つは門の外だった(表 7 の最後の行 —— 門は動かしていない・器の門にもしていない)。`,
    '',
    tableCC(R),
    '',
    `**(5) 原子 1 個の形にした水素。** 質量は水素の分子の質量・中心は 1 つ(向きも、回転も無い)。統計はヘリウムの口のまま(ボース粒子・スピン 0)。${F.read}`,
    '',
    tableOne(R),
    '',
    `**(6) 走行の前に固定した線(線を固定した道ごと)と、器の門。** 線は、並べる列 1 の通常の水素について、それぞれの道の走行の前に固定した —— 探索の記録として、そのまま書く(器の門には、しない)。主の候補の列には、線を固定していない。「線の内」は、線を固定した道ごとの言い方。`,
    '',
    tableLine(R),
    '',
    `器(\`tests/exp-w365a-h2rot2.mjs\`・段 \`h2rot2-365a\`・正本 \`tests/out/h2rot2-365a.json\`・lib \`tests/lib-w365a-h2rot2.mjs\` —— 探索の lib \`tests/lib-w358bo-rot2.mjs\`・\`tests/lib-w358bp-cc.mjs\`・\`tests/lib-w358bs-twoby2.mjs\` の口を呼ぶ)は、当て直さない。${F.recount} ほかの数は、${REC_NOTE} \`tests/data-w365a-h2rot2rec.json\`(${R.rows.length} 行・差と和は、材料の行から台本が数えた)。`,
    '',
    tableGate(J, R),
    '',
    `**(7) 残る所。** 通常の水素の 113.15 K の行(表 1)は、2 つの形とも、与えられた値から同じ向きに外れる(訳は、数えていない)。パラ水素の 50 K の行は、2 つの形とも、採った値の上に在る。模型の「パラ − 通常」の 100 K は、与えられた値と向きが違う。線が回る効きを入れた道の零試験 1 つは門の外のまま(門は動かしていない)。同じ粒の入れ替え・j 2・3 の分子は、数えていない。合わない所を、形の当て直しで埋めない。列をまとめる 1 つの点数を作らない。`,
    '',
    `**言わないこと。** どちらの形が良い、とは書かない(どの形も「候補」)。「引きずり = 圧力」は、押し返す力の出どころの読みの位置のまま(この節は数えない)。${KEEP_NOTE}。`,
  ].join('\n');
}
/** AI_SPEC §448 の本文(項の見出しから次の見出しの前まで) */
export function aiSpecOf() {
  return [
    '## 448. 第365便a —— 論文 5 の気体の圧力: 水素の低い温度(離れた回転の準位を経る効きを入れた道・線が回る効きを入れた道・パラ水素・原子 1 個の形にした水素)',
    '',
    '- 統括の検証項目 R556。器 `tests/exp-w365a-h2rot2.mjs`・段 `h2rot2-365a`・正本 `tests/out/h2rot2-365a.json`・lib `tests/lib-w365a-h2rot2.mjs`・文書の lib `tests/lib-w365a-h2rot2doc.mjs`・探索の走行の記録 `tests/data-w365a-h2rot2rec.json`。QA `behavior.h2rot2365a`・`docs.h2rot2365a`。',
    '- 2 つの形(主の候補 = 押し返し 12 乗 + これまでの引き合い・並べる列 1 = 押し返し 9 乗 + 引き合い 6 乗)を、同じ大きさの 2 列で並べる。どの形も候補。量子の効きは、物理化学の側の決まった補正。',
    '- 器は当て直さない: 50 K の 1 点(通常の水素・原子 1 個の形)を記録の当ての数から数え直し、記録の数と照らす(門 1e-6 cm³/mol)。零試験 5 つは探索で通ったものを同じ門で。基底を 1 段広げた版との差は記録の行で門 0.05。門の外だった零試験 1 つは、門にせず書く。',
    '- 〔第361便b〕〔第361便d〕の数は、書き換えていない(道と当ての数が違う)。アプリ・SYSTEM_PROMPT には載せない。',
  ].join('\n');
}
