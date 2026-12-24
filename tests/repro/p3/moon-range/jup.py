# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/jup.py > tests/repro/p3/moon-range/jup.txt
# 太陽・地球・木星(点・同じ面でない・一次)。ニュートンの道へ位置で当て、近点の足しと、同じ周期での長半径の差
from lib import *
import json
G1,G2=GMEM,1.26712764e17;yrs=118.6*2
Xe,Ve=kep(GMS+G1,AU*1.0000010,0.01671,0,0,r(102.94),r(357.53));Xj,Vj=kep(GMS+G2,5.2026*AU,0.04839,r(1.303),r(100.46),r(273.87),r(20.02))
fr=G2/(G1+G2);m=Xj-Xe;mv=Vj-Ve;s=np.concatenate([Xe+fr*m,Ve+fr*mv,m,mv]);gm=np.array([GMS,G1+G2,G2])
# 状態の並び S: [月−地球 の代わりに 木星−地球(6), 地球−太陽(6)]
ev,H=20.0,2.0
def go(mode,p,e=1.0):return run(mode,p[:12],p[12:],yrs,every=ev,H=H,st=True,epf=e)[1]
def E(S):return S[:,6:9],S[:,9:12]
def el(S,mu):
    x,v=E(S);h=np.cross(x,v);ex=np.cross(v,h)/mu-x/np.linalg.norm(x,axis=1)[:,None];a=1/(2/np.linalg.norm(x,axis=1)-(v*v).sum(1)/mu)
    return np.unwrap(np.arctan2(ex[:,1],ex[:,0])),np.unwrap(np.arctan2(x[:,1],x[:,0])),a
def vec(S):x,_=E(S);return np.concatenate([x.ravel(),(S[:,:3]+x).ravel()*.2])
p0=np.concatenate([s,gm]);S0=go(0,p0);y=vec(S0);w0,l0,a0=el(S0,GMS+G1);N=len(w0);t=np.arange(N)*ev/YR
win=np.hanning(N)
def slope(z):
    c=[np.ones(N),t]
    for k in range(1,9):
        for f_ in(1/11.862,1.0-1/11.862,1.0):c+=[np.cos(2*np.pi*k*f_*t),np.sin(2*np.pi*k*f_*t)]
    return float(np.linalg.lstsq(np.array(c).T*win[:,None],z*win,rcond=None)[0][1])
eps=0.01;st=np.array([1e5]*3+[1e-2]*3+[1e5]*3+[1e-2]*3)
A=np.array([(vec(go(0,p0+np.eye(15)[k]*st[k]))-vec(go(0,p0-np.eye(15)[k]*st[k])))/2 for k in range(12)]).T;sc=np.sqrt((A**2).mean(0));o={}
AS=math.degrees(1)*3600
for mo,nm in((3,'1PN'),(1,'受け手 n2+引き'),(2,'対称 n4+引き'),(5,'局所重力(受け手)だけ'),(4,'引きだけ')):
    p=p0.copy()
    for it in range(4):
        S=go(mo,p,eps);res=y-vec(S)
        if it<3:
            c=np.linalg.lstsq(A/sc,res,rcond=None)[0]/sc;p[:12]+=c*st
    w,l,a=el(S,GMS+G1);R=np.linalg.norm(E(S)[0],axis=1);R0=np.linalg.norm(E(S0)[0],axis=1)
    # 同じ初めの位置と速さ(座標)からの周期
    q=p0.copy()
    for _ in range(6):
        S1=go_v=run(mo,q[:12],q[12:],.1,every=ev,H=H,st=True,epf=eps)[1]
        dv=S0[0]-S1[0];# 相対の速さをそろえる
        q[9:12]+=dv[3:6];q[3:6]+=dv[9:12]+fr*dv[3:6]
    S2=go(mo,q,eps);_,l2,_=el(S2,GMS+G1)
    d=dict(peri=slope(w-w0)*100*AS/eps,dr=float(np.sum(win*(R-R0))/win.sum()/eps),dl=slope(l-l0)*100*AS/eps,dPrel=-slope(l2-l0)/(2*math.pi)/eps,rms=float(np.sqrt((res**2).mean())/eps));o[nm]=d
    print(f"{nm}: 近点の足し {d['peri']:.4f} 秒角/世紀・同じ周期での平均の距離の差 {d['dr']:.2f} m・同じ初めの位置と速さからの周期の相対の差 {d['dPrel']:.5e}・経度の残り {d['dl']:.1e}・rms {d['rms']:.1f} m",flush=True)
a,b=o['受け手 n2+引き'],o['対称 n4+引き'];print('対称 − 受け手: 近点 %.5f 秒角/世紀・距離 %.3f m・周期 %.3e(%.4f 秒/年)'%(b['peri']-a['peri'],b['dr']-a['dr'],b['dPrel']-a['dPrel'],(b['dPrel']-a['dPrel'])*YR*86400))
print('GM_J/(c² a_J) = %.3e'%(G2/C/C/(5.2026*AU)))
json.dump(o,open(os.path.join(HERE,'jup.json'),'w'),ensure_ascii=False,indent=1)
