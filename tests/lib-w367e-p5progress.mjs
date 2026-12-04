// 第367便e(統括の検証項目 R564・AI_SPEC §456): **論文 5 の熱と圧力: 検証の経過 —— 2D のエンジンに在る法則の読みと、3D へ写す時に決める事(文書の lib)**
//   純関数(ファイルを読まない・ネットへ取りに行かない)。呼び手(qa.mjs の docs.p5progress367e)が、文書とアプリの字を渡す。
//   器・正本・段は作らない(文書と検査だけ)。数は新しく測らない —— 節に載せる数は、公開の木に、もう在る数だけ:
//     E1 の 4 本のノブの表は beta/index.html の本の宣言から描く(knobsOf)・検査の窓は本の claims の字・ほかは文書の字(出どころを付けて引く)。
//   照らす事(checkSection): 原仮定者の文が言葉を変えずに在る・前からの文は公開の木に同じ日付で在る・引いた字が出どころのファイルにそのまま在る
//     (この節と構成案の段落を外した残りで照らす)・ノブの表の数が本の宣言と同じ・検査の窓が本の claims と同じ・札が定めた所に在る・書かない語が無い。
export const DOC_VERSION = 'w367e-p5progress-1';
export const HEAD = '〔第367便e — 論文 5 の熱と圧力: 検証の経過 —— 2D のエンジンに在る法則の読みと、3D へ写す時に決める事〕(統括の検証項目 R564)';
export const LIB_PATH = 'tests/lib-w367e-p5progress.mjs';

/* ───────── 原仮定者の文(2026-12-04 —— 言葉を変えずに引く。行頭の項の番号は写さない) ───────── */
const W = '原仮定者の文(2026-12-04)';
/** 機構の文(原仮定者の文 2026-12-04 —— 1 字も変えない。「２」は全角)。節の頭の「要点」の段・構成案の段落・AI_SPEC §456 の 3 か所に、この字のまま在る */
export const MECH_SENTENCE = 'DFMでは、並進でも回転でも空間を引きずる。宇宙に天体が２つしかなかったら、相手が自転しているのか、自分が公転しているのか、区別が付かない。よって、高速スピンする相手に近付くと、直進していても遠心力が発生する。それにより、近付けない';
/** 同じ日の原仮定者の文(機構の文を指して) */
export const MECH_IMPORTANT = '最重要の要点の一つなので、忘れずに公開する';
export const MECH_LEAD = '**要点(原仮定者の文 —— 2026-12-04)。** 「' + MECH_SENTENCE + '」。原仮定者は、同じ日に、この文を「' + MECH_IMPORTANT + '」と書いている。';
export const ORIGINAL = Object.freeze({
  publish: '公開済みのDFMの仮定の検証経過なので、ドキュメントを都度更新する。第367便も同様。もし、正しい3D版サンプルが出来たら、それも公開する',
  method: '検証中のhtml版は、温度で粒子の速度が上がって直線的に進み、壁で跳ね返っている。この方式は既存の「壁の反射（弾性衝突）から気体の圧力を導出する手順」と変わらないので不採用。温度が「スピン＝熱」に由来し、相転移を創発する必要がある。温度が高くなると、相互の反発力が高まり、粒子は不規則にジグザグに動く様になる。これがブラウン運動で有り、すり抜けて壁に反射するモデルでは表現出来ない。反発力の合算が圧力として釣り合う。反発力は、スピンによる並進引きずりで互いに近付けない効果に由来する。気体分子は、電磁気に由来する分子間力で結合している。気体が対流していなくても壁に圧力が発生するのが、DFMでは正しい',
  inter: '分子間力は、主に電磁気に由来する。分子が結合しつつ、他の分子からは離れるバランスが有る',
  gases: 'ネオンにはこだわらない。水素分子、ヘリウムで検証する。３つめの対比は窒素分子',
  heat0: '下記の「1.5 倍」は概算',
  heat1: '「p_0*V_0=n*R*T_0」から「(p_k*2)*(V_0/2)=n*R*T_k」「p_k=p_0*1.5」「T_k=T_0*1.5」への変化において、仕事で上がったスピンは、「p_k=p_0*1.5」の「1.5」。経路の存在を仮定して進める。経路の候補は、トルクをスピンに変換するパワーボール効果',
  heat2: '圧力を「p_k*2」としていのは、圧力が密度に比例する為。つまり、スピンに由来する「近づけない力」に、密度の倍率を掛けたものが圧力',
  heat3: '温度は結果なので、スピンが変われば温度は変わる、密度が変われば温度は変わる。温度は、熱の流れを決めるので、電気の電位に相当する',
  mech: MECH_SENTENCE,
  emerge: '創発については、E水準のE1サンプルを参考にする。2D版は近似だが、目指すゴールが既に見えている',
  prio: '論文5については、論文4が終わるまで優先度を下げ、基礎を固める',
});
const Q = (k) => W + '「' + ORIGINAL[k] + '」';
/** 2026-12-04 より前の文(公開の木に、もう同じ日付で引いて在る物だけ —— [日付の字, 文]) */
export const PRIOR = Object.freeze([
  Object.freeze(['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー']),
  Object.freeze(['原仮定者の文(2026-11-27)', '気体の原子のスピンは高速で、並進引きずりにより真っ直ぐには近付けない。これが圧力になる。…引きずりの重みは、天体と同様に質量に比例する']),
  Object.freeze(['原仮定者の文(2026-11-30)', '論文5: 理想気体と実在気体を主体とし、DFMの範囲内とする。2Dはアナロジーのままで、扱いを減らす']),
]);
const P = (n) => PRIOR[n][0] + '「' + PRIOR[n][1] + '」';

/* ───────── 引く字(出どころのファイルに、そのまま在る —— [ファイルの鍵, 所の字, 字]) ─────────
   ファイルの鍵: PH = docs/PHYSICS.md(この節を外した残りの「## 6.」より前 —— §1〜§5)・PHall = docs/PHYSICS.md(この節を外した全部)・
   DER = docs/DERIVATIONS.md・RD = README.md・BETA = beta/index.html・SS = docs/SAMPLE_STATUS.md・EQ = docs/EQUATIONS.md */
