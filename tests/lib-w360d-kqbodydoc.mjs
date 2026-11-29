// 第360便d(統括の検証項目 R538): **正本 tests/out/kqbody-360d.json から PHYSICS〔第360便d〕の表と数の文を作る文書の lib**
// (QA docs.kqbody360d が節の表と逐語で照合する —— 表の数は有効数字 3 桁〔条件の端は 4 桁〕)。import しない・ファイルを読まない。
export const DOC_VERSION = 'w360d-kqbodydoc-1';
const fin = (x) => typeof x === 'number' && Number.isFinite(x);
const fp = (x) => (!fin(x) ? '—' : Math.abs(x) >= 1e4 || (Math.abs(x) < 1e-3 && x !== 0) ? Number(x).toExponential(2) : Number(x).toPrecision(3));
const f4 = (x) => (!fin(x) ? '—' : Math.abs(x) >= 1e4 || (Math.abs(x) < 1e-3 && x !== 0) ? Number(x).toExponential(3) : Number(x).toPrecision(4));
export const BN = Object.freeze({ Mercury: '水星', Venus: '金星', Earth: '地球', Mars: '火星', Jupiter: '木星', Saturn: '土星', Uranus: '天王星', Neptune: '海王星', Moon: '月', Io: 'イオ', Sun: '太陽', Phobos: 'フォボス' });
export const MN = Object.freeze({ obs: '観測の自転', sync: '同期の自転', syncAbs: '同期の自転・abs(Ω)' });
export const CN = Object.freeze({ A: '(ア)', Ap: '(ア′)', I1: '(イ1)', I2: '(イ2)', I12: '(イ1)+(イ2)', now_c: 'いま: 共通 0.01', now_s: 'いま: 種類ごと', six: 'いま: 6 組' });
const STN = Object.freeze({ lock: 'ロック', part: 'ある程度ロック', not: 'ロックしない' });
const TN = Object.freeze({ semi: '半日周', orbit: '公転の周期' });
const per = (s) => (!fin(s) ? '周期の明記なし' : s >= 86400 * 2 ? fp(s / 86400) + ' 日' : fp(s / 3600) + ' h');
const at = (a) => (a ? `${BN[a.body]}・${MN[a.mode]}` : '—');
const symB = (s) => BN[s.replace(/^k_/, '')] || s;

/** 原仮定者の文(言葉を変えずに引く —— 日付で指す) */
export const ORIGINAL = Object.freeze([
  ['原仮定者の指示(2026-11-25)', 'この結果を尊重する'],
  ['原仮定者の回答(2026-11-25)', '推奨。ただし、必ず0.98 倍である必要は無い'],
]);
/** 読み(数えていない) */
export const READ = Object.freeze([
  '比 1 の線で惑星が分かれる背景の大きさには範囲が在り、0.98 倍は範囲の内の 1 点(〔第355便e〕の読みのまま)。',
  '共通部分が開くことを理由に、係数(u・k₂/Q)を選ばない。この節は、k₂/Q の入力の列を替えたとき、共通部分がどう並ぶかを数で並べるだけ。',
  '与えられた値は、その天体・その周期の値としてだけ使う(月・イオの値を水星・金星に流用しない・イオの 2 つの値は平均しない)。水星の模型の上限(< 0.003)は入力にせず、並べる線。',
  '入力の列 ア・ア′・イ は並べる列(走行の前に置いた決め)。どの列が良い、とは書かない。',
]);
export const readList = () => READ.map((t, i) => `${i + 1}. ${t}`).join('\n');

