// 第360便a(統括の検証項目 R535): 気体の圧力 —— 主の候補(力の形・冪 12)を与えられた値に当てる段(古典の式の版)の文書の lib。
//   原文・表・数の文・表 6i を、正本と探索の走行の記録(と、並べる列の〔第359便b〕の正本・記録)から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w360a-softgasdoc-1';

/** 原文(言葉を変えずに引く —— 探索の lib の頭の注に在る字から写した) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の文(2026-11-27)', '気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する']),
  Object.freeze(['原仮定者の回答(2026-11-27)', '推奨。計算が合えば良い']),
  Object.freeze(['原仮定者の回答(2026-11-28)', 'アプリは、計算が合うものを採用する']),
]);
export const ORIGINAL_SRC = Object.freeze(['tests/lib-w358an-vdw.mjs', 'tests/lib-w358aq-enc.mjs', 'tests/lib-w358ap-r6.mjs', 'tests/lib-w358av-line.mjs']);
export const READINGS = Object.freeze([
  '押し返す力の形は、物理化学の側の形(位置のエネルギーを持つ「柔らかい球」)に置く。本段の主の候補は、その形そのもの —— 形に、仮説に固有の所は無い',
  '「引きずり = 圧力」は、押し返す力の出どころの読み、という位置に置く(本段は、力の形の数だけを数える —— 「引きずりで出た」とは書かない)',
  '物差しは「計算の数」。与えられた値(文献の値・未照合)との差を、見る所ごとに数で並べる',
  'どの冪の列も候補。主の冪は 12 のまま(原仮定者の回答(2026-11-29)で、主の候補を力の形〔冪 12〕に替えた)—— 隣の冪 10・11 は、並べる列',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}
/** 量子の効きの但し書き(古典の式の版) */
export const QUANTUM_NOTE = '低い温度(ヘリウムの 5〜20 K)は、古典の式のまま —— 量子の効きは入れていない。量子の効きは、原仮定者の指示(2026-11-29)で、次の段で、計算を合わせるのに必要な範囲で入れる(この段の数は、入れる前の、古典の式の数)';
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);
const fx = (k) => (x) => (x === null || x === undefined) ? '—' : nz(x.toFixed(k));
const f1 = fx(1), f2 = fx(2), f3 = fx(3), f4 = fx(4), f5 = fx(5);
const sg = (x, f) => (x === null || x === undefined) ? '—' : (x >= 0 ? '+' : '−') + f(Math.abs(x));
const pc = (x) => sg(100 * x, f1) + '%';
const GN = Object.freeze({ M: 'ヘリウム', H: '通常の水素', He: 'ヘリウム', H2: '通常の水素' });
const kindOf = (g) => (g === 'He' || g === 'M' ? 'M' : 'H');

