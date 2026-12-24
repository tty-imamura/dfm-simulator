// 走らせ方: sat_scan.py が、条件を環境変数で渡して呼ぶ。結果は標準出力へ JSON で書く。
// 公開のアプリの計算の核を変えずに、環の粒子の公転のずれを、自転の倍率 f(または kFrame)で刻んで測る。
// 測る物: 窓の平均の半径 rMean・比角運動量 h の初めと終わり・始めの流れの接線の速さ uT(f の走行そのもの)・粒の選び(IDX0 から)・physics の当て(PATCH)。
// 使い方: CFG='{"id":..,"patch":{..},"mode":"spin"|"kF","idx0":7,"mmax":1e-4}' FS='[0,..]' DT=0.5 TT=624 node sat_run.mjs <html>
import { loadHtmlMain } from '../../../lib-w280b-emgrid.mjs';
const { HP } = loadHtmlMain(process.argv[2] || 'index.html');
const cfg = JSON.parse(process.env.CFG), fs = JSON.parse(process.env.FS), dt = +process.env.DT, T = +process.env.TT;
function setup() { if (cfg.patch) { const P = structuredClone(HP.allPresets().find((p) => p.id === cfg.id)); Object.assign(P.physics, cfg.patch); HP.loadPreset(cfg.id, false); HP.sim.build(P); } else HP.loadPreset(cfg.id, false);
  const S = HP.sim; if (cfg.qset !== undefined) S.params.q = cfg.qset; return S; }
function run(f) { const S = setup(); const s0 = S.spin[0];
  if (cfg.mode === 'spin') S.spin[0] = s0*f; else S.params.kFrame = f;
  if (cfg.core && S.coreJ && cfg.mode === 'spin') { S.coreJ[0] *= f; if (S.coreOmV) S.coreOmV[0] *= f; }   // 🎯: コアの角運動量も同じ倍率(差動 Ω_c − s も f 倍)
  const G = S.params.G, M = S.m[0], idx = []; const mmax = cfg.mmax ?? 1e-4; for (let i = cfg.idx0 ?? 7; i < S.n; i++) if (S.m[i] < mmax) idx.push(i);
  const r0 = idx.map((i) => Math.hypot(S.x[i], S.y[i])), th = idx.map((i) => Math.atan2(S.y[i], S.x[i])), acc = idx.map(() => 0), rs = idx.map(() => 0);
  const h0 = idx.map((i) => S.x[i]*S.vy[i] - S.y[i]*S.vx[i]);
  S.step(1e-9); const ut = idx.map((i) => { const x = S.x[i], y = S.y[i], r = Math.hypot(x, y); return (S.uPx[i]*(-y) + S.uPy[i]*x)/r; });
  const vt0 = idx.map((i) => { const x = S.x[i], y = S.y[i], r = Math.hypot(x, y); return (S.vx[i]*(-y) + S.vy[i]*x)/r; });
  const nSteps = Math.round(T/dt); let t = 0;
  for (let s = 0; s < nSteps; s++) { S.step(dt); t += dt;
    for (let k = 0; k < idx.length; k++) { const i = idx[k], a = Math.atan2(S.y[i], S.x[i]); let d = a - th[k]; while (d > Math.PI) d -= 2*Math.PI; while (d <= -Math.PI) d += 2*Math.PI; acc[k] += d; th[k] = a; rs[k] += Math.hypot(S.x[i], S.y[i]); } }
  const rows = idx.map((i, k) => { const x = S.x[i], y = S.y[i], vx = S.vx[i], vy = S.vy[i], r = Math.hypot(x, y), v2 = vx*vx + vy*vy, mu = G*(M + S.m[i]);
    const a = 1/(2/r - v2/mu), h = x*vy - y*vx, e = Math.sqrt(Math.max(0, 1 - h*h/(mu*a)));
    return { i, r0: r0[k], uT: ut[k], vT0: vt0[k], OmMean: acc[k]/t, rMean: rs[k]/nSteps, OmK0: Math.sqrt(mu/r0[k]**3), h0: h0[k], h, r, a, e }; });
  return { f, q: S.params.q, kFrame: S.params.kFrame, spin: S.spin[0], R0: S.R[0], D0: S.params.D0, fw: S.params.frameWeight, geoPN: S.params.geoPN, soft: S.params.softening, t, nSteps, rows }; }
const out = { cfg, dt, T, at: new Date().toISOString(), runs: fs.map(run) };
console.log(JSON.stringify(out));
