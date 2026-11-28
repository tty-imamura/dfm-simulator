// 第359便b(統括の検証項目 R530): 気体の圧力 —— 仮説の側の形(近づけない距離を、スピンの速さ ÷ 近づく速さで決める候補)と否定の結果の列の文書の lib。
//   原文・表・数の文・表 6g を、正本と探索の走行の記録から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w359b-gasruledoc-1';

/** 原文(言葉を変えずに引く —— 探索の lib tests/lib-w358ar-pairE.mjs・tests/lib-w358as-spinT.mjs の頭の注に在る字から写した) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する']),
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の回答(2026-11-27)', '「熱」と「温度」は測り方が違う。熱はエネルギーであり、「スピン＝熱」では運動エネルギーでもある。温度は密度が関係し、熱がどの方向に流れるのかを決める']),
  Object.freeze(['原仮定者の回答(2026-11-27)', '計算が合えば良い']),
]);
export const READINGS = Object.freeze([
  '本節の形は、この文を**式にした候補**(仮説の式から導いた形ではない): 近づけない距離 σ を、決まりの強さ × 原子ごとのスピンの半径 ×(スピンの速さ ÷ 近づく速さ)× 対数の補正で決める',
  '引き合い・結びの長さ・単位・主の列の近づけない距離の比は、主の列(〔第359便a〕)のまま置き、仮説の側の形が受け持つのは近づけない距離の決まりだけ',
  'スピンのエネルギーは温度に比例(スピンの速さは温度の 1/2 乗)を主の形に置く。指数を替えた表は候補の表として並べる(主の形は替えない)',
  '物差しは計算の数。置く数 2 つで基準の温度の 1 点が合うのは当たり前なので、合わせに使っていない数を分けて書く',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);
const fx = (n) => (x) => (x === null || x === undefined || !Number.isFinite(x)) ? '—' : nz(x.toFixed(n));
const f1 = fx(1), f2 = fx(2), f3 = fx(3), f4 = fx(4), f5 = fx(5);
const fe = (x, n) => (Math.abs(x) < 0.5 * 10 ** -n ? '< ' + (10 ** -n).toFixed(n) : x.toFixed(n));
const e2 = (x) => (x === null || x === undefined) ? '—' : x.toExponential(1);
const sg = (x, f) => (x >= 0 ? '+' : '') + f(x);
const GN = Object.freeze({ He: 'ヘリウム', H2: '水素', M: 'ヘリウム', H: '水素' });
const rng = (v, f) => { const a = Math.min(...v), b = Math.max(...v); return f(a) === f(b) ? f(a) : f(a) + '〜' + f(b); };
const sName = (s) => (s === null || s === undefined) ? '—' : Math.abs(s - 5 / 12) < 1e-12 ? '5/12' : s === 0.5 ? '1/2' : s === 0.25 ? '1/4' : String(s);
export const REC = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';
export const RECS = '探索の走行の記録';
/** ± の定義(数ごと —— 表の注に 1 行ずつ) */
export const PM = Object.freeze({
  B: '± は標本の誤差(同じ標本の差 v(σ(g_E)) − v(σ_主) の、標本の標準誤差 —— 探索の lib の B2kinAtt の dBerr)',
  fit: '± は、別の種の標本の B₀ の標本の標準誤差 ÷ B₀ の A_H に対する傾き(ρ は、それを `kappa` で割った数)',
  ab: '± は、表 B の点の誤差を互いに独立と読んで直線の係数へ伝えた近い見積り(同じ種の標本を温度で共通に使うので、点の誤差は独立ではない —— 目安)',
  eta: '± は標本の標準誤差(粘性の式の標本の散りから)・傾きの ± は、標本を 10 の塊に分けた塊ごとの傾きの、平均の標準誤差',
  box: '幅は種の散りの半分((最大 − 最小) ÷ 2)',
  rotAll: '± は 60 本(4 温度 × 密度 5 × 種 3)の平均の標準誤差',
  boyle: '± は、その温度での B の標本の誤差 ÷ 主の列の B の傾き',
});

