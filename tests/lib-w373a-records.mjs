// 第373便a(検証項目 R593): 標準の形の記録 5 本(wholerot・pairk・planetk・ringhist・teleaberr)が共に使う小さな純関数と、**走らせる前に置いた幅**(DECL)。
//   html を読まない・ファイルを読まない・乱数の外の源を使わない。**診断だけ** —— アプリ・計算の核・受理器・内蔵の本は変えない。
// ■ 幅の決まり(5 本に共通 —— 走らせる前に置き、後から動かさない)
//   ① 同じ入力・閉じた式の数: 前の記録との相対差 1e-9 の内。
//   ② 刻みで積む数: 前の記録に印字された桁まで同じ(印字の最後の桁の半分)。
//   ③ 前の計算が 0 と比べた数(丸めの残り): 前の計算が置いていた絶対の幅で見る。幅が置かれていなかった数は、門にせず、記録だけにする(noWidth に名を書く)。
//   ④ 新しい合格の線は作らない。前の計算が幅を先に置いていなかった数は〈もう見ていた数〉と書く。
// ■ 言わないこと: 前の記録と同じ数が出た事は、写し違いが無い事の確かめで、物理の独立の裏づけではない。
export const LIB_VERSION = 'w373a-records-lib-1';
/** 走らせる前に置いた幅(前の記録との差の許し)*/
export const DECL = Object.freeze({
  rel: 1e-9,
  wholerot: Object.freeze({ absZero: 1e-12, why: '余り(距離・距離の変わる率・場に対する速さ・時計の差)は、前の計算が〈変わった配置〉を数えるのに使っていた幅 1e-12(速さは 6 + 10|Ω| で割った後)。ほかの数は相対 1e-9' }),
  pairk: Object.freeze({ p: 5e-6, k: 5e-5, why: '刻みで積む数 —— 前の記録の印字の桁(近点の比 5 桁・周期と長半径の係数 4 桁)の半分' }),
  planetk: Object.freeze({ digits: 9, why: '惑星の表は閉じた式で相対 1e-9。周期は刻みで積む数で、前の記録の印字の有効数字 9 桁まで' }),
  ringhist: Object.freeze({ why: '閉じた式と、滑らかな積分 —— 相対 1e-9。回転 0 で 0 に成る列は、前の計算に幅が無い(記録だけ)' }),
  teleaberr: Object.freeze({ K: 20.4955, Krel: 0.01, S: 0.205, diurnal: 0.3196, diurnalRel: 0.05, diurnalRes: 0.032, gap: 0.205, armDaily: 1.26e-15, desk: Object.freeze({ rel: 0.02, abs: 0.03 }), drift: 0.1,
    why: '年周 20.4955 秒角 ±1%・位相のずれた成分と残り 0.205 秒角・日周 0.3196 秒角 ±5%(残り 0.032)・像と光線の差 0.205 秒角・腕の 1 日の成分 1.26e-16 の 10 倍・別に書いた計算どうし 2% か 0.03 秒角・光の幅のずれ 10%(どれも、前の計算が走る前に置いた幅)。前の記録との差は相対 1e-9' }),
});

