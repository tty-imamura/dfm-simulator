// 第359便a(統括の検証項目 R529): 気体の圧力 —— ファンデルワールスの式の線と主の列の文書の lib。原文・表・数の文・表 6f を、正本と探索の走行の記録から作る(import しない・ファイルを読まない)。
export const DOC_VERSION = 'w359a-gaslinedoc-1';

/** 原文(言葉を変えずに引く —— 探索の lib tests/lib-w358an-vdw.mjs・tests/lib-w358ap-r6.mjs の頭の注に在る字から写した) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の文(2026-11-27)', '「ファンデルワールスの状態方程式」に合わせる検証をする']),
  Object.freeze(['原仮定者の文(2026-11-27)', '単原子のヘリウムHeと、二原子分子の水素H_2のフィットが目標']),
  Object.freeze(['原仮定者の回答(2026-11-27)', '推奨。計算が合えば良い']),
]);
export const READINGS = Object.freeze([
  '近づけない距離の大きさと引き合いは、物理化学の形(決まった大きさの球 + 引き合い)のまま置く。本節の列は、その形そのもの —— 仮説に固有の所(近づけない距離が、スピンと近づく速さで決まる形)は本節では扱わない',
  '的は、ファンデルワールスの状態方程式の線 B = b − a ÷ (R T)(与えられた a・b —— 文献の値・未照合)。押しの外れ ÷ 密度を、2 つの粒の式で、温度ごとに並べて、式の線との差を数で書く',
  'ヘリウム = 単原子(質量 4 の点)・水素 = 長さを固定した一対(質量 1 の粒 2 つ)。合わせに使う数は 4 つ(ヘリウムの b・a と、水素の b の比・a の比)',
  '物差しは「計算の数」。合わせに使った 4 つの数で合うのは当たり前なので、使っていない数の行を分けて書く',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}

const nz = (t) => (/^-0\.0+$/.test(t) ? t.slice(1) : t);   // 丸めた -0 は 0 と書く
const f5 = (x) => (x === null || x === undefined) ? '—' : nz(x.toFixed(5));
const f1 = (x) => (x === null || x === undefined) ? '—' : nz(x.toFixed(1));
const f2 = (x) => (x === null || x === undefined) ? '—' : nz(x.toFixed(2));
const f3 = (x) => (x === null || x === undefined) ? '—' : nz(x.toFixed(3));
const f4 = (x) => (x === null || x === undefined) ? '—' : nz(x.toFixed(4));
const sg = (x, f) => (x >= 0 ? '+' : '') + f(x);
const GN = Object.freeze({ He: 'ヘリウム', H2: '水素' });
const rng = (v, f) => { const a = Math.min(...v), b = Math.max(...v); return f(a) === f(b) ? f(a) : f(a) + '〜' + f(b); };
const mean = (v) => v.reduce((s, x) => s + x, 0) / v.length;
const fitBA = (Ts, Bs) => { const x = Ts.map((t) => 1 / t), n = x.length, mx = mean(x), my = mean(Bs); let p = 0, q = 0; for (let i = 0; i < n; i++) { p += (x[i] - mx) * (Bs[i] - my); q += (x[i] - mx) ** 2; } return { b: my - (p / q) * mx, a: -(p / q) }; };

/** 表(正本 J から) */
export function tablesOf(J) {
  const T = {}, U = J.units, G = J.given, D = J.decl;
  T.units = ['| 量 | 値 | 出どころ |', '|---|---|---|',
    `| ヘリウムの a・b | ${G.He.a} L²·bar/mol²・${G.He.b} L/mol | 与えられた値(文献の値・未照合)—— 合わせに使った |`,
    `| 水素の a・b | ${G.H2.a} L²·bar/mol²・${G.H2.b} L/mol | 与えられた値(文献の値・未照合)—— 比を合わせに使った |`,
    `| 式の線の比(水素 ÷ ヘリウム) | b ${f4(U.givenRatio.b)}・a ${f4(U.givenRatio.a)} | 与えられた値から |`,
    `| ヘリウムの 2 つの粒の式を 1/T の直線に当てた b・a(器の単位) | ${f4(U.bM)}・${f4(U.aM)} | 当てる温度: B = 0 の温度 ${f4(U.TBM)} の 0.5〜4 倍を、温度の逆数で等間隔の 8 点 |`,
    `| 長さの単位 ℓ | ${f4(U.ell)} Å | ℓ³ = ヘリウムの b ÷ (N_A b_M) |`,
    `| 温度の単位 τ | ${f4(U.tau)} K | τ = (a ÷ (R b))_ヘリウム ÷ (a_M ÷ b_M) |`,
    `| 体積の単位 ℓ³ N_A | ${f4(U.vol)} cm³/mol | — |`,
    `| 近づけない距離 | ヘリウム ${f3(U.sigHeA)} Å(器 1)・水素の原子 ${f3(U.sigHA)} Å(器 ${f4(D.sigH)}) | 水素の比は合わせに使った |`,
    `| 引き合いの強さ ε(ε ÷ r² の形) | ヘリウム ${f3(U.epsMK)} K(器 ${D.epsM})・水素 ${f3(U.epsHK)} K(比 ${f4(D.epsRatio)}) | 水素の比は合わせに使った |`,
    `| 水素の結びの長さ | 0.740 Å = 器 ${f5(D.dH)}(結びの長さ ÷ 近づけない距離 ${f3(U.dOverSigH)}) | 与えられた値(文献の値・未照合)—— 入力として固めた(合わせに使っていない) |`,
    `| 引き合いの届く長さ r_c | ${f2(U.rcA)} Å(器 ${D.rc}) | 定数(宣言) |`].join('\n');
  T.B = ['| 気体 | 温度(基準の温度の倍 / K) | 器の温度 | 2 つの粒の式(器の単位) | 標本の誤差 | 押しの外れ ÷ 密度(cm³/mol) | 式の線(cm³/mol) | 差 | 引き合いを外した値(器の単位) |', '|---|---|---|---|---|---|---|---|---|']
    .concat(J.B.map((r) => `| ${GN[r.gas]} | ${r.tag === 'tb' ? r.mult + ' 倍(' + f1(r.TK) + ' K)' : r.TK + ' K'} | ${f3(r.Tdev)} | ${f4(r.B)} | ${r.err === null ? '—' : '± ' + f4(r.err)} | ${f2(r.Bcm3)} | ${f2(r.line)} | ${sg(r.diff, f2)} | ${f4(r.B0)} |`)).join('\n');
  const nmAb = (r) => ({ main: '主(0.5〜4 倍)', lo: '比べ(0.3〜3 倍)', hi: '比べ(1〜4 倍)', three: '比べ(1・2・4 倍の 3 点 —— 記録の箱の温度)' })[r.name];
  T.ab = ['| 当て方 | 向きの組 | ヘリウム b・a | 水素 b・a | b の比 | a の比 | 式の線の比との差(b・a) |', '|---|---|---|---|---|---|---|']
    .concat(J.ab.rows.map((r) => `| ${nmAb(r)} | ${r.tab === 'solve' ? '合わせに使った組' : '表に使う組'} | ${f4(r.bM)}・${f4(r.aM)} | ${f4(r.bH)}・${f4(r.aH)} | ${f4(r.bRatio)} | ${f4(r.aRatio)} | ${sg(r.dB, f4)}・${sg(r.dA, f4)} |`))
    .concat([`| 主・向きの組の半分ずつ(標本の誤差の目安) | 合わせに使った組 | — | — | ${J.ab.halves.map((h) => f4(h.bRatio)).join('・')} | ${J.ab.halves.map((h) => f4(h.aRatio)).join('・')} | — |`]).join('\n');
  T.boyle = ['| 気体 | 押しが理想と同じになる温度(2 つの粒の式の根・表に使う組) | 合わせの点の名目の温度(当てる温度の物差し・合わせに使った組の根) | 式の線 a ÷ (R b) | 差(押しが理想と同じになる温度 − 式の線) | 入れ替わる温度 | 入れ替わる ÷ 押しが理想と同じ |', '|---|---|---|---|---|---|---|']
    .concat(J.boyle.map((r) => `| ${GN[r.gas]} | ${f2(r.boyleK)} K(器 ${f4(r.boyleDev)}) | ${f2(r.nominalK)} K(器 ${f5(r.nominalDev)}) | ${f2(r.lineK)} K | ${sg(r.dK, f2)} K | ${f1(r.invK)} K | ${f3(r.invRatio)} |`)).join('\n');
  return T;
}