export const CITES = Object.freeze([
  ['PH', 'A9', 'スピンの2乗がその質点の熱'],
  ['PH', 'A9', '接触時、並進運動の散逸分は接触摩擦を通じてスピンに変換される。'],
  ['PH', 'A9′', '温度は構成粒子のミクロで乱雑な内部回転であり'],
  ['PH', 'A9′', 'マクロな spin は**コヒーレントな回転**であり温度ではない'],
  ['PH', 'A9″', '温度は二次モーメントで定める: **T_int ≡ σ_s² = ⟨(δs)²⟩**'],
  ['PH', 'A9″', '温度(E5′圧力・E10′伝導・E11放射・A12観測)に効くのは σ_s² のみ'],
  ['PH', 'A10', 'スピンが回転させるフレームの中に居る物体は遠心加速度 ω²·d を受け、外向きに押される。ゆえに高温(高スピン)の質点は互いに押しのけ合う(=圧力の起源)'],
  ['PH', 'A10', 'P∝ρ²T の構造(L15)は同形'],
  ['PH', 'E2', 'ω_j(d) = s_j·( R_j/(R_j+d) )^q (既定 q=2)'],
  ['PH', 'E3', '**u**(**r**) = [ Σ_j w_j·( **v**_j + ω_j(d_j)·ẑ×(**r**−**r**_j) ) ] / W(**r**)'],
  ['PH', 'E5′', '**F**_rep(i←j) = k_rep·μ_ij·[ ω_i(d_ij)² + ω_j(d_ij)² ]·(**r**_i−**r**_j)'],
  ['PH', 'E5′', '遠方漸近は 1/d³ 斥力'],
  ['PH', 'E5′改', 'F = kRep·μ·√(T_int,i·T_int,j)·(g_i²+g_j²)·(r̂)。幾何平均なので常に斥力・絶対零度の対には働かない'],
  ['PH', 'E5′ との併用', '**E5′(kRep·√(T_iT_j))は温度が力に入る唯一のチャネル**'],
  ['PH', 'E6′', 'Δ**v**_i = k_frame·( u_i(今回) − u_i(前回) )'],
  ['PH', 'E9′', 'ΔT_int = ΔE_diss/(cHeat·(m_i+m_j))'],
  ['PH', 'E10′改', 'C_iΔT_i=−C_jΔT_j = 熱エネルギー厳密保存'],
  ['PH', 'E14″', '**K_att = bondK·√(share_i·share_j)、share = min(S_max=2, bondN/max(c,0.5))**'],
  ['PH', 'E14″', '結合相手は幾何のみで決まり毎サブステップ再計算'],
  ['PH', 'E14″', 'θ* = 2π/max(2,bondN)'],
  ['PH', 'E14″', '物理はどこにも相率を読まない'],
  ['PH', 'world.thermalWalls', '省略=断熱(反射のみ)'],
  ['PH', 'world.thermalWalls', '交換則は E10′ と同じ距離核 ΔT_int=rate·g_w²·(T_wall−T_int)·dt(g_w=2R/(2R+gap))'],
  ['PH', 'world.thermalWalls', '伝熱面を持つ系は開放系'],
  ['PH', 'E 水準の表', '駆動(伝熱壁・レール・pinned 等)がある系で、局所則から秩序が立つこと'],
  ['PH', 'E 水準の表', '外部駆動なしで構造が**生成**すること+**ノックアウト対照**(機構を外すと消える)'],
  ['PH', 'E 水準の表', 'E2 に加えて**多seed・粒子数変更・摂動**でも同じ現象が立つこと'],
  ['PH', '標準試験の 4 本への当て方', '**不通過**(c̄ 89%崩れ → 30000步で回復率 0.17)'],
  ['PH', '標準試験の 4 本への当て方', '**不通過**(×12 まで崩れず・×24 で崩れて戻らない)'],
  ['PH', '標準試験の 4 本への当て方', '**不通過**(2配位率 21〜33%崩れ → 回復率 0.24〜0.50)'],
  ['PH', '標準試験の 4 本への当て方', '**結合が戻る速さを決めているのは自己維持ではなく壁の冷却速度**'],
  ['PH', '標準試験の 4 本への当て方', '**「つなぎ替えは戻らないが、まっすぐさ・角度は戻る」**が⑤の答えである'],
  ['PHall', '〔第355便g〕の表 1', 'F = kRep μ √(T_i T_j)(g_i² + g_j²)(r_i − r_j)'],
  ['PHall', '〔第355便g〕の零試験', '二次元の今の形(K2-L0 —— 並進なし)で、圧力の密度への冪は 1.787・温度への冪は 0.996'],
  ['DER', '13.2 の L15', 'p_spin = πρ²k_B T·k_rep R²J(q) ∝ ρ²T'],
  ['DER', '13.2 の L15', '既定 q=2 では J が箱サイズ対数発散(2D)'],
  ['DER', '13.2 の L15', '収束条件 q>(D+2)/2'],
  ['DER', '13.2 の L15', '理想気体則の再現は主張しない'],
  ['RD', '本プロジェクトの位置づけと限界', '角運動量を持つ2D散逸粒子系の熱力学類似モデル'],
  ['RD', '本プロジェクトの位置づけと限界', '理想気体の状態方程式(スピン圧は P∝ρ²T)・潜熱を持つ相転移・対流の定量則は再現しません'],
  ['RD', 'E水準タグ(v1.38)', '(宣言のあるサンプルにだけ表示: 🧬🧊⛓️=E2 / ♻️=E1)'],
  ['BETA', 'エンジンの E5′改 の注', 'F = kRep·μ·√(T_int,i·T_int,j)·(g_i²+g_j²)·(r_i−r_j)、g_a=(R_a/(R_a+d))^q'],
  ['BETA', 'エンジンの E5′改 の行', 'const f=kRep*(mi*mj/(mi+mj))*Math.sqrt(Ti*Tj)*(gi*gi+gj*gj);'],
  ['BETA', 'エンジンの E5′改 の行', 'ax[i]+=f/mi*dx; ay[i]+=f/mi*dy;'],
  ['BETA', 'エンジンの対の差', 'const dx=xi-x[j], dy=yi-y[j];'],
  ['BETA', '🧬 の要約', '温度は熱圧(E5′)の斥力としてだけ力学に入り、この引力との競合が三態を作る'],
  ['BETA', '♻️ の見どころ', '前半(壁0.6)では鎖が育ち、実測で最大36粒の鎖を含む14成分・組替率≈0(凍結)まで固まる。t=288で壁が20へ切り替わると端から解離が進み、実測65成分・最大6粒・組替率0.33の流体になる(T̄1.2→12.2)'],
  ['BETA', '♻️ の見どころ', '壁温8では解けない(T̄6でも断片化止まり — 結合井戸+予算集中が勝つ)ことも実測済みで、明確な解離温度の存在そのものが創発する'],
  ['SS', '🎈 の行', '達・半径比 1.18・熱斥力 0 の対照 1.02'],
  ['EQ', 'EQ-07 の解説', 'kFrame > 0 の本で走る'],
].map((r) => Object.freeze(r)));
const C = (n) => '「' + CITES[n][2] + '」';
const cIdx = (s) => { const i = CITES.findIndex((r) => r[2] === s); if (i < 0) throw new Error('CITES に無い: ' + s); return i; };
const CQ = (s) => C(cIdx(s));

/* ───────── 前の節の、数え方の表(読み —— 字の出どころは lib と器の字) ───────── */
export const METHOD_ROWS = Object.freeze([
  ['〔第360便a〕', '押しの外れ・粘性・自己拡散 × 密度 ÷ 粘性・違う種の対(主の候補の、古典の式の版)', '箱を使わずに、対の式の積分から', 'tests/lib-w360a-softgas.mjs', '押しの外れ ÷ 密度 B(T) = −2π ∫ (e^{−u/T} − 1) r² dr(古典の配置の積分'],
  ['〔第360便e〕', '同じ量に、量子の効きを入れた数', '箱を使わずに、対の式の積分から', 'tests/lib-w360e-softgasq.mjs', '箱(粒を動かす走行 —— 古典の運動のまま)'],
  ['〔第361便a〕', 'ヘリウムの表(並べる列)', '箱を使わずに、対の式の積分から', 'tests/lib-w361a-r96he.mjs', '箱(粒を動かす走行)'],
  ['〔第361便b〕', '通常の水素の表(並べる列)', '箱を使わずに、対の式の積分から', 'tests/lib-w361b-r96h2.mjs', '箱(粒を動かす走行)'],
  ['〔第361便c〕', '並べる列の箱の圧縮の因子と、熱力学の関係', '箱の中の、対の力の和から(押しのビリアル)', 'tests/lib-w358bl-box96.mjs', 'Pp = N * Tm / Vb + sm.vir / sm.n / (3 * Vb)'],
  ['〔第361便d〕', '並べる列の 1 枚', '新しくは数えていない(前の節の数を並べる)', 'tests/lib-w361d-maincand.mjs', '器・正本・段は持たない(文書と検査だけ)'],
  ['〔第361便e〕', '圧縮の箱の、動く壁と止まった壁の力積の比(記録 —— 判定に使わない)', '壁の受ける力から(力積を直に数える)', 'tests/lib-w361e-wallforce.mjs', '動く壁と止まった壁の力積を分ける箱の口'],
  ['〔第361便g〕', 'パラ水素の押しの外れ', '箱を使わずに、対の式の積分から', 'tests/lib-w361g-parah2.mjs', '箱(粒を動かす走行)'],
  ['〔第365便a〕', '水素の低い温度の押しの外れ', '箱を使わずに、対の式の積分から', 'tests/lib-w365a-h2rot2.mjs', '箱(粒を動かす走行)'],
  ['〔第365便b〕', '2 列の表の残りの行(粘性・違う種の対・酸素と水)', '箱を使わずに、対の式の積分から', 'tests/lib-w365b-gasrows.mjs', '箱(粒を動かす走行)'],
  ['〔第365便c〕', '2 つの形の「間の条件」の格子', '箱を使わずに、対の式の積分から', 'tests/lib-w365c-formgrid.mjs', '箱(粒を動かす走行)'],
  ['〔第365便d〕', '2 つの形を同じ大きさの 2 列で並べる表', '新しくは数えていない(前の節の記録と正本から描く)', 'tests/lib-w365d-twocoldoc.mjs', 'この lib に、数を手で打たない'],
].map((r) => Object.freeze(r)));
/** 表の 3 列目の字の型(「…から」の 3 つと、数えていない形) */
export const METHOD_KINDS = Object.freeze(['箱を使わずに、対の式の積分から', '箱の中の、対の力の和から(押しのビリアル)', '壁の受ける力から(力積を直に数える)', '新しくは数えていない(前の節の数を並べる)', '新しくは数えていない(前の節の記録と正本から描く)']);
export const METHOD_FILES = Object.freeze([...new Set(METHOD_ROWS.map((r) => r[3]))].concat(['tests/lib-w361c-r96box.mjs']));

