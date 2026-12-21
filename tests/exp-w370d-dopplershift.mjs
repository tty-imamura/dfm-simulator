// 第370便d: **ドップラー効果の式(2026-12-12)と、局所光速・重力赤方偏移の机**(原仮定者の文 2026-12-13「ドップラー効果の式については、局所光速と重力赤方偏移の関係を比較する検証を行う」)
//   止まった点質量の場 ψ(r) = k/r の中で、視線に沿って動く発光体から受け手へ、波の山を 2 つ、光の則(山は、その場の局所光速 c_loc = c₀ e^(−2ψ) で進む)で運び、
//   山の間隔を、両方の時計(時計の則 dτ/dt = N √(1 − (w/c_loc)²)・N = e^(−ψ))で読んで、振動数の比(受け手の読む振動数 ÷ 発光体の振動数)を数える。
//   これを、式 f₂ = (c₂ − v₂)/(c₁ − v₁) × f₁ × √(1 − (v₁/c₁)²)/√(1 − (v₂/c₂)²) の c₁・c₂ の読み 3 つと並べる:
//     読み 1 = c は、その場の局所光速 c₀ e^(−2ψ)(v も同じ座標の速さ —— 式の字のまま・時計の重力の成分は足さない)
//     読み 2 = c は、その場の当事者が自分の時計と尺で測る光速(どこでも c₀ —— β = v/c_loc は同じ・時計の重力の成分は足さない)
//     読み 3 = 読み 2 に、時計の重力の成分 N₁/N₂ を、運動の成分と同じ様に掛ける
//   **どの読みも選ばない** —— 運んだ比と読みの差は、数えの結果の記録(門にしない)。門は、運んだ比が走らせる前に置いた宣言の値と合う事・零試験・走らせ直しだけ。
// 則の在りか(公開の文書): 時計と光の式は、指数の形(docs/PHYSICS.md・docs/EQUATIONS.md の時計の則と局所光速の項)。式は docs/PHYSICS.md〔第369便 — 統括〕の 2026-12-12 の段落の字。
// 実の数の行(止まった 2 つの時計・発光体が下): 入力の組を 2 つ、列で並べる ——
//   主の列 = 照合の表の今の入力の組(beta/index.html の GR_SI_INPUTS —— G 6.6743e-11・地球 5.972e24 kg・地上 6.371e6 m・GPS の軌道 2.6562e7 m・太陽 1.989e30 kg・6.96e8 m)。
//     この器は html を読まないので、値を注つきの定数で持つ(docs.dopplershift370d が、html の字と同じ事を見る)。
//   第 2 の列 = 名目の定数の組(G 6.674e-11・太陽の GM 1.32712440018e20 m³/s²・太陽の半径 6.957e8 m —— 地球の 3 つは同じ)。塔の高さ 22.5 m は両方の列で同じ。
// 桁の落ちない数え方: 実の数は、差 d = ψ₁ − ψ₂ を差の式(GM/c² × (r₂ − r₁)/(r₁ r₂)・遠方は GM/(c² r₁))で作り、比 − 1 を Math.expm1 で
//   (N₁/N₂ − 1 = expm1(−d)・c₂/c₁ − 1 = expm1(2d))。運ぶ数えは、2 つの山の着く時刻の差を、短い区間の積分の和として直接作り(長い積分どうしを引かない)、
//   ニュートン法で解いて、Richardson の 2 段(δ・δ/2・δ/4)。積分はガウス・ルジャンドル 20 点。
// 言わないこと: 式を光の則から導いた、とは書かない(式は 2026-12-12 に置かれた定義)。干渉計の位相を、この式から作らない(2026-12-11 の定義のまま)。
//   観測と照合した、とは書かない(実の数の行は、入力の組からの数え)。
// 標準の形(一行の型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を第338便c の settleRun で包む。門が落ちる・尺度の走り直しで構造が変わる葉が在る —— 終了コード 1。
// 追記(2026-12-13 —— 原仮定者の文「式を拡張する。光のドップラー効果の式を「f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))」として再計算する」):
//   例ごとに足す列 —— ext(c = その場の局所光速・v = 絶対時間の速度)・extMeasured(c = その場で測る光速 c₀・v = その場の時計と尺で測る速度)・
//   extN(ext × N₁/N₂)・sqrtC1overC2(√(c₁/c₂))・dExt(ext − 運んだ比)・dExtN(extN − 運んだ比)。実の数の行に extMinus1・extNMinus1。
//   門 5 つ(gatesExt —— 幅は DECL.ext に、走らせる前に置いた)。前の読み 1・2・3 の列と、前の門 7 つは、そのまま(経過)。
//   重力の成分を、式の隣に時計の則として書くか、式の中に √(c₁/c₂) として入れるかは、選ばない(数は同じ —— 書き方の違い)。
// 追記(第371便e —— 原仮定者の文 2026-12-19。字のまま):
//   「決定力場を局所光速で進む光の方向を正とした場合の、「移動速度による変換」は「f_2 = f_1 * ((c_1-v_1)/c_1)/((c_2-v_2)/c_2)」と定義する。これにより、発光体から見て、自分の速度に関わらず、相対的に同じ距離は同じ位相の数で光が届く」
//   「光速に近付く事による当事者時間の遅れによるローレンツ変換は「f_2 = f_1 * ((1-(v_1/c_1)^2)/(1-(v_2/c_2)^2))^(1/2)」」・「重力による赤方偏移は「f_2 = f_1 * (c_1/c_2)^(1/2)」」
//   「これらを合わせると、光のドップラー効果の式は「f_2 = f_1 * ((c_1-v_1)/c_1)/((c_2-v_2)/c_2) * ((1-(v_1/c_1)^2)/(1-(v_2/c_2)^2))^(1/2) * (c_1/c_2)^(1/2)」となる」
//   「基準光速での周波数は「f_0 =  f_1 * ((c_1-v_1)/c_1) * (1-(v_1/c_1)^2)^(1/2) * (c_1/c_0)^(1/2)」であり、受け手では「f_2 =  f_0 / (((c_2-v_2)/c_2) * (1-(v_2/c_2)^2)^(1/2) * (c_2/c_0)^(1/2))」となる」・「λ_0 = c_0 / f_0」
//   例ごとに足す列 —— d1219Motion・d1219Lorentz・d1219Gravity(3 つの因子)・d1219(合わせた比)・d1219F0・d1219Lambda0・d1219F2FromF0(c₀ を介した鎖)・
//   dD1219(d1219 − 運んだ比)・d1219OverCarried(d1219 ÷ 運んだ比)。入力は前の列 ext と同じ(c = その場の局所光速・v = 絶対時間の速度・視線に沿った 1 次元)。
//   **記録の動く例が、この式と合わない事は、数えの結果の記録 —— 門にしない・閾を置かない・合わせに行かない**(記録の運んだ比は、発光体の時計の 1 周期ごとに山を 1 つ発する数え方)。
//   **記録の動く例を、式の確かめとして書かない。** 斜めや直交する光での v の読みと、動く発光体を止まった受け手が読む振動数にこの式を当てるかは、開いている問い(どの読みも選ばない)。
//   干渉計の計算の段(2026-12-19 の原文 —— l = c = f_1 = 6・v = 0 と v = 3 の往復の位相の数 12)を、原文の字の算術のまま、欄 mm1219 に再び数える。
//   門 3 つ(gates1219 —— 零試験・c₀ を介した鎖の閉じ・干渉計の原文の数)。前の列(読み 1・2・3・拡張した式)と、前の門 12 は、そのまま(経過)。
//   アプリの読み口 HP.dfmDoppler1d(beta/index.html)は、同じ字の式の純関数 —— この器は html を読まない。同じ入力で同じ値に成る事は、QA が html の読み口と、この正本の列を照らす。
// 追記(第372便e —— 原仮定者の文 2026-12-21。字のまま):「サニャック効果を重視し、位相を維持するドップラー効果は取り下げ、通常のドップラー効果の式に戻す」・
//   「移動速度は、光が進む方向の成分」(2026-12-21)。戻す先(字のまま):
//   「f_2 = f_1 * ((c_2-v_2)/c_2)/((c_1-v_1)/c_1) * ((1-(v_1/c_1)^2)/(1-(v_2/c_2)^2))^(1/2) * (c_1/c_2)^(1/2)」(2026-12-14)・
//   「DFMでは、f_1から、λ_0を介して、f_2を求める計算手順を推奨する」「c_0 / λ_0 = f_1 * 1/((c_1-v_1)/c_1) * (1-(v_1/c_1)^2)^(1/2) * (c_1 / c_0)^(1/2)」
//   「λ_0 = (c_0 / f_1) * ((c_1-v_1)/c_1)) / ((1-(v_1/c_1)^2)^(1/2) * (c_1 / c_0)^(1/2))」「f_2 = ((c_0/λ_0) * ((c_2-v_2)/c_2)) / ((1-(v_2/c_2)^2)^(1/2) * (c_2 / c_0)^(1/2))」(2026-12-16)。
//   λ_0 の字の括弧 1 つ(「((c_1-v_1)/c_1))」)は字のまま引き、数えは閉じた括弧の読み((c_0/f_1) × ((c_1−v_1)/c_1) ÷ (…))。速度は、光の進む向きを正(前の列と同じ取り方)。
//   例ごとに足す列 —— d1214Motion・d1214Lorentz・d1214Gravity(3 つの要素)・d1214(並びの式 —— アプリの読み口 HP.dfmDoppler1d と同じ演算の順)・
//   d1216C0OverLambda0・d1216Lambda0・d1216F2(2026-12-16 の手順 —— f₁ → λ₀ → f₂)・dD1214(d1214 − 運んだ比)。入力は前の列 ext・d1219 と同じ。
//   門 4 つ(gates1214 —— 幅は DECL.d1214 に、走らせる前に置いた): 2 列と運んだ比の差(相対 1e-9 —— 前の gatesExt の幅)・手順の列と並びの式の差(c₀ が消える —— 相対 1e-12)・零試験。
//   2026-12-19 の列(d1219*)・干渉計の段(mm1219)・門 gates1219 は、取り下げた定義(2026-12-21)の記録として残す —— 凍らせた式 doppler1219 で数え、合わせた判定 ok に入れ続ける
//   (記録が壊れていない事の門)。アプリの読み口は、取り下げた定義の因子を返さない。読み口の返す鍵 lambda0 は、同じ名で中身が 2026-12-16 の λ₀ に替わった
//   (前の c₀/f₀ の値は、この器の列 d1219Lambda0)。
// 使い方: node tests/exp-w370d-dopplershift.mjs   W370D_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w370d-dopplershift-3';
export const OUT_MAIN = 'tests/out/dopplershift-w370d.json';
export const TARGET = 'tests/exp-w370d-dopplershift.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'どの読みも選ばない —— 運んだ比と読み 1・2・3 の差は、数えの結果の記録(門にしない)',
  '式を光の則から導いた、とは書かない(式は 2026-12-12 に置かれた定義)',
  '干渉計の位相を、この式から作らない(2026-12-11 の定義のまま)',
  '観測と照合した、とは書かない(実の数の行は、入力の組からの数え)',
  '確かめた範囲は、止まった点質量の場・視線に沿った運動だけ',
  // 追記(2026-12-13)
  '拡張した式(2026-12-13)の重力の成分を、式の隣に時計の則として書くか、式の中に √(c₁/c₂) として入れるかは、選ばない(数は同じ)',
  '拡張した式で数えたのは、止まった点質量の場・視線に沿った運動だけ(横向きの運動・動く場は数えていない)',
  // 追記(2026-12-19 の式)
  '2026-12-19 の式と、記録の運んだ比の差は、数えの結果の記録(門にしない・閾を置かない・合わせに行かない)—— 記録の動く例を、式の確かめとして書かない',
  '2026-12-19 の式は、視線に沿った 1 次元の入力だけで数えた —— 斜めや直交する光での v の読みと、動く発光体を止まった受け手が読む振動数にこの式を当てるかは、開いている問い(どの読みも選ばない)',
  '2026-12-19 の式を、光の則から作った物とは書かない(置かれた定義)',
  // 追記(第372便e —— 2026-12-21 の文)
  '2026-12-19 の移動速度による変換と、それを入れた式・f₀・f₂・干渉計の段(往復 12)は、取り下げた定義(2026-12-21)—— 比べる列として残す(今の姿として書かない)',
  'アプリの読み口の返す鍵 lambda0 は、同じ名で中身が替わった(2026-12-19 の c₀/f₀ → 2026-12-16 の λ₀)—— 前の値は、この器の列 d1219Lambda0',
  '2026-12-14 の式と 2026-12-16 の手順を、光の則から作った物とは書かない(置かれた定義)・記録の例が合う事を、観測と合った、とは書かない']);