/** 前の記録 prev の数の葉を、now と比べる。zero(path, prev) が数を返す葉は絶対の幅・null を返す葉は記録だけ・undefined は相対。戻り値 { n, nRel, nAbs, nRecord, worst, worstAt, absWorst, over } */
export function compare(prev, now, { rel = DECL.rel, zero = () => undefined, keep = 12 } = {}) {
  const o = { n: 0, nRel: 0, nAbs: 0, nRecord: 0, nExact: 0, relWorst: 0, relWorstAt: null, absWorst: 0, absWorstAt: null, over: [] };
  const w = (a, b, p) => {
    if (typeof a === 'number') {
      o.n++;
      if (typeof b !== 'number' || !Number.isFinite(b)) { o.over.push([p, a, b === undefined ? null : b]); return; }
      const d = Math.abs(a - b), z = zero(p, a);
      if (z === null) { o.nRecord++; return; }
      if (z !== undefined) { o.nAbs++; const e = Math.max(d, 0); if (e > o.absWorst) { o.absWorst = e; o.absWorstAt = p; } if (!(d <= z)) o.over.push([p, a, b]); return; }
      o.nRel++; if (d === 0) { o.nExact++; return; }
      const r = d / Math.max(Math.abs(a), Math.abs(b)); if (r > o.relWorst) { o.relWorst = r; o.relWorstAt = p; } if (!(r <= rel)) o.over.push([p, a, b]);
      return;
    }
    if (a && typeof a === 'object') { for (const k of Object.keys(a)) w(a[k], b && typeof b === 'object' ? b[k] : undefined, p + '/' + k); return; }
    if (a !== b) o.over.push([p, a, b === undefined ? null : b]);
  };
  w(prev, now, ''); o.nOver = o.over.length; o.over = o.over.slice(0, keep); return o;
}
/** 補正つきの和(Neumaier)*/
export function fsum(a) { let s = 0, c = 0; for (const x of a) { const t = s + x; if (Math.abs(s) >= Math.abs(x)) c += (s - t) + x; else c += (x - t) + s; s = t; } return s + c; }
/** ガウス・ルジャンドルの節と重み([-1, 1]・n 点)*/
export function gauss(n) {
  const x = [], w = [];
  for (let i = 0; i < n; i++) {
    let z = Math.cos(Math.PI * (i + 0.75) / (n + 0.5)), dp = 1;
    for (let it = 0; it < 60; it++) { let p0 = 1, p1 = z; for (let k = 2; k <= n; k++) { const p2 = ((2 * k - 1) * z * p1 - (k - 1) * p0) / k; p0 = p1; p1 = p2; } dp = n * (z * p1 - p0) / (z * z - 1); const dz = p1 / dp; z -= dz; if (Math.abs(dz) < 1e-16) break; }
    x.push(-z); w.push(2 / ((1 - z * z) * dp * dp));
  }
  return { x, w };
}
/** 第 2 種の完全楕円積分 E(m)(m = k²・算術幾何平均)*/
export function ellipE(m) { let a = 1, b = Math.sqrt(1 - m), c = Math.sqrt(m), s = c * c / 2, f = 1; for (let i = 0; i < 40 && Math.abs(c) > 1e-17; i++) { const an = (a + b) / 2, bn = Math.sqrt(a * b); c = (a - b) / 2; a = an; b = bn; s += f * c * c; f *= 2; } return Math.PI / (2 * a) * (1 - s); }
/** 最小二乗(列の行列 cols・右辺 y —— ハウスホルダーの QR。列は独立である事)*/
export function lsq(cols, y) {
  const n = cols.length, m = y.length, A = cols.map((c) => Float64Array.from(c)), b = Float64Array.from(y), R = [];
  for (let j = 0; j < n; j++) {
    let s = 0; for (let i = j; i < m; i++) s += A[j][i] ** 2; const nr = Math.sqrt(s), al = A[j][j] > 0 ? -nr : nr, v = A[j].slice(); for (let i = 0; i < j; i++) v[i] = 0; v[j] -= al; let vv = 0; for (let i = j; i < m; i++) vv += v[i] * v[i];
    const ap = (q) => { let d = 0; for (let i = j; i < m; i++) d += v[i] * q[i]; d *= 2 / vv; for (let i = j; i < m; i++) q[i] -= d * v[i]; };
    for (let k = j; k < n; k++) ap(A[k]); ap(b); R.push(al);
  }
  const x = new Array(n).fill(0); for (let j = n - 1; j >= 0; j--) { let s = b[j]; for (let k = j + 1; k < n; k++) s -= A[k][j] * x[k]; x[j] = s / A[j][j]; } return x;
}
/** 点 x の並び(一様でない)での台形の和(補正つき)*/
export function trapz(f, x) { let s = 0, c = 0; for (let i = 1; i < x.length; i++) { const v = (x[i] - x[i - 1]) * (f[i] + f[i - 1]) / 2, t = s + v; if (Math.abs(s) >= Math.abs(v)) c += (s - t) + v; else c += (v - t) + s; s = t; } return s + c; }
