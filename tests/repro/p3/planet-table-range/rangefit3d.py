# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/planet-table-range/rangefit3d.py [刻みの日数 0.25] → 横の rangefit3d_h<刻み>.json を書き直す。
# 模擬の測距(3 次元・往復)。時刻の並びは、年の範囲と点の数を置いて乱数(種 1)で引いた物で、実の観測の時刻の表ではない。1PN(等方の座標)の列で作った距離と、今の計算(取り分 10psi + 局所重力 次数2)の列の距離の差を、
# 惑星ごとの初期状態 6 つと太陽の GM(ほか)を決め直して、線形の最小二乗で当て、残りを数える。一次(1/c^2)の線形。
# 参照の道: 太陽のまわりのケプラー楕円(入力 = 公開の J2000 の状態 tests/data-w318c-solar16-input.json。惑星どうしの摂動は入れていない)。
# 変分の式: d2(delta)/dt2 = 潮汐行列 x delta + 強制項。強制項 = (GM/c^2)/r^2 * { -n (Lambda GM/r + mu v^2 + rho rdot^2) + B rdot v }
import os
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'../../../..'))
import numpy as np, json, sys
np.set_printoptions(linewidth=200)
SRC=os.path.join(ROOT,'tests/data-w318c-solar16-input.json')
C=299792.458*86400; GM=1.32712440018e11*86400**2; rg=GM/C**2; AU=149597870.7
B=json.load(open(SRC))['bodies']
def st(i):
    b=B[i]; return b['m'],np.array([b['x'],b['y'],b['z']])*1e6,np.array([b['vx'],b['vy'],b['vz']])*10*86400  # km, km/day
def bary(ix):
    s=[st(i) for i in ix]; M=sum(q[0] for q in s); return M,sum(q[0]*q[1] for q in s)/M,sum(q[0]*q[2] for q in s)/M
NM=['mercury','venus','earth','mars','jupiter','saturn']; IX=[[1],[2],[3,4],[5],[6,7,8,9,10],[11,12]]
S=st(0); X0=[];V0=[];MU=[]
for ix in IX:
    m,x,v=bary(ix); X0.append(x-S[1]); V0.append(v-S[2]); MU.append(m/S[0])
X0=np.array(X0);V0=np.array(V0)
def kep_elems(x,v):
    r=np.linalg.norm(x); h=np.cross(x,v); a=1/(2/r-v@v/GM); e=np.cross(v,h)/GM-x/r; ee=np.linalg.norm(e); P=e/ee; Q=np.cross(h/np.linalg.norm(h),P)
    E0=np.arctan2(x@Q/(a*np.sqrt(1-ee*ee)),x@P/a+ee); return a,ee,P,Q,E0-ee*np.sin(E0),np.sqrt(GM/a**3)
EL=[kep_elems(X0[i],V0[i]) for i in range(len(NM))]
def kep(i,t):
    a,e,P,Q,M0,n=EL[i]; M=M0+n*np.asarray(t,float); E=M+e*np.sin(M)
    for _ in range(8): E=E-(E-e*np.sin(E)-M)/(1-e*np.cos(E))
    b=a*np.sqrt(1-e*e); Ed=n/(1-e*np.cos(E))
    x=np.multiply.outer(a*(np.cos(E)-e),P)+np.multiply.outer(b*np.sin(E),Q); v=np.multiply.outer(-a*np.sin(E)*Ed,P)+np.multiply.outer(b*np.cos(E)*Ed,Q)
    return x,v
# 太陽の極(公開の入力の字: 傾き 7.2517 度・方位 345.766 度)
sa=B[0]['spinAxis']; ti,az=np.radians(sa['tiltDeg']),np.radians(sa['azimuthDeg']); POLE=np.array([np.sin(ti)*np.cos(az),np.sin(ti)*np.sin(az),np.cos(ti)])
RS=695700.0
COL=['x','y','z','vx','vy','vz','GM','J2','beta','gammaDyn','DFM','shift','null']
def force(x,v):   # x,v: (nb,3) -> (nb,3,7) 強制項(GM は dlnGM=1e-9・J2 は 1e-9・beta,gamma は 1e-5 の単位)
    r=np.linalg.norm(x,axis=1)[:,None]; n=x/r; rd=(n*v).sum(1)[:,None]; v2=(v*v).sum(1)[:,None]
    g=rg/r**2
    pn=lambda L,Bb,mu,rho: g*(-n*(L*GM/r+mu*v2+rho*rd**2)+Bb*rd*v)
    s=(n@POLE)[:,None]
    out=[-GM*n/r**2*1e-9, 1e-9*(-1.5*GM*RS**2/r**4)*((1-5*s**2)*n+2*s*POLE), 1e-5*g*n*2*GM/r, 1e-5*g*((2*GM/r-v2)*n+2*rd*v),
         pn(-10,6,-1,0),           # 今の計算 - 1PN
         pn(-22/3,22/3,-11/3,11),  # 動径の座標のずらし xi=-11/3 だけの分
         pn(-8/3,-4/3,8/3,-11)]    # その残り
    return np.stack(out,2)