// 宣言(走らせる前に置いた —— 門の幅と、比べる値)
export const DECL = Object.freeze({
  c0: 1, kStrong: 0.1, r1: 1, r2: 5,
  delta: 1e-3, richardson: 'R(δ)・R(δ/2)・R(δ/4) の 2 段', gaussPoints: 20, nseg: 64,
  relCarry: 1e-9,          // 運んだ比: 宣言の値と・N₁/N₂ と(止まった 1 例)・読みと(場が同じ 2 例)
  relZero: 1e-12,          // 零試験(運んだ比 = 1)
  relReal: 1e-12,          // 実の数: 別の数え(50 桁の小数)の印字 13 桁と
  // 運んだ比の宣言の値(別の数え —— 50 桁の小数・山を運ぶ数えの印字 16 桁)
  carryRef: Object.freeze({ a: 0.923116346386636, b: 1.598884413238938, c: 0.676155945303527, d: 1.734910139534668, e: 1.732050807568877, f: 1 }),
  cases: Object.freeze({
    a: 'どちらも止まっている(k 0.1・r 1 → 5)',
    b: '発光体だけ、光の向きへ 局所光速の 50%',
    c: '受け手だけ、光の向きへ 局所光速の 30%',
    d: '両方が動く(発光体 +40%・受け手 −20%)',
    e: '場が同じ(k = 0)・発光体 +50%・受け手 止まる(2026-12-12 の例の形)',
    f: '場が同じ(k = 0)・両方 +30%' }),
  readings: Object.freeze({
    r1: 'c = その場の局所光速 c₀ e^(−2ψ)(式の字のまま・時計の重力の成分は足さない)',
    r2: 'c = その場の当事者が自分の時計と尺で測る光速(どこでも c₀)',
    r3: '読み 2 に、時計の重力の成分 N₁/N₂ を、運動の成分と同じ様に掛ける' }),
  cLight: 299792458, towerH: 22.5, secPerDay: 86400,
  // 主の列 = 照合の表の今の入力の組(beta/index.html の GR_SI_INPUTS の字 —— この器は html を読まない)
  colMain: Object.freeze({ G: 6.6743e-11, Mearth: 5.972e24, Rearth: 6.371e6, rGPS: 2.6562e7, Msun: 1.989e30, Rsun: 6.96e8 }),
  // 第 2 の列 = 名目の定数の組
  colNominal: Object.freeze({ G: 6.674e-11, Mearth: 5.972e24, Rearth: 6.371e6, rGPS: 2.6562e7, GMsun: 1.32712440018e20, Rsun: 6.957e8 }),
  // 実の数の宣言の値(別の数え —— 50 桁の小数・印字 13 桁): [N₁/N₂ − 1, c₂/c₁ − 1]
  realRef: Object.freeze({
    main: Object.freeze({ gps: [-5.291436248383e-10, 1.058287250517e-9], tower: [-2.458384964105e-15, 4.916769928209e-15], sun: [-2.122215100868e-6, 4.244443713165e-6] }),
    nominal: Object.freeze({ gps: [-5.291198406082e-10, 1.058239682056e-9], tower: [-2.458274463305e-15, 4.916548926610e-15], sun: [-2.122500317926e-6, 4.245014150914e-6] }) }),
  // 第 2 の列の、別の数えの印字 7 桁(N₁/N₂ − 1・c₂/c₁ − 1)
  realRef7: Object.freeze({ gps: ['-5.291198e-10', '1.058240e-9'], tower: ['-2.458274e-15', '4.916549e-15'], sun: ['-2.122500e-6', '4.245014e-6'] }),
  usPerDayRef: Object.freeze({ main: '45.718', nominal: '45.716' }),
  // 追記(2026-12-13)—— 拡張した式での再計算(走らせる前に置いた門の幅)。式の字は、2026-12-13 の文の式のまま。
  ext: Object.freeze({
    formula: 'f_2=((c_2-v_2)/c_2)/((c_1-v_1)/c_1)*f_1*((1-(v_1/c_1)^2)^(1/2))/((1-(v_2/c_2)^2)^(1/2))',
    inputs: Object.freeze({
      ext: 'c = その場の局所光速 c₀ e^(−2ψ)・v = 絶対時間の速度',
      extMeasured: 'c = その場で測る光速 c₀・v = その場の時計と尺で測る速度(v × c₀ / c_loc)',
      extN: 'ext × 時計の重力の成分の比 N₁/N₂' }),
    relTwoInputs: 1e-12,     // (i) 6 例で ext と extMeasured が相対 1e-12 の内
    relSameField: 1e-9,      // (ii) 場が同じ e・f で ext = 運んだ比
    relFieldDiffN: 1e-9,     // (iii) 場が違う a・b・c・d で extN = 運んだ比
    staticOneExact: true,    // (iv) 止まった a と、実の数 2 列 × 3 行で ext = 1(丁度)
    relNsqrtC: 1e-12,        // (v) 6 例で N₁/N₂ = √(c₁/c₂)
    sameField: Object.freeze(['e', 'f']), fieldDiff: Object.freeze(['a', 'b', 'c', 'd']) }),
  // 追記(2026-12-19 の式 —— 走らせる前に置いた門の幅と、原文の数)。式の字は、2026-12-19 の文の式のまま。
  d1219: Object.freeze({
    formula: 'f_2 = f_1 * ((c_1-v_1)/c_1)/((c_2-v_2)/c_2) * ((1-(v_1/c_1)^2)/(1-(v_2/c_2)^2))^(1/2) * (c_1/c_2)^(1/2)',
    f0: 'f_0 =  f_1 * ((c_1-v_1)/c_1) * (1-(v_1/c_1)^2)^(1/2) * (c_1/c_0)^(1/2)',
    f2FromF0: 'f_2 =  f_0 / (((c_2-v_2)/c_2) * (1-(v_2/c_2)^2)^(1/2) * (c_2/c_0)^(1/2))',
    lambda0: 'λ_0 = c_0 / f_0',
    inputs: 'c = その場の局所光速 c₀ e^(−2ψ)・v = 絶対時間の速度(光の進む向きを正)・視線に沿った 1 次元・c₀ = DECL.c0・f_1 = 1',
    relChain: 1e-12,         // (i) 6 例で f₀ を介した f₂ と、合わせた比が相対 1e-12 の内
    zeroExact: true,         // (ii) 零試験(場が同じ・止まる)で、3 つの因子と合わせた比が 1(丁度)
    relMM: 1e-12,            // (iii) 干渉計の計算の段の数(原文の値)と相対 1e-12 の内
    mm: Object.freeze({ l: 6, c: 6, f1: 6, vs: Object.freeze([0, 3]),
      ref: Object.freeze({ v0: Object.freeze({ out: 6, back: 6, total: 12 }), v3: Object.freeze({ out: 6, back: 6, total: 12 }) }) }),
    status: '取り下げた定義(2026-12-21)—— 比べる列として残す(凍らせた式 doppler1219 で数える)' }),
  // 追記(第372便e —— 2026-12-14 の並びの式と 2026-12-16 の手順。走らせる前に置いた門の幅)。式の字は、原文のまま。
  d1214: Object.freeze({
    formula: 'f_2 = f_1 * ((c_2-v_2)/c_2)/((c_1-v_1)/c_1) * ((1-(v_1/c_1)^2)/(1-(v_2/c_2)^2))^(1/2) * (c_1/c_2)^(1/2)',
    c0OverLambda0: 'c_0 / λ_0 = f_1 * 1/((c_1-v_1)/c_1) * (1-(v_1/c_1)^2)^(1/2) * (c_1 / c_0)^(1/2)',
    lambda0: 'λ_0 = (c_0 / f_1) * ((c_1-v_1)/c_1)) / ((1-(v_1/c_1)^2)^(1/2) * (c_1 / c_0)^(1/2))',
    lambda0Read: '括弧 1 つは字のまま —— 数えは閉じた括弧の読み (c_0/f_1) * ((c_1-v_1)/c_1) / ((1-(v_1/c_1)^2)^(1/2) * (c_1/c_0)^(1/2))',
    f2: 'f_2 = ((c_0/λ_0) * ((c_2-v_2)/c_2)) / ((1-(v_2/c_2)^2)^(1/2) * (c_2 / c_0)^(1/2))',
    inputs: 'c = その場の局所光速 c₀ e^(−2ψ)・v = 絶対時間の速度(光の進む向きを正 —— 光が進む方向の成分)・視線に沿った 1 次元・c₀ = DECL.c0・f_1 = 1',
    relCarried: 1e-9,        // (i) 6 例で、並びの式の列 d1214 と、手順の列 d1216F2 が、運んだ比と相対 1e-9 の内(前の gatesExt の幅)
    relChain: 1e-12,         // (ii) 6 例で、手順の列と並びの式が相対 1e-12 の内(c₀ が消える)・c₀/λ₀ の 2 つの字が相対 1e-12 の内(前の gates1219 の relChain と同じ字)
    zeroExact: true }),      // (iii) 零試験(場が同じ・止まる)で、3 つの要素と並びの式が 1(丁度)
});

