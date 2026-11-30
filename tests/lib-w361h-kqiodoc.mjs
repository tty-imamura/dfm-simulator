// 第361便h(統括の検証項目 R547): **正本 tests/out/kqio-361h.json から PHYSICS〔第361便h〕の節の全文・構成案の論文 2 の ⑨ の塊・AI_SPEC §439 の項を作る文書の lib**
// (QA docs.kqio361h が、節・塊・項と逐語で照合する —— 表の数は有効数字 3 桁)。import しない・ファイルを読まない。〔第360便d〕の節は指すだけ(変えない)。
export const DOC_VERSION = 'w361h-kqiodoc-1';
const fin = (x) => typeof x === 'number' && Number.isFinite(x);
const fp = (x) => (!fin(x) ? '—' : x === 0 ? '0' : Math.abs(x) >= 1e4 || (Math.abs(x) < 1e-3 && x !== 0) ? Number(x).toExponential(2) : Number(x).toPrecision(3));
const f4 = (x) => (!fin(x) ? '—' : Number(x).toPrecision(4));
const f6 = (x) => (!fin(x) ? '—' : Number(x).toPrecision(6));
export const BN = Object.freeze({ Mercury: '水星', Venus: '金星', Earth: '地球', Mars: '火星', Jupiter: '木星', Saturn: '土星', Uranus: '天王星', Neptune: '海王星', Moon: '月', Io: 'イオ', Sun: '太陽', Phobos: 'フォボス' });
export const MN = Object.freeze({ obs: '観測の自転', sync: '同期の自転', syncAbs: '同期の自転・abs(Ω)' });
export const CN = Object.freeze({ A: '(ア)', Ap: '(ア′)', I1: '(イ1)', I2: '(イ2)', I12: '(イ1)+(イ2)', now_c: 'いま: 共通 0.01', now_s: 'いま: 種類ごと' });
export const SN = Object.freeze({ before: '入れる前', io1: '0.0109・42.5 時間', io2: '0.015・42.5 時間', io1alt: '0.0109・1.769138 日', io2alt: '0.015・1.769138 日' });
const TN = Object.freeze({ semi: '半日周', orbit: '公転の周期' });
const at = (a) => (a ? `${BN[a.body]}・${MN[a.mode]}` : '—');
/** 相対の差の書き方(Node の版をまたぐ最後の桁の差で字が変わらないように、1e-12 の床)*/
const rl = (r) => (r < 1e-12 ? '1e-12 未満' : fp(r));
const kv = (k) => (fin(k) ? fp(k) : '記号');

export const HEAD = '〔第361便h — 論文 2 の背景の大きさの範囲: イオの潮の周期を入れた k₂/Q の候補の表 —— 公転の周期の潮・42.5 時間(別の読み 1.769138 日は並べる列)〕(統括の検証項目 R547)';
export const ANSWER = '原仮定者の回答(2026-11-29)';
export const NOT_SAY = Object.freeze([
  '共通部分が開くことを理由に、係数(u・k₂/Q)を選ばない。線は引かない(候補の表)。',
  'どの列も主にしない(ア・ア′・イ・いまの置き方は並べる列)。周期の別の読み(1.769138 日)も並べる列。',
  'イオの 2 つの値は別の筋書き —— 平均しない・どちらも主にしない。',
  '背景の大きさの範囲について、新しい主張をしない(〔第360便d〕〔第355便e〕の読みは、そのまま)。',
  '共通部分が開く・開かないことを、当否の語で書かない(「この入力の列では、共通部分は …」)。',
]);
export const OPEN = Object.freeze([
  'イオの潮の種類と周期は与えられた値(文献の値・未照合)。照合の後に、出典の名を書く。',
  '水星の k₂/Q の測った値は無い(模型の上限 < 0.003 は、並べる線のまま —— 入力にしない)。',
]);