/** 探索の走行の記録の表(記録 R と正本 J から) */
export function recTablesOf(J, R) {
  const T = {}, rows = R.rows;
  const runOf = (r) => `粒 ${Array.isArray(r.N) ? r.N.join(' + ') : r.N}・密度 ${r.n.join('・')}・種 ${r.seeds.join('・')}・步 ${r.steps}・刻み ${f5(r.dt)}`;
  const fB = (gas, T0) => J.recPts.find((q) => q.gas === gas && Math.abs(q.T0 - T0) < 1e-9);
  const Bs = rows.filter((r) => r.qty === 'B');
  T.recB = ['| 気体 | 名目の温度 | 刻み | 箱の押しの外れ ÷ 密度(器の単位) | 幅(種の散りの半分) | 2 つの粒の式(同じ名目の温度) | 差(箱 − 式) | 置き方 | 口 |', '|---|---|---|---|---|---|---|---|---|']
    .concat(Bs.map((r) => { const T0 = r.gas === 'H2' ? r.args.tbMult * r.args.TB : r.args.T0, q = fB(r.gas, T0);
      return `| ${GN[r.gas]} | ${r.gas === 'H2' ? r.args.tbMult + ' 倍' : '器 ' + r.args.T0} | ${r.hf === 1 ? 'h' : 'h/2'} | ${f3(r.value)} | ± ${f3(r.width)} | ${f3(q.B)}${q.err === null ? '' : ' ± ' + f3(q.err)} | ${sg(r.value - q.B, f3)} | ${runOf(r)} | \`${r.mouth.split(' ')[0]}\` の ${r.mouth.split(' ').pop()} |`; })).join('\n');
  const one = (qty) => rows.filter((r) => r.qty === qty);
  T.recMark = ['| 量 | 名目の温度(水素 —— 基準の温度の倍) | 箱の値 | 幅 | 種と密度の全部の範囲 | 線 |', '|---|---|---|---|---|---|']
    .concat(one('rotTrans').map((r) => `| 回転 ÷ 並進 | ${r.args.tbMult} 倍 | ${f3(r.value)} | ± ${f3(r.width)} | ${f3(r.min)}〜${f3(r.max)} | 2/3 |`))
    .concat(one('TwinOverT0').map((r) => `| 箱の温度 ÷ 置いた温度 | ${r.args.tbMult} 倍 | ${f3(r.value)} | ± ${f3(r.width)} | ${f3(r.min)}〜${f3(r.max)} | 1 |`)).join('\n');
  // 比熱(体積一定・1 つあたり): 隣の温度の Em の差 ÷ 箱の温度の差(密度ごと)
  const cvOf = (gas, keyOf) => { const E = rows.filter((r) => r.qty === 'EmTwin' && r.gas === gas && r.hf === 1), ks = [...new Set(E.map(keyOf))].sort((a, b) => a - b), ns = [...new Set(E.map((r) => r.nOne))];
    const out = []; for (let i = 0; i + 1 < ks.length; i++) { const c = ns.map((n) => { const a = E.find((r) => keyOf(r) === ks[i] && r.nOne === n), b = E.find((r) => keyOf(r) === ks[i + 1] && r.nOne === n); return (b.value - a.value) / (b.Twin - a.Twin); }); out.push({ from: ks[i], to: ks[i + 1], c }); } return out; };
  const cvH = cvOf('H2', (r) => r.args.tbMult), cvM = cvOf('He', (r) => r.args.T0);
  T.recCv = ['| 気体 | 温度の区切り | 比熱(体積一定・1 つあたり —— 密度 5 点の範囲) | 線 |', '|---|---|---|---|']
    .concat(cvH.map((q) => `| 水素 | 基準の温度の ${q.from}→${q.to} 倍 | ${rng(q.c, f2)} | 5/2 |`))
    .concat(cvM.map((q) => `| ヘリウム | 器 ${q.from}→${q.to} | ${rng(q.c, f2)} | 3/2 |`)).join('\n');
  // 位置のエネルギー ÷ 密度 と a
  const ua = (gas, keyOf) => { const E = rows.filter((r) => r.qty === 'EmTwin' && r.gas === gas && r.hf === 1), ks = [...new Set(E.map(keyOf))].sort((a, b) => a - b);
    return ks.map((k) => { const q = E.filter((r) => keyOf(r) === k); return { k, v: q.map((r) => -r.Um / r.nOne), Tw: mean(q.map((r) => r.Twin)) }; }); };
  const uaH = ua('H2', (r) => r.args.tbMult), uaM = ua('He', (r) => r.args.T0);
  const bBox = (gas, keyOf, pts) => { const b = Bs.filter((r) => r.gas === gas && r.hf === 1); return fitBA(pts.map((p) => p.Tw), pts.map((p) => b.find((r) => keyOf(r) === p.k).value)); };
  const aH = bBox('H2', (r) => r.args.tbMult, uaH), aM = bBox('He', (r) => r.args.T0, uaM), th = J.ab.rows.find((r) => r.name === 'three');
  T.recUa = ['| 気体 | 名目の温度 | −(位置のエネルギー) ÷ (数 × 密度)(密度 5 点の範囲) | 箱の B を 1/T の直線に当てた a(同じ温度の組・箱の温度で) | 2 つの粒の式の a |', '|---|---|---|---|---|']
    .concat(uaH.map((p) => `| 水素 | ${p.k} 倍 | ${rng(p.v, f2)} | ${f2(aH.a)} | ${f2(th.aH)}(1・2・4 倍の 3 点) |`))
    .concat(uaM.map((p) => `| ヘリウム | 器 ${p.k} | ${rng(p.v, f3)} | ${f3(aM.a)} | ${f3(J.ab.rows.find((r) => r.name === 'main' && r.tab === 'solve').aM)}(主の範囲) |`)).join('\n');
  T.recRoom = ['| 気体 | 種 | 步 | 温度 濃(0.04)・薄(0.01) | 温度の比(濃 ÷ 薄) | 1 つあたりの並進の運動のエネルギー 濃・薄 | −(位置のエネルギー) ÷ (数 × 密度) 濃・薄 | 口 |', '|---|---|---|---|---|---|---|---|']
    .concat(one('room').map((r) => `| ${GN[r.gas]} | ${r.k} | ${r.steps} | ${f3(r.side[0].T)}・${f3(r.side[1].T)} | ${f3(r.value)} | ${f3(r.side[0].Etr)}・${f3(r.side[1].Etr)} | ${f3(r.side[0].UoverNn)}・${f3(r.side[1].UoverNn)} | \`${r.mouth.split(' ')[0]}\` の ${r.mouth.split(' ').pop()} |`)).join('\n');
  return T;
}

