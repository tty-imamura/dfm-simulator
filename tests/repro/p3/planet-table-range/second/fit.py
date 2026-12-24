# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/planet-table-range/second/fit.py 0.5 1 tests/repro/p3/planet-table-range/second/fit_pert.json
#   引数: 刻みの日数・惑星どうしの引力(1 = 在り/0 = 無し)・書き出す先。gcc を使う(nb.c を一時の階で作る)。
# 別に書いた計算: 1PN で走らせた N 体の道から往復の測距を作り、今の計算(一次の形)を、同じ摂動の下で、非線形に(ガウス–ニュートンを繰り返して)合わせ直す。rangefit3d.py の字は使っていない。
import os,tempfile
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'../../../../..'))
import numpy as np, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
W=os.path.join(tempfile.mkdtemp(),'nb'); subprocess.run(['gcc','-O2','-o',W,os.path.join(HERE,'nb.c'),'-lm'],check=True)
C=299792.458*86400; GM0=1.32712440018e11*86400**2; RG=GM0/C**2
B=json.load(open(os.path.join(ROOT,'tests/data-w318c-solar16-input.json')))['bodies']
ix=[[0],[1],[2],[3,4],[5],[6,7,8,9,10],[11,12]]; g=[]
for q in ix:
    M=sum(B[i]['m'] for i in q); g.append([M/B[0]['m']*GM0]+[sum(B[i]['m']*B[i][k] for i in q)/M*(1e6 if k[0]!='v' else 864000.) for k in('x','y','z','vx','vy','vz')])
S0=np.array(g); NM=['sun','mercury','venus','earth','mars','jupiter','saturn']
sa=B[0]['spinAxis'];a,b=np.radians(sa['tiltDeg']),np.radians(sa['azimuthDeg']);POLE=[np.sin(a)*np.cos(b),np.sin(a)*np.sin(b),np.cos(a)]
yr=lambda y:(y-2000.)*365.25
H=float(sys.argv[1]) if len(sys.argv)>1 else 0.5
T0,T1=-400.,7680.; RDG=1e-2
PERT=int(sys.argv[2]) if len(sys.argv)>2 else 1   # 0 = 惑星の質量を 1e-12 倍に(摂動なし)
def run(co,S,J2=0.):
    S=S.copy()
    if not PERT: S[1:,0]*=1e-12
    s=' '.join(repr(float(x)) for x in list(co)+[J2]+POLE+[T0,T1,H])+'\n'+'\n'.join(' '.join(repr(float(x)) for x in r) for r in S)
    return np.frombuffer(subprocess.run([W],input=s.encode(),capture_output=True,check=True).stdout).reshape(-1,7,9)
def at(o,i,t):
    u=(t-T0)/H;k=np.floor(u).astype(int);f=(u-k)[:,None];p0,v0,a0=o[k,i,:3],o[k,i,3:6]*H,o[k,i,6:]*H*H;p1,v1,a1=o[k+1,i,:3],o[k+1,i,3:6]*H,o[k+1,i,6:]*H*H
    d=p1-p0; return p0+f*v0+f**2/2*a0+f**3*(10*d-6*v0-4*v1-1.5*a0+.5*a1)+f**4*(-15*d+8*v0+7*v1+1.5*a0-a1)+f**5*(6*d-3*v0-3*v1-.5*a0+.5*a1)
def rng(o,i,t3,xi=0.,gam=1.):
    # 往復の半分(km)。xi: 軌道の動径へ xi*GM/c^2 足してから、等方の光の式で測る(= 光も一緒に替えるのと同じ)
    def hp(j,t):
        s=at(o,0,t);x=at(o,j,t);h=x-s;return s+h*(1+xi*RG/np.linalg.norm(h,axis=1))[:,None],s
    xr,sr=hp(3,t3); hr=np.linalg.norm(xr-sr,axis=1); d1=np.linalg.norm(at(o,i,t3)-xr,axis=1)
    for _ in range(9):
        xp,sp=hp(i,t3-d1/C);rp=np.linalg.norm(xp-sp,axis=1);R=np.linalg.norm(xp-xr,axis=1);d1=R+(1+gam)*RG*np.log((rp+hr+R)/(rp+hr-R))
    t2=t3-d1/C;d2=d1.copy()
    for _ in range(9):
        xe,se=hp(3,t2-d2/C);re=np.linalg.norm(xe-se,axis=1);R=np.linalg.norm(xp-xe,axis=1);d2=R+(1+gam)*RG*np.log((rp+re+R)/(rp+re-R))
    return .5*(d1+d2)
def sched(seed):
    r=np.random.default_rng(seed);d={}
    for nm,a,b,n in(('mercury',2011.25,2015.33,1200),('venus',2006.3,2014.9,1300),('mars',1999.2,2020.0,5000)):d[nm]=np.sort(r.uniform(yr(a),yr(b),n))
    d['mer314']=np.sort(r.uniform(yr(2011.37),yr(2012.71),314)); return d
PN=(-4,4,1,0);NOW=(-14,10,0,0)
base=run(PN,S0); SC=sched(77)
def mask(nm,t):
    i=NM.index(nm);e=at(base,3,t);u=at(base,i,t)-e;s=at(base,0,t)-e;c=(u*s).sum(1)/np.linalg.norm(u,axis=1)/np.linalg.norm(s,axis=1);return np.degrees(np.arccos(c))>5
