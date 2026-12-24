# 別の書き方での出し直し: 直線の道に沿った 1 次の積分(空間の動きの傾きは、差分でなく式で)。field.py・main.py は使わない。
# (a) 年周と日周/(b) 重みの冪 n を振る/(c) 渦の無い動きに、重みつき平均を割合 a だけ混ぜる → 画面(ref.txt)
# 入力の値は、文献の値・原典は未照合。走らせ方(公開の木の根から): python3 -B tests/repro/p1/residual-speed/second/ref.py
import numpy as np
np.seterr(all='ignore')
c=299792458.;AS=np.pi/648000;GS=1.32712e20;GE=3.986004e14;GG=1e11*GS;AU=1.495978707e11;R=6.371e6
RG=8200*3.0857e16;W=7.292115e-5;V0=2*np.pi*AU/(365.25636*86400);eps=np.radians(23.4393)
def dirv(l,b):l,b=np.radians([l,b]);return np.array([np.cos(b)*np.cos(l),np.cos(b)*np.sin(l),np.sin(b)])
vg=-232e3*dirv(347.3,59.6);XG=RG*dirv(266.8,-5.5)
t,w=np.polynomial.legendre.leggauss(12)
def path(D=1e17,npan=400):
    e=np.linspace(0,np.log(D),npan+1);y=(e[:-1,None]+e[1:,None])/2+np.diff(e)[:,None]/2*t;ww=np.diff(e)[:,None]/2*w
    s=np.expm1(y).ravel();return s,(ww*np.exp(y)).ravel()
S,WS=path()
def fields(X,E,n,fe=1.,gal=True):
    """分け前 χe,χg と勾配。X(...,3)"""
    r=X-E;g=X-XG
    we=fe*GE/np.linalg.norm(r,axis=-1)**n;ws=GS/np.linalg.norm(X,axis=-1)**n;wg=(GG if gal else 0)/np.linalg.norm(g,axis=-1)**n
    q=lambda v:-n*v/(v*v).sum(-1)[...,None]
    T=we+ws+wg;a,b,d=we/T,ws/T,wg/T
    L=a[...,None]*q(r)+b[...,None]*q(X)+d[...,None]*q(g)
    return a,d,a[...,None]*(q(r)-L),d[...,None]*(q(g)-L)
def seen(law,s,nh,E,V,n,gal=True,mix=1.,extra=0.,vobs=None):
    """1 次: 見る向きのずれ[秒角・s に直角]。mix: 平均の割合(残りは渦なし=満額)"""
    X0=E+(R+1)*nh;a,d,_,_=fields(X0,E,n,gal=gal);V1=V if vobs is None else V+vobs
    u=a*V+d*vg;k=-s;dk=np.zeros(3)
    if law=='B':
        X=X0+S[:,None]*s;_,_,ga,gd=fields(X,E,n,gal=gal)
        dk=-((ga*(V@k)+gd*(vg@k))*WS[:,None]).sum(0)/c   # k の変わり(道を下る向き)
        # 渦なしの列は、dk = −(u_obs − u_far)⊥/c に成る
        uf=fields(X[-1],E,n,gal=gal);u_far=uf[0]*V+uf[1]*vg
        dk=mix*dk+(1-mix)*(-(u-u_far)/c)
    v=-(dk+(u-V1)/c);v=v-(v@s)*s;return v/AS
def base(s):
    e=np.cross([0,0,1.] if abs(s[2])<.9 else [1.,0,0],s);e/=np.linalg.norm(e);return e,np.cross(s,e)
def fit(cols,y):
    M=np.stack(cols,1);u=[i for i in range(M.shape[1]) if abs(M[:,i]).max()>1e-9];x=np.linalg.lstsq(M[:,u],y,rcond=None)[0];f=np.zeros(M.shape[1]);f[u]=x;return f,abs(y-M[:,u]@x).max()