/** 表(正本 J から) */
export function tablesOf(J) {
  const T = {}, D = J.decl, M = J.main;
  const fit = (k, nu) => J.fits.find((f) => f.kind === k && f.nu === nu), eta = (nu) => J.eta.find((q) => q.nu === nu), Bo = (k, nu) => J.B.find((b) => b.kind === k && b.nu === nu);
  T.place = ['| 気体 | 力の形(同じ種の原子の対) | 主の数の組(冪 12) | 的(cm³/mol —— 与えられた値・文献の値・未照合) | 300 K の正面の折り返し |', '|---|---|---|---|---|']
    .concat(['M', 'H'].map((k) => `| ${GN[k]} | ${k === 'M' ? '単原子' : '長さを固定した一対(端の原子どうし 4 つの対の和)'}・u(r) = E (1/r)^12 − E r_c^{−12} − ε (1/r − 1/r_c)・r_c ${D.rc} | E ${M[k].E}・ε ${M[k].eps} | ${D.targets[k].map(([K, b]) => 'B(' + K + ' K) ' + b).join('・')} | ${f5(fit(k, 12).rT300)} |`)).join('\n');
  T.fit = ['| 気体 | 冪 | E | ε(探索の物差しの値の倍) | 300 K の正面の折り返し | 的の残り(cm³/mol) | 標本の誤差(的の温度) | 解けたか |', '|---|---|---|---|---|---|---|---|']
    .concat(J.fits.map((f) => `| ${GN[f.kind]} | ${f.nu}${f.nu === D.nuMain ? '(主)' : '(並べる列)'} | ${f.E.toPrecision(10)} | ${f.eps.toPrecision(10)}(${f3(f.epsRatio)}) | ${f5(f.rT300)} | ${f.targets.map((t) => (t.resid === 0 ? '< 1e-9' : t.resid.toExponential(1))).join('・')} | ${f.kind === 'M' ? '0(乱数なし)' : f.targets.map((t) => '± ' + f3(t.err)).join('・')} | ${f.status === 'ok' && f.onEdge === false ? '範囲の内' : '範囲の外か解なし'} |`)).join('\n');
  const gi = (K) => J.givenValues.etaM.v[J.givenValues.etaM.K.indexOf(K)];
  T.eta = ['| 見る所(ヘリウム) | 冪 10 | 冪 11 | 冪 12(主) | 与えられた値(文献の値・未照合 —— 計算値) |', '|---|---|---|---|---|']
    .concat(D.eta.TK.map((K) => `| 粘性 ${K} K(μPa·s) | ${D.nuList.map((nu) => { const p = eta(nu).pts.find((q) => q.K === K); return f2(p.eta) + ' ± ' + f2(p.err) + '(' + pc(p.eta / gi(K) - 1) + ')'; }).join(' | ')} | ${gi(K)} |`))
    .concat([`| 温度への依り方(4 点の ln η の傾き) | ${D.nuList.map((nu) => f4(eta(nu).slope) + ' ± ' + f4(eta(nu).slopeSe) + '(' + sg(eta(nu).slope - J.givenValues.slope.M, f4) + ')').join(' | ')} | ${f4(J.givenValues.slope.M)} |`,
      `| 自己拡散 × 密度 ÷ 粘性(300 K・種 ${D.eta.rDeSeeds.join('・')} の平均 ± 散り ÷ √${D.eta.rDeSeeds.length}) | ${D.nuList.map((nu) => f3(eta(nu).rDe.mean) + ' ± ' + f3(eta(nu).rDe.se)).join(' | ')} | ${J.givenValues.rDeM.map((q) => q.v).join('/')} |`]).join('\n');
  const BMg = J.givenValues.BM;
  T.BM = ['| 温度(K) | 冪 10 | 冪 11 | 冪 12(主) | 与えられた値 1(計算値) | 与えられた値 2 | 与えられた値 3(音速の測定から) | 冪 12 − 与えられた値 1 |', '|---|---|---|---|---|---|---|---|']
    .concat(D.TBM.map((K, i) => { const g = BMg.rows[K] || [null, null, null], v12 = Bo('M', 12).B[i].B;
      return `| ${K}${K <= D.lowK ? '(古典の式 —— 量子の効きは入れていない)' : ''} | ${D.nuList.map((nu) => f3(Bo('M', nu).B[i].B)).join(' | ')} | ${g.map((x) => (x === null ? '—' : x)).join(' | ')} | ${g[0] === null ? '—' : sg(v12 - g[0], f3)} |`; }))
    .concat([`| ${D.TB223} | ${D.nuList.map((nu) => f3(Bo('M', nu).B223)).join(' | ')} | ${BMg.extra[D.TB223]} | — | — | ${sg(Bo('M', 12).B223 - BMg.extra[D.TB223], f3)} |`,
      `| B が 0 に成る温度(K) | ${D.nuList.map((nu) => f2(Bo('M', nu).Tzero)).join(' | ')} | ${BMg.Tzero}(的) | — | — | — |`]).join('\n');
  const gH = J.givenValues, gtxt = (K) => { const a = []; const m = gH.BHn_meas.rows[K], c = gH.BHn_calc.rows[K], al = gH.BHall.rows[K], p = gH.BHpara.rows[K];
    if (m !== undefined) a.push(m + '(密度の測定から)'); if (c) a.push(c[0] + ' ± ' + c[1] + '(計算値)'); if (al) a.push(al[0] + ' ± ' + al[1] + '(組成を分けない計算値)'); if (p) a.push('パラ水素 ' + p.join('/') + (p.length > 1 ? '(2 通りの表の読み)' : '')); return a.length ? a.join('・') : '—'; };
  T.BH = ['| 温度(K) | 冪 10 | 冪 11 | 冪 12(主)± 標本の誤差 | 与えられた値(文献の値・未照合 —— 種別) |', '|---|---|---|---|---|']
    .concat(D.TBH.map((K, i) => `| ${K} | ${D.nuList.map((nu) => f3(Bo('H', nu).B[i].B)).join(' | ')} ± ${f3(Bo('H', 12).B[i].err)} | ${gtxt(K)} |`))
    .join('\n');
  const bh = (nu, r) => J.BHM.find((q) => q.nu === nu && q.rule === r), allK = D.TBHMmain;
  T.BHM = ['| 温度(K) | 冪 10 ア/イ | 冪 11 ア/イ | 冪 12(主)ア/イ | 与えられた値(文献の値・未照合 —— 計算値) | 与えられた値(測った値から) |', '|---|---|---|---|---|---|']
    .concat(allK.map((K) => { const c = gH.BHM_calc.rows[K], m = gH.BHM_meas.rows[K];
      return `| ${K} | ${D.nuList.map((nu) => { const a = bh(nu, 'a').B.find((q) => q.K === K), b = bh(nu, 'b').B.find((q) => q.K === K); return a ? f2(a.B) + '/' + f2(b.B) : '—'; }).join(' | ')} | ${c ? c[0] + ' ± ' + c[1] : '—'} | ${m === undefined ? '—' : m} |`; })).join('\n');
  return T;
}

