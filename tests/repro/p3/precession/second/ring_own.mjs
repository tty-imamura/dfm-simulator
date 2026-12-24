// 走らせ方(公開の木の根から): node tests/repro/p3/precession/second/ring_own.mjs > tests/repro/p3/precession/second/ring_own.txt(横の ring_own.json も書き直す)
// 土星の環の粒の、別の測り方(公開のアプリの計算の核を呼ぶ)。公転の周期は、粒ごとに〈ちょうど 20 回りに掛かる時間〉で測る(上の階の台本は、決まった時間に回った角)。
import path from 'node:path';import fs from 'node:fs';import{fileURLToPath,pathToFileURL}from'node:url';const T=fileURLToPath(new URL('../../../../../',import.meta.url));
const {loadHtmlMain}=await import(pathToFileURL(T+'/tests/lib-w280b-emgrid.mjs'));const{HP}=loadHtmlMain(T+'/beta/index.html');
const F=Array.from({length:11},(_,i)=>i/10),out={};
function per(id,patch,f,dt,NR){const P=structuredClone(HP.allPresets().find(p=>p.id===id));Object.assign(P.physics,patch||{});HP.loadPreset(id,false);if(patch)HP.sim.build(P);const S=HP.sim;S.spin[0]*=f;const G=[];for(let i=7;i<S.n;i++)if(S.m[i]<1e-4)G.push(i);
 const mx=G.map(i=>({r:Math.hypot(S.x[i],S.y[i]),a:Math.atan2(S.y[i],S.x[i]),s:0,t:null}));let t=0,left=G.length;const tgt=2*Math.PI*NR;
 for(let k=0;k<4e4&&left;k++){S.step(dt);t+=dt;G.forEach((i,j)=>{const g=mx[j];if(g.t)return;const a=Math.atan2(S.y[i],S.x[i]);let d=a-g.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;g.a=a;const s0=g.s;g.s+=d;if(Math.abs(g.s)>=tgt){g.t=t-dt+dt*(tgt-Math.abs(s0))/Math.abs(d);left--;}});}
 return mx.map(g=>[g.r,g.t?1/g.t:NaN]);}
const B={kFrame:1,geoPN:2,lambdaPN:0,frameWeight:'share',q:3};
const C=[['比べ用 q3 D0.1','saturnRingReal',B],['D0 0.3','saturnRingReal',{...B,D0:.3}],['D0 0.03','saturnRingReal',{...B,D0:.03}],['重みの型 pull','saturnRingReal',{...B,frameWeight:'pull',D0pull:3.24204e-5}],['q 2','saturnRingReal',{...B,q:2}],['q 4','saturnRingReal',{...B,q:4}],['💍 公開のまま(kFrame 0)','saturnRingReal',null],['💿(比べ用に残す本)のまま','saturnRingRealKF1',null]];
for(const [n,id,p] of C){const R=F.map(f=>per(id,p,f,.5,20)),N=R[0].length,b=R[0];const rows=[];for(let j=0;j<N;j++){const y=R.map(q=>(q[j][1]-b[j][1])/b[j][1]);rows.push([b[j][0],y]);}
 const mxall=Math.max(...rows.flatMap(q=>q[1].map(Math.abs)));const cnt=tol=>rows.filter(([r,y])=>{let u=0,d=0;for(let k=1;k<y.length;k++){const e=y[k]-y[k-1];if(e>tol)u=1;if(e<-tol)d=1;}return u&&d;}).map(q=>q[0]).sort((a,b)=>a-b);
 const o=out[n]={grains:N,max:mxall};for(const t of [1e-2,1e-3,1e-4,1e-6]){const c=cnt(t*mxall);o['tol'+t]=[c.length,c[0],c.at(-1)];}console.log(n,JSON.stringify(o));}
fs.writeFileSync(fileURLToPath(new URL('ring_own.json',import.meta.url)),JSON.stringify(out,null,1));