// ガウス・ルジャンドル(n 点)の節と重み
function legendre(n) {
  const x = [], w = [];
  for (let i = 1; i <= n; i++) {
    let z = Math.cos(Math.PI * (i - 0.25) / (n + 0.5)), pp = 1;
    for (let it = 0; it < 100; it++) {
      let p1 = 1, p2 = 0;
      for (let j = 1; j <= n; j++) { const p3 = p2; p2 = p1; p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j; }
      pp = n * (z * p1 - p2) / (z * z - 1); const z1 = z; z = z1 - p1 / pp; if (Math.abs(z - z1) < 1e-16) break;
    }
    x.push(z); w.push(2 / ((1 - z * z) * pp * pp));
  }
  return [x, w];
}

/** 運ぶ数えの一式(k = 場の強さ)。 */
export function carryKit(k, c0 = DECL.c0) {
  const [GX, GW] = legendre(DECL.gaussPoints);
  const cloc = (r) => c0 * Math.exp(-2 * k / r);
  const N = (r) => Math.exp(-k / r);
  const integ = (a, b, nseg = DECL.nseg) => { let t = 0; const h = (b - a) / nseg; for (let i = 0; i < nseg; i++) { const mid = a + h * (i + 0.5); for (let j = 0; j < GX.length; j++) t += GW[j] * (h / 2) / cloc(mid + h / 2 * GX[j]); } return t; };
  // 山が、発光体(r1 + v1 t)から受け手(r2 + v2 t)へ着く絶対時間(ニュートン法)
  const arrival = (te, r1, v1, r2, v2) => { const re = r1 + v1 * te; let t = te + integ(re, r2 + v2 * te); for (let i = 0; i < 80; i++) { const rr = r2 + v2 * t; const F = t - te - integ(re, rr); const dt = F / (1 - v2 / cloc(rr)); t -= dt; if (Math.abs(dt) < 1e-15 * Math.max(1, Math.abs(t))) break; } return t; };
  // 2 つの山の着く時刻の差 Δ(短い区間の積分の和 —— Δ = δ − ∫_{re(0)}^{re(δ)} dr/c_loc + ∫_{rr(ta)}^{rr(ta)+v2Δ} dr/c_loc を Δ について解く)
  const dArrival = (delta, r1, v1, v2, rrA) => {
    const reA = r1, reB = r1 + v1 * delta, I1 = reB === reA ? 0 : integ(reA, reB, 2);
    let D = delta;
    for (let i = 0; i < 80; i++) { const rrB = rrA + v2 * D; const F = D - delta + I1 - (v2 === 0 ? 0 : integ(rrA, rrB, 2)); const dD = F / (1 - v2 / cloc(rrB)); D -= dD; if (Math.abs(dD) <= 1e-17 * Math.abs(D)) break; }
    return D;
  };
  return { cloc, N, integ, arrival, dArrival };
}