/** 探索の走行の記録の表(記録 R から) */
export function recTablesOf(R) {
  const T = {}, rows = R.rows, pick = (set, gas, nu, qty, K) => rows.find((r) => r.set === set && r.gas === gas && r.nu === nu && r.qty === qty && (K === undefined || r.K === K));
  const etaCell = (set, gas, nu, K) => { const r = pick(set, gas, nu, 'eta', K); return r ? f2(r.value) + ' ± ' + f2(r.width) : '—'; };
  const runOf = (r) => `標本 ${r.samples}・種 ${r.seeds.join('・')}`;
  T.recEta = ['| 気体 | 冪 | 粘性 100・200・300・400・500 K(μPa·s) | 温度への依り方(4 点) | 自己拡散 × 密度 ÷ 粘性(300 K・種の平均 ± 散り ÷ √本数) | 種ごと | 置き方 | 口 |', '|---|---|---|---|---|---|---|---|']
    .concat(['He', 'H2'].flatMap((gas) => [10, 11, 12].map((nu) => { const s = pick('refit', gas, nu, 'slope4'), m = pick('refit', gas, nu, 'rDeMean'), per = rows.filter((r) => r.set === 'refit' && r.gas === gas && r.nu === nu && r.qty === 'rDe');
      return `| ${GN[gas]} | ${nu}${nu === 12 ? '(主)' : ''} | ${[100, 200, 300, 400, 500].map((K) => etaCell('refit', gas, nu, K)).join('・')} | ${f4(s.value)} ± ${f4(s.width)} | ${f3(m.value)} ± ${f3(m.width)} | ${per.map((q) => f3(q.value)).join('・')} | ${runOf(m)} | \`${m.mouth.split(' ')[0]}\` の ${m.mouth.split(' ').pop()} |`; }))).join('\n');
  T.recSide = ['| 冪(通常の水素) | 粘性 300 K(μPa·s) | 温度への依り方(4 点) | 自己拡散 × 密度 ÷ 粘性(300 K) | 置き方 |', '|---|---|---|---|---|']
    .concat([6, 9, 18].map((nu) => { const s = pick('refit-H-side', 'H2', nu, 'slope4'), m = pick('refit-H-side', 'H2', nu, 'rDeMean');
      return `| ${nu} | ${etaCell('refit-H-side', 'H2', nu, 300)} | ${s ? f4(s.value) + ' ± ' + f4(s.width) : '数えていない(300 K だけ)'} | ${f3(m.value)} ± ${f3(m.width)} | ${runOf(m)} |`; })).join('\n');
  T.recGrid = ['| 冪(ヘリウム・これまでの的) | E | ε | 温度への依り方(4 点) | 粘性 300 K(μPa·s) | 自己拡散 × 密度 ÷ 粘性(300 K) | 置き方 |', '|---|---|---|---|---|---|---|']
    .concat([6, 9, 12, 18].map((nu) => { const s = pick('old-grid', 'He', nu, 'slope4'), m = pick('old-grid', 'He', nu, 'rDeMean');
      return `| ${nu} | ${f4(s.args.E)} | ${f4(s.args.eps)} | ${f3(s.value)} ± ${f4(s.width)} | ${etaCell('old-grid', 'He', nu, 300)} | ${f3(m.value)} ± ${f3(m.width)} | ${runOf(m)} |`; })).join('\n');
  return T;
}