/** 表(正本 J から) */
export function tablesOf(J) {
  const T = {}, D = J.decl, z = J.pure.scenes;
  T.pure = ['| 零試験 | 見るもの | 数 | 真偽 |', '|---|---|---|---|',
    `| z1 | 指数 1/2 の口 = 探索の lib の「スピンのエネルギーが温度に比例」の口・1/4 = 指数 1/4 の口 | 2 つの気体 × 5 温度で bit で同じ | ${z.z1.ok} |`,
    `| z2 | 基準の温度では、どの指数も同じ u・同じ σ | 指数 7 つ × 2 つの気体で bit で同じ | ${z.z2.ok} |`,
    `| z3 | 指数 1/2 では、σ は u ÷ g だけで決まる | 基準の温度の 0.2・1・5 倍で、同じ比の速さで同じ σ(相対 1e-12)・比べ: 指数 1/4 では ${f3(z.z3.quarter[0])}・${f3(z.z3.quarter[1])} | ${z.z3.ok} |`,
    `| z4 | 時を逆にする —— 対の全エネルギーで測る形 | 散る対 36 組の外れの最大 ${e2(z.z4.maxFree)}・束ねられた対 6 組 ${e2(z.z4.maxBound)} | ${z.z4.ok} |`,
    `| z5 | 否定の結果の列 —— 重心どうしの速さで測る形 | 水素を含む対 12 組の外れ ${f3(z.z5.minWithH)}〜${f2(z.z5.maxWithH)}(戻らない)・ヘリウムどうし 6 組 ${e2(z.z5.maxNoH)} | ${z.z5.ok} |`,
    `| z6 | 近づけない距離が定数・引き合い 0 の粘性 = 硬い球の式 | ${z.z6.rows.map((r) => `T ${r.T}: ${f4(r.eta)} ± ${f4(r.err)}(線 ${f4(r.ref)})`).join('・')} | ${z.z6.ok} |`,
    `| z7 | 近づけない距離が定数なら、出会いの率の形 = 配置の積分 | ${z.z7.rows.map((r) => `${GN[r.k]} ${f3(r.B)} ± ${f3(r.err)}(${f3(r.conf)})`).join('・')} | ${z.z7.ok} |`,
    `| z8 | ヘリウム・引き合い 0 の候補: 軌道の粘性 = 求積 | ${f4(z.z8.eta)} ± ${f4(z.z8.err)}(求積 ${f4(z.z8.quad)}) | ${z.z8.ok} |`,
    `| z9 | ヘリウム・引き合い 0 の箱で、2 つの形が同じ | 押し ${f5(z.z9.Z[0])}・覚えた σ の平均 ${f4(z.z9.sig[0])} が bit で同じ | ${z.z9.ok} |`,
    `| z10 | 宣言の \`kappa\` と下の端 | ヘリウムの B₀(T_B) ${f5(z.z10.b0)}(2π/3)・下の端 ${f4(z.z10.sl)}・${f4(z.z10.slH)} | ${z.z10.ok} |`].join('\n');
  const F = J.fit;
  T.fit = ['| 量 | 値 | 読み |', '|---|---|---|',
    `| 決まりの強さ \`kappa\` | ${f4(F.kappa)} | ヘリウムの T_B(${f4(D.main.TBM)})の 1 点で、引き合いを外した B₀ = 2π/3(${f4(F.tgtM)})—— ヘリウムの式の二分 |`,
    `| 水素の側の強さ A_H = \`kappa\` ρ | ${f4(F.AH)} ± ${f4(F.AHerr)} | 水素の T_B(${f4(D.main.TBH)})の 1 点で、B₀ = ${f4(F.tgtH)}(主の列の配置の積分 —— その場で数え直した)—— 出会いの率の積分(標本 ${D.fitSpec.nS}・種 ${D.fitSpec.seed})の二分 ${D.fitSpec.it} 回 |`,
    `| **原子ごとのスピンの半径の比 ρ = R_H ÷ R_He**(決まりの中の半径の比) | ${f4(F.rho)} ± ${f4(F.rhoErr)} | 置く数の 2 つめ。主の列の「近づけない距離の比(水素の原子 ÷ ヘリウム)${f4(D.main.sH)}」(置いた大きさの比)とは別の量 |`,
    `| 残りの外れ(同じ種) | ${sg(F.resid, f5)}(誤差 ± ${f4(F.chk.err)}) | 解いた A_H での B₀ − 的 |`,
    `| 別の種の標本での確かめ(種 ${F.other.seed}) | ${f4(F.other.B)} ± ${f4(F.other.err)}(的との差 ${sg(F.other.dev, f4)}) | 解いた A_H を、別の乱数の標本で |`,
    `| 探索の解との照らし合わせ | \`kappa\` ${F.sameAsDecl.kappa ? 'bit で同じ' : '違う'}・A_H ${F.sameAsDecl.AH ? 'bit で同じ' : '違う'} | 同じ標本の数・同じ種で解き直した |`].join('\n') + '\n\n' + PM.fit + '。';
  const tbName = (r) => r.tag === 'tb' ? `${r.mult} 倍(${f1(r.TK)} K)` : `${f1(r.TK)} K`;
  T.B = ['| 気体 | 温度(基準の温度の倍 / K) | 主の列(cm³/mol) | 候補(cm³/mol) | 標本の誤差 | 差(候補 − 主) | 束ねられた対の分(器の単位 —— 差の内訳) | 束ねられた対の B(器の単位) |', '|---|---|---|---|---|---|---|---|']
    .concat(J.B.map((r) => `| ${GN[r.gas]} | ${tbName(r)} | ${f2(r.BmainCm3)} | ${f2(r.Bcm3)} | ± ${f2(r.errCm3)} | ${sg(r.diffCm3, f2)} | ${f4(r.dBbound)} | ${f4(r.Bbound)} |`)).join('\n') + '\n\n' + PM.B + '。標本の数: ' + `ヘリウム ${D.sampB.M.nS}(束 ${D.sampB.M.nSb})・水素 ${D.sampB.H.nS}(束 ${D.sampB.H.nSb})・種 ${D.sampB.H.seed}。`;
  const A = J.ab, row = (nm, c, err) => `| ${nm} | ${f4(c.He.b)}・${f4(c.He.a)} | ${f4(c.H2.b)}・${f4(c.H2.a)} | ${f4(c.bRatio)}${err ? ' ± ' + f4(c.bRatioErr) : ''} | ${f3(c.aRatio)}${err ? ' ± ' + f3(c.aRatioErr) : ''} | ${f2(c.TBlineK.He)} K・${f2(c.TBlineK.H2)} K |`;
  T.ab = ['| 列 | ヘリウム b・a(器の単位) | 水素 b・a | b の比 | a の比 | 線の B = 0 の温度(a ÷ b)ヘリウム・水素 |', '|---|---|---|---|---|---|',
    row('候補(指数 1/2)', A.cand, true), row('主の列(同じ 6 点)', A.main, false),
    `| 与えられた値(文献の値・未照合)の比 | — | — | ${f4(A.given.bRatio)} | ${f3(A.given.aRatio)} | — |`].join('\n') + `\n\n当てる温度: 気体ごとの基準の温度の ${D.abMult.join('・')} 倍(2 つの粒の式の段 —— 箱の比は ${REC}の表)。` + PM.ab + '。';
  const sr = J.s;
  T.s = ['| 気体 | 列 | 指数 | 粘性の温度への依り方(100〜500 K) | 粘性 300 K(μPa·s) | 押しの外れ ÷ 密度 300 K(cm³/mol) |', '|---|---|---|---|---|---|']
    .concat(sr.map((r) => `| ${GN[r.gas]} | ${r.col === 'cand' ? '候補' : r.col === 'main' ? '主の列(近づけない距離は定数・引き合い入り)' : '与えられた値(文献の値・未照合)'} | ${r.col === 'cand' ? sName(r.s) : '—'} | ${r.col === 'given' ? '約 ' + r.slope : f3(r.slope) + ' ± ' + fe(r.slopeErr, 3)} | ${r.col === 'given' ? '約 ' + r.eta300 : f2(r.eta300) + ' ± ' + f2(r.eta300err)} | ${r.col === 'given' ? '約 ' + r.B300 : f1(r.B300) + (r.B300err ? ' ± ' + f1(r.B300err) : '')} |`)).join('\n')
    + `\n\n${PM.eta}。押しの外れ ÷ 密度の ± は表 B と同じ。標本の数: 粘性 ヘリウム ${D.sampV.M.nS}・水素 ${D.sampV.H.nS}(種 ${D.sampV.H.seed})。水素の指数は ${D.sH.map(sName).join('・')} の 3 つ(残り 4 つは${REC})。`;
  return T;
}

