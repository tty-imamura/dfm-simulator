# 共通: 3 体の積分(moon.c を一時の階で組んで読む。gcc を使う)・初めの状態・決め直し・周期ごとの振幅。天体の GM と軌道の要素は 文献の値・原典は未照合
import ctypes,numpy as np,math,os,subprocess,tempfile
HERE=os.path.dirname(os.path.abspath(__file__))
_so=os.path.join(tempfile.mkdtemp(),'moon.so');subprocess.run(['gcc','-O2','-shared','-fPIC','-o',_so,os.environ.get('MOON_C',os.path.join(HERE,'moon.c')),'-lm'],check=True)
L=ctypes.CDLL(_so)
dp=np.ctypeslib.ndpointer(float,flags='C')
L.run.argtypes=[ctypes.c_int,ctypes.c_double,dp,dp,ctypes.c_void_p,ctypes.c_double,ctypes.c_int,ctypes.c_int,ctypes.c_int,dp,ctypes.c_void_p,ctypes.c_double]
C=299792458.0;DAY=86400.0;YR=365.25
GMS=1.32712440018e20;GMEM=4.0350323550e14;GMM=4.9028e12;AU=1.495978707e11
def kep(gm,a,e,i,O,w,M):
    E=M
    for _ in range(50):E-=(E-e*math.sin(E)-M)/(1-e*math.cos(E))
    n=math.sqrt(gm/a**3);x=a*(math.cos(E)-e);y=a*math.sqrt(1-e*e)*math.sin(E);d=n/(1-e*math.cos(E))
    vx=-a*math.sin(E)*d;vy=a*math.sqrt(1-e*e)*math.cos(E)*d
    P=np.array([math.cos(O)*math.cos(w)-math.sin(O)*math.sin(w)*math.cos(i),math.sin(O)*math.cos(w)+math.cos(O)*math.sin(w)*math.cos(i),math.sin(w)*math.sin(i)])
    Qv=np.array([-math.cos(O)*math.sin(w)-math.sin(O)*math.cos(w)*math.cos(i),-math.sin(O)*math.sin(w)+math.cos(O)*math.cos(w)*math.cos(i),math.cos(w)*math.sin(i)])
    return P*x+Qv*y,P*vx+Qv*vy
r=math.radians
AM,EM=381810330.647,0.0549
def base(shift=0.0):
    X,V=kep(GMS+GMEM,AU*1.0000010,0.01671,0.0,0.0,r(102.94),r(357.53+shift*0.9856))
    x,v=kep(GMEM,AM,EM,r(5.145),r(125.04),r(318.31),r(134.96+shift*13.065))
    s=np.concatenate([X,x,V,v]) # 並び: 位置(EMB,月)・速さ(EMB,月) —— C の s[6*0+3b+k]=EMB, s[6+3b+k]=月
    return np.concatenate([X,V,x,v]),np.array([GMS,GMEM,GMM])
def run(mode,s,gm,years,every=1.0,H=0.25,opt=0,st=False,q=10.0,xt=None,epf=1.0):
    ev=int(round(every/H));n=int(round(years*YR/every))*ev;N=n//ev+1
    out=np.zeros(N);S=np.zeros((N,12)) if st else None
    xx=(ctypes.c_double*3)(*xt) if xt is not None else None
    L.run(mode,q,np.ascontiguousarray(s,float),np.ascontiguousarray(gm,float),xx,H*DAY,n,ev,opt,out,S.ctypes.data if st else None,epf)
    return (out,S) if st else out
STEP=np.array([1e3]*3+[1e-4]*3+[1e1]*3+[1e-5]*3+[1e-8*GMS,1e-7*GMEM,1e-6*GMEM])
STEP[0:3]=1e4;STEP[3:6]=1e-3;STEP[6:9]=1e2;STEP[9:12]=1e-4
def jac(s,gm,years,every,mode=0,opt=0):
    J=[]
    p=np.concatenate([s,gm])
    for k in range(15):
        a=p.copy();b=p.copy();a[k]+=STEP[k];b[k]-=STEP[k]
        J.append((run(mode,a[:12],a[12:],years,every,opt=opt)-run(mode,b[:12],b[12:],years,every,opt=opt))/2)
    return np.array(J).T
