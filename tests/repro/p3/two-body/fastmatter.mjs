// 速さが光に近い物質の、曲がりと、到着の遅れ —— 同じ質点のそばを通る光との比。
//   html を読まない・乱数なし・外の道具なし。
//   走らせ方(公開の木の根から): node tests/repro/p3/two-body/fastmatter.mjs → 横の fastmatter.json を書き直す    後ろに --check → 書かずに、記録と 1 字も違わない事を見る
// 式(試験粒子・G=c=1・衝突径数 b=1・ψ=ε/r): ẋ = w(1−qψ)・ẇ = −(ε x/r³) e^{−2nψ}(1+μ w²)。光: 屈折率 e^{2ψ}(論文 1 の式)。
//   サンプル(geoPN=3)= q 10・n 2・μ 0。〈重力だけ〉= q 0・n 0・μ 0。〈1PN の式〉= 加速度の形(Λ −4・B 4・μ 1)。
// 一次の閉じた式: 曲がり ÷ 光 = (1/v² + μ)/2・遅れの係数 D_v = q − 1/v² − μ(光は 2)、遅れ = D_v ∫ψ dl / v。
// 言わない事: 遅い物質の式を v → c へ延ばした値で、模型が速い物質をこう動かす、とは言わない。観測との照合ではない。
import fs from 'node:fs';
export const VERSION='fastmatter-1';
export const FORMS=[['geoPN3','サンプルの組(q 10・n 2・μ 0)',{q:10,n:2,mu:0}],['gravOnly','重力だけ(場の傾きだけ)',{q:0,n:0,mu:0}],['cand0','候補(−3, 9/2, 0)',{q:4.5,n:-.75,mu:0}],['line05','同じ線 μ 1/2(−3.5, 4.25, 0.5)',{q:4.25,n:-.375,mu:.5}],['line1','同じ線 μ 1(−4, 4, 1)',{q:4,n:0,mu:1}],['pn1','1PN の式(加速度の形)',{pn:true,q:4,n:0,mu:1}]];
export const VS=[.03,.1,.3,.5,.9,.99,1], EPS=[1e-7,2e-7], L=1e4;
export const defl=(F,v)=>(1/(v*v)+F.mu)/2, dly=(F,v)=>F.q-1/(v*v)-F.mu;
function rk(f,s,h){const n=s.length,a=f(s),t=new Array(n);for(let i=0;i<n;i++)t[i]=s[i]+h/2*a[i];const b=f(t);for(let i=0;i<n;i++)t[i]=s[i]+h/2*b[i];const c=f(t);for(let i=0;i<n;i++)t[i]=s[i]+h*c[i];const d=f(t);return s.map((x,i)=>x+h/6*(a[i]+2*b[i]+2*c[i]+d[i]));}
// 独立変数は λ(dt = r/v0 dλ)。状態 [x+L… ではなく摂動でなく全体, y, wx, wy, t−x/v0]
export function matter(F,v,ep,H=.01){ const f=(s)=>{const [x,y,wx,wy]=s,r=Math.hypot(x,y),p=ep/r,j=r/v; let dx,dy,ax,ay;
    if(F.pn){dx=wx;dy=wy;const v2=wx*wx+wy*wy,rv=x*wx+y*wy;const g=-ep/(r*r*r)*(1-4*p+v2);ax=g*x+4*ep*rv*wx/(r*r*r);ay=g*y+4*ep*rv*wy/(r*r*r);}
    else{const k=1-F.q*p;dx=wx*k;dy=wy*k;const g=-ep/(r*r*r)*Math.exp(-2*F.n*p)*(1+F.mu*(wx*wx+wy*wy));ax=g*x;ay=g*y;}
    return [dx*j,dy*j,ax*j,ay*j,(1-dx/v)*j];};
  const r0=Math.hypot(L,1),p0=ep/r0,w0=F.pn?v*(1-dly(F,v)*p0):v+(1/v)*(1+F.mu*v*v)*p0; let s=[-L,1,w0,0,0];
  while(s[0]<L-1e-9){ let n=rk(f,s,H); if(n[0]>L){let lo=0,hi=H;for(let i=0;i<60;i++){const m=(lo+hi)/2;n=rk(f,s,m);if(n[0]<L)lo=m;else hi=m;}s=n;break;} s=n;}
  return {angle:-Math.atan2(s[3],s[2]),delay:s[4]}; }
