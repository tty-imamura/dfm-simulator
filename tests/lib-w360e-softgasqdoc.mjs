// 第360便e(統括の検証項目 R539): 気体の圧力 —— 主の候補(力の形・冪 12)に、量子の効きを入れた段の文書の lib。
//   原文・表・数の文・表 6k・節の全文を、正本と探索の走行の記録から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w360e-softgasqdoc-1';

/** 原文(言葉を変えずに引く —— ORIGINAL_SRC の lib の頭の注に在る字) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-29)', '量子の効きを、計算を合わせるのに必要な範囲で入れる']),
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の回答(2026-11-28)', 'アプリは、計算が合うものを採用する']),
  Object.freeze(['原仮定者の文(2026-11-29)', '当事者時間も、必要に応じて考慮する']),
]);
export const ORIGINAL_SRC = Object.freeze(['tests/lib-w360e-softgasq.mjs', 'tests/lib-w358an-vdw.mjs', 'tests/lib-w358av-line.mjs', 'tests/lib-w360e-softgasq.mjs']);
export const READINGS = Object.freeze([
  '量子の効きは、物理化学の側の決まった補正として入れる —— 入るのは、プランクの定数と質量だけで、当てる数は増えない(気体ごとに 2 つのまま)。小さい補正から順に、比べる所が要る分だけ(展開の 1 次・2 次 → 位相のずれの和 → 量子の断面積)',
  '量子の効きは「スピン＝熱」「引きずり＝圧力」の外の所 —— 物理化学の側の決まった補正に置く(仮説から出した効きではない)',
  '物差しは「計算の数」。量子の効きを入れる前と後の、与えられた値(文献の値・未照合)との差を、見る所ごとに、両方そのまま並べる',
  '決定力場に対して動く原子の時間の進みの因子を、熱の速さで数えた(⑩)—— この表には入れていない',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const REC = '探索の走行の記録';
export const REMAIN_NOTE = '量子の効きを入れても残る(訳は、数えていない)';

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);
const fx = (k) => (x) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : nz(x.toFixed(k));
const f2 = fx(2), f3 = fx(3), f4 = fx(4);
const sg = (x, f) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : (x >= 0 ? '+' : '−') + f(Math.abs(x));
const pc = (x, k = 1) => sg(100 * x, fx(k)) + '%';
const ex = (x, k = 1) => (x === 0 ? '0' : (x < 0 ? '−' : '') + Math.abs(x).toExponential(k).replace('e-', 'e-').replace('e+', 'e'));
const ge = (x) => (x >= 0.001 ? String(x) : x.toExponential(0));
const mv = (dOld, dNew) => (Math.abs(dNew) < Math.abs(dOld) ? '差が縮んだ' : Math.abs(dNew) > Math.abs(dOld) ? '差が広がった' : '差は同じ');
const recOf = (R) => (set, qty, K) => R.rows.find((r) => r.set === set && r.qty === qty && (K === undefined || JSON.stringify(r.K) === JSON.stringify(K)));
const rv = (R) => { const g = recOf(R); return (set, qty, K) => { const r = g(set, qty, K); return r ? r.value : null; }; };

/** 表(正本 J と記録 R から) */
export function tablesOf(J, R) {
  const T = {}, D = J.decl, G = J.givenValues, v = rv(R), Z = J.pure.scenes;
  const bq = (K) => J.BM.q.find((r) => r.K === K), bc = (K) => J.BM.cl.find((r) => r.K === K), heQ = (r) => (r.phase === null ? r.exp12 : r.phase);
  const pass = (b) => (b ? '通る' : '通らない');
  // 表 0 零試験(器の数と、探索の走行の記録の数 —— 通らなかった回も)
  const z5 = (q) => v('zero-z5', q), zqf = (c) => v('zero-zqfit', 'zq-' + c), zht = J.zHT, zhtRec = D.zHT.K.map((K) => v('BT-q', 'zHT', K));
  T.zero = ['| 試験 | 器の数 | ' + REC + 'の数 | 器の門 | 判定(器) |', '|---|---|---|---|---|',
    `| 単位の数 q0 = ħ²/(u ℓ² k_B τ)(CODATA 2018) | ${Z.zU.q0.toFixed(6)}(宣言の数と同じ) | ${z5('zU-q0').toFixed(6)}(探索の門の的 0.27376 —— 丸めた数からの手の算術 —— に、+${(z5('zU-q0') - 0.27376).toExponential(1)} で通らなかった) | lib の q0calc の数 = 宣言の数(的との比べの門は置かない) | ${pass(Z.zU.ok)} |`,
    `| u = 0 のボース粒子の B = −2^{−5/2} λ³(入れ替えの項) | 相対 ${ex(Z.z0.rel)}・位相の最大 ${ex(Z.z0.dmax)} | 相対 ${ex(z5('z0-rel'))}(探索の門 1e-12 —— 解析の厳密さで置いて、通らなかった) | 相対 ≤ ${ge(D.zero.z0)}(数値の作りの誤差の大きさで置き直した) | ${pass(Z.z0.ok)} |`,
    `| 硬い球の位相のずれ(l 0〜10・k 0.1〜10 —— π を法として・δ₀ = −kσ・k の続き) | ${ex(Math.max(Z.zHS.dmod, Z.zHS.d0, Z.zHS.jump))} | ${ex(z5('zHS-dmax'))} | ≤ ${ge(D.zero.zHS)} | ${pass(Z.zHS.ok)} |`,
    `| δ₀ ÷ (−kσ)(k 0.002) | 1 ${sg(Z.zHS0.ratio - 1, (x) => x.toExponential(1))} | 1 ${sg(z5('zHS0-ratio') - 1, (x) => x.toExponential(1))} | 1 から ≤ ${D.zero.zHS0} | ${pass(Z.zHS0.ok)} |`,
    `| 3 次元の調和の振動子の跡(2 次の項の前の因子 π/60 の確かめ) | x² ${ex(Z.zHO.r1)}・x⁴ ${ex(Z.zHO.r2)} | x² ${ex(z5('zHO-r1'))}・x⁴ ${ex(z5('zHO-r2'))}(前の因子 π/120 では ${pc(z5('zHO-r2-oldFactor'), 0)}) | 相対 ≤ ${ge(D.zero.zHO)} | ${pass(Z.zHO.ok)} |`,
    `| **主の門: 2 つの道の差(位相のずれの和 − 展開 1 次 + 2 次)200・300・400・500 K** | ${zht.map((q) => sg(q.d, (x) => x.toFixed(5))).join('・')} cm³/mol | ${zhtRec.map((x) => sg(x, (y) => y.toFixed(5))).join('・')} | ≤ ${D.zHT.gate} cm³/mol(探索と同じ数) | ${pass(J.gates.zHT)} |`,
    `| ħ を s 倍した区別できる粒の和の、s⁴ の係数 ÷ 2 次の積分 − 1(20 K) | 数えない(門にしない —— 見る所) | ${pc(zqf('c2'))}(走行の前に固定した 6 点 —— 門 10% を通らなかった)/s² の係数 ${pc(zqf('c1'), 2)}・切片 ${sg(zqf('c0'), (x) => x.toFixed(4))} | 門にしない(見る所) | — |`,
    `| 古典の極限: 量子の Q⁽²⁾ ÷ 古典の χ の積分 − 1(ħ を 1・1/2・1/4 倍・E 10 τ) | ${Z.zK.rows.map((r) => pc(r.r2, 3)).join('・')} | ${[1, 0.5, 0.25].map((s) => pc(R.rows.find((r) => r.set === 'zero-zk' && r.args.s === s).value, 3)).join('・')} | ħ 1/4 で ≤ ${100 * D.zero.zK}% | ${pass(Z.zK.ok)} |`,
    `| 水素の力の 2 乗・ねじれの 2 乗の表 ÷ 位置のエネルギーの数の微分(160 の組) | ${ex(J.zG.dF)}・${ex(J.zG.dT)} | ${ex(v('H-q', 'zG-dF'))}・${ex(v('H-q', 'zG-dT'))} | ≤ ${ge(D.zero.zG)} | ${pass(J.gates.zG)} |`,
    `| 違う種の対の古典の部分 = 探索の lib の B2cross(300 K) | 相対 ${ex(Z.zC.rel)} | 相対 ${ex(v('zero', 'zC', 300))} | ≤ ${ge(D.zero.zC)} | ${pass(Z.zC.ok)} |`,
    `| 位相の表の作り(偶・奇を分けて作り、合わせる)= 探索の lib の phaseTable(この器で足した) | ${Z.zT.n} の位相が bit で同じ | — | bit | ${pass(Z.zT.ok)} |`,
    `| ガウス–ラゲール ${D.eta.clGL} 点(古典の出会いの積分の点 —— この器で足した) | ∫ x^j e^{−x} dx = j! の最大の相対の差 ${ex(Z.zGL.worst)} | — | ≤ 1e-9 | ${pass(Z.zGL.ok)} |`].join('\n');
  // 表 BM ヘリウムの B(古典の式の版 → 量子の効きを入れた版 → 与えられた値)
  T.BM = ['| 温度(K) | 古典の式の版(古典の式で当てた数・古典の式) | **量子の効きを入れた版**(量子の効きを入れて当てた数・位相のずれの和) | 同・展開 1 次 + 2 次 | \\|2 次 ÷ 1 次\\| | 与えられた値 1(計算値) | 差: 古典の式の版 → 量子の効きを入れた版 | 動き |', '|---|---|---|---|---|---|---|---|']
    .concat(D.TBM.map((K) => { const q = bq(K), c = bc(K), g = (G.BM.rows[K] || [null])[0], dC = g === null ? null : c.cl - g, dQ = g === null ? null : heQ(q) - g;
      return `| ${K} | ${f3(c.cl)} | **${f3(heQ(q))}** | ${f3(q.exp12)} | ${f3(q.ratio21)} | ${g === null ? '—' : g} | ${g === null ? '—' : sg(dC, f3) + ' → ' + sg(dQ, f3)} | ${g === null ? '—' : mv(dC, dQ)} |`; })).join('\n');
  // 表 BMsize 量子の効きの大きさ(古典の式で当てた数のまま —— 当て直す前)
  T.BMsize = ['| 温度(K) | 古典 | 展開の 1 次 | 展開の 2 次 | 位相のずれの和(' + REC + ') | 量子の効き(位相のずれの和 − 古典) |', '|---|---|---|---|---|---|']
    .concat(D.TBM.map((K) => { const c = bc(K), ph = v('BT-cl', 'Bphase', K); return `| ${K} | ${f3(c.cl)} | ${sg(c.q1, f3)} | ${sg(c.q2, f3)} | ${f3(ph)} | ${sg(ph - c.cl, f3)} |`; })).join('\n');
  // 表 fit 当て直した数と動き
  const fitRec = (set) => ({ E: v(set, 'fitE'), eps: v(set, 'fitEps') });
  T.fit = ['| 気体・道 | 古典の式で当てた数 E・ε | 量子の効きを入れて当てた数 E・ε | 動き E・ε | 的の残り(cm³/mol —— 宣言の数で) | 当て直しの歩(宣言の数から) | 出どころ |', '|---|---|---|---|---|---|---|',
    `| ヘリウム・主(293.153 K は展開 1 次 + 2 次・23.2 K は位相のずれの和) | ${J.mainCl.M.E}・${J.mainCl.M.eps} | ${J.fitM.E}・${J.fitM.eps} | ${pc(J.fitM.move.E, 2)}・${pc(J.fitM.move.eps, 2)} | ${J.fitM.residRaw.map((x) => ex(x)).join('・')} | ${J.fitM.steps} 歩(止まりの規則 ${ge(D.fitTol.M)} cm³/mol) | 器 |`,
    `| ヘリウム・次点(両方とも展開 1 次 + 2 次) | 同上 | ${fitRec('FIT-exp').E}・${fitRec('FIT-exp').eps} | ${pc(v('FIT-exp', 'moveE'), 2)}・${pc(v('FIT-exp', 'moveEps'), 2)} | ${[293.153, 23.2].map((K) => ex(v('FIT-exp', 'fitResid', K))).join('・')} | — | ${REC} |`,
    `| ヘリウム・冪 10(並べる列 —— 主の道) | — | ${fitRec('FIT-main-nu10').E}・${fitRec('FIT-main-nu10').eps} | — | ${[293.153, 23.2].map((K) => ex(v('FIT-main-nu10', 'fitResid', K))).join('・')} | — | ${REC} |`,
    `| ヘリウム・冪 11(並べる列 —— 主の道) | — | ${fitRec('FIT-main-nu11').E}・${fitRec('FIT-main-nu11').eps} | — | ${[293.153, 23.2].map((K) => ex(v('FIT-main-nu11', 'fitResid', K))).join('・')} | — | ${REC} |`,
    `| 通常の水素(両方とも古典 + 展開の 1 次〔並進 + 回転〕) | ${J.mainCl.H.E}・${J.mainCl.H.eps} | ${J.fitH.E}・${J.fitH.eps} | ${pc(J.fitH.move.E, 2)}・${pc(J.fitH.move.eps, 2)} | ${J.fitH.residRaw.map((x) => ex(x)).join('・')} | ${J.fitH.steps} 歩(止まりの規則 ${ge(D.fitTol.H)} cm³/mol) | 器 |`].join('\n');
  // 表 eta ヘリウムの粘性
  const gi = (K) => G.etaM.v[G.etaM.K.indexOf(K)], clAt = (K) => { const c = J.eta.cl.find((q) => q.K === K); return c ? { eta: c.eta, src: '器(ガウス–ラゲール ' + D.eta.clGL + ' 点)' } : { eta: v('ETA-q', 'etaCl', K), src: REC + '(対数の格子 111 点)' }; };
  T.eta = ['| 温度(K) | 量子の断面積(ボース粒子 —— 器) | 古典の出会いの積分(同じ数の組) | 量子 ÷ 古典 | 与えられた値(計算値) | 量子 − 与えられた値 |', '|---|---|---|---|---|---|']
    .concat(J.eta.pts.map((p) => { const c = clAt(p.K); return `| ${p.K} | ${f3(p.eta)} | ${f3(c.eta)}(${c.src}) | ${(p.eta / c.eta).toFixed(4)} | ${gi(p.K)} | ${pc(p.eta / gi(p.K) - 1)} |`; }))
    .concat([`| 温度への依り方(ln η の直線の傾き) | 3 点 ${f4(J.eta.slope3)}(器)/4 点 ${f4(v('ETA-q', 'slope4-Q', [100, 200, 300, 500]))}(${REC}) | 4 点 ${f4(v('ETA-q', 'slope4-Cl', [100, 200, 300, 500]))}(${REC}) | — | ${G.slope.M}(4 点) | 4 点 ${sg(v('ETA-q', 'slope4-Q', [100, 200, 300, 500]) - G.slope.M, f4)} |`,
      `| 自己拡散 × 密度 ÷ 粘性 ${J.eta.rDe.K} K(区別できる粒の読み) | ${f4(J.eta.rDe.v)}(器) | ${f4(J.eta.cl.find((c) => c.K === 300).rDe)}(器) | — | ${G.rDeM.map((q) => q.v).join('・')} | ${G.rDeM.map((q) => sg(J.eta.rDe.v - q.v, f3)).join('・')} |`]).join('\n');
  // 表 etaCl 古典の式の粘性の高さ(2 つの作り)
  T.etaCl = ['| 温度(K) | 乱数を使う標本の式(古典の式で当てた数・標本 2 万・種 41 —— ' + REC + ') | 乱数を使わない積分(古典の式で当てた数・χ の積分 —— ' + REC + ') | 積分 ÷ 標本の式 − 1 | 量子の断面積(古典の式で当てた数 —— ' + REC + ') |', '|---|---|---|---|---|']
    .concat([100, 200, 300, 400, 500].map((K) => { const s = R.rows.find((r) => r.set === 'ETA-sample-cl' && r.qty === 'eta' && r.K === K), c = v('ETA-cl', 'etaCl', K), q = v('ETA-cl', 'etaQ', K); return `| ${K} | ${f2(s.value)} ± ${f2(s.width)} | ${f3(c)} | ${pc(c / s.value - 1)} | ${f3(q)} |`; })).join('\n');
  // 表 BH 通常の水素
  const gH = (K) => { const a = [], m = G.BHn_meas.rows[K], c = G.BHn_calc.rows[K], al = G.BHall.rows[K]; if (m !== undefined) a.push(m + '(密度の測定から)'); if (c) a.push(c[0] + ' ± ' + c[1] + '(計算値)'); if (al) a.push(al[0] + ' ± ' + al[1] + '(組成を分けない計算値)'); return a; };
  const gH1 = (K) => { const m = G.BHn_meas.rows[K], c = G.BHn_calc.rows[K], al = G.BHall.rows[K]; return m !== undefined ? m : c ? c[0] : al ? al[0] : null; };
  T.BH = ['| 温度(K) | 古典の式の版(古典の式で当てた数・古典の式)± 標本の誤差 | **量子の効きを入れた版**(古典 + 展開の 1 次) | 1 次の項(並進/回転) | 1 次 ÷ \\|古典\\| | 与えられた値(文献の値・未照合 —— 種別) | 差(はじめの与えられた値と): 古典 → 量子 | 動き |', '|---|---|---|---|---|---|---|---|']
    .concat(J.BH.q.map((r) => { const c = J.BH.cl.find((q) => q.K === r.K), g = gH1(r.K), dC = c.cl - g, dQ = r.tot - g, tg = D.targets.H.some(([K]) => K === r.K);
      return `| ${r.K} | ${f3(c.cl)} ± ${f3(c.err)} | **${f3(r.tot)}** ± ${f3(r.err)} | ${sg(r.tr + r.rot, f3)}(${f3(r.tr)}/${f3(r.rot)}) | ${f2(r.ratio1)} | ${gH(r.K).join('・')} | ${tg ? '的(当てに使った)' : sg(dC, f2) + ' → ' + sg(dQ, f2)} | ${tg ? '—' : mv(dC, dQ)} |`; })).join('\n');
  // 表 BHM 違う種の対
  const qa = J.BHM.find((h) => h.set === 'q' && h.rule === 'a'), qb = J.BHM.find((h) => h.set === 'q' && h.rule === 'b'), ca = J.BHM.find((h) => h.set === 'cl');
  T.BHM = ['| 温度(K) | 古典の式の版(置き方 ア) | **量子の効きを入れた版**(置き方 ア —— 古典 + 展開の 1 次) | 同・置き方 イ | 1 次 ÷ \\|古典\\|(ア) | 与えられた値(文献の値・未照合) | 差: 古典 → 量子(ア) | 動き |', '|---|---|---|---|---|---|---|---|']
    .concat(qa.rows.map((r, i) => { const c = ca.rows[i].cl, cc = G.BHM_calc.rows[r.K], mm = G.BHM_meas.rows[r.K], g = cc ? cc[0] : mm, gt = cc ? cc[0] + ' ± ' + cc[1] + '(計算値)' : mm + '(測った値から)';
      return `| ${r.K} | ${f2(c)} | **${f2(r.tot)}** | ${f2(qb.rows[i].tot)} | ${f2(r.ratio1)}${r.ratio1 > 1 / 3 ? '(展開が使えない目安 1/3 を越える)' : ''} | ${gt} | ${sg(c - g, f2)} → ${sg(r.tot - g, f2)} | ${mv(c - g, r.tot - g)} |`; })).join('\n');
  return T;
}

