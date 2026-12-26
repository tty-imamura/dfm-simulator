# 別の書き方での出し直し(ring_motion.py・surface.py は使わない): 直線の道を N 枚の鏡で追う(多角形 → 円は N^-2 の外挿)・線積分・直の数値積分 → polygon.json
# 1925 年の環の数は、ここに書かない(標準の形の記録 ringhist-w373a を見る)。質量・距離・観測の値は、文献の値・原典は未照合。乱数の種は 1。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/ring-and-arm/second/polygon.py <出力の階>
import json,sys
import numpy as np
def ellipe(m):   # 第 2 種の完全楕円積分(算術幾何平均)
    a,b,s,p=1.,np.sqrt(1-m),m/2,.5
    for _ in range(8): a,b,c=(a+b)/2,np.sqrt(a*b),(a-b)/2;p*=2;s+=p*c*c
    return np.pi/(2*a)*(1-s)
c0=299792458.;Om=7.292115e-5;Re=6.371e6;ft=.3048
o={}
# A. 多角形の環: 鏡 N 枚が並進 W(x)+回転 w。光は場の中を直線・速さ 1
def poly(N,W,w,al,recv=False,f=20.):
    P=lambda k,t:np.array([W*t+np.cos(al+2*np.pi*k/N+w*t),np.sin(al+2*np.pi*k/N+w*t)])
    V=lambda k,t:np.array([W-w*np.sin(al+2*np.pi*k/N+w*t),w*np.cos(al+2*np.pi*k/N+w*t)])
    r={}
    for d in(1,-1):
        s=-1 if recv else 1   # recv: 受けの時刻 0 から逆に辿る
        t=0.;k=0;loc=0.;one=None
        for i in range(N):
            k2=k+d*s; a=P(k,t);dt=1.0/N*6.3
            for _ in range(200):
                b=P(k2,t+s*dt);n=np.hypot(*(b-a))
                if abs(n-dt)<1e-15:break
                dt=n
            u=s*(b-a)/n             # 光の向き
            te,ke=(t,k) if not recv else (t-dt,k2)
            v=V(ke,te)@u; g=np.sqrt((1+v)/(1-v))
            loc+=f*dt*g
            if (not recv and i==0) or (recv and i==N-1): one=g
            t+=s*dt;k=k2
        r[d]=(f*abs(t),f*abs(t)*one,loc)
    return np.array(r[1])-np.array(r[-1])
def ext(*a,**k):
    x=[poly(N,*a,**k) for N in(400,800,1600)]
    y1=(4*x[1]-x[0])/3;y2=(4*x[2]-x[1])/3
    return dict(polyN1600=x[2].tolist(),extrap=y2.tolist(),last_change=(y2-y1).tolist())
o['A_cols']=['c/f1','lam0 発射で1回','lam0 鏡ごと']
o['A_center_b0.1']=ext(0.,.1,0.)
for al in(0,45,90,180,225):
    o[f'A_W.5_w.1_emit{al}']=ext(.5,.1,np.radians(al))
    o[f'A_W.5_w.1_recv{al}']=ext(.5,.1,np.radians(al),recv=True)
# 小さい縁の速さでの比(多角形)
o['A_ratio_small']={str(b):(np.array(ext(0.,b,0.)['extrap'])/(8*np.pi**2*b*20/(2*np.pi))).tolist() for b in(1e-2,1e-3)}
# 楕円積分の式(W 0.3・w 1e-3 の中心差)
for al in(20,70):
    a=np.radians(al);W=.3;w=1e-3
    num=(ext(W,w,a)['extrap'][0]-ext(W,-w,a)['extrap'][0])/2/20/w
    o[f'A_ellip_W.3_{al}']=[num,2*4*ellipe(W*W)*np.sqrt(1-W*W*np.cos(a)**2)/(1-W*W)**2]
phi=np.radians(41+46/60)
# C. 源の自転の分(om=spin*(R/(R+d))^2)の回り: 向きの違う輪で q はいくつか(3 次元へは ẑ×r で延ばす)
wf=lambda r,p=2:(1/(1+r))**p      # R=1・spin=1・d=r は中心からの距離
def circ(center,e1,e2,h=1e-3,n=720):
    t=np.arange(n)*2*np.pi/n;X=center+h*(np.outer(np.cos(t),e1)+np.outer(np.sin(t),e2));dl=h*(-np.outer(np.sin(t),e1)+np.outer(np.cos(t),e2))*2*np.pi/n
    r=np.linalg.norm(X,axis=1);u=wf(r)[:,None]*np.stack([-X[:,1],X[:,0],0*r],1)
    return (u*dl).sum()/(np.pi*h*h)
