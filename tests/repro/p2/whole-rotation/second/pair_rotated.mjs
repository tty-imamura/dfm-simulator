// アプリの本 👥 の初めの速度に Ω×r を足した走りを、引きずりと G_loc を切った版(abBody の対照)・刻み半分・自転だけ足した版でも走らせる → pair_rotated.json
// 走らせ方(公開の木の根から): node tests/repro/p2/whole-rotation/second/pair_rotated.mjs <html> <出力の階>
import fs from 'node:fs'; import { loadHtmlHeadless } from '../../../../lib-w279b-headless.mjs';
const H=loadHtmlHeadless(process.argv[2]),cl=x=>JSON.parse(JSON.stringify(x)),book=id=>cl(H.HP.allPresets().find(q=>q.id===id));
const build=p=>{const v=H.HP.validatePreset(cl(p));if(!v.ok)throw new Error(v.errors.join('/'));const m=cl(v.preset);m.physics=H.evalExpr('xkLockPhysicsCopy')(m.physics);const S=H.evalExpr('makeSim')();S.build(m);return S;};
const sep=S=>Math.hypot(S.x[0]-S.x[1],S.y[0]-S.y[1]);const out=[];
for(const off of [false,true])for(const h of [1,4]){const run=(Om,sp)=>{const p=book('twoBodyOnly3d');if(off){Object.assign(p.physics,cl(p.abBody.physicsPatch));if(p.physics.gLoc===null)delete p.physics.gLoc;}
  p.physics.stepDt/=h;for(const b of p.bodies){b.vx-=Om*b.y;b.vy+=Om*b.x;b.spin+=sp;}const S=build(p);for(let k=0;k<360*h;k++)S.step(p.physics.stepDt);return sep(S);};
  const a=run(0,0),b=run(1e-4,1e-4),c=run(0,10);out.push({drag:!off,stepDiv:h,base:a,rot:b,rel:Math.abs(b-a)/a,spinOnly10:Math.abs(c-a)/a});}
console.log(out);fs.writeFileSync(process.argv[3]+'/pair_rotated.json',JSON.stringify(out,null,1));
