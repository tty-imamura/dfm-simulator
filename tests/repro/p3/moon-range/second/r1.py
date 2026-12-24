# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/second/r1.py <弧の年数> <名> <書き出す階>
#   道の表(3 年で約 4 MB・8 年で約 12 MB)を <書き出す階>/<名>.npz に書く。表は、この階に置いていない。r2.py と r3.py が読む。
# 別に書いた計算。差分を使わない解き方: ニュートンの道の上で、一次のずれ δ の線形の式(変分方程式)を、式の数だけ同時に解く。
# 往復の時間: 一次では 光B の Δρ = Δd。光E − 光B = −d (n·V_E)²/(2c²)(手の式)。上の階の台本の字は使っていない。天体の GM と軌道の要素は、文献の値・原典は未照合。
import numpy as np,os,sys,time
yrs=float(sys.argv[1]);tag=sys.argv[2]
c=299792.458;c2=c*c;D=86400.;AU=1.495978707e8 # km, s
GS=1.32712440018e11;GEM=4.0350323550e5;Gm=4.9028e3;gm=np.array([GS,GEM-Gm,Gm]);fr=Gm/GEM
def kep(mu,a,e,i,O,w,M):
    E=M
    for _ in range(60):E=E-(E-e*np.sin(E)-M)/(1-e*np.cos(E))
    p=np.array([a*(np.cos(E)-e),a*np.sqrt(1-e*e)*np.sin(E),0]);n=np.sqrt(mu/a**3);q=np.array([-a*np.sin(E),a*np.sqrt(1-e*e)*np.cos(E),0])*n/(1-e*np.cos(E))
    Rz=lambda t:np.array([[np.cos(t),-np.sin(t),0],[np.sin(t),np.cos(t),0],[0,0,1]]);Rx=np.array([[1,0,0],[0,np.cos(i),-np.sin(i)],[0,np.sin(i),np.cos(i)]])
    M_=Rz(O)@Rx@Rz(w);return M_@p,M_@q
r=np.radians
X,V=kep(GS+GEM,AU*1.000001,0.01671,0,0,r(102.94),r(357.53));x,v=kep(GEM,381810.330647,0.0549,r(5.145),r(125.04),r(318.31),r(134.96))
def bodies(Z,z):
    B=np.array([0*Z,Z-fr*z,Z+(1-fr)*z]);return B-(gm@B)/gm.sum()
P0=bodies(X,x);W0=bodies(V,v)
def sep(p):
    d=p[None]-p[:,None];rr=np.sqrt((d**2).sum(2))+np.eye(3);return d,rr # d[i,j]=x_j-x_i
O=1-np.eye(3)
def models(p,w):
    d,R=sep(p);g=gm[None]*O/R**3;aij=g[:,:,None]*d;an=aij.sum(1);ps=gm[None]*O/R/c2 # ps[i,j]: j の場、i の所
    dw=w[None]-w[:,None]
    out={}
    # EIH(教科書の式を自分で書いた)
    a=np.zeros((3,3))
    for i in range(3):
        for j in range(3):
            if i==j:continue
            n=-d[i,j]/R[i,j] # j->i
            vi,vj=w[i],w[j]
            br=vi@vi+2*vj@vj-4*vi@vj-1.5*(n@vj)**2-4*c2*ps[i].sum()-c2*ps[j].sum()+0.5*(d[i,j]@an[j])
            a[i]+=aij[i,j]*br/c2+gm[j]/R[i,j]**2/c2*(n@(4*vi-3*vj))*(vi-vj)+3.5/c2*gm[j]/R[i,j]*an[j]
    z=np.zeros((3,3));out['1PN']=(z,a)
    S=np.zeros((3,3));S[1:,0]=1;S[0,1:]=1;EM=np.zeros((3,3));EM[1,2]=EM[2,1]=1
    out['dragS']=(10*((ps*S)[:,:,None]*dw).sum(1),z);out['dragEM']=(10*((ps*EM)[:,:,None]*dw).sum(1),z)
    pS=ps[:,0].copy();pS[0]=0
    out['locS']=(z,-4*pS[:,None]*an)
    q=ps.sum(1)-pS;q[0]=0
    out['locEM']=(z,-4*(q[:,None]*an))           # 受け手: 地球と月の互いの場
    qs=ps.sum(1);out['symX']=(z,-4*(qs[None,:,None]*aij).sum(1)) # 対称で足される分
    # 回りだけ: 地球と月の相対の運動に、年 15.7 ミリ秒角の回りのコリオリの項だけを足す
    Om=15.7e-3/3600*np.pi/180/(365.25*D);rel=w[2]-w[1];f=2*Om*np.array([-rel[1],rel[0],0]);out['rot']=(z,np.array([z[0],-fr*f,(1-fr)*f]))
    # 落ち方の差 1e-10(太陽の引力だけ・月へ)
    e=z.copy();e[2]=1e-10*aij[2,0];out['EP']=(z,e)
    # 太陽の引きずりを、ψ を一定(1/AU)にした時: 年の変わりだけを切る
    k=10*GS/AU/c2;b=np.zeros((3,3));b[1:]=k*(w[0]-w[1:]);out['dragS0']=(b,z)
    # 太陽の引きずりの、地球と月に同じだけ掛かる率(EMB の所の ψ)で、相対の速さだけを縮める分
    pe=(w[1]*gm[1]+w[2]*gm[2])/GEM;rE=np.linalg.norm((p[1]*gm[1]+p[2]*gm[2])/GEM-p[0]);h=np.zeros((3,3));h[1:]=-10*GS/rE/c2*(w[1:]-pe);out['scale']=(h,z)
    # 太陽の引きずりを 3 つに分ける: 平均(dragS0)・時と共に変わる分(地球と月に共通)・地球と月の所の差(傾き)
    cm=np.zeros((3,3));cm[1:]=(10*GS/rE/c2-k)*(w[0]-w[1:]);out['dragT']=(cm,z)
    gr=np.zeros((3,3))
    for i in(1,2):gr[i]=10*(ps[i,0]-GS/rE/c2)*(w[0]-w[i])
    out['dragG']=(gr,z)
    return out,an
