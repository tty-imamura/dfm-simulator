// 第361便a(統括の検証項目 R540): 気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表の文書の lib。
//   原文・表・数の文・表 6l・節の全文を、正本 2 本(この段と〔第360便e〕)と探索の走行の記録 2 本(この段と〔第360便e〕)から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w361a-r96hedoc-1';

/** 原文(言葉を変えずに引く —— ORIGINAL_SRC の lib の頭の注に在る字) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の回答(2026-11-28)', 'アプリは、計算が合うものを採用する']),
  Object.freeze(['原仮定者の文(2026-11-29)', '量子の効きを、計算を合わせるのに必要な範囲で入れる']),
  Object.freeze(['原仮定者の回答(2026-11-30)', '主の候補は替えない。改めて検討する']),
]);
export const ORIGINAL_SRC = Object.freeze(['tests/lib-w358an-vdw.mjs', 'tests/lib-w358av-line.mjs', 'tests/lib-w361a-r96he.mjs', 'tests/lib-w361a-r96he.mjs']);
export const READINGS = Object.freeze([
  '力の形は、物理化学の側の形に着地させる —— 押し返し 9 乗 + 引き合い 6 乗は、物理化学の側の形で、形そのものに、仮説に固有の所は無い。「引きずり = 圧力」は、押し返す力の出どころの読み、という位置のまま',
  '物差しは「計算の数」。9 乗 + 6 乗の列・主の候補・押し返し 12 乗 + 引き合い 6 乗の、与えられた値(文献の値・未照合)との差を、見る所ごとに、そのまま並べる',
  '量子の効きは、物理化学の側の決まった補正(入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。ヘリウムの低い温度は、位相のずれの和を、この表の代表の列に置く',
  '主の候補は、押し返し 12 乗 + これまでの引き合い(〔第360便a〕〔第360便b〕〔第360便e〕)のまま。押し返し 9 乗 + 引き合い 6 乗は、並べる列 —— この節の表は、並べる列の表',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}
export const ANSWER_NOTE = '原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」—— 主の候補は、押し返し 12 乗 + これまでの引き合いのまま。押し返し 9 乗 + 引き合い 6 乗は、並べる列';
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const REC = '探索の走行の記録';
export const EDGE_NOTE = '冪 9 は、格子 {9・10・11・12} の端 —— 格子の外(9 より下)は数えていない';
export const NO_RANK = 'どの列が良い、とは書かない —— 列をまとめる 1 つの点数を作らない';
export const COLS = Object.freeze(['並べる列(押し返し 9 乗 + 引き合い 6 乗)', '主の候補(押し返し 12 乗 + これまでの引き合い —— 〔第360便e〕の数)', '押し返し 12 乗 + 引き合い 6 乗']);

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);
const fx = (k) => (x) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : nz(x.toFixed(k));
const f2 = fx(2), f3 = fx(3), f4 = fx(4);
const sg = (x, f) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : (x >= 0 ? '+' : '−') + f(Math.abs(x));
const pc = (x, k = 2) => sg(100 * x, fx(k)) + '%';
const ex = (x, k = 1) => (x === 0 ? '0' : (x < 0 ? '−' : '') + Math.abs(x).toExponential(k).replace('e+', 'e'));
const ge = (x) => (x >= 0.001 ? String(x) : x.toExponential(0));
const rv = (R) => (set, qty, K) => { const r = R.rows.find((x) => x.set === set && x.qty === qty && (K === undefined || JSON.stringify(x.K) === JSON.stringify(K))); return r ? r.value : null; };
export const GRID_NU = Object.freeze([9, 10, 11, 12]);
/** ヘリウムの B の与えられた値(値 1 —— 無い温度は値 2) */
const gB = (G, K) => { const r = G.BM.rows[K]; return r[0] !== null ? [r[0], ''] : [r[1], '(値 2)']; };
export const BK = Object.freeze([5, 10, 15, 20, 23, 24, 100, 200, 300, 400, 500]);
export const EK = Object.freeze([100, 200, 300, 400, 500]);

