// 第361便d(統括の検証項目 R543・AI_SPEC §435): 気体の圧力の「主の候補の替え」の文書の lib —— 純関数(ファイルを読まない・ネットへ取りに行かない)。
//   PHYSICS〔第361便d〕の節の全文・既存の節〔第360便a〕〔第360便b〕〔第360便e〕へ足す「第361便の更新」の段落・PAPER_PLAN の ⑰・⑱・⑲ の塊へ足す 1 行・AI_SPEC §435 の字を、
//   正本と探索の走行の記録(呼ぶ側が渡す D = { a, aR, b, bR, c, cR, e, eR, t, m9 })から描く(数を手で打たない)。
//   a = tests/out/r96he-361a.json・aR = tests/data-w361a-r96herec.json・b = tests/out/r96h2-361b.json・bR = tests/data-w361b-r96h2rec.json・
//   c = tests/out/r96box-361c.json・cR = tests/data-w361c-r96boxrec.json・e = tests/out/softgasq-360e.json・eR = tests/data-w360e-softgasqrec.json・
//   t = tests/out/thermorel-360b.json・m9 = tests/out/gasrule-359b.json。
//   器・正本・段は持たない(文書と検査だけ)。既存の節の「更新の段落より前の字」が基点と同じことは、BASE_FP(基点の字の長さと sha256)で呼ぶ側が見る。
import { colsOf } from './lib-w361a-r96hedoc.mjs';
import { LINE_NOTE } from './lib-w361b-r96h2doc.mjs';
import { restRange } from './lib-w361c-r96boxdoc.mjs';

export const DOC_LIB_VERSION = 'w361d-maincand-lib-1';

/* ───────── 数の書式(負の符号は U+2212) ───────── */
const MI = '−';
const fx = (x, d) => { if (x === null || x === undefined || !Number.isFinite(x)) return '—'; const s = Math.abs(x).toFixed(d); return (x < 0 && Number(s) !== 0 ? MI : '') + s; };
const sg = (x, d) => { if (x === null || x === undefined || !Number.isFinite(x)) return '—'; const s = Math.abs(x).toFixed(d); return Number(s) === 0 ? s : (x < 0 ? MI : '+') + s; };
const pm = (m, e, d) => fx(m, d) + ' ± ' + Math.abs(e).toFixed(d);
const spm = (m, e, d) => sg(m, d) + ' ± ' + Math.abs(e).toFixed(d);
const pc = (x, d) => sg(100 * x, d) + '%';
const zs = (z, d) => sg(z, d) + 'σ';

