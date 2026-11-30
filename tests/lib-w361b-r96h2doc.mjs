// 第361便b(統括の検証項目 R541): 気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の表の文書の lib。
//   原文・表・数の文・表 6m・節の全文を、正本と探索の走行の記録から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w361b-r96h2doc-1';

/** 原文(言葉を変えずに引く —— ORIGINAL_SRC の lib の頭の注に在る字) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の文(2026-11-29)', '量子の効きを、計算を合わせるのに必要な範囲で入れる']),
  Object.freeze(['原仮定者の回答(2026-11-28)', 'アプリは、計算が合うものを採用する']),
  Object.freeze(['原仮定者の回答(2026-11-30)', '主の候補は替えない。改めて検討する']),
]);
export const ORIGINAL_SRC = Object.freeze(['tests/lib-w358an-vdw.mjs', 'tests/lib-w361b-r96h2.mjs', 'tests/lib-w358av-line.mjs', 'tests/lib-w361b-r96h2.mjs']);
export const READINGS = Object.freeze([
  '押し返し 9 乗 + 引き合い 6 乗は、物理化学の側の形(形そのものに、仮説に固有の所は無い)。この節の表は、並べる列(9 乗 + 6 乗の列)の表 —— 替えるかどうかを見るために、走行の前に線を固定して置いた確かめ 2 つのうちの、1 つ目(水素の低い温度)の数',
  '量子の効きは、物理化学の側の決まった補正(仮説から出したものではない)—— 入るのは、プランクの定数と質量だけで、当てる数は、気体ごとに 2 つのまま。水素の低い温度で、回転の準位を持つ道まで入れた',
  '物差しは「計算の数」。与えられた値(文献の値・未照合)との差を、道ごと・形ごとに、そのまま並べる(どの道・どの形が良い、とは書かない)',
  '主の候補は、押し返し 12 乗 + これまでの引き合い(〔第360便a〕〔第360便e〕)のまま。押し返し 9 乗 + 引き合い 6 乗は、並べる列',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const REC = '探索の走行の記録';
export const REMAIN_NOTE = '回転の準位を持つ道まで入れても残る(訳は、数えていない)';
export const LINE_NOTE = '線は、落としている効き 2 つ(曲線どうしの混ざり・離れた準位を経る 2 次の効き)を入れる前の数に引いた';
export const FORM_NAME = Object.freeze({ r6nu9: '並べる列(押し返し 9 乗 + 引き合い 6 乗)', old12: '主の候補(押し返し 12 乗 + これまでの引き合い)', r6nu12: '押し返し 12 乗 + 引き合い 6 乗' });
export const ROUTE_NAME = Object.freeze({ level: '回転の準位を持つ道', orient: '向きを止める道', sphere: '球に均す道', expand: '展開の道' });

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);
const fx = (k) => (x) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : nz(x.toFixed(k)).replace(/^-/, '−');
const f2 = fx(2), f3 = fx(3), f4 = fx(4);
const sg = (x, f = (y) => y.toFixed(2)) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : (x >= 0 ? '+' : '−') + f(Math.abs(x));
const ex = (x, k = 1) => (x === 0 ? '0' : (x < 0 ? '−' : '') + Math.abs(x).toExponential(k).replace('e+', 'e'));
const pc = (x, k = 1) => sg(100 * x, (y) => y.toFixed(k)) + '%';
const recOf = (R) => (set, form, route, qty, K) => R.rows.find((r) => r.set === set && (form === null || r.form === form) && (route === null || r.route === route) && r.qty === qty && (K === undefined || JSON.stringify(r.K) === JSON.stringify(K)));
const FORMS = ['r6nu9', 'old12', 'r6nu12'];
const gv = (J, K) => { const G = J.givenValues, c = G.BHn_calc.rows[K], m = G.BHn_meas.rows[K], a = G.BHall.rows[K]; if (c) return { v: c[0], e: c[1], kind: '計算値' }; if (m !== undefined) return { v: m, e: null, kind: '密度の測定から' }; if (a) return { v: a[0], e: a[1], kind: '組成を分けない計算値' }; return null; };
const gtxt = (g) => (g ? (g.e !== null ? `${f2(g.v)} ± ${g.e}` : f2(g.v)) : '—');

/** 表(正本 J と記録 R から) */
export function tablesOf(J, R) {
  const T = {}, Z = J.pure.scenes, D = J.decl, rv = recOf(R);
  T.routes = ['| 道 | 何を量子で数えたか | 落としているもの | この節での置き場 |', '|---|---|---|---|',
    `| ${ROUTE_NAME.level} | パラ j 0・オルト j 1 の重なった状態を、中心を結ぶ線を軸に組み直した曲線(重なりを数えて 1・3・9 本)ごとの位相のずれの和(区別できる粒)と束縛の状態 | 曲線どうしの混ざり(線が回る効き)・離れた準位を経る 2 次の効き・同じ粒の入れ替え・j 2・3 の分子 | この表の代表の列(${D.switchK.lowBelow} K 以下)—— 器 |`,
    `| ${ROUTE_NAME.orient} | 向きを線に対して止めた中心の力の位相のずれの和を、向きで均す + 回転の展開の 1 次 | 線に直交する並進の成分(1 次で見て 1.2〜1.5%)・回転の 2 次より上・核のスピンの数え分け | この表の代表の列(${D.switchK.highAbove} K 以上)—— 器(${D.TO.join('・')} K)・ほかの温度は${REC} |`,
    `| ${ROUTE_NAME.sphere} | 向きで u を均した球の形の位相のずれの和(向きの分布が丸い極限) | 向きの相関・回転の効き | 同じ当ての数で、曲線どうしの混ざりの幅として並べる —— ${REC} |`,
    `| ${ROUTE_NAME.expand} | 向きを持つ古典の B + 並進と回転の展開の 1 次 | 展開の 2 次より上(低い温度で行き過ぎる) | 並べる道 —— ${REC} |`].join('\n');
  T.zero = ['| 試験 | 数 | 門 | 判定 | 出どころ |', '|---|---|---|---|---|',
    `| 回転の定数 B_r = q0/(2I)・準位の重みの和 | B_r ${Z.zRot.BROT.toFixed(6)} τ(${Z.zRot.BROT_K.toFixed(3)} K)・和のずれ ${ex(Z.zRot.sumDev)} | 宣言の数と bit・≤ ${ex(D.zero.zW, 0)} | ${Z.zRot.ok ? '通る' : '通らない'} | 器 |`,
    `| 曲線の数・対の重み | ${Z.zN.per.map((q) => q.N).join('・')} 本・${Z.zN.w.map((w) => w * 16 + '/16').join('・')} | 1・3・9・x_p²・2x_p x_o・x_o² | ${Z.zN.ok ? '通る' : '通らない'} | 器 |`,
    `| 向きに依らない形 → 曲線が全部その形 | 最大 ${ex(Z.z1.max)}(相対) | ≤ ${ex(D.zero.z1, 0)} | ${Z.z1.ok ? '通る' : '通らない'} | 器 |`,
    `| 手で解ける形(2/5・−1/5) | 最大 ${ex(Z.z3.max)} | ≤ ${ex(D.zero.z3, 0)} | ${Z.z3.ok ? '通る' : '通らない'} | 器 |`,
    `| 対角の和 ÷ 状態の数 = 向きの平均 | 最大 ${ex(Z.z2.max)} | ≤ ${ex(D.zero.z2, 0)} | ${Z.z2.ok ? '通る' : '通らない'} | 器 |`,
    `| 遠くでの極限(R ${Z.zFar.R} で 4E R^{−9} − 4C R^{−6} へ) | 最大 ${f4(Z.zFar.max)}(相対)・パラ–パラは R 3・4・4.5・${Z.zFar.R} で ${Z.zFar.per.ppSeq.map(f4).join('・')} | ≤ ${D.zero.zFar}・単調 | ${Z.zFar.ok ? '通る' : '通らない'} | 器 |`,
    `| 古典の極限(ħ を ${D.zCL.s} 倍・パラ–パラ ${D.zCL.K} K)| 比 ${f4(Z.zCL.rows[1].ratio)}(ħ そのまま ${f4(Z.zCL.rows[0].ratio)}) | \\|比 − 1\\| ≤ ${D.zero.zCL}・ħ そのままより 1 に近い | ${Z.zCL.ok ? '通る' : '通らない'} | 器 |`,
    ...['z1', 'z2', 'z3'].map((q) => { const r = rv('zero', null, null, q); return `| (探索の回)${q === 'z1' ? '向きに依らない形' : q === 'z2' ? '対角の和(形 3 つ)' : '手で解ける形'} | ${ex(r.value)} | ≤ ${ex(r.args.gate, 0)} | ${r.pass ? '通る' : '通らない'} | ${REC} |`; }),
    (() => { const r = rv('zero', 'r6nu12', 'orient', 'z5', 298.15); return `| (探索の回)向きを止める道の口 = 前の当ての 298.15 K | 相対 ${ex(r.value)} | ≤ ${ex(r.args.gate, 0)} | ${r.pass ? '通る' : '通らない'} | ${REC} |`; })(),
    ...R.rows.filter((r) => r.set === 'zero' && r.qty === 'classicalLimit-resid').map((r) => `| (探索の回)古典の極限(ħ を ${r.args.s} 倍・押し返し 12 乗 + 引き合い 6 乗・向きを止める道)—— ${r.pass ? '直した版(束縛の状態の探しの上の端を井戸の深さから)' : '直す前の版(束縛の状態の探しの上の端 6)'} | 残り ${sg(r.value, (y) => y.toFixed(4))} cm³/mol | ≤ ${r.args.gate} | ${r.pass ? '通る' : '通らない'} | ${REC} |`),
    ...R.rows.filter((r) => r.set === 'zero' && r.qty === 'boundCount-dB').map((r) => `| (探索の回)束縛の状態の数え方 2 つの差(球の形・50 K)—— ${r.pass ? 'boundMatch2(節の数の差 ≤ 1 の間で拾う)' : '前の口(深い状態を落とす)'} | ${Math.abs(r.value) >= 0.01 ? f2(r.value) : ex(r.value, 2)} cm³/mol | — | ${r.pass ? '通る' : '通らない'} | ${REC} |`)].join('\n');
  T.level = ['| T(K) | 与えられた値 | B(差) | パラ–パラ | パラ–オルト | オルト–オルト | 切った古典 | 量子の差 | 尾 |', '|---|---|---|---|---|---|---|---|---|']
    .concat(J.level.map((r) => { const g = gv(J, r.K); return `| ${r.K} | ${gtxt(g)} | ${f3(r.B)}(${g ? sg(r.B - g.v) : '—'}) | ${f3(r.pairs.pp.B)} | ${f3(r.pairs.po.B)} | ${f3(r.pairs.oo.B)} | ${f3(r.cl)} | ${sg(r.dQ, f3)} | ${f3(r.tail)} |`; })).join('\n');
  T.curves = ['| 対 | 曲線(M・k・重なり) | 底の深さ(K) | 底の R | 束縛の状態の数(l 0・1・2) |', '|---|---|---|---|---|']
    .concat(['pp', 'po', 'oo'].flatMap((nm) => J.curves[nm].curves.map((c) => `| ${{ pp: 'パラ–パラ', po: 'パラ–オルト', oo: 'オルト–オルト' }[nm]} | ${c.M}・${c.k}・${c.mult} | ${f3(c.uminK)} | ${f3(c.rmin)} | ${c.nb.join('・')} |`))).join('\n');
  T.levels = ['| T(K) | パラ j 0 | パラ j 2 | オルト j 1 | オルト j 3 |', '|---|---|---|---|---|']
    .concat(J.levels.map((q) => `| ${q.K} | ${(100 * q.p0).toFixed(3)}% | ${(100 * q.p2).toFixed(3)}% | ${(100 * q.o1).toFixed(4)}% | ${100 * q.o3 >= 0.01 ? (100 * q.o3).toFixed(3) : ex(100 * q.o3, 2)}% |`)).join('\n');
  T.orient = ['| T(K) | 与えられた値 | B(差) | 古典 | 回転の 1 次 | 量子の差 | ' + REC + 'の同じ道の行 |', '|---|---|---|---|---|---|---|']
    .concat(J.orient.map((r) => { const g = gv(J, r.K), q = rv('B-orient', 'r6nu9', 'orient', 'B', r.K); return `| ${r.K} | ${gtxt(g)} | ${f3(r.tot)}(${g ? sg(r.tot - g.v) : '—'}) | ${f3(r.cl)} | ${f3(r.rot)} | ${f3(r.dQ)} | ${q ? f3(q.value) : '—'} |`; })).join('\n');
  T.line = ['| T(K) | 与えられた値 | 9 乗 + 6 乗の列(回転の準位を持つ道)の差 | 線(走行の前に固定) | 線の内か | ' + FORM_NAME.old12 + ' | ' + FORM_NAME.r6nu12 + ' |', '|---|---|---|---|---|---|---|']
    .concat(J.line.map((q) => { const o = rv('B-level', 'old12', 'level', 'B', q.K), w = rv('B-level', 'r6nu12', 'level', 'B', q.K); return `| ${q.K} | ${f2(q.given)} ± ${gv(J, q.K).e} | ${sg(q.d)} | ${q.lim} | ${q.inside ? '内' : '外'} | ${sg(o.diff)} | ${sg(w.diff)} |`; })).join('\n');
  return T;
}