/** 探索の走行の記録の表(記録 R から) */
export function recTablesOf(R) {
  const T = {}, v = rv(R), Ks = [5, 10, 15, 20, 23, 24, 50, 100, 200, 300, 400, 500];
  T.recNu = ['| 温度(K) | 冪 10(量子の効きを入れて当てた数・位相のずれの和) | 冪 11(同) | 冪 12(主 —— 同) |', '|---|---|---|---|']
    .concat(Ks.map((K) => `| ${K} | ${f3(v('BT-q-nu10', 'Bphase', K))} | ${f3(v('BT-q-nu11', 'Bphase', K))} | ${f3(v('BT-q', 'Bphase', K))} |`)).join('\n');
  T.recEtaH = ['| 数の組(通常の水素 —— 球に均した読み) | 量子 ÷ 古典(100・200・300・400・500 K) | 傾き 古典 → 量子(4 点) |', '|---|---|---|']
    .concat([['ETAH-q', '量子の効きを入れて当てた数'], ['ETAH-cl', '古典の式で当てた数']].map(([set, nm]) => `| ${nm} | ${[100, 200, 300, 400, 500].map((K) => v(set, 'ratio', K).toFixed(4)).join('・')} | ${f4(v(set, 'slope4-Cl', [100, 200, 300, 500]))} → ${f4(v(set, 'slope4-Q', [100, 200, 300, 500]))}(${sg(v(set, 'slope4-d', [100, 200, 300, 500]), f4)}) |`)).join('\n');
  T.recHS = ['| 温度(K) | 古典(球に均した u) | 展開の 1 次(並進だけ) | 位相のずれの和(区別できる粒) | 量子の分 ÷ 1 次 |', '|---|---|---|---|---|']
    .concat([50, 75, 98.15, 100, 113.15, 200, 300].map((K) => `| ${K} | ${f3(v('HS-q', 'Bcl', K))} | ${sg(v('HS-q', 'B1', K), f3)} | ${f3(v('HS-q', 'Bboltz', K))} | ${f3(v('HS-q', 'frac', K))} |`)).join('\n');
  return T;
}