/* ───────── 原文(言葉を変えずに —— ORIGINAL_SRC の lib の頭の注に在る字) ───────── */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の回答(2026-11-28)', 'アプリは、計算が合うものを採用する']),
]);
export const ORIGINAL_SRC = Object.freeze(['tests/lib-w358an-vdw.mjs', 'tests/lib-w358av-line.mjs']);
export const READINGS = Object.freeze([
  '力の形は、物理化学の側の形に着地させる —— 押し返し 9 乗 + 引き合い 6 乗も、押し返し 12 乗 + これまでの引き合いも、物理化学の側の形で、形そのものに、仮説に固有の所は無い。「引きずり = 圧力」は、押し返す力の出どころの読み、という位置のまま',
  '物差しは「計算の数」。主の候補と並べる列の、与えられた値(文献の値・未照合)との差を、見る所ごとに、そのまま並べる',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}

export const ANSWER_NOTE = '原仮定者の回答(2026-11-29)で、確かめを 2 つ済ませた後に、実在の値を見る段の主の候補を「押し返し 9 乗 + 引き合い 6 乗」に替えた';
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const NO_RANK = 'どの列が良い、とは書かない —— 列をまとめる 1 つの点数を作らない';
/** 両方を書く 2 つの句(QA の ③ が節に在ることを見る) */
export const FIRST_OUT = '走行の前に固定した最初の線(壁の速さ 0.01)は外';
export const REFIX_IN = '線を先に固定した回し直しは内';

/* ───────── 正本と記録から引く口 ───────── */
const grp = (c, id) => c.groups.find((q) => q.id === id);
const sq360 = (t, id) => t.squeeze.find((s) => s.id === id);
const dn360 = (P, n) => { const k = P.Dn.indexOf(n); return k >= 0 ? P.DoverN[k] : null; };
const dnE360 = (P, n) => (P.boot && P.boot['Dn' + n] ? P.boot['Dn' + n].sd : null);
const recB = (bR) => (set, form, route, qty, K) => bR.rows.find((r) => r.set === set && (form === null || r.form === form) && (route === null || r.route === route) && r.qty === qty && (K === undefined || JSON.stringify(r.K) === JSON.stringify(K)));
const mir9 = (m9, gas) => (m9 && m9.s ? m9.s.find((r) => r.gas === gas && r.col === 'cand' && r.s === 0.5) : null);
/** 水素の、100 K より上で、新しい主の候補の押しの外れが、これまでの主の候補より遠い行(〔第361便b〕の記録 —— 主の数の組で) */
export const H2_FAR_K = Object.freeze([198.15, 200, 398.15, 400, 423.15, 500]);
export const H2_NEAR_K = Object.freeze([273.15, 300, 323.15]);
function h2Far(D) {
  const rv = recB(D.bR);
  const far = H2_FAR_K.map((K) => { const n = rv('B-orient', 'r6nu9', 'orient', 'B', K), o = rv('B-orient', 'old12', 'orient', 'B', K); return { K, n: n.diff, o: o.diff, more: Math.abs(n.diff) - Math.abs(o.diff) }; });
  const near = H2_NEAR_K.map((K) => ({ K, n: Math.abs(rv('B-orient', 'r6nu9', 'orient', 'B', K).diff), o: Math.abs(rv('B-orient', 'old12', 'orient', 'B', K).diff) }));
  return { far, near, moreMin: Math.min(...far.map((q) => q.more)), moreMax: Math.max(...far.map((q) => q.more)), nearN: Math.max(...near.map((q) => q.n)), nearO: Math.max(...near.map((q) => q.o)) };
}

/* ───────── (2) 列の表 ───────── */
export const COL_HEAD = Object.freeze(['主の候補(押し返し 9 乗 + 引き合い 6 乗 —— 〔第361便a〕〔第361便b〕〔第361便c〕)', '並べる列 1(これまでの主の候補 —— 押し返し 12 乗 + これまでの引き合い)', '並べる列 2(鏡の形 —— 〔第359便b〕の族)']);
export function colTable(D) {
  const C = colsOf(D.a, D.aR, D.e, D.eR), G = D.a.givenValues, gB = (K) => G.BM.rows[K][0], gE = (K) => G.etaM.v[G.etaM.K.indexOf(K)];
  const rv = recB(D.bR), L = D.b.line, P1 = D.c.pred.line1, Fo = D.t.pred.force, Mo = D.t.pred.mirror, dF = sq360(D.t, 'C-force-dense-Tratio'), dM = sq360(D.t, 'C-mirror-dense-Tratio'), mHe = mir9(D.m9, 'He');
  const NO = '(数えていない)';
  const row = (name, cells, giv, src) => '| ' + name + ' | ' + cells.join(' | ') + ' | ' + giv + ' | ' + src + ' |';
  const g = (id) => grp(D.c, id);
  const sqc = (q, word) => sg(q.diff, 4) + '(' + zs(q.z, 2) + (word ? ' —— ' + word : '') + ')';
  return ['| 見る所(差 = 数えた数 − 与えられた値) | ' + COL_HEAD.join(' | ') + ' | 与えられた値(文献の値・未照合)か線 | 出どころ |', '|---|---|---|---|---|---|',
    ...[5, 10, 100, 500].map((K) => row('ヘリウムの押しの外れ ' + K + ' K(cm³/mol —— 量子の効きを入れて当てた数)', [sg(C[0].B(K) - gB(K), 2), sg(C[1].B(K) - gB(K), 2), NO], String(gB(K)), '〔第361便a〕の器・〔第360便e〕の正本')),
    row('ヘリウムの粘性 300 K(μPa·s)', [pc(C[0].eta(300) / gE(300) - 1, 2), pc(C[1].eta(300) / gE(300) - 1, 2), mHe ? pc(mHe.eta300 / gE(300) - 1, 1) + '(〔第359便b〕の点 —— スピンの依り方の指数 1/2)' : NO], String(gE(300)), '〔第361便a〕の器・〔第360便e〕の正本・〔第359便b〕の正本'),
    row('ヘリウムの粘性の温度への依り方', [fx(C[0].slope, 4), fx(C[1].slope, 4), mHe ? fx(mHe.slope, 4) + '(同じ点)' : NO], String(G.slope.M), '〔第361便a〕の器・〔第360便e〕の記録・〔第359便b〕の正本'),
    row('ヘリウムの自己拡散 × 密度 ÷ 粘性 300 K', [fx(C[0].rDe, 4), fx(C[1].rDe, 4), NO], G.rDeM.map((q) => q.v).join('/'), '〔第361便a〕の器・〔第360便e〕の正本'),
    ...L.map((q) => row('通常の水素の押しの外れ ' + q.K + ' K(cm³/mol —— 回転の準位を持つ道)', [sg(q.d, 2), sg(rv('B-level', 'old12', 'level', 'B', q.K).diff, 2) + '(同じ道・同じ的で当てた数)', NO], '差の大きさ ' + q.lim + ' の内(走行の前に固定した線 —— 新しい主の候補に置いた)', '〔第361便b〕の器・' + REC_NOTE.split('(')[0])),
    row('箱の熱力学の関係からの外れの大きさ Δ ÷ (nT₀)(密度 0.05・0.0707・0.1 —— 面から)', [P1.map((l) => spm(l.DnT, l.sigma, 4)).join('・'), [0.05, 0.0707, 0.1].map((n) => (dnE360(Fo, n) !== null ? spm(dn360(Fo, n), dnE360(Fo, n), 4) : sg(dn360(Fo, n), 4))).join('・'), [0.05, 0.0707, 0.1].map((n) => sg(dn360(Mo, n), 4)).join('・') + '(〔第360便b〕の点 —— 指数 0・冪 1/3)'], '0(熱力学の関係から外れない置き方なら)', '〔第361便c〕の正本・〔第360便b〕の正本'),
    row('濃い側の圧縮の箱 − 見込み B(壁の速さ 0.01・これまでの種 8 本)', [sqc(g('SQ-P-v010-old'), '走行の前に固定した最初の線は外'), sqc(g('SQ-Q-v010-old')), sg(dM.cmp.B.diff, 4) + '(' + zs(dM.cmp.B.z, 1) + ' —— 〔第360便b〕の点)'], '0(熱力学の関係から外れない置き方なら)', '〔第361便c〕の正本・〔第360便b〕の正本 —— ' + REC_NOTE.split('(')[0]),
    row('同じ(壁の速さ 0.005・これまでの種 8 本 —— 後から足した列)', [sqc(g('SQ-P-v005-old')), sqc(g('SQ-Q-v005-old')), NO], '0', '〔第361便c〕の正本 —— ' + REC_NOTE.split('(')[0]),
    row('同じ(壁の速さ 0.0025・新しい種 8 本)', [sqc(g('SQ-P-v0025-new'), '線を先に固定した回し直しは内'), sqc(g('SQ-Q-v0025-new')), NO], '0', '〔第361便c〕の正本 —— ' + REC_NOTE.split('(')[0])].join('\n');
}

/* ───────── (3) 確かめの記録の文 ───────── */
export function checkText(D) {
  const L = D.b.line, P1 = D.c.pred.line1, a = grp(D.c, 'SQ-P-v010-old'), b = grp(D.c, 'SQ-P-v0025-new'), c5 = grp(D.c, 'SQ-P-v005-old');
  return '(i) 水素の低い温度(回転の準位を持つ道 —— 〔第361便b〕): 走行の前に固定した線は「新しい主の候補の押しの外れの差の大きさが、' + L.map((q) => q.K + ' K で ' + q.lim).join('・') + ' の内」。数: ' + L.map((q) => sg(q.d, 2)).join('・') + '(' + (L.every((q) => q.inside) ? '3 つとも線の内' : '線の外が在る') + ' —— 器)。' + LINE_NOTE + '。'
    + '(ii) 箱の熱力学の関係 (∂e/∂v)_T = T(∂p/∂T)_v − p(古典の式で当てた数の箱 —— 〔第361便c〕): 面から読む外れの大きさ Δ ÷ (nT₀) は、密度 ' + P1.map((l) => l.n).join('・') + ' で ' + P1.map((l) => spm(l.DnT, l.sigma, 4)).join('・') + '(' + (P1.every((l) => l.inside) ? '3 点とも 3σ の内' : '3σ の外が在る') + ')。'
    + '濃い側の圧縮の箱(He・粒 216・密度 0.05 → 0.1)は、**' + FIRST_OUT + '(箱 ' + pm(a.box, a.boxSe, 4) + '・見込み B ' + pm(a.predB, a.sB, 4) + '・' + zs(a.z, 2) + ')。壁の速さを 4 分の 1(0.0025)にして、新しい種 8 本で、' + REFIX_IN + '(箱 ' + pm(b.box, b.boxSe, 4) + '・' + zs(b.z, 2) + ')。**'
    + '壁の速さ 0.005 の、これまでの種 8 本の行(' + zs(c5.z, 2) + ')は、後から足した列(最初の線の外を見た後に決めた —— 線には使わない)。'
    + '主の候補の替えは、この 2 つの記録の後(' + ANSWER_NOTE.replace('原仮定者の回答(2026-11-29)で、確かめを 2 つ済ませた後に、', '原仮定者の回答(2026-11-29)で、') + ')。最初の線の外を、回し直しの内で置き換えて読まない —— 両方を並べる。';
}

/* ───────── (4) 残る所と、読み切れていない所 ───────── */
export function remainTable(D) {
  const C = colsOf(D.a, D.aR, D.e, D.eR), G = D.a.givenValues, H = h2Far(D), rv = recB(D.bR), e = rv('ETAH-sphere', 'r6nu9', 'sphere', 'slope4', [100, 200, 300, 500]), RR = restRange(D.c);
  return ['| 残る所(新しい主の候補でも —— 訳は、数えていない) | 数 | 出どころ |', '|---|---|---|',
    '| ヘリウムの低い温度の押しの外れが低い | 5 K ' + sg(C[0].B(5) - G.BM.rows[5][0], 1) + '・10 K ' + sg(C[0].B(10) - G.BM.rows[10][0], 2) + ' cm³/mol(これまでの主の候補は ' + sg(C[1].B(5) - G.BM.rows[5][0], 1) + '・' + sg(C[1].B(10) - G.BM.rows[10][0], 2) + ') | 〔第361便a〕の器 |',
    '| 通常の水素の 200 K と 400〜500 K の押しの外れが、これまでの主の候補より遠い(向きを止める道・主の数の組) | ' + H.far.map((q) => q.K + ' K ' + sg(q.n, 2)).join('・') + '(これまでの主の候補より ' + fx(H.moreMin, 2) + '〜' + fx(H.moreMax, 2) + ' 遠い)。' + H2_NEAR_K[0] + '〜' + H2_NEAR_K[H2_NEAR_K.length - 1] + ' K の差の大きさは、新しい主の候補 ' + fx(H.nearN, 3) + ' 以下・これまでの主の候補 ' + fx(H.nearO, 3) + ' 以下 | 〔第361便b〕の' + REC_NOTE.split('(')[0] + ' |',
    '| ヘリウムと水素の、違う種の対の差(道を替えても動かない) | 50 K ' + sg(rv('HM-level', 'r6nu9', 'level', 'BHM', 50).diff, 2) + '・100 K ' + sg(rv('HM-level', 'r6nu9', 'level', 'BHM', 100).diff, 2) + ' cm³/mol(回転の準位を持つ道・置き方 ア) | 〔第361便b〕の' + REC_NOTE.split('(')[0] + ' |',
    '| 水素の粘性の温度への依り方が低い | ' + fx(e.value, 3) + '(与えられた値 ' + e.args.given + ' —— 球に均す道の当ての数で・主の数の組での粘性は、数えていない) | 〔第361便b〕の' + REC_NOTE.split('(')[0] + ' |',
    '| 読み切れていない所: 箱と見込みの、壁の速さの並び | 壁を有限の速さで動かす分の式 w(u)(読み —— 前提は数えていない)は ' + D.c.w.P.rows.map((r) => sg(r.w, 5) + '(' + r.u + ')').join('・') + '。9 乗 + 6 乗の、壁 0.01 の外れの大きさ(箱 − B ' + sg(grp(D.c, 'SQ-P-v010-old').diff, 4) + ')は、w(0.01) とほぼ同じ(差 ' + sg(grp(D.c, 'SQ-P-v010-old').diffMinusW, 4) + ')。w(u) を引くと、0 の近く(差の大きさ 0.0005 の内)に来るのは ' + RR.near + ' 行・ほかの ' + RR.far + ' 行は ' + RR.txt + ' —— 速さに比例する分ひとつでは、読み切れていない | 〔第361便c〕の正本 |'].join('\n');
}

/* ───────── (5) 数の組は 2 つ ───────── */
export function setsTable(D) {
  const a = D.a.main, b = D.b.main, f = D.c.fit;
  return ['| 数の組 | ヘリウム E・C | 通常の水素 E・C | 使う所 |', '|---|---|---|---|',
    '| 2 つの粒の式の表 = 量子の効きを入れて当てた数 | ' + a.E + '・' + a.C + ' | ' + b.E + '・' + b.C + ' | 〔第361便a〕〔第361便b〕(切らない形) |',
    '| 箱(古典の運動)= 古典の式で当てた数 | ' + f.He.E + '・' + f.He.C + ' | ' + f.H2.E + '・' + f.H2.C + ' | 〔第361便c〕(r_c = 4 で切り、切る所で 0 に成るようにずらす) |'].join('\n');
}
export function cutText(D) {
  const ct = D.c.cut, k = (arr, K) => arr.find((q) => q.K === K);
  return '切ることで、箱の形の押しの外れは、当てた的からずれる(箱は当て直していない): He 293.153 K で ' + sg(k(ct.He, 293.153).cut, 3) + '・23.2 K で ' + sg(k(ct.He, 23.2).cut, 3) + '/通常の水素 298.15 K で ' + sg(k(ct.H2, 298.15).cut, 3) + '・98.15 K で ' + sg(k(ct.H2, 98.15).cut, 3) + ' cm³/mol(〔第361便c〕の正本)。公開の表は、1 つの数の組で混ぜない。';
}

/* ───────── 節の全文 ───────── */
export const SEC_HEAD = '〔第361便d — 論文 5 の気体の圧力: 主の候補の替え —— 何が主で、何が並べる列か(主の候補 = 押し返し 9 乗 + 引き合い 6 乗・並べる列 = これまでの主の候補と鏡の形)〕(統括の検証項目 R543)';
export function sectionOf(D) {
  return [SEC_HEAD, '',
    '**この節は、気体の圧力の、主の候補の替えの文書である(文書と検査だけ —— 器・正本・段は作らない。アプリ・エンジン・内蔵の本・既存の lib と器と正本は変えていない)。** 数は、正本と' + REC_NOTE + 'から、文書の lib `tests/lib-w361d-maincand.mjs` が描く(節に数を手で打たない)。与えられた値は、文献の値・未照合(出典の名は照合の後に書く)。**' + NO_RANK + '。**', '',
    '**① 原文と読み。**', '', originalTable(), '',
    '**② 替えたこと。** ' + ANSWER_NOTE + ' —— これまでの主の候補は「押し返し 12 乗 + これまでの引き合い」(〔第360便a〕〔第360便b〕〔第360便e〕)、新しい主の候補は「押し返し 9 乗 + 引き合い 6 乗」(〔第361便a〕〔第361便b〕〔第361便c〕)。どちらも物理化学の側の形で、形そのものには、仮説に固有の所が無い。「引きずり = 圧力」は、押し返す力の出どころの読み、という位置のまま(押し返す力が引きずりから出る、とは言い切らない)。式の線に合わせる段(〔第359便a〕〔第359便b〕)は替えていない(この替えは、実在の値を見る段だけ)。'
    + 'これまでの主の候補の節には、「第361便の更新」の段落を足した(過去の行は書き換えていない —— 〔第360便a〕〔第360便b〕は節の末尾に。〔第360便e〕は、節の全文を検査が見るので、節の後ろに見出し「〔第360便e — 第361便の更新〕」を立てて、その下に)。これまでの主の候補の表の数は、そのまま(並べる列として生きている)。鏡の形も、並べる列のまま。', '',
    '**③ 何が主で、何が並べる列か(列の表 —— 数は正本と記録から)。**', '', colTable(D), '',
    '並べる列 2(鏡の形)は、〔第359便b〕の族の、2 つの点の数だけを並べた(ヘリウムの粘性 = スピンの依り方の指数 1/2 の点・箱 = 指数 0・冪 1/3 の点 —— 〔第360便b〕)。ほかの見る所の、鏡の形の数は、公開の木に無い(数えていない)。', '',
    '**④ 確かめの記録(両方を書く)。** ' + checkText(D), '',
    '**⑤ 残る所(新しい主の候補でも —— 隠さない・1 つの点数にまとめない)と、読み切れていない所。** 合わない所を、形の当て直しで埋めない。', '', remainTable(D), '',
    '**⑥ 数の組は 2 つ。**', '', setsTable(D), '', cutText(D), '',
    '**⑦ 書き分け。** 列の表の新しい主の候補の数は〔第361便a〕〔第361便b〕の器と〔第361便c〕の正本(箱の数は、その' + REC_NOTE + ')・これまでの主の候補の数は〔第360便e〕〔第360便b〕の正本と記録と〔第361便b〕〔第361便c〕の記録・鏡の形の数は〔第359便b〕〔第360便b〕の正本から、この節の文書の lib が引いた(数え直していない)。走行の前に固定した線(水素の低い温度・最初の線・回し直しの線)と、後から足した列(壁の速さ 0.005・これまでの種)を、書き分けた。', '',
    '**⑧ 言わないこと。** ' + NO_RANK + '。押し返す力が引きずりから出る、とは書かない。どの形も、仮説から出した形と書かない(物理化学の側の形)。量子の効きを、仮説から出した効きと書かない(物理化学の側の、形の定まった補正)。箱と熱力学の関係について、線に当てた読みを越える言い切りをしない(最初の線の外と、回し直しの内を、両方書く)。w(u) で差の訳がつく、とは書かない(読み —— 前提は数えていない)。残る所の訳は書かない(数えていない)。与えられた値は文献の値・未照合(出典の名は書かない)。'].join('\n');
}

/* ───────── 既存の節へ足す「第361便の更新」の段落 ───────── */
export const UPD_HEAD = '**第361便の更新(第361便d・原仮定者の回答(2026-11-29)・統括の検証項目 R543 —— 過去の行は書き換えていない)。**';
/** 〔第360便e〕は、節の全文を検査が見るので、節の後ろに立てる見出し(この見出しの下に段落を置く) */
export const E_LABEL = '〔第360便e — 第361便の更新〕';
export function updText(D, which) {
  const base = UPD_HEAD + ' ' + ANSWER_NOTE + '。';
  if (which === 'a') return base + 'この節の「主の候補」(押し返し 12 乗 + これまでの引き合い —— 古典の式の版)は、第361便から「これまでの主の候補(並べる列)」と読む。新しい主の候補は〔第361便a〕(ヘリウム)・〔第361便b〕(通常の水素)・〔第361便c〕(箱)。この節の表の数は、そのまま(並べる列として生きている —— 節・lib・器・正本は変えていない)。' + NO_RANK + '。何が主で、何が並べる列かの 1 枚は〔第361便d〕。';
  if (which === 'e') return base + 'この節の「主の候補」(押し返し 12 乗 + これまでの引き合い —— 量子の効きを入れて当てた数)は、第361便から「これまでの主の候補(並べる列)」と読む。新しい主の候補は〔第361便a〕(ヘリウム)・〔第361便b〕(通常の水素)。この節の表の数は、そのまま(並べる列として生きている —— 〔第361便a〕の表の「これまでの主の候補」の列は、この節の正本と記録から引いてある。節・lib・器・正本は変えていない)。' + NO_RANK + '。何が主で、何が並べる列かの 1 枚は〔第361便d〕。';
  if (which === 'b') {
    const q1 = sq360(D.t, 'C-force-dense-Tratio').cmp.B, q2 = grp(D.c, 'SQ-Q-v005-old'), q3 = grp(D.c, 'SQ-Q-v0025-new');
    return base + 'この節の「主の候補」(力の形・冪 12 の箱)は、第361便から「これまでの主の候補(並べる列)」と読む。新しい主の候補の箱は〔第361便c〕(古典の式で当てた数)。この節の表の数は、そのまま(並べる列として生きている —— 節・lib・器・正本は変えていない)。鏡の形も、並べる列のまま。'
      + '加えて: この節の、濃い側の圧縮の箱(壁の速さ 0.01)の「見込み B から ' + zs(q1.z, 1) + '」は、壁の速さを半分・4 分の 1 にした記録では ' + zs(q2.z, 2) + '・' + zs(q3.z, 2) + '(〔第361便c〕—— 壁の速さ 0.005 はこれまでの種 8 本・0.0025 は新しい種 8 本)—— 壁を有限の速さで動かす分(読み —— 前提は数えていない)が入っている。主の読み(面から読む外れの大きさが、数えた確かさの内で 0 の近く)は、壁を動かさない面の数なので、壁の速さに依らない。何が主で、何が並べる列かの 1 枚は〔第361便d〕。';
  }
  throw new Error('updText: which は a・b・e');
}

/* ───────── PAPER_PLAN の ⑰・⑱・⑲ の塊へ足す 1 行 ───────── */
export const PP_BLOCKS = Object.freeze({ a: '### ⑰ 表 6i 気体の圧力', b: '### ⑱ 表 6j 気体の圧力', e: '### ⑲ 表 6k 気体の圧力' });
export const PP_PREFIX = '- 第361便d の更新: ';
export function ppLine(D, which) {
  const base = PP_PREFIX + ANSWER_NOTE + '(PHYSICS〔第361便d〕)。';
  if (which === 'a') return base + 'この表の「冪 12(主の候補)」の列は、第361便から、これまでの主の候補(並べる列)。新しい主の候補は ⑳・㉑・㉒。この表の数は、そのまま。';
  if (which === 'e') return base + 'この表の「量子の効きを入れて当てた数」の列は、第361便から、これまでの主の候補(並べる列)。新しい主の候補は ⑳・㉑。この表の数は、そのまま。';
  if (which === 'b') { const q1 = sq360(D.t, 'C-force-dense-Tratio').cmp.B, q2 = grp(D.c, 'SQ-Q-v005-old'), q3 = grp(D.c, 'SQ-Q-v0025-new');
    return base + 'この表の「主の候補(力の形・冪 12)」の列は、第361便から、これまでの主の候補(並べる列)。濃い側の圧縮の箱の ' + zs(q1.z, 1) + '(壁の速さ 0.01)は、壁の速さを半分・4 分の 1 にした記録では ' + zs(q2.z, 2) + '・' + zs(q3.z, 2) + '(㉒ —— 壁を有限の速さで動かす分〔読み〕が入っている)。新しい主の候補の箱は ㉒。この表の数は、そのまま。'; }
  throw new Error('ppLine: which は a・b・e');
}

/* ───────── AI_SPEC §435 ───────── */
export function aiSpecText(D) {
  const a = grp(D.c, 'SQ-P-v010-old'), b = grp(D.c, 'SQ-P-v0025-new');
  return ['## 435. 第361便d —— 論文 5 の気体の圧力: 主の候補の替えの文書の置き直し(何が主で、何が並べる列か)(原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-29)・統括の検証項目 R543・**文書と検査だけ** —— 器・正本・段は作らない・エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)',
    '- **何を足したか**: PHYSICS〔第361便d〕(列の表・確かめの記録・残る所・数の組 2 つ)・〔第360便a〕〔第360便b〕の末尾と、〔第360便e〕の後ろの見出し「' + E_LABEL + '」の下に「第361便の更新」の段落(過去の行は書き換えていない)・構成案の論文 5 の ⑰・⑱・⑲ の塊に更新の 1 行・文書の lib `tests/lib-w361d-maincand.mjs`。§427・§428・§431 の字は変えていない(この項から指す)。',
    '- **AI が読むときの要点**: 実在の値を見る段の主の候補は、押し返し 9 乗 + 引き合い 6 乗(§432〜§434)。押し返し 12 乗 + これまでの引き合い(§427・§428・§431)と鏡の形は、並べる列(それらの項の数は、そのまま)。どの形も候補で、物理化学の側の形。確かめの記録は両方を読む: ' + FIRST_OUT + '(' + zs(a.z, 2) + ')。壁の速さを 4 分の 1 にして、' + REFIX_IN + '(' + zs(b.z, 2) + ')。数の組は 2 つ(2 つの粒の式の表 = 量子の効きを入れて当てた数/箱 = 古典の式で当てた数)。',
    '- QA `docs.maincand361d`(節の全文が文書の lib の字と同じ・更新の段落が 3 つの節と構成案の 3 つの塊に 1 つずつ・最初の線の外と回し直しの内の両方・書かない語・既存の節と塊の、更新より前の字が基点の指紋と同じ・変異 2 —— root は SKIP)。'].join('\n');
}

/* ───────── 切り出し(呼ぶ側と同じ規則) ───────── */
const SEP_SEC = /\n〔第\d+便[a-z0-9]* — |\n## /g;
/** PHYSICS の節(見出し head の最初の出現から、次の節の見出しか「## 」の前まで) */
export function secSlice(ph, head) {
  const t = String(ph || ''), i = t.indexOf(head);
  if (i < 0) return '';
  const re = new RegExp(SEP_SEC.source, 'g'); re.lastIndex = i + 1; const m = re.exec(t);
  return t.slice(i, m ? m.index : t.length);
}
/** PAPER_PLAN の塊(見出し head の行から、次の「### 」か「## 」の前まで) */
export function ppSlice(pp, head) {
  const t = String(pp || ''), i = t.indexOf('\n' + head);
  if (i < 0) return '';
  const re = /\n### |\n## /g; re.lastIndex = i + 2; const m = re.exec(t);
  return t.slice(i + 1, m ? m.index : t.length);
}
export const SEC_HEADS = Object.freeze({ a: '〔第360便a — ', b: '〔第360便b — ', e: '〔第360便e — ' });
/** 更新の段落より前の字(末尾の改行を落とす) —— 基点の指紋と比べる */
export function beforeUpd(sec) { const t = String(sec || ''), k = t.indexOf('\n\n' + UPD_HEAD); return (k >= 0 ? t.slice(0, k) : t).replace(/\n+$/, ''); }
export function beforePP(blk) { const t = String(blk || ''), k = t.indexOf('\n' + PP_PREFIX); return (k >= 0 ? t.slice(0, k) : t).replace(/\n+$/, ''); }
/** 基点(第361便の枝 a + b + c の先頭)の字の指紋 —— 長さ(UTF-16 の単位)と sha256(utf8)。呼ぶ側が beforeUpd・beforePP の字で数えて比べる */
export const BASE_FP = Object.freeze({
  sec: Object.freeze({
    a: Object.freeze({ len: 15416, sha: '0eb21b375933558949e3550a344b8ac1b5e8d12a2a4478a559455bde408912b4' }),
    b: Object.freeze({ len: 17816, sha: 'a29ed0fcd927e6a8a3fb46113ff7759ab2ec39274e8dc79d604e287930784538' }),
    e: Object.freeze({ len: 17681, sha: 'e028938f809b38d9eb39453cafa3064c9aa10acecee444c9f559b086b6609a6c' }),
  }),
  pp: Object.freeze({
    a: Object.freeze({ len: 1267, sha: 'e268c271bbd7a17eb9a47bc8a8d9d52025f822cdf566c2498f4a28842d70a8d4' }),
    b: Object.freeze({ len: 1661, sha: '8c0893f9545c8f432dc141bd923115e4ef9e5f3ce7881536f83782035f4285f6' }),
    e: Object.freeze({ len: 1253, sha: '897e94a598228e9b641986f26121fe1c71a6d0ecf000e867180a7837bb98f61b' }),
  }),
});
