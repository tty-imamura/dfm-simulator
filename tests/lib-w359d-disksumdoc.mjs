// 第359便d(統括の検証項目 R532): **論文 4 の銀河の円盤に「多粒子のスピンの近似の候補」を候補の列として当てる診断の文書の lib** —— 純関数(ファイルを読まない・import しない)。
//   正本 tests/out/disksum-359d.json(器 tests/exp-w359d-disksum.mjs —— 式の 1 枚・粒 96・192・刻みの比べ)と、探索の走行の記録 tests/data-w359d-disksumrec.json(粒 384・768 —— 作り直しの段を持たない)から
//   表と数の文を作る。QA docs.disksum359d が、PHYSICS〔第359便d〕と構成案の論文 4 の ⑩ がこの出力と逐語かを見る。
//   **候補の列の表 —— 列を選ばない・採る形と書かない。候補の列にとって不利な数も、同じ重さで並べる。**
export const DOC_VERSION = 'w359d-disksumdoc-1';

/** 原仮定者の文(言葉を変えずに引く —— 出どころは日付で指す) */
export const ORIGINAL = Object.freeze([
  ['原仮定者の回答(2026-11-26)', '推奨。多粒子のスピンの近似の候補。銀河の円盤にも通じる'],
  ['原仮定者の指示(2026-11-26)', '論文4は、思考実験「もしも銀河が空間ごと回転しているなら」から「空間ごと回転して見えたのは引きずり」と言う流れ'],
]);
/** 読み(原文と分ける) */
export const READ = Object.freeze([
  '伺った項は「気体の圧力の式で、引きずりを、重みの和で割らない形・距離に反比例で数えてよいか」で、推奨は「候補の列として数える(いまの定義は主の列のまま・アプリの式は変えない)」。',
  '「多粒子のスピンの近似の候補」= 多くの粒のスピン(回転)が、まわりに課す引きずりを、重みつきの平均ではなく、重みの和(距離に反比例する重み)で足す形。',
  '「銀河の円盤にも通じる」= 同じ形を、銀河の円盤(多くの星・流体の要素の回転)に当てる候補が在る、の意。本節は、当てたら何が出るかを、候補の列として数える。採る形とは書かない。',
  'いまの定義(重みつきの平均・距離の 2 乗に反比例)は主の列のまま。',
]);
export function originalTable() {
  return ['| 出どころ | 原文 |', '|---|---|', ...ORIGINAL.map(([s, o]) => `| ${s} | 「${o}」 |`)].join('\n');
}
export function readList() { return READ.map((r, i) => `${i + 1}. ${r}`).join('\n'); }

const MJ = { disk: '円盤', ellip: '楕円の型' };
const FJ = { mean: '(a) いまの定義(平均・n 2)', sum2: '(b) 和 × 距離の 2 乗(n 2)', sum1: '(c) 和 × 距離に反比例(n 1 —— 候補)' };
const SRCJ = { 'om-rigid': 'P-Ω・剛体の源(Ω 一様 1)', 'v-rigid': 'P-v・剛体の源', 'om-flat': 'P-Ω・平らな源(速さ一様 1)', 'v-flat': 'P-v・平らな源' };
const PROJ = { point: '中心の点', uniform: '一様(半径 1)', exp: '指数(尺度 1・10 で切る)' };
const COLJ = { 'Sa-v': 'Sa-v(平均・要素の速さ)', 'Sb-v': 'Sb-v(和 × 距離の 2 乗・要素の速さ)', 'Sc-v': 'Sc-v(和 × 距離に反比例・要素の速さ)',
  'Sa-om': 'Sa-om(平均・公転の角速度)', 'Sb-om': 'Sb-om(和 × 距離の 2 乗・公転の角速度)', 'Sc-om': 'Sc-om(和 × 距離に反比例・公転の角速度)' };