/** 並びの 1 枚(見る所ごと —— どちらが良い、とは書かない。良く成った行と、悪く成った行を、両方そのまま) */
export function lineTable(J, R) {
  const G = J.givenValues, v = rv(R), bq = (K) => J.BM.q.find((r) => r.K === K), bc = (K) => J.BM.cl.find((r) => r.K === K), heQ = (r) => (r.phase === null ? r.exp12 : r.phase);
  const rows = [], add = (name, c, q, g, unit = '') => rows.push(`| ${name} | ${c[0]}(${c[1]}) | ${q[0]}(${q[1]}) | ${g} | ${mv(c[2], q[2])} |`);
  for (const K of [5, 10, 20, 24, 100, 200, 300, 400, 500]) { const g = G.BM.rows[K][0], c = bc(K).cl, q = heQ(bq(K)); add(`ヘリウムの B ${K} K(cm³/mol)`, [f3(c), sg(c - g, f3), c - g], [f3(q), sg(q - g, f3), q - g], String(g)); }
  for (const p of J.eta.pts) { const g = G.etaM.v[G.etaM.K.indexOf(p.K)], c = v('ETA-sample-cl', 'eta', p.K), ci = v('ETA-cl', 'etaCl', p.K); add(`ヘリウムの粘性 ${p.K} K(μPa·s)`, [f2(c) + '(標本の式)/' + f3(ci) + '(積分)', pc(ci / g - 1) + '(積分)', ci / g - 1], [f3(p.eta), pc(p.eta / g - 1), p.eta / g - 1], String(g)); }
  { const sc = v('ETA-cl', 'slope4-Cl', [100, 200, 300, 500]), sq = v('ETA-q', 'slope4-Q', [100, 200, 300, 500]), g = G.slope.M; add('ヘリウムの粘性の温度への依り方(4 点 —— ' + REC + ')', [f4(sc) + '(積分)', sg(sc - g, f4), sc - g], [f4(sq), sg(sq - g, f4), sq - g], String(g)); }
  { const c = v('ETA-cl', 'rDeCl', 300), q = J.eta.rDe.v, g = G.rDeM[0].v; add('ヘリウムの自己拡散 × 密度 ÷ 粘性 300 K', [f4(c) + '(積分)', sg(c - g, f3) + '(' + g + ' と)', c - g], [f4(q), sg(q - g, f3), q - g], G.rDeM.map((x) => x.v).join('/')); }
  for (const K of [50, 75, 113.15, 198.15, 500]) { const r = R.rows.find((x) => x.set === 'H-q' && x.qty === 'Btot' && x.K === K), cl = R.rows.find((x) => x.set === 'H-clParQ' && x.qty === 'Bcl' && x.K === K), qq = J.BH.q.find((x) => x.K === K), cc = J.BH.cl.find((x) => x.K === K);
    const m = G.BHn_meas.rows[K], c3 = G.BHn_calc.rows[K], al = G.BHall.rows[K], g = m !== undefined ? m : c3 ? c3[0] : al[0], gt = m !== undefined ? String(m) : c3 ? c3[0] + ' ± ' + c3[1] : al[0] + ' ± ' + al[1];
    const c = cc ? cc.cl : cl.value, q = qq ? qq.tot : r.value; add(`通常の水素の B ${K} K(cm³/mol${qq ? '' : ' —— ' + REC})`, [f3(c), sg(c - g, f2), c - g], [f3(q), sg(q - g, f2), q - g], gt); }
  for (const K of [50, 100, 300, 298.2]) { const qa = J.BHM.find((h) => h.set === 'q' && h.rule === 'a').rows.find((r) => r.K === K), ca = J.BHM.find((h) => h.set === 'cl').rows.find((r) => r.K === K), cc = G.BHM_calc.rows[K], g = cc ? cc[0] : G.BHM_meas.rows[K];
    add(`違う種の対 ${K} K(置き方 ア・cm³/mol)`, [f2(ca.cl), sg(ca.cl - g, f2), ca.cl - g], [f2(qa.tot), sg(qa.tot - g, f2), qa.tot - g], cc ? cc[0] + ' ± ' + cc[1] + '(計算値)' : g + '(測った値から)'); }
  return ['| 見る所 | 古典の式で当てた数・古典の式(与えられた値との差) | 量子の効きを入れて当てた数・量子の効きを入れた式(差) | 与えられた値(文献の値・未照合) | 動き |', '|---|---|---|---|---|'].concat(rows).join('\n');
}
/** 良く成った行と、悪く成った行の数 */
export function lineCounts(J, R) { const t = lineTable(J, R); return { better: (t.match(/\| 差が縮んだ \|/g) || []).length, worse: (t.match(/\| 差が広がった \|/g) || []).length }; }