/** 表 given: 与えられた値の札(出典の名は持たない —— 照合の後に書く) */
export function givenTable(J) {
  const L = ['| 天体 | 値 | 種別 | 相手 | 周期の種類 | 札 |', '|---|---:|---|---|---|---|'];
  for (const g of J.givenValues) L.push(`| ${BN[g.body]} | ${g.kind === 'model' ? '< ' + fp(g.k) : fp(g.k)} | ${g.kindLabel} | ${BN[g.partner] || g.partner} | ${g.tide ? TN[g.tide] : '明記なし'} | ${g.mark} |`);
  for (const n of J.noValue) L.push(`| ${BN[n.body]} | — | ${n.kindLabel} | — | — | 自由な数(条件の形で書く) |`);
  return L.join('\n');
}
/** 表 1: 周期の照らし */
export function periodTable(J) {
  const L = ['| 天体 | 側 | X の要る潮(相手・周期) | 与えられた値の潮(相手・周期) | 種別 | 周期の比(与 ÷ 要) | 印(ア) | 印(ア′) |', '|---|---|---|---|---|---:|---|---|'];
  for (const r of J.t1) {
    const need = `${BN[r.need.partner]}・${TN[r.need.tide]} ${per(r.need.periodS)}`;
    if (r.none) { L.push(`| ${BN[r.id]} | ${STN[r.state]} | ${need} | 無し | 値は無い | — | 自由 | 自由 |`); continue; }
    for (const g of r.given) L.push(`| ${BN[r.id]} | ${STN[r.state]} | ${need} | ${BN[g.partner]}・${g.tide ? TN[g.tide] + ' ' : ''}${per(g.periodS)}${g.kind === 'model' ? ' —— < ' + fp(g.k) : ' —— ' + fp(g.k)} | ${g.kindLabel} | ${fin(g.periodRatio) ? f4(g.periodRatio) : '—'} | ${g.mark} | ${g.markAp} |`);
  }
  return L.join('\n');
}
/** 表 2a: a(k₂/Q 1 あたりの X(u 1)) */
export function aTable(J) {
  const rows = J.t2.filter((r) => r.col === 'A'), ids = rows[0].rows.map((q) => q.id);
  const L = ['| 置き方 | ' + ids.map((i) => BN[i]).join(' | ') + ' |', '|---|' + ids.map(() => '---:|').join('')];
  for (const r of rows) L.push(`| ${MN[r.mode]} | ` + r.rows.map((q) => fp(q.a)).join(' | ') + ' |');
  return L.join('\n');
}
/** 表 2b: 天体ごとの X(u 1)= a × k(値の無い天体は「自由」) */
export function xTable(J) {
  const ids = J.t2[0].rows.map((q) => q.id);
  const L = ['| 列 | 置き方 | ' + ids.map((i) => BN[i]).join(' | ') + ' |', '|---|---|' + ids.map(() => '---:|').join('')];
  for (const c of ['A', 'Ap', 'I1', 'I2']) for (const r of J.t2.filter((q) => q.col === c)) L.push(`| ${CN[c]} | ${MN[r.mode]} | ` + r.rows.map((q) => (q.free ? '自由' : fp(q.X1))).join(' | ') + ' |');
  return L.join('\n');
}
/** 表 3a: 値の在る天体だけで出る端 */
export function knownTable(J) {
  const L = ['| 列 | 組 | 下の端(ロックしない側の最大) | 上の端(ロックの側の最小) | 値の在る天体だけで開くか |', '|---|---:|---|---|---|'];
  for (const r of J.t3) L.push(`| ${CN[r.col]} | ${r.nSets} | ${r.known.loAt ? fp(r.known.lo) + '(' + at(r.known.loAt) + ')' : '値の在るロックしない天体が無い(0)'} | ${r.known.hiAt ? fp(r.known.hi) + '(' + at(r.known.hiAt) + ')' : '上限なし'} | ${r.known.open ? (r.known.lo > 0 ? '開く(幅 ' + fp(r.known.hi / r.known.lo) + ' 倍)' : '開く(下の端 0)') : '開かない'} |`);
  return L.join('\n');
}
/** 表 3b: 値の無い天体が、開くために満たす条件(値の端に対して —— 閉じた形) */
export function condTable(J) {
  const L = ['| 列 | 天体(側) | 条件 | 決める組(値の在る天体 ⇔ 値の無い天体) | 端の係数 a_ext |', '|---|---|---|---|---:|'];
  for (const r of J.t3.filter((q) => q.col !== 'I2' && q.col !== 'I12')) {
    for (const s of r.syms) { const f = r.free.find((q) => q.sym === s.sym), lockS = f && f.side === 'lock';
      const cond = lockS ? 'k > ' + f4(s.lo) : 'k < ' + f4(s.hi), w = lockS ? s.loAt : s.hiAt;
      L.push(`| ${CN[r.col]} | ${symB(s.sym)}(${lockS ? 'ロックの側' : 'ロックしない側'}) | ${cond} | ${w ? at(w.p) + ' ⇔ ' + at(w.q) : '—'} | ${f ? fp(f.aExt) + '(' + MN[f.aExtMode] + ')' : '—'} |`); }
    L.push(`| ${CN[r.col]} | 自由どうし | 比の条件 ${r.cons.length} 本(正本 t3 の cons —— k_q ÷ k_p > a_p ÷ a_q) | — | — |`);
  }
  return L.join('\n');
}
/** 表 3c: 水星の模型の上限(< 0.003 —— 線)と条件の位置 */
export function mercuryTable(J) {
  const L = ['| 列 | 水星の条件(値の端に対して) | 線との位置 | 線の位置での端の照らし | 0.98 が内に入る水星の k |', '|---|---|---|---|---|'];
  for (const r of J.t3.filter((q) => q.col !== 'I2' && q.col !== 'I12')) {
    const m = r.mercury, lc = r.lineCase, rc = r.cons.find((c) => c.num === 'k_Mercury' && c.den === 'k_Earth');
    const cond = m ? 'k > ' + f4(m.lo) : rc ? '値の端に対しては無し(地球も自由 —— k_水星 ÷ k_地球 > ' + f4(rc.lo) + ')' : '—';
    const pos = m ? (m.loInsideLine ? '線の内(線の ' + f4(m.loOverLine) + ' 倍)' : '線の外(線の ' + f4(m.loOverLine) + ' 倍)') : '—';
    L.push(`| ${CN[r.col]} | ${cond} | ${pos} | ${lc ? (lc.lo > 0 ? fp(lc.lo) : '0') + '〜' + fp(lc.hi) + '(上の端は' + BN[lc.hiBody] + ')' : '—'} | ${lc ? '> ' + f4(lc.k098) + '(線の ' + f4(lc.k098OverLine) + ' 倍)' : '—'} |`);
  }
  return L.join('\n');
}
/** 表 4: いまの置き方との並び */
export function nowTable(J) {
  const L = ['| 列 | 下の端(天体・置き方) | 上の端(天体・置き方) | 開くか | 地球の X の最大 | 火星の X の最大 |', '|---|---|---|---|---:|---:|'];
  for (const r of J.t4.rows) L.push(`| ${CN[r.col]} | ${r.known.loAt ? fp(r.known.lo) + '(' + at(r.known.loAt) + ')' : '値の在る天体では出ない'} | ${r.known.hiAt ? fp(r.known.hi) + '(' + at(r.known.hiAt) + ')' : '—'} | ${r.known.open ? '開く' : '空(' + fp(r.known.gap) + ' 倍)'} | ${r.earthMax === null ? '自由' : fp(r.earthMax)} | ${r.marsMax === null ? '自由' : fp(r.marsMax)} |`);
  return L.join('\n');
}
const T5N = Object.freeze({ a: '(a) 0.98 倍', b: '(b) 線 1 の範囲(主の行)', cTideInf: '(c) 地球の潮汐(内合)が届く', cTideMean: '(c) 地球の潮汐(1 会合の平均)が届く', cEg: '(c) (E-g) の最大が届く', dCommon3: '共通部分(共通の 3 組)', dSixOpen: '共通部分(6 組 —— 固体を開く下限の 1.01 倍)' });
const nm5 = (id) => T5N[id] || (id.startsWith('col_') ? CN[id.slice(4)] + ' 値の在る天体だけの区間' : CN[id.slice(5)] + ' 水星を線に置いた端の照らし');
const rng = (lo, hi) => (lo === hi ? fp(lo) : (lo > 0 ? fp(lo) : '0') + '〜' + (hi === null ? '上限なし' : fp(hi)));
/** 表 5: 全体の係数(= u ÷ 金星の条件の値)で読む題と、入力の列の区間の重なり */
export function coefTable(J) {
  const L = ['| 行 | u | 全体の係数 |', '|---|---|---|'];
  for (const r of J.t5.rows.filter((q) => !/_I(2|12)$/.test(q.id))) L.push(`| ${nm5(r.id)} | ${rng(r.uLo, r.uHi)} | ${rng(r.coefLo, r.coefHi)} |`);
  L.push('', '| 重なり | u |', '|---|---|');
  for (const p of J.t5.pairs.filter((q) => !/_I(2|12)$/.test(q.x) && ['a', 'b', 'cTideInf', 'cEg', 'dCommon3'].includes(q.y))) L.push(`| ${nm5(p.x)} ∩ ${nm5(p.y)} | ${p.ov ? rng(p.ov.lo, p.ov.hi) : '重ならない'} |`);
  return L.join('\n');
}
/** 表 6: 与えられた値の不確かさを端から端へ */
export function uncTable(J) {
  const L = ['| 列 | 端 | 地球 | 火星 | 月 | イオ | 値の区間 | 水星の条件 | 金星の条件 | 木星の条件 |', '|---|---|---:|---:|---:|---:|---|---:|---:|---:|'];
  const row = (c, e) => `| ${CN[c]} | ${e.tag} | ${fp(e.k.Earth)} | ${fp(e.k.Mars)} | ${fp(e.k.Moon)} | ${fp(e.k.Io)} | ${fp(e.known.lo)}〜${fp(e.known.hi)} | > ${fp(e.mercuryLo)} | > ${fp(e.venusLo)} | < ${fp(e.jupiterHi)} |`;
  for (const r of J.t6) { for (const e of r.ends) L.push(row(r.col, e)); L.push(row(r.col, r.moonAlt)); }
  return L.join('\n');
}
export function tablesOf(J) { return { given: givenTable(J), period: periodTable(J), a: aTable(J), x: xTable(J), known: knownTable(J), cond: condTable(J), mercury: mercuryTable(J), now: nowTable(J), coef: coefTable(J), unc: uncTable(J) }; }

