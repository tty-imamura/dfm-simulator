// 第360便b(統括の検証項目 R536): 気体の圧力 —— 熱力学の関係と、熱の補足を数えた箱の記録の文書の lib。原文・表・数の文・表 6j を、正本と探索の走行の記録から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w360b-thermoreldoc-1';

/** 原文(言葉を変えずに引く —— 探索の lib tests/lib-w358ax-squeeze.mjs・tests/lib-w358as-spinT.mjs・tests/lib-w358av-line.mjs の頭の注に在る字から写した) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の文(2026-11-28)', '「p_0*V_0=n*R*T_0」から、Vを1/2倍すると、pが2倍になる。実際は、両辺で圧縮の仕事量の「p_0*V_0/2=n*R*T_0/2」が増えて、pとTが上がる。']),
  Object.freeze(['原仮定者の文(2026-11-28)', 'つまり、「(p_k*2)*(V_0/2)=n*R*T_k」「p_k=p_0*1.5」「T_k=T_0*1.5」になる。外部との熱交換でTが元に戻るとpも下がる。つまり、「(p_0*2)*(V_0/2)=n*R*T_0」になる。']),
  Object.freeze(['原仮定者の文(2026-11-28)', 'このpがスピンで決まる時、外部からの仕事量で、スピンが上がる経路がある']),
  Object.freeze(['原仮定者の回答(2026-11-27)', '「熱」と「温度」は測り方が違う。熱はエネルギーであり、「スピン＝熱」では運動エネルギーでもある。温度は密度が関係し、熱がどの方向に流れるのかを決める']),
  Object.freeze(['原仮定者の回答(2026-11-28)', 'アプリは、計算が合うものを採用する']),
]);
export const READINGS = Object.freeze([
  '押し返す力の形・引き合い・熱の数え方は、物理化学の形のまま置く。主の候補(力の形)は、物理化学の側の「柔らかい球」と同じ形で、形そのものには仮説に固有の所が無い。「引きずり = 圧力」は、押し返す力の出どころの読みの位置に成る(引きずりで出た、とは書かない)',
  '圧縮の仕事が熱に成って、p と T が上がる —— 圧縮の箱(熱を逃がさない)の T の倍率で数える。原文の例の数(1.5 倍)は仕組みの概算として並べ、箱の数は断熱の式の値の側で読む',
  '熱を逃がすと T が戻り、p が下がる —— 熱を逃がす段(壁を温度 T₀ の熱を通す壁にする)で、戻った T と p の比と、壁へ出た熱 = 仕事 − エネルギーの増え を数える',
  '外からの仕事が、粒どうしの返しを通って熱に成る経路 —— 箱のエネルギーの帳簿(壁の仕事 = エネルギーの増え)で数える。熱力学の関係を、どの置き方の見込みが満たすかを、本節の見る所にする',
  '温度は熱の流れの向きを決める —— 密度の違う 2 つの部屋を熱を通す壁でつなぎ、流れが止まったときに等しく成るのが、運動から読む温度 T_kin か、圧力から読む温度 T_p かを数える',
  '物差しは計算の数。主の候補の箱が熱力学の関係を外さないこと(数えた確かさの内で)と、並べる列の箱が外す大きさを、どちらも数で書く',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);
const fx = (d) => (x) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : nz(x.toFixed(d));
const f1 = fx(1), f2 = fx(2), f3 = fx(3), f4 = fx(4), f5 = fx(5);
const sg = (x, f) => (x === null || x === undefined) ? '—' : (x >= 0 ? '+' : '') + f(x);
const pm = (v, e, f) => (e === null || e === undefined) ? f(v) : `${f(v)} ± ${f(e)}`;
const zs = (z) => (z === null || z === undefined) ? '—' : sg(z, f1) + 'σ';
const FN = Object.freeze({ mirror: '並べる列(鏡の形)', force: '主の候補(力の形・当て直した数)', forceOld: '力の形(これまでの当ての数)' });
const row = (R, id) => R.rows.find((q) => q.id === id);
const dn = (P, n) => P.DoverN[P.Dn.indexOf(n)];
const dnE = (P, n) => (P.boot['Dn' + n] ? P.boot['Dn' + n].sd : null);

/** ⓪ 鏡の形の位置(〔第359便b〕の族の、どの点か) */
export function headPara() {
  return '鏡の形(本節の並べる列)は、〔第359便b〕の式 σ = A_X (u_X ÷ g_E)^p ln(D_s ÷ σ) の族で、スピンの速さの温度への依り方の指数 0・冪 1/3 の点 —— 粘性の温度への依り方を決める線 p × (1/2 − 指数) = 1/6 の上の点(近づく速さで決まる距離の所で、鏡のように跳ね返る)。原仮定者の回答(2026-11-28)で、線の上の点として採った。原仮定者の回答(2026-11-29)で、気体の圧力の主の候補は力の形(冪 12)に替わり、この点は並べる列に回して、記録として残す。〔第359便b〕の正本と記録に在るのは、同じ族の別の点(指数 1/2)で、指数 0・冪 1/3 の点の数は、本節の探索の走行の記録 `tests/data-w360b-gasboxrec.json` に在る。';
}
/** 表(正本 J と記録 R から) */
export function tablesOf(J, R) {
  const T = {}, M = J.pred.mirror, F = J.pred.force, O = J.pred.forceOld;
  const zrow = (k, nm) => { const z = J.zero[k]; const worst = Math.max(...z.rows.map((r) => r.rel)); return `| ${nm} | ${z.n} | ${worst === 0 ? '0(bit で同じ)' : worst.toExponential(1)} | ${z.ok} |`; };
  T.zero = ['| 零試験(記録の面の点から当て直した見込みの真ん中の数 = 記録の見込みの数) | 比べた数 | 相対の差の最大 | 真偽 |', '|---|---|---|---|',
    zrow('mirror', '鏡の形(密度 0.05 → 0.1・粒 216)'), zrow('force', '力の形・当て直した数(同)'), zrow('forceOld', '力の形・これまでの当ての数(同)'), zrow('mirrorThin216', '鏡の形の薄い側(密度 0.0125 → 0.025・濃い側の面の外挿)'), zrow('mirrorN125', '鏡の形(粒 125 の壁の面の分)'),
    `| 記録の型(行 ${J.shape.nRows}・面の点 3 × ${R.surf.mirror.rows.length}・節ごとの数) | — | — | ${J.shape.ok} |`,
    `| B の口(力の形: 積分を直に呼んだ数と、ln T の 6 次の当ての外れ ${J.bMouth.polyErr.toExponential(1)}・鏡の形: 3 点を通る) | ${J.bMouth.T.length} 温度 | — | ${J.bMouth.ok} |`].join('\n');
  const pr = (nm, P, n1) => `| ${nm} | ${P.n0} → ${P.n1} | ${f4(P.A)} | ${f4(P.Ap)} | ${P.App === null ? '—(記録なし)' : f4(P.App)} | ${pm(P.B, P.boot.B.sd, f4)} | ${pm(P.AmB, P.boot.AmB.sd, f4)} | ${f4(P.v1)} | ${f2(P.fit.chi2Z)}・${f2(P.fit.chi2U)} |`;
  T.pred = ['| 形 | 密度 | 見込み A(箱の置き方) | A′(+ 壁の面の分・読み) | A″(+ 全部の u の面の分・読み) | B(熱力学の関係を満たす置き方) | A − B | 押しの外れの 1 次の式 | 当ての χ²(Z・u) |', '|---|---|---|---|---|---|---|---|---|',
    pr('並べる列(鏡の形)', M), pr('並べる列(鏡の形)—— 薄い側', J.pred.mirrorThin216), pr('並べる列(鏡の形)—— 粒 125', J.pred.mirrorN125), pr('主の候補(力の形・当て直した数)', F), pr('力の形(これまでの当ての数・刻み 0.002)', O)].join('\n');
  const sq = (id) => J.squeeze.find((s) => s.id === id);
  const cmpCell = (s, k) => (s.cmp[k] ? `${sg(s.cmp[k].diff, f4)}(${zs(s.cmp[k].z)})` : '—');
  const thinM = sq('C-mirror-thin-vw001-Tratio'), denseM = sq('C-mirror-dense-Tratio'), denseF = sq('C-force-dense-Tratio'), denseO = sq('C-forceOld-dense-Tratio'), thinO = sq('C-forceOld-thin-vw001-Tratio');
  const cyc = J.cycle.diffs.find((d) => d.set === 'all'), c31 = J.cycle31.primary;
  T.side = ['| 見る所 | 並べる列(鏡の形 —— 指数 0・冪 1/3) | 主の候補(力の形・冪 12 —— 当て直した数) | 力の形(これまでの当ての数) | 熱力学の関係を満たす置き方なら |', '|---|---|---|---|---|',
    `| 外れの大きさ Δ ÷ (nT₀)・密度 0.0125(面から) | ${pm(dn(M, 0.0125), dnE(M, 0.0125), f4)} | ${pm(dn(F, 0.0125), dnE(F, 0.0125), f4)} | ${pm(dn(O, 0.0125), dnE(O, 0.0125), f4)} | 0 |`,
    `| 同・密度 0.05 | ${pm(dn(M, 0.05), dnE(M, 0.05), f4)} | ${pm(dn(F, 0.05), dnE(F, 0.05), f4)} | ${pm(dn(O, 0.05), dnE(O, 0.05), f4)} | 0 |`,
    `| 同・密度 0.1 | ${pm(dn(M, 0.1), dnE(M, 0.1), f4)} | ${pm(dn(F, 0.1), dnE(F, 0.1), f4)} | ${pm(dn(O, 0.1), dnE(O, 0.1), f4)} | 0 |`,
    `| 1 次の式の値 Δ ÷ (nT) = −nTB′ − U ÷ (NT)(密度 0.0125) | ${f5(J.first.mirror.confE)} − (${f5(J.first.mirror.boxU)}) = ${sg(J.first.mirror.delta1, f4)} | ${f5(J.first.force.confE)} − ${f5(J.first.force.boxU)} = ${sg(J.first.force.delta1, f5)} | — | 0 |`,
    `| 1 周(0.05 → 0.1)の ∮dQ/T(面からの式・N あたり・k の単位) | ${pm(M.cyc, M.boot.cyc.sd, f4)} | ${pm(F.cyc, F.boot.cyc.sd, f4)} | ${pm(O.cyc, O.boot.cyc.sd, f4)} | 0 |`,
    `| 濃い側の圧縮の箱 T の倍率(粒 216・種 8)| ${pm(denseM.box, denseM.boxSe, f4)} | ${pm(denseF.box, denseF.boxSe, f4)} | ${pm(denseO.box, denseO.boxSe, f4)} | — |`,
    `| 箱 − A′ | ${cmpCell(denseM, 'Ap')} | ${cmpCell(denseF, 'Ap')} | ${cmpCell(denseO, 'Ap')} | — |`,
    `| 箱 − B | ${cmpCell(denseM, 'B')} | ${cmpCell(denseF, 'B')} | ${cmpCell(denseO, 'B')} | 0 |`,
    `| 薄い側の圧縮の箱(0.0125 → 0.025・種 8 / 11) | ${pm(thinM.box, thinM.boxSe, f4)}(A′ ${cmpCell(thinM, 'Ap')}・B ${cmpCell(thinM, 'B')}) | (当て直した数では数えていない) | ${pm(thinO.box, thinO.boxSe, f4)}(1 次の式 ${cmpCell(thinO, 'v1')}) | — |`,
    `| 箱で直に回した 1 周(鏡の形 − 定数の σ + 引き合い・粒 125・前に見た 9 本) | ${pm(cyc.diff, cyc.sigma, f4)}(0 から ${zs(cyc.zFrom0)}・面からの式の値 ${f4(cyc.pred)} から ${zs(cyc.zFromPred)}) | (数えていない) | (数えていない) | 0 |`,
    `| 同・走行の前に固定した 31 本(主 —— Σ″) | ${pm(c31.diff, c31.sigma, f4)}(0 から ${zs(c31.z0)}・面からの式の値から ${zs(c31.zP)} —— 先に固定した判定の線では「${c31.read}」に当たる) | (数えていない) | (数えていない) | 0 |`].join('\n');
  const sqRow = (s, nm) => `| ${nm} | ${s.nSeeds} | ${pm(s.box, s.boxSe, f4)} | ${['A', 'Ap', 'App', 'B', 'v1'].map((k) => (s.cmp[k] ? `${f4(s.cmp[k].pred)}・${sg(s.cmp[k].diff, f4)}・${zs(s.cmp[k].z)}` : '—')).join(' | ')} |`;
  T.squeeze = ['| 圧縮の箱(探索の走行の記録) | 種 | T の倍率(平均 ± 種の標準偏差 ÷ √本数) | A(見込み・差・σ) | A′ | A″ | B | 1 次の式 |', '|---|---|---|---|---|---|---|---|',
    sqRow(denseM, '鏡の形・濃い側(0.05 → 0.1・粒 216・壁 0.01)'), sqRow(sq('C-mirror-dense-N125-vw005-Tratio'), '鏡の形・濃い側(粒 125・壁 0.005)'), sqRow(thinM, '鏡の形・薄い側(0.0125 → 0.025・壁 0.01)'), sqRow(sq('C-mirror-thin-vw002-Tratio'), '鏡の形・薄い側(壁 0.02)'),
    sqRow(denseF, '力の形・当て直した数・濃い側(刻み 0.001)'), sqRow(denseO, '力の形・これまでの当ての数・濃い側(刻み 0.002)'), sqRow(thinO, '力の形・これまでの当ての数・薄い側(壁 0.01)'), sqRow(sq('C-forceOld-thin-vw0005-Tratio'), '力の形・これまでの当ての数・薄い側(壁 0.005)')].join('\n');
  const fr = (q, nm) => `| ${nm} | ${q.Bsrc} | ${f4(q.TB1)} | ${f5(q.confE)} | ${pm(q.boxU, q.boxUse, f5)}(種 ${q.nSeeds}) | ${sg(q.delta1, f5)} | ${sg(q.surfDoverN, f5)} |`;
  T.first = ['| 形 | B(T) の口 | T B′(T₀)(器の単位) | 配置のエネルギー −nTB′ ÷ T(密度 0.0125) | 箱の U ÷ (NT)(記録) | 1 次の形 Δ ÷ (nT) | 面から当てた Δ ÷ (nT₀) |', '|---|---|---|---|---|---|---|',
    fr(J.first.mirror, '並べる列(鏡の形)—— 箱の U は壁の箱の圧縮の前の窓(周期の箱の記録なし)'), fr(J.first.force, '主の候補(力の形・当て直した数)—— 箱の U は周期の箱')].join('\n');
  const cr = (form, set, nm) => { const q = J.cycle.rows.find((r) => r.form === form && r.set === set); return `| ${nm} | ${q.n} | ${pm(q.sigma2, q.se, f4)} | ${pm(q.hit, q.hitSe, f4)} |`; };
  const dr = (d, nm) => `| ${nm} | ${pm(d.diff, d.sigma, f4)} | ${zs(d.zFrom0)} | ${zs(d.zFromPred)} | ${d.read} |`;
  T.cycle = ['| 箱(1 周: 熱を逃がさない圧縮 → 体積を保って冷ます → T₀ の壁で膨らます・粒 125) | 種 | Σ″(主の数え) | Σ′_当たり |', '|---|---|---|---|',
    cr('mirror', 'all', '鏡の形(先に決めた 6 本 + 足した 3 本)'), cr('constSigma', 'all', '定数の σ 0.856 + 引き合い(熱力学の関係を満たす箱)'), cr('hardSphere', 'all', '硬い球(σ 0.856・引き合い 0)'), cr('mirror', 'decided', '鏡の形(先に決めた 6 本)'), cr('constSigma', 'decided', '定数の σ + 引き合い(先に決めた 6 本)')].join('\n')
    + '\n\n' + ['| 差(鏡の形 − 定数の σ + 引き合い) | Σ″ の差 | 0 から | 面からの式の値から | 読み |', '|---|---|---|---|---|', dr(J.cycle.diffs[0], '9 本'), dr(J.cycle.diffs[1], '先に決めた 6 本')].join('\n');
  const WN = { new31: '走行の前に固定した 31 本(主)', all40: '40 本(前に見た 9 本 + 固定した 31 本 —— 並べる)' }, FN3 = { mirror: '鏡の形', constSigma: '定数の σ + 引き合い', hardSphere: '硬い球(道具の偏りの目安)' };
  T.cycle31 = ['| 箱(粒 125) | 組 | 種 | Σ″(主の数え) | Σ′_当たり(並べる) |', '|---|---|---|---|---|']
    .concat(J.cycle31.rows.map((r) => `| ${FN3[r.form]} | ${WN[r.which]} | ${r.n} | ${pm(r.sigma2, r.se2, f5)} | ${pm(r.hit, r.seHit, f5)} |`))
    .concat(J.cycle31.hardSphere === 'あり' ? [] : [`| 硬い球(道具の偏りの目安) | 走行の前に固定した 31 本 | — | ${J.cycle31.hardSphere} | — |`]).join('\n')
    + '\n\n' + ['| 差(鏡の形 − 定数の σ + 引き合い) | 数え方 | 差 | 0 から | 面からの式の値から | 先に固定した判定の線に当てた読み |', '|---|---|---|---|---|---|']
    .concat(J.cycle31.diffs.map((d) => `| ${WN[d.which]} | ${d.est === 'sigma2' ? 'Σ″(主)' : 'Σ′_当たり(圧縮の揺れを引かない)'} | ${pm(d.diff, d.sigma, f5)} | ${zs(d.z0)} | ${zs(d.zP)} | 「${d.read}」に当たる |`)).join('\n');
  return T;
}
/** 記録の表(熱の補足・水素・粘性・2 つの粒の式) */
export function recTablesOf(J, R) {
  const T = {}, v = (id) => row(R, id), mv = (id, f = f4) => { const q = v(id); return pm(q.value, q.width, f); };
  const tkinEq = v('R-mirror-rTkin').ref ? v('R-mirror-rTkin').ref.TkinEqual.rTp : null;
  T.heat = ['| 量(探索の走行の記録) | 並べる列(鏡の形) | 力の形(これまでの当ての数 —— 当て直す前の数の組での記録) | 見る所 |', '|---|---|---|---|',
    `| 圧縮の T の倍率(熱を逃がさない・密度 0.0125 → 0.025) | ${mv('H-mirror-Tratio')}(種 2・壁 0.02) | ${mv('H-forceOld-Tratio')}(種 4・壁 0.01) | 断熱の式の値の側(原文の例の 1.5 倍は概算) |`,
    `| 熱を逃がした後の T_kin ÷ T₀ | ${mv('H-mirror-T2overT0')} | ${mv('H-forceOld-T2overT0')} | 1 |`,
    `| 熱を逃がした後の p の比(ビリアル) | ${mv('H-mirror-pv2')} | ${mv('H-forceOld-pv2')} | 2 × 押しの外れの比(T が戻ったとき) |`,
    `| 壁へ出た熱 ÷ (N T₀) | ${mv('H-mirror-heatOutNT0')} | ${mv('H-forceOld-heatOutNT0')}(仕事 ${mv('H-forceOld-workNT0')} − エネルギーの増え ${mv('H-forceOld-dENT0')}) | 仕事 − エネルギーの増え |`,
    `| 2 つの部屋(密度 0.05 と 0.0125・粒 216 ずつ)の T_kin の比 | ${mv('R-mirror-rTkin')}(種 6) | ${mv('R-forceOld-rTkin')}(種 6・窓 600) | 「T_kin が等しい」1 |`,
    `| 2 つの部屋の T_p の比(ビリアル) | ${mv('R-mirror-rTpVir')} | ${mv('R-forceOld-rTpVir')} | 「T_kin が等しい」なら ${f4(tkinEq)}・「T_p が等しい」なら 1 |`,
    `| 共有の壁の温度 ÷ T₀ | ${mv('R-mirror-TwOverT0')} | ${mv('R-forceOld-TwOverT0')} | 1 の近く |`].join('\n');
  const h2 = J.h2;
  T.h2 = ['| 水素の圧縮(密度 0.0125 → 0.025・粒 125・種 8) | 数 | 見る所 | 差 |', '|---|---|---|---|',
    `| T_eq の倍率(当て直した数 —— 走行の前に固定した主の見る所) | ${pm(h2.box, h2.boxSe, f4)} | 1 次の式 ${f4(h2.v1)} | ${sg(h2.diffV1, f4)}(${zs(h2.zV1)}) |`,
    `| T_kin の倍率(当て直した数 —— 並べる) | ${mv('H2-force-TkinRatio')} | 1 次の式 ${f4(h2.v1)} | 種の標準偏差 ${f3(v('H2-force-TkinRatio').sd)}(並進と回転の分け方の揺れ) |`,
    `| T_eq の倍率(これまでの当ての数 —— 後から足した列) | ${pm(h2.old, h2.oldSe, f4)} | — | 当て直した数との差 ${sg(h2.newMinusOld, f4)}(${zs(h2.zNewOld)}・訳は分けていない) |`,
    `| T_kin の倍率(これまでの当ての数) | ${mv('H2-forceOld-TkinRatio')} | — | — |`,
    `| 薄い極限 2^{2/5} | ${f4(h2.thin)} | — | T_eq − 薄い極限 ${sg(h2.diffThin, f4)} |`].join('\n');
  const V5 = v('V-force-N512-tc10'), V2 = v('V-force-N216-tc10'), VO = v('V-forceOld-N216-tc10'), E2 = v('V-force-eta2-300');
  T.visc = ['| 粘性(ヘリウム・300 K・密度 0.05・積む長さ 10 —— μPa·s) | 数 | 種ごと | 2 つの粒の式との差 |', '|---|---|---|---|',
    `| 箱・粒 512(当て直した数・刻み 0.001) | ${pm(V5.value, V5.width, f1)} | ${V5.perSeed.map(f1).join('・')} | ${sg((V5.value / E2.value - 1) * 100, f0p)}% |`,
    `| 箱・粒 216(当て直した数・刻み 0.002 —— 1 本が保ちの門を越えた) | ${pm(V2.value, V2.width, f1)} | ${V2.perSeed.map(f1).join('・')} | ${sg((V2.value / E2.value - 1) * 100, f0p)}% |`,
    `| 箱・粒 216(これまでの当ての数・1 本) | ${f1(VO.value)} | 1 本 | ${sg((VO.value / E2.value - 1) * 100, f0p)}%(同じ条件の 3 本と並べると低い端) |`,
    `| 2 つの粒の式(当て直した数・種 5) | ${pm(E2.value, E2.width, f2)} | ${E2.perSeed.map(f2).join('・')} | — |`].join('\n');
  const B = (gas, TK) => v(`M-mirror-${gas}-B${TK}`);
  T.pair = ['| 見る所(2 つの粒の式 —— 300 K ほか) | 並べる列(鏡の形 —— 指数 0・冪 1/3・本節の記録) | 主の候補(力の形) | 〔第359便b〕の点(指数 1/2) |', '|---|---|---|---|',
    `| ヘリウムの粘性 300 K(μPa·s) | ${mv('M-mirror-He-eta300', f2)} | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| ヘリウムの粘性の温度への依り方(100〜500 K の傾き) | ${mv('M-mirror-He-slope', f5)} | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| ヘリウムの押しの外れ 223.152 K(cm³/mol) | ${pm(B('He', 223.152).value, B('He', 223.152).width, f2)} | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| ヘリウムの自己拡散 × 密度 ÷ 粘性 300 K | ${mv('M-mirror-He-rhoDeta300', f3)}(種 9) | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| 水素の粘性 300 K(μPa·s) | ${mv('M-mirror-H2-eta300', f2)} | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| 水素の粘性の温度への依り方 | ${mv('M-mirror-H2-slope', f3)} | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| パラ水素の押しの外れ 80 K・50 K(cm³/mol —— 箱は通常とパラを分けない) | ${pm(B('H2', 80).value, B('H2', 80).width, f2)}・${pm(B('H2', 50).value, B('H2', 50).width, f2)} | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| 水素の自己拡散 × 密度 ÷ 粘性 300 K | ${mv('M-mirror-H2-rhoDeta300', f3)}(種 9) | 〔第360便a〕の表 | 〔第359便b〕の正本 |`,
    `| ヘリウムの押しの外れ 5.2〜20 K(古典の式) | ${R.rows.filter((q) => /^M-mirror-He-lowB/.test(q.id)).map((q) => f1(q.value)).join('・')} | 〔第360便a〕の表 | — |`].join('\n');
  return T;
}
const f0p = fx(0);
/** ノブの表(6 列) */
export const KNOB_ROWS = Object.freeze([
  ['見込みの揺らし(面の点を誤差で揺らして当て直す回数と種)', '見込みの誤差を、面の点の散りから読む', '200 回・種 12345(振っていない —— 探索の手順のまま)', '見込みの誤差(B の ± 0.001 の桁)', '見込みの真ん中の数(揺らしに依らない)', '対照'],
  ['壁の面の分の読み(A′ = 引き合いだけ・g = 1/A″ = 全部の u と g = e^{−u/T₀})', '壁の箱と周期の箱の違いを、見込みの側で読む', '2 通り(A′・A″ —— 鏡の形は A′ だけ)', '見込み A′・A″ の T の倍率(力の形で 0.0011 の違い)', '見込み B・外れの大きさ', '候補'],
  ['判定の言葉の線', '箱と見込みの差の読みの言葉をそろえる', '≤ 2σ「来る」・≥ 5σ「来ない」(探索の線のまま —— 変えていない)', '表の言葉', '数(差と σ)', '候補'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|'].concat(KNOB_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
}
/** 数の文(正本と記録から) */
export function factsOf(J, R) {
  const F = {}, M = J.pred.mirror, Fo = J.pred.force, sq = (id) => J.squeeze.find((s) => s.id === id);
  const dM = sq('C-mirror-dense-Tratio'), dF = sq('C-force-dense-Tratio'), dO = sq('C-forceOld-dense-Tratio'), cyc = J.cycle.diffs[0];
  F.force = `主の候補(力の形・当て直した数の組)の箱は、熱力学の関係を、数えた確かさの内で満たす: 面から当て直した外れの大きさ Δ ÷ (nT₀) は密度 0.05・0.0707・0.1 で ${[0.05, 0.0707, 0.1].map((n) => pm(dn(Fo, n), dnE(Fo, n), f4)).join('・')}、1 周の ∮dQ/T は ${pm(Fo.cyc, Fo.boot.cyc.sd, f4)}(どれも誤差の 2 倍の内)。濃い側の圧縮の箱 ${pm(dF.box, dF.boxSe, f4)}(種 8)は、関係を満たす置き方の見込み B ${f4(Fo.B)} と ${sg(dF.cmp.B.diff, f4)}(${zs(dF.cmp.B.z)} —— 「来る」)、箱の置き方の見込み A′ ${f4(Fo.Ap)} と ${sg(dF.cmp.Ap.diff, f4)}(${zs(dF.cmp.Ap.z)})・A ${f4(Fo.A)} と ${zs(dF.cmp.A.z)}(どちらも 2σ と 5σ の間)。A′ と B は見分けていない —— 見込みの側が、面の散りと刻みで 0.003 動く(見込みの A − B は、当て直した数・刻み 0.001 で ${pm(Fo.AmB, Fo.boot.AmB.sd, f4)}、これまでの当ての数・刻み 0.002 で ${pm(J.pred.forceOld.AmB, J.pred.forceOld.boot.AmB.sd, f4)} —— 符号が替わった)。位置のエネルギーを持つ箱なので、式の上では関係を満たす —— 数えた数は、それと矛盾しない。`;
  F.mirror = `並べる列(鏡の形)の箱は、熱力学の関係を外す: 外れの大きさ Δ ÷ (nT₀) は密度 0.0125・0.05・0.1 で ${[0.0125, 0.05, 0.1].map((n) => f4(dn(M, n))).join('・')}(揺らしの平均 ${[0.0125, 0.05, 0.1].map((n) => f4(M.boot['Dn' + n].m)).join('・')} —— 密度にほぼ比例)。濃い側の圧縮の箱 ${pm(dM.box, dM.boxSe, f4)}(種 8)は、箱の置き方の見込み A′ ${f4(M.Ap)} と ${sg(dM.cmp.Ap.diff, f4)}(${zs(dM.cmp.Ap.z)})、関係を満たす置き方の見込み B ${f4(M.B)} と ${sg(dM.cmp.B.diff, f4)}(${zs(dM.cmp.B.z)} —— 「来ない」)。1 周の ∮dQ/T は面からの式で ${pm(M.cyc, M.boot.cyc.sd, f4)}(N あたり・k の単位)。実在の気体の 1 気圧・300 K に密度の 1 次で縮めた目安(読み)は Δ ≈ 1.5e-4 × p。`;
  F.first = `1 次の式の値(密度 0.0125): 鏡の形は、配置のエネルギー −nTB′ ÷ T = ${sg(J.first.mirror.confE, f5)}(記録の 3 点の B から)に対して、箱の U ÷ (NT) は ${f5(J.first.mirror.boxU)}(壁の箱の圧縮の前の窓 —— 引き合いだけ)で、Δ ÷ (nT) の 1 次の形は ${sg(J.first.mirror.delta1, f4)}(面から当てた ${f4(J.first.mirror.surfDoverN)} と並ぶ —— 差 ${sg(J.first.mirror.fromSurfMinusFirst, f5)})。力の形は ${sg(J.first.force.confE, f5)}(積分から)に対して箱 ${pm(J.first.force.boxU, J.first.force.boxUse, f5)}(周期の箱・種 2)で ${sg(J.first.force.delta1, f5)}(箱の Z ${pm(J.first.force.boxZ, J.first.force.boxZse, f5)}・式 1 + Bn ${f5(J.first.force.Z1)})。鏡の形の箱は、式の配置のエネルギー(σ が近づく速さで縮む分の蓄え)を持たない —— これが外れの芯の分。`;
  const g31 = (w, e) => J.cycle31.diffs.find((d) => d.which === w && d.est === e), p31 = g31('new31', 'sigma2'), h31 = g31('new31', 'hit'), a40 = g31('all40', 'sigma2');
  F.cycle = `箱で直に回した 1 周(粒 125・鏡の形と、定数の σ + 引き合いの箱の差): 前に見た 9 本ずつでは、Σ″ の差 ${pm(cyc.diff, cyc.sigma, f4)}(0 から ${zs(cyc.zFrom0)}・面からの式の値 ${f4(cyc.pred)} から ${zs(cyc.zFromPred)})で、見分けられなかった。原仮定者の回答(2026-11-29)を受けて、種・数え方・判定の線を走行の前に固定して、新しい 31 本ずつを足した。新しい 31 本だけ(主)で ${pm(p31.diff, p31.sigma, f4)}(0 から ${zs(p31.z0)}・面からの式の値から ${zs(p31.zP)})—— 先に固定した判定の線では「${p31.read}」に当たる。圧縮の揺れを引かない数え方(Σ′_当たり)では ${pm(h31.diff, h31.sigma, f4)}(0 から ${zs(h31.z0)})で、「${h31.read}」に当たる。40 本(並べる)では ${pm(a40.diff, a40.sigma, f4)}(0 から ${zs(a40.z0)}・面からの式の値から ${zs(a40.zP)})。道具の偏り(ゆっくりでない分)は、硬い球 ${pm(J.cycle.toolBias.hardSphere, J.cycle.toolBias.hardSphereSe, f4)}・定数の σ + 引き合い ${pm(J.cycle.toolBias.constSigma, J.cycle.toolBias.constSigmaSe, f4)}(どちらも負の側)。`;
  const v = (id) => row(R, id);
  F.heat = `熱の補足を数えた箱は、鏡の形と力の形で同じ向きに出る: 圧縮で T が上がり(薄い側で ${f3(v('H-mirror-Tratio').value)}・${f3(v('H-forceOld-Tratio').value)} 倍)、熱を逃がすと T は ${f3(v('H-mirror-T2overT0').value)}・${f3(v('H-forceOld-T2overT0').value)} T₀ へ戻り、p の比(ビリアル)は ${f3(v('H-mirror-pv2').value)}・${f3(v('H-forceOld-pv2').value)} に下がる。2 つの部屋で流れが止まったときに等しく成るのは T_kin(比 ${pm(v('R-mirror-rTkin').value, v('R-mirror-rTkin').width, f3)}・${pm(v('R-forceOld-rTkin').value, v('R-forceOld-rTkin').width, f3)})で、T_p は押しの外れの分だけ違う。力の形の数は、当て直す前の数の組での記録(当て直しで動く分は、強さ・引き合いの数で 1% 未満)。`;
  return F;
}
/** 申告(そのまま) */
export function declTable(R) {
  return ['| 申告 | 中身 | 表での扱い |', '|---|---|---|',
    '| 刻みの門越え | 力の形のこれまでの当て(刻み 0.002)で、面の 6 点の保ちが門 1e-4 を越えた(1.4〜2.6e-4)・圧縮の箱の 1 本の帳簿が 1.7e-4。半分の刻み(0.001)で面と圧縮を数え直した数(当て直した数)では、面 18 本・圧縮 8 本とも門の内。粘性の粒 216 の 1 本(刻み 0.002)が 1.13e-4 | 主の数は刻み 0.001 の数。刻み 0.002 の数は「これまでの当ての数」の行に札つきで残す |',
    '| 後から足した列 | 水素の圧縮の、これまでの当ての数の T_eq の倍率(種ごとの散りを見た後に足した列) | 当て直した数の T_eq は走行の前に固定した見る所。後から足した列は、その札で並べる |',
    '| 途中で足した数え方と種 | 箱で直に回した 1 周の、当たるたびの数えと Σ″ は、走行の途中で足した数え方。種は 6 本 → 9 本(6 本の差を見た後に足した)。濃い側の鏡の形の圧縮も、決めの 4 本の後に 4 本を足した | 6 本の数と 9 本の数を両方書く・先に決めた窓 30 の数えも探索の記録に在る |',
    '| 窓・落ち着きを縮めた | 圧縮の箱の落ち着き・窓を、1 本 6 分の内に収めるため、走行の前に縮めた(鏡の形 30・100/力の形 20・80) | 同じ条件の種どうしで平均 |',
    `| 走行の前に固定した 31 本 | 箱で直に回した 1 周に、種・数え方・判定の線を走行の前に固定して(${R.cyclePlan.fixedAt})、新しい 31 本ずつを足した(最初の走行 ${R.cyclePlan.firstRunAt})。主は新しい 31 本だけ(前の 9 本は、もう見た数)。硬い球: ${R.cyclePlan.hardSphere} | 主(31 本)と並べる(40 本)を書き分ける |`,
    '| 取り下げた読み 2 つ | 探索の記録で、取り下げた(濃い側で速い出会いが少ない、と、種の散りが重心の動き、の 2 つ) | 表に入れていない |'].join('\n');
}
/** 決断事項の候補 */
export function decisionText(J) {
  const Fo = J.pred.force, sq = J.squeeze.find((s) => s.id === 'C-force-dense-Tratio');
  return [
    '1. **【原仮定者】主の候補の箱と熱力学の関係を、公開の文に書く言い方**',
    '   - 原文: 原仮定者の回答(2026-11-28)「アプリは、計算が合うものを採用する」。',
    `   - 数: 力の形の箱 − B = ${sg(sq.cmp.B.diff, f4)}(${zs(sq.cmp.B.z)})・箱 − A′ = ${sg(sq.cmp.Ap.diff, f4)}(${zs(sq.cmp.Ap.z)})・Δ ÷ (nT₀) は誤差の 2 倍の内・1 周 ${pm(Fo.cyc, Fo.boot.cyc.sd, f4)}。鏡の形は B から 13σ・Δ ÷ (nT₀) 0.004〜0.038。`,
    '   - 読み: 位置のエネルギーを持つ箱なので、式の上では関係を満たす。数えた数は、それと矛盾しない。',
    '   - **推奨**: 「この箱は、熱力学の関係を、数えた確かさ(外れの大きさで ± 0.002)の内で満たす」と書く。得るもの: 主の候補の性質を、数の幅つきで書ける。失うもの: A′ との 3.3σ の訳(壁の面の分の読みと、見込みの面の散り)は分けないまま残る。',
    '   - **次点**: 濃い側の面を種 4 にして見込みを当て直してから書く。得るもの: 見込みの側の 0.003 の動きの訳。失うもの: 走行 1 時間ほど。',
    '2. **(統括で決められる)箱で直に回した 1 周の読みを、公開の文にどう書くか**',
    `   - 数: 走行の前に固定した 31 本で、Σ″ の差 ${pm(J.cycle31.primary.diff, J.cycle31.primary.sigma, f4)}(先に固定した判定の線では「${J.cycle31.primary.read}」に当たる)・Σ′_当たりでは「${J.cycle31.diffs.find((d) => d.which === 'new31' && d.est === 'hit').read}」に当たる。`,
    '   - **推奨**: 主の読み(Σ″・31 本)と、並べる読み(Σ′_当たり・40 本)を両方、判定の線に当てた読みとして並べる(言い切らない)。得るもの: 走行の前の決めのとおりの読み。失うもの: 数え方で読みが替わる所は残る。',
    '   - **次点**: Σ′_当たりの読みを主に書く(圧縮の揺れを引かない数え方 —— 走行の前の決めとは違う)。',
  ].join('\n');
}
/** 表 6j(PAPER_PLAN の論文 5 —— 正本と記録から) */
export function table6j(J, R) {
  const M = J.pred.mirror, Fo = J.pred.force, sq = (id) => J.squeeze.find((s) => s.id === id), dM = sq('C-mirror-dense-Tratio'), dF = sq('C-force-dense-Tratio'), cyc = J.cycle.diffs[0], v = (id) => row(R, id);
  return ['| 量 | 主の候補(力の形・冪 12 —— 当て直した数) | 並べる列(鏡の形 —— 指数 0・冪 1/3) | 熱力学の関係を満たす置き方なら |', '|---|---|---|---|',
    `| 外れの大きさ Δ ÷ (nT₀)(密度 0.05・0.1 —— 面から) | ${pm(dn(Fo, 0.05), dnE(Fo, 0.05), f4)}・${pm(dn(Fo, 0.1), dnE(Fo, 0.1), f4)} | ${f4(dn(M, 0.05))}・${f4(dn(M, 0.1))} | 0 |`,
    `| 1 次の式の値 Δ ÷ (nT)(密度 0.0125) | ${sg(J.first.force.delta1, f5)} | ${sg(J.first.mirror.delta1, f4)} | 0 |`,
    `| 濃い側の圧縮の箱 − 見込み B(関係を満たす置き方) | ${sg(dF.cmp.B.diff, f4)}(${zs(dF.cmp.B.z)}) | ${sg(dM.cmp.B.diff, f4)}(${zs(dM.cmp.B.z)}) | 0 |`,
    `| 濃い側の圧縮の箱 − 見込み A′(箱の置き方 + 壁の面の分) | ${sg(dF.cmp.Ap.diff, f4)}(${zs(dF.cmp.Ap.z)}) | ${sg(dM.cmp.Ap.diff, f4)}(${zs(dM.cmp.Ap.z)}) | — |`,
    `| 1 周の ∮dQ/T(面からの式) | ${pm(Fo.cyc, Fo.boot.cyc.sd, f4)} | ${pm(M.cyc, M.boot.cyc.sd, f4)} | 0 |`,
    `| 箱で直に回した 1 周(鏡の形 − 定数の σ + 引き合い・走行の前に固定した 31 本・Σ″) | (数えていない) | ${pm(J.cycle31.primary.diff, J.cycle31.primary.sigma, f4)}(0 から ${zs(J.cycle31.primary.z0)} —— 先に固定した判定の線では「${J.cycle31.primary.read}」に当たる。前に見た 9 本では ${pm(cyc.diff, cyc.sigma, f4)}) | 0 |`,
    `| 水素の圧縮の T_eq の倍率(1 次の式 ${f4(J.h2.v1)}) | ${pm(J.h2.box, J.h2.boxSe, f4)}(${zs(J.h2.zV1)}) | (数えていない) | — |`,
    `| 熱を逃がした後の T ÷ T₀(薄い側) | ${f3(v('H-forceOld-T2overT0').value)}(当て直す前の数の組での記録) | ${f3(v('H-mirror-T2overT0').value)} | 1 |`,
    `| 2 つの部屋の T_kin の比 | ${f3(v('R-forceOld-rTkin').value)}(当て直す前の数の組での記録) | ${f3(v('R-mirror-rTkin').value)} | 「T_kin が等しい」1 |`].join('\n');
}

export const HEAD = '〔第360便b — 論文 5 の気体の圧力: 熱力学の関係と、熱の補足を数えた箱の記録 —— 主の候補(力の形・冪 12)の箱と、並べる列(鏡の形 —— 指数 0・冪 1/3)の外れの大きさ: 原仮定者の文(2026-11-27)・原仮定者の文(2026-11-28)・原仮定者の回答(2026-11-27)・原仮定者の回答(2026-11-28)・原仮定者の回答(2026-11-29)・統括の検証項目 R536(**診断と文書だけ —— アプリ(beta と root の html)・エンジン・内蔵の本・既存の lib と正本と節は変えていない・physics の鍵は足していない**・器 `tests/exp-w360b-thermorel.mjs`(版 w360b-thermorel-1)・lib `tests/lib-w360b-thermorel.mjs`(版 w360b-thermorel-lib-1)・文書の lib `tests/lib-w360b-thermoreldoc.mjs`・正本 `tests/out/thermorel-360b.json`・段 `thermorel-360b`・探索の走行の記録 `tests/data-w360b-gasboxrec.json`)〕';
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
/** 節の本文(見出しの次の行から —— 文書に置く形。検査は表と数の文を 1 つずつ逐語で見る) */
export function sectionBody(J, R) {
  const T = tablesOf(J, R), RT = recTablesOf(J, R), F = factsOf(J, R);
  return [
    '**⓪ 鏡の形の位置。** ' + headPara(),
    '**① 原文と読み。** 原文は言葉を変えずに引く(探索の lib `tests/lib-w358ax-squeeze.mjs`・`tests/lib-w358as-spinT.mjs`・`tests/lib-w358av-line.mjs` の頭の注に在る字から写した)。原仮定者の回答(2026-11-29)で、気体の圧力の主の候補は力の形に替わった(回答の字は引かない)。',
    originalTable(),
    '**② 何を比べるか。** 熱力学の関係 (∂e/∂v)_T = T(∂p/∂T)_v − p(e = 1 粒あたりのエネルギー・v = 1/n)を、同じ圧力の面から組む 2 つの置き方の見込みで見る。**見込み A(箱の置き方)** = 箱のエネルギーと圧力の面をそのまま使う(e = 3/2 T + u・p = nTZ —— u は箱の引き合いと押し返しの位置のエネルギー ÷ 粒)。**見込み B(関係を満たす置き方)** = 同じ圧力の面 Z から、関係でエネルギーを組む(e = 3/2 T − T² ∫₀ⁿ (∂Z/∂T) dn′/n′)。どちらも熱を逃がさない道 de = (p ÷ n²) dn を積んで、密度を 2 倍にする圧縮の T の倍率を出す。**A′・A″ は読み** —— 圧縮の箱は壁の箱なので、壁の向こうに相手が居ない分(A′ = 引き合いだけ・一様な密度・g = 1/A″ = 全部の u と g = e^{−u/T₀} —— 力の形だけ)を A に足す。外れの大きさ Δ = (∂e/∂v)_T − [T(∂p/∂T)_v − p] = −n² ∂u/∂n − nT² ∂Z/∂T(箱の置き方で)と、1 周(圧縮 → 体積を保って T₀ へ冷ます → T₀ で戻す)の ∮dQ/T は、関係を満たす置き方では 0。薄い極限では、Z = 1 + B(T) n から、Δ ÷ (nT) の 1 次の形 = [−nTB′(T)] − [箱の U ÷ (NT)]。',
    '**③ 器と読み方。** 器 `tests/exp-w360b-thermorel.mjs` は html を読まない(来歴の対象は lib —— 領域の宣言なし)。入力のファイルは ' + REC_NOTE + ' `tests/data-w360b-gasboxrec.json` の 1 本で、器は、その (S) 面の点(周期の箱の Z〔ビリアル〕・U ÷ N・誤差・粒 216・3 つの密度 × 3 つの温度 × 種 2)から、面の式を当て直し、見込みを、その場で数え直す(lib `tests/lib-w360b-thermorel.mjs` —— 探索の lib `tests/lib-w358az-thermo.mjs` の fitSurface・adiabat・ecOf・delta・cycleQT・surfU、`tests/lib-w358bb-forcebox.mjs` の Bpoly・surfUg、`tests/lib-w358ba-force.mjs` の B2Mf、`tests/lib-w358ax-squeeze.mjs` の Binterp・adiabat1 を呼ぶ。探索の lib は 1 字も変えていない)。誤差は面の点を、その誤差で揺らして当て直す(200 回・定めた種)。ほかの数(圧縮の箱・2 つの部屋・熱を逃がす段・水素・箱で直に回した 1 周・箱の粘性・鏡の形の 2 つの粒の式)は記録の数で、器が数え直した数ではない —— 器は平均と差 ÷ σ を表にするだけ。差 ÷ σ の σ は、種の標準偏差 ÷ √本数と見込みの揺らしの散りを 2 乗で足した数。判定の言葉は探索の線のまま(≤ 2σ「来る」・≥ 5σ「来ない」・その間は「どちらとも言わない」)—— 見る所で、門にしない。',
    '**④ 零試験と門。** 門は、零試験(記録の面の点から当て直した見込みの真ん中の数が、記録の見込みの数と相対 1e-9 で同じ —— Δ と 1 周の差の型の葉は絶対 1e-12 の床も)・記録の行の数と型・B の口が探索の lib の数と同じ、の 3 つ。「関係を満たす/外す」は門にしない。門が落ちたら、器は終了コードを 0 以外にする。',
    T.zero,
    '**⑤ 表 pred —— 見込み(記録の面の点から、その場で当て直した数・始め T₀ = 300 K)。** 鏡の形の薄い側と粒 125 の行は、濃い側の面の点を使う(薄い側は外挿 —— 外挿の系統の幅は数えていない)。',
    T.pred,
    '**⑥ 表 side —— 鏡の形と力の形の並び。** 面からの数は本節の器が数え直した数・箱の数は' + REC_NOTE + '。',
    T.side,
    F.force,
    F.mirror,
    '**⑦ 表 squeeze —— 圧縮の箱と見込み(' + REC_NOTE + ')。** 差は、各走行の始めの T のずれを見込みの傾きで直した後の平均。',
    T.squeeze,
    '**⑧ 表 first —— 1 次の式の値(薄い側・密度 0.0125)。**',
    T.first,
    F.first,
    '**⑨ 表 cycle —— 箱で直に回した 1 周(' + REC_NOTE + ')。** 主の数え Σ″ = Σ′_当たり + (3/2) ln(T₁ ÷ T̄₁)(当たるたびに δQ ÷ 中点の T_kin を足し、戻りの直しをして、圧縮の T の倍率の種ごとの揺れの分を式の傾きで引く —— T̄₁ は同じ箱・同じ組の種の平均)。',
    T.cycle,
    '走行の前に固定した 31 本(主)と、40 本(並べる)—— 種・数え方・判定の線は、走行の前に固定(判定の線: 差が面からの式の値から 2σ の内で、0 から 2σ の外なら「箱でも出た」/0 から 2σ の内で、面からの式の値から 2σ の外なら「箱では見えない」/両方の内なら「見分けられない」。σ は 2 つの箱の、種の標準偏差 ÷ √本数を 2 乗で足した数)。',
    T.cycle31,
    F.cycle,
    '**⑩ 熱の補足を数えた箱(' + REC_NOTE + ')。** 原仮定者の文(2026-11-28)の、圧縮の仕事 → 熱・熱を逃がすと圧力が下がる・温度は熱の流れを決める、を、圧縮の箱・熱を逃がす段・2 つの部屋で数えた数。',
    RT.heat,
    F.heat,
    '**⑪ 水素の圧縮(' + REC_NOTE + ')。** 当て直した数の組の箱の主の見る所は、走行の前に固定した T_eq の倍率(T_eq =(3/2 T_kin + E_rot ÷ N)÷(5/2))。',
    RT.h2,
    '**⑫ 箱の粘性(' + REC_NOTE + ')。** 箱の粘性は、2 つの粒の式と、± 7% の確かさでは差が見えない。これまでの当ての数の 1 本(14.5)は、同じ条件の当て直した数の 3 本(18.1〜23.0)と並べると低い端 —— 1 本の数で、平均ではない。',
    RT.visc,
    '**⑬ 鏡の形の 2 つの粒の式の数(1 枚 —— ' + REC_NOTE + ')。** 主の候補(力の形)の数は〔第360便a〕の表に在る。〔第360便a〕の節の「並べる列」は、公開の正本から引ける〔第359便b〕の点(指数 1/2)の数で、指数 0・冪 1/3 の点の数は、本節の記録に在る。',
    RT.pair,
    '**⑭ 量子の効きとの関係。** 本節の箱は、古典の運動・古典の式で当てた数の組(ヘリウム E 0.6694133809382612・ε 0.15244362638202988/通常の水素 E 1.2338286454779306・ε 0.2367709862833806)で回した。量子の効きを入れて当てた数の組(〔第360便e〕)では、箱を回していない(箱の押しの外れは、古典の分だけに成る)。',
    '**⑮ 申告(そのまま)。**',
    declTable(R),
    '**⑯ ノブの表。**',
    knobTable(),
    '**⑰ 決断事項の候補(原文 / 読み / 数 —— 推奨と次点・得るもの・失うもの)。**',
    decisionText(J),
    '**⑱ 言わないこと。** 主の候補の箱について「熱力学の関係を満たすことを数で言い切る文」・並べる列の箱について、外れの大きさを越える言い切り・箱で直に回した 1 周について、先に固定した判定の線に当てた読みを越える言い切り。力の形の出どころを、原仮定者の文に置かない(物理化学の側の形)。どの列が良い、とも書かない(候補の表)。',
  ].join('\n\n');
}