def integrate(t0,t1,h):
    nb=len(NM); N=int(np.ceil((t1-t0)/h)); tg=t0+h*np.arange(N+1); th=t0+h*0.5*np.arange(2*N+1)
    XX=np.empty((2*N+1,nb,3));VV=np.empty_like(XX)
    for i in range(nb): XX[:,i],VV[:,i]=kep(i,th)
    D=np.zeros((nb,3,13)); W=np.zeros((nb,3,13))
    for k in range(3): D[:,k,k]=1.0; W[:,k,3+k]=1e-2*1e0*0.1   # 1 km・1e-3 km/day
    OD=np.empty((N+1,nb,3,13));OW=np.empty_like(OD); OD[0]=D;OW[0]=W
    def acc(j,D):
        x=XX[j]; r=np.linalg.norm(x,axis=1)
        a=-GM*(D/r[:,None,None]**3-3*x[:,:,None]*np.einsum('bi,bic->bc',x,D)[:,None,:]/r[:,None,None]**5)
        a[:,:,6:]+=FF[j]; return a
    FF=np.array([force(XX[j],VV[j]) for j in range(2*N+1)])
    for s in range(N):
        j=2*s; k1v=acc(j,D); k1x=W
        k2x=W+h/2*k1v; k2v=acc(j+1,D+h/2*k1x); k3x=W+h/2*k2v; k3v=acc(j+1,D+h/2*k2x); k4x=W+h*k3v; k4v=acc(j+2,D+h*k3x)
        D=D+h/6*(k1x+2*k2x+2*k3x+k4x); W=W+h/6*(k1v+2*k2v+2*k3v+k4v); OD[s+1]=D;OW[s+1]=W
    return tg,OD,OW
class Dense:
    def __init__(s,t0,t1,h): s.t0,s.h=t0,h; s.t,s.D,s.W=integrate(t0,t1,h)
    def at(s,i,t):
        u=(t-s.t0)/s.h; k=np.clip(u.astype(int),0,len(s.t)-2); f=(u-k)[:,None,None]
        a,b,c,d=s.D[k,i],s.W[k,i]*s.h,s.D[k+1,i],s.W[k+1,i]*s.h
        return a*(1+2*f)*(1-f)**2+b*f*(1-f)**2+c*f*f*(3-2*f)+d*f*f*(f-1)
def partials(den,i,t3):
    e=2; xE3=kep(e,t3)[0]; t2=t3.copy()
    for _ in range(6): xP=kep(i,t2)[0]; t2=t3-np.linalg.norm(xP-xE3,axis=1)/C
    t1=t2.copy()
    for _ in range(6): xE1=kep(e,t1)[0]; t1=t2-np.linalg.norm(xP-xE1,axis=1)/C
    dP=den.at(i,t2);res={}
    ud=xP-xE3;Rd=np.linalg.norm(ud,axis=1);ud/=Rd[:,None]; uu=xP-xE1;Ru=np.linalg.norm(uu,axis=1);uu/=Ru[:,None]
    P=.5*np.einsum('ti,tic->tc',ud+uu,dP); Ea=-.5*(np.einsum('ti,tic->tc',ud,den.at(e,t3))+np.einsum('ti,tic->tc',uu,den.at(e,t1)))
    rP=np.linalg.norm(xP,axis=1); nP=xP/rP[:,None]; lg=0;Lx=0
    for xE,R,u in((xE3,Rd,ud),(xE1,Ru,uu)):
        rE=np.linalg.norm(xE,axis=1); lg=lg+.5*np.log((rP+rE+R)/(rP+rE-R)); Lx=Lx+.5*(u*(nP-xE/rE[:,None])).sum(1)
    # 地球から見た太陽との離角
    el=np.degrees(np.arccos(np.clip(-(xE3*ud).sum(1)/np.linalg.norm(xE3,axis=1),-1,1)))
    return P,Ea,rg*lg,rg*Lx,el
def yr(y): return (y-2000.0)*365.25
def sched(name,seed=1):
    r=np.random.default_rng(seed)
    d={'mer314':('mercury',2011.37,2012.71,314),'mer4y':('mercury',2011.25,2015.33,1200),'ven':('venus',2006.3,2014.9,1300),'mars':('mars',1999.2,2020.0,5000),'jup':('jupiter',2016.6,2021.0,30),'sat':('saturn',2004.5,2017.6,160)}[name]
    return d[0],np.sort(r.uniform(yr(d[1]),yr(d[2]),d[3]))