/** 拡張した式(2026-12-13 の文の式の字のまま —— f_1 = 1 の比)。 */
export function extFormula(c1, v1, c2, v2) {
  return ((c2 - v2) / c2) / ((c1 - v1) / c1) * Math.sqrt(1 - (v1 / c1) ** 2) / Math.sqrt(1 - (v2 / c2) ** 2);
}

/** 2026-12-19 の式(字のまま —— 3 つの因子・合わせた比・c₀ を介した鎖。f_1 = 1)。第372便e から、取り下げた定義(2026-12-21)の凍らせた式 —— 比べる列だけ
 *  (アプリの読み口は、この因子を返さない)。 */
export function doppler1219(c1, v1, c2, v2, c0 = DECL.c0, f1 = 1) {
  const motion = ((c1 - v1) / c1) / ((c2 - v2) / c2);
  const lorentz = ((1 - (v1 / c1) ** 2) / (1 - (v2 / c2) ** 2)) ** (1 / 2);
  const gravity = (c1 / c2) ** (1 / 2);
  const ratio = motion * lorentz * gravity;
  const f0 = f1 * ((c1 - v1) / c1) * (1 - (v1 / c1) ** 2) ** (1 / 2) * (c1 / c0) ** (1 / 2);
  const f2FromF0 = f0 / (((c2 - v2) / c2) * (1 - (v2 / c2) ** 2) ** (1 / 2) * (c2 / c0) ** (1 / 2));
  return { motion, lorentz, gravity, ratio, f0, lambda0: c0 / f0, f2FromF0 };
}