/** 量子の効きを入れても残る差(訳は、数えていない) */
export function remainTable(J, R) {
  const G = J.givenValues, v = rv(R), bq = (K) => J.BM.q.find((r) => r.K === K), heQ = (r) => (r.phase === null ? r.exp12 : r.phase), qa = J.BHM.find((h) => h.set === 'q' && h.rule === 'a');
  const e = (K) => J.eta.pts.find((p) => p.K === K), gi = (K) => G.etaM.v[G.etaM.K.indexOf(K)];
  const sH = v('ETAH-q', 'slope4-d', [100, 200, 300, 500]), s0 = v('ETAH-sample-cl', 'slope4', [100, 200, 300, 500]);
  return ['| 残る差(冪 12・量子の効きを入れて当てた数) | 数 | 出どころ |', '|---|---|---|',
    `| ヘリウムの粘性が、与えられた値より高い | ${J.eta.pts.map((p) => p.K + ' K ' + pc(p.eta / gi(p.K) - 1)).join('・')} | 器(量子の断面積) |`,
    `| ヘリウムの低い温度の B が低い | 5 K ${sg(heQ(bq(5)) - G.BM.rows[5][0], f2)}・10 K ${sg(heQ(bq(10)) - G.BM.rows[10][0], f2)}・20 K ${sg(heQ(bq(20)) - G.BM.rows[20][0], f2)}(与えられた値 1 との差) | 器(位相のずれの和) |`,
    `| 通常の水素の粘性の温度への依り方が低い | 読み: ${f4(s0)}(古典の式で当てた数の標本の式 —— ${REC})に、球に均した比の傾きの動き ${sg(sH, f4)} を足して ${f4(s0 + sH)}(与えられた値 ${G.slope.H} —— 差 ${sg(s0 + sH - G.slope.H, f3)}) | ${REC}(球に均した読み —— 数えていない足し算) |`,
    `| 違う種の対の項が低い | 300 K ${sg(qa.rows.find((r) => r.K === 300).tot - G.BHM_calc.rows[300][0], f2)}(計算値)・100 K ${sg(qa.rows.find((r) => r.K === 100).tot - G.BHM_calc.rows[100][0], f2)}・50 K ${sg(qa.rows.find((r) => r.K === 50).tot - G.BHM_calc.rows[50][0], f2)}(50 K は展開が使えない目安を越える) | 器(置き方 ア) |`,
    `| ヘリウムの自己拡散 × 密度 ÷ 粘性は、2 つの与えられた値の低い側 | ${f4(J.eta.rDe.v)}(${G.rDeM.map((q) => q.v).join('・')} —— 差 ${G.rDeM.map((q) => sg(J.eta.rDe.v - q.v, f3)).join('・')}) | 器 |`].join('\n');
}