def solve(den,sets,free=(),target='DFM',lightxi=0.0,sig=None,elmin=5,ret=False):
    data=[];tn=[]
    for s in sets:
        nm,t=sched(s); i=NM.index(nm); P,E,lg,Lx,el=partials(den,i,t); k=el>elmin; data.append((s,nm,t[k],P[k],E[k],lg[k],Lx[k])); tn+= [nm] if nm not in tn else []
    bodies=['earth']+tn; npar=6*len(bodies)+1+len(free)+(0); rows=[];rhs=[];w=[];lab=[]
    ci=COL.index(target)
    for s,nm,t,P,E,lg,Lx in data:
        A=np.zeros((len(t),npar)); A[:,0:6]=E[:,:6]; j=6*bodies.index(nm); A[:,j:j+6]=P[:,:6]; q=6*len(bodies); A[:,q]=P[:,6]+E[:,6]
        for z,f in enumerate(free):
            c=q+1+z
            if f=='J2': A[:,c]=P[:,7]+E[:,7]
            elif f=='beta': A[:,c]=P[:,8]+E[:,8]
            elif f=='gammaPPN': A[:,c]=P[:,9]+E[:,9]+1e-5*lg
            elif f=='lightlog': A[:,c]=lg
            elif f=='lightxi': A[:,c]=-Lx
            elif f.startswith('bias:'): A[:,c]=(nm==f[5:])*1.0
        rows.append(A); y=P[:,ci]+E[:,ci]-lightxi*Lx; rhs.append(y); w.append(np.full(len(t),1/(sig[s] if sig else 1.0))); lab+=[s]*len(t)
    A=np.vstack(rows);y=np.concatenate(rhs);w=np.concatenate(w);lab=np.array(lab)
    Aw=A*w[:,None]; nrm=np.linalg.norm(Aw,axis=0); nrm[nrm==0]=1
    x,_,rk,sv=np.linalg.lstsq(Aw/nrm,y*w,rcond=1e-11); x=x/nrm; r=y-A@x
    o=dict(sets=list(sets),free=list(free),target=target,lightxi=lightxi,n=int(len(y)),npar=npar,rank=int(rk),rawRmsKm=float(np.sqrt((y**2).mean())),rmsKm=float(np.sqrt((r**2).mean())),maxKm=float(abs(r).max()),
        per={s:dict(rms=float(np.sqrt((r[lab==s]**2).mean())),mean=float(r[lab==s].mean()),max=float(abs(r[lab==s]).max())) for s in sets},
        dlnGM=float(x[6*len(bodies)]*1e-9),par={f:float(x[6*len(bodies)+1+z]*(1e-9 if f=='J2' else 1e-5 if f in('beta','gammaPPN') else 1)) for z,f in enumerate(free)})
    if ret: o['_r']=(np.concatenate([d[2] for d in data]),lab,r,y)
    return o
if __name__=='__main__':
    h=float(sys.argv[1]) if len(sys.argv)>1 else 0.25
    den=Dense(yr(1999.0),yr(2021.2),h); out=dict(h=h,rgKm=rg,elems={NM[i]:dict(aAU=EL[i][0]/AU,e=EL[i][1]) for i in range(6)},rows=[])
    def show(tag,**k):
        o=solve(den,**k); o['tag']=tag; out['rows'].append(o); print('%-34s n%5d p%3d rk%3d raw %8.4f rms %9.5f max %8.4f dGM %+.3e'%(tag,o['n'],o['npar'],o['rank'],o['rawRmsKm'],o['rmsKm'],o['maxKm'],o['dlnGM']),{s:'%.4f'%v['rms'] for s,v in o['per'].items()},{a:'%.4g'%b for a,b in o['par'].items()},flush=True)
    print('== 零試験: 動径の座標のずらしだけの差は、光も一緒にずらすと 0')
    A3=['mer4y','ven','mars']
    show('shift, light with it',sets=A3,target='shift',lightxi=-11/3)
    show('shift, light not',sets=A3,target='shift')
    print('== 今の計算 - 1PN: 要素の全部 + GM')
    for s in (['mer314'],['mer4y'],['ven'],['mars'],['mars','ven'],A3,['mer314','ven','mars'],A3+['jup','sat']): show('DFM: '+'+'.join(s),sets=s)
    print('== 足して自由にする')
    for f in (['J2'],['lightlog'],['gammaPPN'],['beta'],['J2','beta','gammaPPN'],['bias:mercury','bias:venus','bias:mars'],['J2','beta','gammaPPN','lightlog','bias:mercury','bias:venus','bias:mars'],['lightxi']):
        show('DFM +'+','.join(f),sets=A3,free=f)
        if f in(['J2'],['lightlog'],['lightxi'],['J2','beta','gammaPPN']): show('DFM mer314 +'+','.join(f),sets=['mer314'],free=f)
    print('== 光も一緒に替える(動径のずらし -11/3)')
    for s in (['mer314'],['mer4y'],['ven'],['mars'],A3): show('DFM lightxi: '+'+'.join(s),sets=s,lightxi=-11/3)
    print('== 重み(測りの桁 mer 0.012・ven 0.005・mars 0.003 km〔重みだけに使う・文献の値・原典は未照合〕)')
    sg=dict(mer4y=.012,ven=.005,mars=.003); show('DFM weighted',sets=A3,sig=sg); show('DFM weighted +J2,beta,gamma',sets=A3,sig=sg,free=['J2','beta','gammaPPN'])
    print('== 離角の切り'); 
    for e in (0,2,10): show('DFM elmin%g'%e,sets=A3,elmin=e)
    json.dump(out,open(os.path.join(HERE,'rangefit3d_h%g.json'%h),'w'),indent=1,ensure_ascii=False)
