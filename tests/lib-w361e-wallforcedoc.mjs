// 第361便e(統括の検証項目 R544): PHYSICS〔第361便e〕・AI_SPEC §436・PAPER_PLAN の表 6o の字を、正本(tests/out/wallforce-361e.json)と記録の数から作る文書の lib。
//   import しない・ファイルを読まない(正本と記録は、呼ぶ側が渡す)。数は全部、正本と記録から引く(手で打たない)。
export const DOC_VERSION = 'w361e-wallforcedoc-1';
export const HEAD = '〔第361便e — 論文 5 の気体の圧力: 圧縮の箱で、動く壁が受ける力を直に数える列 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の濃い側の圧縮の箱・動く壁と止まった壁の力積の比 ρ と、帳簿の側の余分の仕事の割合 ω を、2 つの極限の数と並べる(記録 —— 判定に使わない)〕(統括の検証項目 R544)';
export const ORIGINAL = Object.freeze([['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']]);
const MI = '−';
export const sg = (x, d) => (x < 0 ? MI : '+') + Math.abs(x).toFixed(d);
export const fx = (x, d) => (x < 0 ? MI : '') + Math.abs(x).toFixed(d);
const pm = (m, s, d) => sg(m, d) + ' ± ' + Math.abs(s).toFixed(d);
const formName = (f) => (f === 'P' ? '9 乗 + 6 乗の列(並べる列)' : '主の候補(押し返し 12 乗 + これまでの引き合い)');
const seedName = (s) => (s === 'new' ? '新しい遠い種' : 'これまでの種');
const G = (J, id) => J.groups.find((g) => g.id === id);
const hm = (iso) => iso.slice(11, 19);