/** 並べる列: 〔第359便b〕の正本と記録から引ける数(引けない数は「記録なし」) */
export function mirrorOf(J9, R9) {
  const s = (g) => J9 && J9.s ? J9.s.find((r) => r.gas === g && r.col === 'cand' && r.s === 0.5) : null, bo = (g) => R9 ? R9.rows.find((r) => r.qty === 'boyle' && r.gas === g) : null;
  return { He: { slope: s('He'), boyle: bo('He') }, H2: { slope: s('H2'), boyle: bo('H2') } };
}
/** 並びの 1 枚(見る所ごと —— どの列が良い、とは書かない) */
export function lineTable(J, R, J9, R9) {
  const e = (nu) => J.eta.find((q) => q.nu === nu), Bo = (k, nu) => J.B.find((b) => b.kind === k && b.nu === nu), bAt = (k, nu, K) => Bo(k, nu).B.find((q) => q.K === K).B;
  const rec = (gas, nu, qty, K) => R.rows.find((r) => r.set === 'refit' && r.gas === gas && r.nu === nu && r.qty === qty && (K === undefined || r.K === K)), mi = mirrorOf(J9, R9), NO = '記録なし';
  const bhm = (nu, K) => J.BHM.find((q) => q.nu === nu && q.rule === 'a').B.find((q) => q.K === K).B, g = J.givenValues, nus = J.decl.nuList;
  const row = (name, cells, mir, giv) => `| ${name} | ${cells.join(' | ')} | ${mir} | ${giv} |`;
  return ['| 見る所 | 冪 10(並べる列) | 冪 11(並べる列) | 冪 12(主の候補) | 〔第359便b〕の候補の形(スピンの依り方の指数 1/2 —— 正本・記録から) | 与えられた値(文献の値・未照合) |', '|---|---|---|---|---|---|',
    row('ヘリウムの粘性の温度への依り方(器 —— 標本 4000)', nus.map((nu) => f4(e(nu).slope) + ' ± ' + f4(e(nu).slopeSe)), mi.He.slope ? f3(mi.He.slope.slope) : NO, f4(g.slope.M)),
    row('ヘリウムの粘性の温度への依り方(' + REC_NOTE.split('(')[0] + ' —— 標本 2 万)', nus.map((nu) => f4(rec('He', nu, 'slope4').value) + ' ± ' + f4(rec('He', nu, 'slope4').width)), NO, f4(g.slope.M)),
    row('ヘリウムの粘性 300 K(μPa·s・器)', nus.map((nu) => f2(e(nu).pts.find((p) => p.K === 300).eta)), mi.He.slope ? f2(mi.He.slope.eta300) : NO, String(g.etaM.v[2])),
    row('ヘリウムの自己拡散 × 密度 ÷ 粘性 300 K(器 —— 種 3 本)', nus.map((nu) => f3(e(nu).rDe.mean) + ' ± ' + f3(e(nu).rDe.se)), NO, g.rDeM.map((q) => q.v).join('/')),
    row('ヘリウムの押しの外れ 100 K(cm³/mol)', nus.map((nu) => f3(bAt('M', nu, 100))), NO, String(g.BM.rows[100][0])),
    row('ヘリウムの押しの外れ 300 K(cm³/mol)', nus.map((nu) => f3(bAt('M', nu, 300))), mi.He.slope ? f2(mi.He.slope.B300) + ' ± ' + f2(mi.He.slope.B300err) : NO, String(g.BM.rows[300][0])),
    row('ヘリウムの押しの外れ 500 K(cm³/mol)', nus.map((nu) => f3(bAt('M', nu, 500))), NO, String(g.BM.rows[500][0])),
    row('ヘリウムの押しの外れ 20 K(古典の式)', nus.map((nu) => f3(bAt('M', nu, 20))), NO, g.BM.rows[20].filter((x) => x !== null).join('/')),
    row('通常の水素の粘性の温度への依り方(' + REC_NOTE.split('(')[0] + ')', nus.map((nu) => f4(rec('H2', nu, 'slope4').value) + ' ± ' + f4(rec('H2', nu, 'slope4').width)), mi.H2.slope ? f3(mi.H2.slope.slope) : NO, f4(g.slope.H)),
    row('通常の水素の粘性 300 K(μPa·s・' + REC_NOTE.split('(')[0] + ')', nus.map((nu) => f2(rec('H2', nu, 'eta', 300).value)), mi.H2.slope ? f2(mi.H2.slope.eta300) : NO, String(g.etaH.v[2])),
    row('通常の水素の自己拡散 × 密度 ÷ 粘性 300 K(' + REC_NOTE.split('(')[0] + ')', nus.map((nu) => f3(rec('H2', nu, 'rDeMean').value) + ' ± ' + f3(rec('H2', nu, 'rDeMean').width)), NO, g.rDeH.v + '(当てはめの範囲の外への外挿の値)'),
    row('通常の水素の押しの外れ 50 K(cm³/mol)', nus.map((nu) => f2(bAt('H', nu, 50))), NO, g.BHn_calc.rows[50][0] + ' ± ' + g.BHn_calc.rows[50][1] + '(計算値)'),
    row('通常の水素の押しの外れ 300 K(cm³/mol)', nus.map((nu) => f2(bAt('H', nu, 300))), mi.H2.slope ? f2(mi.H2.slope.B300) + ' ± ' + f2(mi.H2.slope.B300err) : NO, g.BHall.rows[300][0] + ' ± ' + g.BHall.rows[300][1] + '(組成を分けない計算値)'),
    row('通常の水素の押しの外れ 500 K(cm³/mol)', nus.map((nu) => f2(bAt('H', nu, 500))), NO, g.BHall.rows[500][0] + ' ± ' + g.BHall.rows[500][1] + '(組成を分けない計算値)'),
    row('違う種の対 300 K(置き方 ア・cm³/mol)', nus.map((nu) => f2(bhm(nu, 300))), NO, g.BHM_calc.rows[300][0] + ' ± ' + g.BHM_calc.rows[300][1] + '(計算値)'),
    row('違う種の対 100 K(置き方 ア)', nus.map((nu) => f2(bhm(nu, 100))), NO, g.BHM_calc.rows[100][0] + ' ± ' + g.BHM_calc.rows[100][1] + '(計算値)'),
  ].join('\n');
}

