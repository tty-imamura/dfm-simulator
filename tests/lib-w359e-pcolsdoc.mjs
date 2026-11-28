// 第359便e(統括の検証項目 R533): **論文 5 の引きずりの数え直しと、気体の圧力の探索の否定の結果の記録 —— 文書の lib** —— 純関数(ファイルを読まない・import しない)。
//   正本 tests/out/pcols-359e.json(器 tests/exp-w359e-pcols.mjs —— 並べ方の対照・壁の箱の粒 64・216・3 つの列 × 3 つの冪の粒 64)と、
//   探索の走行の記録 tests/data-w359e-pcolsrec.json(粒 512・1000 の壁の箱ほか —— 作り直しの段を持たない)・否定の結果の記録 tests/data-w359e-gasnegrec.json から、表と数の文を作る。
//   QA docs.pcols359e が、PHYSICS〔第359便e〕と構成案の論文 5 の ⑯(表 6h)がこの出力と逐語かを見る。
//   **列を選ばない。どの数え方を「圧力」と呼ぶかは選ばない。否定の結果の表は「この器・この粒の数・この置き方では、線に乗らなかった」の表。**
export const DOC_VERSION = 'w359e-pcolsdoc-1';

/** 原仮定者の文(言葉を変えずに引く —— 出どころは日付で指す) */
export const ORIGINAL = Object.freeze([
  ['原仮定者の回答(2026-11-26)', '反発するので斥力に見えたが、斥力では合わなかった。回転の並進引きずりがフィットした'],
  ['原仮定者の回答(2026-11-26)', '推奨'],
  ['原仮定者の文(2026-11-27)', '「スピン＝熱」と「引きずり＝圧力」以外は、現状の物理化学に合わせて着地させる。2Dはアナロジー'],
]);
/** 読み(原文と分ける) */
export const READ = Object.freeze([
  '1 つめの回答は、論文 5 の圧力の数え方の候補の中で、引きずる側の回転の分(〔第356便i〕の (S1))を主の候補に置く読み。',
  '「推奨」は、引きずる側の回転の分を主の候補に置き、二次元の箱と、粒を増やした箱で数え直してから、列として書く案への回答。本節の前半は、その数え直しを、宣言した小さい表の器 1 本に包み直したもの。',
  '3 つめの文は、気体の圧力の着地の方針。本節の後半は、主の列と仮説の側の形に着くまでに数えて外した形の、短い記録(否定の結果も資産として残す)。',
]);
export function originalTable() {
  return ['| 出どころ | 原文 |', '|---|---|', ...ORIGINAL.map(([s, o]) => `| ${s} | 「${o}」 |`)].join('\n');
}
export function readList() { return READ.map((r, i) => `${i + 1}. ${r}`).join('\n'); }

const f3 = (x) => (x === null || x === undefined || !Number.isFinite(x) ? '—' : Number(x).toFixed(3));
const f2 = (x) => (x === null || x === undefined || !Number.isFinite(x) ? '—' : Number(x).toFixed(2));
const sg3 = (x) => (x === null || x === undefined || !Number.isFinite(x) ? '—' : (x < 0 ? '−' : '+') + Math.abs(x).toFixed(3));
const pm = (s) => (!s ? '—' : `${f3(s.mean)} ± ${f3(s.half)}`);
const DJ = { 3: '三次元', 2: '二次元' };
const COLJ = { A: '(ア) 絶対値の流れ', S: '(ア′) 符号つきの流れ', C: '(ア″) 位置の進みの流れ' };
/** ± の定義(表の注に 1 行) */
export const PM_NOTE = '表の注: ± は種 3 本の幅(最大 − 最小 の半分 —— 回転だけの箱は種 8 本・否定の結果の表は各行に書いた誤差)。「散る」は、尺度の走り直しで 0 に潰れた葉(数を書かない —— 種の数を添える)。SE は種 3 本の標準誤差。「幅の内/外」は、2 つの数の差の大きさと、2 つの幅の和の比べ。冪の窓は 0.9〜1.1。';
/** 節の名(構成案から指す字) */
export const SEC_NAME = '〔第359便e〕';
export const SRC_REC = '探索の走行の記録(作り直しの段を持たない —— lib の口と引数は記録に在る)';

