# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/mercury-coefficients/second/range.py > tests/repro/p3/mercury-coefficients/second/range.txt
# 別に書いた模擬の測距。上の階の台本の字は使っていない。要素は J2000 の平均の要素〔文献の値・原典は未照合〕、時刻は自分の乱数。相手は 1PN。非線形の当て直し。
import os,subprocess,tempfile,ctypes,numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));_so=os.path.join(tempfile.mkdtemp(),'orb.so');subprocess.run(['gcc','-O2','-shared','-fPIC','-o',_so,os.path.join(HERE,'orb.c'),'-lm'],check=True)
L=ctypes.CDLL(_so);dp=ctypes.c_double;P=np.ctypeslib.ndpointer(dtype=np.float64)
L.run.argtypes=[P,dp,dp,P,dp,ctypes.c_int,P]
AU=149597870.7;c=299792.458*86400;GM0=132712440041.9*86400**2;rg=GM0/c**2;H=.05;T0=1999.;N=int(22.3*365.25/H)
EL=dict(mercury=(.38709927,.20563593,7.00497902,48.33076593,77.45779628,252.25032350),venus=(.72333566,.00677672,3.39467605,76.67984255,131.60246718,181.97909950),earth=(1.00000261,.01671123,-.00001531,0.,102.93768193,100.46457166),mars=(1.52371034,.09339410,1.84969142,49.55953891,-23.94362959,-4.55343205))
def state(n):
    a,e,i,O,w,l=EL[n];a*=AU;i,O,w,l=np.radians([i,O,w,l]);nn=np.sqrt(GM0/a**3);M=l-w-nn*365.25;E=M
    for _ in range(50):E=M+e*np.sin(E)
    p=w-O;x=np.array([a*(np.cos(E)-e),a*np.sqrt(1-e*e)*np.sin(E),0]);r=a*(1-e*np.cos(E));v=np.array([-np.sin(E),np.sqrt(1-e*e)*np.cos(E),0])*nn*a*a/r
    R=lambda t,k:np.array([[np.cos(t),-np.sin(t),0],[np.sin(t),np.cos(t),0],[0,0,1]]) if k else np.array([[1,0,0],[0,np.cos(t),-np.sin(t)],[0,np.sin(t),np.cos(t)]])
    A=R(O,1)@R(i,0)@R(p,1);return np.r_[A@x,A@v]
S0={n:state(n) for n in EL}
def traj(s,GM,co):
    o=np.empty((N+1)*9);L.run(np.ascontiguousarray(s,dtype=float),GM,rg,np.array(co,float),H,N,o);return o.reshape(-1,9)
def at(o,t):
    k=np.minimum((t/H).astype(int),N-1);u=(t/H-k)[:,None];p0,v0,a0=o[k,:3],o[k,3:6]*H,o[k,6:]*H*H;p1,v1,a1=o[k+1,:3],o[k+1,3:6]*H,o[k+1,6:]*H*H
    return p0+u*(v0+u*(a0/2+u*(10*(p1-p0)-6*v0-4*v1-1.5*a0+.5*a1+u*(-15*(p1-p0)+8*v0+7*v1+1.5*a0-a1+u*(6*(p1-p0)-3*v0-3*v1-.5*a0+.5*a1)))))
nrm=lambda z:np.sqrt((z*z).sum(1))
def leg(p,q):
    a,b,d=nrm(p),nrm(q),nrm(p-q);return d+2*rg*np.log((a+b+d)/(a+b-d))
def rng(oE,oP,t,xi=0.):       # 片道(km)= 往復/2。xi: 動径へ +xi rg(軌道だけ)
    sh=lambda p:p*(1+xi*rg/nrm(p))[:,None]
    x3=sh(at(oE,t));tb=t-nrm(x3)*0
    d=np.zeros(len(t))
    for _ in range(6): xp=sh(at(oP,t-d/c));d=leg(x3,xp)
    d2=d.copy()
    for _ in range(6): x1=sh(at(oE,t-d/c-d2/c));d2=leg(x1,xp)
    return (d+d2)/2
SP=dict(mercury=(2011.25,2015.33,1200),venus=(2006.3,2014.9,1300),mars=(1999.2,2020.,5000))
B=['mercury','venus','mars'];PN=(-4,4,1,0)
def setup(seed,co0=PN):
    g=np.random.default_rng(seed);oE=traj(S0['earth'],GM0,co0);T={};Y={}
    for b in B:
        a,z,n=SP[b];t=np.sort((g.uniform(a,z,n)-T0)*365.25);oP=traj(S0[b],GM0,co0);e=at(oE,t);p=at(oP,t);u=p-e
        el=np.degrees(np.arccos((-(e*u).sum(1))/nrm(e)/nrm(u)));t=t[el>5];T[b]=t;Y[b]=rng(oE,oP,t)
    return T,Y