/** 冪を選ぶ規則(走行の前に固定 —— lib の pickNu と同じ決め): 傾きと与えられた値の差の大きさが最も小さい冪 */
export function pickOf(R, kind, given) {
  const v = rv(R); let best = null;
  for (const nu of GRID_NU) { const s = v('GRID-' + kind + '-nu' + nu, 'slope4', [100, 200, 300, 500]); if (s === null) continue; const d = Math.abs(s - given); if (best === null || d < best.d) best = { nu, s, d }; }
  return Object.assign(best, { edge: best.nu === GRID_NU[0] || best.nu === GRID_NU[GRID_NU.length - 1] });
}
/** 3 つの列の数(9 乗 + 6 乗の列 = 器の正本・主の候補 = 〔第360便e〕の正本と記録・押し返し 12 乗 + 引き合い 6 乗 = この段の記録) */
export function colsOf(J, R, J0, R0) {
  const v = rv(R), v0 = rv(R0), all = J.lo.rows.concat(J.hi.rows);
  const main = { B: (K) => { const r = all.find((x) => x.K === K); return r ? r.phase : null; }, eta: (K) => J.eta.rows.find((p) => p.K === K).eta, slope: J.eta.slope, rDe: J.eta.rDe.v, src: '器(tests/out/r96he-361a.json)' };
  const old = { B: (K) => { const r = J0.BM.q.find((x) => x.K === K); return r ? (r.phase === null ? r.exp12 : r.phase) : null; }, eta: (K) => { const p = J0.eta.pts.find((x) => x.K === K); return p ? p.eta : v0('ETA-q', 'etaQ', K); }, slope: v0('ETA-q', 'slope4-Q', [100, 200, 300, 500]), rDe: J0.eta.rDe.v, src: '〔第360便e〕の正本 tests/out/softgasq-360e.json(B・粘性 100・300・500 K・自己拡散)と、その' + REC + ' tests/data-w360e-softgasqrec.json(粘性 200・400 K・4 点の傾き)' };
  const s12 = { B: (K) => v('GRID-r6-nu12', 'Bphase', K), eta: (K) => v('GRID-r6-nu12', 'eta', K), slope: v('GRID-r6-nu12', 'slope4', [100, 200, 300, 500]), rDe: v('GRID-r6-nu12', 'rDe', 300), src: REC + '(この段 —— tests/data-w361a-r96herec.json)' };
  return [main, old, s12];
}

