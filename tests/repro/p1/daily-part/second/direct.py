# 別の書き方での出し直し(ring_daily.py・resonator.py・ellipsoid.py は使わない): 一周の線積分での環・腕の 1 日の成分・運んだ時計と電波の一周の、自転の取り分・動く媒質の引きずりの係数・地面の上の重みの倍率 → 画面(direct.txt)
# 源は太陽と地球だけ(月と銀河は入れない)。乱数の種は 3
# 質量・距離・速さ・観測の値は、文献の値・原典は未照合。仮定の計算の記録で、観測との一致の主張ではない。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/daily-part/second/direct.py
import numpy as np
rng=np.random.default_rng(3)
c=299792458.;Om=7.292115e-5;R=6.371e6;Me=5.972e24;Ms=1.98847e30;AU=1.495978707e11;V=29784.7
ob=np.radians(23.44)
def pt(p,n): return Me/np.linalg.norm(p)**n
def uf(p,L,n,W=pt,k=1.):
    s=AU*np.array([np.cos(L),np.sin(L)*np.cos(ob),np.sin(L)*np.sin(ob)])
    v=V*np.array([-np.sin(L),np.cos(L)*np.cos(ob),np.cos(L)*np.sin(ob)])
    w=Ms/np.linalg.norm(p-s)**n; return v*w/(w+k*W(p,n))
def frame(la,th):
    up=np.array([np.cos(la)*np.cos(th),np.cos(la)*np.sin(th),np.sin(la)]);E=np.array([-np.sin(th),np.cos(th),0]);return up,E,np.cross(up,E)
def circ(P,L,n):  # 三角の輪の一周積分(中点・各辺 20)
    s=0
    for i in range(3):
        a,b=P[i],P[(i+1)%3]
        for x in (np.arange(20)+.5)/20: s+=uf(a+(b-a)*x,L,n)@(b-a)/20
    A=np.cross(P[1]-P[0],P[2]-P[0])/2; return s,A
def ring(la,nl,n,geod=0.):
    # nl=(E,N,U) 法線。geod: 法線系を北へ傾ける角。1日の振れ(太陽日)を1日の 48 点・年の 8 点で
    best=0
    for L0 in np.arange(0,2*np.pi,np.pi/4):
        y=[]
        for th in np.arange(48)*2*np.pi/48:
            up,E,N=frame(la,th); p0=R*up
            U2=up*np.cos(geod)+N*np.sin(geod);N2=N*np.cos(geod)-up*np.sin(geod)
            nv=nl[0]*E+nl[1]*N2+nl[2]*U2; nv/=np.linalg.norm(nv)
            a=np.cross(nv,[.3,.5,.81]);a/=np.linalg.norm(a);b=np.cross(nv,a)
            P=[p0+3000*(np.cos(q)*a+np.sin(q)*b) for q in (0,2*np.pi/3,4*np.pi/3)]
            s,A=circ(P,L0,n); y.append(-s/(A@nv)/(2*Om))
        # 自転の分に対する比
        up,E,N=frame(la,0);U2=up*np.cos(geod)+N*np.sin(geod);N2=N*np.cos(geod)-up*np.sin(geod)
        nv=nl[0]*E+nl[1]*N2+nl[2]*U2;nv/=np.linalg.norm(nv)
        y=np.array(y); amp=(y.max()-y.min())/2; best=max(best,amp)
    return best,nv[2]
la=np.radians(48.16);t=np.radians(70.5288)
print('== 1 環 1点・1/r2, 1/r3: 1日の振れ/2Ω と、自転の読みに対する比')
for n in (2,3):
    for nm,nl in (('鉛直N',(0,1,0)),('鉛直E',(1,0,0)),('斜0',(0,np.sin(t),np.cos(t))),('斜120',(np.sin(t)*np.sin(2.0944),np.sin(t)*np.cos(2.0944),np.cos(t))),('斜180',(0,-np.sin(t),np.cos(t))),('斜60',(np.sin(t)*np.sin(1.0472),np.sin(t)*np.cos(1.0472),np.cos(t)))):
        a,o=ring(la,nl,n); print(n,nm,f'{a:.3e} 自転の読み {o:+.3f} 比 {a/abs(o) if abs(o)>1e-9 else np.nan:.3e}',flush=True)
g=np.radians(49.144)
for n in (2,3):
    a,o=ring(g,(0,0,1),n,geod=np.radians(.1924)); print(n,'G 水平・測地の法線',f'{a:.3e} 比 {a/o:.3e}  ÷4e-9 {a/o/4e-9:.3g}')