/** 2026-12-14 の並びの式(字のまま —— 3 つの要素と並び。f_1 = 1)と、2026-12-16 の手順(f₁ → λ₀ → f₂)。
 *  アプリの読み口 HP.dfmDoppler1d と同じ演算の順(並びの式の比は、ビットで同じに成る様に)。 */
export function doppler1214(c1, v1, c2, v2, c0 = DECL.c0, f1 = 1) {
  const motion = ((c2 - v2) / c2) / ((c1 - v1) / c1);
  const lorentz = ((1 - (v1 / c1) ** 2) / (1 - (v2 / c2) ** 2)) ** (1 / 2);
  const gravity = (c1 / c2) ** (1 / 2);
  const ratio = motion * lorentz * gravity;
  const c0OverLambda0 = f1 * 1 / ((c1 - v1) / c1) * (1 - (v1 / c1) ** 2) ** (1 / 2) * (c1 / c0) ** (1 / 2);
  const lambda0 = (c0 / f1) * ((c1 - v1) / c1) / ((1 - (v1 / c1) ** 2) ** (1 / 2) * (c1 / c0) ** (1 / 2));
  const f2 = ((c0 / lambda0) * ((c2 - v2) / c2)) / ((1 - (v2 / c2) ** 2) ** (1 / 2) * (c2 / c0) ** (1 / 2));
  return { motion, lorentz, gravity, ratio, c0OverLambda0, lambda0, f2 };
}

/** 干渉計の計算の段(2026-12-19 の原文の算術のまま —— 往路 f_a = f_1 (c−v)/c・鏡 f_2 = f_a c/(c−v)・復路 f_b = f_1 (c+v)/c・
 *  往路の距離 l_a = l (1 + v/(c−v))・復路 l_b = l (1 − v/(c+v))・位相の数 = 距離 × 周波数 ÷ 光速)。 */