/** 合わせに使った数/使っていない数(1 枚) */
export function usedTable(J, R) {
  const at = (g, TK) => J.B.find((r) => r.gas === g && r.tag === 'K' && r.TK === TK), m = J.ab.rows.find((r) => r.name === 'main' && r.tab === 'solve'), bo = (g) => J.boyle.find((r) => r.gas === g);
  const rot = R.rows.filter((r) => r.qty === 'rotTrans').map((r) => r.value), tw = R.rows.filter((r) => r.qty === 'TwinOverT0').map((r) => r.value);
  return ['| 数 | 与えられた値(文献の値・未照合)か線 | 主の列 | 合わせに使ったか |', '|---|---|---|---|',
    `| ヘリウムの b | ${J.given.He.b} L/mol | b_M ${f4(J.units.bM)} → ℓ ${f4(J.units.ell)} Å | 使った(長さの単位) |`,
    `| ヘリウムの a(a ÷ b) | ${J.given.He.a}(a ÷ (R b) ${f2(J.units.TBHeK)} K) | τ ${f4(J.units.tau)} K | 使った(温度の単位) |`,
    `| 水素の b の比 | ${f4(J.given.H2.b / J.given.He.b)} | ${f4(m.bRatio)}(主の範囲) | 使った(近づけない距離の比) |`,
    `| 水素の a の比 | ${f4(J.given.H2.a / J.given.He.a)} | ${f4(m.aRatio)}(主の範囲) | 使った(引き合いの強さの比) |`,
    `| 水素の結びの長さ | 0.740 Å | 器 ${f5(J.decl.dH)} | 使っていない(入力として固めた) |`,
    `| 押しの外れ ÷ 密度 300 K(cm³/mol) | 式の線 ヘリウム ${f2(at('He', 300).line)}・水素 ${f2(at('H2', 300).line)} | ${f2(at('He', 300).Bcm3)}・${f2(at('H2', 300).Bcm3)} | 使っていない |`,
    `| 押しの外れ ÷ 密度 100 K(cm³/mol) | 式の線 ${f2(at('He', 100).line)}・${f2(at('H2', 100).line)} | ${f2(at('He', 100).Bcm3)}・${f2(at('H2', 100).Bcm3)} | 使っていない |`,
    `| 押しが理想と同じになる温度 | 式の線 ${f2(bo('He').lineK)} K・${f2(bo('H2').lineK)} K | ${f2(bo('He').boyleK)} K・${f2(bo('H2').boyleK)} K | 使っていない |`,
    `| 入れ替わる温度 ÷ 押しが理想と同じになる温度 | 式の線 2 | ${f3(bo('He').invRatio)}・${f3(bo('H2').invRatio)} | 使っていない |`,
    `| 水素の回転 ÷ 並進(箱 —— 探索の走行の記録) | 線 2/3 | ${rng(rot, f3)} | 使っていない |`,
    `| 水素の箱の温度 ÷ 置いた温度(探索の走行の記録) | 1 | ${rng(tw, f3)} | 使っていない |`,
    `| 押しの外れ ÷ 密度 300 K の実在の値 | 与えられた値 ヘリウム 約 ${J.given.real300.He}・水素 約 ${J.given.real300.H2} cm³/mol | (的にしていない —— 式の線との違いを書くためだけ) | 使っていない |`].join('\n');
}

