# (d) 直交する腕の往復の差の、1 日で変わる成分(地面に固定の分を除いた残り)→ 画面(arm.txt)
# 上限 1.99e-18 と 3.06e-18 は、文献の値・原典は未照合。走らせ方(公開の木の根から): python3 -B tests/repro/p1/residual-speed/second/arm.py
from ref import *
def ball(n):   # 一様な球・高さ 1 m の、1 点に対する重みの倍(殻の平均の積分)
    r=R+1;y=(t+1)/2;tot=0
    ed=np.concatenate([[0,.5,.9],1-np.logspace(-2,-9,29),[1.]])*R
    for lo,hi in zip(ed[:-1],ed[1:]):
        a=lo+(hi-lo)*y;m=(np.log((r+a)/(r-a)) if n==2 else (1/(r-a)-1/(r+a)))/(2*a*r);tot+=(w/2*(hi-lo)*3*a*a/R**3*m).sum()
    return tot*r**n
for n in(2,3):
    for nm,f in(('1点',1.),('一様な球',ball(n))):
        for la in(0.,52.):
            mx=0;mt=0
            for p in np.arange(8)/8*2*np.pi:
                E,V=orb(p);D=[];T=[]
                for h in np.arange(96)/96*2*np.pi:
                    nh,ea=site(la,h);no=np.cross(nh,ea);a,d,_,_=fields(E+(R+1)*nh,E,n,fe=f);tr=V-a*V-d*vg;v=tr+W*R*np.cos(np.radians(la))*ea
                    q=lambda v:np.array([((v@ea)**2-(v@no)**2)/2,(v@ea)*(v@no)])/c**2
                    D.append(q(v));T.append(np.hypot(*q(tr)))
                D=np.array(D);mx=max(mx,np.linalg.norm(D-D.mean(0),axis=1).max());mt=max(mt,max(T))
            print(f'1/r^{n} {nm} 倍 {f:.4f} 緯度 {la:.0f} 並進だけ {mt:.3g} 1日で変わる分(掛け算の項も) {mx:.3g} 比 {mx/mt:.3g} 上限 1.99e-18 の {mx/1.99e-18:.3g} 倍')
print('上限 1.99e-18 に当たる速さ m/s',np.sqrt(2*1.99e-18)*c,' 3.06e-18:',np.sqrt(2*3.06e-18)*c)
