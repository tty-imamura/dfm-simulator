# (e) 地球の中身の自転も足した時の日周の光行差: (A) と (B)。一様な球・重み 1/r² → 画面(spin.txt)
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/residual-speed/second/spin.py
from ref import *
yy=(t+1)/2
def f(r):   # 重みつき平均の、自転の割合 q(r)(地球の分け前を掛ける前)
    ed=np.concatenate([[0,.5,.9],1-np.logspace(-2,-9,29),[1.]])*R;A=B=0
    for lo,hi in zip(ed[:-1],ed[1:]):
        a=(lo+(hi-lo)*yy);ww=w/2*(hi-lo)*a*a
        L=np.log((r+a)/(r-a))/(2*a*r)      # <1/d²>
        C=((r*r+a*a)*L-1)/(2*r)             # <a cosθ/d²>
        A+=(ww*L).sum();B+=(ww*C).sum()
    return B/A/r
rg=R+np.concatenate([[1.],np.logspace(.5,10,300)]);fg=np.array([f(r) for r in rg]);chi=GE/rg**2/(GE/rg**2+GS/AU**2);fg=fg*chi
print('地表の q',fg[0])
F=lambda r:np.exp(np.interp(np.log(r-R),np.log(rg-R),np.log(np.maximum(fg,1e-300))))
Om=W*ec([0,0,1.])
def mk(om):
    def spin(law,s,nh):
        X=(R+1)*nh+S[:,None]*s;S0=(R+1)*nh;u=lambda X:F(np.linalg.norm(X,axis=-1))[...,None]*np.cross(om,X)
        dk=np.zeros(3);k=-s;ok=np.linalg.norm(X,axis=1)<9e9
        if law=='B':
            r=np.linalg.norm(X,axis=1)[ok];x=X[ok];g=F(r);h=np.minimum(1e-3*r,.05*(r-R));df=(F(r+h)-F(r-h))/(2*h)
            # ∇(f k·(Ω×x)) = f (k×Ω) + f' x̂ (k·Ω×x)
            G=g[:,None]*np.cross(k,om)+(df/r*(np.cross(om,x)@k))[:,None]*x
            dk=-(G*WS[ok][:,None]).sum(0)/c
        v=-(dk+u(S0)/c);v=v-(v@s)*s;return v/AS
    return spin
zero=mk(Om*0)
for L in'AB':
    print(L,'自転を足す',np.round(diurnal(L,3,mk(Om)),4).tolist(),' 足さない',np.round(diurnal(L,3),4).tolist())