/** 表 1: イオの周期の照らし(筋書きごと) */
export function ioTable(J) {
  const L = ['| 筋書き | X の要る潮(相手・周期) | イオの値 | 与えられた値の潮(周期) | 周期の比(与 ÷ 要) | 印(ア) | 印(ア′) |', '|---|---|---:|---|---:|---|---|'];
  for (const r of J.t1) for (const g of r.io) L.push(`| ${SN[r.scen]} | ${BN[r.need.partner]}・${TN[r.need.tide]} ${f4(r.need.periodH)} h | ${fp(g.k)} | ${g.tide ? TN[g.tide] + ' ' + f4(g.periodH) + ' h' : '周期の明記なし'} | ${fin(g.periodRatio) ? f6(g.periodRatio) : '—'} | ${g.mark} | ${g.markAp} |`);
  return L.join('\n');
}
/** 表 2: 列 × 筋書き(割り当て・変わった天体・両端・開くか・端を決める天体・水星の条件・記号の条件の数) */
export function mainTable(J) {
  const L = ['| 列 | 筋書き | 値の在る天体 | 入れる前から変わった天体 | 下の端(ロックしない側の最大) | 上の端(ロックの側の最小) | 開いているか | 水星の条件(値の端に対して) | 記号の条件・比の条件の数 |', '|---|---|---|---|---|---|---|---|---|'];
  for (const r of J.t2) L.push(`| ${CN[r.col]} | ${SN[r.scen]} | ${r.valued.map((i) => BN[i]).join('・') || '無し'} | ${r.changed.length ? r.changed.map((c) => BN[c.id] + '(' + kv(c.from) + ' → ' + kv(c.to) + ')').join('・') : '無し'} | ${r.loAt ? fp(r.lo) + '(' + at(r.loAt) + ')' : fp(r.lo) + '(値の在るロックしない天体が無い)'} | ${r.hiAt ? fp(r.hi) + '(' + at(r.hiAt) + ')' : '上限なし'} | ${r.open ? '開く' : '開かない'} | ${r.mercury ? 'k > ' + fp(r.mercury.lo) : fin(r.assign.Mercury) ? '—(水星は数)' : '条件なし(値の在るロックしない天体が無い)'} | ${r.nSyms}・${r.nCons} |`);
  return L.join('\n');
}
/** 表 3: 後から足した列(数えた後に足した) */
export function addedTable(J) {
  const L = ['| 列 | 筋書き | イオの値の X の端(ロックの側 —— 置き方 3 の最小の a × k) | 上の端との比 | 記号の条件の両端が入れる前と同じか | 消えた記号 |', '|---|---|---:|---:|---|---|'];
  for (const r of J.t2.filter((q) => (q.col === 'A' || q.col === 'Ap') && q.scen !== 'before')) L.push(`| ${CN[r.col]} | ${SN[r.scen]} | ${fp(r.added.ioX)} | ${fp(r.added.ioXOverHi)} | ${r.added.symsKept ? '同じ' : '違う'} | ${r.added.symsGone.map((s) => BN[s.replace(/^k_/, '')]).join('・') || '無し'} |`);
  return L.join('\n');
}
/** 零試験の表 */
export function zeroTable(J) {
  const P = J.pure, L = ['| 零試験 | 見る所 | 数 | 門 |', '|---|---|---|---|'];
  L.push(`| z1 | 元の表を渡した周期の照らし(${P.nT1} 値の印・比)と〔第360便d〕の lib の periodTable の出力 | 印と比が正本と同じ・出力が字で同じ | ${P.gates.t1 && P.gates.ptSame ? '真' : '偽'} |`);
  for (const r of P.z1) L.push(`| z1 | 列 ${CN[r.col]} の割り当て・両端・端を決める天体・記号の条件の数 | 下の端 ${fp(r.lo)}(相対の差 ${rl(r.relLo)})・上の端 ${fp(r.hi)}(相対の差 ${rl(r.relHi)}) | ${r.same ? '真' : '偽'} |`);
  L.push(`| z2 | 周期の比(与えられた値の潮 ÷ 要る潮 ${fp(P.z2.needH)} h) | 42.5 時間 ${f6(P.z2.ratioMain)}・1.769138 日 ${f6(P.z2.ratioAlt)}(2 つの読みの比 ${f6(P.z2.altOverMain)}) | ${P.gates.z2 ? '真' : '偽'} |`);
  for (const r of P.z3) L.push(`| z3 | イオの値を 2 つとも外した列 ${CN[r.col]} | 下の端 ${fp(r.lo)}・上の端 ${fp(r.hi)}${r.changed.length ? '(割り当てでイオが記号に —— ' + r.changed.map((c) => kv(c.from) + ' → 記号').join('') + ')' : ''} | ${P.z3want.includes(r.col) ? (r.same ? '真' : '偽') : '門にしない(この列では、元の表でイオが数)'} |`);
  return L.join('\n');
}
/** 数の文(正本から) */
export function factsOf(J) {
  const before = (c) => J.t2.find((q) => q.col === c && q.scen === 'before');
  const after = J.t2.filter((q) => q.scen !== 'before');
  const endsSame = after.every((q) => { const b = before(q.col); return q.lo === b.lo && q.hi === b.hi && q.open === b.open && JSON.stringify(q.loAt) === JSON.stringify(b.loAt) && JSON.stringify(q.hiAt) === JSON.stringify(b.hiAt); });
  const chCols = [...new Set(after.filter((q) => q.changed.length).map((q) => q.col))];
  const z2 = J.pure.z2;
  const ends = ['A', 'Ap', 'I1', 'I2', 'now_c', 'now_s'].map((c) => { const b = before(c); return `${CN[c]} ${fp(b.lo)}〜${b.hi === null ? '上限なし' : fp(b.hi)}`; }).join('・');
  const ad = J.t2.filter((q) => q.col === 'A' && q.added.ioX !== null);
  return {
    assign: `割り当てが変わったのは、列 ${chCols.map((c) => CN[c]).join('・')} の、イオだけ(記号 → 周期を入れた値 —— 筋書き 0.0109 では 0.0109・筋書き 0.015 では 0.015)。列 (イ1)(イ2) といまの置き方 2 つの割り当ては、入れる前と同じ(列 イ は周期に依らずその天体の値を置く列・いまの置き方は周期を見ない列)。`,
    ends: endsSame ? `列ごとの両端(値の在る天体だけの下の端・上の端)・開いているか・端を決める天体と置き方は、入れた後の 4 つの筋書きの全部で、入れる前と同じ数(${ends})。` : `列ごとの両端が、入れる前と違う筋書きが在る(表 2)。`,
    why: `列 (ア)(ア′) で、イオの値の X の端(ロックの側)は ${fp(Math.min(...ad.map((q) => q.added.ioX)))}〜${fp(Math.max(...ad.map((q) => q.added.ioX)))} で、上の端(月・${MN.syncAbs} の ${fp(before('A').hi)})の ${fp(Math.min(...ad.map((q) => q.added.ioXOverHi)))}〜${fp(Math.max(...ad.map((q) => q.added.ioXOverHi)))} 倍 —— 上の端を決める天体は月のまま(表 3 —— 後から足した列)。`,
    period: `周期の比(与えられた値の潮 ÷ X の要る潮 ${fp(z2.needH)} h —— lib の公転の周期)は、42.5 時間で ${f6(z2.ratioMain)}・1.769138 日で ${f6(z2.ratioAlt)}。どちらも閾 0.9〜1.1 の内で、印(ア)(ア′)は 2 つの読みで同じ(「そろう」「周期の種類がそろう」)—— 周期の別の読みで、規則の判定は変わらなかった。`,
    syms: `記号の条件(値の無い天体の上限・下限)の両端は、入れる前と同じ。消えたのはイオの記号と、イオを含む比の条件(列 (ア) ${before('A').nCons} → ${J.t2.find((q) => q.col === 'A' && q.scen === 'io1').nCons}・列 (ア′) ${before('Ap').nCons} → ${J.t2.find((q) => q.col === 'Ap' && q.scen === 'io1').nCons})。`,
    zero: `零試験: (z1) 元の表(イオの周期の明記なし)を渡すと、周期の照らしの印と比(${J.pure.nT1} 値)・列 5 つ(ア・ア′・イ1・イ2・イ1+イ2)の割り当てと両端が〔第360便d〕の正本と同じ(相対の差の最大 ${(() => { const m = Math.max(...J.pure.z1.flatMap((r) => [r.relLo, r.relHi])); return rl(m); })()})(z2) 周期の比は上のとおり(z3) イオの値を 2 つとも外すと、列 (ア)(ア′) といまの置き方 2 つは (z1) と同じ(列 イ では、元の表でイオが数なので門にしない —— 両端は同じ数)。門 ${Object.values(J.gates).filter(Boolean).length}/${Object.keys(J.gates).length}・零試験の門 ${Object.values(J.pure.gates).filter(Boolean).length}/${Object.keys(J.pure.gates).length}。`,
  };
}
export const sayList = () => NOT_SAY.map((t, i) => `${i + 1}. ${t}`).join('\n');
export const openList = () => OPEN.map((t) => `- ${t}`).join('\n');