for k in SC: SC[k]=SC[k][mask('mercury' if k=='mer314' else k,SC[k])]
def obs(o,sets,**k): return np.concatenate([rng(o,NM.index('mercury' if s=='mer314' else s),SC[s],**k) for s in sets])
ALL=['mercury','venus','mars','mer314']
# 偏微分(中心差分)
def pars(ext):
    p=[(i,c) for i in(1,2,3,4) for c in range(1,7)]+[(0,0)]
    if ext: p+=[(i,c) for i in(5,6) for c in range(7)]
    return p
def step(p):
    i,c=p; return S0[i,0]*1e-7 if c==0 else (100. if c<4 else 100.*0.002)
def shiftS(p,h): S=S0.copy();S[p[0],p[1]]+=h;return S
AP=pars(True)
def col(p):
    h=step(p);return {k:v for k,v in zip(ALL,zip(*[[rng(o,NM.index('mercury' if s=='mer314' else s),SC[s]) for s in ALL] for o in(run(PN,shiftS(p,h)),run(PN,shiftS(p,-h)))]))}
with ThreadPoolExecutor(2) as ex: cols=list(ex.map(col,AP))
J={s:np.stack([(c[s][0]-c[s][1])/2 for c in cols],1) for s in ALL}   # step 単位
jp=[obs(run(PN,S0,J2=x),ALL) for x in(1e-6,-1e-6)]; dj=(jp[0]-jp[1])/2; q=0;JJ={}
for s in ALL: JJ[s]=dj[q:q+len(SC[s])];q+=len(SC[s])
Y0={s:obs(base,[s]) for s in ALL}
def fit(tag,sets,co=NOW,xi=0.,ext=False,j2=False,bias=False,it=4,hold=None,J2true=0.):
    np_=39 if ext else 25; A=np.concatenate([J[s][:,:np_] for s in sets])
    if j2: A=np.c_[A,np.concatenate([JJ[s] for s in sets])]
    if bias:
        for s in sets: A=np.c_[A,np.concatenate([np.full(len(SC[z]),float(z==s)) for z in sets])]
    y0=np.concatenate([Y0[s] for s in sets]); lab=np.concatenate([[s]*len(SC[s]) for s in sets]); tt=np.concatenate([SC[s] for s in sets])
    use=np.ones(len(y0),bool)
    if hold: use=np.concatenate([SC[s]<np.quantile(SC[s],hold) for s in sets])
    nz=np.linalg.norm(A,axis=0);X=np.zeros(A.shape[1]);hist=[]
    for k in range(it+1):
        S=S0.copy()
        for z in range(np_): S[AP[z][0],AP[z][1]]+=X[z]*step(AP[z])
        o=run(co,S,J2=X[np_]*1e-6 if j2 else 0.); y=obs(o,sets,xi=xi)-y0
        if bias: y=y+A[:,-len(sets):]@X[-len(sets):]
        hist.append(float(np.sqrt((y[use]**2).mean())))
        if k==it: break
        # 弱い縛り(1 目盛り 100 km・km の残りの 1e-2 倍)で、解けない向きへ飛ぶのを止める
        m=len(X);E=np.eye(m)*RDG; X-=np.linalg.lstsq(np.r_[A[use],E],np.r_[y[use],E@X],rcond=1e-14)[0]
    r=dict(tag=tag,n=int(use.sum()),npar=int(A.shape[1]),iter=hist,rms=hist[-1],max=float(abs(y[use]).max()),per={s:float(np.sqrt((y[use&(lab==s)]**2).mean())) for s in sets})
    if hold: r['holdout']={s:float(np.sqrt((y[~use&(lab==s)]**2).mean())) for s in sets}
    if j2: r['J2']=float(X[np_]*1e-6)
    if bias: r['bias']=[float(-x) for x in X[-len(sets):]]
    r['dlnGM']=float(X[24]*1e-7)
    print(json.dumps(r,ensure_ascii=False),flush=True);return r
if __name__=='__main__':
    A3=['mercury','venus','mars'];Z=11/3;out=[]
    F=lambda *a,**k:out.append(fit(*a,**k))
    F('零試験: 1PN の式どうし・動径 +0 → 0',A3,co=PN)
    sh=(-4-22/3,4+22/3,1-11/3,11)
    F('零試験: ずらしだけの式 + 座標を戻す',A3,co=sh,xi=Z)
    F('今の計算・光は今のまま',A3);F('今の計算・光も一緒',A3,xi=Z)
    for s in(['mercury'],['venus'],['mars'],['mer314']): F('別々 光は今のまま '+s[0],s);F('別々 光も一緒 '+s[0],s,xi=Z)
    if PERT:
        F('木星・土星の状態と質量も自由',A3,ext=True);F('同・光も一緒',A3,ext=True,xi=Z)
        F('+J2',A3,j2=True);F('mer314 +J2',['mer314'],j2=True);F('+距離のずれ',A3,bias=True);F('全部(木土・J2・ずれ)',A3,ext=True,j2=True,bias=True);F('全部・光も一緒',A3,ext=True,j2=True,bias=True,xi=Z)
        F('前の 7 割に当てて、後の 3 割を予告',A3,hold=.7);F('同・光も一緒',A3,hold=.7,xi=Z)
        s1=(-6,3,3,0); F('(-2,-1,2) 1 目盛り',A3,co=s1);F('(-2,-1,2) 1 目盛り + J2',A3,co=s1,j2=True);F('(-2,-1,2) 1 目盛り + 全部',A3,co=s1,ext=True,j2=True,bias=True)
        F('(-2,-1,2) mer314',['mer314'],co=s1);F('(-2,-1,2) mer314 + J2',['mer314'],co=s1,j2=True)
    json.dump(dict(H=H,pert=PERT,rows=out),open(sys.argv[3],'w'),indent=1,ensure_ascii=False)