ez=np.array([0,0,1.]);x=np.array([1.,0,0]);y=np.array([0,1.,0])
r41=np.array([np.cos(phi),0,np.sin(phi)]);n41=np.array([-np.sin(phi),0,np.cos(phi)])
o['C_q']=dict(horizontal_lat41=circ(r41,y,n41)/(2*np.sin(phi)),vertical_equator_plane=circ(x,x,y)/2,arms_speed=wf(1.))
# D. 地面に対して動くファイバー(1 次)。輪の全長 Lt=10・動く区間 dl=2・v。単位 v/(lam c)
Lt,dl=10.,2.
o['D_fiber_unit_v/(lam c)']=dict(cf1=2*dl, lam0_emitter_at_rest_once=2*dl, lam0_emitter_moving_once=2*dl+2*Lt, lam0_every_place=4*dl, note='2*dl が観測の式 4πvΔl/(λc) の縞の形')
# E. 合成
Ms,Me,AU,V=1.98841e30,5.9722e24,1.495978707e11,29784.7
def u(p,r=Re):
    a,b=Ms/AU**p,Me/r**p;return V*a/(a+b)
vE=Om*6.378137e6
o['E']={p:dict(u=u(p),arm=.5*(u(p)/c0)**2,cross=u(p)*vE/c0**2,curl_ratio=(u(p,Re+1)-u(p,Re-1))/2/(2*Om)) for p in(1,2,3)}
o['E_gate']=dict(sun=4*6.6743e-11*Ms/(6.957e8*c0**2),earth=4*6.6743e-11*Me/(Re*c0**2))
# E2. 地球を 1 点で無く、中身の一様な球で足すと(重み dm/s^2・各要素が自転の速さを持つ)
rng=np.random.default_rng(1);acc=[]
for _ in range(40):
    # 地表の点から見た極座標: 向き mu(内向き)、弦 0..2mu。dm/s^2 = ds dΩ → 重み = 弦の長さ
    mu=rng.random(500000);S=2*mu;s=S*rng.random(mu.size)
    acc.append([S.mean()*2*np.pi/(4*np.pi/3),(S*(1-s*mu)).mean()/S.mean()])
acc=np.array(acc);wfac,qel=acc.mean(0)
a=Ms/AU**2;b=Me/Re**2*wfac
o['E2_uniform_sphere']=dict(weight_factor=wfac,q_from_elements=qel,err=(acc.std(0)/40**.5).tolist(),u_sun=V*a/(a+b),exact='1.5 と 1/2')
# F. 直交する腕: 直線の道を 2 次元で直に追う
def arm(b,th,rule):   # rule: 0=c/f1,1=lam0(鏡で決め直す・時計の因子は、光が進む方向の成分 —— 前の数え方),2=lam0(同じ・時計の因子は、場に対する全速さ)
    v=np.array([b,0.]);e=np.array([np.cos(th),np.sin(th)]);N=0
    for sg in(1,-1):
        d=sg*e;B=v@d;t=(B+np.sqrt(B*B+1-b*b))/(1-b*b);n=(d+v*t)/t;z=v@n
        N+=t*(np.sqrt(1-b*b)/(1-z) if rule==2 else np.sqrt((1+z)/(1-z)) if rule else 1)
    return N
o['F_rows']=['c/f1','lam0(時計の因子は成分 —— 前の数え方)','lam0(時計の因子は全速さ)']
o['F_b.5_x12']=[[6*arm(.5,t,k) for t in(0,np.pi/2)] for k in(0,1,2)]
o['F_coeff']=[float((arm(1e-3,0,k)-arm(1e-3,np.pi/2,k))/arm(1e-3,np.pi/2,k)/1e-6) for k in(0,1,2)]
eq=vE
o['F_eq']=dict(v=eq,cf1=.5*(eq/c0)**2,lam0=(eq/c0)**2,lam0_full=1.5*(eq/c0)**2,fringe=2*11/5.5e-7*(eq/c0)**2,v_lim={str(l):[c0*np.sqrt(2*l),c0*np.sqrt(2*l)/eq,c0*np.sqrt(2*l)/(eq*np.cos(np.radians(52.5)))] for l in(1e-17,1e-18)},v1887=[c0*np.sqrt(x*5.5e-7/22)/1e3 for x in(.02,.01)])
# G. ファイバーとリングレーザー
S=8*np.pi*715/(1546e-9*c0)
o['G']=dict(S=S,mrad=S*Om*1e3,S_n2=S*1.444**2,q=[1-38.8/S,1-19.4/S],q_from_phase=[1-2.8/(S*Om*1e3),.2/(S*Om*1e3)],q_h_from_phase=1-1.4/(S*Om*1e3),Gring=4*Om*np.sin(np.radians(49.144))/632.8e-9)
if __name__=="__main__": json.dump(o,open(sys.argv[1]+'/polygon.json','w'),ensure_ascii=False,indent=1);print(json.dumps(o,ensure_ascii=False,indent=0))