/** 探索の走行の記録の表(記録 R から —— 一部は正本 J の 2 つの粒の式と並べる) */
export function recTablesOf(J, R) {
  const T = {}, rows = R.rows, one = (q) => rows.filter((r) => r.qty === q);
  const mouth = (r) => '`' + r.mouth.split(' ')[0] + '` の ' + r.mouth.split(' ')[2];
  const twoAt = (gas, m) => { const q = J.B.find((r) => r.gas === gas && r.tag === 'tb' && r.mult === m); return q ? `${f3(q.B)} ± ${f3(q.err)}` : '—(器の表に無い温度)'; };
  T.recBox = ['| 気体 | 基準の温度の倍 | 箱の押しの外れ ÷ 密度(器の単位) | 幅 | 種ごと | 2 つの粒の式(器 —— 候補・名目の温度) | 置き方 | 口 |', '|---|---|---|---|---|---|---|---|']
    .concat(one('boxB').map((r) => `| ${GN[r.gas]} | ${r.tbMult} | ${f3(r.value)} | ± ${f3(r.width)} | ${r.perSeed.map(f3).join('・')} | ${twoAt(r.gas, r.tbMult)} | 粒 ${r.N}・密度 ${r.n.join('・')}・種 ${r.seeds.join('・')}・步 ${r.steps} | ${mouth(r)} |`)).join('\n') + '\n\n' + PM.box + '。箱の B は、種ごとに、密度 5 点の (Z − 1) ÷ n の直線の切片(箱の窓の温度で読む)。';
  T.recRatio = ['| 量 | 当てた温度(基準の温度の倍) | 箱の値 | 幅 | 種ごと | 当て方 |', '|---|---|---|---|---|---|']
    .concat(one('bRatio').map((r) => `| b の比(水素 ÷ ヘリウム) | ${r.tbMult.join('・')} | ${f3(r.value)} | ± ${f3(r.width)} | ${r.perSeed.map(f3).join('・')} | ${r.fitHow} |`))
    .concat(one('aRatio').map((r) => `| a の比 | ${r.tbMult.join('・')} | ${f2(r.value)} | ± ${f2(r.width)} | ${r.perSeed.map(f2).join('・')} | ${r.fitHow} |`)).join('\n') + '\n\n幅は種ごとの比の散りの半分。比べ: 表 ab の 2 つの粒の式の比は、名目の温度で当てた別の量(当てる温度が違う —— 表 ab と箱の比を同じ量として並べない)。';
  const ra = one('rotTransAll')[0];
  T.recMark = ['| 量 | 温度 | 値 | ± または範囲 | 線 |', '|---|---|---|---|---|']
    .concat(one('rotTrans').map((r) => `| 水素の回転 ÷ 並進 | 基準の温度の ${r.tbMult} 倍 | ${f3(r.value)} | 本ごとの散りの半分 ${f3(r.width)} | 2/3 |`))
    .concat([`| 水素の回転 ÷ 並進(60 本の全部) | 0.5・1・2・4 倍 | ${f3(ra.value)} | ± ${f3(ra.width)}(${ra.nRuns} 本の平均の標準誤差)・本の範囲 ${f2(ra.min)}〜${f2(ra.max)} | 2/3 |`])
    .concat(one('cv').map((r) => `| 比熱(体積一定・1 つあたり)${GN[r.gas]} | 密度 ${r.nOne}・0.5→1→2→4 倍の 3 区切り | — | 範囲 ${f2(r.min)}〜${f2(r.max)} | ${r.gas === 'H2' ? '5/2' : '3/2'} |`)).join('\n') + '\n\n比熱は、1 つあたりの全エネルギーの、隣の温度の差 ÷ 箱の窓の温度の差(± を付けず範囲で書く)。';
  T.recWall = ['| 気体 | 2 面の温度(始めの温度の倍) | 種 | 気体の温度 ÷ 始めの温度 | 回転 ÷ 並進 | 壁で覚えた σ(左・右) | 壁の押し ÷ 中の押し(中の密度で・覚えた σ で幅を引いた密度で) | 口 |', '|---|---|---|---|---|---|---|---|']
    .concat(one('wall').map((r) => `| ${GN[r.gas]} | ${r.twMult.join('・')} | ${r.k} | ${f3(r.value)} | ${r.ratio === null ? '—' : f3(r.ratio)} | ${r.sigW.map(f3).join('・')} | ${f3(r.ratioMid)}・${f3(r.ratioEff)} | ${mouth(r)} |`)).join('\n');
  T.recRoom = ['| 気体 | 種 | 步 | 温度 濃(0.04)・薄(0.01) | 温度の比(濃 ÷ 薄) | −(位置のエネルギー) ÷ (数 × 密度) 濃・薄 | 口 |', '|---|---|---|---|---|---|---|']
    .concat(one('room').map((r) => `| ${GN[r.gas]} | ${r.k} | ${r.steps} | ${f3(r.side[0].T)}・${f3(r.side[1].T)} | ${f3(r.value)} | ${f3(r.side[0].UoverNn)}・${f3(r.side[1].UoverNn)} | ${mouth(r)} |`)).join('\n');
  T.recMix = ['| 量 | 違う種の対の σ の形 | 値 | 幅 | 種ごと | 置き方 |', '|---|---|---|---|---|---|']
    .concat(one('mixTratio').map((r) => `| 水素の並進の温度 ÷ ヘリウムの温度 | ${r.args.cross === 'rule' ? '決まりから出す形' : '足し算の平均の形'} | ${f3(r.value)} | — | 種 ${r.seeds[0]} | 粒 ${r.N.join(' + ')}・密度 ${r.n}・${f1(r.TK)} K・步 ${r.steps} |`))
    .concat(one('BHM').map((r) => `| 違う種の対の項 B_HM(器の単位) | ${r.cross === 'rule' ? '決まりから出す形' : '足し算の平均の形'} | ${f2(r.value)}(${f1(r.valueCm3)} cm³/mol) | ± ${f2(r.width)} | ${r.perSeed.map(f2).join('・')} | 粒 ${r.N.join(' + ')}・密度 ${r.n.join('・')}・${f1(r.TK)} K・種 ${r.seeds.join('・')}・覚えた σ_HM ${f3(r.sigHM)} |`)).join('\n')
    + '\n\nB_HM = 2 B_混 − (B_HH + B_MM) ÷ 2(数の割合 1/2 —— 同じ種の対は 2 つの粒の式)。幅は種 2 本の散りの半分。**2 つの形の差は ' + (() => { const a = one('BHM'); return f2(a[0].value - a[1].value); })() + '(器の単位)—— どちらが実在に近いかは、測った値が要る。**';
  T.recEta = ['| 形 | 温度 | 箱の粘性(器の単位) | 幅 | 種ごと | 2 つの粒の式(器) | 口 |', '|---|---|---|---|---|---|---|']
    .concat(one('boxEta').map((r) => `| ${GN[r.gas]} ${r.rule === 'const' ? '硬い球(σ 1・引き合い 0)' : `候補 指数 ${sName(r.s)}${r.eps === 0 ? '・引き合い 0' : ''}`} | ${r.rule === 'const' ? '器 ' + r.args.T : '基準の温度の ' + r.tbMult + ' 倍'} | ${f3(r.value)} | ± ${f3(r.width)} | ${r.perSeed.map(f3).join('・')} | ${r.rule === 'const' ? f4(r.ref.eta1) + '(密度の補正の形を掛けて ' + f4(r.ref.etaE) + ')' : f4(r.ref.kin) + '(覚えた σ で密度の補正の形を掛けて ' + f4(r.ref.kinE) + ')'} | ${mouth(r)} |`))
    .concat(one('boxEtaRatio4').map((r) => `| ヘリウム 候補 指数 ${sName(r.s)}: 4 倍 ÷ 1 倍 | — | ${f2(r.value)}(種 ${r.nSeeds.join('・')} 本の平均の比) | — | — | ${f2(r.kinRatio)} | ${mouth(r)} |`)).join('\n') + '\n\n' + PM.box + '。密度の補正の形は、硬い球の形(物理化学の側の形)を、覚えた σ の平均で置いた読み。';
  T.recCm = ['| 量(否定の結果の列 —— 近づく速さを重心どうしの速さで測る形) | 値 | ± または幅 | 種ごと・範囲 | 置き方 |', '|---|---|---|---|---|']
    .concat(one('bRatioCm').map((r) => `| 箱の b の比(1・2・4 倍) | ${f3(r.value)} | 幅 ${f3(r.width)} | ${r.perSeed.map(f3).join('・')} | ${r.fitHow} |`))
    .concat(one('aRatioCm').map((r) => `| 箱の a の比(1・2・4 倍) | ${f2(r.value)} | 幅 ${f2(r.width)} | ${r.perSeed.map(f2).join('・')} | 同上 |`))
    .concat(one('rotTransCm').map((r) => `| 水素の回転 ÷ 並進(基準の温度の ${r.tbMult} 倍) | ${f3(r.value)} | 本ごとの散りの半分 ${r.width === null ? '—' : f3(r.width)} | — | 粒 ${r.N}・密度 5 点・種 3 |`))
    .concat(one('rotTransRT').map((r) => `| 回転 ÷ 並進(引き合い 0・結びの長さ ${r.d}・${r.rule === 'cm' ? '重心の速さで測る形' : '対の全エネルギーで測る形'}) | ${f3(r.value)} | ± ${f3(r.width)}(${r.nRuns} 本の平均の標準誤差) | 本の範囲 ${f2(r.min)}〜${f2(r.max)} | 粒 ${r.N}・密度 ${r.n.join('・')}・種 ${r.seeds.join('・')} |`)).join('\n')
    + '\n\n重心の速さで測る形の水素の箱は、近づけない距離の強さを、その形で別に解いた値(A_H ' + f3(one('bRatioCm')[0].args.A) + ')で回した —— 置く数は同じ 2 つ。';
  const hEta = one('eta').filter((r) => r.gas === 'H2' && r.col === 'cand'), hB = one('B2').filter((r) => r.gas === 'H2' && r.TK === 300);
  T.recReduced = ['| 指数(水素) | 粘性の温度への依り方 | 粘性 300 K(μPa·s) | 押しの外れ ÷ 密度 300 K(cm³/mol) | 標本 |', '|---|---|---|---|---|']
    .concat(hEta.map((r) => { const b = hB.find((q) => Math.abs(q.s - r.s) < 1e-12), p = r.pts.find((q) => q.TK === 300); return `| ${sName(r.s)} | ${f3(r.value)} ± ${f3(r.width)} | ${f2(p.eta)} ± ${f2(p.err)} | ${b ? f1(b.value) + ' ± ' + f1(b.width) : '—'} | 粘性 ${r.nS}・B ${b ? b.nS + '(束 ' + b.nSb + ')' : '—'}・種 ${r.seeds[0]}・${b ? b.seeds[0] : ''} |`; })).join('\n') + '\n\n' + PM.eta + '(探索の標本の数)。';
  T.recLowBoyle = ['| 気体 | 量 | 値 | ± | 主の列 | 標本 |', '|---|---|---|---|---|---|']
    .concat(one('B2low').map((r) => `| ${GN[r.gas]} | 押しの外れ ÷ 密度・基準の温度の ${r.tbMult} 倍(${f1(r.TK)} K) | ${f1(r.value)} cm³/mol | ± ${f1(r.width)} | ${f1(r.main)} | ${r.nS}(束 ${r.nSb})・種 ${r.seeds[0]} |`))
    .concat(one('boyle').map((r) => `| ${GN[r.gas]} | 押しが理想と同じになる温度(2 つの粒の式の二分) | ${f2(r.value)} K | ± ${f2(r.width)} | ${f2(r.main)} K | ${r.nS}(束 ${r.nSb})・種 ${r.seeds[0]} |`)).join('\n') + '\n\n押しの外れ ÷ 密度の ± は表 B と同じ定義。' + PM.boyle + '。';
  return T;
}