export const NEWCOLS = Object.freeze(['Sa-v', 'Sb-v', 'Sc-v', 'Sa-om', 'Sb-om', 'Sc-om']);
const QN = Object.freeze({ omSpread: '角速度の散り', slope4: '回転曲線の log の傾き', dirDev: '向きのずれ(度)', outerRatio: '外縁の速さの比 − 1' });
const QK = Object.keys(QN);
const f3 = (x) => (x === null || x === undefined ? '—' : x === 0 ? '0' : Number(x).toPrecision(3));
const sgn3 = (x) => (x === null || x === undefined ? '—' : x === 0 ? '0' : (x > 0 ? '+' : '−') + Math.abs(x).toPrecision(3));
const gkJ = (gk, g) => (gk === 'match' ? `γ* ${Number(g).toPrecision(3)}` : String(g));
/** settle が 0 に潰した欄(尺度の走り直しで値が大きく動く欄 —— 正本では 0)。表では「散る」の印にして数を書かない */
export const scattered = (w) => !!w && (w.effect === 0 || w.width === 0 || w.ratio === 0 || w.wN === 0 || w.nLo + w.nHi === 0);
const cell = (w) => (!w ? '—(欄なし)' : scattered(w) ? '散る' : `${sgn3(w.effect)} ± ${f3(w.width)}(${w.ratio === null ? '幅の床の下' : w.ratio.toFixed(1)}${w.beyond ? ' 外' : ''})`);
const effAt = (J, R, model, col, gk, lo, hi) => (lo === 96 ? J.grid.eff.find((e) => e.model === model && e.col === col && e.gk === gk && e.lo === lo && e.hi === hi)
  : R.rows.find((e) => e.qty === 'eff' && e.model === model && e.col === col && e.gk === gk && e.lo === lo && e.hi === hi));
const PAIRS = Object.freeze([[96, 192, '器'], [192, 384, '記録'], [384, 768, '記録']]);
const keysOf = (J) => { const out = []; for (const model of J.decl.models) for (const col of NEWCOLS) for (const e of J.grid.eff.filter((q) => q.model === model && q.col === col)) out.push([model, col, e.gk, e.gamma]); return out; };

