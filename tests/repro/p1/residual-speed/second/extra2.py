# (e) の差分での確かめ・1925 年の環の式・一様に回る空間・渦の無い 1/r の縦の流れ → 画面(extra2.txt。頭の 3 行は spin.py の印字)
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/residual-speed/second/extra2.py
from ref import *
import spin as sp
print('--- (e) の確かめ: 端をずらした到着の遅れの傾き(差分)と、勾配の積分')
def T(x0,k,s):
    X=x0+S[:,None]*s;ok=np.linalg.norm(X,axis=1)<9e9
    return ((sp.F(np.linalg.norm(X[ok],axis=1))*(np.cross(sp.Om,X[ok])@k))*WS[ok]).sum()/c
for la,h,s in((0,.3,dirv(0,0)),(0,1.0,dirv(0,0)),(52,2.,dirv(0,90))):
    nh,ea=site(la,h);x0=(R+1000)*nh;k=-s;e1,e2=base(s);d=5.
    g=[-(T(x0+d*e,k,s)-T(x0-d*e,k,s))/(2*d)/AS for e in(e1,e2)]
    nh2=(R+1000)/(R+1)*nh
    v=sp.mk(sp.Om)('B',s,nh2)*AS;u=sp.F(np.array([np.linalg.norm(x0)]))[0]*np.cross(sp.Om,x0)
    dk=-v-u/c;print(la,h,'差分',np.round(g,5),'積分',np.round([dk@e1/AS,dk@e2/AS],5))
print('--- 環 1925:',4*2010*.3048*1113*.3048*W*np.sin(np.radians(41+46/60))/(5700e-10*c),' 自転の腕(赤道)',(W*R/c)**2/2)
A=np.array([[0,-1,0],[1,0,0],[0,0,0.]]);k=np.array([.6,0,.8]);print('--- 一様に回る空間 u=Ω×x: (B) の −(∇u)ᵀk =',-A.T@k,' Ω×k =',np.cross([0,0,1],k))
print('--- 渦なし 1/r の地表の縦の流れ km/s(季節の中の最大)')
m=0
for p in np.arange(24)/24*2*np.pi:
    E,V=orb(p)
    for nh in np.random.default_rng(0).normal(size=(50,3)):
        nh/=np.linalg.norm(nh);X=E+(R+1)*nh;a,d,ga,gd=fields(X,E,1);m=max(m,abs((ga*(V@(X-E))+gd*(vg@X))@nh)/1e3)
print(m)
print('--- 渦を持つが足し合わせが小さい例は ref.txt (c)')