export function mm1219(l, c, f1, v) {
  const fa = f1 * (c - v) / c, fMirror = fa * c / (c - v), fb = f1 * (c + v) / c;
  const la = l * (1 + v / (c - v)), lb = l * (1 - v / (c + v));
  const out = la * fa / c, back = lb * fb / c;
  return { v, fa, fMirror, fb, la, lb, out, back, total: out + back };
}

/** 1 例: 運んだ比(Richardson 2 段)と、読み 1・2・3(受け手の場は、着いた時の位置で読む)。 */
export function caseRow(r1, v1, r2, v2, k, c0 = DECL.c0, delta = DECL.delta) {
  const K = carryKit(k, c0);
  const ta = K.arrival(0, r1, v1, r2, v2), rr = r2 + v2 * ta;
  const b1 = v1 / K.cloc(r1), b2 = v2 / K.cloc(rr);
  const R = (h) => (K.N(r1) * Math.sqrt(1 - b1 * b1) * h) / (K.N(rr) * Math.sqrt(1 - b2 * b2) * K.dArrival(h, r1, v1, v2, rr));
  const R1 = R(delta), R2 = R(delta / 2), R4 = R(delta / 4);
  const x1 = 2 * R2 - R1, x2 = 2 * R4 - R2, m = (4 * x2 - x1) / 3;
  const c1 = K.cloc(r1), c2 = K.cloc(rr), g = Math.sqrt(1 - b1 * b1) / Math.sqrt(1 - b2 * b2);
  const read1 = (c2 - v2) / (c1 - v1) * g, read2 = (1 - b2) / (1 - b1) * g, NN = K.N(r1) / K.N(rr), read3 = read2 * NN;
  // 追記(2026-12-13): 拡張した式 —— 2 つの入れ方と、時計の重力の成分の比を掛けた値
  const ext = extFormula(c1, v1, c2, v2), extMeasured = extFormula(c0, v1 * c0 / c1, c0, v2 * c0 / c2), extN = ext * NN;
  // 追記(2026-12-19 の式): 3 つの因子・合わせた比・c₀ を介した鎖(入力は ext と同じ)
  const D9 = doppler1219(c1, v1, c2, v2, c0);
  // 追記(第372便e): 2026-12-14 の並びの式と 2026-12-16 の手順(入力は ext・d1219 と同じ)
  const D4 = doppler1214(c1, v1, c2, v2, c0);
  return { carried: m, read1, read2, read3, N1overN2: NN, c2overc1: c2 / c1, rRecv: rr,
    d1: read1 - m, d2: read2 - m, d3: read3 - m, carriedDelta1: R1,
    ext, extMeasured, extN, sqrtC1overC2: Math.sqrt(c1 / c2), dExt: ext - m, dExtN: extN - m,
    in1219: { c1, v1, c2, v2, c0 },
    d1219Motion: D9.motion, d1219Lorentz: D9.lorentz, d1219Gravity: D9.gravity, d1219: D9.ratio,
    d1219F0: D9.f0, d1219Lambda0: D9.lambda0, d1219F2FromF0: D9.f2FromF0, dD1219: D9.ratio - m, d1219OverCarried: D9.ratio / m,
    d1214Motion: D4.motion, d1214Lorentz: D4.lorentz, d1214Gravity: D4.gravity, d1214: D4.ratio,
    d1216C0OverLambda0: D4.c0OverLambda0, d1216Lambda0: D4.lambda0, d1216F2: D4.f2, dD1214: D4.ratio - m };
}

/** 実の数の 1 行(止まった 2 つの時計・発光体が下): d = ψ₁ − ψ₂ を差の式で。r2 = null は遠方。 */
export function realRow(GM, r1, r2, c = DECL.cLight) {
  const d = r2 === null ? GM / (c * c * r1) : GM / (c * c) * (r2 - r1) / (r1 * r2);
  // 追記(2026-12-13): 拡張した式(止まった 2 つの時計 —— c₁ = c・c₂ = c e^(2d) の局所光速・v = 0)と、それに N₁/N₂ = e^(−d) を掛けた値の − 1(log と expm1 で桁を落とさない)
  const ext = extFormula(c, 0, c * Math.exp(2 * d), 0);
  // 追記(2026-12-19 の式): 止まった 2 つの時計(v = 0)では、移動速度とローレンツの因子は 1・重力の因子は (c₁/c₂)^(1/2) = e^(−d)。
  //   − 1 は、桁を落とさない様に log と expm1 で(log((c₁/c₂)^(1/2)) = −d —— c₂/c₁ = e^(2d) の作り方から)。
  const D9 = doppler1219(c, 0, c * Math.exp(2 * d), 0, c);
  return { dpsi: d, clockMinus1: Math.expm1(-d), read1Minus1: Math.expm1(2 * d), read2Minus1: 0, read3Minus1: Math.expm1(-d), usPerDay: d * DECL.secPerDay * 1e6,
    extMinus1: ext - 1, extNMinus1: Math.expm1(Math.log(ext) - d),
    d1219MotionLorentzMinus1: D9.motion * D9.lorentz - 1, d1219Minus1: Math.expm1(Math.log(D9.motion * D9.lorentz) - d) };
}

export function realCols() {
  const out = {};
  for (const col of ['main', 'nominal']) {
    const P = col === 'main' ? DECL.colMain : DECL.colNominal;
    const GME = P.G * P.Mearth, GMS = col === 'main' ? P.G * P.Msun : P.GMsun;
    out[col] = { gps: realRow(GME, P.Rearth, P.rGPS), tower: realRow(GME, P.Rearth, P.Rearth + DECL.towerH), sun: realRow(GMS, P.Rsun, null) };
  }
  return out;
}