/* ───────── (A) 引きずりの数え直し ───────── */
const latFromRec = (R, Dm, N) => R.rows.find((r) => (r.qty === 'lat' || r.qty === 'latOld') && r.Dm === Dm && r.N === N);
const mk = (d) => (d.within === '幅の内' ? '内' : `**外**(${sg3(d.d)})`);
/** 表 lat 並べ方を直した対照(器 = 三次元 64・216・二次元 64/記録 = 三次元 512・二次元 225・529) */
export function latTable(J, R) {
  const lines = ['| 次元・粒 | (ア) 直した / 直さない | (ア′) 直した / 直さない | (ア″) 直した / 直さない | 差の印((ア)・(ア′)・(ア″)) | 出どころ |', '|---|---|---|---|---|---|'];
  for (const r of J.sum.lat) lines.push(`| ${DJ[r.Dm]} ${r.N} | ${pm(r.fix.A)} / ${pm(r.old.A)} | ${pm(r.fix.S)} / ${pm(r.old.S)} | ${pm(r.fix.C)} / ${pm(r.old.C)} | ${['A', 'S', 'C'].map((a) => mk(r.diff[a])).join('・')} | 器 |`);
  for (const [Dm, N] of [[3, 512], [2, 225], [2, 529]]) { const r = latFromRec(R, Dm, N);
    if (r.qty === 'lat') lines.push(`| ${DJ[Dm]} ${N} | ${pm(r.fix.A)} / ${pm(r.old.A)} | ${pm(r.fix.S)} / ${pm(r.old.S)} | ${pm(r.fix.C)} / ${pm(r.old.C)} | ${['A', 'S', 'C'].map((a) => mk(r.diff[a])).join('・')} | 記録 |`);
    else lines.push(`| ${DJ[Dm]} ${N} | — / ${pm(r.old.A)} | — / ${pm(r.old.S)} | — / ${pm(r.old.C)} | —(直した並べ方は数えていない) | 記録 |`); }
  return lines.join('\n');
}
/** 〔第356便i〕の粒 64 の数の但し書き(数は正本から) */
export function caveat356i(J) {
  const r = J.sum.lat.find((q) => q.Dm === 3 && q.N === 64);
  return `〔第356便i〕の表の、三次元の粒 64 の (T+S1) の比 ${f3(J.sum.canon.pbcOld3D64Canon)} は、初めの並べ方で端の層が重なっていた数 —— 直した並べ方では ${f3(r.fix.A.mean)}(差 ${sg3(r.diff.A.d)}・2 つの幅の和 ${f3(r.diff.A.sumHalf)} の外)。三次元の粒 216 は直した並べ方でも幅の内で同じ(${f3(J.sum.lat[1].fix.A.mean)} / ${f3(J.sum.lat[1].old.A.mean)})。`;
}
/** 数の文: 並べ方の重なりの大きさと「1 を越える分 × L」 */
export function latLine(J, R) {
  const s = J.sum.lat, r512 = latFromRec(R, 3, 512);
  return `直した並べ方の (ア) の「1 を越える分 × 箱の一辺 L」は、三次元の粒 64・216 で ${f2(s[0].excessTimesL)}・${f2(s[1].excessTimesL)}(器)。直した並べ方の (T) の箱の (ア) ÷ 並進の運動の圧力は ${s.map((q) => f3(q.TfluxKin.mean)).join('・')}(三次元 64・216・二次元 64)。三次元の粒 512(記録)は (ア) ${f3(r512.fix.A.mean)} / ${f3(r512.old.A.mean)} で幅の内。刻み h/2(粒 64・種 0・直した並べ方)の (ア) の相対の差は 三次元 ${f3(s[0].step.A.rel)}・二次元 ${f3(s[2].step.A.rel)}(${s[0].step.A.step}・${s[2].step.A.step})。`;
}
const wallRec = (R, box, N) => R.rows.find((r) => r.qty === 'wall' && r.box === box && r.N === N);
const wallAt = (J, R, box, N) => (N <= 216 ? Object.assign({ src: '器' }, J.sum.wall[N].boxes[box]) : Object.assign({ src: '記録' }, wallRec(R, box, N)));
const WALL_N = Object.freeze([64, 216, 512, 1000]);
/** 表 wall 壁の箱と壁を源にする箱の (T) との比(粒 64・216 = 器/512・1000 = 記録) */
export function wallTable(J, R) {
  const lines = ['| 粒 | 壁の箱の比 | SE | 壁を源にする箱の比 | SE | (T) の P ÷ (ρT)(壁の箱) | 出どころ |', '|---|---|---|---|---|---|---|'];
  for (const N of WALL_N) { const w = wallAt(J, R, 'wall', N), s = wallAt(J, R, 'wallsrc', N);
    lines.push(`| ${N} | ${pm(w.ratio)} | ${f3(w.ratioSe)} | ${pm(s.ratio)} | ${f3(s.ratioSe)} | ${f3(w.PoverRhoT_T.mean)} | ${w.src} |`); }
  return lines.join('\n');
}
/** 表 wallsplit 比の分け方(壁に入る率 × 1 回あたりの力積 —— 恒等式)と、壁の近くの層(厚さ 1)の数え口 */
export function wallSplitTable(J, R) {
  const lines = ['| 箱・粒 | 比 | 壁に入る率 | 1 回あたりの力積 | 運ばれて入った割合 | 近くの層に居る割合 | 近くの層の引きずりの速さの法線の成分 ÷ (T) の慣性の速さ | 出どころ |', '|---|---|---|---|---|---|---|---|'];
  for (const box of ['wall', 'wallsrc']) for (const N of WALL_N) { const o = wallAt(J, R, box, N);
    lines.push(`| ${box === 'wall' ? '壁' : '源'} ${N} | ${f3(o.ratio.mean)} | ${pm(o.rateEnter)} | ${pm(o.impulsePer)} | ${f3(o.carriedFracS1.mean)} | ${pm(o.nearFrac)} | ${f2(o.nearUnOverV.mean)} | ${o.src} |`); }
  return lines.join('\n');
}
/** 表 wallpow 壁の箱の (T+S1) の 3 つの冪(箱・粒の数・温度) */
export function wallPowTable(J, R) {
  const c = (p) => `${pm(p.aBox)}・${pm(p.aN)}・${pm(p.aT)}`, w = (p) => (['aBox', 'aN', 'aT'].every((a) => p[a].win === '内') ? '内' : '外を含む');
  const lines = ['| 箱 | 粒 64(種 3 本 —— 器) | 窓 | 粒 216(種 0 —— 器) | 粒 216(種 3 本 —— 記録) | 窓(種 3 本) |', '|---|---|---|---|---|---|'];
  for (const box of ['wall', 'wallsrc']) { const a = J.sum.wall[64].boxes[box].powS1, b = J.sum.wall[216].boxes[box].powS1, r = R.rows.find((q) => q.qty === 'wallPow216' && q.box === box).powS1;
    lines.push(`| ${box === 'wall' ? '壁の箱' : '壁を源にする箱'} | ${c(a)} | ${w(a)} | ${f3(b.aBox.mean)}・${f3(b.aN.mean)}・${f3(b.aT.mean)} | ${c(r)} | ${w(r)} |`); }
  return lines.join('\n');
}
/** 表 pow3 3 つの列 × 3 つの冪(器 = 三次元・二次元の粒 64/記録 = 三次元の粒 216) */
export function pow3Table(J, R) {
  const lines = ['| 箱 | 列 | 箱の冪 | 粒の数の冪 | 温度の冪 | 窓 | 中の点の (T) との比 | 出どころ |', '|---|---|---|---|---|---|---|---|'];
  const rec = R.rows.find((r) => r.qty === 'pow3');
  for (const [o, src] of [...J.sum.pow3.map((q) => [q, '器']), [rec, '記録']]) for (const c of ['A', 'S', 'C']) { const p = o.S1[c], out = ['aBox', 'aN'].filter((a) => p[a].win === '外').length;
    lines.push(`| ${DJ[o.Dm]} ${o.N0} | ${COLJ[c]} | ${pm(p.aBox)} | ${pm(p.aN)} | ${pm(p.aT)} | ${out ? `**外**(密度の ${out} つ)` : (p.aT.win === '内' ? '内' : '外')} | ${pm(o.midRatio[c])} | ${src} |`); }
  return lines.join('\n');
}
const fs3 = (x) => (x < 0 ? '−' + f3(-x) : f3(x));
const rotCell = (s) => (!s || !s.n ? `散る(${s ? s.nZeroSeeds : 8} 本とも)` : `${fs3(s.mean)} ± ${f3(s.half)}(${s.n} 本${s.nZeroSeeds ? `・散る ${s.nZeroSeeds} 本` : ''})`);
/** 表 rot 回転だけの箱(三次元 —— 記録・種 8 本・測る步 2 倍)。「散る」= settle が 0 に潰した葉(種の数を添える) */
export function rotTable(R) {
  const lines = ['| 向き | 係数 P ÷ (ρ I ω²) | 散り ÷ 平均 | 箱の冪 | 粒の数の冪 | 回転のエネルギーの冪 | 刻み h/2 の係数(種 0 —— 測る步 2 倍の種 0 からの差) | 測る步 1 倍の係数(種 0 —— 同じ) | 印 |', '|---|---|---|---|---|---|---|---|---|'];
  for (const mode of ['rand', 'z']) { const r = R.rows.find((q) => q.qty === 'rot' && q.spinMode === mode), d = Math.abs(r.step.coefH2 - r.step.coef) / r.step.coef, d1 = Math.abs(r.sm1.coef - r.step.coef) / r.step.coef;
    lines.push(`| ${mode === 'rand' ? '散らす' : 'そろえる'} | ${pm(r.coef)} | ${f3(r.coefCv)} | ${rotCell(r.aBox)} | ${rotCell(r.aN)} | ${rotCell(r.aE)} | ${f3(r.step.coefH2)}(種 0 の ${f3(r.step.coef)} から ${Math.round(d * 100)}%) | ${f3(r.sm1.coef)}(${Math.round(d1 * 100)}%) | ${mode === 'rand' ? '平均 ± 幅' : '刻みと測る長さに依る —— 定常の数と読まない'} |`); }
  return lines.join('\n');
}
/** 表 knob ノブ(係数 c_S1 × 重みの次数 n —— 記録・粒 64・種 3 本) */
export function knobTable(R) {
  const lines = ['| 次元 | 係数 c_S1 | 重みの次数 n | (T) との比 | 3 つの冪(箱・粒の数・温度) | 窓 | 比べる列 1.305 に |', '|---|---|---|---|---|---|---|'];
  for (const r of R.rows.filter((q) => q.qty === 'knob')) { const p = r.pow;
    lines.push(`| ${DJ[r.Dm]} | ${r.args.cS1} | ${r.args.n}${r.args.self ? '(自分の重み 2 倍)' : ''} | ${pm(r.ratio)} | ${p ? `${f3(p.aBox.mean)}・${f3(p.aN.mean)}・${f3(p.aT.mean)}` : '—(冪は数えていない)'} | ${p ? (p.inWin ? '内' : '外') : '—'} | ${r.reach} |`); }
  return lines.join('\n');
}
/** 表 6h(構成案と同じ表 —— 4 つの数え方の比の帯と冪の窓) */
export function table6h(J, R) {
  const s = J.sum.lat, rng = (v) => `${f3(Math.min(...v))}〜${f3(Math.max(...v))}`;
  const wr = WALL_N.map((N) => wallAt(J, R, 'wall', N).ratio.mean), sr = WALL_N.map((N) => wallAt(J, R, 'wallsrc', N).ratio.mean);
  const r512 = latFromRec(R, 3, 512), rec = R.rows.find((r) => r.qty === 'pow3'), cs = [...J.sum.pow3.map((q) => q.midRatio.C.mean), rec.midRatio.C.mean];
  const cDens = [...J.sum.pow3.flatMap((q) => [q.S1.C.aBox.mean, q.S1.C.aN.mean]), rec.S1.C.aBox.mean, rec.S1.C.aN.mean];
  const rr = R.rows.find((q) => q.qty === 'rot' && q.spinMode === 'rand'), rz = R.rows.find((q) => q.qty === 'rot' && q.spinMode === 'z');
  const lines = ['| 数え方 | (T) との比(三次元・ρ 0.08・種 3 本の平均) | 冪の窓 | 印 | 出どころ |', '|---|---|---|---|---|',
    `| 周期の箱・(ア) 絶対値の流れ(直した並べ方) | 粒 64・216・512 で ${f3(s[0].fix.A.mean)}・${f3(s[1].fix.A.mean)}・${f3(r512.fix.A.mean)} | 3 つの冪が内 | 1 を越える(1.305 に届かない) | 器(512 は記録) |`,
    `| 周期の箱・(ア′) 符号つきの流れ(直した並べ方) | 粒 64・216・512 で ${f3(s[0].fix.S.mean)}・${f3(s[1].fix.S.mean)}・${f3(r512.fix.S.mean)} | 3 つの冪が内 | 1 の近く | 器(512 は記録) |`,
    `| 周期の箱・位置の進みの流れ (ア″)(直さない並べ方) | 粒 64(三次元・二次元)・216 で ${rng(cs)} | **密度への冪が外**(${rng(cDens)}) | 1.305 を越えるが、冪が窓の外 | 器(216 は記録) |`,
    `| 壁の箱(壁に渡る力積) | 粒 64・216・512・1000 で ${wr.map(f3).join('・')} | 粒 64 で内 | 粒の数に依らず 1 を下回る(種の幅 ${f3(Math.min(...WALL_N.map((N) => wallAt(J, R, 'wall', N).ratio.half)))}〜${f3(Math.max(...WALL_N.map((N) => wallAt(J, R, 'wall', N).ratio.half)))}) | 器(512・1000 は記録) |`,
    `| 壁を源にする箱(M_w 10) | 粒 64・216・512・1000 で ${sr.map(f3).join('・')} | 粒 64・216 で内 | 1 を少し下回る | 器(512・1000 は記録) |`,
    `| 回転だけの箱(T 0・(ア″)・種 8 本) | 係数 散らす ${pm(rr.coef)}・そろえる ${pm(rz.coef)} | 回転のエネルギーの冪は散らす箱で内 | 散らす = 平均 ± 幅/そろえる = 刻みと測る長さに依る —— 定常の数と読まない | 記録 |`];
  return lines.join('\n');
}

