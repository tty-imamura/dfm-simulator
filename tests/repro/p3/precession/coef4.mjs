// 走らせ方(公開の木の根から): node tests/repro/p3/precession/coef4.mjs > tests/repro/p3/precession/coef4.txt(横の coef4.json も書き直す)
// 引きずりの係数を 10 から 4 に替えた時の、軸引きずりの大きさ。横の omega_app.json(係数 10)と比べる。
// 検証版の頁の写しを一時の階に作り、係数を書いた 1 か所だけを 4 に替えて、同じ計算の核を呼ぶ。公開の頁は変えない。
// 係数は、源の引きずり半径(2 乗で効く)と、受け手の自分の重み(1 乗で効く)の両方に入る。だから、天体から出る分は 0.4³ = 0.064 倍、宣言で大きさを置く背景は 0.4 倍に成る。
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const T = fileURLToPath(new URL('../../../../', import.meta.url)), here = (f) => fileURLToPath(new URL(f, import.meta.url));
const { loadHtmlHeadless } = await import(pathToFileURL(T + '/tests/lib-w279b-headless.mjs'));
const OLD = 'function invSqKappa0(G,c){ return (10*G)/', html = fs.readFileSync(T + '/beta/index.html', 'utf8');
if (html.split(OLD).length !== 2) throw new Error('係数の行が 1 つに決まらない');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'coef4-')); fs.writeFileSync(path.join(tmp, 'index.html'), html.replace(OLD, OLD.replace('10*G', '4*G')));
const { HP } = loadHtmlHeadless(path.join(tmp, 'index.html')), A = JSON.parse(fs.readFileSync(here('omega_app.json')));
const src = HP.allPresets().find((p) => p.id === 'solarSystem16Inertial3d'), cl = (x) => JSON.parse(JSON.stringify(x)), len = (a) => Math.hypot(...a), sub = (a, b) => a.map((q, k) => q - b[k]);
function omega(galaxy) {
  const b = cl(src); delete b.abBody; delete b.fitRecord; b.id = '__coef4';
  b.physics.relativeDrag = { law: 'inertial', invSq: { kernel: 'k1', rdRule: 'kappaM' }, pairs: 'all', history: 'positions', initMotion: 'observed', spinDrag: { rot: 'off', axial: 'on', axialModel: 'bevel' }, ...(galaxy ? { galaxyAxial: galaxy } : {}) };
  const v = HP.validatePreset(b); if (!v.ok) throw new Error(v.errors.join(' / '));
  const S = HP.coord3d.makeSim(); S.build(cl(v.preset)); S.step(b.physics.stepDt);
  return Array.from({ length: S.n }, (_, i) => [S._rdWX[i], S._rdWY[i], S._rdWZ[i]]);
}
const loc = omega(null), all = omega(A.gM);
const rows = A.NAME.map((name, i) => { const b10 = sub(A.main.W[i], A.none.W[i]), b4 = sub(all[i], loc[i]);
  return { name, bodies10: len(A.none.W[i]), bodies4: len(loc[i]), ratioBodies: len(loc[i]) / len(A.none.W[i]), ratioBackground: len(b4) / len(b10), ratioBodiesToBackground10: len(A.none.W[i]) / len(b10), ratioBodiesToBackground4: len(loc[i]) / len(b4) }; });
fs.writeFileSync(here('coef4.json'), JSON.stringify({ coefficient: [10, 4], unit: '計算の核の時間の単位あたりの角', rows }, null, 1) + '\n');
console.log('天体 | 天体から出る分 係数 4 ÷ 10 | 宣言で置いた背景 係数 4 ÷ 10 | 天体の分 ÷ 背景 係数 10 → 4(背景の宣言は同じまま)');
for (const r of rows) console.log(r.name, '|', r.ratioBodies.toFixed(5), '|', r.ratioBackground.toFixed(5), '|', r.ratioBodiesToBackground10.toExponential(3), '→', r.ratioBodiesToBackground4.toExponential(3));
fs.rmSync(path.join(tmp, 'index.html')); fs.rmdirSync(tmp);