export function light(ep,H=.01){ const f=(s)=>{const [x,y,ux,uy]=s,r=Math.hypot(x,y),g=-2*ep/(r*r*r),c=Math.exp(-2*ep/r),n=Math.hypot(ux,uy),ex=ux/n,ey=uy/n,d=g*(x*ex+y*ey);return [ex*c*r,ey*c*r,(g*x-d*ex)*c*r,(g*y-d*ey)*c*r,(1-ex*c)*r];};
  let s=[-L,1,1,0,0]; while(s[0]<L-1e-9){let n=rk(f,s,H);if(n[0]>L){let lo=0,hi=H;for(let i=0;i<60;i++){const m=(lo+hi)/2;n=rk(f,s,m);if(n[0]<L)lo=m;else hi=m;}s=n;break;}s=n;} return {angle:-Math.atan2(s[3],s[2]),delay:s[4]}; }
export function measure(){ const I=2*Math.asinh(L),li=EPS.map(e=>light(e)),ex=(a)=>2*a[0]-a[1]; const rows=[];
  const Lt={angleOver4eps:ex(li.map((q,i)=>q.angle/(4*EPS[i]))),delayCoef:ex(li.map((q,i)=>q.delay/(EPS[i]*I)))};
  for(const [key,ja,F] of FORMS) for(const v of VS){ const m=EPS.map(e=>matter(F,v,e)); rows.push({key,ja,v,deflOverLight:ex(m.map((q,i)=>q.angle/li[i].angle)),deflFormula:defl(F,v),delayCoef:ex(m.map((q,i)=>q.delay*v/(EPS[i]*I))),delayFormula:dly(F,v)}); }
  const w=(a,b)=>Math.max(...rows.map(r=>Math.abs(r[a]-r[b])/Math.max(1,Math.abs(r[b])))); const g={light:Math.abs(Lt.angleOver4eps-1)<1e-5&&Math.abs(Lt.delayCoef-2)<1e-5,deflection:w('deflOverLight','deflFormula')<1e-4,delay:w('delayCoef','delayFormula')<1e-4};
  const half=EPS.map(e=>matter(FORMS[0][2],1,e,.005)),gate4=Math.abs(ex(half.map((q,i)=>q.angle/li[i].angle))-rows.find(r=>r.key==='geoPN3'&&r.v===1).deflOverLight)<1e-7; g.halfStep=gate4;
  return {version:VERSION,setting:{L,EPS,H:.01},light:Lt,rows,maxRelErr:{deflection:w('deflOverLight','deflFormula'),delay:w('delayCoef','delayFormula')},gates:g,ok:Object.values(g).every(Boolean)}; }
if(import.meta.url==='file://'+process.argv[1]){ const P=new URL('./fastmatter.json',import.meta.url),M=measure(),S=JSON.stringify(M,null,1)+'\n'; if(process.argv.includes('--check')){const same=fs.readFileSync(P,'utf8')===S;console.log(same?'記録と同じ':'記録と違う');process.exit(same&&M.ok?0:1);} fs.writeFileSync(P,S);
  console.log(JSON.stringify(M.light),JSON.stringify(M.maxRelErr),JSON.stringify(M.gates)); for(const r of M.rows) console.log(r.key.padEnd(9),r.v,'曲がり',r.deflOverLight.toFixed(6),'(',r.deflFormula.toFixed(4),') 遅れ',r.delayCoef.toFixed(5),'(',r.delayFormula.toFixed(4),')'); process.exit(M.ok?0:1);}
