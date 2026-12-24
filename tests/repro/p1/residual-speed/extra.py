# main.py の続き: 渦と発散・同じ時刻に着く面・高さ・地球の中身の自転も数える列・見る向きのずれと渦の積分 → extra.json
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/residual-speed/extra.py <出力の階>(約 2 分)
from main import *
import field
res={}
E,V=orbit(np.array([.75*YR])); E=E[0];V=V[0]
def U(m,x): x=np.atleast_2d(x); return m.u(x+E,np.repeat(E[None],len(x),0),np.repeat(V[None],len(x),0))
def curldiv(m,X,h):
    J=np.zeros((len(X),3,3))
    for j in range(3):
        e=np.zeros(3);e[j]=h; J[:,:,j]=(U(m,X+e)-U(m,X-e))/(2*h)
    cu=np.stack([J[:,2,1]-J[:,1,2],J[:,0,2]-J[:,2,0],J[:,1,0]-J[:,0,1]],1); return cu,J[:,0,0]+J[:,1,1]+J[:,2,2]
rng=np.random.default_rng(1); D=rng.normal(size=(3000,3)); D/=np.linalg.norm(D,axis=1,keepdims=True)
print('== curl・div の最大(1/s)。地球の自転の渦 2Ω =',2*Om)
for nm,kw in [('w1pt',dict(n=1)),('w2pt',dict(n=2)),('w2uni',dict(n=2,lay='uni')),('w23lay',dict(n=2,lay='3lay')),('w3pt',dict(n=3)),('w3uni',dict(n=3,lay='uni')),('p2',dict(n=2,kind='p')),('p0',dict(kind='p0'))]:
    row=[]
    for f in (1.001,2,10,40,100):
        cu,di=curldiv(Mod('B',**kw),D*R*f,min(1e-3*R*f,1e-4*R*max(f-1,.001)*5)); rd=np.abs((cu*D).sum(1)).max(); row.append((f,float(np.linalg.norm(cu,axis=1).max()),float(np.abs(di).max()),float(rd)))
    res['curl_'+nm]=row; print(nm,' '.join(f'{a}R: curl {b:.2e} div {d:.2e} 鉛直 {g:.1e};' for a,b,d,g in row))
print('== (A) の並んだ光線の、同じ時刻に着く面の向き と (B) の k(銀河なし・場の曲がりなし)')
import field as F
for nm,kw in [('w1',dict(n=1)),('w2',dict(n=2)),('w3',dict(n=3)),('p2',dict(n=2,kind='p')),('p0',dict(kind='p0'))]:
    for z in (0,30,60):
        s=stars['plane']; e1,e2=basis(s); n=np.cos(np.radians(z))*s+np.sin(np.radians(z))*e1; xo=(R+1.)*n; k0=-s
        t0=.75*YR; Dm=1e14; Nn=4000; hh=np.log(Dm+1)/Nn
        dl=2000.; X=np.array([xo+dl*e1,xo-dl*e1,xo+dl*e2,xo-dl*e2]) + 3000*s*(1 if z else 1)
        mA=Mod('A',gal=False,cg=False,**kw); E0,_=orbit(np.array([t0]*4)); y=X.copy(); S=np.zeros(4)
        def rh(ta,y):
            sg=np.expm1(ta); J=np.exp(ta); Et,Vt=orbit(np.full(4,t0-sg/c)); u=mA.u(y+E0,Et,Vt); return -(k0+u/c)*J, -(u@k0)/c*J
        for i in range(Nn):   # 中点法 4 次
            a=i*hh; q1=rh(a,y);q2=rh(a+hh/2,y+hh/2*q1[0]);q3=rh(a+hh/2,y+hh/2*q2[0]);q4=rh(a+hh,y+hh*q3[0])
            y=y+hh/6*(q1[0]+2*q2[0]+2*q3[0]+q4[0]); S=S+hh/6*(q1[1]+2*q2[1]+2*q3[1]+q4[1])
        # 位相 φ(x)= k0·x(遠方の面) = k0·x + (−σ) + S  → 向き k0+∇⊥S
        til=np.array([(S[0]-S[1]),(S[2]-S[3])])/(2*dl)/AS
        mB=Mod('B',gal=False,cg=False,**kw); k=k0[None].copy(); 
        xb=(xo+3000*s)[None]
        for _ in range(2): kf=trace_back(mB,xb,np.array([t0]),k,3000,Dm); k=k-(kf-k0); k/=np.linalg.norm(k)
        kb=np.array([k[0]@e1,k[0]@e2])/AS; res[f'front_{nm}_{z}']=[til.tolist(),kb.tolist()]
        print(nm,z,'等時刻の面の傾き',til.round(5),'(B) の k',kb.round(5))
