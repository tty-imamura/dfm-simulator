// 第365便c(統括の検証項目 R558): **論文 5 の気体の圧力 —— 2 つの形の「間の条件」の節の文書の lib(PHYSICS〔第365便c〕・AI_SPEC §450 の字を、正本と探索の走行の記録から作る —— 純関数)**
//   呼び手(qa.mjs の docs.formgrid365c)が、正本 tests/out/formgrid-365c.json と探索の走行の記録 tests/data-w365c-formgridrec.json の JSON を渡す(この lib はファイルを読まない・import しない)。
//   2 つの形を並べる表は、同じ大きさの 2 列で(両方の列が数えてある行だけ・桁と注の書き方をそろえる・「差が小さい方」の印や列を置かない・数えた行の数は表の下に、両方の列について同じ書き方で)。
//   格子の表は、点ごとの行(どの点も同じ書き方 —— 片方の点だけ太字にしない)。
export const DOC_VERSION = 'w365c-formgriddoc-1';
export const HEAD = '〔第365便c — 論文 5 の気体の圧力: 2 つの形の「間の条件」の記録 —— 混ぜた形の格子 20 点・後から足した点・気体ごとの点の残りの行・割合 0 の線(形は替えない)〕';
export const COLH = Object.freeze(['主の候補(押し返し 12 乗 + これまでの引き合い)', '並べる列 1(押し返し 9 乗 + 引き合い 6 乗)', '与えられた値(文献の値・未照合)']);
/** 原仮定者の文(言葉を変えずに引く) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-30)', '「9乗+6乗」と「12乗」の、間の条件があるか調べる']),
  Object.freeze(['原仮定者の回答(2026-11-30)', '主の候補は替えない。改めて検討する']),
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
]);
export const NO_POINT = '格子 20 点に、ヘリウムの鍵の 4 行と、水素の鍵の 3 行の、両方が全部「内」の点は無い';
export const KEEP_NOTE = '形は替えない(主の候補・並べる列 1 の呼び名と位置づけは、〔第361便d〕の字のまま)。後から足した点・気体ごとの点は、選びに使わない。気体ごとに形を置く読みは、いまは採っていない';
export const REC_NOTE = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const OTHER_NOTE = '別の口で数えた数';

const MINUS = '−';
const sg = (x, d = 3) => (x < 0 ? MINUS : '+') + Math.abs(x).toFixed(d);
const nm = (x, d = 3) => (x < 0 ? MINUS : '') + Math.abs(x).toFixed(d);
const ex = (x) => { const s = Math.abs(x).toExponential(2).replace('e-', 'e−').replace('e+', 'e'); return (x < 0 ? MINUS : '') + s; };
const exz = (x) => (x === 0 ? '0(bit で同じ)' : ex(x));
const gv = (x) => (x < 0 ? MINUS : '') + String(Math.abs(x));   // 与えられた値は、記録の字のまま(桁を足さない)
const pt = (nu, a) => '(' + nu + ', ' + a + ')';
/** 記録の行を 1 つ引く(ちょうど 1 行でなければ投げる) */
export function pick(R, q) {
  const h = R.rows.filter((r) => Object.entries(q).every(([k, v]) => r[k] === v));
  if (h.length !== 1) throw new Error('記録の行が 1 つでない: ' + JSON.stringify(q) + ' → ' + h.length);
  return h[0].value;
}
const has = (R, q) => R.rows.filter((r) => Object.entries(q).every(([k, v]) => r[k] === v)).length === 1;
const row = (cells) => '| ' + cells.join(' | ') + ' |';
const NU = [9, 10, 11, 12], A = [0, 0.25, 0.5, 0.75, 1];
const HEK = ['He5', 'He10', 'eta300', 'slope'], HK = ['H50', 'H500', 'para50'];
const KEYNAME = { He5: 'ヘリウム 押しの外れ 5 K(cm³/mol)', He10: 'ヘリウム 押しの外れ 10 K(cm³/mol)', eta300: 'ヘリウム 粘性 300 K(%)', slope: 'ヘリウム 粘性の温度への依り方(与えられた値 0.675 との差)', H50: '通常の水素 押しの外れ 50 K(cm³/mol)', H500: '通常の水素 押しの外れ 500 K(cm³/mol)', para50: 'パラ水素 50 K(cm³/mol —— パラ–パラの組 − 採った値 −33.39)' };
const kd = (k) => (k === 'slope' ? 4 : (k === 'eta300' ? 2 : 3));
const cell = (k, v, per) => sg(v, kd(k)) + '(' + (per <= 1 ? '内' : '外') + ')';