def orb(p):return AU*np.array([np.cos(p),np.sin(p),0]),V0*np.array([-np.sin(p),np.cos(p),0])
def annual(law,n,mix=1.,gal=True):
    out=[]
    for s in (dirv(0,90),dirv(0,0)):
        e1,e2=base(s);ph=(np.arange(24)+.5)/24*2*np.pi;ph=[p for p in ph if s[2]>.5 or -np.cos(p)<.5]
        for z,az in [(0,0)]+[(z,a) for z in(30,60) for a in(0,90,180,270)]:
            z,az=np.radians([z,az]);nh=np.cos(z)*s+np.sin(z)*(np.cos(az)*e1+np.sin(az)*e2)
            y=[];P=[];Q=[];I=[];J=[]
            for p in ph:
                E,V=orb(p);v=seen(law,s,nh,E,V,n,gal,mix)
                for i,e in enumerate((e1,e2)):y.append(v@e);P.append(V@e/V0);Q.append(-E@e/AU);I.append(1.-i);J.append(1.*i)
            f,r=fit([np.array(a) for a in(P,Q,I,J)],np.array(y));out.append((f[0],f[1],r))
    o=np.array(out);return o[:,0].min(),o[:,0].max(),abs(o[:,1]).max(),o[:,2].max()
def ec(v):x,y,z=v;return np.array([x,np.cos(eps)*y+np.sin(eps)*z,-np.sin(eps)*y+np.cos(eps)*z])
def site(la,h):la=np.radians(la);return ec([np.cos(la)*np.cos(h),np.cos(la)*np.sin(h),np.sin(la)]),ec([-np.sin(h),np.cos(h),0])
def diurnal(law,n,spin=None):
    E,V=orb(1.5*np.pi);o=[]
    for s,la in((dirv(0,0),0.),(dirv(0,90),52.)):
        e1,e2=base(s);y=[];P=[];I=[];J=[]
        for h in(np.arange(48)+.5)/48*2*np.pi:
            nh,ea=site(la,h)
            if nh@s<.5:continue
            vr=W*R*np.cos(np.radians(la));v=seen(law,s,nh,E,V,n,vobs=vr*ea)
            if spin is not None:v=v+spin(law,s,nh)
            for i,e in enumerate((e1,e2)):y.append(v@e);P.append(ea@e);I.append(1.-i);J.append(1.*i)
        f,r=fit([np.array(a) for a in(P,I,J)],np.array(y));o.append((f[0],vr/c/AS,r))
    return o
def fringe(n):
    m=0
    for p in np.arange(4)/4*2*np.pi:
        E,V=orb(p)
        for h in np.arange(24)/24*2*np.pi:
            nh,ea=site(41.5,h);a,d,_,_=fields(E+(R+1)*nh,E,n);v=V-a*V-d*vg+W*R*np.cos(np.radians(41.5))*ea;v-=(v@nh)*nh;m=max(m,v@v)
    return 2*11/550e-9*m/c**2
if __name__=='__main__':
    print('(a) 年周: K 最小・最大・|S|・残り')
    for L in'AB':
        for n in(1,2,3):print(L,n,np.round(annual(L,n),4),'日周',np.round(diurnal(L,n),4).tolist(),flush=True)
    print('(b) 冪を振る: n・(B) と (A) の極の星の K(天頂)・1887 年の縞')
    s=dirv(0,90)
    for n in(1,1.1,1.2,1.3,1.4,1.5,1.6,1.8,2,2.5,3):
        E,V=orb(0.);E2,V2=orb(np.pi);k=[(seen(L,s,s,E,V,n)-seen(L,s,s,E2,V2,n))@V/V0/2 for L in'AB'];print(n,np.round(k,4),f'{fringe(n):.3g}',flush=True)
    print('(c) 平均を a だけ混ぜる((B)・1/r²)')
    for a in(0,.002,.005,.01,.02,.05):print(a,np.round(annual('B',2,mix=a),4),flush=True)