/** 記録の表(探索の走行の記録から) */
export function recTablesOf(R) {
  const RT = {}, rv = recOf(R), d = (set, f, rt, K) => { const r = rv(set, f, rt, 'B', K); return r ? sg(r.diff) : '—'; };
  RT.fit = ['| 形 | E | C(引き合いの数) | 的の残り 298.15 K(向きを止める道) | 的の残り 98.15 K(回転の準位を持つ道) |', '|---|---|---|---|---|']
    .concat(FORMS.map((f) => `| ${FORM_NAME[f]} | ${rv('FIT', f, 'orient+level', 'E').value} | ${rv('FIT', f, 'orient+level', 'C').value} | ${ex(rv('FIT', f, 'orient', 'resid', 298.15).value)} | ${ex(rv('FIT', f, 'level', 'resid', 98.15).value)} |`)).join('\n');
  const lowK = [50, 75, 100];
  RT.low = ['| T(K) | 与えられた値 | ' + FORMS.map((f) => ['回転の準位', '向きを止める', '球に均す', '展開'].map((n) => `${{ r6nu9: '新', old12: 'これまで', r6nu12: '12+6' }[f]}・${n}`).join(' | ')).join(' | ') + ' |', '|---|---|' + '---|'.repeat(12)]
    .concat(lowK.map((K) => { const g = rv('B-level', 'r6nu9', 'level', 'B', K); return `| ${K} | ${f2(g.given)} ± ${g.gErr} | ` + FORMS.map((f) => [['B-level', 'level'], ['B-orient', 'orient'], ['B-sphere', 'sphere'], ['B-expand', 'expand']].map(([s, rt]) => d(s, f, rt, K)).join(' | ')).join(' | ') + ' |'; })).join('\n');
  const highK = [113.15, 198.15, 200, 273.15, 300, 323.15, 398.15, 400, 423.15, 500];
  RT.high = ['| T(K) | 与えられた値 | 道 | ' + FORMS.map((f) => FORM_NAME[f]).join(' | ') + ' |', '|---|---|---|---|---|---|']
    .concat(highK.map((K) => { const set = K <= 113.15 ? 'B-level' : 'B-orient', rt = K <= 113.15 ? 'level' : 'orient', g = rv(set, 'r6nu9', rt, 'B', K); return `| ${K} | ${g.gErr !== null && g.gErr !== undefined ? f2(g.given) + ' ± ' + g.gErr : f2(g.given)} | ${ROUTE_NAME[rt]} | ` + FORMS.map((f) => d(set, f, rt, K)).join(' | ') + ' |'; })).join('\n');
  const xv = (f, q, K) => { const r = rv('X', f, 'level', q, K); return r ? r.value : null; };
  RT.drop = ['| 目安(粗い目安 —— 50・75・100 K) | ' + FORMS.map((f) => FORM_NAME[f]).join(' | ') + ' |', '|---|---|---|---|']
    .concat([['離れた準位を経る 2 次の効き(位相のずれの和で、曲線を V + ΔV にした B の差 —— cm³/mol)', 'b-phase', (x) => sg(x)], ['同(古典の 1 次 —— cm³/mol)', 'b-lin', (x) => sg(x)], ['曲線どうしの混ざり: 曲線の開き ÷ 線の回る速さ ħω(パラ–オルト)', 'a-ratio-po', f3], ['同(オルト–オルト)', 'a-ratio-oo', f3], ['同じ粒の入れ替え(パラ–パラ × 1/16 —— cm³/mol)', 'c-pp', (x) => ex(x)], ['j 2 の分子(1 次 —— cm³/mol)', 'd-j2', (x) => ex(x)]]
      .map(([nm, q, fm]) => `| ${nm} | ` + FORMS.map((f) => [50, 75, 100].map((K) => fm(xv(f, q, K))).join('/')).join(' | ') + ' |')).join('\n');
  RT.mix = ['| 形 | 回転の準位を持つ道 − 球に均す道(50/75/100 K —— 同じ当ての数・cm³/mol) | 回転の準位を持つ道 − 向きを止める道 |', '|---|---|---|']
    .concat(FORMS.map((f) => `| ${FORM_NAME[f]} | ${[50, 75, 100].map((K) => sg(rv('B-level', f, 'level', 'B', K).value - rv('B-sphere', f, 'sphere', 'B', K).value)).join('/')} | ${[50, 75, 100].map((K) => sg(rv('B-level', f, 'level', 'B', K).value - rv('B-orient', f, 'orient', 'B', K).value)).join('/')} |`)).join('\n');
  RT.hm = ['| 形 | 回転の準位を持つ道 50 K(差) | 100 K(差) | 向きを止める道 50/100/300 K の差 | 球に均す道 | 展開の道 |', '|---|---|---|---|---|---|']
    .concat(FORMS.map((f) => { const a = rv('HM-level', f, 'level', 'BHM', 50), b = rv('HM-level', f, 'level', 'BHM', 100), rr = (rt) => [50, 100, 300].map((K) => { const r = rv('HM-routes', f, rt, 'BHM', K); return r ? sg(r.diff) : '—'; }).join('/');
      return `| ${FORM_NAME[f]} | ${f3(a.value)}(${sg(a.diff)}) | ${f3(b.value)}(${sg(b.diff)}) | ${rr('orient')} | ${rr('sphere')} | ${rr('expand')} |`; })).join('\n');
  RT.eta = ['| 形(球に均す道の当ての数) | 100 | 200 | 300 | 400 | 500 | 傾き(4 点) |', '|---|---|---|---|---|---|---|']
    .concat(FORMS.map((f) => `| ${FORM_NAME[f]} | ` + [100, 200, 300, 400, 500].map((K) => { const r = rv('ETAH-sphere', f, 'sphere', 'eta', K); return `${f3(r.value)}(${pc(r.diff)})`; }).join(' | ') + ` | ${f4(rv('ETAH-sphere', f, 'sphere', 'slope4', [100, 200, 300, 500]).value)} |`))
    .concat([`| 与えられた値 | ${[100, 200, 300, 400, 500].map((K) => rv('ETAH-sphere', 'r6nu9', 'sphere', 'eta', K).given).join(' | ')} | ${rv('ETAH-sphere', 'r6nu9', 'sphere', 'slope4', [100, 200, 300, 500]).args.given} |`]).join('\n');
  return RT;
}