export function compute() {
  const k = DECL.kStrong, r1 = DECL.r1, r2 = DECL.r2, K = carryKit(k);
  const cases = {
    a: caseRow(r1, 0, r2, 0, k),
    b: caseRow(r1, K.cloc(r1) * 0.5, r2, 0, k),
    c: caseRow(r1, 0, r2, K.cloc(r2) * 0.3, k),
    d: caseRow(r1, K.cloc(r1) * 0.4, r2, -K.cloc(r2) * 0.2, k),
    e: caseRow(r1, 0.5, r2, 0, 0),
    f: caseRow(r1, 0.3, r2, 0.3, 0),
  };
  const zero = caseRow(r1, 0, r2, 0, 0);
  const M = DECL.d1219.mm;
  return { cases, zero: { carried: zero.carried, read1: zero.read1, read2: zero.read2, read3: zero.read3 }, real: realCols(),
    // 追記(2026-12-19 の式): 零試験(場が同じ・止まる)の 3 つの因子と合わせた比・干渉計の計算の段
    zero1219: { motion: zero.d1219Motion, lorentz: zero.d1219Lorentz, gravity: zero.d1219Gravity, ratio: zero.d1219 },
    // 追記(第372便e): 零試験(場が同じ・止まる)の 3 つの要素と並びの式
    zero1214: { motion: zero.d1214Motion, lorentz: zero.d1214Lorentz, gravity: zero.d1214Gravity, ratio: zero.d1214 },
    mm1219: Object.fromEntries(M.vs.map((v) => ['v' + v, mm1219(M.l, M.c, M.f1, v)])) };
}

const relOk = (x, y, tol) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= tol * Math.max(Math.abs(x), Math.abs(y));
/** 門(数えの結果のどの読みが正しいかは、門にしない)。 */
export function gatesOf(V) {
  const C = V.cases, T = DECL.relCarry, ref = DECL.carryRef;
  const g = {
    carryRef: Object.keys(ref).every((n) => relOk(C[n].carried, ref[n], T)),
    sameField: ['e', 'f'].every((n) => relOk(C[n].read1, C[n].carried, T) && relOk(C[n].read2, C[n].carried, T) && relOk(C[n].read3, C[n].carried, T)),
    staticClock: relOk(C.a.carried, C.a.N1overN2, T),
    zero: relOk(V.zero.carried, 1, DECL.relZero) && V.zero.read1 === 1 && V.zero.read2 === 1 && V.zero.read3 === 1,
    real13: ['main', 'nominal'].every((col) => ['gps', 'tower', 'sun'].every((r) => relOk(V.real[col][r].clockMinus1, DECL.realRef[col][r][0], DECL.relReal) && relOk(V.real[col][r].read1Minus1, DECL.realRef[col][r][1], DECL.relReal))),
    real7: ['gps', 'tower', 'sun'].every((r) => V.real.nominal[r].clockMinus1.toExponential(6) === DECL.realRef7[r][0] && V.real.nominal[r].read1Minus1.toExponential(6) === DECL.realRef7[r][1]),
    usPerDay: V.real.main.gps.usPerDay.toFixed(3) === DECL.usPerDayRef.main && V.real.nominal.gps.usPerDay.toFixed(3) === DECL.usPerDayRef.nominal,
  };
  return g;
}

/** 追記(2026-12-13)の門 5 つ(幅は DECL.ext —— 走らせる前に置いた)。 */
export function gatesExtOf(V) {
  const C = V.cases, E = DECL.ext, all = Object.keys(DECL.carryRef);
  return {
    extTwoInputs: all.every((n) => relOk(C[n].ext, C[n].extMeasured, E.relTwoInputs)),
    extSameField: E.sameField.every((n) => relOk(C[n].ext, C[n].carried, E.relSameField)),
    extFieldDiffN: E.fieldDiff.every((n) => relOk(C[n].extN, C[n].carried, E.relFieldDiffN)),
    extStaticOne: C.a.ext === 1 && C.a.dExt === C.a.ext - C.a.carried && ['main', 'nominal'].every((col) => ['gps', 'tower', 'sun'].every((r) => V.real[col][r].extMinus1 === 0)),
    extNsqrtC: all.every((n) => relOk(C[n].N1overN2, C[n].sqrtC1overC2, E.relNsqrtC)),
  };
}

/** 追記(2026-12-19 の式)の門 3 つ(幅は DECL.d1219 —— 走らせる前に置いた)。記録の動く例と式の差は、門にしない。 */
export function gates1219Of(V) {
  const C = V.cases, E = DECL.d1219, all = Object.keys(DECL.carryRef), Z = V.zero1219;
  return {
    d1219Chain: all.every((n) => relOk(C[n].d1219F2FromF0, C[n].d1219, E.relChain) && C[n].d1219 === C[n].d1219Motion * C[n].d1219Lorentz * C[n].d1219Gravity),
    d1219Zero: Z.motion === 1 && Z.lorentz === 1 && Z.gravity === 1 && Z.ratio === 1,
    d1219MM: Object.entries(E.mm.ref).every(([k, r]) => V.mm1219[k] && relOk(V.mm1219[k].out, r.out, E.relMM) && relOk(V.mm1219[k].back, r.back, E.relMM) && relOk(V.mm1219[k].total, r.total, E.relMM)),
  };
}

/** 追記(第372便e)の門 4 つ(幅は DECL.d1214 —— 走らせる前に置いた)。2026-12-14 の並びの式と 2026-12-16 の手順。 */
export function gates1214Of(V) {
  const C = V.cases, E = DECL.d1214, all = Object.keys(DECL.carryRef), Z = V.zero1214;
  return {
    d1214Carried: all.every((n) => relOk(C[n].d1214, C[n].carried, E.relCarried) && C[n].d1214 === C[n].d1214Motion * C[n].d1214Lorentz * C[n].d1214Gravity),
    d1216Carried: all.every((n) => relOk(C[n].d1216F2, C[n].carried, E.relCarried)),
    d1216Chain: all.every((n) => relOk(C[n].d1216F2, C[n].d1214, E.relChain) && relOk(DECL.c0 / C[n].d1216Lambda0, C[n].d1216C0OverLambda0, E.relChain)),
    d1214Zero: Z.motion === 1 && Z.lorentz === 1 && Z.gravity === 1 && Z.ratio === 1,
  };
}