print('== 高さで変わるか(星は V に直角・天頂): 見る向きのずれ[秒角]・観測者は地球と一緒の並進')
for nm,m in [('A w2',Mod('A',gal=False,cg=False)),('B w2',Mod('B',gal=False,cg=False)),('B p2',Mod('B',gal=False,cg=False,kind='p')),('B p0',Mod('B',gal=False,cg=False,kind='p0'))]:
    r=[]
    for alt in (1,5.4e5,3.5786e7,1.5e9):
        s=stars['pole']; f=(R+alt)/(R+1.)-0; t=np.array([0.]); 
        old=F.R; k0=-s[None]; k=k0.copy(); xo=(R+alt)*s[None]
        for _ in range(2): kf=trace_back(m,xo,t,k,3000,1e14); k=k-(kf-k0); k/=np.linalg.norm(k)
        Eo,Vo=orbit(t); w=k+(m.u(Eo+xo,Eo,Vo)-Vo)/c; w=-w/np.linalg.norm(w); r.append(float(np.linalg.norm(w-s)/AS))
    res['alt_'+nm]=r; print(nm,[round(x,4) for x in r])
print('== 要素の自転も足す(比べる列): q と環・日周')
def mean_cos(a,n,r):  # 殻の <a cosθ d^-n>
    lo,hi=r-a,r+a; I=lambda p:(np.log(hi/lo) if p==-1 else (hi**(p+1)-lo**(p+1))/(p+1))
    return (1/(2*a*r))*((r*r+a*a)*I(1-n)-I(3-n))/(2*r)
def mean0(a,n,r):
    lo,hi=r-a,r+a; return (1/(2*a*r))*(np.log(hi/lo) if n==2 else (hi**(2-n)-lo**(2-n))/(2-n))
gx2,gw2=np.polynomial.legendre.leggauss(400)
for lay in ('uni','3lay'):
    for n in (1,2,3):
        r=1+1./R; ed=[0]+[a for a,_ in LAY[lay]]; dens=[]; tot=[m/a**3 for a,m in LAY[lay]]
        W0=W1=0
        for i in range(len(ed)-1):
            rho=sum(tot[i:]); v=(gx2+1)/2; a=ed[i+1]-(ed[i+1]-ed[i])*v**3; w=gw2/2*3*v**2*(ed[i+1]-ed[i])*3*a*a*rho   # 外側へ寄せた求積
            W0+=(w*np.array([mean0(x,n,r) for x in a])).sum(); W1+=(w*np.array([mean_cos(x,n,r) for x in a])).sum()
        we=GMe*W0/R**n; ch=we/(we+GMs/AU**n+GMg/Rg**n); q=ch*W1/W0/r; res[f'spin_{lay}_{n}']=[float(q),float(W0)]
        print(lay,n,f'重み {W0:.4f} q {q:.4f} 環 {0.236308*(1-q):.4f} 縞 日周 {0.31980*(1-q):.4f} 腕(赤道・自転の分) {((1-q)*464.6/c)**2/2:.2e}')
# (B) で渦の道の積分 = 満額からの外れ(法則の確かめ)
print('== 法則: 見る向き − 満額 = −(1/c)∫ (k×渦)⊥ ds')
for nm,kw in [('w1',dict(n=1)),('w2',dict(n=2)),('w3',dict(n=3)),('p2',dict(n=2,kind='p'))]:
    for sn,z in (('pole',0),('plane',60)):
        s=stars[sn]; e1,e2=basis(s); n=np.cos(np.radians(z))*s+np.sin(np.radians(z))*e1; x0=(R+1.)*n
        m=Mod('B',gal=False,cg=False,**kw); ta=np.linspace(0,np.log(1e14),6001); sg=np.expm1(ta); J=np.exp(ta); X=x0+sg[:,None]*s
        # 渦は差分。地球は止めて置く(光の道の間の地球の動きは 2 次)
        hs=np.minimum(1e-4*np.linalg.norm(X,axis=1),0.1*np.maximum(np.linalg.norm(X,axis=1)-R,.5)); hs=np.minimum(hs,1e6)
        JJ=np.zeros((len(X),3,3))
        for j in range(3):
            e=np.zeros(3);e[j]=1; JJ[:,:,j]=(U(m,X+hs[:,None]*e)-U(m,X-hs[:,None]*e))/(2*hs[:,None])
        cu=np.stack([JJ[:,2,1]-JJ[:,1,2],JJ[:,0,2]-JJ[:,2,0],JJ[:,1,0]-JJ[:,0,1]],1); f=np.cross(-s,cu)*J[:,None]
        I=((f[1:]+f[:-1])/2*np.diff(ta)[:,None]).sum(0)/c     # ∫ k×渦 ds /c
        a=seen(m,s,n[None],np.array([.75*YR]),D=1e14)[0]; full=s+V/c; full/=np.linalg.norm(full)
        d=(a-full); d-=(d@s)*s; res[f'law_{nm}_{sn}{z}']=[[float(d@e1/AS),float(d@e2/AS)],[float(I@e1/AS),float(I@e2/AS)]]
        print(nm,sn,z,'外れ',[round(d@v/AS,4) for v in (e1,e2)],'渦の積分',[round(I@v/AS,4) for v in (e1,e2)])
json.dump(res,open(sys.argv[1]+'/extra.json','w'),indent=0,ensure_ascii=False)