/** 表(正本 J・記録 R・〔第360便e〕の正本 J0 と記録 R0 から) */
export function tablesOf(J, R, J0, R0) {
  const T = {}, D = J.decl, G = J.givenValues, v = rv(R), Z = J.pure.scenes, pass = (b) => (b ? '通る' : '通らない'), zr = (q, a) => R.rows.find((r) => r.set === 'zero' && r.qty === q && (a === undefined || Object.entries(a).every(([k, x]) => r.args[k] === x)));
  // 表 0 零試験(器と、探索の走行の記録の回 —— 通らなかった回も)
  const zB0 = zr('zB-prevLibE0'), zBm = zr('zB-matchE0'), z4a = zr('z4-dMatch50', { mouth: 'boundMatch' }), z4b = zr('z4-dMatch50', { mouth: 'boundMatch2' });
  T.zero = ['| 試験 | 器の数 | ' + REC + 'の数 | 門 | 判定(器) |', '|---|---|---|---|---|',
    `| z1 これまでの形(〔第360便e〕の数の組)を、この段の口に渡す —— 〔第360便e〕の lib の同じ入力の数と同じ(展開の列 12 温度 × 4・位相 ${Z.z1.nPh}・位相のずれの和・量子の断面積) | 相対の差の最大 ${ex(Math.max(Z.z1.dExp, Z.z1.dPh, Z.z1.dB, Z.z1.dQ))} | 形の口にこれまでの形を渡す: 相対 ${ex(zr('z1-prevForm-max').value)} | 相対 ≤ ${ge(D.zero.z1)} | ${pass(Z.z1.ok)} |`,
    `| z1b 束縛の状態の数え方の違い(これまでの形・l 0 —— この段の口と、〔第360便e〕の口) | ${f3(Z.z1b.mine[0] * 1e4)}e-4 対 ${f3(Z.z1b.theirs[0] * 1e4)}e-4 τ(比 ${f4(Z.z1b.ratio)})・B(23.2 K)の束縛の項の差 ${ex(Z.z1b.dB23, 2)} cm³/mol | 遠い端を伸ばして収まった数 ${f3(zBm.value * 1e4)}e-4 τ・〔第360便e〕の口の数(遠い端 R + 30)${f3(zB0.value * 1e4)}e-4 τ(**浅い側 —— 探索の零試験の門 1e-5 の外**) | 差の大きさ ≤ ${ge(D.zero.z1b)} cm³/mol | ${pass(Z.z1b.ok)} |`,
    `| z2 古典の B: 数の積分 + 尾(R_m 5・6・8)= 閉じた級数(9 乗 + 6 乗の列の数の組・5 温度) | 相対 ${ex(Z.z2.max)} | 冪 10・11 の同じ試し: 相対 ${ex(zr('z2N-max').value)} | 相対 ≤ ${ge(D.zero.z2)} | ${pass(Z.z2.ok)} |`,
    `| z3 古典の極限: 区別できる粒の量子の Q⁽²⁾ ÷ 古典の χ の積分 − 1(ħ を 1・1/2・1/4 倍・E 10 τ) | ${Z.zK.rows.map((r) => pc(r.r2, 3)).join('・')}(9 乗 + 6 乗の列の数の組) | ${[1, 0.5, 0.25].map((s) => pc(zr('zK-r2', { s }).value, 3)).join('・')}(押し返し 12 乗 + 引き合い 6 乗) | ħ 1/4 で ≤ ${100 * D.zero.zK}% | ${pass(Z.zK.ok)} |`,
    `| zBd 束縛の状態の口(boundMatch2)= 探索の B の列の数え方(9 乗 + 6 乗の列の数の組・偶の l 0・2・4) | 状態 ${Z.zBd.mine.map((x) => x.length).join('・')}・l 0 ${f3(Z.zBd.mine[0][0] * 1000)} mK・相対の差 ${ex(Z.zBd.max)} | 前の口(boundMatch)は、球に均した水素の形の深い状態を落として、B が 50 K で ${sg(z4a.value, f2)} cm³/mol ずれた(**通らなかった回**)→ boundMatch2 で ${ex(z4b.value)} | 状態の数が同じ・相対 ≤ ${ge(D.zero.zBd)} | ${pass(Z.zBd.ok)} |`,
    `| z4 9 乗 + 6 乗の列の数の組を入れたときの、的の残り(293.153 K は展開 1 次 + 2 次・23.2 K は位相のずれの和〔束縛の項を足す〕) | ${J.fit.residRaw.map((x) => ex(x, 2)).join('・')} cm³/mol | 当ての残り ${[293.153, 23.2].map((K) => ex(v('GRID-r6-nu9', 'fitResid', K), 2)).join('・')}(${v('GRID-r6-nu9', 'fitSteps')} 歩) | 2 つとも ≤ ${ge(D.fitTol)} cm³/mol(探索の当ての止まりの規則) | ${pass(J.gates.fit)} |`,
    `| 2 つの道の差(位相のずれの和 − 展開 1 次 + 2 次)200・300・400・500 K | ${J.zHT.map((q) => sg(q.d, (x) => x.toFixed(5))).join('・')} cm³/mol | — | ≤ ${D.zHT.gate} cm³/mol | ${pass(J.gates.zHT)} |`].join('\n');
  // 表 grid 冪を選ぶ規則の格子(記録)
  const row = (kind, nu) => { const s = 'GRID-' + kind + '-nu' + nu, dB = (K) => sg(v(s, 'Bphase', K) - G.BM.rows[K][0], f2), dE = (K) => pc(v(s, 'eta', K) / G.etaM.v[G.etaM.K.indexOf(K)] - 1, 2), sl = v(s, 'slope4', [100, 200, 300, 500]);
    const p = pickOf(R, kind, G.slope.M), mk = p.nu === nu ? (p.edge ? ' **(規則で選んだ冪 —— 格子の端)**' : ' **(規則で選んだ冪)**') : '';
    return `| ${kind === 'r6' ? '引き合い 6 乗' : 'これまでの引き合い'}・押し返し ${nu} 乗${mk} | ${v(s, 'fitE')}・${v(s, 'fitC')} | ${[5, 10, 20, 100, 300, 500].map(dB).join('・')} | ${EK.map(dE).join('・')} | ${f4(sl)}(${sg(sl - G.slope.M, f4)}) | ${f4(v(s, 'rDe', 300))} |`; };
  T.grid = ['| 引き合い・押し返しの冪 | E・C(これまでの引き合いは E・ε) | B の差 5・10・20・100・300・500 K(cm³/mol) | 粘性の差 100・200・300・400・500 K | 傾き(4 点 —— 与えられた値との差) | 自己拡散 × 密度 ÷ 粘性 300 K |', '|---|---|---|---|---|---|']
    .concat(['r6', 'old'].flatMap((kind) => GRID_NU.map((nu) => row(kind, nu))))
    .concat([`| 与えられた値(文献の値・未照合) | — | ${[5, 10, 20, 100, 300, 500].map((K) => G.BM.rows[K][0]).join('・')} | ${EK.map((K) => G.etaM.v[G.etaM.K.indexOf(K)]).join('・')} | ${G.slope.M} | ${G.rDeM.map((q) => q.v).join('・')} |`]).join('\n');
  // 表 main 3 つの列の表(3 つの列 —— 差 = 数えた数 − 与えられた値)
  const C = colsOf(J, R, J0, R0), cell = (x, g, f, rel) => (x === null || x === undefined) ? '数えていない' : `${f(x)}(${rel ? pc(x / g - 1) : sg(x - g, f)})`;
  T.mainB = ['| 温度(K) | ' + COLS.join(' | ') + ' | 与えられた値(文献の値・未照合 —— 値 1〔計算値〕・15 K だけ値 2) |', '|---|---|---|---|---|']
    .concat(BK.map((K) => { const [g, lab] = gB(G, K); return `| ${K} | ${C.map((c) => cell(c.B(K), g, f3, false)).join(' | ')} | ${g}${lab} |`; })).join('\n');
  T.mainEta = ['| 量 | ' + COLS.join(' | ') + ' | 与えられた値(文献の値・未照合) |', '|---|---|---|---|---|']
    .concat(EK.map((K) => { const g = G.etaM.v[G.etaM.K.indexOf(K)]; return `| 粘性 ${K} K(μPa·s) | ${C.map((c) => cell(c.eta(K), g, f3, true)).join(' | ')} | ${g} |`; }))
    .concat([`| 粘性の温度への依り方(4 点の ln η の傾き) | ${C.map((c) => cell(c.slope, G.slope.M, f4, false)).join(' | ')} | ${G.slope.M} |`,
      `| 自己拡散 × 密度 ÷ 粘性 300 K | ${C.map((c) => `${f4(c.rDe)}(${G.rDeM.map((q) => sg(c.rDe - q.v, f3)).join('/')})`).join(' | ')} | ${G.rDeM.map((q) => q.v).join('/')} |`]).join('\n');
  T.src = ['| 列 | 出どころ |', '|---|---|'].concat(COLS.map((nm, k) => `| ${nm} | ${C[k].src} |`)).join('\n');
  // 表 he 9 乗 + 6 乗の列の押しの外れの中身(器)
  T.he = ['| 温度(K) | 古典(閉じた級数) | 展開の 1 次 | 展開の 2 次 | \\|2 次 ÷ 1 次\\| | 展開 1 次 + 2 次 | **位相のずれの和**(束縛の項を足す) | 同・足さない |', '|---|---|---|---|---|---|---|---|']
    .concat(J.lo.rows.concat(J.hi.rows).map((r) => `| ${r.K} | ${f3(r.series)} | ${sg(r.q1, f3)} | ${sg(r.q2, f3)} | ${f2(r.ratio21)} | ${f3(r.exp12)} | **${f3(r.phase)}** | ${f3(r.phaseNoBound)} |`)).join('\n');
  return T;
}