/** 記録の表(門ではない —— 数えの結果): 読みと運んだ比の差の最大、読み 1 ÷ 時計の則(実の数)。 */
export function recordOf(V) {
  const moving = ['b', 'c', 'd'], C = V.cases;
  const mx = (key, names) => Math.max(...names.map((n) => Math.abs(C[n][key])));
  const ratio = {};
  for (const col of ['main', 'nominal']) ratio[col] = Object.fromEntries(['gps', 'tower', 'sun'].map((r) => [r, V.real[col][r].read1Minus1 / V.real[col][r].clockMinus1]));
  return {
    movingMaxAbsDiff: { read1: mx('d1', moving), read2: mx('d2', moving), read3: mx('d3', moving) },
    movingMinDiff: { read1: Math.min(...moving.map((n) => C[n].d1)), read2: Math.min(...moving.map((n) => C[n].d2)) },
    staticDiff: { read1: C.a.d1, read2: C.a.d2, read3: C.a.d3 },
    read1OverClock: ratio,
    // 追記(2026-12-13): 拡張した式
    ext: {
      maxAbsTwoInputs: Math.max(...Object.keys(C).map((n) => Math.abs(C[n].ext - C[n].extMeasured))),
      maxAbsDExtNFieldDiff: Math.max(...DECL.ext.fieldDiff.map((n) => Math.abs(C[n].dExtN))),
      maxAbsDExtSameField: Math.max(...DECL.ext.sameField.map((n) => Math.abs(C[n].dExt))),
      dExtFieldDiff: Object.fromEntries(DECL.ext.fieldDiff.map((n) => [n, C[n].dExt])),
      maxAbsNminusSqrtC: Math.max(...Object.keys(C).map((n) => Math.abs(C[n].N1overN2 - C[n].sqrtC1overC2))),
    },
    // 追記(2026-12-19 の式)—— 数えの結果の記録(門にしない・閾を置かない)。例ごとの、合わせた比・運んだ比・差・比を並べる
    d1219: {
      label: '取り下げた定義(2026-12-21)の、数えの結果の記録 —— 門ではない・閾を置かない(記録の運んだ比は、発光体の時計の 1 周期ごとに山を 1 つ発する数え方)',
      rows: Object.fromEntries(Object.keys(C).map((n) => [n, { d1219: C[n].d1219, carried: C[n].carried, dD1219: C[n].dD1219, d1219OverCarried: C[n].d1219OverCarried, extN: C[n].extN }])),
      maxAbsChain: Math.max(...Object.keys(C).map((n) => Math.abs(C[n].d1219F2FromF0 - C[n].d1219))),
    },
    // 追記(第372便e): 2026-12-14 の並びの式・2026-12-16 の手順と運んだ比(門は gates1214 —— ここは数の並び)
    d1214: {
      rows: Object.fromEntries(Object.keys(C).map((n) => [n, { d1214: C[n].d1214, d1216F2: C[n].d1216F2, carried: C[n].carried, dD1214: C[n].dD1214, d1216Lambda0: C[n].d1216Lambda0, d1219Lambda0: C[n].d1219Lambda0 }])),
      maxAbsRelCarried: Math.max(...Object.keys(C).map((n) => Math.abs(C[n].dD1214) / Math.abs(C[n].carried))),
      maxAbsRelChain: Math.max(...Object.keys(C).map((n) => Math.abs(C[n].d1216F2 - C[n].d1214) / Math.abs(C[n].d1214))),
    },
  };
}

export function codeClosure() { return ['tests/exp-w370d-dopplershift.mjs', 'tests/lib-w272e-provenance.mjs', 'tests/lib-w338c-recheck.mjs']; }

export async function main() {
  const OUT = process.env.W370D_OUT ? (path.isAbsolute(process.env.W370D_OUT) ? process.env.W370D_OUT : path.join(ROOT, process.env.W370D_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第370便d dopplershift(版 ' + HARNESS_VERSION + ')・1 プロセス');
  const St = settleRun(() => compute());
  const gates = gatesOf(St.value), gatesExt = gatesExtOf(St.value), gates1219 = gates1219Of(St.value), gates1214 = gates1214Of(St.value);
  const out = { version: HARNESS_VERSION, generator: 'tests/exp-w370d-dopplershift.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-12-12・2026-12-13・2026-12-14・2026-12-16・2026-12-19・2026-12-21)', decl: DECL, notClaim: NOT_CLAIM, ...St.value, record: recordOf(St.value), gates, gatesExt, gates1219, gates1214,
    lambda0Note: 'アプリの読み口の返す鍵 lambda0 は、第372便e から 2026-12-16 の λ₀(この正本の列 d1216Lambda0)—— 前の値(2026-12-19 の c₀/f₀)は列 d1219Lambda0(取り下げた定義)',
    ok: Object.values(gates).every(Boolean) && Object.values(gatesExt).every(Boolean) && Object.values(gates1219).every(Boolean) && Object.values(gates1214).every(Boolean) };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第370便d', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'dopplershift-370d', engine: 'Node(html を読まない —— 純関数の算術)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), JSON.stringify(out.gatesExt), JSON.stringify(out.gates1219), JSON.stringify(out.gates1214), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第370便d dopplershift: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