/** 残る所の表 */
export function remainTable(J, R) {
  const rv = recOf(R), far = [198.15, 200, 398.15, 400, 423.15, 500].map((K) => { const n = rv('B-orient', 'r6nu9', 'orient', 'B', K), o = rv('B-orient', 'old12', 'orient', 'B', K); return { K, n: n.diff, o: o.diff, more: Math.abs(n.diff) - Math.abs(o.diff) }; });
  const e = rv('ETAH-sphere', 'r6nu9', 'sphere', 'slope4', [100, 200, 300, 500]), h50 = rv('HM-level', 'r6nu9', 'level', 'BHM', 50), h100 = rv('HM-level', 'r6nu9', 'level', 'BHM', 100), l113 = J.level.find((r) => r.K === 113.15), g113 = gv(J, 113.15);
  return ['| 残る所 | 数 | 出どころ |', '|---|---|---|',
    `| 100 K より上の押しの外れが、9 乗 + 6 乗の列では、主の候補より遠い(向きを止める道・同じ的 —— 的の近くの 273.15〜323.15 K は、9 乗 + 6 乗の列の差の大きさ ${f2(Math.max(...[273.15, 300, 323.15].map((K) => Math.abs(rv('B-orient', 'r6nu9', 'orient', 'B', K).diff))))} 以下) | ${far.map((q) => `${q.K} K ${sg(q.n)}(これまで ${sg(q.o)}・遠さ ${sg(q.more)})`).join('・')} | ${REC} |`,
    `| 113.15 K の押しの外れ(回転の準位を持つ道) | ${f3(l113.B)}(与えられた値 ${g113.v}・差 ${sg(l113.B - g113.v)}) | 器 |`,
    `| 水素の粘性の温度への依り方(球に均した読み・球に均す道の当ての数) | ${f4(e.value)}(与えられた値 ${e.args.given}) | ${REC} |`,
    `| 違う種の対(ヘリウムと水素 —— 回転の準位を持つ道・置き方 ア) | 50 K ${sg(h50.diff)}・100 K ${sg(h100.diff)}(道を替えても動かない) | ${REC} |`,
    `| 離れた準位を経る 2 次の効き(当てに入れていない) | 50 K ${sg(rv('X', 'r6nu9', 'level', 'b-phase', 50).value)}・100 K ${sg(rv('X', 'r6nu9', 'level', 'b-phase', 100).value)} cm³/mol(粗い目安) | ${REC} |`].join('\n');
}