/** 残る所(隠さない —— 訳は、数えていない) */
export function remainTable(J, R) {
  const G = J.givenValues, all = J.lo.rows.concat(J.hi.rows), d = (K) => all.find((r) => r.K === K).phase - gB(G, K)[0], e = (K) => J.eta.rows.find((p) => p.K === K).eta / G.etaM.v[G.etaM.K.indexOf(K)] - 1;
  return ['| 残る所(9 乗 + 6 乗の列・量子の効きを入れて当てた数) | 数 | 出どころ |', '|---|---|---|',
    `| ヘリウムの低い温度の押しの外れが低い | 5 K ${sg(d(5), f2)}・10 K ${sg(d(10), f2)}・15 K ${sg(d(15), f2)}(15 K は与えられた値 2 との差)・20 K ${sg(d(20), f2)} cm³/mol | 器(位相のずれの和) |`,
    `| ヘリウムの粘性が、200〜500 K で与えられた値より高い | ${[200, 300, 400, 500].map((K) => K + ' K ' + pc(e(K))).join('・')}(100 K は ${pc(e(100))}) | 器(量子の断面積) |`,
    `| 粘性の温度への依り方が、与えられた値より高い | ${f4(J.eta.slope)}(${sg(J.eta.slope - G.slope.M, f4)}) | 器 |`,
    `| 自己拡散 × 密度 ÷ 粘性は、2 つの与えられた値の低い側 | ${f4(J.eta.rDe.v)}(${G.rDeM.map((q) => q.v + ' と ' + sg(J.eta.rDe.v - q.v, f3)).join('・')}) | 器 |`,
    `| 冪 9 は格子の端 | ${EDGE_NOTE} | ${REC} |`].join('\n');
}