MN=list(models(P0,W0)[0]);nM=len(MN);nP=15
def rhs(t,y):
    Y=y.reshape(-1,6,3);p,w=Y[0,:3],Y[0,3:];m,an=models(p,w);o=np.empty_like(Y);o[0,:3]=w;o[0,3:]=an
    dx=Y[1:,:3];d,R=sep(p);g=gm[None]*O/R**3
    dd=dx[:,None]-dx[:,:,None] # [m,i,j]
    pr=(dd*d[None]).sum(3)
    A=(g[None,:,:,None]*dd-3*(g/R**2)[None,:,:,None]*pr[...,None]*d[None]).sum(2)
    o[1:,:3]=Y[1:,3:];o[1:,3:]=A
    for k,n in enumerate(MN):o[1+k,:3]+=m[n][0];o[1+k,3:]+=m[n][1]
    aij=d/R[:,:,None]**3*O[:,:,None]
    o[1+nM+12,3:]+=GS*aij[:,0];o[1+nM+13,3:]+=GEM*aij[:,1];o[1+nM+14,3:]+=Gm*(aij[:,2]-aij[:,1]) # 相対の動き 1 あたり
    return o.ravel()
Y0=np.zeros((1+nM+nP,6,3));Y0[0,:3]=P0;Y0[0,3:]=W0
SC=[1e3]*3+[1e-4]*3+[10]*3+[1e-5]*3
for k in range(12):
    u=np.zeros((4,3));u[k//3,k%3]=SC[k];Y0[1+nM+k,:3]=bodies(u[0],u[2]);Y0[1+nM+k,3:]=bodies(u[1],u[3])
if __name__=='__main__':
    # GM の動きで重心の初めの置き方も変わるが、相対だけを見るので効かない
    N=int(yrs*365.25);h=1.0
    t0=time.time();H=float(sys.argv[4])*D if len(sys.argv)>4 else D;K=7;n=[2*(k+1) for k in range(K)] # 補外つき中点法(自分で書いた)
    y=Y0.ravel().copy();m=int(round(D/H));m=max(m,1);out=[y.copy()]
    for st in range(N*m):
        T=[];d0=rhs(0,y)
        for q in range(K):
            h=H/n[q];a=y;b=y+h*d0
            for _ in range(n[q]-1):a,b=b,a+2*h*rhs(0,b)
            T.append(0.5*(a+b+h*rhs(0,b)))
            for p in range(q-1,-1,-1):T[p]=T[p+1]+(T[p+1]-T[p])/((n[q]/n[p])**2-1)
        y=T[0]
        if (st+1)%m==0:out.append(y.copy())
    Y=np.array(out).reshape(N+1,-1,6,3);print('秒',round(time.time()-t0));np.savez(os.path.join(sys.argv[3],tag+'.npz'),Y=Y,MN=MN)