/** ノブの表(6 列) */
export const KNOB_ROWS = Object.freeze([
  ['当てる温度の範囲(B = 0 の温度の倍)', 'a・b を 1/T の直線で読む(B は直線でない —— 範囲の宣言が要る)', '0.5〜4 倍の 8 点(0.3〜3・1〜4・1・2・4 の 3 点)', '水素の b・a と比(表 ab の 4 行の差)', 'ヘリウムの単位(範囲で 1% の内)', '候補'],
  ['向きの組(水素の 2 つの粒の式)', '水素の向きの平均を、決めた種の組で数える', '組 8000・R の区切り 320・種 5(合わせ)/区切り 480・種 2(表)', '水素の値の末尾の桁(標本の誤差 ± 0.005 の内)', 'ヘリウムの全部の値', '対照'],
  ['引き合いの届く長さ r_c', '引き合いの尾を有限に切る(物理化学の形の写し)', '器 4(振っていない)', '—(振っていない)', '—', '候補'],
]);
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|'].concat(KNOB_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
}

/** 数の文(正本と記録から) */
export function factsOf(J, R) {
  const F = {}, at = (g, TK) => J.B.find((r) => r.gas === g && r.tag === 'K' && r.TK === TK), m = J.ab.rows.find((r) => r.name === 'main' && r.tab === 'solve');
  const lo = J.ab.rows.find((r) => r.name === 'lo'), hi = J.ab.rows.find((r) => r.name === 'hi'), th = J.ab.rows.find((r) => r.name === 'three'), bo = (g) => J.boyle.find((r) => r.gas === g);
  const kRows = J.B.filter((r) => r.tag === 'K'), dHe = kRows.filter((r) => r.gas === 'He').map((r) => r.diff), dH = kRows.filter((r) => r.gas === 'H2').map((r) => r.diff);
  F.diff = `式の線との差(2 つの粒の式 − 式の線・cm³/mol): 300 K でヘリウム ${sg(at('He', 300).diff, f2)}・水素 ${sg(at('H2', 300).diff, f2)}。100・200・300・500 K の 4 点で、ヘリウム ${rng(dHe, f2)}・水素 ${rng(dH, f2)}(水素の標本の誤差は ± ${f2(at('H2', 300).errCm3)} cm³/mol)。`;
  F.ab = `当てた比: 主の範囲(B = 0 の温度の 0.5〜4 倍の 8 点)で b ${f4(m.bRatio)}・a ${f4(m.aRatio)}(式の線の比 ${f4(J.given.H2.b / J.given.He.b)}・${f4(J.given.H2.a / J.given.He.a)} —— 合わせに使った数なので、差は解き方の幅の内)。範囲を 0.3〜3 倍にすると ${f4(lo.bRatio)}・${f4(lo.aRatio)}、1〜4 倍にすると ${f4(hi.bRatio)}・${f4(hi.aRatio)}(主から b ${sg(lo.bRatio - m.bRatio, f4)}・${sg(hi.bRatio - m.bRatio, f4)}、a ${sg(lo.aRatio - m.aRatio, f4)}・${sg(hi.aRatio - m.aRatio, f4)})。1・2・4 倍の 3 点では ${f4(th.bRatio)}・${f4(th.aRatio)}。`;
  F.boyle = `押しが理想と同じになる温度(2 つの粒の式の根)は、ヘリウム ${f2(bo('He').boyleK)} K・水素 ${f2(bo('H2').boyleK)} K(式の線 ${f2(bo('He').lineK)} K・${f2(bo('H2').lineK)} K)。合わせの点の名目の温度(当てる温度の物差し —— 合わせに使った向きの組の根)は ${f2(bo('He').nominalK)} K・${f2(bo('H2').nominalK)} K —— 水素では、表に使う向きの組の根と ${f2(bo('H2').boyleK - bo('H2').nominalK)} K 違う別の量(向きの組の違い)。`;
  F.real = `与えられた実在の値(文献の値・未照合)は 300 K でヘリウム 約 ${J.given.real300.He}・水素 約 ${J.given.real300.H2} cm³/mol —— 式の線(${f2(at('He', 300).line)}・${f2(at('H2', 300).line)})そのものが、実在の値と場所によって大きく違う(ヘリウムで ${f1(at('He', 300).line - J.given.real300.He)}・水素で ${f1(at('H2', 300).line - J.given.real300.H2)})。この段の的は式の線。`;
  const rot = R.rows.filter((r) => r.qty === 'rotTrans').map((r) => r.value), hb = R.rows.filter((r) => r.qty === 'B' && r.gas === 'H2' && r.hf === 1);
  F.rec = `探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)の箱: 水素の押しの外れ ÷ 密度は、基準の温度の ${hb.map((r) => r.args.tbMult).join('・')} 倍で ${hb.map((r) => f2(r.value)).join('・')}(種の散りの半分 ${hb.map((r) => f2(r.width)).join('・')})・回転 ÷ 並進 ${rng(rot, f2)}(線 2/3)。器が数え直した数ではない。`;
  return F;
}