print('短い式 n w V/(2ΩR):',[ n*(Ms/AU**n)/(Me/R**n)*V/(2*Om*R) for n in (1,2,3)])
print('== 2 腕: 1日の振幅・固定')
for n,k in ((2,1),(2,1.5),(3,1),(3,21.49)):
    for lat in (0,40,52.5):
        m=0;f=[]
        for L in np.arange(0,2*np.pi,np.pi/6):
            y=[]
            for th in np.arange(96)*2*np.pi/96:
                up,E,N=frame(np.radians(lat),th);p=R*up;b=(np.cross([0,0,Om],p)-uf(p,L,n,k=k))/c
                y.append(((b@E)**2-(b@N)**2)/2)
            y=np.array(y);m=max(m,(y.max()-y.min())/2);f.append(y.mean())
        print(n,k,lat,f'固定 {np.mean(f):.3e} 1日 {m:.2e} ÷1.26e-16 {m/1.26e-16:.3g}')
print('== 3 時計・GPS')
for gE,gW,kE,kW in ((144,179,-184,96),):
    A2=kW-kE
    for obs,s in ((332,np.hypot(10,7)),):
        x=(obs-(gW-gE))/A2
        for sg in (np.hypot(14,18),np.hypot(18,10),32):
            print('1-q',round(x,3),'幅',round(np.hypot(s,sg)/A2,3),'1/2 の外れ',round((x-.5)/(np.hypot(s,sg)/A2),2))
    # 東だけ・西だけ(2 つの差を使わない)
    B=(kE+kW)/2 # 飛行機の速さの2乗の項
    print('東だけ 1-q',(gE+B+59)/(A2/2),'±',np.hypot(10,14)/(A2/2),' 西だけ',(273-gW-B)/(A2/2),'±',np.hypot(7,18)/(A2/2))
    # 測りの幅に系統を足す: 何 ns の幅まで 3 幅の外に残るか
    print('3 幅の外に残る幅の限り ns',(x-.5)*A2/3)
print('GPS: 残り 5 ns を 1σ とし、何 ns までなら q=1/2 が 3 幅の外か',.5*240/3,.5*350/3)
print('== 4 媒質: 乱した間隔と止まる時間・原子の中も c で進む長さ eps')
def f_eff(n,b,eps=0.,mode='stop'):
    a=rng.exponential(1.,200000)+eps; T=0.;X=0.
    tau=rng.gamma(2,.5,a.size); tau*= (n-1)*a.sum()/tau.sum()   # 静止で n に成る
    fly=a/(1-b); X=a.sum()+b*(fly.sum()+tau.sum()); T=fly.sum()+tau.sum()
    return (X/T-1/n)/b
for n in (1.333,1.444): print(n,'乱した列 f',f_eff(n,1e-6),'1-1/n²',1-1/n**2)
# 止まる代わりに、原子の太さ p(間隔の割合)の中を、原子に対して遅い速さで進む
def slab(n,p,b):
    # p 部分の速さ s(原子に対して): (1-p)+p/s=n ; 空間の部分は c
    s=p/(n-(1-p)); t1=(1-p)/(1-b); t2=p/s; X=1+b*(t1+t2); return (X/(t1+t2)-1/n)/b
for p in (1e-3,.1,.3,.5,.9,1.): print('太さ',p,'f',round(slab(1.333,p,1e-6),4),'X=(1-f)n²',round((1-slab(1.333,p,1e-6))*1.333**2,4))
print('== 5 1/r3: 平らな地面の上/下。重み ∫ρ/d³ = 2πρ ln(…)')
def lnW(h): return 1.5*(np.log(2*R/h)-0.0)  # 点の値の倍・形
# 数値で一様な球の外の倍率(高さ h)
def ball(h,n):
    D=1+h/R; x,w=np.polynomial.legendre.leggauss(400)
    # 中心軸の角: 弦 s から s+L。∫ ds s^{2-n}
    thm=np.arcsin(min(1,1/D)); 
    # mu=cos; 端を細かく: thm-exp 置換
    q=(x+1)/2; lo=np.log(1e-9);u=lo*(1-q); th=thm*(1-np.exp(u)); jac=thm*np.exp(u)*(-lo)/2*w
    S=np.sin(th);C=np.cos(th);d=np.sqrt(np.maximum(1-(D*S)**2,0));a=D*C-d
    a=np.maximum((h/R)*(2+h/R)/(D*C+d),1e-30);b=D*C+d
    I=(b-a) if n==2 else np.log(b/a)
    return 2*np.pi*np.sum(jac*S*I)/(4*np.pi/3)*D**n
for h in (1,12,30): print('h',h,'倍率 n=2',ball(h,2),'n=3',ball(h,3))
w3=(Ms/AU**3)/(Me/R**3);W=lambda h:ball(h,3)
for a,b in ((1,12),(5,16),(1,3),(30,41)):
    r=w3*V*abs(1/W(b)-1/W(a))/(b-a)/(2*Om); print(f'1/r3 立てた環 高さ {a}〜{b} m: {r:.2e} ÷5e-5 {r/5e-5:.3g}')