/** 合わせに使った数/使っていない数(1 枚) */
export function usedTable(J, R) {
  const one = (q) => R.rows.filter((r) => r.qty === q), at = (g, TK) => J.B.find((r) => r.gas === g && r.tag === 'K' && Math.abs(r.TK - TK) < 1e-9), b124 = one('bRatio').find((r) => r.range === 'tb124'), a124 = one('aRatio').find((r) => r.range === 'tb124'), ra = one('rotTransAll')[0];
  const bz = (g) => one('boyle').find((r) => r.gas === g), z = J.pure.scenes;
  return ['| 数 | 与えられた値(文献の値・未照合)か線 | 主の列 | 候補(指数 1/2) | 合わせに使ったか | 独立な見方か |', '|---|---|---|---|---|---|',
    `| 決まりの強さ \`kappa\` | — | — | ${f4(J.fit.kappa)} | 使った(ヘリウムの T_B の 1 点) | — |`,
    `| 原子ごとのスピンの半径の比 ρ | — | (主の列の近づけない距離の比 ${f4(J.decl.main.sH)} とは別の量) | ${f4(J.fit.rho)} | 使った(水素の T_B の 1 点) | — |`,
    `| 押しの外れ ÷ 密度 300 K(cm³/mol) | 約 ${J.given.B300.He}・約 ${J.given.B300.H2} | ${f2(at('He', 300).BmainCm3)}・${f2(at('H2', 300).BmainCm3)} | ${f2(at('He', 300).Bcm3)}・${f2(at('H2', 300).Bcm3)} | 使っていない | 温度ごとの B の 1 行(表 B の行どうしは同じ置く数から出る) |`,
    `| 箱の b の比(1・2・4 倍 —— ${RECS}) | ${f4(J.ab.given.bRatio)} | — | ${f3(b124.value)}(幅 ${f3(b124.width)}) | 使っていない | b の比と a の比は独立でない(下の注) |`,
    `| 箱の a の比(同上) | ${f3(J.ab.given.aRatio)} | — | ${f2(a124.value)}(幅 ${f2(a124.width)}) | 使っていない | b の比に連れる所が在る |`,
    `| 押しが理想と同じになる温度(K —— ${RECS}) | 約 ${J.given.boyleK.He}・約 ${J.given.boyleK.H2} | ${f2(bz('He').main)}・${f2(bz('H2').main)} | ${f2(bz('He').value)}・${f2(bz('H2').value)} | 使っていない | a ÷ b に当たる量 —— b の比・a の比と独立でない |`,
    `| 水素の回転 ÷ 並進(箱) | 線 2/3 | — | ${f3(ra.value)} ± ${f3(ra.width)} | 使っていない | 独立(押しの外れでなく、エネルギーの分け方を見る) |`,
    `| 時を逆にする試験(孤立の対) | 戻る(外れ 0) | — | 外れ ${e2(z.z4.maxFree)}・束 ${e2(z.z4.maxBound)} | 使っていない | 独立(決まりの形そのものを見る —— 数の大きさを見ない) |`,
    `| 粘性 300 K(μPa·s)・その温度への依り方 | 約 ${J.given.eta300.He}・約 ${J.given.eta300.H2}/約 ${J.given.etaSlope.He}・約 ${J.given.etaSlope.H2} | 表 s | 表 s | 使っていない | 独立(押しの外れと別の量 —— 同じ σ の決まりから出る) |`].join('\n')
    + '\n\n**注(独立でない所)**: 押しが理想と同じになる温度は a ÷ b に当たる量なので、b の比が線に近ければ、a の比も、ある程度は連れて近づく —— b の比と a の比を、独立な 2 つの証拠として数えない。互いに独立な見方は、(i) b の比(または a の比と、押しが理想と同じになる温度の組のどれか 1 つ)・(ii) 回転 ÷ 並進・(iii) 時を逆にする試験・(iv) 粘性。';
}

