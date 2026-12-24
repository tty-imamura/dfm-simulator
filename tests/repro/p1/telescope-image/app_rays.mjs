// 検証版の頁の本 🌗 spinlens と 💡 lensing で、アプリの光線 HP.traceRay を呼び、上と下を通る光線の曲がりの角と、源の半径を読む → app_rays.json
// 走らせ方(公開の木の根から): node tests/repro/p1/telescope-image/app_rays.mjs <html> <出力の階>
import fs from 'node:fs'; import { loadHtmlHeadless } from '../../../lib-w279b-headless.mjs';
const H=loadHtmlHeadless(process.argv[2]),HP=H.HP,clone=x=>JSON.parse(JSON.stringify(x));
const build=p=>{const v=HP.validatePreset(clone(p));if(!v.ok)throw new Error(v.errors.join('/'));const m=clone(v.preset);m.physics=H.evalExpr('xkLockPhysicsCopy')(m.physics);const S=H.evalExpr('makeSim')();S.build(m);return S;};
const r={};
for(const id of ['spinlens','lensing']){const S=build(HP.allPresets().find(q=>q.id===id));r[id]={R:Array.from(S.R).slice(0,S.n),spin:Array.from(S.spin).slice(0,S.n),p:{kT:S.params.kappaT,D0:S.params.D0,q:S.params.q,c:S.params.cLight,eps:S.params.softening}};
 for(const y0 of [90,150,220]) for(const kF of [1,0]){S.params.kFrame=kF;const f=y=>{const t=HP.traceRay(S,-300,y,1,0,2.7,340,null);return Math.atan2(t.cy,t.cx);};r[id][`asym|${y0}|kF${kF}`]=[f(y0),f(-y0)];}}
fs.writeFileSync(process.argv[3]+'/app_rays.json',JSON.stringify(r,null,1));console.log(JSON.stringify(r));
