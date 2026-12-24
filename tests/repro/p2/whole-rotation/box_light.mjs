// 検証版の頁の受理器・build・歩みをそのまま使う 3 つ: 空の箱の光(箱の回転・並進)・全部の天体の初めの速度に Ω×r を足した走り・箱の中の 2 つの合図の時間の伸び → box_light.json
// 走らせ方(公開の木の根から): node tests/repro/p2/whole-rotation/box_light.mjs <html> <出力の階>
import fs from 'node:fs'; import { loadHtmlHeadless } from '../../../lib-w279b-headless.mjs';
const H=loadHtmlHeadless(process.argv[2]),clone=x=>JSON.parse(JSON.stringify(x)),book=id=>clone(H.HP.allPresets().find(q=>q.id===id));
const build=p=>{const v=H.HP.validatePreset(clone(p));if(!v.ok)throw new Error(v.errors.join('/'));const m=clone(v.preset);m.physics=H.evalExpr('xkLockPhysicsCopy')(m.physics);const S=H.evalExpr('makeSim')();S.build(m);S.__w=v.warnings||[];return S;};
const out={};
// ---- 光
const sgl=(m,x,y,vx,vy)=>({type:'single',m,x,y,vx,vy,spin:0,pinned:false});
const lb=(Om,V,src,dst)=>{const c=book('boxrot');c.universeBox.omega=Om;c.universeBox.vx=V;c.bodies=[src,dst].map(p=>sgl(1e-6,p[0],p[1],V-Om*p[1],Om*p[0]));c.photonEmit=[{body:0,t:0,lambda:500,aim:1}];return c;};
function light(Om,V,dt,src,dst){const B=build(lb(Om,V,src,dst)),A=build(lb(0,0,src,dst));let dev=0,n=0;for(let k=0;k<20000;k++){A.step(dt);B.step(dt);if(!(A.photons&&B.photons&&A.photons.length&&B.photons.length)){if(k>2)break;continue;}n++;const a=A.photons[0],b=B.photons[0],t=B.t,g=-Om*t,bx=b.x-V*t,by=b.y;const x=Math.cos(g)*bx-Math.sin(g)*by,y=Math.sin(g)*bx+Math.cos(g)*by,f=Math.hypot(a.x-src[0],a.y-src[1]);if(f>1)dev=Math.max(dev,Math.hypot(x-a.x,y-a.y)/f);}
  return {dev,n,arrived:[(A.photonLog||[]).length,(B.photonLog||[]).length],open:B.boxCarryPhotonOpen||0};}
