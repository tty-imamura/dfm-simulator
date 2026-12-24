# 走らせ方(公開の木の根から): python3 -B tests/repro/p4/ring-inverse-chain/second/r3.py > tests/repro/p4/ring-inverse-chain/second/r3.txt
# (a) 合わせの誤差の内(Δχ² 2.3)で、外の外れがどこまで動くか(線形の列だけ)(b) 天の川の留めの比(質量 ±・Υ を固定)(c) 直接だけ/連鎖(d) 混ぜ・アプリの今の形
from ringk import *
W={1:3.081e9,2:1.582e9};K={(p,h):(kern(SIG(.3),p,h),kern(SIG(.7),p,h)) for p in(1,2) for h in(1e-4,.3)}
def kk(p,h,y):a,b=K[p,h];return tuple(u+(y-.3)/.4*(w-u) for u,w in zip(a,b))
rm=lambda d:float(np.sqrt((d**2).mean()));EX=R>25
best={}
for p in(1,2):
  for h in(1e-4,.3):
    for kind,fm in(('carry','M'),('static','M'),('A','A')):
      tab=[]
      for y in np.arange(.02,1.31,.01):
        k=kk(p,h,y);N=Nx(y);pv=1e9
        for b in np.exp(np.linspace(math.log(40),math.log(.02),150)):
          try:v=solve(k,b*W[p],N,fm,kind)
          except Exception:break
          if (v<=0).any() or v.max()>1500 or not np.isfinite(v).all():break
          tab.append((y,b,at(v,R)-V))
      Y=np.array([t[0] for t in tab]);B=np.array([t[1] for t in tab]);D=np.array([t[2] for t in tab]);C=(D/E)**2;o=np.sqrt((D[:,EX]**2).mean(1))
      for w,s in(('P',(R>10)&(R<25)),('Q',(R>1.2)&(R<25))):
        for nm,m in(('自由',Y>0),('.3-.8',(Y>.295)&(Y<.805))):
          c=np.where(m,C[:,s].sum(1),1e9);i=int(np.argmin(c));j=c<c[i]+2.3;print(f'p{p} h{h} {kind} {fm} {w} {nm}: Υ {Y[i]:.2f} β {B[i]:.3f} χ²/点 {c[i]/s.sum():.2f} 合 {rm(D[i][s]):.2f} 外 {o[i]:.2f} | Δχ²<2.3 の内: Υ {Y[j].min():.2f}〜{Y[j].max():.2f} 外 {o[j].min():.1f}〜{o[j].max():.1f} 偏り {D[j][:,EX].mean(1).min():.1f}〜{D[j][:,EX].mean(1).max():.1f}',flush=True)
          if h==1e-4 and nm=='自由' and w=='P':best[p,kind]=(Y[i],B[i])
      for w,s in(('P',(R>10)&(R<25)),):
        m=abs(Y-.5)<.005;c=np.where(m,C[:,s].sum(1),1e9);i=int(np.argmin(c));best[p,kind,'.5']=(.5,B[i])
print('--- 天の川');ex=lambda M,d:(lambda r:M/(2*math.pi*d*d)*np.exp(-r/d))
def bul(r,M=.9e10,a=.5):
  s=np.maximum(r,1e-6)/a;s=np.where(abs(s-1)<1e-3,1.001,s);q=np.where(s<1,np.arccosh(1/np.minimum(s,1))/np.sqrt(np.abs(1-s*s)),np.arccos(1/np.maximum(s,1))/np.sqrt(np.abs(s*s-1)));return M/(2*math.pi*a*a*(1-s*s)**2)*((2+s*s)*q-3)
dk=lambda r:ex(3.5e10,2.6)(r)+ex(.6e10,2.)(r)+ex(1e10,4.)(r)
def vd2(x): # 円盤の力: 輪の動径の力(厚み 0.05)を角の積分で直に
  a=(np.arange(4000)+.5)*.01;out=[]
  phi=(np.arange(720)+.5)*math.pi/720
  for r in x:
    f=0.
    D=r*r+a[:,None]**2-2*r*a[:,None]*np.cos(phi)+.05**2;f=((r-a[:,None]*np.cos(phi))/D**1.5).mean(1);out.append(r*G*(dk(a)*2*math.pi*a*.01*f).sum())
  return np.array(out)
N0=vd2(X)+G*.9e10*X/(X+.5)**2;print('見える質量だけの V(5・8.2・15・25)',np.sqrt([at(N0,q) for q in(5,8.2,15,25)]).round(1))
for ms in(1.,.85,1.15):
  for p,kind,fm in((1,'static','M'),(1,'carry','M'),(1,'A','A')):
    k=kern(lambda r:ms*(dk(r)+bul(r)),p,1e-4);f=lambda b:at(solve(k,b*W[p],ms*N0,fm,kind),8.2)
    bs=np.exp(np.linspace(math.log(1000),math.log(.05),400));pv=None
    for b in bs:
      v=solve(k,b*W[p],ms*N0,fm,kind)
      if (v<=0).any():break
      if at(v,8.2)>=230:break
    z=[round(float(at(v,q)),0) for q in(5,8.2,15,25)];print('質量×',ms,kind,'要る β',round(float(b),2),'V',z,'平均の傾き',round((z[3]-z[0])/20,2),'比(Υ も合わせた NGC)',round(b/best[p,kind][1],1),'比(Υ 0.5 固定の NGC)',round(b/best[p,kind,'.5'][1],1),best[p,kind],best[p,kind,'.5'])
print('--- アプリの今の形(移動だけ・m/r・β1・運ぶ A)と差')
Wo,O,SH,TH=kern(SIG(.5),1,1e-4)
def mov(p):
  M=np.zeros((n,n))
  for i,r in enumerate(X):pass
  return M
o=R>10;x=R[o];v=V[o];n5=N43(.5)[o]
for i in(0,8,11,18):print(x[i],'ΔM_球/見える(見える質量だけ)',round((v[i]**2-n5[i])/n5[i],2),'M_見',round(x[i]*n5[i]/G/1e10,2),'ΔM',round(x[i]*(v[i]**2-n5[i])/G/1e10,2),'σ_M(V だけ)',round(2*x[i]*v[i]*E[o][i]/G/1e10,2),'Υ .3/.7 の比',[round(float((v[i]**2-N43(y)[o][i])/N43(y)[o][i]),2) for y in(.3,.7)])