/** ノブの表(6 列) */
export const KNOB_ROWS = Object.freeze([
  ['押し返しの冪(引き合い 6 乗の側)', 'ヘリウムの粘性の温度への依り方を、走行の前に固定した規則で選ぶ', '格子 {9・10・11・12}(既定 9 —— 規則で選んだ冪・格子の端)', '傾き 0.6442 → 0.6803(12 → 9)・5 K の押しの外れ +3.11 → −5.48・500 K +0.30 → +0.02', '300 K の押しの外れ(4 点とも +0.03〜+0.05)', '候補'],
  ['引き合いの形', '物理化学の側の形に着地させる(押し返し 9 乗 + 引き合い 6 乗)', '6 乗(並べる列 —— この節)/これまでの引き合い(主の候補 —— 〔第360便e〕)', '5 K の押しの外れ −15.67 → −5.48・粘性 300 K +2.84% → +1.00%', '300 K の押しの外れ(+0.03 と +0.03)', '候補'],
  ['低い温度の表の k の上の端', '器の本体の時間の内に数え直す', '23.2 K の端(的の残りと共有 —— 探索の B の列は 50 K の端)', '位相のずれの和の相対の差 ≤ 7.5e-10(探索の数と)', '展開の列・粘性・傾き・的の残り(bit で同じ)', '対照'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|'].concat(KNOB_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
}

/** 数の文(正本と記録から) */
export function factsOf(J, R, J0, R0) {
  const Fa = {}, D = J.decl, G = J.givenValues, v = rv(R), Z = J.pure.scenes, pR = pickOf(R, 'r6', G.slope.M), pO = pickOf(R, 'old', G.slope.M), all = J.lo.rows.concat(J.hi.rows), C = colsOf(J, R, J0, R0);
  Fa.what = `${ANSWER_NOTE}。並べる列の形: 引き合いを、距離の 6 乗に反比例する形(切らない)に、押し返しの冪を、走行の前に固定した規則で 9 に。同じ種の原子の対に u(r) = E (1/r)^9 − C (1/r)^6 —— 物理化学の側の形で、形そのものに、仮説に固有の所は無い。当てる数は、気体ごとに 2 つ(E・C)・的は、これまでと同じ 2 つ(ヘリウム: B(293.153 K) 11.863・B(23.2 K) 0)。9 乗 + 6 乗の列の数の組(量子の効きを入れて当てた数): E ${J.main.E}・C ${J.main.C}(深さ ${f3(J.depth.uminK)} K・底の距離 ${f4(J.depth.rmin)})。`;
  Fa.rule = `冪を選ぶ規則(走行の前に固定): ${D.rule.what}(与えられた値 ${G.slope.M})を、格子 {${GRID_NU.join('・')}} から選ぶ。引き合い 6 乗の側は 冪 ${pR.nu}(${f4(pR.s)}・差 ${sg(pR.s - G.slope.M, f4)})—— ${EDGE_NOTE}(傾きは冪 12 → 9 で ${[12, 11, 10, 9].map((nu) => f4(v('GRID-r6-nu' + nu, 'slope4', [100, 200, 300, 500]))).join('・')} と上がり、与えられた値を 9 と 10 の間でまたぐ)。これまでの引き合いの側は 冪 ${pO.nu}(${f4(pO.s)}・差 ${sg(pO.s - G.slope.M, f4)}${pO.edge ? ' —— こちらも格子の端〔上の端〕' : ''})。格子の 8 点は、${REC}(器は、9 乗 + 6 乗の列の点だけを数え直す)。`;
  Fa.fit = `9 乗 + 6 乗の列の数の組を入れたときの的の残り(解き直さない): 293.153 K ${ex(J.fit.residRaw[0], 2)}・23.2 K ${ex(J.fit.residRaw[1], 2)} cm³/mol(門 ${ge(D.fitTol)} —— 探索の当ての止まりの規則)。束縛の状態: l 0 に浅い状態が 1 つ(${f3(J.lo.bound[0].EK[0] * 1000)} mK —— 器。boundMatch2 の口で数え、探索の B の列の数え方と同じ数)。23.2 K の B は、束縛の項を足さないと ${ex(J.fit.noBound23, 2)} cm³/mol。`;
  Fa.two = `2 つの道(展開 1 次 + 2 次と、位相のずれの和)の差は、200〜500 K で ${J.zHT.map((q) => sg(q.d, (x) => x.toFixed(5))).join('・')} cm³/mol(門 ${D.zHT.gate})。低い温度では、展開の 2 次 ÷ 1 次の大きさが 5〜24 K で ${J.lo.rows.map((r) => f2(r.ratio21)).join('・')} —— 展開は使えない大きさに成るので、低い温度の量子の列は、位相のずれの和を、この表の代表の列に置いた。`;
  { const d = (c, K) => c.B(K) - G.BM.rows[K][0];
    Fa.cols = `3 つの列の差(数えた数 − 与えられた値): 押しの外れ 5 K ${C.map((c) => sg(d(c, 5), f2)).join('/')}・10 K ${C.map((c) => sg(d(c, 10), f2)).join('/')}・100 K ${C.map((c) => sg(d(c, 100), f2)).join('/')}・500 K ${C.map((c) => sg(d(c, 500), f2)).join('/')}(9 乗 + 6 乗の列/主の候補/押し返し 12 乗 + 引き合い 6 乗)。粘性の傾き ${C.map((c) => f4(c.slope)).join('/')}(与えられた値 ${G.slope.M})・自己拡散 × 密度 ÷ 粘性 300 K ${C.map((c) => f4(c.rDe)).join('/')}。${NO_RANK}。`; }
  { const rows = [], gE = (K) => G.etaM.v[G.etaM.K.indexOf(K)], [c9, c12] = C;
    for (const K of BK) { const g = gB(G, K)[0]; rows.push(['B ' + K + ' K', Math.abs(c9.B(K) - g), Math.abs(c12.B(K) - g)]); }
    for (const K of EK) rows.push(['粘性 ' + K + ' K', Math.abs(c9.eta(K) / gE(K) - 1), Math.abs(c12.eta(K) / gE(K) - 1)]);
    rows.push(['傾き', Math.abs(c9.slope - G.slope.M), Math.abs(c12.slope - G.slope.M)]);
    for (const q of G.rDeM) rows.push(['自己拡散 × 密度 ÷ 粘性(' + q.v + ' と)', Math.abs(c9.rDe - q.v), Math.abs(c12.rDe - q.v)]);
    const near = rows.filter((r) => r[1] < r[2]).map((r) => r[0]), far = rows.filter((r) => r[1] > r[2]).map((r) => r[0]), same = rows.filter((r) => r[1] === r[2]).map((r) => r[0]);
    Fa.near = `見る所ごとに(与えられた値との差の大きさで比べる —— ${rows.length} 行): 並べる列(9 乗 + 6 乗)の方が近い行 ${near.length}(${near.join('・')})・遠い行 ${far.length}(${far.join('・') || 'なし'})${same.length ? '・同じ行 ' + same.length + '(' + same.join('・') + ')' : ''}。主の候補と比べた数え方で、${NO_RANK}。`; }
  { const s = 'GRID-r6-nu9', rl = (a, b) => (a === b ? 0 : Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b))), mx = (f) => Math.max(...all.map((r) => rl(f(r), v(s, f.q, r.K)))), ph = Object.assign((r) => r.phase, { q: 'Bphase' }), e12 = Object.assign((r) => r.exp12, { q: 'Bexp12' }), cl = Object.assign((r) => r.cl, { q: 'Bcl' });
    const dEta = Math.max(...J.eta.rows.map((p) => rl(p.eta, v(s, 'eta', p.K)))), dSl = rl(J.eta.slope, v(s, 'slope4', [100, 200, 300, 500])), dRes = Math.max(...[293.153, 23.2].map((K, i) => rl(J.fit.residRaw[i], v(s, 'fitResid', K)))), dR = rl(J.eta.rDe.v, v(s, 'rDe', 300)), lo = J.lo.rows.map((r) => r.K), dPhHi = Math.max(...J.hi.rows.map((r) => rl(r.phase, v(s, 'Bphase', r.K))));
    Fa.recheck = `器の数え直しと、${REC}(探索の数)の相対の差: 押しの外れの古典 ${ex(mx(cl))}・展開 1 次 + 2 次 ${ex(mx(e12))}・位相のずれの和 ${ex(mx(ph))}(高い温度 ${ex(dPhHi)} —— 低い温度 ${lo[0]}〜${lo[lo.length - 1]} K は、表の k の上の端を 23.2 K の端〔的の残りと共有〕に替えた分)・粘性 5 温度 ${ex(dEta)}・4 点の傾き ${ex(dSl)}・的の残り ${ex(dRes)}・自己拡散 × 密度 ÷ 粘性 ${ex(dR)}(奇の l の表を 300 K の端までにした分)。`; }
  Fa.split = `9 乗 + 6 乗の列の押しの外れ 11 温度・的の残り 2 つ・2 つの道の差・粘性 5 温度・傾き・自己拡散 × 密度 ÷ 粘性 300 K・零試験 5 は、器が数え直した数(tests/out/r96he-361a.json)。冪を選ぶ規則の格子の 8 点(9 乗 + 6 乗の列の点も、当ての歩と残りは記録から)・押し返し 12 乗 + 引き合い 6 乗の列・零試験の探索の回は、${REC_NOTE} \`tests/data-w361a-r96herec.json\`(器は読まない)。主の候補の列は、〔第360便e〕の正本と記録から引いた(数え直していない)。水素と、違う種の対・箱は、この節では扱わない(箱は回さない)。`;
  return Fa;
}