/** PHYSICS〔第361便h〕の節の全文 */
export function sectionOf(J) {
  const F = factsOf(J);
  return [HEAD, '',
    '(**診断と文書だけ —— アプリ(beta/index.html・index.html)・エンジン・内蔵の本・受理器・既存の lib と正本と節(〔第360便d〕を含む)は変えていない・physics の鍵は足していない・列は選ばない・係数は選ばない**・器 `tests/exp-w361h-kqio.mjs`(版 ' + J.version + ')・lib `tests/lib-w361h-kqio.mjs`(版 ' + J.libVersion + ' —— 〔第360便d〕の lib `tests/lib-w360d-kqbody.mjs` の口を呼ぶ)・文書の lib `tests/lib-w361h-kqiodoc.mjs`・正本 `tests/out/kqio-361h.json`(`provisional: true`)・段 `kqio-361h` —— html を読まない)', '',
    '**① 何を入れたか** ' + ANSWER + 'で、イオの 2 つの値(0.0109 ± 0.0054・0.015 ± 0.003)は、どちらも、木星がイオに起こす離心率の潮(周期 = イオの公転の周期)の値と伺った。周期は 42.5 時間(与えられた値(文献の値・未照合)—— 別の読み 1.769138 日は並べる列)。〔第360便d〕の表では、2 つの値とも「周期の明記なし」で、列 (ア)(ア′) に入っていなかった。この節は、潮の種類(公転の周期の潮)と周期を入れた与えられた値の表で、同じ列(ア・ア′・イ 2 つ・いまの置き方 2 つ)を数え直す。2 つの値は別の筋書き(平均しない・どちらも主にしない)—— 筋書きごとに、周期を入れるのは片方だけ(もう片方は〔第360便d〕の表のまま)。',
    '',
    '**② 規則と表の形(走行の前に固定)** 規則は〔第360便d〕のまま(そろう = ' + J.decl.matchRule + '/周期の種類がそろう = ' + J.decl.matchRuleAp + ')。〔第360便d〕の lib の周期の照らしは、凍った与えられた値の表を直に読むので、表を引数に取る口をこの lib に置いた —— 書き写した所: ' + J.copied.join('/') + '。書き写した所は、零試験 z1 で見る。表の形と見る所(' + J.decl.watch.join('・') + ')は、数える前に lib と節の骨組みに固定した。',
    '',
    zeroTable(J), '',
    F.zero, '',
    '**③ 表 1 イオの周期の照らし**', '',
    ioTable(J), '',
    F.period, '',
    '**④ 表 2 列 × 筋書き(入れる前と後)**', '',
    mainTable(J), '',
    F.assign, '',
    F.ends, '',
    F.syms, '',
    '**⑤ 表 3 後から足した列(数えた後に足した —— 走行の前に固定した見る所ではない)**', '',
    addedTable(J), '',
    F.why, '',
    '**⑥ 水星** 水星の k₂/Q の測った値は無い。模型の上限 < 0.003 は、並べる線のまま(入力にしない)。線の位置の照らし(上の端 0.832・0.98 が内に入る水星の k の下限 0.00353)は〔第360便d〕の数を指すだけ —— この節では数え直していない。表 2 の水星の条件(値の端に対して)は、入れる前と後で同じ数。',
    '',
    '**⑦ 言わないこと**', '',
    sayList(), '',
    '**⑧ ノブの表** この節で足したノブは無い(周期の 2 つの読みは、与えられた値の読みとして並べる列 —— ノブではない)。', '',
    '**⑨ 決断事項の候補**', '',
    '- イオの潮の種類と周期を入れた与えられた値の表を、論文 2 の k₂/Q の候補の表の入力に使うか —— 推奨: 〔第360便d〕の表と、この表を並べて載せる(列 (ア)(ア′) にイオが入る版)。次点: 照合の後まで〔第360便d〕の表だけを載せる。',
    '- 周期の 2 つの読み(42.5 時間・1.769138 日)—— 推奨: 両方を並べる(判定は同じ)。次点: 照合の後に 1 つにする。',
    '',
    '**残る所**', '',
    openList()].join('\n');
}
/** 構成案の論文 2 の ⑨ の塊の全文 */
export function paperBlock(J) {
  const F = factsOf(J);
  return ['### ⑨ k₂/Q の候補の表に、イオの潮の種類と周期を入れた版(〔第361便h〕・統括の検証項目 R547)', '',
    '〔第360便d〕の候補の表(背景の大きさの範囲の 6 組の共通部分 —— 天体ごとの k₂/Q の入力の列)に、イオの 2 つの値の潮の種類(公転の周期の潮)と周期(42.5 時間 —— 与えられた値(文献の値・未照合)・別の読み 1.769138 日は並べる列)を入れた版(' + ANSWER + ')。器 `tests/exp-w361h-kqio.mjs`・正本 `tests/out/kqio-361h.json`・PHYSICS〔第361便h〕。係数は選ばない・どの列も主にしない・イオの 2 つの値は別の筋書き。',
    '',
    F.assign, '',
    F.ends, '',
    F.period].join('\n');
}
/** AI_SPEC §439 の項の全文 */
export function aiItem(J) {
  const F = factsOf(J);
  return ['## 439. 第361便h —— 論文 2: 背景の大きさの範囲の「6 組の共通部分」の、k₂/Q の候補の表に、イオの潮の種類と周期を入れた版(' + ANSWER + '・統括の検証項目 R547・**診断と文書だけ** —— html・エンジン・内蔵の本・受理器・既存の lib と正本と節(〔第360便d〕を含む)・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)',
    '- **何を足したか**: 器 `tests/exp-w361h-kqio.mjs`(正本 `tests/out/kqio-361h.json`・段 `kqio-361h` —— 零試験 z1〜z3・イオの周期の照らし・列 × 筋書きの表)・lib `tests/lib-w361h-kqio.mjs`(〔第360便d〕の lib の口を呼ぶ —— 表を引数に取る周期の照らしだけを書き写した)・文書の lib `tests/lib-w361h-kqiodoc.mjs`・PHYSICS〔第361便h〕・構成案の論文 2 の ⑨。§430 の字は変えていない(この項から指す)。',
    '- **AI が読むときの要点**: 候補の表(線は引かない)。イオの 2 つの値の潮は公転の周期の潮・周期 42.5 時間(与えられた値(文献の値・未照合)—— 別の読み 1.769138 日は並べる列)。' + F.assign + F.ends + '係数は選んでいない・どの列も主にしていない・イオの 2 つの値は平均していない。正本は `provisional: true`。',
    '- QA `behavior.kqio361h`(零試験と表を作り直して正本と照合・別に書いた式で端と周期の比・書き写した規則を元の表で照合)・`docs.kqio361h`(節・構成案の塊・この項が文書の lib の字と同じ・位置・書かない語・変異の自己試験 —— root は SKIP)。'].join('\n');
}