/** 表 1: 鍵の行と線(走行の前に固定) */
export function tableLine(R) {
  const out = [row(['鍵の行', '線(2 つの形の差の大きさの小さい方の 1.1 倍 —— 走行の前に固定)']), '|---|---|'];
  for (const k of [...HEK, ...HK]) out.push(row([KEYNAME[k], String(pick(R, { set: 'line', qty: k }))]));
  return out.join('\n');
}
/** 表 2: 格子 20 点(走行の前に決めた格子)—— 点ごとに、鍵の行の差(括弧は内か外か —— |差| ÷ 線 ≤ 1 が内)と、内の数 / 数えた行の数 */
export function tableGrid(R) {
  const out = [row(['点 (冪 ν, 割合 a)', 'He 5 K', 'He 10 K', '粘性 300 K %', '依り方', 'H 50 K', 'H 500 K', 'パラ 50 K', '内 / 数えた行']), '|---|---|---|---|---|---|---|---|---|'];
  for (const nu of NU) for (const a of A) {
    const nmPt = pt(nu, a) + (nu === 12 && a === 0 ? ' 主の候補の点' : '') + (nu === 9 && a === 1 ? ' 並べる列 1 の点' : '');
    const c = [...HEK, ...HK].map((k) => (has(R, { set: 'grid-key', nu, a, qty: k }) ? cell(k, pick(R, { set: 'grid-key', nu, a, qty: k }), pick(R, { set: 'grid-per', nu, a, qty: k })) : '数えていない'));
    out.push(row([nmPt, ...c, pick(R, { set: 'grid-count', nu, a, qty: 'nIn' }) + ' / ' + pick(R, { set: 'grid-count', nu, a, qty: 'nRows' })]));
  }
  return out.join('\n') + '\n\n' + `数えた点: ヘリウムの鍵の 4 行は 20 点の全部・水素の鍵の 3 行は ${pick(R, { set: 'grid-sum', qty: 'nFull' })} 点(4 つの角と、ヘリウムの外れの度合いの小さい順に選んだ 5 点 —— 選び方は走行の前に決めた)。「数えていない」の欄は、水素を数える点の選びの外。点 (12, 1) の水素の 3 行は、基底の大きさを 1 段めで止めた数(基底を広げた時の動きが、走行の前に決めた幅の外 —— 記録の札のまま)。`;
}
/** 表 3: 後から足した点(冪を端数にした点・割合を刻んだ点) */
export function tableAdded(R) {
  const P = [[9.25, 1], [9.5, 1], [9.75, 1], [10, 0.875]];
  const out = [row(['後から足した点 (冪 ν, 割合 a)', 'He 5 K', 'He 10 K', '粘性 300 K %', '依り方', 'H 50 K', 'H 500 K', 'パラ 50 K', 'ヘリウムの内 / 水素の内']), '|---|---|---|---|---|---|---|---|---|'];
  for (const [nu, a] of P) {
    const he = HEK.map((k) => cell(k, pick(R, { set: 'added-key', gas: 'He', nu, a, qty: k }), pick(R, { set: 'added-per', gas: 'He', nu, a, qty: k })));
    const hh = HK.map((k) => (has(R, { set: 'added-key', gas: 'H', nu, a, qty: k }) ? cell(k, pick(R, { set: 'added-key', gas: 'H', nu, a, qty: k }), pick(R, { set: 'added-per', gas: 'H', nu, a, qty: k })) : '数えていない'));
    const hIn = has(R, { set: 'added-count', gas: 'H', nu, a, qty: 'nIn' }) ? pick(R, { set: 'added-count', gas: 'H', nu, a, qty: 'nIn' }) + ' / 3' : '—';
    out.push(row([pt(nu, a), ...he, ...hh, pick(R, { set: 'added-count', gas: 'He', nu, a, qty: 'nIn' }) + ' / 4・' + hIn]));
  }
  return out.join('\n');
}
/** 表 4・5: 気体ごとの点の、残りの行(2 つの形を、同じ大きさの 2 列で —— その点の差は、後から足した点の列) */
const QN = { B: '押しの外れ', pp: 'パラ水素の押しの外れ(パラ–パラの組)', eta: '粘性(%)', rDe: '自己拡散 × 密度 ÷ 粘性', slope: '粘性の温度への依り方' };
function restIds(R, ptn) { const ids = []; for (const r of R.rows) if (r.set === 'rest' && r.pt === ptn && !ids.includes(r.id)) ids.push(r.id); return ids; }
export function tableRest(R, ptn) {
  const gas = ptn === 'he' ? 'ヘリウム' : '通常の水素', P = ptn === 'he' ? [9.5, 1] : [11, 0.25];
  const out = [row([gas + 'の残りの行(差 = 数えた数 − 与えられた値)', COLH[0], COLH[1], COLH[2], 'その点 ' + pt(P[0], P[1]) + ' の差(後から足した点)', '線', 'その点は内か']), '|---|---|---|---|---|---|---|'];
  let nLook = 0;
  for (const id of restIds(R, ptn)) {
    const g = (col) => pick(R, { set: 'rest', pt: ptn, id, col }), r0 = R.rows.find((r) => r.set === 'rest' && r.pt === ptn && r.id === id), d = r0.qty === 'slope' || r0.qty === 'rDe' ? 4 : 3;
    const ins = g('inside'), look = ins === null; if (look) nLook++;
    const lab = QN[r0.qty] + (r0.K !== undefined && r0.K !== null ? ' ' + r0.K + ' K' : '') + (r0.qty === 'rDe' ? '(与えられた値の ' + id.slice(-1) + ' つめ)' : '') + (look ? '(見る所 —— 内・外を数えない)' : '');
    out.push(row([lab, sg(g('main'), d), sg(g('col1'), d), gv(g('given')), sg(g('between'), d), look ? '—' : nm(g('line'), d), look ? '見る所' : (ins ? '内' : '外')]));
  }
  const n = pick(R, { set: 'rest-count', pt: ptn, qty: 'n' }), nIn = pick(R, { set: 'rest-count', pt: ptn, qty: 'inside' });
  return out.join('\n') + '\n\n' + `数えた行: 主の候補 ${n} 行・並べる列 1 ${n} 行(${gas}の、点の選びに使っていない行${nLook ? '・見る所の ' + nLook + ' 行は数えない' : ''})。その点 ${pt(P[0], P[1])} の「内」は ${nIn} / ${n} 行(線 = その行の 2 つの形の差の大きさの小さい方の 1.1 倍)。`;
}
/** 表 6: 割合 0 の線の上の点(別の口で数えた数) */
export function tableLine0(R) {
  const NUS = [12, 11.5, 11, 10.5, 10, 9.5, 9];
  const out = [row(['割合 0 の線の上の点(冪 ν —— ' + OTHER_NOTE + ')', 'ヘリウム E・S', 'He 5 K', 'He 10 K', '水素 E・S', 'H 50 K', 'H 500 K', 'パラ 50 K']), '|---|---|---|---|---|---|---|---|'];
  const c = (gas, nu, k) => { const d = pick(R, { set: 'line0-key', gas, nu, qty: k }), i1 = pick(R, { set: 'line0-in1', gas, nu, qty: k }); return sg(d, kd(k)) + '(' + (i1 ? '内' : '外') + ')'; };
  for (const nu of NUS) {
    const es = (gas) => pick(R, { set: 'line0-fit', gas, nu, qty: 'E' }).toFixed(4) + '・' + pick(R, { set: 'line0-fit', gas, nu, qty: 'S' }).toFixed(4);
    out.push(row(['ν ' + nu + (Number.isInteger(nu) ? '' : '(後から足した点)'), es('He'), c('He', nu, 'He5'), c('He', nu, 'He10'), es('H'), c('H', nu, 'H50'), c('H', nu, 'H500'), c('H', nu, 'para50')]));
  }
  const in2 = NUS.map((nu) => (pick(R, { set: 'line0-in2', gas: 'H', nu, qty: 'H500' }) ? 1 : 0)).reduce((s, x) => s + x, 0), in2b = NUS.map((nu) => (pick(R, { set: 'line0-in2', gas: 'H', nu, qty: 'H50' }) ? 1 : 0)).reduce((s, x) => s + x, 0);
  return out.join('\n') + '\n\n' + `括弧は線 1(表 1 の線)の内か外か。与えられた値の幅(通常の水素 50 K ${pick(R, { set: 'line0-line2', gas: 'H', nu: 12, qty: 'H50' })}・500 K ${pick(R, { set: 'line0-line2', gas: 'H', nu: 12, qty: 'H500' })})の内に在る点は、50 K で ${in2b} / ${NUS.length} 点・500 K で ${in2} / ${NUS.length} 点。`;
}
/** 表 7: 器の門と零試験(正本)・探索で通った零試験(記録)・門の外の零試験(記録) */
export function tableGate(J, R) {
  const zl = { z1: '割合 0・冪 12 → 主の候補の形・割合 1・冪 9 → 並べる列 1 の形(u・u′・u″)', z3: '冪を端数にした口(冪 9.0000001 → 冪 9)', z4: 'n₆ の式' };
  const gl = { z1: '1e−12 × max(1, u の大きさ)', z3: '相対 1e−6', z4: '相対 1e−14' };
  const out = [row(['零試験と照らし', '値', '門', '判定']), '|---|---|---|---|'];
  for (const k of ['z1', 'z3', 'z4']) out.push(row([k + ' ' + zl[k] + '(器の門 —— 探索で通ったものを、同じ門で)', ex(J.pure.scenes[k].max), gl[k], J.pure.gates[k] ? '内' : '外']));
  out.push(row(['格子の点 (10, 0.75) のヘリウムの鍵の 4 行の数え直し − 記録の数(器の門)', exz(J.summary.maxRecDiff) + '(最大)', '1e−9', J.gates.rec ? '内' : '外']));
  out.push(row(['格子 20 点の内の数・数えた行の数・両立を、記録の鍵の行と線から数え直す(器の門)', J.grid.filter((p) => p.nIn === p.recNIn && p.nRows === p.recNRows && p.compatible === p.recCompatible).length + ' / ' + J.grid.length + ' 点が記録の数と同じ', '20 / 20', J.gates.grid ? '内' : '外']));
  const zr = (t, nu) => ['dB5', 'dB10'].map((q) => pick(R, { set: 'zero', test: t, nu, qty: q })).concat(['relEta', 'relSlope'].map((q) => pick(R, { set: 'zero', test: t, nu, qty: q })));
  const z9 = zr('bt-z2', 9), b1 = zr('bu-z1', 9), b2 = zr('bu-z2', 10);
  out.push(row(['角の点 (9, 1)・点 (10, 1) の鍵の 4 行を、記録の当ての数から数え直す(記録の行)', '最大 ' + exz(Math.max(...z9, ...b1, ...b2)), '押しの外れ 1e−6・粘性と依り方 相対 1e−8', '内']));
  out.push(row(['水素の当ての 1 歩(並べる列 1 の当ての数から —— 記録の行)', 'E ' + ex(pick(R, { set: 'zero', test: 'bt-z3', qty: 'relE' })) + '・S ' + ex(pick(R, { set: 'zero', test: 'bt-z3', qty: 'relS' })), '相対 1e−6', '内']));
  const o = J.outside;
  out.push(row(['角の点 (12, 0) の押しの外れ 5・10 K を、記録の当ての数から数え直す(記録の行 —— 器の門にしない)', o.map((q) => (q.qty === 'dB5' ? '5 K ' : '10 K ') + nm(q.value, 5)).join('・') + ' cm³/mol(粘性と依り方は 0)', '1e−6 cm³/mol', '門の外(門は動かしていない)']));
  return out.join('\n');
}
/** 数の文(節に逐語で入る) */
export function factsOf(J, R) {
  const k = (nu, a, q) => pick(R, { set: 'grid-key', nu, a, qty: q });
  const any = pick(R, { set: 'grid-sum', qty: 'anyCompatible' });
  const heAll = [], hAll = [];
  for (const nu of NU) for (const a of A) { if (HEK.every((q) => pick(R, { set: 'grid-per', nu, a, qty: q }) <= 1)) heAll.push(pt(nu, a)); if (HK.every((q) => has(R, { set: 'grid-per', nu, a, qty: q }) && pick(R, { set: 'grid-per', nu, a, qty: q }) <= 1)) hAll.push(pt(nu, a)); }
  return {
    none: `${NO_POINT}(記録の「両立する点」の葉は「${any === false ? '無い' : '在る'}」・鍵の 7 行を全部数えた点は ${pick(R, { set: 'grid-sum', qty: 'nFull' })} 点)。ヘリウムの鍵の 4 行が全部「内」の格子の点は ${heAll.length ? heAll.join('・') : '無い'}。水素の鍵の 3 行が全部「内」の点は ${hAll.join('・')}(数えた ${pick(R, { set: 'grid-sum', qty: 'nFull' })} 点のうち)。`,
    move: `動き方(数えた数の並び —— 読みは書かない): ヘリウム 5 K の差は、どの冪でも割合を大きくすると上がる(冪 12: ${A.map((a) => nm(k(12, a, 'He5'), 2)).join(' → ')}/冪 9: ${A.map((a) => nm(k(9, a, 'He5'), 2)).join(' → ')})。通常の水素 50 K の差は、数えた点で、割合を大きくすると上がり、冪を小さくすると下がる(点 (12, 0) ${sg(k(12, 0, 'H50'))}・(12, 0.25) ${sg(k(12, 0.25, 'H50'))}・(11, 0.25) ${sg(k(11, 0.25, 'H50'))}・(11, 0.5) ${sg(k(11, 0.5, 'H50'))}・(9, 1) ${sg(k(9, 1, 'H50'))})。数えた点では、ヘリウムの低い温度の 2 行と粘性は割合の大きい側で「内」に入り、水素の 3 行は割合の小さい側で「内」に入る。`,
    added: `後から足した点(割合 1 の線の上の冪 9.25・9.5 と、冪 9.75・点 (10, 0.875)): ヘリウムの鍵の 4 行が全部「内」に成るのは、冪 9.25 と冪 9.5 の 2 点(度合い ${pick(R, { set: 'added-count', gas: 'He', nu: 9.25, a: 1, qty: 'max' }).toFixed(3)}・${pick(R, { set: 'added-count', gas: 'He', nu: 9.5, a: 1, qty: 'max' }).toFixed(3)})。その 2 点の水素の鍵の 3 行は、どれも「外」(内 ${pick(R, { set: 'added-count', gas: 'H', nu: 9.25, a: 1, qty: 'nIn' })} / 3・${pick(R, { set: 'added-count', gas: 'H', nu: 9.5, a: 1, qty: 'nIn' })} / 3)。冪 9.75 は依り方が外・点 (10, 0.875) は 5・10 K と粘性が外。`,
    extra: `気体ごとの点を入れ替えた並べ(後から足した点 —— 選びに使っていない): 水素を点 (9.5, 1) で数えると、水素の残りの行の「内」は ${pick(R, { set: 'rest-count', pt: 'hA', qty: 'inside' })} / ${pick(R, { set: 'rest-count', pt: 'hA', qty: 'n' })} 行・ヘリウムを点 (11, 0.25) で数えると、ヘリウムの残りの行の「内」は ${pick(R, { set: 'rest-count', pt: 'heA', qty: 'inside' })} / ${pick(R, { set: 'rest-count', pt: 'heA', qty: 'n' })} 行・ヘリウムを点 (9.25, 1) で数えると ${pick(R, { set: 'rest-count', pt: 'heB', qty: 'inside' })} / ${pick(R, { set: 'rest-count', pt: 'heB', qty: 'n' })} 行。`,
    other: `割合 0 の線の上の点の数は、${OTHER_NOTE}(格子の表とは別の口)。冪 12 のヘリウム 5 K の差は、この口で ${nm(pick(R, { set: 'line0-key', gas: 'He', nu: 12, qty: 'He5' }))}・格子の表(点 (12, 0))で ${nm(k(12, 0, 'He5'))} —— 開き ${Math.abs(pick(R, { set: 'line0-key', gas: 'He', nu: 12, qty: 'He5' }) - k(12, 0, 'He5')).toFixed(4)} は、門の外だった零試験(表 7 の最後の行 —— 5 K ${nm(pick(R, { set: 'zero', test: 'bt-z2', nu: 12, qty: 'dB5' }), 4)})と同じ大きさ。主の候補の差を書くときは、格子の表の数を使う。`,
    recount: `器が数え直した格子の点 (10, 0.75) のヘリウムの鍵の 4 行: 5 K ${sg(J.summary.recount.He5)}・10 K ${sg(J.summary.recount.He10)}・粘性 300 K ${sg(J.summary.recount.eta300, 2)} %・依り方 ${sg(J.summary.recount.slope, 4)}(記録の数との差の最大 ${exz(J.summary.maxRecDiff)})。`,
  };
}
/** 節の全文(PHYSICS〔第365便c〕—— 前に空行 1 つ・後ろの空行なしで置く) */
export function sectionOf(J, R) {
  const F = factsOf(J, R), O = ORIGINAL.map(([w, t]) => w + '「' + t + '」');
  return [
    HEAD + '(統括の検証項目 R558)',
    '',
    `${O[0]}。${O[1]}。${O[2]}。主の候補は、押し返し 12 乗 + これまでの引き合いのまま(〔第361便d〕)。この節は、2 つの形 —— ${COLH[0]}と${COLH[1]} —— の「間」を、1 つの式で結んだ形(混ぜた形)の格子で並べた記録。${KEEP_NOTE}。どの形も「候補」。`,
    '',
    `**(1) 混ぜた形と格子と決め(走行の前に決めた)。** 同じ種の原子の対に u(r) = (1 − a) U_old(r; E, S, ν) + a U_6(r; E, n₆ S, ν)。U_old = E r^{−ν} − E r_c^{−ν} − S(1/r − 1/r_c)(r < r_c = 4・外は 0 —— これまでの引き合い)・U_6 = E r^{−ν} − n₆ S r^{−6}(切らない)。n₆ = r₀⁶ (1/r₀ − 1/r_c) = ${J.decl.n6}(r₀ = ${J.decl.r0} —— 2 つの引き合いが同じ大きさに成る距離。当てない)。冪 ν と割合 a を置いた点ごとに、気体ごとの 2 つの数 E・S を、これまでと同じ 2 つの的に当てる(量子の効きを入れた口)。点 (12, 0) が主の候補・点 (9, 1) が並べる列 1。**格子**: 冪 9・10・11・12 × 割合 0・0.25・0.5・0.75・1 の 20 点。**鍵の行**: ヘリウム 4 行と水素 3 行(表 1)。行ごとの**線** = 2 つの形の差の大きさの小さい方の 1.1 倍・|差| ÷ 線 ≤ 1 を「内」。**「両立する点」** = 鍵の 7 行が全部「内」の格子の点(在れば「在る」・無ければ「無い」と書く —— 走行の前に決めた決め)。`,
    '',
    tableLine(R),
    '',
    `**(2) 結果 —— 格子 20 点(走行の前に決めた格子)。** ${F.none}`,
    '',
    tableGrid(R),
    '',
    F.move,
    '',
    `**(3) 後から足した点(冪を端数に —— 形は替えない・選びに使わない)。** ${F.added}`,
    '',
    tableAdded(R),
    '',
    `**(4) 気体ごとの点の、残りの行(後から足した点 —— 形は替えない・選びに使わない)。** ヘリウムは点 (9.5, 1)・水素は点 (11, 0.25)(どちらも、鍵の行を見た後に選んだ点)で、点の選びに使っていない行を数えた。2 つの形の列は、同じ大きさで並べる。どの点が良い、とは書かない。気体ごとに形を置く読みは、いまは採っていない。`,
    '',
    tableRest(R, 'he'),
    '',
    tableRest(R, 'h'),
    '',
    F.extra,
    '',
    `**(5) 割合 0 の線(${OTHER_NOTE})。** 割合 0(押し返し ν 乗 + これまでの引き合い)の線の上で、冪を刻んだ点の、当てた数と、押しの外れの鍵の行(冪 11.5・10.5・9.5 は後から足した点)。${F.other}`,
    '',
    tableLine0(R),
    '',
    `**(6) 器の門と、門の外だった零試験。** 器(\`tests/exp-w365c-formgrid.mjs\`・段 \`formgrid-365c\`・正本 \`tests/out/formgrid-365c.json\`・lib \`tests/lib-w365c-formgrid.mjs\` —— 探索の lib \`tests/lib-w358bt-between.mjs\`・\`tests/lib-w358bu-frac.mjs\`・\`tests/lib-w358bv-rest.mjs\` の口を呼ぶ)は、当て直さない。${F.recount} ほかの数は、${REC_NOTE} \`tests/data-w365c-formgridrec.json\`(${R.rows.length} 行 —— 行の全部に「走行の前に決めた格子」か「後から足した点」の札)。角の点 (12, 0) の数え直しの零試験は、探索で門の外だった(束縛の状態を数える口が、記録の割合 0 の列と違う、と読む —— 読み)—— 門は動かしていない。器の門にもしていない。`,
    '',
    tableGate(J, R),
    '',
    `**(7) 残る所。** 格子の点の間は数えていない(内挿の読みは書かない)。水素を数えた点は 20 点のうち ${pick(R, { set: 'grid-sum', qty: 'nFull' })} 点だけ。水素の鍵の行の口は、器と検査では回していない(1 点の所要 171 秒)—— 記録の数は、探索の走行のもの。r₀ を替えた列・箱は数えていない。角の点 (12, 0) の零試験は門の外のまま。合わない所を、形の当て直しで埋めない。列をまとめる 1 つの点数を作らない。`,
    '',
    `**言わないこと。** どの点・どの形が良い、とは書かない(どの形も「候補」)。「引きずり = 圧力」は、押し返す力の出どころの読みの位置のまま(この節は数えない)。${KEEP_NOTE}。`,
  ].join('\n');
}
/** AI_SPEC §450 の本文(項の見出しから次の見出しの前まで) */
export function aiSpecOf() {
  return [
    '## 450. 第365便c —— 論文 5 の気体の圧力: 2 つの形の「間の条件」の記録(混ぜた形の格子 20 点・後から足した点・気体ごとの点の残りの行・割合 0 の線 —— 形は替えない)',
    '',
    '- 統括の検証項目 R558。器 `tests/exp-w365c-formgrid.mjs`・段 `formgrid-365c`・正本 `tests/out/formgrid-365c.json`・lib `tests/lib-w365c-formgrid.mjs`・文書の lib `tests/lib-w365c-formgriddoc.mjs`・探索の走行の記録 `tests/data-w365c-formgridrec.json`。QA `behavior.formgrid365c`・`docs.formgrid365c`。',
    '- 主の候補(押し返し 12 乗 + これまでの引き合い)= 点 (12, 0)・並べる列 1(押し返し 9 乗 + 引き合い 6 乗)= 点 (9, 1) の「間」を、混ぜた形(冪 ν・6 乗の割合 a)の格子で並べる。格子 20 点に、ヘリウムの鍵の 4 行と水素の鍵の 3 行の両方が全部「内」の点は無い(走行の前に決めた決めのまま)。',
    '- 後から足した点・気体ごとの点は、形を替えない・選びに使わない。割合 0 の線の行は、別の口で数えた数。器は当て直さない: 格子の点 (10, 0.75) のヘリウムの鍵の 4 行を記録の当ての数から数え直し(門 1e-9)・零試験 3 つ・格子 20 点の内の数の数え直し。角の点 (12, 0) の数え直しの零試験は門の外のまま書く(門は動かしていない)。',
    '- アプリ・SYSTEM_PROMPT には載せない。',
  ].join('\n');
}