export function fixPara(J) {
  return '**走行の前に固定した組の表と見る列(箱の走行の前に、この表と探索の lib `tests/lib-w358bn-wallforce.mjs` の頭の段を固定した —— 固定のコミットの時刻 ' + J.fixed.fixCommitAt.slice(0, 10) + ' ' + hm(J.fixed.fixCommitAt) + '(UTC)・最初の箱の走行の起こしの時刻 ' + hm(J.fixed.firstRunAt) + '(UTC)。線は引かない・判定に使わない)。** 条件は He・粒 216・密度 0.05 → 0.1(fac 0.5)・刻み 0.001・掛け直し 4000 步・落ち着き 20・窓 80(前後)・熱を逃がさない。主の見る列は ρ = J_mov ÷ J_stat − 1(圧縮の段の間に、動く壁と止まった壁が受けた力積 —— 同じ面積・同じ時間)。比べる 2 つの数は (ア) 薄い極限の式 δ_fm = 圧縮の始めと終わりの温度での `wallRatio(u, T) − 1` の真ん中(1 次の式 `wallDelta1` も添える —— 壁の前の気体が、止まった壁の前と同じ密さ・同じ温度で、壁と一緒に動かない極限)と (イ) 0(壁の前の気体が、壁と一緒に動く極限)。帳簿の側の列は ω = W ÷ W_B − 1(W_B は、ゆっくりの極限の、押しの外れの 1 次の式の道の仕事)。減らす順は W5 → W4 の 0.04 → W3(W1・W2 は落とさない)。';
}
export function fixTable() {
  return ['| 組 | 形 | 壁の速さ | 種 | 位置づけ |', '|---|---|---|---|---|',
    '| W1 | 並べる列(押し返し 9 乗 + 引き合い 6 乗) | 0.0025 | 新しい遠い種 8 本 | 回し直しの線の組と同じ種・同じ条件(T の倍率が記録の数と bit で同じ、を見る) |',
    '| W2 | 並べる列(押し返し 9 乗 + 引き合い 6 乗) | 0.01 | これまでの種 8 本 | 最初の線の組と同じ |',
    '| W3 | 並べる列(押し返し 9 乗 + 引き合い 6 乗) | 0.005 | 新しい遠い種 8 本 | 記録の組と同じ |',
    '| W4 | 並べる列(押し返し 9 乗 + 引き合い 6 乗) | 0.02・0.04 | 新しい遠い種 4 本ずつ | 速い側(新しい走行) |',
    '| W5 | 主の候補(押し返し 12 乗 + これまでの引き合い) | 0.01 | これまでの種 8 本 | 形で変わるか(時間が在れば) |'].join('\n');
}
export function headPara(J) {
  const w1 = G(J, 'W1-v0.0025'), w2 = G(J, 'W2-v0.01');
  return '**頭の段。** 壁を有限の速さで動かす分の式 w(u)(〔第361便c〕—— 読み)は、「動く壁の前の気体が、止まった壁の前と同じ密さ・同じ温度で、壁と一緒には動いていない」(薄い気体の極限)を前提に置いた式である。この節は、その前提の側の数を、濃い側の圧縮の箱(He・粒 216・密度 0.05 → 0.1・刻み 0.001)で直に数えた記録である —— 動く壁が受けた力積 J_mov と、止まった壁が受けた力積 J_stat を分けて、ρ = J_mov ÷ J_stat − 1 を、薄い極限の式の数 δ_fm と 0 に並べる。**線は引かない(判定に使わない)。** 壁の速さ 0.0025(' + w1.n + ' 本)で ρ = ' + pm(w1.rho, w1.rhoSe, 5) + '(δ_fm ' + sg(w1.deltaMid, 5) + ' —— δ_fm から ' + fx(w1.zA, 1) + ' 倍・0 から ' + fx(w1.zI, 2) + ' 倍の標本の誤差)、0.01(' + w2.n + ' 本)で ρ = ' + pm(w2.rho, w2.rhoSe, 5) + '(δ_fm ' + sg(w2.deltaMid, 5) + ' —— ' + fx(w2.zA, 1) + ' 倍・' + fx(w2.zI, 2) + ' 倍)。**但し書き: ρ は、2 つの極限(ア・イ)を分けない列だった** —— 圧縮の段の J_stat − J_mov は気体の運動量の変わり P1 − P0 と同じ(零試験 z6)で、ρ = −(P1 − P0) ÷ J_stat。運動量の変わりは、粒の数 × 質量 × 壁の速さ の桁で頭打ちで、J_stat は ' + Math.min(...J.groups.map((g) => g.Jst)).toExponential(0).replace('e+', 'e') + '〜' + Math.max(...J.groups.map((g) => g.Jst)).toExponential(0).replace('e+', 'e') + ' なので、ρ は、ぶつかり合いの多い・少ないに依らず 0 の近くに決まる(ぶつかり合いの無い箱 z5 でも ρ ' + sg(J.z5.rho, 4) + '・δ_fm ' + sg(J.z5.deltaMid, 4) + ')。z_ア の大きい数は「薄い極限の式 δ_fm は、閉じた箱の 2 つの壁の力積の比には当たらない」ことだけを言い、「壁の前の気体が、壁と一緒に動く」とは読めない(z_イ が小さいことも、運動量の釣り合いの帰結で、(イ)の極限の裏づけではない)。帳簿の側の ω は ' + pm(w1.omega, w1.omegaSe, 4) + '・' + pm(w2.omega, w2.omegaSe, 4) + '(同じ順)。箱そのものは、この器では回さない —— 箱の数は全部 探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)。器 `tests/exp-w361e-wallforce.mjs`(段 `wallforce-361e`・正本 `tests/out/wallforce-361e.json`・lib `tests/lib-w361e-wallforce.mjs`・探索の lib `tests/lib-w358bn-wallforce.mjs`・記録 `tests/data-w361e-wallforcerec.json`)。原仮定者の文(2026-11-27)「' + ORIGINAL[0][1] + '」—— 圧縮の箱は、物理化学の側の形(並べる列 —— 押し返し 9 乗 + 引き合い 6 乗)の、古典の運動の箱。主の候補は、押し返し 12 乗 + これまでの引き合いのまま(原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」)—— 組 W5 は、主の候補の箱。';
}
export function groupTable(J) {
  const h = ['| 組 | 形 | 壁の速さ u | 種 | 本数 | ρ = J_mov ÷ J_stat − 1(平均 ± 標本の誤差) | (ア)δ_fm 始め・終わり・真ん中(閉じた形) | 1 次の式の真ん中 | z_ア = (ρ − δ_fm) ÷ 誤差 | z_イ = ρ ÷ 誤差 | ω = W ÷ W_B − 1 | ω_fm(薄い極限の式の道) |', '|---|---|---|---|---|---|---|---|---|---|---|---|'];
  for (const g of J.groups) h.push(`| ${g.g} | ${formName(g.form)} | ${g.vw} | ${seedName(g.seedSet)} | ${g.n}${g.partial ? '(' + g.nPlanned + ' 本の内)' : ''} | ${pm(g.rho, g.rhoSe, 5)} | ${sg(g.deltaS, 5)}・${sg(g.deltaE, 5)}・${sg(g.deltaMid, 5)} | ${sg(g.delta1Mid, 5)} | ${fx(g.zA, 1)} | ${fx(g.zI, 2)} | ${pm(g.omega, g.omegaSe, 4)} | ${sg(g.omegaFm, 4)} |`);
  return h.join('\n');
}
export function extraTable(J) {
  const h = ['| 組 | 壁の速さ u | 圧縮の段の当たりの数(止まった壁・動く壁 —— 1 本あたり) | λ ÷ X(始め・終わり) | 止まった窓の比 W0・W1(J_mov ÷ J_stat − 1) | 気体の運動量の変わり P1 − P0(平均・種の標準偏差) | J_stat(平均) | T の倍率(平均 ± 誤差) | 後から足した列 ω′ = W ÷ W_B′ − 1 |', '|---|---|---|---|---|---|---|---|---|'];
  for (const g of J.groups) { const o = J.omegaB2.find((q) => q.id === g.id);
    h.push(`| ${g.g} | ${g.vw} | ${g.hSt.toFixed(0)}・${g.hMv.toFixed(0)} | ${g.lamXs.toFixed(3)}・${g.lamXe.toFixed(3)} | ${pm(g.rhoW0, g.rhoW0Se, 4)}・${pm(g.rhoW1, g.rhoW1Se, 4)} | ${sg(g.dP, 1)}・${g.dPsd.toFixed(1)} | ${g.Jst.toFixed(0)} | ${g.Tratio.toFixed(4)} ± ${g.TratioSe.toFixed(4)} | ${pm(o.omega2, o.omega2Se, 4)} |`); }
  return h.join('\n');
}
export function zeroTable(J, R) {
  const z = R.zero;
  return ['| 零試験 | 数 | 門 | 判定 |', '|---|---|---|---|',
    `| z1 \`simSqueezeW\` と同じ引数の \`simSqueeze\`(粒 ${z.cfg.N}・壁 ${z.cfg.vw}・2 形)| T の倍率・ledger.W・ledger.rel・窓 W1 の運動の温度が bit で同じ(記録) | bit | ${z.z1.P.ok && z.z1.Q.ok ? '通る' : '落ちる'} |`,
    `| z2 段ごとの力積の和 = 壁の力積の総和 Jsum(全部の走行 ${J.rowsCheck.n} 本) | 相対 ${J.rowsCheck.z2max.toExponential(1)} | 1e-9 | ${J.rowsCheck.z2max <= 1e-9 ? '通る' : '落ちる'} |`,
    `| z3 止まった窓(W0・W1)の比 | 下の添える表の列(組ごと —— 種の散りの内か、を数で) | 記録 | 記録 |`,
    `| z4 壁の押しの閉じた形 \`wallRatio\` と熱の分布の数の積分 \`wallRatioNum\` | 相対 ${J.z4.max.toExponential(1)} | 1e-6 | ${J.z4.ok ? '通る' : '落ちる'} |`,
    `| z5 ぶつかり合いの無い箱(形の数 E = C = 0・粒 ${J.z5.N}・壁 ${J.z5.vw}・短い窓) | ρ = ${sg(J.z5.rho, 4)}・δ_fm ${sg(J.z5.deltaMid, 4)}(記録) | 記録 | 記録 |`,
    `| z6 運動量の帳簿: 圧縮の段の J_stat − J_mov = P1 − P0(全部の走行) | 相対 J_stat の ${J.rowsCheck.z6max.toExponential(1)} | 1e-9 | ${J.rowsCheck.z6max <= 1e-9 ? '通る' : '落ちる'} |`,
    `| 照らし: 公開の〔第361便c〕の記録の同じ種の行と、T の倍率 | ${J.cross361c.rows.map((r) => r.id.split('-')[0] + ' ' + r.same + '/' + r.n).join('・')} が bit で同じ | bit | ${J.cross361c.ok ? '通る' : '落ちる'} |`].join('\n');
}
export function readText(J) {
  const w1 = G(J, 'W1-v0.0025'), w2 = G(J, 'W2-v0.01');
  const zs = J.groups.map((g) => g.g + '(u ' + g.vw + ')で z_ア ' + fx(g.zA, 1) + '・z_イ ' + fx(g.zI, 2)).join('/');
  return '**読める事(数)。** ' + zs + '。止まった窓 W0・W1 の比(z3)が、0 から標本の誤差の 3 倍の内に在るのは、' + J.groups.length * 2 + ' の内 ' + J.groups.reduce((a, g) => a + (Math.abs(g.rhoW0) <= 3 * g.rhoW0Se) + (Math.abs(g.rhoW1) <= 3 * g.rhoW1Se), 0) + '(組 × 窓 —— 添える表の数)。箱の作りの式(対の力は向きが逆で同じ大きさ)から、圧縮の段の J_stat − J_mov は気体の運動量の変わり P1 − P0 と同じで(z6)、ρ = −(P1 − P0) ÷ J_stat と書ける —— P1 − P0 の種の標準偏差は ' + J.groups.map((g) => g.dPsd.toFixed(0)).join('・') + '(組の順)・J_stat は ' + J.groups.map((g) => g.Jst.toFixed(0)).join('・') + '。ρ と ω は、壁の速さ 0.0025 で ' + sg(w1.rho, 5) + ' と ' + sg(w1.omega, 4) + '、0.01 で ' + sg(w2.rho, 5) + ' と ' + sg(w2.omega, 4) + '(並べるだけ)。ω と ω_fm の並び: ' + J.groups.filter((g) => g.form === 'P').map((g) => 'u ' + g.vw + ' で ω ' + pm(g.omega, g.omegaSe, 4) + '・ω_fm ' + sg(g.omegaFm, 4) + '(差 ÷ 誤差 ' + sg((g.omega - g.omegaFm) / g.omegaSe, 1) + ')').join('/') + ' —— ω は、壁の速さに比例する式の数の並びに、乗っていない(訳は書かない)。ω は W_B の置き方で動く: 後から足した列 ω′(W_B′ = 〔第361便c〕の記録の見込み B の仕事 —— 1 粒あたり ÷ T₀ で ' + J.omegaB2[0].WB2perN.toFixed(4) + '・W_B は ' + J.omegaB2[0].WBperN.toFixed(4) + ')では ' + J.omegaB2.map((o) => o.id.split('-')[0] + ' ' + sg(o.omega2, 4)).join('・') + '。\n\n**読めない事(数えていない)。** ρ が 0 の近くに来るのは、運動量の釣り合いから(z6)。壁の前の気体が、壁と一緒に動いているかどうかは、この列では分からない(壁の前の速さの分布・濃さ・向きごとの温度は、数えていない)。壁の分の式の前提を「動く壁が、同じ箱の止まった壁より、δ_fm だけ大きい力積を受ける」と読むなら、それは、運動量の釣り合い(z6)と合わない。余分の仕事が在るなら、両方の壁の押しが、その時の釣り合いの圧力より大きい、という形に成る —— それは、数えていない(止まった壁の押しを、同じ時刻の密さと温度の釣り合いの圧力と比べる列・向きごとの温度の列が要る)。ω の出どころ(壁の押しの余分か、見込みの道の置き方か)も分けていない。ぶつかり合いの無い箱(z5)は、短い窓・粒 64 の 1 本の記録で、組の数ではない。';
}
export function knobTable(J) {
  const w1 = G(J, 'W1-v0.0025'), w2 = G(J, 'W2-v0.01');
  return ['| ノブの名 | 便 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 | 節 |', '|---|---|---|---|---|---|---|---|',
    `| 動く壁の力積を分けて数える列 ρ(第361便e) | 第361便 | 壁の分の式の前提(壁の前の気体の密さと動き)の側の数を、箱で直に並べる | 圧縮の段の J_mov ÷ J_stat − 1(壁 ${J.groups.map((g) => g.vw).join('・')}) | ρ は、運動量の釣り合いで 0 の近くに決まる(z6 —— z_ア ${fx(w1.zA, 1)}・${fx(w2.zA, 1)}・z_イ ${fx(w1.zI, 2)}・${fx(w2.zI, 2)}) | 2 つの極限の分け(この列では分からない) | 対照 | 〔第361便e〕 |`,
    `| 帳簿の側の余分の仕事の割合 ω(第361便e) | 第361便 | 動く壁の押しの余分と、余分の仕事を並べる | W ÷ W_B − 1(W_B = 押しの外れの 1 次の式の道)・後から足した列 ω′(W_B′ = 見込み B の仕事) | ω ${sg(w1.omega, 4)}・${sg(w2.omega, 4)}(u 0.0025・0.01) | ω と ρ の大きさの並び(分けていない) | 対照 | 〔第361便e〕 |`].join('\n');
}
export function declareText(J) {
  const dr = J.dropped.map((d) => d.id).join('・');
  return '**申告。** (i) 走行の数: 回した組は ' + J.groups.map((g) => g.id + ' ' + g.n + ' 本').join('・') + (dr ? '。時間の上限で回していない組は ' + dr + '(減らす順のとおり)' : '') + (J.groups.some((g) => g.partial) ? '。時間の上限で途中で切った組は ' + J.groups.filter((g) => g.partial).map((g) => g.id + '(' + g.nPlanned + ' 本の内 ' + g.n + ' 本)').join('・') : '') + '。(ii) ' + (J.groups.some((g) => g.ranBy === 'parallel') ? '組 ' + J.groups.filter((g) => g.ranBy === 'parallel').map((g) => g.g).filter((x, i, a) => a.indexOf(x) === i).join('・') + ' の走行は、同じ台本・同じ lib(固定のコミットの写し)・同じ引数の型で、別の作業の木で並べて回した(正本の起こしの時刻と秒は、そのまま記録に在る)。' : '全部の組を、この記録を作った作業の木で回した。') + '(iii) 零試験の短い箱(z1・z2・z4・z5・z6 —— 粒 64・壁 0.04)は、固定のコミットの前に回した(数は記録に在る —— 門は固定の前に lib に書いた)。(iv) 列 ω′ は、走行の後に足した列(判定に使わない)。(v) λ ÷ X は、λ が密度に反比例し、箱の幅が密度に反比例して縮むので、始めと終わりで同じ数に成る。';
}
export function decisionText(J) {
  const w1 = G(J, 'W1-v0.0025');
  return '**決断事項の候補。** 壁の分の式 w(u) の、文書での置き方。**推奨**: 〔第361便c〕の w(u) の行は「読み」のまま置き、この節の ρ(壁 0.0025 で ' + pm(w1.rho, w1.rhoSe, 5) + '・δ_fm ' + sg(w1.deltaMid, 5) + ')を、並べる列として指す —— 得るもの: 式の前提の側の数が、同じ箱の記録で並ぶ/失うもの: 外れの訳の読みは、増えない。**次点**: 壁の前の速さの分布と濃さ・止まった壁の押しと、同じ時刻の釣り合いの圧力の比・向きごとの温度を、圧縮の段の窓で数える列を足してから置き直す —— 得るもの: 2 つの極限を分ける数/失うもの: 箱の走行が増える(1 本 140〜450 秒)。';
}
export function sectionText(J, R) {
  return ['', HEAD, '', headPara(J), '', fixPara(J), '', fixTable(), '', '**表 rho(組ごと —— 探索の走行の記録から、器が数え直した数)。**', '', groupTable(J), '', '**表 extra(添える数)。**', '', extraTable(J), '', '**表 zero(零試験)。**', '', zeroTable(J, R), '', readText(J), '', declareText(J), '', '**ノブの表。**', '', knobTable(J), '', decisionText(J)].join('\n');
}
export function aiSpecText(J) {
  const w1 = G(J, 'W1-v0.0025'), w2 = G(J, 'W2-v0.01');
  return '## 436. 第361便e —— 論文 5 の気体の圧力: 圧縮の箱で、動く壁が受ける力を直に数える列(原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-30)・統括の検証項目 R544・**診断と文書だけ** —— エンジン・既定の値・受理器・内蔵の本・physics の鍵は不変・**SYSTEM_PROMPT には載せない**)\n' +
    '- **何を足したか**: 器 `tests/exp-w361e-wallforce.mjs`(段 `wallforce-361e`・正本 `tests/out/wallforce-361e.json`・lib `tests/lib-w361e-wallforce.mjs`・探索の lib `tests/lib-w358bn-wallforce.mjs`・探索の走行の記録 `tests/data-w361e-wallforcerec.json`)。箱は回さない。診断だけ —— 線は引かない・判定に使わない(記録)。\n' +
    '- **AI が読むときの要点**: 並べる列(押し返し 9 乗 + 引き合い 6 乗)の濃い側の圧縮の箱で、ρ = J_mov ÷ J_stat − 1 は壁 0.0025 で ' + pm(w1.rho, w1.rhoSe, 5) + '・0.01 で ' + pm(w2.rho, w2.rhoSe, 5) + '(薄い極限の式の数 δ_fm ' + sg(w1.deltaMid, 5) + '・' + sg(w2.deltaMid, 5) + ')。ω = W ÷ W_B − 1 は ' + sg(w1.omega, 4) + '・' + sg(w2.omega, 4) + '。どれも記録の数(組 W5 は主の候補〔押し返し 12 乗 + これまでの引き合い〕の箱・ほかは並べる列の箱)。\n' +
    '- QA `behavior.wallforce361e`(記録の行から数え直して正本と照合・別に書いた式)・`docs.wallforce361e`(節・§436・表 6o が文書の lib の字のまま)。SYSTEM_PROMPT には載せない(アプリの積分・受理の門・内蔵の本へは入れない)。探索の走行の記録の数。';
}
export function table6o(J) {
  const h = ['| 組 | 壁の速さ u | 本数 | ρ | δ_fm | z_ア | z_イ | ω |', '|---|---|---|---|---|---|---|---|'];
  for (const g of J.groups) h.push(`| ${g.g} | ${g.vw} | ${g.n} | ${pm(g.rho, g.rhoSe, 5)} | ${sg(g.deltaMid, 5)} | ${fx(g.zA, 1)} | ${fx(g.zI, 2)} | ${pm(g.omega, g.omegaSe, 4)} |`);
  return h.join('\n');
}
export function paperPlanText(J) {
  return '### ㉓ 表 6o 気体の圧力 —— 圧縮の箱で、動く壁が受ける力を直に数える列(〔第361便e〕・統括の検証項目 R544)\n\n' +
    '並べる列(押し返し 9 乗 + 引き合い 6 乗)の濃い側の圧縮の箱で、動く壁と止まった壁の力積の比 ρ と、帳簿の側の ω を、薄い極限の式の数 δ_fm と 0 に並べる(記録 —— 判定に使わない・線は引かない)。数は正本 `tests/out/wallforce-361e.json`(探索の走行の記録 `tests/data-w361e-wallforcerec.json` から数え直した数)。\n\n' + table6o(J);
}