/** 表 6l(PAPER_PLAN の論文 5) */
export function table6l(J, R, J0, R0) {
  const G = J.givenValues, C = colsOf(J, R, J0, R0), d = (c, K) => sg(c.B(K) - G.BM.rows[K][0], f2), e = (c, K) => pc(c.eta(K) / G.etaM.v[G.etaM.K.indexOf(K)] - 1, 2);
  return ['| 量(差 = 数えた数 − 与えられた値) | ' + COLS.join(' | ') + ' | 与えられた値(文献の値・未照合) |', '|---|---|---|---|---|',
    ...[5, 10, 20, 100, 300, 500].map((K) => `| ヘリウムの B ${K} K の差(cm³/mol) | ${C.map((c) => d(c, K)).join(' | ')} | ${G.BM.rows[K][0]} |`),
    `| ヘリウムの粘性の差 100・300・500 K | ${C.map((c) => [100, 300, 500].map((K) => e(c, K)).join('・')).join(' | ')} | ${[100, 300, 500].map((K) => G.etaM.v[G.etaM.K.indexOf(K)]).join('・')} μPa·s |`,
    `| 粘性の温度への依り方(4 点) | ${C.map((c) => f4(c.slope)).join(' | ')} | ${G.slope.M} |`,
    `| 自己拡散 × 密度 ÷ 粘性 300 K | ${C.map((c) => f4(c.rDe)).join(' | ')} | ${G.rDeM.map((q) => q.v).join('/')} |`].join('\n');
}