def fit(mode,opt,years,every=1.0,free='all',mask=None,q=10.0,xt=None,shift=0.0,J=None,bias=True,xtF=None,data=None,iters=8,verbose=False):
    s,gm=base(shift);y=run(3,s,gm,years,every,opt=0) if data is None else data
    if J is None:J=jac(s,gm,years,every)
    idx={'all':list(range(15)),'moon':[6,7,8,9,10,11,13],'state':[6,7,8,9,10,11],'sg':list(range(12))+[13],'sgS':list(range(14))}[free]
    A=J[:,idx]
    if bias:A=np.hstack([A,np.ones((len(y),1))])
    if mask is None:mask=np.ones(len(y),bool)
    # 弱い前もっての幅(ridge): 重み 1 mm × √N(大きさの歯止めだけ)。3 つの回りの向き(距離だけでは決まらない)を止める
    SIG=np.array([1e6/1e4]*3+[0.2/1e-3]*3+[1e5/1e2]*3+[0.2/1e-4]*3+[100,100,12.])[idx]
    n=mask.sum();lam=1e-3*math.sqrt(n);nb=1 if bias else 0
    P=np.zeros((len(idx),len(idx)+nb));P[:,:len(idx)]=np.diag(lam/SIG)
    B=np.vstack([A[mask],P]);sc=np.sqrt((B**2).sum(0))
    p=np.concatenate([s,gm]);p0=p.copy();b=0.0;hist=[];best=None
    pj=None
    for it in range(iters):
        r_=y-run(mode,p[:12],p[12:],years,every,opt=opt,q=q,xt=xt)-b
        rms=float(np.sqrt((r_[mask]**2).mean()));hist.append(rms)
        if best is None or rms<best[0]:best=(rms,r_.copy(),p.copy(),b)
        off=np.array([(p[k]-p0[k])/STEP[k] for k in idx])
        c=np.linalg.lstsq(B/sc,np.concatenate([r_[mask],-lam/SIG*off]),rcond=None)[0]/sc
        for jj,k in enumerate(idx):p[k]+=c[jj]*STEP[k]
        if bias:b+=c[-1]
    if verbose:print('   hist',['%.6g'%h for h in hist])
    return dict(rms=best[0],res=best[1],p=best[2],b=best[3],hist=hist)
# 平均の角(率は度/日)
F=dict(D=12.19074912,lp=0.98560028,l=13.06499295,F=13.22935024)
ARGS={'D':dict(D=1),'2D':dict(D=2),"l'":dict(lp=1),"2l'":dict(lp=2),"D+l'":dict(D=1,lp=1),"D-l'":dict(D=1,lp=-1),"2D-l'":dict(D=2,lp=-1),"2D+l'":dict(D=2,lp=1),'l':dict(l=1),'2D-l':dict(D=2,l=-1),'2l':dict(l=2),"l-l'":dict(l=1,lp=-1),"l+l'":dict(l=1,lp=1),'D-l':dict(D=1,l=-1),'D+l':dict(D=1,l=1),'2F':dict(F=2),'2F-l':dict(F=2,l=-1),'2D+l':dict(D=2,l=1),'4D-l':dict(D=4,l=-1),'3D':dict(D=3)}
def harm(res,every,mask=None):
    t=np.arange(len(res))*every;cols=[np.ones_like(t),t/t[-1]]
    for a in ARGS.values():
        w=r(1)*sum(F[k]*v for k,v in a.items());cols+=[np.cos(w*t),np.sin(w*t)]
    A=np.array(cols).T
    if mask is None:mask=np.ones(len(res),bool)
    c,*_=np.linalg.lstsq(A[mask],res[mask],rcond=None)
    left=res[mask]-(A@c)[mask]
    amp={k:float(math.hypot(c[2+2*i],c[3+2*i])) for i,k in enumerate(ARGS)}
    return amp,float(np.sqrt((left**2).mean()))