STEP=np.r_[np.full(3,5.),np.full(3,.3)];GS=1e-8
def jac(T,bs=B):
    n=6*(len(bs)+1);J={}
    oE=traj(S0['earth'],GM0,PN)
    def ch(b,ds,g): s=S0[b].copy();s=s+ds;return traj(s,GM0*(1+g),PN)
    J={b:np.zeros((len(T[b]),n+len(bs)+1)) for b in bs}
    for k in range(6):
        d=np.zeros(6);d[k]=STEP[k];p,m=ch('earth',d,0),ch('earth',-d,0)
        for b in bs:
            oP=traj(S0[b],GM0,PN);J[b][:,k]=(rng(p,oP,T[b])-rng(m,oP,T[b]))/2
        for j,b in enumerate(bs): J[b][:,6*(j+1)+k]=(rng(oE,ch(b,d,0),T[b])-rng(oE,ch(b,-d,0),T[b]))/2
    p,m=ch('earth',0,GS),ch('earth',0,-GS)
    for j,b in enumerate(bs):
        oP=traj(S0[b],GM0,PN);J[b][:,n]=(rng(p,oP,T[b])-rng(m,oP,T[b]))/2;J[b][:,n+1+j]=(rng(oE,ch(b,0,GS),T[b])-rng(oE,ch(b,0,-GS),T[b]))/2
    return J
RC=1e-6   # 3 つの回転(測距では見えない)を切る。第 1 回の走り(1e-10・粗い刻み)は発散したので直した
def fit(T,Y,J,co,xi=0.,each=False,fix=False,bs=B,it=5):
    n=6*(len(bs)+1);A=np.vstack([J[b] for b in bs]);G=A[:,n:]
    if fix:A=A[:,:n]
    elif not each:A=np.c_[A[:,:n],G.sum(1)]
    lab=np.concatenate([[b]*len(T[b]) for b in bs]);sc=np.linalg.norm(A,axis=0);x=np.zeros(A.shape[1]);h=[]
    for k in range(it+1):
        g=np.zeros(len(bs)+1) if fix else (x[n:]*GS if each else np.full(len(bs)+1,x[n]*GS))
        oE=traj(S0['earth']+x[:6]*STEP,GM0*(1+g[0]),co);y=[]
        for j,b in enumerate(bs):y.append(rng(oE,traj(S0[b]+x[6*j+6:6*j+12]*STEP,GM0*(1+g[j+1]),co),T[b],xi)-Y[b])
        y=np.concatenate(y);h.append(1e3*np.sqrt((y*y).mean()))
        if k==it:break
        x-=np.linalg.lstsq(A/sc,y,rcond=RC)[0]/sc
    return h,{b:1e3*np.sqrt((y[lab==b]**2).mean()) for b in bs},g,y
K=11/3
C={'K0':((-14,10,0,0),{}),'K0 GM固定':((-14,10,0,0),dict(fix=True)),'K-a1':((-3,4.5,0,0),{}),'K-a2':((-20/3,8/3,K,0),{}),'K-a3 λ=11':((8,10,-11,0),{}),'M3 天体ごとのGM':((-14,10,0,0),dict(each=True)),'K-b κ=11/3':((-14,10,0,0),dict(xi=K)),'K-bの書き換え K-a2+ρ(-11)':((-20/3,8/3,K,-11),{}),'n=0 q=6':((-6,6,0,0),{}),'零 1PN':(PN,{}),'零 GMだけ 1PN fix':(PN,dict(fix=True))}
if __name__=='__main__':
    for seed in (11,12,13):
        T,Y=setup(seed);J=jac(T);res={}
        for n,(co,k) in C.items():
            if seed!=11 and n not in('K0','K-a1','K-a3 λ=11','M3 天体ごとのGM','K-b κ=11/3','K-bの書き換え K-a2+ρ(-11)'):continue
            h,per,g,y=fit(T,Y,J,co,**k);res[n]=y
            print(seed,'%-28s %9.2f m |'%(n,h[-1]),' '.join('%s %.1f'%z for z in per.items()),'| dGM',' '.join('%.3g'%z for z in g),'| 繰り返し',' '.join('%.4g'%z for z in h),flush=True)
        d=lambda a,b:1e3*np.sqrt(((res[a]-res[b])**2).mean())
        print(seed,'残りの差の rms: K-b と書き換え %.3f m・K-a3 と M3 %.2f m'%(d('K-b κ=11/3','K-bの書き換え K-a2+ρ(-11)'),d('K-a3 λ=11','M3 天体ごとのGM')),flush=True)
        if seed==11:
            for b in B:
                Jx=jac({b:T[b]},[b])
                for n in('K0','K-a1','K-b κ=11/3'):
                    co,k=C[n];h,per,g,_=fit({b:T[b]},{b:Y[b]},Jx,co,bs=[b],**k);print('  ',b,'だけ',n,'%.2f m'%h[-1],flush=True)