/** PAPER_PLAN の論文 5 の ⑳ の塊の全文(見出しから —— ⑲ の塊の後ろ・「## 7.」の前に差し込む) */
export const PP_HEAD = '### ⑳ 表 6l 気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表(〔第361便a〕・統括の検証項目 R540)';
export function paperBlock(J, R, J0, R0) {
  const G = J.givenValues, pR = pickOf(R, 'r6', G.slope.M), all = J.lo.rows.concat(J.hi.rows), d5 = all.find((r) => r.K === 5).phase - G.BM.rows[5][0], eh = [200, 300, 400, 500].map((K) => 100 * (J.eta.rows.find((p) => p.K === K).eta / G.etaM.v[G.etaM.K.indexOf(K)] - 1));
  return [PP_HEAD, '',
    '原文: 原仮定者の文(2026-11-27)「' + ORIGINAL[0][1] + '」・原仮定者の回答(2026-11-28)「' + ORIGINAL[1][1] + '」・原仮定者の文(2026-11-29)「' + ORIGINAL[2][1] + '」。' + ANSWER_NOTE + '。', '',
    '- 読み: 押し返し 9 乗 + 引き合い 6 乗は、物理化学の側の形(形そのものに、仮説に固有の所は無い)。押し返しの冪 ' + pR.nu + ' は、走行の前に固定した規則(ヘリウムの粘性の温度への依り方だけ)で、格子 {' + GRID_NU.join('・') + '} から選んだ —— ' + EDGE_NOTE + '。',
    '- 列: 9 乗 + 6 乗の列(並べる列)・主の候補(〔第360便e〕の数)・押し返し 12 乗 + 引き合い 6 乗(' + REC + ')。' + NO_RANK + '。',
    '- 残る所(訳は、数えていない): ヘリウムの低い温度の押しの外れ(5 K で ' + sg(d5, fx(1)) + ' cm³/mol)・粘性(200〜500 K で与えられた値より ' + fx(1)(Math.min(...eh)) + '〜' + fx(1)(Math.max(...eh)) + '% 高い)—— PHYSICS〔第361便a〕の ⑥。合わない所を、形の当て直しで埋めない。', '',
    '**表 6l 3 つの列(器 `tests/exp-w361a-r96he.mjs` の正本・〔第360便e〕の正本と記録・' + REC_NOTE + ' —— PHYSICS〔第361便a〕)**', '',
    table6l(J, R, J0, R0), '',
    '- 未: 水素と、違う種の対・箱(同じ便のほかの節)・格子の外の冪。'].join('\n');
}