/** ノブの表(6 列) */
export const KNOB_ROWS = Object.freeze([
  ['量子の補正の段', '量子の効きを、物理化学の側の決まった補正として入れる(入るのは、プランクの定数と質量だけ —— 当てる数は増えない)', '展開の 1 次・1 次 + 2 次・位相のずれの和(ボース粒子)・量子の断面積/水素と違う種の対は展開の 1 次だけ', '当て直した ε(ヘリウム +20%・水素 +12%)・低い温度のヘリウムの B・粘性の高さ・温度への依り方', '300 K のヘリウムの B(的の近く)・違う種の対の 300 K の差(−2.15 → −2.07)', '候補'],
  ['低い温度の道', 'ヘリウムの低い温度で、展開と位相のずれの和のどちらを主の列に置くか', '主: 位相のずれの和(12 温度とも)/並べる: 展開 1 次 + 2 次・当て直しの次点(両方とも展開)', '5〜24 K の B(展開との差 −16〜−0.2)・当て直しの数(E −0.71%・ε −0.98%)', '200〜500 K の B(2 つの道の差 0.0012 以下)', '対照'],
  ['粘性の点の数', 'ヘリウムの粘性を器の本体の時間の内に数え直す', '量子 100・300・500 K(探索は 5 点)・古典の出会いの積分は 300 K だけ(ガウス–ラゲール 10 点)', '3 点の傾き(4 点の傾きは記録)', '粘性の値(探索の数と同じ桁)', '対照'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|'].concat(KNOB_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
}

/** 数の文(正本と記録から) */
export function factsOf(J, R) {
  const Fa = {}, D = J.decl, G = J.givenValues, v = rv(R), Z = J.pure.scenes, ph = J.fitM.check[1];
  Fa.what = `入れたもの: 押しの外れ B の展開の 1 次(ħ² の項)・2 次(ħ⁴ の項 —— 前の因子 π/60)・位相のずれの和(ヘリウム 4 はスピン 0 のボース粒子 —— 偶の l・入れ替えの項 −2^{−5/2} λ³)・粘性の量子の断面積・通常の水素と違う種の対の展開の 1 次(並進 + 回転)。入るのは、プランクの定数と質量(ヘリウム ${D.mass.He} u・水素の原子 ${D.mass.H} u)だけ —— 単位の数 q0 = ${Z.zU.q0.toFixed(6)}(CODATA 2018 から lib の中で)。当てる数は、気体ごとに 2 つのまま(ヘリウム: B(293.153 K) 11.863・B(23.2 K) 0/通常の水素: B(298.15 K) 14.38・B(98.15 K) −2.98)。核のスピンの数え分け(通常の水素とパラ水素)は入れていない。`;
  Fa.two = `2 つの道(展開 1 次 + 2 次と、位相のずれの和)の差は、200〜500 K で ${J.zHT.map((q) => sg(q.d, (x) => x.toFixed(5))).join('・')} cm³/mol(門 ${D.zHT.gate} —— 器)。低い温度では、2 つの道が離れる(5 K ${sg(J.BM.q[0].exp12 - J.BM.q[0].phase, f2)}・10 K ${sg(J.BM.q[1].exp12 - J.BM.q[1].phase, f2)}・23 K ${sg(J.BM.q[4].exp12 - J.BM.q[4].phase, f3)} —— 展開 − 位相のずれの和)—— 低い温度の量子の列は、位相のずれの和を主に置いた。展開は漸近の級数(20 K では、2 次まで足した残りが ${sg(R.rows.find((r) => r.set === 'zero-zq' && r.args.s === 1).value - v('BT-cl', 'Bexp12', 20), f2)} —— ${REC})。`;
  Fa.fit = `当て直し(解き直さない): 宣言の数から、探索の器と同じ止まりの規則(的の残りが 2 つとも ${ge(D.fitTol.M)} cm³/mol 以下で止まる)で始めると、ヘリウムは ${J.fitM.steps} 歩で止まり、的の残り ${J.fitM.residRaw.map((x) => ex(x)).join('・')} cm³/mol・宣言の数をそのまま返した(相対の門 ${ge(D.fitRel)})。通常の水素も ${J.fitH.steps} 歩(的の残り ${J.fitH.residRaw.map((x) => ex(x)).join('・')})。古典の式で当てた数からの動き: ヘリウム E ${pc(J.fitM.move.E, 2)}・ε ${pc(J.fitM.move.eps, 2)}/通常の水素 E ${pc(J.fitH.move.E, 2)}・ε ${pc(J.fitH.move.eps, 2)}。`;
  Fa.bound = `束縛の状態: 量子の効きを入れて当てた数のヘリウムの対には、l 0 に浅い束縛の状態が 1 つ在る(${f3(J.phaseTab.bound[0].EK[0] * 1000)} mK —— 器。古典の式で当てた数では無い)。B の列(表 BM)は、その項 Σ(e^{−βE_b} − 1)を足した数。当て直しの 23.2 K の的は、探索の当て直しと同じく、その項を足さない形で当てた数 —— 項を足すと、宣言の数で B(23.2 K) = ${ex(ph.phaseBound, 2)} cm³/mol(足さない形 ${ex(ph.phase, 1)})に成る。止まりの規則 ${ge(D.fitTol.M)} cm³/mol より大きい —— 見る所として並べる(当て直していない)。`;
  { const e3 = J.eta.pts.find((p) => p.K === 300), c3 = J.eta.cl.find((c) => c.K === 300), s3 = R.rows.find((r) => r.set === 'ETA-sample-cl' && r.qty === 'eta' && r.K === 300), ci3 = v('ETA-cl', 'etaCl', 300), qcl = v('ETA-cl', 'etaQ', 300);
    Fa.eta = `粘性(ヘリウム・量子の断面積): 量子 ÷ 古典(同じ数の組)は 300 K で ${(e3.eta / c3.eta).toFixed(4)}(器)/100〜500 K で ${[100, 200, 300, 400, 500].map((K) => v('ETA-q', 'ratio', K).toFixed(3)).join('・')}(${REC})。温度への依り方は 3 点 ${f4(J.eta.slope3)}(器)・4 点 ${f4(v('ETA-q', 'slope4-Q', [100, 200, 300, 500]))}(${REC} —— 与えられた値 ${G.slope.M})・自己拡散 × 密度 ÷ 粘性 300 K ${f4(J.eta.rDe.v)}(器 —— 区別できる粒の読み)。古典の式の粘性の高さ: 乱数を使う標本の式(〔第360便a〕と同じ作り —— 種 1 本で ± 0.8%)と、乱数を使わない積分(この節)は、古典の式で当てた数で ${pc(v('ETA-cl', 'etaCl', 100) / v('ETA-sample-cl', 'eta', 100) - 1)}〜${pc(v('ETA-cl', 'etaCl', 500) / v('ETA-sample-cl', 'eta', 500) - 1)} 違う(300 K で ${f2(s3.value)} ± ${f2(s3.width)} と ${f3(ci3)})—— この節は、乱数を使わない積分の方を、主に読む(量子の断面積の古典の極限との差は、ħ を 1/4 にして ${pc(Z.zK.rows[2].r2, 2)} —— 器。古典の式で当てた数の量子の断面積は 300 K で ${f3(qcl)})。`; }
  { const qa = J.BHM.find((h) => h.set === 'q' && h.rule === 'a'), ca = J.BHM.find((h) => h.set === 'cl'), r50 = J.BH.q.find((r) => r.K === 50), c50 = J.BH.cl.find((r) => r.K === 50);
    Fa.hyd = `水素と違う種の対: 展開の 1 次だけ。通常の水素の 1 次 ÷ |古典| は、古典の B が 0 を横切る所(98〜113 K)で ${J.BH.q.filter((r) => r.K >= 98 && r.K <= 114).map((r) => f2(r.ratio1)).join('・')} —— 目安(1/3)どおりなら、この温度は展開が使えない。50 K では、量子の効きを入れて当て直すと、与えられた値との差が ${sg(c50.cl - G.BHn_calc.rows[50][0], f2)} → ${sg(r50.tot - G.BHn_calc.rows[50][0], f2)} と行き過ぎる(球に均した読みでは、1 次の行き過ぎは 9〜2% —— ${REC})。違う種の対は、ほとんど動かない(300 K ${f2(ca.rows.find((r) => r.K === 300).cl)} → ${f2(qa.rows.find((r) => r.K === 300).tot)}・与えられた値 ${G.BHM_calc.rows[300][0]})。`; }
  { const c = lineCounts(J, R), worse = lineTable(J, R).split('\n').filter((l) => / 差が広がった \|$/.test(l)).map((l) => l.split(' | ')[0].slice(2).replace(/\([^()]*\)$/, '')); Fa.line = `並びの 1 枚の ${c.better + c.worse} 行のうち、量子の効きを入れて差が縮んだ行 ${c.better}・差が広がった行 ${c.worse}(どちらが良い、とは書かない)。差が広がった行: ${worse.join('・')}。`; }
  Fa.sets = `数の組が 2 つ在る: 2 つの粒の式の表(押しの外れ・粘性)は、量子の効きを入れて当てた数(この節)。箱(〔第360便b〕—— 古典の運動)は、古典の式で当てた数(〔第360便a〕の主の数の組)。量子で当てた数で、箱を回していない(箱の押しの外れは古典の分だけに成る —— 300 K で展開の 1 次の項 ${f2(J.BM.q.find((r) => r.K === 300).q1)} cm³/mol の分だけ、的の量子の B と離れる見込み〔読み —— 数えていない〕)。`;
  Fa.fail3 = `探索で通らなかった確かめ 3 つの扱い: (1) u = 0 の入れ替えの項 —— 探索では、1e-12 の門を置いて、通らなかった(相対 ${ex(v('zero-z5', 'z0-rel'))} —— 位相の数値の作りの誤差)。門を、数値の作りの誤差の大きさで置き直した(相対 ${ge(D.zero.z0)})。(2) 単位の数 —— 探索の門の的 0.27376 は、丸めた数からの手の算術だった。この器は q0 = ${Z.zU.q0.toFixed(6)}(CODATA 2018 と lib の単位から)を数として持ち、的との比べの門は置かない(lib の q0calc の数と、宣言の数が同じ、だけを見る)。(3) ħ を縮めた試しの 4 次の係数 —— 探索で ${pc(v('zero-zqfit', 'zq-c2'))}(門 10% を通らなかった)。門にせず、見る所として${REC}に置いた(展開は漸近の級数 —— 20 K では、2 次まで足した残りが ${sg(R.rows.find((r) => r.set === 'zero-zq' && r.args.s === 1).value - v('BT-cl', 'Bexp12', 20), f2)})。`;
  { const t = J.travel, he = t.find((q) => q.gas === 'He'), h2 = t.find((q) => q.gas === 'H2');
    Fa.time = `当事者時間: 決定力場に対して動く原子の時間の進みの因子は、熱の速さ(300 K で、ヘリウム 約 ${(he.v / 1000).toFixed(2)} km/s・水素分子 約 ${(h2.v / 1000).toFixed(2)} km/s —— 2 乗の平均の根 √(3k_BT/m))では、1 から 約 ${he.half.toExponential(1)}(ヘリウム)・${h2.half.toExponential(1)}(水素分子)しか違わない(v²/2c² の算術)—— この表には入れていない。`; }
  Fa.split = `書き分け: ヘリウムの B(12 温度)・当て直しの確かめ・2 つの道の差・粘性 3 点・自己拡散 × 密度 ÷ 粘性 300 K・古典の出会いの積分 300 K・通常の水素の B(9 温度)・違う種の対(11 温度)・零試験 9 は、器が数え直した数(tests/out/softgasq-360e.json)。冪 10・11 の量子の当て・次点の当て直し・粘性の 5 点と 4 点の傾き・水素の球に均した読み・古典で当てた数の位相のずれの和・零試験の探索の回は、${REC_NOTE} \`tests/data-w360e-softgasqrec.json\`(器は読まない)。`;
  return Fa;
}

/** 表 6k(PAPER_PLAN の論文 5) */
export function table6k(J, R) {
  const G = J.givenValues, v = rv(R), bq = (K) => J.BM.q.find((r) => r.K === K), bc = (K) => J.BM.cl.find((r) => r.K === K), heQ = (r) => (r.phase === null ? r.exp12 : r.phase);
  const qa = J.BHM.find((h) => h.set === 'q' && h.rule === 'a'), ca = J.BHM.find((h) => h.set === 'cl'), e = (K) => J.eta.pts.find((p) => p.K === K);
  return ['| 量 | 古典の式で当てた数(古典の式) | 量子の効きを入れて当てた数(量子の効きを入れた式) | 与えられた値(文献の値・未照合) | 出どころ |', '|---|---|---|---|---|',
    `| ヘリウムの E・ε | ${J.mainCl.M.E.toFixed(5)}・${J.mainCl.M.eps.toFixed(5)} | ${J.fitM.E.toFixed(5)}・${J.fitM.eps.toFixed(5)} | — | 器 |`,
    `| ヘリウムの B 5 K(cm³/mol) | ${f3(bc(5).cl)} | ${f3(heQ(bq(5)))} | ${G.BM.rows[5][0]} | 器 |`,
    `| ヘリウムの B 20 K | ${f3(bc(20).cl)} | ${f3(heQ(bq(20)))} | ${G.BM.rows[20][0]} | 器 |`,
    `| ヘリウムの B 500 K | ${f3(bc(500).cl)} | ${f3(heQ(bq(500)))} | ${G.BM.rows[500][0]} | 器 |`,
    `| ヘリウムの粘性 300 K(μPa·s —— 乱数を使わない積分) | ${f3(v('ETA-cl', 'etaCl', 300))} | ${f3(e(300).eta)} | ${G.etaM.v[2]} | 器・${REC} |`,
    `| ヘリウムの粘性の温度への依り方(4 点) | ${f4(v('ETA-cl', 'slope4-Cl', [100, 200, 300, 500]))} | ${f4(v('ETA-q', 'slope4-Q', [100, 200, 300, 500]))} | ${G.slope.M} | ${REC} |`,
    `| 通常の水素の B 50 K | ${f3(J.BH.cl.find((r) => r.K === 50).cl)} | ${f3(J.BH.q.find((r) => r.K === 50).tot)} | ${G.BHn_calc.rows[50][0]} ± ${G.BHn_calc.rows[50][1]}(計算値) | 器 |`,
    `| 違う種の対 300 K(置き方 ア) | ${f2(ca.rows.find((r) => r.K === 300).cl)} | ${f2(qa.rows.find((r) => r.K === 300).tot)} | ${G.BHM_calc.rows[300][0]}(計算値) | 器 |`].join('\n');
}

/** 節の全文(PHYSICS〔第360便e〕—— 前に空行 1 つ・後ろに空行なしで差し込む) */
export const SEC_HEAD = '〔第360便e — 論文 5 の気体の圧力: 主の候補(力の形・冪 12)に、量子の効きを入れる —— 押しの外れ・当て直し・粘性(当てる数は、気体ごとに 2 つのまま)〕(統括の検証項目 R539)';
export function sectionOf(J, R) {
  const T = tablesOf(J, R), RT = recTablesOf(R), Fa = factsOf(J, R);
  return [SEC_HEAD, '',
    '**この節は、〔第360便a〕(古典の式の版)の隣に並ぶ、量子の効きを入れた版である。** 主の候補(同じ種の原子の対の力の形 —— 押し返しの冪 12 + 電磁気的な引き合い。物理化学の側の「柔らかい球」と同じ形で、形そのものに、仮説に固有の所は無い)に、量子の効きを、物理化学の側の決まった補正として入れた。器 `tests/exp-w360e-softgasq.mjs`・lib `tests/lib-w360e-softgasq.mjs`(探索の lib `tests/lib-w358bh-quantum.mjs` の口を呼ぶ)・正本 `tests/out/softgasq-360e.json`・段 `softgasq-360e`・' + REC_NOTE + ' `tests/data-w360e-softgasqrec.json`。与えられた値は、文献の値・未照合(出典の名は照合の後に書く —— 表には種別だけ)。**良く成った行と、悪く成った行を、両方、そのまま書く。量子の効きを入れても残る差は「残る」と書く。**', '',
    '**① 原文と読み。**', '', originalTable(), '',
    '**② 何を入れたか。** ' + Fa.what, '',
    '**③ 2 つの道と、互いの確かめ(表 0 —— 零試験と門。探索の走行の記録の数を並べる・通らなかった回も)。**', '', T.zero, '', Fa.two, '', Fa.fail3, '',
    '**④ 表 BM(ヘリウムの押しの外れ ÷ 密度 B・cm³/mol —— 古典の式の版 → 量子の効きを入れた版 → 与えられた値・器)。** 量子の効きを入れた版は、位相のずれの和(12 温度とも —— 偶の l の位相の表 1 枚・束縛の状態の項つき)。', '', T.BM, '',
    '量子の効きの大きさ(古典の式で当てた数のまま —— 当て直す前。展開は器・位相のずれの和は' + REC + '):', '', T.BMsize, '',
    '**⑤ 表 fit(当て直した数と動き)。**', '', T.fit, '', Fa.fit, '', Fa.bound, '',
    '冪 10・11(並べる列 —— 量子の効きを入れて同じ的で当て直した数の B・位相のずれの和・' + REC + '):', '', RT.recNu, '',
    '**⑥ 表 eta(ヘリウムの粘性 —— 量子の断面積・μPa·s)。**', '', T.eta, '', '古典の式の粘性の高さ(2 つの作り —— 古典の式で当てた数):', '', T.etaCl, '', Fa.eta, '',
    '**⑦ 表 BH・BHM(通常の水素と違う種の対 —— 展開の 1 次だけ・器)。** 核のスピンの数え分け(通常の水素とパラ水素)は入れていない —— パラ水素の行は置かない。', '', T.BH, '', T.BHM, '', Fa.hyd, '',
    '水素の粘性と B の球に均した読み(' + REC + ' —— 向きで u を算術平均した球の形):', '', RT.recEtaH, '', RT.recHS, '',
    '**⑧ 並びの 1 枚(見る所ごと —— どちらが良い、とは書かない。良く成った行と、悪く成った行を、両方そのまま)。**', '', lineTable(J, R), '', Fa.line, '',
    '**⑨ 量子の効きを入れても残る差(「残る」と書く —— 訳は、数えていない)。** ' + REMAIN_NOTE + '。合わない所を、形の当て直しで埋めない。', '', remainTable(J, R), '',
    '**⑩ 数の組が 2 つ在ること・当事者時間・書き分け。** ' + Fa.sets, '', Fa.time, '', Fa.split, '',
    '**⑪ ノブの表。**', '', knobTable(), '',
    '**⑫ 決断事項の候補(原文の文 / 読み / 数 —— 推奨と次点)。** (1) 主の数の組を「量子の効きを入れて当てた数」に替えるか —— 原文: 原仮定者の文(2026-11-29)「' + ORIGINAL[0][1] + '」。数: ⑤(ε がヘリウム +20%・水素 +12% 動く)・⑧(差が縮んだ行と広がった行)。読み: 2 つの粒の式と箱で、数の組を分ける形に成る。推奨: 2 つの粒の式の表は量子で当てた数を主に・箱は古典で当てた数のまま(2 つの組を並べて持つ —— 当てる数の数は気体ごとに 2 のまま)。次点: 全部を古典で当てた数に戻し、量子の効きは表の補正の列としてだけ持つ。得るもの(推奨): 低い温度のヘリウムの B と粘性の差が縮む行。失うもの: 1 つの数の組で全部を読む形。(2) 23.2 K の的を、束縛の状態の項を足した B で当て直すか —— 数: ⑤ の束縛の状態の文。推奨: 次の段で当て直す(止まりの規則より大きい)。次点: いまの数のまま、見る所として並べる。', '',
    '**⑬ 言わないこと。** 量子の効きを入れた列と、古典の式の列の、どちらが良いかは書かない(列をまとめる 1 つの点数を作らない)。量子の効きを、仮説から出した効きと書かない(物理化学の側の決まった補正)。力の形を、仮説から出した形と書かない。残る差の訳は書かない(数えていない)。与えられた値は文献の値・未照合(出典の名は書かない)。箱の数は、この節では数え直していない。'].join('\n');
}