// 離散の和の式: 中心から出た光を、1 歩ごとに〈回してから進める〉和で、n 歩
const disc=(Om,dt,n)=>{const d=Om*dt,C=Math.cos(d),s=Math.sin(d);let z=[0,0],m=0;for(let k=0;k<n;k++){const e=[Math.cos(k*d),Math.sin(k*d)];z=[z[0]-d*z[1]+e[0],z[1]+d*z[0]+e[1]];const g=-(k+1)*d,x=Math.cos(g)*z[0]-Math.sin(g)*z[1],y=Math.sin(g)*z[0]+Math.cos(g)*z[1];m=Math.max(m,Math.hypot(x-(k+1),y)/(k+1));}return m;};
const L=[];for(const Om of [0.0125,0.025,0.05,-0.05,0.1,-0.1,0.2])for(const dt of [0.0128,0.0064,0.0032,0.0016]){const r=light(Om,0,dt,[0,0],[70,0]);L.push({Om,dt,dev:r.dev,relTo1st:r.dev/Math.abs(Om*dt)-1,discrete:disc(Om,dt,r.n),steps:r.n,arrived:r.arrived.join('/'),open:r.open});}
L.forEach(r=>{const h=L.find(q=>q.Om===r.Om&&q.dt===r.dt/2);r.ratioHalf=h?r.dev/h.dev:null;});out.lightOmega=L;console.table(L);
const A=[];for(const src of [[0,0],[40,-30]])for(let k=0;k<8;k++){const a=k*Math.PI/4,dst=[src[0]+70*Math.cos(a),src[1]+70*Math.sin(a)];const r=light(0.05,0,0.0064,src,dst),h=light(0.05,0,0.0032,src,dst);A.push({src:src.join(','),deg:k*45,dev:r.dev,per1st:r.dev/3.2e-4,ratioHalf:r.dev/h.dev,arrived:r.arrived.join('/')});}
out.lightDir=A;console.table(A);
out.lightTrans=[1,-1,6].map(V=>({V,...light(0,V,0.0064,[0,0],[70,0])}));console.log('箱だけの並進の光',JSON.stringify(out.lightTrans));
// ---- アプリの歩みで、全部の天体の初めの速度に Ω×r を足す(自転にも Ω)
const rel=(S,P,Z)=>{let d=0;for(let i=0;i<S.n;i++)for(let j=0;j<i;j++){const g=Q=>Math.hypot(Q.x[i]-Q.x[j],Q.y[i]-Q.y[j]);const a=g(S),b=g(P);d=Math.max(d,Math.abs(a-b)/a);}let t=0;for(let i=0;i<S.n;i++)t=Math.max(t,Math.abs(S.tau[i]-P.tau[i])/S.t);return {dist:d,clock:t};};
const W=[];{const n0=1e-3;for(const [lab,Om,V,sp] of [['並進だけ V 0.01',0,0.01,0],['回す Ω = 平均運動の 0.1',1e-4,0,1],['同・公転だけ',1e-4,0,0],['回す Ω = 平均運動の 1',1e-3,0,1]]){const p=book('twoBodyOnly3d'),q=clone(p);for(const b of q.bodies){b.vx+=V-Om*b.y;b.vy+=Om*b.x;if(sp)b.spin+=Om;}const a=build(p),b=build(q),dt=p.physics.stepDt;const r={book:'twoBodyOnly3d',lab};for(let k=1;k<=360;k++){a.step(dt);b.step(dt);if(k===1||k===360){const z=rel(a,b);r['dist'+k]=z.dist;r['clock'+k]=z.clock;}}r.tau=[a.tau[0],a.tau[1],a.t];W.push(r);}}
{for(const [lab,Om,V,sp] of [['並進だけ V 6',0,6,0],['回す Ω 0.05・自転も',0.05,0,1],['回す Ω 0.05・公転だけ',0.05,0,0],['回す Ω 0.005・自転も',0.005,0,1]]){const mk=()=>{const S=build(book('boxone'));for(let i=0;i<S.n;i++)S.vx[i]-=6;return S;};const a=mk(),b=mk();for(let i=0;i<b.n;i++){b.vx[i]+=V-Om*b.y[i];b.vy[i]+=Om*b.x[i];if(sp)b.spin[i]+=Om;}const r={book:'boxone',lab};for(let k=1;k<=600;k++){a.step(0.0064);b.step(0.0064);if(k===1||k===600){const z=rel(a,b);r['dist'+k]=z.dist;r['clock'+k]=z.clock;}}W.push(r);}}
out.engineWhole=W;console.table(W);
// ---- 時間の伸び: 共動の源と受け手の間へ 2 つの合図(間 0.2)。器は、受け手から R=6 の所で着いたと数える —— 数値の解も R=6 で止めて器と比べ、式(受け手の所まで = R 0)とは R 0 の数値の解で比べる
const st=[];for(const [K,X] of [[0.0008,150],[0.0227,150],[0.3,110],[0.924196,50]]){const H0=0.1,c0=30,dl=0.2,dt=0.0004;
  const c=book('boxredshift');c.physics.G=0.9;/* X_k = G/c0^2 = 0.001 */c.universeBox.D=K/0.001;c.bodies=[sgl(1e-6,-X,0,-H0*X,0),sgl(1e-6,0,0,0,0)];c.photonEmit=[{body:0,t:0,lambda:500,aim:1},{body:0,t:dl,lambda:500,aim:1}];
  const S=build(c),tO=[];let seen=0;const Rr=Math.max(S.R[1],6);for(let k=0;k<200000&&seen<2;k++){S.step(dt);const l=(S.photonLog||[]).length;while(seen<l){const g=S.photonLog[seen];tO.push([g.tO,S.tau[1],g.tE,g.z]);seen++;}}
  const tauI=(t0,t1)=>{let a=0,n=4000;for(let i=0;i<n;i++)a+=Math.exp(-K*Math.exp(-H0*(t0+(i+.5)/n*(t1-t0))));return a*(t1-t0)/n;};
  const arr=(te,R)=>{let r=-X*Math.exp(H0*te),t=te;const h=2e-4,f=(r,t)=>H0*r+c0*Math.exp(-2*K*Math.exp(-H0*t));for(;;){const a=f(r,t),b=f(r+h/2*a,t+h/2),n=r+h*b;if(n>=-R)return t+h*(-R-r)/(n-r);r=n;t+=h;}};
  const bs=(t1,t2,e1,e2)=>{const lg=H0*((t1+t2)/2-(e1+e2)/2);return {b_abs:Math.log((t2-t1)/(e2-e1))/lg,b_clk:Math.log(tauI(t1,t2)/tauI(e1,e2))/lg,zmid:Math.exp(lg)-1,lg};};
  const E=bs(tO[0][0],tO[1][0],tO[0][2],tO[1][2]),O6=bs(arr(0,Rr),arr(dl,Rr),0,dl),O0=bs(arr(0,0),arr(dl,0),0,dl);
  const tauEng=(tO[1][1]-tO[0][1])/tauI(tO[0][0],tO[1][0])-1;const rho=2*K*(1-Math.exp(-O0.lg))/O0.lg*Math.exp(-H0*dl/2);
  st.push({K,X,z_eng:tO[0][3],z:O0.zmid,eng_abs:E.b_abs,ode6_abs:O6.b_abs,eng_clk:E.b_clk,ode6_clk:O6.b_clk,engTauVsFormula:tauEng,ode0_abs:O0.b_abs,'1-rho':1-rho,ode0_clk:O0.b_clk,'1-rho/2':1-rho/2,rho});}
console.table(st);
out.stretch=st;fs.writeFileSync(process.argv[3]+'/box_light.json',JSON.stringify(out,null,1));