/** 表 1 式の 1 枚 —— 薄い円盤の数値の積分: 課される位置の進みの速さ v_imp(R) の log の傾き(窓ごと) */
export function sheetTable(J) {
  const S = J.formula.sheet, lines = ['| 面密度の型 | 源 | 窓 | (a) いまの定義(平均・n 2) | (b) 和 × 距離の 2 乗 | (c) 和 × 距離に反比例(候補) |', '|---|---|---|---|---|---|'];
  for (const pr of ['point', 'uniform', 'exp']) for (const src of ['om-rigid', 'om-flat', 'v-rigid', 'v-flat']) {
    if (!S[pr].rows['mean|' + src]) continue;
    S[pr].wins.forEach(([a, b], k) => lines.push(`| ${PROJ[pr]} | ${SRCJ[src]} | [${a}, ${b}] | ${['mean', 'sum2', 'sum1'].map((f) => sgn3(S[pr].rows[f + '|' + src].slopes[k])).join(' | ')} |`));
  }
  return lines.join('\n');
}
/** 表 2 時刻 0 の課される回転の 4 帯の傾き(器の標本 —— 粒 192・種 3 の範囲) */
export function imposedTable(J) {
  const rng = (v) => { const a = v.filter((x) => x !== null && x !== undefined); return a.length ? (a.length < v.length ? `${sgn3(Math.min(...a))}〜${sgn3(Math.max(...a))}(種 ${a.length})` : `${sgn3(Math.min(...a))}〜${sgn3(Math.max(...a))}`) : '—'; };
  const lines = ['| 列 | 円盤(実の速さ) | 円盤(Ω 一様 1) | 楕円の型(実の速さ) | 楕円の型(Ω 一様 1) |', '|---|---|---|---|---|'];
  for (const col of NEWCOLS) { const R = (m) => J.formula.imposed.filter((r) => r.model === m && r.col === col);
    lines.push(`| ${COLJ[col]} | ${rng(R('disk').map((r) => r.actual))} | ${col.endsWith('om') ? rng(R('disk').map((r) => r.uniform)) : '—'} | ${rng(R('ellip').map((r) => r.actual))} | ${col.endsWith('om') ? rng(R('ellip').map((r) => r.uniform)) : '—'} |`); }
  return lines.join('\n');
}
/** 表 3 零試験と合わせた係数 */
export function pureTable(J) {
  const G = J.formula.pure.gates, P = J.formula.pure.scenes.point, gm = J.gammaMatch;
  const rows = [
    ['① 押しの係数 0 で、新しい列 6 つがどれも対照(重力だけ)と同じ状態(8 步)', G.gamma0],
    ['② Sa-v の引きずりが〔第335便f〕の行ごとの正規化と同じ(n 2)・重みの和が同じ(n 1)', G.row],
    ['③ Sb-v で W_ref をその時の W̄ にすると〔第337便e〕の symFull(〔第355便f〕の B1)と同じ・自己の重みが〔第355便f〕と同じ', G.symFull],
    ['④ 和の形・要素の速さの置き方は運動量を保つ', G.mom],
    ['⑤ 剛体の回転の作りものでは、公転の角速度の置き方の引きずりが 0(どの形でも)・要素の速さの置き方の平均の形は 0 にならない', G.rigid],
    [`⑥ 中心の点の源の外の窓 [1, 5] の傾き: (a) ${sgn3(P.mean[1])}・(b) ${sgn3(P.sum2[1])}・(c) ${sgn3(P.sum1[1])}`, G.point],
    ['⑦ 既存の列(G0・B1 γ 0.3)が〔第356便h〕の正本と同じ数', G.canon],
    ['⑧ 入力の拒否', G.reject],
  ];
  const t1 = ['| 零試験 | 門 |', '|---|---|', ...rows.map(([a, g]) => `| ${a} | ${g ? '真' : '偽'} |`)].join('\n');
  const t2 = ['| 列 | 時刻 0 の ⟨γ abs(d)⟩ ÷ ⟨abs(v)⟩ の γ 1 の値 | 合わせた係数 γ* |', '|---|---|---|', ...NEWCOLS.map((c) => `| ${COLJ[c]} | ${f3(gm[c].ratio)} | ${c.startsWith('Sa') ? '(物差し 0.3)' : f3(gm[c].gamma)} |`)].join('\n');
  return t1 + '\n\n' + t2;
}
/** 表 A 回転曲線の log の傾き —— 新しい列の効果 ± 幅(効果 ÷ 幅)と縮み(粒 96→192 = 器/192→384・384→768 = 記録) */
export function tableA(J, R) {
  const lines = ['| 模型 | 列 | γ | 96→192(器) | 192→384(記録) | 384→768(記録) | 縮み 96・192(器) | 縮み 384・768(記録) |', '|---|---|---|---|---|---|---|---|'];
  for (const [model, col, gk, g] of keysOf(J)) {
    const es = PAIRS.map(([lo, hi]) => effAt(J, R, model, col, gk, lo, hi));
    lines.push(`| ${MJ[model]} | ${col} | ${gkJ(gk, g)} | ${es.map((e) => cell(e && e.w.slope4)).join(' | ')} | ${es[0].nCollapsed}/6 | ${es[2].nCollapsed}/6 |`);
  }
  return lines.join('\n');
}
/** 表 B 量 4 つ × 新しい列(lo→hi の 1 組) */
export function tableB(J, R, lo, hi) {
  const lines = ['| 模型 | 列 | γ | ' + QK.map((k) => QN[k]).join(' | ') + ' | 縮み |', '|---|---|---|---|---|---|---|---|'];
  for (const [model, col, gk, g] of keysOf(J)) { const e = effAt(J, R, model, col, gk, lo, hi);
    lines.push(`| ${MJ[model]} | ${col} | ${gkJ(gk, g)} | ${QK.map((k) => cell(e.w[k])).join(' | ')} | ${e.nCollapsed}/6 |`); }
  return lines.join('\n');
}
/** 「幅の内」の数(列の組 × 量 4 つの欄 —— 散る欄は数えず、別に書く) */
export function inWidthOf(J, R) {
  const groups = [['既存の列(A1〜C1)', (c) => !NEWCOLS.includes(c)], ...NEWCOLS.map((c) => [c, (x) => x === c])];
  return PAIRS.map(([lo, hi, src]) => { const E = lo === 96 ? J.grid.eff.filter((e) => e.lo === lo) : R.rows.filter((e) => e.qty === 'eff' && e.lo === lo && e.hi === hi);
    return { lo, hi, src, cells: groups.map(([nm, f]) => { let n = 0, inn = 0, sc = 0; for (const e of E.filter((q) => f(q.col))) for (const k of QK) { const w = e.w[k]; if (!w) continue; if (scattered(w)) { sc++; continue; } n++; if (!w.beyond) inn++; }
      return { name: nm, n, inn, sc }; }) }; });
}
export function inWidthTable(J, R) {
  const W = inWidthOf(J, R), lines = ['| 粒の組 | ' + W[0].cells.map((c) => c.name).join(' | ') + ' |', '|' + '---|'.repeat(W[0].cells.length + 1)];
  for (const r of W) lines.push(`| ${r.lo}→${r.hi}(${r.src}) | ${r.cells.map((c) => `${c.inn}/${c.n}${c.sc ? `(散る ${c.sc})` : ''}`).join(' | ')} |`);
  return lines.join('\n');
}
/** 表 C 対照の絶対の値(記録 —— 粒 384・768・種 3 の平均 ± 種の間の差の最大) */
export function ctrlTable(R) {
  const c = (v) => (!v ? '—' : `${sgn3(v.mean)} ± ${f3(v.spread)}${v.n < 3 ? `(種 ${v.n})` : ''}`), k4 = ['omSpread', 'slope4', 'dirDev', 'outer'];
  const lines = ['| 模型 | 粒 | 時刻 | 角速度の散り | 回転曲線の log の傾き | 向きのずれ(度) | 外縁の速さ |', '|---|---|---|---|---|---|---|'];
  for (const r of R.ctrl) for (const [t, q] of [['0', r.start], ['終わり', r.end]]) lines.push(`| ${MJ[r.model]} | ${r.N} | ${t} | ${k4.map((k) => c(q[k])).join(' | ')} |`);
  return lines.join('\n');
}
/** 表 D 刻みの比べ(器 —— 粒 192・種 1・γ 0.3・h と h/2) */
export function dtTable(J) {
  const v = (x, sg) => (x === null || x === undefined ? '—' : x === 0 ? '散る' : sg ? sgn3(x) : f3(x));
  const lines = ['| 模型 | 列 | 角速度の散り h / h/2 | log の傾き h / h/2 | 向きのずれ(度)h / h/2 | 外縁の速さ h / h/2 | 縮み h / h/2 | γ h × 戻しの率の最大(終わり)h / h/2 |', '|---|---|---|---|---|---|---|---|'];
  for (const model of J.decl.models) for (const col of NEWCOLS) { const a = J.dt.runs.find((r) => r.model === model && r.col === col && r.hk === 'h'), b = J.dt.runs.find((r) => r.model === model && r.col === col && r.hk === 'h/2');
    lines.push(`| ${MJ[model]} | ${col} | ${v(a.q.omSpread)} / ${v(b.q.omSpread)} | ${v(a.q.slope4, 1)} / ${v(b.q.slope4, 1)} | ${v(a.q.dirDev)} / ${v(b.q.dirDev)} | ${v(a.q.outer)} / ${v(b.q.outer)} | ${a.diag.collapsed ? '縮む' : '—'} / ${b.diag.collapsed ? '縮む' : '—'} | ${f3(a.wref.ghk)} / ${f3(b.wref.ghk)} |`); }
  return lines.join('\n');
}
/** 表 5e(構成案の論文 4 の ⑩ と節に同じ字): 形 × 置き方ごとの、式の 1 枚の見込みと、器と記録の数 */
export function table5e(J, R) {
  const S = J.formula.sheet, sl = (pr, f, src, k) => S[pr].rows[f + '|' + src].slopes[k];
  const lines = ['| 列 | 式の 1 枚: 質量の外の傾き(一様 [1.5, 5]・指数 [2, 5])—— 剛体の源 / 平らな源 | 器(粒 96→192): log の傾きの効果の範囲 | 記録(粒 384→768): log の傾きの効果の範囲 | 記録: 縮んだ走り(粒 384・768) |', '|---|---|---|---|---|'];
  for (const col of NEWCOLS) { const f = { Sa: 'mean', Sb: 'sum2', Sc: 'sum1' }[col.slice(0, 2)], p = col.endsWith('om') ? 'om' : 'v';
    const rg = (lo, hi) => { const v = keysOf(J).filter(([, c]) => c === col).map(([m, c, gk]) => effAt(J, R, m, c, gk, lo, hi)).map((e) => e.w.slope4).filter((w) => w && !scattered(w)).map((w) => w.effect);
      return v.length ? `${sgn3(Math.min(...v))}〜${sgn3(Math.max(...v))}(欄 ${v.length})` : '—'; };
    const ncol = keysOf(J).filter(([, c]) => c === col).map(([m, c, gk]) => effAt(J, R, m, c, gk, 384, 768).nCollapsed), tot = ncol.reduce((a, b) => a + b, 0);
    lines.push(`| ${COLJ[col]} | ${sgn3(sl('uniform', f, p + '-rigid', 1))}・${sgn3(sl('exp', f, p + '-rigid', 1))} / ${sgn3(sl('uniform', f, p + '-flat', 1))}・${sgn3(sl('exp', f, p + '-flat', 1))} | ${rg(96, 192)} | ${rg(384, 768)} | ${tot}/${ncol.length * 6} |`); }
  return lines.join('\n');
}
/** ノブの表(6 列 —— 状態の欄は 1 語) */
export const KNOBS = Object.freeze([
  ['引きずりの形 mean・sum2・sum1(第359便d)', '多粒子のスピンの近似の候補(和の形・距離に反比例)を、いまの定義と並べて円盤に当てる', '既定 mean(いまの定義)・振った範囲 sum2・sum1', '回転曲線の log の傾き(Sc-om で + の側へ)・外縁の速さの比(要素の速さの置き方の和の形で縮む)', '角速度の散り(Sc-om は粒 384→768 で幅の内)', '候補'],
  ['源の置き方 v・Ω(第359便d)', '円盤の要素の「スピン」を何と置くか(要素は点で、自転の量を持たない)', '要素の速さ(並進引きずり)・要素の公転の角速度(公転の Ω を源の自転に置く)', '縮み(要素の速さの置き方の和の形)・式の 1 枚の質量の外の傾き(公転の角速度の置き方だけが 0 の近く)', '—', '候補'],
  ['和の形の分母 W_ref と合わせた係数 γ*(第359便d)', '和の形の引きずりの大きさの桁を、いまの定義の列に合わせる', 'W_ref = 時刻 0 の W̄(固定)・γ* = S-a の γ 0.3 と同じ時刻 0 の引きずりの速さ ÷ 軌道の速さ(円盤・粒 192・種 1)', '縮み(要素の速さの置き方)・楕円の型 Sb-om γ* の安定の目安', '—', '候補'],
  ['縮みの印(第359便d)', '帯の log の傾きが測れない走りを、走行の前の宣言で分ける', '外の帯 [0.7, 0.9] の終わりの ⟨R⟩ < 2ε', '傾きの欄の読み(縮んだ走りの傾きは量として読まない)', '—', '対照'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|', ...KNOBS.map((r) => '| ' + r.join(' | ') + ' |')].join('\n');
}
/** 数の文(表の数から作る —— 節と構成案に逐語) */
export function factsOf(J, R) {
  const W = inWidthOf(J, R), tot = (r, f) => r.cells.filter((c) => f(c.name)).reduce((s, c) => ({ inn: s.inn + c.inn, n: s.n + c.n, sc: s.sc + c.sc }), { inn: 0, n: 0, sc: 0 });
  const isNew = (nm) => NEWCOLS.includes(nm), old = (nm) => !isNew(nm);
  const scOm = keysOf(J).filter(([, c]) => c === 'Sc-om'), a768 = scOm.map(([m, c, gk]) => effAt(J, R, m, c, gk, 384, 768).w.slope4), a96 = scOm.map(([m, c, gk]) => effAt(J, R, m, c, gk, 96, 192).w.slope4);
  const pos = (A) => A.filter((w) => w && !scattered(w)), mm = (A) => `${sgn3(Math.min(...A.map((w) => w.effect)))}〜${sgn3(Math.max(...A.map((w) => w.effect)))}`;
  const beyond = (lo, hi) => scOm.map(([m, c, gk]) => [m, gk, effAt(J, R, m, c, gk, lo, hi)]).filter(([, , e]) => e.w.slope4 && !scattered(e.w.slope4) && e.w.slope4.beyond);
  const bAll = [[96, 192], [192, 384], [384, 768]].flatMap(([lo, hi]) => beyond(lo, hi).map(([m, gk, e]) => `${MJ[m]} ${gk === 'match' ? '' : 'γ '}${gkJ(gk, e.gamma)} ${lo}→${hi}`));
  const nCells = [[96, 192], [192, 384], [384, 768]].reduce((s, [lo, hi]) => s + scOm.filter(([m, c, gk]) => { const w = effAt(J, R, m, c, gk, lo, hi).w.slope4; return w && !scattered(w); }).length, 0);
  const pv = keysOf(J).filter(([, c]) => c === 'Sb-v' || c === 'Sc-v').filter(([, , gk]) => gk !== 'g0.1').map(([m, c, gk]) => effAt(J, R, m, c, gk, 384, 768).nCollapsed);
  const P = J.formula.pure.scenes.point;
  return {
    inWidth: W.map((r) => { const o = tot(r, old), n = tot(r, isNew); return `粒 ${r.lo}→${r.hi}(${r.src === '器' ? '器' : '探索の走行の記録'}): 既存の列 ${o.inn}/${o.n}・新しい列 ${n.inn}/${n.n}${n.sc ? `(散る欄 ${n.sc} は数えない)` : ''}`; }).join('/') + '。',
    scOmSign: `Sc-om(和 × 距離に反比例・公転の角速度)の回転曲線の log の傾きの効果は、欄の在る組の全部で + の向き(剛体の側 —— 平らの 0 から離れる向き): 粒 96→192(器)${mm(pos(a96))}・粒 384→768(記録)${mm(pos(a768))}。幅の外の欄は ${nCells} のうち ${bAll.length}(${bAll.join('・')})。`,
    pvCollapse: `要素の速さの置き方の和の形(Sb-v・Sc-v)の γ 0.3 と γ* は、粒 384・768(記録)で外の帯が 2ε の内に縮んだ走りが ${pv.reduce((a, b) => a + b, 0)}/${pv.length * 6}(縮んだ帯の傾きは量として読まない)。`,
    point: `中心の点の源・外の窓 [1, 5] の課される位置の進みの速さの傾き: (a) ${sgn3(P.mean[1])}(剛体)・(b) ${sgn3(P.sum2[1])}・(c) ${sgn3(P.sum1[1])}(平らの 0 の近く —— ε 0.1 の分の残り)。`,
  };
}
/** 未の一覧 */
export const OPEN = Object.freeze([
  '外の帯を質量の外に置ける量(帯を質量の割合でなく半径で切る —— 式の 1 枚の「平ら」は質量の外の形で、器の 4 帯は時刻 0 で質量の中)',
  'W_ref をその時の W̄ にする和の形の列(縮みが分母の固定から来るかを、同じ器で比べる)',
  '公転の角速度の置き方の対の反作用(角運動量を保つ形 —— いまの置き方は保たない)',
  '背景(銀河の外)を有限に置く列',
]);
export function openList() { return OPEN.map((o) => `- 未: ${o}`).join('\n'); }
/** 文書の表(節に逐語で載る全部) */
export function tablesOf(J, R) {
  return { original: originalTable(), sheet: sheetTable(J), imposed: imposedTable(J), pure: pureTable(J), A: tableA(J, R), B96: tableB(J, R, 96, 192), B384: tableB(J, R, 384, 768),
    inWidth: inWidthTable(J, R), ctrl: ctrlTable(R), dt: dtTable(J), t5e: table5e(J, R), knob: knobTable() };
}