/** ノブの表(6 列) */
export const KNOB_ROWS = Object.freeze([
  ['スピンの速さの温度への依り方の指数 s', '「スピンのエネルギーが温度に比例」(1/2)のほかの依り方を並べる(候補の表)', '1/2(主)・格子 7 つ(1/2〜1/4)', '粘性の温度への依り方・300 K の押しの外れ ÷ 密度と粘性(表 s)', '基準の温度の数(どの指数も同じ σ —— 零試験 z2)', '候補'],
  ['近づく速さの測り方', '出会いの入りと出で同じ近づけない距離に成る形を選ぶ(時を逆にする試験)', '対の全エネルギー(主)・重心どうしの速さ(否定の結果の列)', '時を逆にする試験・回転 ÷ 並進・箱の b の比', 'ヘリウムどうし・引き合い 0 の箱(2 つの形が同じ —— 零試験 z9)', '候補'],
  ['違う種の対の近づけない距離の形', '混ぜた箱の違う種の対', '決まりから出す形・足し算の平均の形', '違う種の対の項 B_HM', '水素とヘリウムの温度の比(どちらも 1 の近く)', '候補'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|'].concat(KNOB_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
}

/** 数の文(正本と記録から) */
export function factsOf(J, R) {
  const F = {}, one = (q) => R.rows.filter((r) => r.qty === q), at = (g, TK) => J.B.find((r) => r.gas === g && r.tag === 'K' && Math.abs(r.TK - TK) < 1e-9), atm = (g, m) => J.B.find((r) => r.gas === g && r.tag === 'tb' && r.mult === m);
  const hi = (g) => J.B.filter((r) => r.gas === g && (r.tag === 'K' || r.mult >= 1)).map((r) => r.diffCm3), lo = (g) => J.B.filter((r) => r.gas === g && r.tag === 'tb' && r.mult <= 0.5).map((r) => r.diffCm3);
  F.B = `置く数 2 つで、主の列の表との差(候補 − 主・cm³/mol)は、基準の温度の 1 倍以上と 100〜500 K で、ヘリウム ${rng(hi('He'), f2)}・水素 ${rng(hi('H2'), f2)}(標本の誤差 ヘリウム ± ${f2(at('He', 300).errCm3)}・水素 ± ${f2(at('H2', 300).errCm3)} —— 300 K)。合わない所は低い温度: 基準の温度の 0.3〜0.5 倍で、ヘリウム ${rng(lo('He'), f1)}(標本の誤差 ± ${f1(atm('He', 0.3).errCm3)})・水素 ${rng(lo('H2'), f1)}(± ${f1(atm('H2', 0.3).errCm3)})。300 K で 候補 ヘリウム ${f1(at('He', 300).Bcm3)}・水素 ${f1(at('H2', 300).Bcm3)}(主の列 ${f1(at('He', 300).BmainCm3)}・${f1(at('H2', 300).BmainCm3)})。`;
  F.ab = `表 ab(2 つの粒の式・基準の温度の 0.5〜3 倍の 6 点): 候補の b の比 ${f3(J.ab.cand.bRatio)} ± ${f3(J.ab.cand.bRatioErr)}・a の比 ${f2(J.ab.cand.aRatio)} ± ${f2(J.ab.cand.aRatioErr)}(主の列 ${f3(J.ab.main.bRatio)}・${f2(J.ab.main.aRatio)}・与えられた値の比 ${f3(J.ab.given.bRatio)}・${f2(J.ab.given.aRatio)})。`;
  const b = one('bRatio').find((r) => r.range === 'tb124'), a = one('aRatio').find((r) => r.range === 'tb124'), bc = one('bRatioCm')[0], ra = one('rotTransAll')[0];
  F.rec = `${REC}の箱(粒 108・密度 5 点・種 3 本 —— 基準の温度の 1・2・4 倍を、種ごとの窓の温度で 1/T の直線に): b の比 ${f3(b.value)}(種ごと ${b.perSeed.map(f3).join('・')})・a の比 ${f2(a.value)}(${a.perSeed.map(f2).join('・')})。重心の速さで測る形の箱は b の比 ${f3(bc.value)}(${bc.perSeed.map(f3).join('・')})。回転 ÷ 並進 ${f3(ra.value)} ± ${f3(ra.width)}(${ra.nRuns} 本の平均の標準誤差)。器が数え直した数ではない。`;
  const s = (g, x) => J.s.find((r) => r.gas === g && r.col === 'cand' && r.s === x), m = (g) => J.s.find((r) => r.gas === g && r.col === 'main');
  F.s = `表 s(候補の表): 指数 1/2 で、粘性の温度への依り方 ヘリウム ${f3(s('He', 0.5).slope)}・水素 ${f3(s('H2', 0.5).slope)}(与えられた値 約 ${J.given.etaSlope.He}・約 ${J.given.etaSlope.H2})・粘性 300 K ${f1(s('He', 0.5).eta300)}・${f1(s('H2', 0.5).eta300)} μPa·s(約 ${J.given.eta300.He}・約 ${J.given.eta300.H2}・主の列 ${f1(m('He').eta300)}・${f1(m('H2').eta300)})。指数 0.35 で、依り方 ${f3(s('He', 0.35).slope)}・${f3(s('H2', 0.35).slope)}・300 K の押しの外れ ÷ 密度 ${f1(s('He', 0.35).B300)}・${f1(s('H2', 0.35).B300)} cm³/mol(約 ${J.given.B300.He}・約 ${J.given.B300.H2})。**1 つの指数では、3 つの見る所(依り方・粘性・押しの外れ)は揃わない** —— 数を並べるだけで、指数は選ばない(主の形は 1/2 のまま)。`;
  F.rev = `時を逆にする試験: 対の全エネルギーで測る形は、散る対 36 組の外れの最大 ${e2(J.pure.scenes.z4.maxFree)}・束ねられた対 6 組 ${e2(J.pure.scenes.z4.maxBound)}。重心どうしの速さで測る形は、水素を含む対 12 組で ${f3(J.pure.scenes.z5.minWithH)}〜${f2(J.pure.scenes.z5.maxWithH)}(戻らない —— 否定の結果の列)。`;
  return F;
}

/** 表 6g(PAPER_PLAN の論文 5 —— 正本と記録から) */
export function table6g(J, R) {
  const one = (q) => R.rows.filter((r) => r.qty === q), at = (g, TK) => J.B.find((r) => r.gas === g && r.tag === 'K' && Math.abs(r.TK - TK) < 1e-9), atm = (g, m) => J.B.find((r) => r.gas === g && r.tag === 'tb' && r.mult === m);
  const b = one('bRatio').find((r) => r.range === 'tb124'), a = one('aRatio').find((r) => r.range === 'tb124'), bc = one('bRatioCm')[0], ra = one('rotTransAll')[0], s = (g, x) => J.s.find((r) => r.gas === g && r.col === 'cand' && r.s === x);
  return ['| 量 | 候補(対の全エネルギーで測る形・指数 1/2) | 主の列 | 与えられた値(文献の値・未照合)か線 | 合わせに使ったか |', '|---|---|---|---|---|',
    `| 置く数(決まりの強さ・原子ごとのスピンの半径の比) | ${f4(J.fit.kappa)}・${f4(J.fit.rho)} ± ${f4(J.fit.rhoErr)} | (主の列の近づけない距離の比 ${f4(J.decl.main.sH)} —— 別の量) | — | 使った(各気体の T_B の 1 点) |`,
    `| 押しの外れ ÷ 密度 300 K ヘリウム・水素(cm³/mol) | ${f1(at('He', 300).Bcm3)} ± ${f1(at('He', 300).errCm3)}・${f1(at('H2', 300).Bcm3)} ± ${f1(at('H2', 300).errCm3)} | ${f1(at('He', 300).BmainCm3)}・${f1(at('H2', 300).BmainCm3)} | 約 ${J.given.B300.He}・約 ${J.given.B300.H2} | 使っていない |`,
    `| 押しの外れ ÷ 密度 基準の温度の 0.3 倍(cm³/mol) | ${f1(atm('He', 0.3).Bcm3)}・${f1(atm('H2', 0.3).Bcm3)} | ${f1(atm('He', 0.3).BmainCm3)}・${f1(atm('H2', 0.3).BmainCm3)} | — | 使っていない |`,
    `| 箱の b の比・a の比(${RECS}・種 3) | ${f3(b.value)}・${f2(a.value)} | — | ${f3(J.ab.given.bRatio)}・${f2(J.ab.given.aRatio)} | 使っていない(2 つは独立でない) |`,
    `| 水素の回転 ÷ 並進(箱) | ${f3(ra.value)} ± ${f3(ra.width)} | — | 線 2/3 | 使っていない |`,
    `| 時を逆にする試験(外れの最大) | ${e2(J.pure.scenes.z4.maxFree)} | — | 0 | 使っていない |`,
    `| 否定の結果の列: 重心の速さで測る形 | 戻らない(${f3(J.pure.scenes.z5.minWithH)}〜${f2(J.pure.scenes.z5.maxWithH)})・箱の b の比 ${f3(bc.value)} | — | — | 使っていない |`,
    `| 粘性 300 K(μPa·s・指数 1/2) | ${f1(s('He', 0.5).eta300)}・${f1(s('H2', 0.5).eta300)} | — | 約 ${J.given.eta300.He}・約 ${J.given.eta300.H2} | 使っていない |`].join('\n');
}