/** 残る弱い所(隠さない) */
export function weakTable(J, R) {
  const rec = (gas, nu, qty, K) => R.rows.find((r) => r.set === 'refit' && r.gas === gas && r.nu === nu && r.qty === qty && (K === undefined || r.K === K)), g = J.givenValues;
  const bhm = (K) => J.BHM.find((q) => q.nu === 12 && q.rule === 'a').B.find((q) => q.K === K).B, bM = (K) => J.B.find((b) => b.kind === 'M' && b.nu === 12).B.find((q) => q.K === K).B;
  return ['| 弱い所(冪 12) | 数 | 出どころ |', '|---|---|---|',
    `| 粘性が、与えられた値より高い(300 K) | ヘリウム ${pc(rec('He', 12, 'eta', 300).value / g.etaM.v[2] - 1)}・通常の水素 ${pc(rec('H2', 12, 'eta', 300).value / g.etaH.v[2] - 1)} | ${REC_NOTE.split('(')[0]}(標本 2 万・1.2 万・種 41) |`,
    `| 通常の水素の粘性の温度への依り方が低い | ${f4(rec('H2', 12, 'slope4').value)}(与えられた値 ${g.slope.H} —— 差 ${sg(rec('H2', 12, 'slope4').value - g.slope.H, f3)}) | ${REC_NOTE.split('(')[0]} |`,
    `| ヘリウムの自己拡散 × 密度 ÷ 粘性は、2 つの与えられた値の低い側 | ${f3(rec('He', 12, 'rDeMean').value)}(${g.rDeM.map((q) => q.v).join('・')} —— 差 ${g.rDeM.map((q) => sg(rec('He', 12, 'rDeMean').value - q.v, f3)).join('・')}) | ${REC_NOTE.split('(')[0]}(種 5 本) |`,
    `| 違う種の対(ヘリウムと水素)の項が低い・低い温度ほど離れる | 300 K で ${sg(bhm(300) - g.BHM_calc.rows[300][0], f2)}(計算値)・${sg(J.BHM.find((q) => q.nu === 12 && q.rule === 'a').B.find((q) => q.K === 298.2).B - g.BHM_meas.rows[298.2], f2)}(298.2 K の測った値から)・100 K で ${sg(bhm(100) - g.BHM_calc.rows[100][0], f2)}・50 K で ${sg(bhm(50) - g.BHM_calc.rows[50][0], f2)} | 器(置き方 ア) |`,
    `| ヘリウムの低い温度の押しの外れ(古典の式) | 5 K ${sg(bM(5) - g.BM.rows[5][0], f2)}・10 K ${sg(bM(10) - g.BM.rows[10][0], f2)}・20 K ${sg(bM(20) - g.BM.rows[20][0], f2)}(与えられた値 1 との差) | 器 —— ${QUANTUM_NOTE} |`].join('\n');
}

