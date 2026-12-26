// 走らせ方(公開の木の根から): node tests/repro/p3/main-set/main_set.mjs <mercury | solar16> <刻みの分母 1 | 4 | 16> → 横の main_set_<本>_h<分母>.json を書き直す
// 主の式の組(引きずりと局所重力を外し、計算の核の 1PN の式だけを入れた組)の、近点の進み。公開のアプリの計算の核を、本の写しの上で走らせる。頁の本ではない。
// 同じ写しを、1PN の項を入れた時(λ_PN = 1)と切った時(λ_PN = 0)で走らせ、近点から近点までの角の差を、1PN の式 6πG(M+m)/(c²a(1−e²)) で割る。
// 〈画面の近点〉は、入れた時の近点の進みを、そのまま 1PN の式で割った数。刻みの誤差と、ほかの惑星の引力の分が入る。
// 近点は、太陽から見た位置と速さの内積が、負から正へ替わる所(1 歩の中は直線で結ぶ)。衛星を持つ惑星は、衛星ごとの重心で読む。
import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
const T = fileURLToPath(new URL('../../../../', import.meta.url));
const BOOKS = {
  mercury: { id: 'mercurySunInertial3d', planets: { 水星: [1] }, want: { 水星: 6 } },
  solar16: { id: 'solarSystem16Inertial3d', planets: { 水星: [1], 金星: [2], '地球と月の重心': [3, 4] }, want: { 1: { 水星: 5, 金星: 2, '地球と月の重心': 2 }, 4: { 水星: 5, 金星: 2, '地球と月の重心': 2 }, 16: { 水星: 3 } } },
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.sqrt(dot(a, a));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

async function run({ book, div, lambda }) {
  const { loadHtmlHeadless } = await import(pathToFileURL(T + '/tests/lib-w279b-headless.mjs'));
  const { HP } = loadHtmlHeadless(T + '/beta/index.html'), B = BOOKS[book], want = B.want[div] || B.want;
  const p = JSON.parse(JSON.stringify(HP.allPresets().find((q) => q.id === B.id))); p.id = '__main_set'; delete p.fitRecord; delete p.abBody;
  delete p.physics.relativeDrag; delete p.physics.gLoc; Object.assign(p.physics, { geoPN: 1, lambdaPN: lambda, kFrame: 0 });
  const v = HP.validatePreset(p); if (!v.ok) throw new Error(v.errors.join(' / '));
  const S = HP.coord3d.makeSim(); S.build(JSON.parse(JSON.stringify(v.preset)));
  const { G, cLight: c } = v.preset.physics, dt = p.physics.stepDt / div;
  const state = (ids) => {
    if (ids.length === 1) { const i = ids[0]; return [[S.x[i] - S.x[0], S.y[i] - S.y[0], S.z[i] - S.z[0]], [S.vx[i] - S.vx[0], S.vy[i] - S.vy[0], S.vz[i] - S.vz[0]]]; }
    let M = 0; const x = [0, 0, 0], w = [0, 0, 0];
    for (const i of ids) { const m = S.m[i]; M += m; x[0] += m * S.x[i]; x[1] += m * S.y[i]; x[2] += m * S.z[i]; w[0] += m * S.vx[i]; w[1] += m * S.vy[i]; w[2] += m * S.vz[i]; }
    return [[x[0] / M - S.x[0], x[1] / M - S.y[0], x[2] / M - S.z[0]], [w[0] / M - S.vx[0], w[1] / M - S.vy[0], w[2] / M - S.vz[0]]];
  };
  const rows = Object.entries(B.planets).filter(([n]) => want[n]).map(([name, ids]) => {
    const [x, w] = state(ids), mu = G * (S.m[0] + ids.reduce((s, i) => s + S.m[i], 0)), h = cross(x, w), a = 1 / (2 / len(x) - dot(w, w) / mu), e = Math.sqrt(1 - dot(h, h) / (mu * a));
    const e1 = x.map((q) => q / len(x)), e2 = cross(h.map((q) => q / len(h)), e1);
    return { name, ids, want: want[name], e1, e2, a, e, formula: 6 * Math.PI * mu / (c * c * a * (1 - e * e)), stepsPerRev: 2 * Math.PI * Math.sqrt(a ** 3 / mu) / dt, rv: dot(x, w), th: 0, passes: [] };
  });
  const cap = Math.max(...rows.map((r) => (r.want + 0.6) * r.stepsPerRev)); let steps = 0;
  while (rows.some((r) => r.passes.length < r.want) && steps < cap) {
    S.step(dt); steps++;
    for (const r of rows) {
      const [x, w] = state(r.ids), rv = dot(x, w); let d = Math.atan2(dot(x, r.e2), dot(x, r.e1)) - r.th; d -= 2 * Math.PI * Math.round(d / (2 * Math.PI));
      if (r.rv < 0 && rv >= 0 && r.passes.length < r.want) r.passes.push(r.th + d * (-r.rv / (rv - r.rv)));
      r.th += d; r.rv = rv;
    }
  }
  return { steps, rows: rows.map(({ name, a, e, formula, stepsPerRev, passes }) => ({ name, a, e, formula, stepsPerRev, passes, advance: (passes.at(-1) - passes[0]) / (passes.length - 1) - 2 * Math.PI })) };
}

if (!isMainThread) parentPort.postMessage(await run(workerData));
else {
  const [book, d] = process.argv.slice(2), div = Number(d); if (!BOOKS[book] || ![1, 4, 16].includes(div)) throw new Error('使い方: main_set.mjs <mercury | solar16> <1 | 4 | 16>');
  const go = (lambda) => new Promise((ok, ng) => { const w = new Worker(new URL(import.meta.url), { workerData: { book, div, lambda } }); w.on('message', ok); w.on('error', ng); });
  const [on, off] = await Promise.all([go(1), go(0)]);
  const out = { book: BOOKS[book].id, stepDivisor: div, steps: { on: on.steps, off: off.steps }, rows: on.rows.map((r, i) => ({
    name: r.name, e: r.e, stepsPerRev: r.stepsPerRev, passes: r.passes.length, formula: r.formula, advanceOn: r.advance, advanceOff: off.rows[i].advance,
    diffOverFormula: (r.advance - off.rows[i].advance) / r.formula, screenOverFormula: r.advance / r.formula })) };
  fs.writeFileSync(fileURLToPath(new URL(`main_set_${book}_h${div}.json`, import.meta.url)), JSON.stringify(out, null, 1) + '\n');
  for (const r of out.rows) console.log(book, '刻み 1/' + div, r.name, '近点の数', r.passes, '1PN の式 [rad/周]', r.formula.toExponential(5), '(入れた時 − 切った時)÷ 1PN の式', r.diffOverFormula.toFixed(6), '画面の近点 ÷ 1PN の式', r.screenOverFormula.toFixed(3));
}
