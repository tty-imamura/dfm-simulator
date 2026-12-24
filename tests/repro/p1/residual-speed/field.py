# 空間の動き u(x,t)(重みつき平均)と、光線の逆追い(RK4・対数の刻み)。SI・太陽の枠。1 次の模型の計算で、観測との一致の主張ではない。
# 質量・距離・速さ・密度・銀河の向きは、文献の値・原典は未照合。
# 光線の形: (A) 光の向きは場の傾きだけで回り、位置は c k + u で進む/(B) 振動数 c|k| + u·k の波(u の傾きも向きを回す)/(C) u を光に当てない
# 望遠鏡が読む向きは、3 つとも c k + u − V(V = 観測者の速さ)。重み = 質量 ÷ 距離^n(n = 1・2・3)。
import numpy as np
c=299792458.0; G=6.6743e-11; GMs=1.32712e20; GMe=3.986004e14; GMg=GMs*1e11
AU=1.495978707e11; R=6.371e6; Rg=8.2e3*3.0857e16; Vg=232e3
Om=7.292115e-5; V0=2*np.pi*AU/(365.25636*86400); AS=np.pi/180/3600
def ecl(l,b): l,b=np.radians(l),np.radians(b); return np.array([np.cos(b)*np.cos(l),np.cos(b)*np.sin(l),np.sin(b)])
VSUN=Vg*ecl(347.3,59.6); XG=Rg*ecl(266.8,-5.5); vgal=-VSUN   # 太陽の枠での銀河の速度
# 3 層: 内核 1221.5 km 12.9・外核 3480 km・マントル —— 平均密度と慣性 0.3307 から 2 つを解く(球を重ねる形の差密度)
MR=5.972e24; a1,a2,a3=1.2215e6/R,3.48e6/R,1.0
rb=MR/(4/3*np.pi*R**3)
A=np.array([[a2**3-a1**3,1-a2**3],[a2**5-a1**5,1-a2**5]]); r1=12900/rb
ro,rm=np.linalg.solve(A,[1-r1*a1**3,0.3307/0.4-r1*a1**5])
LAY={'pt':None,'uni':[(1.0,1.0)],'3lay':[(a1,(r1-ro)*a1**3),(a2,(ro-rm)*a2**3),(1.0,rm)]}   # (半径/R, 質量の割合)
def ballW(r,n,a):   # 質量 1・半径 a の一様球の Σ m/d^n(r>=a の外)
    y=a/r; far=y<0.02
    s=1+n*(n-1)/6*0.6*y*y+ (0 if n<2 else (n-1)*n*(n+1)*(n+2)/120*(3/7)*y**4)
    if n==1: return 1/r
    yy=np.where(far,0.5,y); L=np.log((1+yy)/np.maximum(1-yy,1e-300))
    if n==2: f=1.5/yy**2*(1-(1-yy*yy)/(2*yy)*L)
    if n==3: f=3/yy**3*(0.5*L-yy)
    return np.where(far,s,f)/r**n
def WE(r,n,lay):
    if LAY[lay] is None: return r**(-float(n))
    return sum(m*ballW(r,n,a*R) for a,m in LAY[lay])
class Mod:
    # law: A/B/C  kind: w=重み平均・p=渦なし(∇(χV·x))・p0=渦なしで地表で滑らない(F)
    def __init__(s,law,n=2,lay='pt',gal=True,kind='w',frame='sun',Lf=2.6e8,cg=True):
        s.law,s.n,s.lay,s.gal,s.kind,s.frame,s.Lf,s.cg=law,n,lay,gal,kind,frame,Lf,cg
    def u(s,x,E,V):   # x,E,V: (...,3) 太陽中心
        if s.law=='C':
            return np.zeros_like(x) + (vgal if s.frame=='gal' else 0)
        re=x-E; r=np.linalg.norm(re,axis=-1); d=np.linalg.norm(x,axis=-1)
        if s.kind=='p0':
            F=np.exp(-((r-R)/s.Lf)**2); dF=-2*(r-R)/s.Lf**2*F
            return F[...,None]*V+((V*re).sum(-1)*dF/r)[...,None]*re
        n=s.n; we=GMe*WE(r,n,s.lay); ws=GMs/d**n
        wg=GMg/np.linalg.norm(x-XG,axis=-1)**n if s.gal else 0*ws
        T=we+ws+wg; ce=we/T; cg_=wg/T
        out=ce[...,None]*V
        if s.gal: out=out+cg_[...,None]*vgal
        if s.kind=='p':
            # ∇χe(V·re) と、太陽+地球の取り分 χb=1-χg の (−vgal·x)∇χb(銀河の枠で書いた速度 0−vgal)
            assert s.lay=='pt'
            ge=-n*(we/r**2)[...,None]*re; gs=-n*(ws/d**2)[...,None]*x
            xg=x-XG; gg=-n*(wg/(xg**2).sum(-1))[...,None]*xg if s.gal else 0*x
            gT=ge+gs+gg
            gce=(ge-ce[...,None]*gT)/T[...,None]
            out=out+(V*re).sum(-1)[...,None]*gce
            if s.gal:
                gcg=(gg-cg_[...,None]*gT)/T[...,None]
                out=out+(vgal*x).sum(-1)[...,None]*gcg
        return out
