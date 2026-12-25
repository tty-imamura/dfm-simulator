// 検証版の頁の dfmRingPhase・dfmMMPhaseCount を、字のまま切り出して呼ぶ(並進と回転を重ねた環・引きずりの割合 kR・直交する腕)。
// λ0 で割る列の、時計の因子に入れる速さは、場に対する全速さ(頁の既定)。前の数え方(光が進む方向の成分)は、終わりに component と書く。
// 走らせ方(公開の木の根から): node tests/repro/p1/ring-and-arm/ringphase_app.mjs <html> <出力の階>  → <出力の階>/ringphase_app.json
//   前の数え方: node tests/repro/p1/ring-and-arm/ringphase_app.mjs <html> <出力の階> component  → <出力の階>/ringphase_app_component.json
import fs from 'node:fs'; import vm from 'node:vm';
const h=fs.readFileSync(process.argv[2],'utf8');
const fn=(n)=>{const i=h.indexOf('function '+n+'(');let d=0,j=h.indexOf('{',i);for(let k=j;;k++){if(h[k]==='{')d++;if(h[k]==='}'&&--d===0)return h.slice(i,k+1);}};
const old=process.argv[4]==='component',cs=old?{clockSpeed:'component'}:{};
const cx={Math,Number,String};vm.createContext(cx);
vm.runInContext(`const DFM_PHASE_DIVISOR="emitter",DFM_RING_KR_MAIN=0,DFM_RING_KT_MAIN=1,DFM_CLOCK_SPEED="full";${fn('dfmClockSpeedOf')}\n${fn('dfmPhaseDivisorOf')}\n${fn('dfmRingPhase')}\n${fn('dfmMMPhaseCount')};this.r=dfmRingPhase;this.m=dfmMMPhaseCount`,cx);
const out={ring:[],mm:null};
for(const k of [0,1,2,3,4,5,6,7]){const r=cx.r({omega:.1,V:{x:.5,y:0},kT:0,theta0:Math.PI*k/4,...cs});out.ring.push([45*k,r.dNEmitter,r.dNHeld,r.integ.dNHeldLocal]);}
for(const q of [0,.25,.5,1]){const r=cx.r({omegaPlat:.1,kR:q,...cs});out.ring.push(['kR',q,r.dNEmitter,r.dNHeld,r.closed.dNProper]);}
const m=cx.m({L:6,c:1,lambda0:1,beta:.5,...cs});out.mm=[m.NEmitter,m.NperpEmitter,m.NHeld,m.NperpHeld];
fs.writeFileSync(process.argv[3]+(old?'/ringphase_app_component.json':'/ringphase_app.json'),JSON.stringify(out,null,1));console.log(JSON.stringify(out));