/* ───────── E1 の 4 本(beta/index.html の本の宣言から読む) ───────── */
export const E1 = Object.freeze([['emergent', '🧬'], ['emergent2', '🧊'], ['chain2', '⛓️'], ['chaincycle', '♻️']]);
/** 本の宣言の塊(`{ id:"…"` から次の `{ id:"` の前まで) */
export function blockOf(html, id) {
  const i = html.indexOf('\n{ id:"' + id + '"'); if (i < 0) return '';
  const j = html.indexOf('\n{ id:"', i + 1); return html.slice(i + 1, j < 0 ? html.length : j);
}
const numIn = (s, k) => { const m = new RegExp('(?:^|[{,\\s])' + k + ':(-?[\\d.]+)').exec(s); return m ? Number(m[1]) : null; };
/** ノブ(本の宣言の字から) */
export function knobsOf(html) {
  return E1.map(([id, em]) => {
    const b = blockOf(html, id);
    const pc = (/phaseChange:\{( bondN:[^}]*)\}/.exec(b) || [])[1] || '', tw = (/thermalWalls:\{ top:\{([^}]*)\}/.exec(b) || [])[1] || '';
    const ph = (/physics:\{([^\n]*)/.exec(b) || [])[1] || '', wd = (/world:\{boundary:"box", size:(\d+)/.exec(b) || [])[1];
    const bd = (/bodies:\[[\s\S]*?\]\s*,?\s*\n/.exec(b) || [''])[0];
    return { id, em, E: (/emergence:"(E\d)"/.exec(b) || [])[1] || null, bondN: numIn(pc, 'bondN'), bondK: numIn(pc, 'bondK'), angK: numIn(pc, 'angK'),
      kRep: numIn(ph, 'kRep'), kFrame: numIn(ph, 'kFrame'), q: numIn(ph, 'q'), T: numIn(tw, 'T'), rate: numIn(tw, 'rate'), T2: numIn(tw, 'T2'), tSwitch: numIn(tw, 'tSwitch'),
      n: numIn(bd, 'n'), tInt: numIn(bd, 'tInt'), size: wd ? Number(wd) : null };
  });
}
const KNOB_HEAD = '| 本 | 宣言の E 水準 | 予算 bondN | 強さ bondK | 角度 angK(理想角 θ*) | 熱圧 kRep | 加熱面の壁温 T・rate | 壁温の切り替え | 初期の温度 tInt | 粒の数 n | 箱 size | kFrame |';
const deg = (bN) => Math.round(360 / Math.max(2, bN));
export function knobTable(html) {
  const rows = knobsOf(html).map((k) => '| ' + [k.em + ' `' + k.id + '`', k.E, k.bondN, k.bondK, k.angK === null ? 'なし' : k.angK + '(' + deg(k.bondN) + '°)', k.kRep,
    k.T + '・' + k.rate, k.T2 === null ? 'なし' : 't = ' + k.tSwitch + ' で ' + k.T2, k.tInt, k.n, k.size, k.kFrame].join(' | ') + ' |');
  return [KNOB_HEAD, '|' + '---|'.repeat(12)].concat(rows).join('\n');
}
/** 検査の窓(本の claims の字 —— [本, 量の字, metric, 窓, 対照の窓, 16 seed の字(本のコメント)]) */
export const CLAIMS = Object.freeze([
  ['emergent', '多 seed の平均配位数 c̄ の最小', 'meanCoordinationMinOverSeedsIcNoise', ['1.6', '3.0'], ['0.10', '0.15'], '結合の予算オフ: 全seed で 0.125'],
  ['emergent2', '多 seed の 120° からの角のずれの最大(°)', 'honeycombAngleDevMaxOverSeeds', ['5', '55'], ['60', '95'], '16seed の最大 44.1°(seed 19)・最小 12.3°'],
  ['chain2', '多 seed の 2 配位の割合の最小', 'twoCoordFractionMinOverSeeds', ['0.60', '0.90'], ['0.15', '0.50'], '16seed の最小 0.696(seed 14)・最大 0.804'],
  ['chaincycle', '凍結の末(t = 288)の最大の連結', 'freezeMaxComponent', ['20', '80'], null, '実測36(t=288。claim.chaincycle が機械判定)/ 16seed 26〜70'],
  ['chaincycle', '解離の末(t = 528)の成分の数', 'meltComponentCount', ['40', '95'], null, '実測65(t=528・build経路)/ 16seed 48〜84'],
  ['chaincycle', '多 seed の解離の末の成分の数の最小', 'meltComponentCountMinOverSeeds', ['30', '95'], null, '16seed の最小 48(seed 18)・最大 84'],
].map((r) => Object.freeze(r)));
const fmtW = (w) => (w ? w[0] + '〜' + w[1] : '—');
const CLAIM_HEAD = '| 本 | 検査が見る量(本の claims) | 窓 | 対照の窓 | 本のコメントの字(16 seed は器の走行の数) |';
export function claimTable() {
  const em = Object.fromEntries(E1);
  return [CLAIM_HEAD, '|---|---|---|---|---|'].concat(CLAIMS.map(([id, lab, , w, cw, cm]) => '| ' + [em[id] + ' `' + id + '`', lab, fmtW(w), fmtW(cw), '「' + cm + '」'].join(' | ') + ' |')).join('\n');
}
/** 本の claims と表の窓が同じか(metric の行の直後の expected の字・対照の expected の字・コメントの字) */
export function claimsBad(html) {
  const out = [];
  for (const [id, , met, w, cw, cm] of CLAIMS) {
    const b = blockOf(html, id), i = b.indexOf('metric:"' + met + '"');
    if (i < 0) { out.push('本 ' + id + ' に metric ' + met + ' が無い'); continue; }
    const seg0 = b.slice(i), nx = seg0.search(/\{ id:"/), seg = nx > 0 ? seg0.slice(0, nx) : seg0.slice(0, 600);
    const e = /expected:\{min:([\d.]+), max:([\d.]+)\}/.exec(seg);
    if (!(e && e[1] === w[0] && e[2] === w[1])) out.push('本 ' + id + ' の ' + met + ' の窓が表と同じでない');
    const ce = /control:\{patch:\{phaseChange:\{[^}]*\}\}, expected:\{min:([\d.]+), max:([\d.]+)\}/.exec(seg);
    if (cw ? !(ce && ce[1] === cw[0] && ce[2] === cw[1]) : /control:/.test(seg)) out.push('本 ' + id + ' の ' + met + ' の対照の窓が表と同じでない');
    if (b.indexOf(cm) < 0) out.push('本 ' + id + ' にコメントの字が無い: ' + cm.slice(0, 12));
  }
  return out;
}

/* ───────── 札(定めた所に在る) ───────── */
export const TAG_READ = '読み', TAG_PLAN = '未決 —— 案', TAG_DESK = '机の見積もり(測っていない)';

/* ───────── 節の全文 ───────── */
export const STEP = Object.freeze(['第 1 段 —— この節の位置づけ。', '第 2 段 —— 原仮定者の文(2026-12-04)。', '第 3 段 —— 要件の一覧。', '第 4 段 —— 止めた方式と、前の節の数え方(読み)。',
  '第 5 段 —— 2D のエンジンに、既に在る法則。', '第 6 段 —— E1 の 4 本が見せている物(2D)。', '第 7 段 —— 要件と、2D の法則の対応の表。', '第 8 段 —— 3D へ写す時に決める事(未決 —— 案)。', '第 9 段 —— 次に測る事と、残る所。']);
const B = (n) => '**' + STEP[n] + '**';
export const REQ = Object.freeze([
  '壁の反射(弾性衝突)から気体の圧力を出す手順は使わない(方式の文)。',
  '温度は「スピン＝熱」に由来し、結果である —— スピンが変われば、密度が変われば、温度は変わる。温度は、熱の流れを決める(方式の文・熱の補足)。',
  '押し返し(反発力)は、スピンによる引きずりで互いに近付けない効果に由来する —— 高速スピンする相手に近付くと、直進していても遠心力が発生する(方式の文・機構の文)。温度が高くなると、押し返しが強まる。',
  '粒は、不規則にジグザグに動く(方式の文)。',
  '押し返しの合算が、圧力として釣り合う —— 気体が対流していなくても、壁に圧力が出る(方式の文)。',
  '圧力は、密度に比例する(熱の補足)。',
  '分子間力は、主に電磁気に由来し、分子が結合しつつ、他の分子からは離れる(分子間力の文・方式の文)。',
  '相転移を創発する(方式の文)—— E 水準の E1 の本が参考(創発の文)。',
  '検証の気体は、水素分子とヘリウム・3 つめの対比は窒素分子(気体の文)。',
  '押し縮めの概算(「1.5 倍」は概算)と、仕事 → スピンの経路(経路の存在を仮定 —— 候補はパワーボール効果)(熱の補足)。',
]);
const MAP_HEAD = '| 要件 | 2D に | 2D の字と数(出どころ) |';
export const MAP_ROWS = Object.freeze([
  ['(1) 壁の反射を使わない', '形が違う', '押し返しの圧力の公理は A10。🎈 `pressure` の検査の数は ' + '「達・半径比 1.18・熱斥力 0 の対照 1.02」(`docs/SAMPLE_STATUS.md`)。壁は反射と熱のやりとりだけ(伝熱壁「省略=断熱(反射のみ)」)で、壁が受ける押し返しは数えていない'],
  ['(2) 温度は「スピン＝熱」・結果', '形が違う', '熱 = スピンは A9・A9′・A9″ に在る。温度は粒ごとの状態の量(T_int)で、「圧力 ÷ 密度 から読む結果」の形ではない'],
  ['(3) 押し返し = 引きずりで近付けない', '在る', 'A10・E2・E5′・E5′改(第 5 段)'],
  ['(4) ジグザグ', '無い', '粒の道筋の向きの変わり方を数えた正本は、公開の木に無い(測っていない)'],
  ['(5) 押し返しの合算 = 圧力・壁に圧力', '形が違う', 'L15 の式は、押し返しの対の合算の圧力。壁が受ける力を測る量は、エンジンに無い'],
  ['(6) 圧力は密度に比例', '形が違う(第 1)', '原仮定者の文(2026-12-04)「圧力が密度に比例する」と、L15 の「∝ ρ²T」。〔第355便g〕の器(アプリではない小さな積分器)の零試験の数: 「二次元の今の形(K2-L0 —— 並進なし)で、圧力の密度への冪は 1.787・温度への冪は 0.996」'],
  ['(7) 分子間力', '形が違う', 'E14″ の結合の予算(結べる数・強さ・帯・角度の規則)。電磁気から導いた形ではない(読み)'],
  ['(8) 相転移の創発', '在る(2D・E1)', 'E1 の 4 本(第 6 段)。閉じた系(E2)と、摂動回復には届いていない'],
  ['(9) 検証の気体', '無い', 'E1 の 4 本は、実在の気体に当てていない(粒は質量 1・半径の倍率 2.5 —— 本の宣言)'],
  ['(10) 押し縮めと、仕事 → スピン', '形が違う', '接触摩擦の道は在る(A9「接触時、並進運動の散逸分は接触摩擦を通じてスピンに変換される。」・E9′)。押し縮めの測りは無い'],
].map((r) => Object.freeze(r)));
export const MAP_KINDS = Object.freeze(['在る', '形が違う', '無い']);

export function sectionOf(html) {
  const meth = ['| 節 | 数えている量 | 圧力・押しの外れの数え方(読み) | 字の出どころ |', '|---|---|---|---|']
    .concat(METHOD_ROWS.map(([s, q, k, f, t]) => '| ' + [s, q, k, '`' + f + '`「' + t + '」'].join(' | ') + ' |')).join('\n');
  const map = [MAP_HEAD, '|---|---|---|'].concat(MAP_ROWS.map((r) => '| ' + r.join(' | ') + ' |')).join('\n');
  return [HEAD, '',
    MECH_LEAD, '',
    '(**文書と検査だけ —— アプリ(beta/index.html・index.html)・エンジン・内蔵の本・受理器・README・PHYSICS の §1〜§5 と過去の節は変えていない・器・正本・段は作らない・数は新しく測っていない**・文書の lib `' + LIB_PATH + '`(版 ' + DOC_VERSION + '))',
    '',
    B(0) + ' この節は、論文 5(熱と圧力)の検証の経過の記録である(結論の節ではない)。根拠は、' + Q('publish') + '。この節は、数を新しく測っていない —— 載せる数は、公開の木に、もう在る数だけで、どの数にも出どころ(ファイルと所)を付けた。書き分け: 原仮定者の文は「」の中に原文のまま・公開の文書と本の字も、出どころを付けて「」の中にそのまま・「' + TAG_READ + '」= この節の解釈・「' + TAG_PLAN + '」= 決めていない設計の案・「' + TAG_DESK + '」= 机の上の見積もり。',
    '',
    B(1) + ' 言葉を変えずに引く(行頭の項の番号は写さない)。',
    '',
    '- 方式の文: ' + Q('method') + '。',
    '- 分子間力の文: ' + Q('inter') + '。',
    '- 気体の文: ' + Q('gases') + '。',
    '- 熱の補足(再掲として頂いた 4 行): ' + Q('heat0') + '・' + Q('heat1') + '・' + Q('heat2') + '・' + Q('heat3') + '。',
    '- 機構の文(節の頭の「要点」の段と同じ文): ' + Q('mech') + '。',
    '- 創発の文: ' + Q('emerge') + '。',
    '- 優先の文: ' + Q('prio') + '。',
    '- 前からの文(公開の木に、同じ日付で引いて在る物だけ): ' + P(0) + '・' + P(1) + '・' + P(2) + '。',
    '',
    B(2) + ' 上の文から(番号は通し)。',
    '',
    REQ.map((r, i) => '- (' + (i + 1) + ') ' + r).join('\n'),
    '',
    B(3) + ' 試作(公開の木には入れていない —— 粒が温度で速く直線に進み、壁で跳ね返る形)は、方式の文で、不採用に成った。**この節より前の、気体の圧力の節(〔第360便a〕〜〔第365便d〕)の数は、書き換えていない。** それらの節が、圧力や押しの外れを、どう数えているかを、公開の木の lib と器の字で読んだ表(' + TAG_READ + ' —— 迷う節は載せていない。良し悪しは書かない):',
    '',
    meth,
    '',
    '- ' + TAG_READ + ': これらの節の力の形は、粒の間の距離の関数(押し返しと引き合い)で、温度は、力の形の外(配置の積分の重みと、箱の運動の側)に入る。第 5 段の押し返しは、温度(スピン)で強まる力で、ここが違う。',
    '',
    B(4) + ' 公開の字を、言葉を変えずに引く(所は PHYSICS の §2 の公理と §5 の計算式 —— 引いた字が、それぞれのファイルに、そのまま在ることを、検査が照らす)。',
    '',
    '- 熱 = スピン: A9 ' + CQ('スピンの2乗がその質点の熱') + '・' + CQ('接触時、並進運動の散逸分は接触摩擦を通じてスピンに変換される。') + '。A9′ ' + CQ('温度は構成粒子のミクロで乱雑な内部回転であり') + '・' + CQ('マクロな spin は**コヒーレントな回転**であり温度ではない') + '。A9″ ' + CQ('温度は二次モーメントで定める: **T_int ≡ σ_s² = ⟨(δs)²⟩**') + '・' + CQ('温度(E5′圧力・E10′伝導・E11放射・A12観測)に効くのは σ_s² のみ') + '。',
    '- **A10(スピン斥力)**: ' + CQ('スピンが回転させるフレームの中に居る物体は遠心加速度 ω²·d を受け、外向きに押される。ゆえに高温(高スピン)の質点は互いに押しのけ合う(=圧力の起源)') + '・' + CQ('P∝ρ²T の構造(L15)は同形') + '。' + TAG_READ + ': 機構の文(「高速スピンする相手に近付くと、直進していても遠心力が発生する。それにより、近付けない」)は、A10 と同じ中身、と読む。',
    '- 回る速さの落ち方 E2 ' + CQ('ω_j(d) = s_j·( R_j/(R_j+d) )^q (既定 q=2)') + '。対の押し返し E5′ ' + CQ('**F**_rep(i←j) = k_rep·μ_ij·[ ω_i(d_ij)² + ω_j(d_ij)² ]·(**r**_i−**r**_j)') + '・' + CQ('遠方漸近は 1/d³ 斥力') + '。',
    '- 内部の温度の押し返し E5′改: §5 の行の字は ' + CQ('F = kRep·μ·√(T_int,i·T_int,j)·(g_i²+g_j²)·(r̂)。幾何平均なので常に斥力・絶対零度の対には働かない') + '。〔第355便g〕の表 1(二次元の熱の項)の行の字は ' + CQ('F = kRep μ √(T_i T_j)(g_i² + g_j²)(r_i − r_j)') + '。向きの字が違う(「(r̂)」と「(r_i − r_j)」)。エンジン(`beta/index.html`)の注の字は ' + CQ('F = kRep·μ·√(T_int,i·T_int,j)·(g_i²+g_j²)·(r_i−r_j)、g_a=(R_a/(R_a+d))^q') + '・行は `' + CITES[cIdx('const f=kRep*(mi*mj/(mi+mj))*Math.sqrt(Ti*Tj)*(gi*gi+gj*gj);')][2] + '` と `' + CITES[cIdx('ax[i]+=f/mi*dx; ay[i]+=f/mi*dy;')][2] + '`(`' + CITES[cIdx('const dx=xi-x[j], dy=yi-y[j];')][2] + '`)—— エンジンは、位置の差に掛けている(単位の長さに直していない)。§5 の字は、この便では直していない。温度が力に入る道は ' + CQ('**E5′(kRep·√(T_iT_j))は温度が力に入る唯一のチャネル**') + '。',
    '- 状態方程式 L15(`docs/DERIVATIONS.md` の 13.2): ' + CQ('p_spin = πρ²k_B T·k_rep R²J(q) ∝ ρ²T') + '・' + CQ('既定 q=2 では J が箱サイズ対数発散(2D)') + '・' + CQ('収束条件 q>(D+2)/2') + '・' + CQ('理想気体則の再現は主張しない') + '。README の自己評価: 熱の部分は ' + CQ('角運動量を持つ2D散逸粒子系の熱力学類似モデル') + '・' + CQ('理想気体の状態方程式(スピン圧は P∝ρ²T)・潜熱を持つ相転移・対流の定量則は再現しません') + '。',
    '- 枠の輸送: E3 ' + CQ('**u**(**r**) = [ Σ_j w_j·( **v**_j + ω_j(d_j)·ẑ×(**r**−**r**_j) ) ] / W(**r**)') + '・E6′ ' + CQ('Δ**v**_i = k_frame·( u_i(今回) − u_i(前回) )') + '。計算式の一覧の EQ-07 の解説は ' + CQ('kFrame > 0 の本で走る') + '。E1 の 4 本の宣言は kFrame 0(第 6 段の表)—— この 4 本では、この輸送は走らない(' + TAG_READ + ')。',
    '- 散逸 → 熱 E9′ ' + CQ('ΔT_int = ΔE_diss/(cHeat·(m_i+m_j))') + '。熱の伝わり E10′改 ' + CQ('C_iΔT_i=−C_jΔT_j = 熱エネルギー厳密保存') + '。',
    '- 結合の予算 E14″: ' + CQ('**K_att = bondK·√(share_i·share_j)、share = min(S_max=2, bondN/max(c,0.5))**') + '・' + CQ('結合相手は幾何のみで決まり毎サブステップ再計算') + '・理想角 ' + CQ('θ* = 2π/max(2,bondN)') + '・' + CQ('物理はどこにも相率を読まない') + '。',
    '- 伝熱壁 world.thermalWalls: ' + CQ('省略=断熱(反射のみ)') + '・' + CQ('交換則は E10′ と同じ距離核 ΔT_int=rate·g_w²·(T_wall−T_int)·dt(g_w=2R/(2R+gap))') + '・' + CQ('伝熱面を持つ系は開放系') + '。',
    '- エンジンに無い物: 壁が受ける力を測る量。エンジンの壁の量は、熱の出入り・反射の吸収・反発係数ほかで、壁へ渡る力積を積む量は無い。壁が受ける力を数える口は、検査の側の lib(`tests/lib-w361e-wallforce.mjs` ほか —— アプリの外の小さな箱)に在る。',
    '',
    B(5) + ' E 水準の定義(PHYSICS の表の字): E1 ' + CQ('駆動(伝熱壁・レール・pinned 等)がある系で、局所則から秩序が立つこと') + '・E2 ' + CQ('外部駆動なしで構造が**生成**すること+**ノックアウト対照**(機構を外すと消える)') + '・E3 ' + CQ('E2 に加えて**多seed・粒子数変更・摂動**でも同じ現象が立つこと') + '。4 本のノブ(`beta/index.html` の本の宣言から —— 表の数は、検査が本の字と照らす):',
    '',
    knobTable(html),
    '',
    '4 本とも、押し返しは E5′改・結合は E14″ で、🧬 の要約の字は ' + CQ('温度は熱圧(E5′)の斥力としてだけ力学に入り、この引力との競合が三態を作る') + '。検査が見ている量と、いまの値(本の claims の窓と、本のコメントの字 —— 公開の木に、字として在る数だけ):',
    '',
    claimTable(),
    '',
    '- ♻️ の見どころの字: ' + CQ('前半(壁0.6)では鎖が育ち、実測で最大36粒の鎖を含む14成分・組替率≈0(凍結)まで固まる。t=288で壁が20へ切り替わると端から解離が進み、実測65成分・最大6粒・組替率0.33の流体になる(T̄1.2→12.2)') + '・' + CQ('壁温8では解けない(T̄6でも断片化止まり — 結合井戸+予算集中が勝つ)ことも実測済みで、明確な解離温度の存在そのものが創発する') + '。',
    '- ' + TAG_READ + ': 押し返し(熱)と、結合の予算の、2 つの競合から、固体・液体・気体と、鎖・凍結と解離が出ている(相のスイッチ・融点・潜熱の入力は持たない)。',
    '- 2D 版が届いていない所(公開の文書が、自分で書いている字): 標準試験 ⑤ 摂動回復は 4 本とも不通過 —— 🧬 ' + CQ('**不通過**(c̄ 89%崩れ → 30000步で回復率 0.17)') + '・🧊 ' + CQ('**不通過**(×12 まで崩れず・×24 で崩れて戻らない)') + '・⛓️ ' + CQ('**不通過**(2配位率 21〜33%崩れ → 回復率 0.24〜0.50)') + '・♻️ は ⛓️ に同じ。訳の字は ' + CQ('**結合が戻る速さを決めているのは自己維持ではなく壁の冷却速度**') + '・' + CQ('**「つなぎ替えは戻らないが、まっすぐさ・角度は戻る」**が⑤の答えである') + '。加熱床の在る開放系なので、水準は E1(閉じた系の E2 には届いていない)。熱力学の数の主張はしない(4 本とも本の宣言に `notClaim:["thermo"]`)。',
    '- README の E 水準の行には、3 本を E2 と書いた字 ' + CQ('(宣言のあるサンプルにだけ表示: 🧬🧊⛓️=E2 / ♻️=E1)') + ' が残る。本の宣言(`emergence:"E1"`)は、4 本とも E1。README は、この便では直していない。',
    '',
    B(6),
    '',
    map,
    '',
    B(7) + ' どれも、決めていない(' + TAG_PLAN + ')。',
    '',
    '- ① **密度への依り方**(形が違う所の第 1)。候補: (a) いまの 2D の形(全部の対を足す)(b) いちばん近い相手で決まる形と、回る速さの落ち方の冪 q (c) 重みつき平均の、枠の回転の形(E3 の形で枠の回る速さを作ってから、遠心力を出す —— 密度が上がると、回る速さが頭打ちに成る向き、と読む)。',
    '  - ' + TAG_DESK + ' —— 全部の対を足す形: 押しのビリアルの対の項は ρ² × ∫ r·F(r) dᴰr。E5′ を位置の差に掛ける字(エンジンの字)で数えると、遠くでは r·F ∝ T·R^(2q)·r^(2−2q) なので、積分の中は r^(D+1−2q)。遠くまで足して収まるのは q > (D+2)/2 の時だけ(L15 の収束条件と同じ形)。収まる時、圧力 ∝ ρ²T(3D でも同じ形 —— 3D の q = 2 は収まらない)。',
    '  - ' + TAG_DESK + ' —— いちばん近い相手で決まる形: 粒の間隔 a ∝ ρ^(−1/D)。いちばん近い相手の回る速さ ω ∝ s·(R/a)^q・押し返し F ∝ ω²·a ∝ s²·R^(2q)·a^(1−2q)。圧力 ≈ F ÷ a^(D−1) ∝ s²·a^(2−2q−D) = s²·ρ^((2q+D−2)/D)(s² = スピンの 2 乗)。q = 1 なら、どの D でも密度の 1 乗。E5′改 を §5 の字(r̂)で数えると、冪は (2q+D−1)/D(q = 1 で (D+1)/D)—— 字の向きが、冪に効く。',
    '  - ' + TAG_DESK + ' —— 熱の補足との形の比べ: 密度の 1 乗の形で、押し縮め(密度 × 2)と、仕事でスピンの 2 乗が × 1.5 なら、圧力は × 3・温度(= 圧力 ÷ 密度)は × 1.5 —— 熱の補足の「(p_k*2)*(V_0/2)=n*R*T_k」「T_k=T_0*1.5」と同じ形(' + TAG_READ + ')。',
    '- ② **3D でのスピンの軸**: 遠心力は、軸に垂直な向きにだけ働く(軸の向きには押さない)。向きがばらばらなら、中心を結ぶ向きの押しの平均は、垂直の時の 2/3(sin²θ の球の上の平均 —— ' + TAG_DESK + ')。軸の向きが変わる速さを、どう入れるかは未決。',
    '- ③ **温度**: 熱 = 粒ごとのスピンのエネルギー・温度 = 圧力 ÷ 密度 から読む結果、と分けて持つ(案)。熱の流れは、温度の高い方から低い方へ(熱の補足の「電気の電位に相当する」)。',
    '- ④ **ジグザグ**: 多くの相手からの押し返しの和の揺れだけでジグザグに成るか、枠の輸送(E6′)の横向きの項が要るかは、未決。',
    '- ⑤ **壁**: 壁 = スピンする粒が結合した固体(近似で扱う)。押し返しを、壁が受ける力として直に足して圧力にする(反射で数えない)—— 案。',
    '- ⑥ **結合の予算を、原子のノブに**: 予算を原子の性質のノブにする(水素の原子 1・ヘリウム 0・窒素の原子 3 —— 案)。水素は 2 個で予算を使い切って分子に成る(🧊 が分子を出すのと同じ仕組み、と読む)。',
    '- ⑦ **E 水準と標準試験**: 標準試験の 6 本を、そのまま使う。閉じた箱(加熱床なし)で E2・種を振って E3 —— 案。',
    '- ⑧ **仕事 → スピンの経路**: 2D には接触摩擦の道が在る。熱の補足の候補(パワーボール効果)の入れ方は、① が決まってから —— 未決。',
    '',
    B(8) + ' 2D のエンジンを変えずに読む測り(押し返しの合算の圧力の、密度と温度への依り方・ジグザグの度合い・解離の境)は、進めている —— 数は、器と正本を公開の木に置く便で載せる(この節には載せない)。3D 版のサンプルは、要件を満たす物が出来た時に公開する(第 1 段の文)。論文 4 が先(優先の文)。',
    '',
    '**言わないこと。** 気体の圧力の対の形の、どれが良い、とは書かない。止めた試作の数は載せない。「引きずり = 圧力」は、押し返す力の出どころの読みの位置のまま。PHYSICS の §1〜§5・過去の節・README・アプリは、この便では変えていない。',
  ].join('\n');
}

/* ───────── AI_SPEC §456 ───────── */
export function aiSpecOf() {
  return ['## 456. 第367便e —— 論文 5 の熱と圧力: 検証の経過(2D のエンジンに在る法則の読みと、3D へ写す時に決める事 —— 文書と検査だけ・器・正本・段は作らない)', '',
    '- 統括の検証項目 R564。根拠は、' + Q('publish') + '。文書の lib `' + LIB_PATH + '`(純関数)が、PHYSICS〔第367便e〕の全文(E1 の 4 本のノブの表は `beta/index.html` の本の宣言から)・本項・構成案の段落を持つ。QA `docs.p5progress367e`。',
    '- 中身: 原仮定者の文(2026-12-04)を言葉を変えずに並べる・要件の一覧 (1)〜(10)・止めた方式と、前の節の数え方の表(読み)・2D のエンジンに在る法則の字(引いた字は、出どころのファイルにそのまま在る —— 検査が照らす)・E1 の 4 本・要件と 2D の対応・3D へ写す時に決める事 ①〜⑧(未決 —— 案)と、机の見積もり(測っていない)。',
    '- AI が読むときの要点: ' + W + '「' + MECH_SENTENCE + '」(原仮定者は、同じ日に、この文を「' + MECH_IMPORTANT + '」と書いている)。2D のエンジンでは、公理 A10(スピン斥力)が同じ中身(読み)。',
    '- 数は新しく測っていない。PHYSICS の §1〜§5・過去の節・README・アプリは変えていない。構成案は、論文 5 の ㉕ の塊に、見出しを足さずに段落 1 つ。',
    '- アプリ・SYSTEM_PROMPT には載せない。'].join('\n');
}

/* ───────── 構成案の段落(論文 5 の ㉕ の塊の中 —— 見出しを足さない) ───────── */
export const PLAN_TOP = '**論文 5 の熱と圧力の、検証の経過は〔第367便e〕。方式: 壁の反射から圧力を出す手順は使わない・熱 = スピン・圧力 = 押し返しの合算。**';
export const PLAN_PARA = PLAN_TOP + ' 機構の文: ' + W + '「' + MECH_SENTENCE + '」。' + Q('publish') + '。3D 版は、2D のエンジンに在る法則の組(スピン斥力・結合の予算ほか)を写す仕事、と読む(読み)。創発は、E 水準の E1 の本 4 本が参考(' + Q('emerge') + ')。正しい 3D 版のサンプルが出来たら公開する。論文 4 が先。㉕ の対応の表の行は増やしていない。';
/** ㉕ の塊(論文 5 の節の最後の ###)の中に、空行で挟まれて 1 回だけ在り、後に見出しが無いか */
export function planBad(pp) {
  const out = [], i = pp.indexOf('\n### ㉕ '), j = i >= 0 ? pp.indexOf('\n## ', i + 1) : -1;
  if (i < 0 || j < 0) return ['㉕ の塊か、次の ## が無い'];
  const blk = pp.slice(i, j);
  if (blk.indexOf('\n\n' + PLAN_PARA + '\n') < 0) out.push('㉕ の塊に、段落が文書の lib の字のまま(前に空行)無い');
  if (pp.split(PLAN_TOP).length !== 2) out.push('段落の頭の太字が 1 回でない');
  if (blk.slice(Math.max(0, blk.indexOf(PLAN_TOP))).split('\n').some((l) => /^#{1,6} /.test(l))) out.push('段落の後に見出しが在る');
  return out;
}

/* ───────── 節の位置(〔第365便d〕の後・〔第328便 — 統括〕の前・次の見出しまで) ───────── */
export const NEXT_RE = /\n〔第\d+便[a-z0-9]* — |\n## /;
export function sectionIn(ph) {
  const i0 = ph.indexOf('\n' + HEAD.slice(0, HEAD.indexOf(' — ') + 3)); if (i0 < 0) return { i0: -1, sec: '' };
  const rest = ph.slice(i0 + 1), m = NEXT_RE.exec(rest.slice(1)), end = m ? m.index + 1 : rest.length;
  return { i0, sec: rest.slice(0, end).replace(/\n+$/, ''), end: i0 + 1 + end };
}
export function positionBad(ph) {
  const out = [], { i0, end } = sectionIn(ph), id = ph.indexOf('\n〔第365便d — '), iu = ph.indexOf('\n〔第328便 — 統括');
  if (!(i0 >= 0 && id >= 0 && id < i0 && iu > i0)) out.push('節が〔第365便d〕の後・第328便の統括の節の前に無い');
  if (i0 >= 0 && !(ph.slice(0, i0 + 1).endsWith('\n\n') && !ph.slice(0, i0 + 1).endsWith('\n\n\n'))) out.push('節の前の空行が 1 つでない');
  if (i0 >= 0 && ph.split('\n' + HEAD + '\n').length !== 2) out.push('節の見出しが 1 回でない');
  if (i0 >= 0 && end && ph.slice(i0, end).indexOf('〔第328便') >= 0) out.push('節の中に第328便の統括の節の名が在る');
  return out;
}

/* ───────── 書かない語(字で持たない —— 逆さに持つ) ───────── */
const rv = (t) => t.split('').reverse().join('');
const NG_RESULT = ['たっ合', 'たっま決', 'たけ導', 'たきで明説', 'たっか分', 'たし定同', 'たし致一', 'たし現再', 'たし示', 'たし認確', 'ためか確'].map(rv);   // 結果の言い切り
const NG_PRIV = ['めとまのい備準下', 'き書え覚', '省反の括統', '題宿', '帳台', 'グーリブ', '見下', '付添', '式の説仮', '荷電', 'ンロークー', 'TPGtahC', 'korG', 'inimeG', 'edualC', '-TPG', 'supO', 'tennoS', 'ukiaH', 'elbaF', 'ciporhtnA', 'etavirp-rotalumis-mfd', 'ffodnah_pamdaor', 'NEPO_SNOISICED'].map(rv);
/** 書かない語の照らし(原仮定者の文と、引いた字の中は外す) */
export function ngBad(text) {
  let t = text;
  for (const o of Object.values(ORIGINAL)) t = t.split(o).join('');
  for (const [, o] of PRIOR) t = t.split(o).join('');
  for (const r of CITES) t = t.split(r[2]).join('');
  for (const r of CLAIMS) t = t.split(r[5]).join('');
  const out = [];
  for (const w of NG_RESULT) if (t.indexOf(w) >= 0) out.push('結果の言い切りの語(' + w.length + ' 字)');
  for (const w of NG_PRIV) if (t.indexOf(w) >= 0) out.push('private の字か書かない語(' + w.length + ' 字)');
  if (/第\d+報|\bAN\d+|\bBL-|(?<![A-Za-z0-9_])[YQ]\d+′?(?![0-9])|(?<![A-Za-z0-9_])D[1-8](?![0-9])|\u3010(?:読み|案|机)\u3011/.test(t)) out.push('報の番号・項の番号・札の形(Y・D・Q・角括弧)');
  if (/[A-Z][a-z]+(?:-[A-Z][a-z]+)? (?:ほか )?(?:19|20)\d\d|[A-Z][a-z]+ et al/.test(t)) out.push('出典の名の型');
  if (/(^|[^_A-Za-z`])(κ|kappa)(?![A-Za-z0-9_])/.test(t.replace(/`[^`\n]*`/g, ''))) out.push('コードの書式の外のカッパ');
  return out;
}

/* ───────── 節の照らし(全文の同一は呼び手が見る —— ここは、変異の自己試験にも使う中身の照らし) ─────────
   ctx = { PH: PHYSICS からこの節を外した字, DER, RD, BETA, SS, EQ, PP: 構成案から段落を外した字, LIBS: {path: 字} } */
export function checkSection(sec, ctx) {
  const out = [], norm = (s) => s.replace(/\n[ \t]*/g, '');
  const i6 = ctx.PH.indexOf('\n## 6. '), PH15 = i6 >= 0 ? ctx.PH.slice(0, i6) : '';
  const F = { PH: norm(PH15), PHall: norm(ctx.PH), DER: norm(ctx.DER || ''), RD: norm(ctx.RD || ''), BETA: ctx.BETA || '', SS: ctx.SS || '', EQ: norm(ctx.EQ || '') };
  // ① 原仮定者の文が、言葉を変えずに在る(日付の字つき)
  for (const [k, o] of Object.entries(ORIGINAL)) if (sec.indexOf(W + '「' + o + '」') < 0) out.push('原仮定者の文(' + k + ')が言葉を変えずに無い');
  // ② 前からの文は、節に在り、公開の木(この節と段落を外した残り)の、同じ日付の行に在る
  const baseLines = (ctx.PH + '\n' + ctx.PP).split('\n');
  for (const [w, o] of PRIOR) {
    if (sec.indexOf(w + '「' + o + '」') < 0) out.push('前からの文が節に無い: ' + o.slice(0, 12));
    if (!baseLines.some((l) => l.indexOf('「' + o + '」') >= 0 && l.indexOf(w.slice(w.indexOf('('))) >= 0)) out.push('前からの文が、公開の木に同じ日付で無い: ' + o.slice(0, 12));
  }
  // ③ 引いた字が、節に「」で在り、出どころのファイルにそのまま在る
  for (const [f, lab, s] of CITES) {
    if (sec.indexOf('「' + s + '」') < 0 && sec.indexOf('`' + s + '`') < 0) out.push('引いた字が節に無い(' + lab + '): ' + s.slice(0, 14));
    if (F[f].indexOf(s) < 0) out.push('引いた字が出どころ ' + f + ' にそのまま無い(' + lab + '): ' + s.slice(0, 14));
  }
  // ④ 数え方の表: 行の字・出どころの lib の字
  for (const [s, q, k, fl, t] of METHOD_ROWS) {
    const row = '| ' + [s, q, k, '`' + fl + '`「' + t + '」'].join(' | ') + ' |';
    if (sec.indexOf('\n' + row + '\n') < 0) out.push('数え方の表の行が無い: ' + s);
    if (METHOD_KINDS.indexOf(k) < 0) out.push('数え方の字の型: ' + s);
    if (!ctx.LIBS || (ctx.LIBS[fl] || '').indexOf(t) < 0) out.push('数え方の出どころの字が lib に無い: ' + fl);
  }
  if (!ctx.LIBS || (ctx.LIBS['tests/lib-w361c-r96box.mjs'] || '').indexOf("import * as L from './lib-w358bl-box96.mjs'") < 0) out.push('〔第361便c〕の lib が箱の lib を読む字が無い');
  // ⑤ ノブの表: 表の行の数が、本の宣言の字と同じ(表から読んで、本の塊の字で照らす)
  { const i = sec.indexOf('\n' + KNOB_HEAD + '\n'), ls = i >= 0 ? sec.slice(i + 1).split('\n').slice(2, 6) : [];
    if (ls.length !== 4) out.push('ノブの表が無いか、行が 4 つでない');
    ls.forEach((l, n) => {
      const c = l.replace(/^\| /, '').replace(/ \|$/, '').split(' | '), [id] = E1[n], b = ctx.BETA ? blockOf(ctx.BETA, id) : '';
      const pc = (/phaseChange:\{( bondN:[^}]*)\}/.exec(b) || [])[1] || '', tw = (/thermalWalls:\{ top:\{([^}]*)\}/.exec(b) || [])[1] || '', ph = (/physics:\{([^\n]*)/.exec(b) || [])[1] || '';
      const has = (s, k, v) => new RegExp('(?:^|[{,\\s])' + k + ':' + String(v).replace('.', '\\.') + '(?![\\d.])').test(s);
      const am = /^([\d.]+)\((\d+)°\)$/.exec(c[4] || ''), wt = (c[6] || '').split('・'), sw = /^t = (\d+) で ([\d.]+)$/.exec(c[7] || '');
      const ok = c.length === 12 && c[0].indexOf('`' + id + '`') >= 0 && b.indexOf('emergence:"' + c[1] + '"') >= 0 && has(pc, 'bondN', c[2]) && has(pc, 'bondK', c[3])
        && (c[4] === 'なし' ? !/angK:/.test(pc) : !!am && has(pc, 'angK', am[1]) && Number(am[2]) === Math.round(360 / Math.max(2, Number(c[2])))) && has(ph, 'kRep', c[5])
        && wt.length === 2 && has(tw, 'T', wt[0]) && has(tw, 'rate', wt[1]) && (c[7] === 'なし' ? !/T2:/.test(tw) : !!sw && has(tw, 'tSwitch', sw[1]) && has(tw, 'T2', sw[2]))
        && new RegExp('tInt:' + String(c[8]).replace('.', '\\.') + '(?![\\d.])').test(b.slice(b.indexOf('bodies:['))) && new RegExp('\\bn:' + c[9] + '\\b').test(b.slice(b.indexOf('bodies:[')))
        && b.indexOf('size:' + c[10] + ',') >= 0 && has(ph, 'kFrame', c[11]);
      if (!ok) out.push('ノブの表の ' + (n + 1) + ' 行目(' + id + ')が本の宣言の字と同じでない');
    }); }
  // ⑥ 検査の窓の表: 本の claims と同じ
  for (const x of claimsBad(ctx.BETA || '')) out.push('検査の窓: ' + x);
  if (sec.indexOf('\n' + claimTable() + '\n') < 0) out.push('検査の窓の表が lib の字(本の claims)と同じでない');
  // ⑦ 札が、定めた所に在る
  const stepAt = (n) => { const a = sec.indexOf('**' + STEP[n] + '**'), z = n + 1 < STEP.length ? sec.indexOf('**' + STEP[n + 1] + '**') : sec.indexOf('**言わないこと。**'); return a >= 0 && z > a ? sec.slice(a, z) : ''; };
  const steps = STEP.map((_, n) => stepAt(n));
  if (steps.some((s) => !s)) out.push('段の小見出し 9 つが、順に無い');
  if (!/(数え方|表)\(読み/.test(steps[3])) out.push('札「読み」が第 4 段の表の頭に無い');
  if (steps[4].indexOf('読み: 機構の文') < 0) out.push('札「読み」が第 5 段の機構の文の所に無い');
  if (steps[5].indexOf('- 読み: 押し返し(熱)と、結合の予算') < 0) out.push('札「読み」が第 6 段の競合の所に無い');
  if (STEP[7].indexOf(TAG_PLAN) < 0 || steps[7].split('(' + TAG_PLAN + ')').length - 1 < 2) out.push('札「未決 —— 案」が第 8 段に無い');
  if (steps[7].split(TAG_DESK).length - 1 < 4) out.push('札「机の見積もり(測っていない)」が第 8 段に 4 つ無い');
  if (steps.some((s, n) => n !== 7 && s.indexOf(TAG_DESK) >= 0 && n !== 0)) out.push('札「机の見積もり」が第 8 段の外に在る');
  { const m = steps[7].match(/^- [①-⑧] /gm) || []; if (m.join('') !== ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'].map((x) => '- ' + x + ' ').join('')) out.push('第 8 段の ①〜⑧ が順に無い'); }
  { const m = steps[2].match(/^- \((\d+)\) /gm) || []; if (m.length !== REQ.length || m.some((x, k) => x !== '- (' + (k + 1) + ') ')) out.push('要件の番号 (1)〜(' + REQ.length + ') が通しでない'); }
  // ⑧ 対応の表の字の型
  { const i = sec.indexOf('\n' + MAP_HEAD + '\n'), ls = i >= 0 ? sec.slice(i + 1).split('\n').slice(2, 2 + MAP_ROWS.length) : [];
    if (ls.length !== MAP_ROWS.length || ls.some((l) => { const c = l.split(' | '); return c.length !== 3 || !MAP_KINDS.some((k) => c[1].startsWith(k)); })) out.push('対応の表の行の数か、「在る/形が違う/無い」の字'); }
  // ⑨ 機構の文が、節の頭(見出しから位置づけの段まで)に、要点の段として在る
  { const a = sec.indexOf(HEAD), z = sec.indexOf('**' + STEP[0] + '**'), lead = a >= 0 && z > a ? sec.slice(a, z) : '';
    if (lead.indexOf('\n\n' + MECH_LEAD + '\n\n') < 0) out.push('機構の文の要点の段が、見出しから位置づけの段までの間に、lib の字のまま無い');
    if (sec.split(MECH_LEAD).length !== 2) out.push('要点の段が 1 回でない'); }
  // ⑩ 書かない語
  for (const x of ngBad(sec)) out.push('書かない語: ' + x);
  return out;
}

/** 機構の文が 3 か所(PHYSICS の節・構成案・AI_SPEC §456)に 1 字も違わずに在るか */
export function mechBad(sec, pp, ai) {
  const out = [], q = '「' + MECH_SENTENCE + '」';
  if (sec.indexOf(MECH_LEAD) < 0) out.push('PHYSICS の節に、機構の文の要点の段が無い');
  if (pp.indexOf(PLAN_PARA) < 0 || PLAN_PARA.split(q).length !== 2 || pp.split(q).length - 1 < 1) out.push('構成案の段落に、機構の文が 1 回無い');
  if (ai.split(q).length !== 2 || ai.indexOf('- AI が読むときの要点: ') < 0) out.push('AI_SPEC §456 の「AI が読むときの要点」に、機構の文が 1 回無い');
  return out;
}

/** 変異の自己試験(どれも checkSection か planBad で落ちる筈) */
export function mutations(sec, pp) {
  const r1 = (a, b) => (sec.indexOf(a) >= 0 ? sec.replace(a, () => b) : null);
  const kh = sec.indexOf('\n' + KNOB_HEAD + '\n'), krow = kh >= 0 ? sec.slice(kh + 1).split('\n')[2] : '';
  return [
    ['ノブの表の数を 1 つ変える', krow ? r1(krow, krow.replace(/\| (\d+) \| (\d+) \| /, (m, a, b2) => '| ' + (Number(a) + 1) + ' | ' + b2 + ' | ')) : null, 'sec'],
    ['原仮定者の文を 1 字変える', r1('近付けない効果に由来する。', '近付けない効果に由来した。'), 'sec'],
    ['§5 から引いた字を 1 字変える', r1('遠方漸近は 1/d³ 斥力', '遠方漸近は 1/d² 斥力'), 'sec'],
    ['札「未決 —— 案」を外す', r1('どれも、決めていない(' + TAG_PLAN + ')。', 'どれも、決めていない。'), 'sec'],
    ['結果の言い切りの語を足す', r1('この節は、論文 5(熱と圧力)の検証の経過の記録である', 'この節は、論文 5(熱と圧力)の検証の経過の記録で、密度の 1 乗を' + rv('たし認確')), 'sec'],
    ['検査の窓を 1 つ変える', r1('| 1.6〜3.0 |', '| 1.5〜3.0 |'), 'sec'],
    ['機構の文の「２」を半角にする(要点の段)', r1(MECH_LEAD, MECH_LEAD.replace('２', '2')), 'sec'],
    ['機構の文を 1 字変える(要点の段)', r1(MECH_LEAD, MECH_LEAD.replace('近付けない」', '近づけない」')), 'sec'],
    ['要点の段を抜く', r1(MECH_LEAD + '\n\n', ''), 'sec'],
    ['要点の段を節の末へ動かす', sec.indexOf(MECH_LEAD) >= 0 ? sec.replace(MECH_LEAD + '\n\n', '') + '\n\n' + MECH_LEAD : null, 'sec'],
    ['構成案に見出しを足す', pp.indexOf(PLAN_PARA) >= 0 ? pp.replace(PLAN_PARA, () => PLAN_PARA + '\n\n### ㉖ 足した見出し') : null, 'pp'],
  ];
}