/** ノブの表(6 列 —— 状態の欄は 1 語) */
export const KNOB_ROWS = Object.freeze([
  ['この表の代表の列の替え', '低い温度の水素で、回転の準位(パラ j 0・オルト j 1)を持つ道をこの表の代表の列に置く', '113.15 K 以下: 回転の準位を持つ道/198.15 K 以上: 向きを止める道(替える温度は走行の前に固定)', '50〜100 K の押しの外れ(同じ当ての数で、向きを止める道 +2.90/+0.58/+0.05 → −0.27/−0.27/−0.13)', '198.15 K より上の行(この表の代表の列の道は替えていない)', '候補'],
  ['曲線どうしの混ざりの幅', '線を軸にした状態が、衝突の間に保たれない分の大きさを並べる', '球に均す道(同じ当ての数 —— 向きの分布が丸い極限)', '50 K の幅(回転の準位を持つ道 − 球に均す道 −1.00)', '100 K より上(幅 −0.60 まで —— 温度に余り依らない)', '対照'],
  ['器の表の大きさ', '器の本体を時間の内に数え直す', '回転の準位を持つ道 7 温度・向きを止める道 3 温度(1 回だけ)/400・500 K と並べる列は記録', '—', '数の桁(探索の行と同じ —— 回転の準位を持つ道は差 0)', '対照'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|'].concat(KNOB_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
}

/** 数の文(正本と記録から) */
export function factsOf(J, R) {
  const Fa = {}, D = J.decl, rv = recOf(R), lv = (K) => J.levels.find((q) => q.K === K);
  Fa.what = `形: 同じ種の原子の対に u(r) = E (1/r)^9 − C (1/r)^6(切らない形)。水素は、長さを固定した一対(結びの長さ ${D.d.toFixed(5)} ℓ)の、端の原子どうし 4 対の和。数の組は、298.15 K の的 ${f2(D.targets[0][1])} を向きを止める道で・98.15 K の的 ${f2(D.targets[1][1])} を回転の準位を持つ道で当てた数(E ${J.main.E}・C ${J.main.C} —— 探索のまま・この器は当て直さない)。宣言の数を入れたときの的の残りは ${J.resid.map((x) => ex(x, 2)).join('・')} cm³/mol(門: 探索の止まりの規則 ${ex(D.fitTol, 0)} の内 —— 器)。量子の効きに入るのは、プランクの定数と質量(水素の原子 ${D.mass.H} u)だけ —— 当てる数は、気体ごとに 2 つのまま。`;
  Fa.switch = `この表の代表の列の決め(走行の前に固定): ${D.switchK.lowBelow} K 以下は回転の準位を持つ道・${D.switchK.highAbove} K 以上は向きを止める道。訳: 回転の準位を持つ道は、準位 j 0・1 だけを持つ。パラの中の j 2 の重みは ${D.switchK.lowBelow} K で ${(100 * lv(113.15).p2).toFixed(2)}%(98.15 K で ${(100 * lv(98.15).p2).toFixed(2)}%)、${D.switchK.highAbove} K で ${(100 * lv(198.15).p2).toFixed(2)}% に成る(器)—— ${D.switchK.highAbove} K より上では、その前提が外れる。向きを止める道は、低い温度で回転を 1 次で止めた分が行き過ぎる(同じ当ての数で、50 K の差 ${sg(rv('B-orient', 'r6nu9', 'orient', 'B', 50).diff)} —— ${REC})。間(${D.switchK.lowBelow}〜${D.switchK.highAbove} K)に、与えられた値の行は無い。`;
  { const mx = Math.max(...J.level.map((r) => Math.abs(r.B - rv('B-level', 'r6nu9', 'level', 'B', r.K).value))), mo = Math.max(...J.orient.map((r) => Math.abs(r.tot - rv('B-orient', 'r6nu9', 'orient', 'B', r.K).value)));
    Fa.same = `器が数え直した数と、${REC}の同じ行の差: 回転の準位を持つ道 ${J.level.length} 温度で最大 ${mx === 0 ? '0' : ex(mx)}・向きを止める道 ${J.orient.length} 温度で最大 ${ex(mo)} cm³/mol(位相の表の k の上の端を、記録の 500 K から、器の ${D.orient.KM} K にした分)。`; }
  { const L0 = J.line, o = (K) => rv('B-level', 'old12', 'level', 'B', K).diff, w = (K) => rv('B-level', 'r6nu12', 'level', 'B', K).diff, b = (K) => rv('X', 'r6nu9', 'level', 'b-phase', K).value, mix = (K) => rv('B-level', 'r6nu9', 'level', 'B', K).value - rv('B-sphere', 'r6nu9', 'sphere', 'B', K).value;
    Fa.check1 = `替えるかどうかを見るために置いた確かめの記録(1 つ目): 走行の前に固定した線は「9 乗 + 6 乗の列の、回転の準位を持つ道の押しの外れの差の大きさが、50 K で ${D.line.lim[0]}・75 K で ${D.line.lim[1]}・100 K で ${D.line.lim[2]} の内」。数: ${L0.map((q) => sg(q.d)).join('・')}(${L0.every((q) => q.inside) ? '3 つとも線の内' : '線の外が在る'} —— 器)。${LINE_NOTE}。落としている効きの目安(粗い目安 —— ${REC}): 離れた準位を経る 2 次の効きは 50 K ${sg(b(50))}・75 K ${sg(b(75))}・100 K ${sg(b(100))} cm³/mol。曲線どうしの混ざりの上の端の大きさ(読み —— 回転の準位を持つ道 − 球に均す道)は 50 K ${sg(mix(50))}・100 K ${sg(mix(100))}。主の候補を、同じ道で当てた列: ${FORM_NAME.old12} ${[50, 75, 100].map((K) => sg(o(K))).join('・')}/${FORM_NAME.r6nu12} ${[50, 75, 100].map((K) => sg(w(K))).join('・')}(同じ道・同じ的で当てた数 —— どちらも、数の上では線の幅の内)。線は器の門には、しない(探索の記録として、そのまま書く)。`; }
  { const n = (K) => rv('B-orient', 'r6nu9', 'orient', 'B', K).diff, s = (K) => rv('B-sphere', 'r6nu9', 'sphere', 'B', K).diff, c = (K) => rv('B-expand', 'r6nu9', 'expand', 'B', K).diff;
    Fa.routes = `同じ当ての数(9 乗 + 6 乗の列)で、ほかの道の 50/75/100 K の差は、向きを止める道 ${[50, 75, 100].map((K) => sg(n(K))).join('/')}・球に均す道 ${[50, 75, 100].map((K) => sg(s(K))).join('/')}・展開の道 ${[50, 75, 100].map((K) => sg(c(K))).join('/')}(${REC})。展開の道は、低い温度で行き過ぎる。回転の準位を持つ道の 3 つの形の 50 K の差は ${FORMS.map((f) => sg(rv('B-level', f, 'level', 'B', 50).diff)).join('・')}(幅 ${f2(Math.max(...FORMS.map((f) => rv('B-level', f, 'level', 'B', 50).diff)) - Math.min(...FORMS.map((f) => rv('B-level', f, 'level', 'B', 50).diff)))})。`; }
  { const s = rv('ETAH-sphere', 'r6nu9', 'sphere', 'slope4', [100, 200, 300, 500]), e1 = rv('ETAH-sphere', 'r6nu9', 'sphere', 'eta', 100), e3 = rv('ETAH-sphere', 'r6nu9', 'sphere', 'eta', 300), e5 = rv('ETAH-sphere', 'r6nu9', 'sphere', 'eta', 500);
    Fa.eta = `水素の粘性(球に均した読み —— 区別できる粒の量子の断面積): 9 乗 + 6 乗の列の形で、傾き ${f4(s.value)}(与えられた値 ${s.args.given})・差 100/300/500 K ${pc(e1.diff)}/${pc(e3.diff)}/${pc(e5.diff)}(${REC})。数の組は、球に均す道で同じ的に当てた数(E ${e1.args.E}・C ${e1.args.c})で、9 乗 + 6 乗の列の数の組(上の当ての数)ではない —— その数の組での粘性は、数えていない。均さない標本の式も、数えていない。`; }
  { const h = (K, rt, set = 'HM-routes') => rv(set, 'r6nu9', rt, 'BHM', K);
    Fa.hm = `違う種の対(ヘリウムと水素・置き方 ア —— ヘリウムは量子の効きを入れて当てた9 乗 + 6 乗の列の数): 回転の準位を持つ道で 50 K ${sg(h(50, 'level', 'HM-level').diff)}・100 K ${sg(h(100, 'level', 'HM-level').diff)}。向きを止める道・球に均す道・展開の道(道ごとの当て)では 50 K ${['orient', 'sphere', 'expand'].map((rt) => sg(h(50, rt).diff)).join('・')}・100 K ${['orient', 'sphere', 'expand'].map((rt) => sg(h(100, rt).diff)).join('・')} —— 道を替えても動かない(残る —— ${REC})。`; }
  Fa.sets = `数の組が 2 つ在る: 2 つの粒の式の表(この節)は、量子の効きを入れて当てた数(E ${J.main.E}・C ${J.main.C})。箱(古典の運動)は、古典の式で当てた数で、この節では回さない。`;
  Fa.split = `書き分け: 回転の準位を持つ道の ${D.TL.length} 温度(対ごとの B・曲線の底・束縛の状態の数)・向きを止める道の ${D.TO.length} 温度・的 2 つの残り・走行の前に固定した線の数・零試験 7 は、器が数え直した数(tests/out/r96h2-361b.json)。同じ当ての数の向きを止める道(50〜100 K・323.15〜500 K)・球に均す道・展開の道、主の候補を同じ道で当てた列(${FORM_NAME.old12})と ${FORM_NAME.r6nu12} の列、落としている効きの目安、水素の粘性、違う種の対、零試験の探索の回は、${REC_NOTE} \`tests/data-w361b-r96h2rec.json\`(器は読まない —— 与えられた値との差は、記録の台本が tests/lib-w358bd-refit.mjs の GIVEN の数から出した)。`;
  return Fa;
}

/** 表 6m(PAPER_PLAN の論文 5) */
export function table6m(J, R) {
  const rv = recOf(R), d = (set, f, rt, K) => sg(rv(set, f, rt, 'B', K).diff), lv = (K) => J.level.find((r) => r.K === K), g = (K) => gv(J, K);
  return ['| 量(通常の水素の押しの外れの差 —— cm³/mol) | 並べる列(押し返し 9 乗 + 引き合い 6 乗) | 主の候補(同じ道で当てた列) | 押し返し 12 乗 + 引き合い 6 乗 | 与えられた値(文献の値・未照合) | 出どころ |', '|---|---|---|---|---|---|',
    ...[50, 75, 100].map((K) => `| ${K} K(回転の準位を持つ道) | ${sg(lv(K).B - g(K).v)} | ${d('B-level', 'old12', 'level', K)} | ${d('B-level', 'r6nu12', 'level', K)} | ${f2(g(K).v)} ± ${g(K).e}(計算値) | 器・${REC} |`),
    `| 50 K(同じ当ての数・向きを止める道/球に均す道/展開の道) | ${['B-orient', 'B-sphere', 'B-expand'].map((s, i) => d(s, 'r6nu9', ['orient', 'sphere', 'expand'][i], 50)).join('/')} | ${['B-orient', 'B-sphere', 'B-expand'].map((s, i) => d(s, 'old12', ['orient', 'sphere', 'expand'][i], 50)).join('/')} | ${['B-orient', 'B-sphere', 'B-expand'].map((s, i) => d(s, 'r6nu12', ['orient', 'sphere', 'expand'][i], 50)).join('/')} | ${f2(g(50).v)} ± ${g(50).e}(計算値) | ${REC} |`,
    ...[400, 500].map((K) => `| ${K} K(向きを止める道) | ${d('B-orient', 'r6nu9', 'orient', K)} | ${d('B-orient', 'old12', 'orient', K)} | ${d('B-orient', 'r6nu12', 'orient', K)} | ${rv('B-orient', 'r6nu9', 'orient', 'B', K).given} ± ${rv('B-orient', 'r6nu9', 'orient', 'B', K).gErr}(組成を分けない計算値) | ${REC} |`),
    `| 離れた準位を経る 2 次の効き 50/100 K(粗い目安・当てに入れていない) | ${[50, 100].map((K) => sg(rv('X', 'r6nu9', 'level', 'b-phase', K).value)).join('/')} | ${[50, 100].map((K) => sg(rv('X', 'old12', 'level', 'b-phase', K).value)).join('/')} | ${[50, 100].map((K) => sg(rv('X', 'r6nu12', 'level', 'b-phase', K).value)).join('/')} | — | ${REC} |`,
    `| 違う種の対 50/100 K(回転の準位を持つ道・置き方 ア) | ${[50, 100].map((K) => sg(rv('HM-level', 'r6nu9', 'level', 'BHM', K).diff)).join('/')} | ${[50, 100].map((K) => sg(rv('HM-level', 'old12', 'level', 'BHM', K).diff)).join('/')} | ${[50, 100].map((K) => sg(rv('HM-level', 'r6nu12', 'level', 'BHM', K).diff)).join('/')} | 7.33 ± 0.14・14.47 ± 0.08(計算値) | ${REC} |`].join('\n');
}
export const PP_HEAD = '### ㉑ 表 6m 気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の表(〔第361便b〕・統括の検証項目 R541)';
/** PAPER_PLAN の塊(見出しから、次の見出しの前まで —— 後ろに空行 1 つ) */
export function ppBlock(J, R) {
  const L0 = J.line;
  return [PP_HEAD, '',
    '原文: 原仮定者の文(2026-11-29)「' + ORIGINAL[1][1] + '」・原仮定者の回答(2026-11-28)「' + ORIGINAL[2][1] + '」。原仮定者の回答(2026-11-30)「' + ORIGINAL[3][1] + '」—— 主の候補は押し返し 12 乗 + これまでの引き合いのまま。押し返し 9 乗 + 引き合い 6 乗は物理化学の側の形(形そのものに、仮説に固有の所は無い)で、並べる列。量子の効きは、物理化学の側の補正(形の定まった式 —— 入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。', '',
    '- 読み: 低い温度(113.15 K 以下)は回転の準位を持つ道・198.15 K 以上は向きを止める道をこの表の代表の列に置く。替えるかどうかを見るために置いた確かめの記録(1 つ目): 走行の前に固定した線(50・75・100 K の差の大きさ 1.5・0.9・0.9)に、数 ' + L0.map((q) => sg(q.d)).join('・') + '。' + LINE_NOTE + '。',
    '- ' + REMAIN_NOTE + ': 100 K より上の押しの外れが、9 乗 + 6 乗の列では、主の候補より遠い・水素の粘性の温度への依り方・違う種の対 —— PHYSICS〔第361便b〕の ⑪。合わない所を、形の当て直しで埋めない。', '',
    '**表 6m 9 乗 + 6 乗の列と、主の候補を同じ道で当てた列・押し返し 12 乗 + 引き合い 6 乗(器 `tests/exp-w361b-r96h2.mjs` の正本と、' + REC_NOTE + ' —— PHYSICS〔第361便b〕)**', '', table6m(J, R), '',
    '- 未: 離れた準位を経る 2 次の効きを、当て(98.15 K)と押しの外れの列の両方に入れた版・曲線どうしの混ざりを数える道・9 乗 + 6 乗の列の数の組での水素の粘性。', ''].join('\n');
}

/** 節の全文(PHYSICS〔第361便b〕—— 前に空行 1 つ・後ろに空行なしで差し込む) */
export const SEC_HEAD = '〔第361便b — 論文 5 の気体の圧力: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の表 —— 量子の効きの道 4 本と、低い温度は回転の準位を持つ道をこの表の代表の列に〕(統括の検証項目 R541)';
export function sectionOf(J, R) {
  const T = tablesOf(J, R), RT = recTablesOf(R), Fa = factsOf(J, R);
  return [SEC_HEAD, '',
    '**この節は、並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の押しの外れの表である。** 形は物理化学の側の形で、形そのものに、仮説に固有の所は無い(「引きずり = 圧力」は、押し返す力の出どころの読み、という位置のまま)。原仮定者の回答(2026-11-30)「' + ORIGINAL[3][1] + '」—— 主の候補は押し返し 12 乗 + これまでの引き合い(〔第360便a〕〔第360便e〕の形)のまま。この節は、替えるかどうかを見るために、走行の前に線を固定して置いた確かめ 2 つのうちの、1 つ目(水素の低い温度)の数。主の候補を同じ道・同じ的で当てた列と、押し返し 12 乗 + 引き合い 6 乗の列を並べる。器 `tests/exp-w361b-r96h2.mjs`・lib `tests/lib-w361b-r96h2.mjs`(探索の lib `tests/lib-w358bk-rotlevel.mjs` の口を呼ぶ)・正本 `tests/out/r96h2-361b.json`・段 `r96h2-361b`・' + REC_NOTE + ' `tests/data-w361b-r96h2rec.json`。与えられた値は、文献の値・未照合(出典の名は照合の後に書く —— 表には種別だけ)。**どの道・どの形が良い、とは書かない。残る差は「残る」と書く。**', '',
    '**① 原文と読み。**', '', originalTable(), '',
    '**② 道 4 本の違い(何を量子で数えて、何を落としているか)。** ' + Fa.what, '', T.routes, '',
    '**③ この表の代表の列の決め(温度で道を替える)。** ' + Fa.switch, '', '準位の重み(種の中 —— 器):', '', T.levels, '',
    '**④ 表 0(零試験と門 —— 器の 7 つと、探索の回〔通らなかった回も〕)。**', '', T.zero, '', Fa.same, '',
    '**⑤ 表 level(回転の準位を持つ道 —— 通常の水素 = 1/16 パラ–パラ + 6/16 パラ–オルト + 9/16 オルト–オルト・cm³/mol・器)。**', '', T.level, '', '曲線の底と束縛の状態の数(器):', '', T.curves, '',
    '**⑥ 表 orient(向きを止める道 —— 198.15 K より上のこの表の代表の列・cm³/mol・器)。**', '', T.orient, '',
    '**⑦ 表 6m の元(50〜500 K の押しの外れの差 —— 列 = 9 乗 + 6 乗の列/主の候補/押し返し 12 乗 + 引き合い 6 乗 × 道・' + REC + ')。** 当ての数(形ごとに同じ的・同じ道で当てた数):', '', RT.fit, '', '低い温度(50・75・100 K —— 列は形 × 道。「新」は9 乗 + 6 乗の列・「12+6」は押し返し 12 乗 + 引き合い 6 乗):', '', RT.low, '', '113.15 K より上(この表の代表の列の道):', '', RT.high, '', Fa.routes, '',
    '**⑧ 替えるかどうかを見るために置いた確かめの記録(1 つ目 —— 走行の前に固定した線)。**', '', T.line, '', Fa.check1, '', '曲線どうしの混ざりの大きさ(同じ当ての数の道の差 —— ' + REC + '):', '', RT.mix, '',
    '**⑨ 落としている効きの目安(粗い目安 —— ' + REC + ')。**', '', RT.drop, '',
    '**⑩ 水素の粘性(球に均した読み)と、違う種の対。** ' + Fa.eta, '', RT.eta, '', Fa.hm, '', RT.hm, '',
    '**⑪ 残る所(「残る」と書く —— 訳は、数えていない)。** ' + REMAIN_NOTE + '。合わない所を、形の当て直しで埋めない。', '', remainTable(J, R), '',
    '**⑫ 数の組と書き分け。** ' + Fa.sets, '', Fa.split, '',
    '**⑬ ノブの表。**', '', knobTable(), '',
    '**⑭ 決断事項の候補(原文の文 / 読み / 数 —— 推奨と次点)。** (1) 離れた準位を経る 2 次の効きを、当てに入れた版を数えるか —— 原文: 原仮定者の文(2026-11-29)「' + ORIGINAL[1][1] + '」。数: ⑨(9 乗 + 6 乗の列で 50 K ' + sg(recOf(R)('X', 'r6nu9', 'level', 'b-phase', 50).value) + ' —— 温度に余り依らない)。読み: 98.15 K の的に当て直せば、大部分は当てに吸われる見込み(読み —— 数えていない)。推奨: 次の段で、当て(98.15 K)と押しの外れの列の両方に入れた版を並べる(壁の中の切り方を 2 通りにして幅を書く —— 門にしない)。次点: 目安のまま書いて、列は変えない。得るもの(推奨): 線の内が、落としている効きを入れた後でも言えるかの数。失うもの: 当ての数が、この節の数から動く。(2) 水素の粘性を、9 乗 + 6 乗の列の数の組で数え直すか —— 数: ⑩(いまの数は、球に均す道の当ての数)。推奨: 次の段で、その数の組の球に均した読みと、均さない標本の式を並べる。次点: いまの数のまま、数の組の違いを書いて並べる。', '',
    '**⑮ 言わないこと。** どの道・どの形が良いかは書かない(列をまとめる 1 つの点数を作らない)。線の内を、落としている効きを入れた後の数のように書かない。量子の効きを、仮説から出した効きと書かない(物理化学の側の決まった補正)。押し返し 9 乗 + 引き合い 6 乗を、仮説から出した形と書かない。残る差の訳は書かない(数えていない)。与えられた値は文献の値・未照合(出典の名は書かない)。箱の数は、この節では数えていない。'].join('\n');
}
