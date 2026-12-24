// 検証版の頁の makeSim で、止めた重い源 1 つと軽い粒 1 つを、膨張する箱の中で走らせ、間隔の伸びの指数 n を読む(箱の分け前 φ 4 通り・源の両側)→ 画面(light_particle.txt)
// 2 つの重い天体が回り合う走りは、ここには置いていない。走らせ方(公開の木の根から): node tests/repro/p2/redshift-rate/second/light_particle.mjs <html>
import { loadHtmlHeadless } from '../../../../lib-w279b-headless.mjs';
const makeSim=loadHtmlHeadless(process.argv[2]).evalExpr('makeSim');
const M=500,d=60,w=M/Math.sqrt(d*d+.04),g=M*d/Math.pow(d*d+.04,1.5),v=Math.sqrt(g*d);
for(const phi of[.0056,.0879,.4,.965])for(const e of[0,Math.PI]){const go=H=>{const s=makeSim(),D=w*phi/(1-phi);
 s.build({id:"n",name:"n",camera:{scale:300},world:{boundary:"none",size:0},universeBox:{mode:"exp",H0:H,D,dPower:0,L:900,cx:0,cy:0,vx:0,vy:0,omega:0,amp:0,freq:0,phase:0},physics:{frameWeight:"share",G:1,D0:0,kFrame:1,q:2,kRep:0,muF:0,gammaN:0,kappaS:0,etaRad:0,Kt:10000,cLight:200,radiusScale:.1,softening:.2,timeScale:1,stateCarry:"double"},bodies:[{type:"single",m:M,x:0,y:0,vx:0,vy:0,spin:0,pinned:true},{type:"single",m:1e-3,x:d*Math.cos(e),y:0,vx:0,vy:v*Math.cos(e),spin:0,pinned:false}],overlays:{}});
 const dt=.02,H0=.0002,N=Math.ceil(Math.log(1.1)/H0/dt),per=Math.ceil(2*Math.PI*d/v/dt);let a=0,b=0;for(let k=0;k<N;k++){s.step(dt);const r=Math.hypot(s.x[1]-s.x[0],s.y[1]-s.y[0]);if(k<per)a+=r;if(k>=N-per)b+=r;}return Math.log(b/a)/(H0*(N-per)*dt);};
 const n=go(.0002)-go(0);console.log('軽い粒 φ',phi,e?'逆側':'','n',n.toFixed(5),'2φ',(2*phi).toFixed(4),'比',(n/2/phi).toFixed(3));}