def orbit(t): 
    w=V0/AU; return AU*np.stack([np.cos(w*t),np.sin(w*t),0*t],-1),V0*np.stack([-np.sin(w*t),np.cos(w*t),0*t],-1)
def trace_back(m,xo_rel,t0,k,N=3000,D=1e17,h0=1.0):
    """観測者(地球中心からの位置 xo_rel・時刻 t0)から、時間を戻して光を追う。k: 観測点での単位の向き(光の進む向き)。遠方の k を返す"""
    E0,_=orbit(t0); tau=np.linspace(0,np.log(D/h0+1),N+1); dt=tau[1]
    y=xo_rel.copy(); k=k.copy()     # y: 地球の今の中心からの位置
    def rhs(ta,y,k):
        sg=h0*np.expm1(ta); J=h0*np.exp(ta)
        E,V=orbit(t0-sg/c); x=y+E0
        # E−E0 の桁落ちを避ける為に re を y から作る差は 1e-5 m 以下(無視)
        u=m.u(x,E,V)
        dy=-(k+u/c)
        g=np.zeros_like(k)
        if m.cg:
            re=x-E; r=np.linalg.norm(re,axis=-1,keepdims=True); d=np.linalg.norm(x,axis=-1,keepdims=True)
            g=2*(-GMs*x/d**3-GMe*re/r**3)/c**2
        if m.law=='B':
            re=x-E; r=np.linalg.norm(re,axis=-1); d=np.linalg.norm(x,axis=-1)
            h=np.minimum(np.minimum(1e-4*r,1e-4*d),0.1*np.maximum(r-R,0.5))
            gu=np.zeros_like(k)
            for j in range(3):
                e=np.zeros(3); e[j]=1
                gu[...,j]=((m.u(x+h[...,None]*e,E,V)-m.u(x-h[...,None]*e,E,V))*k).sum(-1)/(2*h)
            g=g-gu/c
        g=g-(g*k).sum(-1,keepdims=True)*k
        return dy*J,-g*J
    for i in range(N):
        a=tau[i]
        k1=rhs(a,y,k); k2=rhs(a+dt/2,y+dt/2*k1[0],k+dt/2*k1[1]); k3=rhs(a+dt/2,y+dt/2*k2[0],k+dt/2*k2[1]); k4=rhs(a+dt,y+dt*k3[0],k+dt*k3[1])
        y=y+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]); k=k+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])
    return k/np.linalg.norm(k,axis=-1,keepdims=True)
def seen(m,s,nh,t0,Vrot=0,N=3000,D=1e17,it=2):
    """星の向き s・観測者の天頂 nh (M,3)・時刻 t0 (M,) → 望遠鏡が読む星の向き"""
    k0=-s*np.ones_like(nh); xo=(R+1.0)*nh; k=k0.copy()
    for _ in range(it):
        kf=trace_back(m,xo,t0,k,N,D); k=k-(kf-k0); k/=np.linalg.norm(k,axis=-1,keepdims=True)
    E,V=orbit(t0); u=m.u(E+xo,E,V)
    w=k+(u-V-Vrot)/c
    return -w/np.linalg.norm(w,axis=-1,keepdims=True)
