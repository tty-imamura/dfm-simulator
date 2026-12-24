// 走らせ方(公開の木の根から): node tests/repro/p3/precession/spin0_app.mjs → 横の spin0_app.json を書き直す
// 公開のアプリの計算の核で、自転 0 の受け手(`twoBodyGyro3d` の写し)の傾きを、刻みを半分ずつにして読む。+ 微小な自転 ±s。
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url';
const T = fileURLToPath(new URL('../../../../', import.meta.url));
const { loadHtmlHeadless } = await import(pathToFileURL(T + '/tests/lib-w279b-headless.mjs'));
const { HP } = loadHtmlHeadless(T + '/beta/index.html');
const cl = (x) => JSON.parse(JSON.stringify(x)), D = 180 / Math.PI;
const P0 = HP.allPresets().find((p) => p.id === 'twoBodyGyro3d');
function run({ s, g, rho, spo, orb, noGyro }) {
  const p = cl(P0); p.bodies[0].spin = s; if (noGyro) delete p.bodies[0].gyro; else p.bodies[0].gyro = { g, rho };
  const Per = p.timeRef.pRef; p.physics.stepDt = P0.physics.stepDt * 360 / spo;
  const v = HP.validatePreset(p); if (!v.ok) throw new Error(v.errors.join('/'));
  const S = HP.coord3d.makeSim(); S.build(cl(v.preset)); const dt = p.physics.stepDt;
  let az0 = Math.atan2(S.say[0], S.sax[0]), turns = 0; const tilt0 = Math.acos(S.saz[0]) * D; let Aperp = 0, A = 0, az1 = null, s1 = null, pred = S.saz[0];
  const n0 = [S.sax[0], S.say[0], S.saz[0]];
  for (let k = 0; k < spo * orb; k++) {
    const a = [S.sax[0], S.say[0], S.saz[0]]; S.step(dt);
    const w = [S._rdWX[0], S._rdWY[0], S._rdWZ[0]], wp = w[0] * a[0] + w[1] * a[1] + w[2] * a[2], q = Math.hypot(w[0] - wp * a[0], w[1] - wp * a[1], w[2] - wp * a[2]);
    A += Math.hypot(...w) * dt; Aperp += q * q * dt * dt / 2; pred *= Math.cos(q * dt);
    const az = Math.atan2(S.say[0], S.sax[0]); let d = az - az0; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; turns += d; az0 = az;
    if (k === spo - 1) { az1 = turns * D; s1 = S.spin[0]; }
  }
  const dotn = n0[0] * S.sax[0] + n0[1] * S.say[0] + n0[2] * S.saz[0];
  return { s0: s, g: noGyro ? null : g, rho: noGyro ? null : rho, spo, orb, dt, Per, tilt0, tiltEnd: Math.acos(S.saz[0]) * D, excess: Math.acos(S.saz[0]) * D - tilt0, predTiltFromCos: Math.acos(pred) * D, az1Deg: az1, azPerOrbit: turns * D / orb, s1, sEnd: S.spin[0], meanOm: A / (dt * spo * orb), moveDeg: Math.acos(Math.min(1, dotn)) * D, Q: S.inertialDrag3GyroQ ?? null, heat: S.inertialDrag3GyroHeat ?? null, spinE: S.inertialDrag3GyroSpinE ?? null };
}
const out = { src: '記録を作った版: v1.50-b372', book: { m: P0.bodies.map((b) => b.m), spin: P0.bodies.map((b) => b.spin), gyro: P0.bodies[0].gyro, dt: P0.physics.stepDt }, zero: [], small: [], ctl: [] };
for (const spo of [360, 720, 1440, 2880, 5760]) { const r = run({ s: 0, g: 0.3, rho: 0, spo, orb: 8 }); out.zero.push(r); console.log('s0=0', spo, r.tiltEnd, r.excess, r.predTiltFromCos, r.azPerOrbit, r.sEnd); }
for (const spo of [360, 1440]) { const r = run({ s: 0.05, g: 1, rho: 0, spo, orb: 8 }); out.ctl.push(r); console.log('s0=.05 g1', spo, r.tiltEnd, r.az1Deg, r.azPerOrbit, r.sEnd); }
for (const g of [1, 0.3]) for (const s of [1e-2, 1e-4, 1e-6, 1e-9, 1e-12, 0, -1e-12, -1e-6, -1e-2]) for (const spo of (Math.abs(s) === 1e-12 || s === 0) ? [360, 1440] : [360]) {
  const r = run({ s, g, rho: 0, spo, orb: 1 }); out.small.push(r); console.log('g', g, 's', s, spo, 'az1', r.az1Deg?.toFixed(6), 'tilt', r.tiltEnd.toFixed(6), 's1', r.s1, 'Q', r.Q);
}
fs.writeFileSync(fileURLToPath(new URL('spin0_app.json', import.meta.url)), JSON.stringify(out, null, 1));
