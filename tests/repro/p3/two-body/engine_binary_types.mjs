// 公開のアプリの**エンジンそのもの**(検証版の html の sim.step)で、♊(1:1)・⚖️(1:3)の本の局所重力の宣言だけを替えた写しを走らせる。
// 走らせ方(公開の木の根から): node tests/repro/p3/two-body/engine_binary_types.mjs [木の根] → 横の engine_binary_types.json を書き直す。html は書き換えない(宣言の写しだけ)。近点は距離の極小の 3 点の放物線・刻み h/4 と h/8・8 公転。
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const T=path.resolve(process.argv[2]||fileURLToPath(new URL('../../../../',import.meta.url))); const imp=(f)=>import(pathToFileURL(path.join(T,'tests',f)).href);
const { loadHtmlMain }=await imp('lib-w280b-emgrid.mjs'); const { HP }=loadHtmlMain(path.join(T,'beta/index.html'));
const cl=(x)=>JSON.parse(JSON.stringify(x));
const cols={ off:{gLoc:null,drag:false}, recv2:{gLoc:{law:'cLocPow',n:2,pair:'receiver'},drag:true}, sym4:{gLoc:{law:'cLocPow',n:4,pair:'symmetric'},drag:true}, sym2:{gLoc:{law:'cLocPow',n:2,pair:'symmetric'},drag:true} };
function run(id,c,div,N=8){ const b=cl(HP.allPresets?(Array.isArray(HP.allPresets)?HP.allPresets:HP.allPresets()).find(p=>p.id===id):null); b.id=id+'__pair-'+c; delete b.abBody; if(cols[c].gLoc)b.physics.gLoc=cols[c].gLoc;else delete b.physics.gLoc; if(!cols[c].drag){b.physics.relativeDrag.enabled=false;delete b.physics.relativeDrag.initMotion;} b.physics.softening=0.05;
  const v=HP.validatePreset(b); if(!v.ok) throw new Error(JSON.stringify(v.errors).slice(0,400)); HP.sim.build(v.preset); const S=HP.sim, dt=b.physics.stepDt/div, P=2*Math.PI*1000, peri=[],apo=[]; let h=[],un=0,ph0=null;
  const m=[S.m[0],S.m[1]], p0=[0,1].map(k=>m[0]*(k?S.vy:S.vx)[0]+m[1]*(k?S.vy:S.vx)[1]);
  const n=Math.round((N+1.1)*P/dt); for(let k=0;k<=n;k++){ const x=S.x[0]-S.x[1],y=S.y[0]-S.y[1],r=Math.hypot(x,y); let ph=Math.atan2(y,x); if(ph0!==null){let d=ph-ph0;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;un+=d;} else un=ph; ph0=ph; h.push([k*dt,r,un]); if(h.length>5)h.shift();
    if(h.length===5&&((h[2][1]<h[1][1]&&h[2][1]<=h[3][1])||(h[2][1]>h[1][1]&&h[2][1]>=h[3][1]))){ // 5 点の 4 次の補間の極値
      const f=(j,z)=>{let s=0;for(let a=0;a<5;a++){let l=1;for(let q=0;q<5;q++)if(q!==a)l*=(z-(q-2))/(a-q);s+=l*h[a][j];}return s;}; let lo=-1,hi=1;const sg=h[2][1]<h[1][1]?1:-1;for(let i=0;i<80;i++){const a=lo+(hi-lo)/3,c2=hi-(hi-lo)/3;if(sg*f(1,a)<sg*f(1,c2))hi=c2;else lo=a;}const z=(lo+hi)/2;(sg>0?peri:apo).push([h[2][0]+z*dt,f(1,z),f(2,z)]);}
    S.step(dt); }
  const M=N-1,Tp=(peri[M][0]-peri[0][0])/M,dw=(peri[M][2]-peri[0][2])/M-2*Math.PI, a=.5*(peri.slice(0,M+1).reduce((s,p)=>s+p[1],0)+apo.slice(0,M+1).reduce((s,p)=>s+p[1],0))/(M+1), nb=(2*Math.PI+dw)/Tp;
  const p1=[0,1].map(k=>m[0]*(k?S.vy:S.vx)[0]+m[1]*(k?S.vy:S.vx)[1]); return {dw,a,Y:nb*nb*a*a*a-1,dP:Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),e:(apo[0][1]-peri[0][1])/(apo[0][1]+peri[0][1])}; }
const out={target:'beta/index.html(記録を作った版: v1.50-b372)',note:'一次の値への残りは、有限の ε(1.1e-5)と刻みと軟化の分',rows:[]};
for(const [id,eta] of [['binaryCheckEqualInertial3d',.25],['binaryCheckRatio3Inertial3d',.1875]]) for(const div of [4,8]){ const z=run(id,'off',div); for(const c of ['recv2','sym4','sym2']){ const q=run(id,c,div), ep=1/900; const e=.5,pp=q.a*(1-e*e),C=c==='recv2'?4*(1-2*eta):cols[c].gLoc.n;
  const row={id,eta,div,col:c,p:(q.dw-z.dw)/(6*Math.PI*ep/pp),pFormula:(10-C)/6,k:(q.Y-z.Y)/(ep/q.a),kFormula:(-10-C+e*e*20)/(1-e*e),dP:q.dP}; out.rows.push(row); console.log(JSON.stringify(row)); } }
fs.writeFileSync(new URL('./engine_binary_types.json',import.meta.url),JSON.stringify(out,null,1));