/** 数の文(節に逐語) */
export function factsOf(J) {
  const t = (c) => J.t3.find((r) => r.col === c), A = t('A'), Ap = t('Ap'), I = t('I1'), d = J.t3d, E = J.t1.find((r) => r.id === 'Earth').given[0], M = J.t1.find((r) => r.id === 'Mars').given[0];
  const u0 = J.t6.flatMap((r) => r.ends.concat([r.moonAlt])), loMin = Math.min(...u0.map((e) => e.known.lo)), hiMax = Math.max(...u0.map((e) => e.known.hi)), loMax = Math.max(...u0.map((e) => e.known.lo)), hiMin = Math.min(...u0.map((e) => e.known.hi));
  const mLo = Math.min(...u0.map((e) => e.mercuryLo)), mHi = Math.max(...u0.map((e) => e.mercuryLo));
  return {
    zero: `零試験: いまの置き方 2 つ(共通 ${fp(J.decl.k0.c)}・固体 ${fp(J.decl.k0.s)}・気体 ${fp(J.decl.k0.g)} —— 仮・未照合)を天体ごとの k の口で渡すと、6 組の下の端 ${f4(J.pure.six.lo)}(${at(J.pure.six.loAt)})・上の端 ${f4(J.pure.six.hi)}(${at(J.pure.six.hiAt)})・固体を動かして開く下限 ${f4(J.pure.openLo.lo)} が、〔第355便e〕の正本と相対差 ${J.pure.relLo}・${J.pure.relHi}・${J.pure.relOpen}(3 つめは丸めの差の桁 —— 正本では 0 と書いた葉。組ごとの範囲 6 は〔第355便b〕の正本と相対 1e-9 の内)。`,
    period: `周期の照らし: 相手も周期の種類もそろうのは月だけ(周期の比 ${f4(J.t1.find((r) => r.id === 'Moon').given[0].periodRatio)})。地球は周期の種類が同じで相手が違う(月の半日周潮 ${per(E.periodS)} —— X の要る潮は太陽の半日周 ${per(J.t1.find((r) => r.id === 'Earth').need.periodS)}・比 ${f4(E.periodRatio)})。火星は相手も周期の比も違う(フォボスの潮 ${per(M.periodS)} —— 太陽の半日周 ${per(J.t1.find((r) => r.id === 'Mars').need.periodS)}・比 ${f4(M.periodRatio)})。イオの 2 つの値は周期の明記なし。`,
    colA: `列 ア(相手も周期の種類もそろう値だけ)では、値の在る天体はロックの側の月だけ —— 下の端は値の在る天体では出ない(0)・上の端 ${fp(A.known.hi)}(${at(A.known.hiAt)})。地球・火星・木星ほかは「k < …」の条件、水星・金星・イオは自由どうしの比の条件(${A.cons.length} 本)だけ。`,
    colAp: `列 ア′(周期の種類がそろう値 —— 相手は問わない・周期の比 ${J.decl.apRatio[0]}〜${J.decl.apRatio[1]} の内)には、月と地球が入り、火星(比 ${f4(M.periodRatio)})とイオ(周期の明記なし)は入らない。この入力の列では、値の在る天体だけの区間は u = ${fp(Ap.known.lo)}(${at(Ap.known.loAt)})〜${fp(Ap.known.hi)}(${at(Ap.known.hiAt)})で、下の端は列 イ と同じ数(火星とイオは自由な数のまま —— 火星は k < ${f4(Ap.syms.find((s) => s.sym === 'k_Mars').hi)})。`,
    colI: `列 イ(その天体の値として —— 印つき)では、値の在る天体だけの区間は u = ${fp(I.known.lo)}(${at(I.known.loAt)})〜${fp(I.known.hi)}(${at(I.known.hiAt)})—— これは水星・金星を自由にしたときの上限。水星の条件は k > ${f4(I.mercury.lo)}(模型の線 ${fp(I.mercury.line)} の ${f4(I.mercury.loOverLine)} 倍 —— 線の内)。水星の値が線より下なら、上の端は ${fp(I.lineCase.hi)} より下(線の位置での照らしの区間は ${fp(I.lineCase.lo)}〜${fp(I.lineCase.hi)} —— 0.98 は内に無い。0.98 が内に入るのは水星の k > ${f4(I.lineCase.k098)}〔線の ${f4(I.lineCase.k098OverLine)} 倍〕のとき)。`,
    io: `イオの 2 つの値(${fp(J.givenValues.find((g) => g.key === 'Io1').k)}・${fp(J.givenValues.find((g) => g.key === 'Io2').k)})は平均しない。イオの X の最小は ${fp(d.ioMin1)}・${fp(d.ioMin2)} で、上の端 ${fp(I.known.hi)} の ${fp(d.ioMin1 / I.known.hi)} 倍以上 —— どちらの値でも、端と条件の数は同じ(正本 t3d の loSame・hiSame・symsSame が${d.loSame && d.hiSame && d.symsSame ? 'すべて true' : 'true でない'})。`,
    unc: `与えられた値の幅を端から端へ動かすと(地球は k₂ の ± と Q 288〜363・火星は k₂ の ± と Q の ±・月とイオは ±)、列 イ の値の在る天体だけの区間は、下の端 ${fp(loMin)}〜${fp(loMax)}・上の端 ${fp(hiMin)}〜${fp(hiMax)} の内を動き、どの端でも開いたまま。水星の条件は k > ${fp(mLo)}〜${fp(mHi)}(線 ${fp(I.mercury.line)} の内)。`,
    earth: `地球の与えられた値 ${fp(J.t4.earth.given)} は、いまの固体の値 ${fp(J.decl.k0.s)} の ${fp(J.t4.earth.overS)} 倍・共通の値 ${fp(J.decl.k0.c)} の ${fp(J.t4.earth.overC)} 倍・固体を開く下限の ${fp(J.t4.earth.overOpenLo)} 倍。下の端を出す天体は、いまも列 ア′・イ も地球(同期の自転)。`,
  };
}
/** 未(次に数える所) */
export const OPEN = Object.freeze([
  '水星の、模型の線の下での値(水星の周期 —— 太陽の半日周 —— の値が要る)と、上の端の動き',
  'ある程度ロックをロックの側に入れない読み(月・イオだけがロックの側)での同じ表',
  'イオの値の周期の明記(照合の依頼に足す —— どちらの値でも端には効かない)',
]);
export const openList = () => OPEN.map((t) => `- 未: ${t}`).join('\n');