/** 節の全文(PHYSICS〔第361便a〕—— 前に空行 1 つで差し込む) */
export const SEC_HEAD = '〔第361便a — 論文 5 の気体の圧力: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表 —— 量子の効きを入れて当てた数・押しの外れ・粘性・自己拡散 × 密度 ÷ 粘性と、冪を選ぶ規則の格子〕(統括の検証項目 R540)';
export function sectionOf(J, R, J0, R0) {
  const T = tablesOf(J, R, J0, R0), Fa = factsOf(J, R, J0, R0);
  return [SEC_HEAD, '',
    '**この節は、気体の圧力の並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表である。** ' + ANSWER_NOTE + '。主の候補(押し返し 12 乗 + これまでの引き合い —— 〔第360便a〕〔第360便b〕〔第360便e〕)の節・lib・器・正本は変えない(指すだけ)。替えるかどうかを見るために、走行の前に線を固定して置いた確かめ 2 つの記録は、同じ便のほかの節に在る(この節は数えない)。器 `tests/exp-w361a-r96he.mjs`・lib `tests/lib-w361a-r96he.mjs`(探索の lib `tests/lib-w358bj-hroute.mjs` の口を呼ぶ)・正本 `tests/out/r96he-361a.json`・段 `r96he-361a`・' + REC_NOTE + ' `tests/data-w361a-r96herec.json`。与えられた値は、文献の値・未照合(出典の名は照合の後に書く —— 表には種別だけ)。**' + NO_RANK + '。**', '',
    '**① 原文と読み。**', '', originalTable(), '',
    '**② 並べる列の形。** ' + Fa.what, '',
    '**③ 冪を選ぶ規則と、格子の表(' + REC + ' —— 量子の効きを入れて当てた数・位相のずれの和・量子の断面積。差 = 数えた数 − 与えられた値)。** ' + Fa.rule, '', T.grid, '',
    '**④ 零試験と門(表 0 —— 器の数と、' + REC + 'の回。通らなかった回も)。**', '', T.zero, '', Fa.fit, '', Fa.two, '',
    '**⑤ 3 つの列の表(差 = 数えた数 − 与えられた値)。** 押しの外れ ÷ 密度 B(cm³/mol —— ヘリウムの低い温度は、位相のずれの和):', '', T.mainB, '', '粘性(量子の断面積)・温度への依り方・自己拡散 × 密度 ÷ 粘性:', '', T.mainEta, '', '列の出どころ:', '', T.src, '', Fa.cols, '', Fa.near, '',
    '9 乗 + 6 乗の列の押しの外れの中身(器):', '', T.he, '', Fa.recheck, '',
    '**⑥ 残る所(隠さない —— 訳は、数えていない)。** 合わない所を、形の当て直しで埋めない。', '', remainTable(J, R), '',
    '**⑦ 書き分け。** ' + Fa.split, '',
    '**⑧ ノブの表。**', '', knobTable(), '',
    '**⑨ 決断事項の候補(原文の文 / 読み / 数 —— 推奨と次点)。** (1) 冪の格子を 9 より下(8・8.5 など)へ広げて数えるか —— 原文: 原仮定者の文(2026-11-27)「' + ORIGINAL[0][1] + '」。数: ③(冪 9 は格子の端・傾きの差 +0.0053 —— 9 と 10 の間でまたぐ)。読み: 規則は、格子の中の最も近い冪を選ぶ —— 格子を広げても、選ぶ冪は 9 のまま(傾きは冪を下げるほど上がる)の見込み(数えていない)。推奨: 広げない(規則は走行の前に固定したまま —— 端だと書いて並べる)。次点: 8.5 の 1 点だけ足して、端の外の傾きを並べる。得るもの(推奨): 規則を見た後に替えない形。失うもの: 端の外の 1 点。(2) 低い温度(5〜20 K)の押しの外れの残り(−5.5〜−0.07)を、量子の効きの足りない所として次の段で数えるか —— 数: ⑥。推奨: 数えない(合わない所を、形の当て直しで埋めない —— 残る、と書く)。次点: 位相のずれの和の R_m と表の端を振った列を足す。', '',
    '**⑩ 言わないこと。** ' + NO_RANK + '。冪 9 を「格子の中の最良」と書かない(格子の端)。力の形を、仮説から出した形と書かない(物理化学の側の形)。量子の効きを、仮説から出した効きと書かない(物理化学の側の決まった補正)。残る所の訳は書かない(数えていない)。与えられた値は文献の値・未照合(出典の名は書かない)。箱・水素・違う種の対の数は、この節では数えていない。'].join('\n');
}