/* ───────── (B) 否定の結果の記録 ───────── */
const FORM = (G, id) => G.forms.find((f) => f.id === id);
/** 形ごとの行(数は否定の結果の記録の葉から —— 葉が見つからなかった数は書かない) */
export function negRows(G) {
  const v = (id) => FORM(G, id).values, rows = [];
  { const x = v(1); rows.push(['1 粒 1 つの箱に熱のやり取りの口(摩擦・スピンの伝達)を置き、粒の面の仕切りで 2 つの部屋をつないだ列', '粒ごとの熱のやり取りの口・動く仕切り(器と正本は、公開の木の外)', '熱の流れる向き(熱い側 → 冷たい側)・2 つの部屋の運動の温度', `偏りの無い始め(運動の温度 0.27 どうし・粒 32 + 32)から時間 ${x.t} で、仕切りの位置 ÷ 箱の長さ ${f3(x.XpOverLx)}・運動の温度 ${f3(x.Tk1)} 対 ${f3(x.Tk2)}`, '熱が冷たい側から仕切りの粒を通って熱い側へ流れ、仕切りが 1 つの所に落ち着かなかった(種 1 本の箱)。二原子の箱の 2 つの部屋では、熱は熱い側から冷たい側へ流れた —— この 1 行は、1 粒の箱の口についてだけ']); }
  { const x = v(2); rows.push(['2 座標変換として掛けた引きずりだけ(源 = 分子の重心の速さと回転)', '二原子の周期の箱に、座標変換の形の引きずりだけを戻す(器と正本は、公開の木の外)', '押し ÷ (密度 × 温度)の、引きずりあり − なし', `密度 ${x.map((q) => q.n).join('・')} で ${x.map((q) => `${sg3(q.dZ)} ± ${f3(q.dZse)}`).join('・')}(種 6 本の差の平均 ± 標準誤差)`, '押しはほとんど動かず(差 0〜2%)、密度に比例して 0 へ向かう形にもならなかった']); }
  { const x = v(3); rows.push(['3 近づけない距離を、密度(粒の間の平均の距離)から取る形', '近づけない距離 ∝ 平均の距離(器と正本は、公開の木の外)', '薄い側の切片(押し ÷ (分子の密度 × 温度)を密度 0.01 以下で直線に当てた切片)—— 理想の二原子は 1', `切片 ${x.map((q) => f3(q.z0)).join('・')}(温度 ${x.map((q) => q.T0).join('・')})`, '薄くしても、理想気体へ寄らない(近づけない距離も伸びる)。分子が出来ない']); }
  { const x = v(4); rows.push(['4 近づけない距離を、回転のエネルギーだけに依らせる形', '近づけない距離 ∝ 回転のエネルギーの p 乗(p 0.1・0.23・0.5)—— lib `tests/lib-w358d-balance.mjs`・比べの列と表は `tests/lib-w358c-realgas.mjs`', '回転 ÷ 並進(回転のエネルギー ÷ (1.5 × 温度))—— 等分配の線 2/3', `回転のエネルギーだけ: ${x.rot.map((q) => `p ${q.p} で ${f3(q.min)}〜${f3(q.max)}`).join('・')}(全体 ${f3(x.rotAll.min)}〜${f3(x.rotAll.max)}・${x.rotAll.n} 点)/対のエネルギーに依らせる比べの列: ${f3(x.pair.min)}〜${f3(x.pair.max)}(${x.pair.n} 点)/定数: ${f3(x.constant.min)}〜${f3(x.constant.max)}`, '回転のエネルギーだけに依らせると、回転 ÷ 並進が 2/3 から崩れた(返しの前後で変わらない量に依らせる比べの列では、密で熱い所のほかは保たれた)']); }
  { const x = v(5); rows.push(['5 近づく速さを、分子の重心の速さ・端の原子の速さで測る形(仮説の側の形の中で)', '近づけない距離 = 置いた強さ × スピンの半径 × (スピンの速さ ÷ 近づく速さ)の「近づく速さ」の測り方 —— lib `tests/lib-w358aq-enc.mjs`・端の原子の口は `tests/lib-w358ap-r6.mjs`', '孤立の対の回転 ÷ 並進(線 2/3)・時を逆にして戻るか', `端の原子(結びの長さ ${x.d}): ${f3(x.mean)} ± ${f3(x.se)}(${x.n} 本の平均 ± 標準誤差・範囲 ${f3(x.min)}〜${f3(x.max)})/重心の速さの形は〔第359便b〕の節と記録`, '等分配が線から崩れた(重心の速さの形は、時を逆にして戻らない —— 〔第359便b〕)。対の全エネルギーで測る形を候補に残した']); }
  { const x = v(6); rows.push(['6 角速度を一定に置いた、口の式(引きずり回転 → ジャイロトルク → 力)と引き合いの釣り合い', '口の強さの比 x を 0.03〜100 に振り、釣り合いの距離の根を数える(器と正本は、公開の木の外)', '釣り合いの根と、その安定の印', `根 ${x.nRoots} 本(x ${x.xWithRoot[0]}〜${x.xWithRoot[x.xWithRoot.length - 1]}・距離 ${f3(x.rRange[0])}〜${f3(x.rRange[1])})のうち安定 ${x.nStable} 本・x ${x.xNoRoot[0]} 以上は根なし`, '角速度を一定に置いた形では、安定な釣り合いが出ない(公転の角速度を入れた形は、読みが変わる —— この表には載せない)']); }
  { const x = v(7); rows.push(['7 毎步、その時の相対の速さで近づけない距離を当て直して返す則', '内に居て近づく対だけを、毎步の速さで決めた距離で返す(器と正本は、公開の木の外)', '箱の温度の時の並び(釣り合いの温度に着くか)', `粒 32・密度 ${x.n}・始めの温度 ${x.T0}: 時間 ${x.series.map((q) => q.t).join('・')} で温度 ${x.series.map((q) => f3(q.T)).join('・')}`, '箱が、釣り合いの温度に着かなかった(温度が下がり続けた)。出会いの始めの速さで決めて変えない形とは別']); }
  { const x = v(8); rows.push(['8 近づけない距離を、届く長さ(引き合いの切る距離)から取る形', '近づけない距離 = 届く長さ(器と正本は、公開の木の外)', '薄い側の切片 —— 理想の二原子は 1・単原子は 2', `切片 ${x.map((q) => `${f3(q.z0)}(温度 ${q.T0})`).join('・')}`, '分子は出来るが、薄いほど分かれ、薄い側の切片は単原子の 2 の側へ寄った(2 つの粒の間の力だけで結ぶ形)']); }
  return rows;
}
export function negTable(G) {
  return ['| 形 | 置いたもの | 見た量と線 | 数(' + SRC_REC + ') | 外した訳(この器・この粒の数・この置き方では、線に乗らなかった) |', '|---|---|---|---|---|', ...negRows(G).map((r) => '| ' + r.join(' | ') + ' |')].join('\n');
}
/** 後から改めた読みの注(言葉だけ) */
export const NEG_NOTES = Object.freeze([
  '3: 一度は「外れは分子が出来ない 1 点だけ」と読んだが、薄くしても理想気体へ寄らないので主の候補には戻さない、と読みを改めた。',
  '4: 回転 ÷ 並進の帯は、探索の正本の行の最小と最大(数の出どころが 2 通り在ったので、正本の行の数を使う)。',
  '5: 端の原子の結びの長さ 0.6 の数と、時の逆の外れ・b の比の数は、葉が見つからなかったので数を書かない。',
  '6: 角速度を一定に置いていたことが「不安定」の元で、公転の角速度を入れた形では、釣り合いは安定と読みを改めた(その形はこの表に載せない)。',
  '7: 「真っ直ぐには近付けない」の形が外れた、という意味ではない —— 遠くから近づく 2 粒の 1 回のすれ違いの式を、結ばれて回り続ける対に毎步当て直している所が弱い、と読んだ。',
  '1・7: 熱の流れの積みの数・等分配の帯・時の逆の外れの数は、葉の意味を lib と器の字で追えなかったので数を書かない。',
]);
export function negNotes() { return NEG_NOTES.map((t) => `- ${t}`).join('\n'); }

/** 節に載せる表と数の文の全部(QA が逐語で照らす) */
export function sectionBlocks(J, R, G) {
  return { original: originalTable(), read: readList(), pmNote: PM_NOTE, lat: latTable(J, R), caveat: caveat356i(J), latLine: latLine(J, R), wall: wallTable(J, R), wallSplit: wallSplitTable(J, R), wallPow: wallPowTable(J, R),
    pow3: pow3Table(J, R), rot: rotTable(R), knob: knobTable(R), t6h: table6h(J, R), neg: negTable(G), negNotes: negNotes() };
}
