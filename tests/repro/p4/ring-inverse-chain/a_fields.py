# 走らせ方(公開の木の根から): python3 -B tests/repro/p4/ring-inverse-chain/a_fields.py
# (1) 前向きの予測: 式 4 × 場の形 —— 合わせた点と、外した点を分ける
from common import *
o=OUT;x=R[o];v=V[o];e=E[o];n=len(x);res={}
def stat(d,e):return dict(rms=round(float(np.sqrt((d**2).mean())),2),bias=round(float(d.mean()),2),chi2n=round(float(((d/e)**2).mean()),2),n=len(d))
sel={'T1':(np.array([0,n-1]),np.arange(1,n-1)),'T2':(np.arange(0,9),np.arange(9,n)),'T3':(np.arange(n),np.arange(n)),'T4':(np.arange(0,n,2),np.arange(1,n,2))}
print('T1 = 両端の 2 点で合わせ、間の 17 点を外す/T2 = 10.04〜%.2f の 9 点で合わせ、外の 10 点を外す/T3 = 19 点に合わせた残り(予測ではない)/T4 = 1 つおきの 10 点で合わせ 9 点を外す'%x[8])
# 比べる基準(引きずりを使わない)
N=vn2(.5)[o]
def base(tag,f,starts):
  for t in('T1','T2','T3','T4'):
    a,b=sel[t]
    best=min((lm(lambda p:(f(p,x[a],N[a])-v[a])/e[a],s) for s in starts),key=lambda z:z[1])
    d=f(best[0],x[b],N[b])-v[b];res[f'base/{tag}/{t}']=dict(p=[float(q) for q in best[0]],**stat(d,e[b]))
base('Vconst',lambda p,x,N:p[0]+0*x,[(150,)])
base('Vlin_lnR',lambda p,x,N:p[0]+p[1]*np.log(x/20),[(150,0)])
base('pISO',lambda p,x,N:np.sqrt(N+p[0]**2*(1-abs(p[1])/x*np.arctan(x/abs(p[1])))),[(130,3),(150,8)])
def nfw(p,x,N):
  g=lambda y:np.log(1+y)-y/(1+y)
  return np.sqrt(np.maximum(N+p[0]**2*g(x/abs(p[1]))*abs(p[1])/x,1))
base('NFW',nfw,[(300,20),(250,10)])
gd=1.2e-10*3.0857e19/1e6 # (km/s)^2/kpc
for y in(.3,.5,.7):
  N1=vn2(y)[o];gN=N1/x;vr=np.sqrt(x*gN/(1-np.exp(-np.sqrt(gN/gd))));res[f'base/RAR0par/U{y}']=stat(vr-v,e)
def run(tag,ff,st,np_):
  for y in(.5,.3,.7):
    N=vn2(y)[o]
    for t in('T1','T2','T3','T4'):
      a,b=sel[t]
      if t=='T1' and np_!=2:continue
      if len(a)<np_+1 and t!='T1':continue
      if y!=.5 and t=='T4':continue
      for fm in FORMS:
        f=fit(ff,st,fm,x[a],v[a],e[a],N[a])
        if f is None:continue
        with np.errstate(all='ignore'):vv=Vcirc(fm,*ff(f[0],x),N)
        r=dict(p=[round(float(q),4) for q in f[0]],fitchi2=round(float(f[1]),3),dof=len(a)-np_,**stat(vv[b]-v[b],e[b]))
        r['V30']=round(float(vv[11]),2);res[f'{tag}/{fm}/U{y}/{t}']=r
for k in('C1','FL','LN','PW'):run(k,*FAM[k],2)
for k in('P3','CS'):run(k,*FAM[k],3)
run('C2',*FAM['C2'],4)
for k in(3,4,5,6):ff,s=knots(k,x[0],x[-1]);run(f'K{k}',ff,s,k)
# 誤差: 合わせる 2 点を誤差の内で振る(C1・T1・1000 回)
rng=np.random.default_rng(3198);a,b=sel['T1']
for fm in FORMS:
  s0=res[f'C1/{fm}/U0.5/T1']['p'];z=[]
  for _ in range(300):
    q=lm(lambda p:(Vcirc(fm,*f_C1(p,x[a]),N[a])-vv_)/e[a],s0,60) if False else None
    vv_=v[a]+e[a]*rng.standard_normal(2);p,c=lm(lambda p:(Vcirc(fm,*f_C1(p,x[a]),N[a])-vv_)/e[a],s0,60)
    if c<1e-6:z.append(Vcirc(fm,*f_C1(p,x[11:12]),N[11:12])[0])
  z=np.array(z);res[f'MC/C1/{fm}']=dict(n=len(z),V30_mean=round(float(z.mean()),2),V30_sd=round(float(z.std()),2),obs=float(v[11]),err=float(e[11]))
json.dump(res,open(os.path.join(HERE,'a_fields.json'),'w'),ensure_ascii=False,indent=0)
print('x[11]=',x[11])
for k,r in res.items():print(k,r)