/** ノブの表(6 列) */
export const KNOB_ROWS = Object.freeze([
  ['押し返す力の冪', '主の候補(力の形)の押し返しの硬さを置く(物理化学の側の「柔らかい球」の形)', '12(主)・並べる列 10・11(当て直しの格子)', '粘性の温度への依り方・粘性の高さ・自己拡散 × 密度 ÷ 粘性・低い温度と高い温度の押しの外れ', '的の 2 温度の押しの外れ(当てに使った)・違う種の対の 300 K', '候補'],
  ['違う種の対の置き方', 'ヘリウムと水素の対の強さを、2 つの気体の数から置く(置き方の外の数を足さない)', 'ア 幾何平均(主)・イ 折り返しの算術平均', '—(ア と イ の差は 0.01〜0.03 cm³/mol)', '違う種の対の 300 K の高さ', '対照'],
  ['粘性の標本の数', 'ヘリウムの粘性を器の本体の時間の内に数え直す', '4000(探索の表は 2 万)・種 41・自己拡散は種 3 本', '粘性・傾き・自己拡散の標本の誤差', '当て直しの数・押しの外れ(乱数なし)', '対照'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|'].concat(KNOB_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
}

/** 数の文(正本と記録から) */
export function factsOf(J, R) {
  const Fa = {}, g = J.givenValues, e = (nu) => J.eta.find((q) => q.nu === nu), rec = (set, gas, nu, qty, K) => R.rows.find((r) => r.set === set && r.gas === gas && r.nu === nu && r.qty === qty && (K === undefined || r.K === K));
  const grid = [6, 9, 12, 18].map((nu) => rec('old-grid', 'He', nu, 'slope4').value), s11 = rec('refit', 'He', 11, 'slope4').value, s12 = rec('refit', 'He', 12, 'slope4').value;
  Fa.choice = `冪 12 を選んだ経緯: はじめの的(これまでの的)と、丸めた値の傾き 0.66 を物差しに、ヘリウムの冪の格子 6・9・12・18 の粘性の温度への依り方 ${grid.map(f3).join('・')}(${REC_NOTE})のうち、0.66 にいちばん近い 12 を採った。与えられた値(${f3(g.slope.M)})と、隣の冪まで入れた格子(当て直した的)では、傾きだけなら 11(${sg(s11 - g.slope.M, f3)})が 12(${sg(s12 - g.slope.M, f3)})より近い。粘性の高さ(300〜500 K)とヘリウムの押しの外れ(100〜500 K)は 12 の側 —— 見る所ごとに、近い冪が違う。主の冪は 12 のまま(選び直さない)。`;
  const fM = J.fits.find((f) => f.kind === 'M' && f.nu === 12), fH = J.fits.find((f) => f.kind === 'H' && f.nu === 12);
  Fa.fit = `当て直し: 冪 10・11・12 は、ヘリウム・通常の水素とも範囲の内で解けた(ヘリウムの的の残り ${(() => { const m = J.fits.filter((f) => f.kind === 'M').flatMap((f) => f.targets.map((t) => Math.abs(t.resid))).reduce((a, b) => Math.max(a, b), 0); return m === 0 ? '1e-9 cm³/mol 未満(9 桁に丸めて 0)' : m.toExponential(1) + ' cm³/mol 以下'; })()}・水素の的の残り ${J.fits.filter((f) => f.kind === 'H').flatMap((f) => f.targets.map((t) => Math.abs(t.resid))).reduce((a, b) => Math.max(a, b), 0).toExponential(1)} cm³/mol 以下 —— 標本の誤差 ± ${f3(fH.targets[0].err)}〜${f3(fH.targets[1].err)} の内)。冪 12 の数は、主の数の組(ヘリウム E ${J.main.M.E}・ε ${J.main.M.eps}/通常の水素 E ${J.main.H.E}・ε ${J.main.H.eps})と相対 1e-9 の内(門)。`;
  Fa.eta = `器が数え直したヘリウムの数(標本 4000・種 41 —— 探索の表の標本 2 万より減らした): 粘性の温度への依り方 冪 10・11・12 で ${J.decl.nuList.map((nu) => f4(e(nu).slope) + ' ± ' + f4(e(nu).slopeSe)).join('・')}(与えられた値 ${f4(g.slope.M)})・粘性 300 K ${J.decl.nuList.map((nu) => f2(e(nu).pts.find((p) => p.K === 300).eta)).join('・')} μPa·s(${g.etaM.v[2]})・自己拡散 × 密度 ÷ 粘性 300 K ${J.decl.nuList.map((nu) => f3(e(nu).rDe.mean) + ' ± ' + f3(e(nu).rDe.se)).join('・')}(種 3 本)。`;
  Fa.rec = `${REC_NOTE}(標本 2 万・種 41 ほか): ヘリウムの粘性の温度への依り方 冪 10・11・12 で ${[10, 11, 12].map((nu) => f4(rec('refit', 'He', nu, 'slope4').value)).join('・')}・通常の水素 ${[10, 11, 12].map((nu) => f4(rec('refit', 'H2', nu, 'slope4').value)).join('・')}(与えられた値 ${g.slope.M}・${g.slope.H})。自己拡散 × 密度 ÷ 粘性 300 K は、ヘリウム ${[10, 11, 12].map((nu) => f3(rec('refit', 'He', nu, 'rDeMean').value)).join('・')}・通常の水素 ${[10, 11, 12].map((nu) => f3(rec('refit', 'H2', nu, 'rDeMean').value)).join('・')}(水素の与えられた値 ${g.rDeH.v} は当てはめの範囲の外への外挿の値 —— 並べるだけ)。器が数え直した数ではない。`;
  Fa.split = `書き分け: 当て直し・押しの外れ(ヘリウム・通常の水素)・違う種の対・ヘリウムの粘性と自己拡散は、器が数え直した数(${'tests/out/softgas-360a.json'})。通常の水素の粘性と自己拡散(回転を持つ返し —— 1 本 200 秒を超える)と、標本 2 万の表と、冪 6・9・18 の表は、${REC_NOTE} \`tests/data-w360a-softgasrec.json\`(器は読まない)。`;
  Fa.quantum = QUANTUM_NOTE + '。';
  return Fa;
}

/** 表 6i(PAPER_PLAN の論文 5 —— 正本と記録から) */
export function table6i(J, R) {
  const e = (nu) => J.eta.find((q) => q.nu === nu), rec = (gas, nu, qty, K) => R.rows.find((r) => r.set === 'refit' && r.gas === gas && r.nu === nu && r.qty === qty && (K === undefined || r.K === K)), g = J.givenValues;
  const Bo = (k, nu, K) => J.B.find((b) => b.kind === k && b.nu === nu).B.find((q) => q.K === K).B, bhm = (nu, K) => J.BHM.find((q) => q.nu === nu && q.rule === 'a').B.find((q) => q.K === K).B, nus = J.decl.nuList;
  return ['| 量 | 冪 10 | 冪 11 | 冪 12(主の候補) | 与えられた値(文献の値・未照合) | 出どころ |', '|---|---|---|---|---|---|',
    `| ヘリウムの粘性の温度への依り方 | ${nus.map((nu) => f4(rec('He', nu, 'slope4').value)).join(' | ')} | ${g.slope.M} | ${REC_NOTE.split('(')[0]} |`,
    `| 通常の水素の粘性の温度への依り方 | ${nus.map((nu) => f4(rec('H2', nu, 'slope4').value)).join(' | ')} | ${g.slope.H} | ${REC_NOTE.split('(')[0]} |`,
    `| ヘリウムの粘性 300 K(μPa·s) | ${nus.map((nu) => f2(e(nu).pts.find((p) => p.K === 300).eta)).join(' | ')} | ${g.etaM.v[2]} | 器(標本 4000) |`,
    `| ヘリウムの自己拡散 × 密度 ÷ 粘性 300 K | ${nus.map((nu) => f3(rec('He', nu, 'rDeMean').value)).join(' | ')} | ${g.rDeM.map((q) => q.v).join('/')} | ${REC_NOTE.split('(')[0]} |`,
    `| ヘリウムの押しの外れ 100 K(cm³/mol) | ${nus.map((nu) => f3(Bo('M', nu, 100))).join(' | ')} | ${g.BM.rows[100][0]} | 器 |`,
    `| 通常の水素の押しの外れ 500 K(cm³/mol) | ${nus.map((nu) => f2(Bo('H', nu, 500))).join(' | ')} | ${g.BHall.rows[500][0]} | 器 |`,
    `| 違う種の対 300 K(置き方 ア・cm³/mol) | ${nus.map((nu) => f2(bhm(nu, 300))).join(' | ')} | ${g.BHM_calc.rows[300][0]}(計算値) | 器 |`].join('\n');
}