/** 表 6f(PAPER_PLAN の論文 5 —— 正本と記録から) */
export function table6f(J, R) {
  const at = (g, TK) => J.B.find((r) => r.gas === g && r.tag === 'K' && r.TK === TK), m = J.ab.rows.find((r) => r.name === 'main' && r.tab === 'solve'), bo = (g) => J.boyle.find((r) => r.gas === g);
  const rot = R.rows.filter((r) => r.qty === 'rotTrans').map((r) => r.value);
  return ['| 量 | ヘリウム(主の列) | 水素(主の列) | 式の線(与えられた a・b —— 文献の値・未照合) | 合わせに使ったか |', '|---|---|---|---|---|',
    `| b の比・a の比(主の範囲) | — | ${f4(m.bRatio)}・${f4(m.aRatio)} | ${f4(J.given.H2.b / J.given.He.b)}・${f4(J.given.H2.a / J.given.He.a)} | 使った |`,
    `| 押しの外れ ÷ 密度 300 K(cm³/mol) | ${f2(at('He', 300).Bcm3)} | ${f2(at('H2', 300).Bcm3)} | ${f2(at('He', 300).line)}・${f2(at('H2', 300).line)} | 使っていない |`,
    `| 押しの外れ ÷ 密度 100 K(cm³/mol) | ${f2(at('He', 100).Bcm3)} | ${f2(at('H2', 100).Bcm3)} | ${f2(at('He', 100).line)}・${f2(at('H2', 100).line)} | 使っていない |`,
    `| 押しが理想と同じになる温度 | ${f2(bo('He').boyleK)} K | ${f2(bo('H2').boyleK)} K | ${f2(bo('He').lineK)} K・${f2(bo('H2').lineK)} K | 使っていない |`,
    `| 水素の回転 ÷ 並進(探索の走行の記録 —— 粒 108・種 3) | — | ${rng(rot, f3)} | 線 2/3 | 使っていない |`].join('\n');
}
