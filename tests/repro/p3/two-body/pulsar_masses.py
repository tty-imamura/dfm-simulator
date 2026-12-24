# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/two-body/pulsar_masses.py → 横の pulsar_masses.json を書き直す。観測の値は、全部、文献の値・原典は未照合。
# 二重パルサーと、もう 1 つの連星で、局所重力の 2 つの置き方が分かれるか。質量に、近星点の進みを使わない。乱数の種 1・標本 20 万。
import math, random, json, os
random.seed(1)
T=4.925490947e-6; DAY=86400.0; YR=365.25*DAY; c=299792458.0
N=200000
def q(v):
    v=sorted(v); n=len(v); return v[n//2], v[int(.1587*n)], v[int(.8413*n)]
def wdot(p,M,Pb,e): n=2*math.pi/Pb; return math.degrees(p*3*n**(5/3)*(T*M)**(2/3)/(1-e*e))*YR
def asym(m,up,dn): g=random.gauss(0,1); return m+(up if g>0 else dn)*g
out={'note':'使った観測の値は、全部、文献の値・原典は未照合。B1534 (3) の列は、値の出どころが弱いので、判定に使わない','T_sun_us':T*1e6}
def analyse(name,Pb,e,xA,wobs,route,src):
    M=[];MB=[];ETA=[];W1=[];Wr=[];C=[]; SR=[]
    n=2*math.pi/Pb
    for _ in range(N):
        mA,mB=route()
        if not(mA>0 and mB>0): continue
        m=mA+mB; eta=mA*mB/m/m; M.append(m);MB.append(mB);ETA.append(eta)
        w=wdot(1,m,Pb,e); W1.append(w); Wr.append(w*(1+4*eta/3)); C.append(10-6*wobs/w)
    r={'M':q(M),'mB':q(MB),'eta':q(ETA),'wdot_sym(p=1)':q(W1),'wdot_recv(p=1+4eta/3)':q(Wr),'wdot_obs':wobs,'p_obs':q([wobs/w for w in W1]),'観測から逆に出した C(=10-6p; 対称なら次数 n, 受け手なら 2n(1-2eta))':q(C),'src':src}
    s1=(r['wdot_sym(p=1)'][2]-r['wdot_sym(p=1)'][1])/2; s2=(r['wdot_recv(p=1+4eta/3)'][2]-r['wdot_recv(p=1+4eta/3)'][1])/2
    r['差÷幅 対称']=(wobs-r['wdot_sym(p=1)'][0])/s1; r['差÷幅 受け手']=(wobs-r['wdot_recv(p=1+4eta/3)'][0])/s2
    out[name]=r; print(name); [print('   ',k,v) for k,v in r.items()]
# --- J0737-3039: Pb は 0.10225156, e 0.087777036(48), x_A 1.415032(1)(2006 年), R 1.0714(11), s 0.9999369(+46/-51)(2022 年), r 6.163(16) us(2022 年), wdot 16.899321(37)
Pb=0.1022515592973*DAY; e=0.087777036; x=1.415032; n=2*math.pi/Pb; w=16.899321
def Rs(s,up,dn):
    def f():
        R=random.gauss(1.0714,.0011); S=min(asym(s,up,dn),1.0); mB=(x*n**(2/3)*T**(-1/3)*(1+R)**(2/3)/S)**3; return R*mB,mB
    return f
def Rr(r,sr):
    def f(): R=random.gauss(1.0714,.0011); mB=random.gauss(r,sr)*1e-6/T; return R*mB,mB
    return f
def rs(r,sr,s,up,dn):
    def f():
        mB=random.gauss(r,sr)*1e-6/T; S=min(asym(s,up,dn),1.0); m=(S*mB*T**(1/3)/(x*n**(2/3)))**1.5; return m-mB,mB
    return f
analyse('J0737 (1) 質量比 R + 形 s',Pb,e,x,w,Rs(.9999369,4.6e-6,5.1e-6),'R・s')
analyse('J0737 (2) 質量比 R + 大きさ r',Pb,e,x,w,Rr(6.163,.016),'R・r')
analyse('J0737 (3) 大きさ r + 形 s(質量比も使わない)',Pb,e,x,w,rs(6.163,.016,.9999369,4.6e-6,5.1e-6),'r・s')
analyse('J0737 (4) 古い値: R + s(2006)',Pb,e,x,w,Rs(.99974,.00016,.00039),'R・s 0.99974(+16/-39)')
analyse('J0737 (5) 古い値: R + r(2006)',Pb,e,x,w,Rr(6.21,.33),'r 6.21(33)')
# 循環の外し方の裏返し: 受け手型で wdot だけを合わせると、質量の和は?
R=1.0714; eta=R/(1+R)**2; M0=(math.radians(w)/YR*(1-e*e)/(3*n**(5/3)*(1+4*eta/3)))**1.5/T; mB=M0/(1+R)
s=x*n**(2/3)*T**(-1/3)*M0**(2/3)/mB
out['J0737 裏返し']={'受け手型で wdot を合わせた質量の和':M0,'mB':mB,'予言の r(us)':mB*T*1e6,'予言の sin i':s,'観測の r':6.163,'観測の s':.9999369}
print(out['J0737 裏返し'])
# 周期と長半径の係数 k は、この手で見分けられるか: a の一次のずれ kε/3
Mt=2.587; a=(T*Mt/n/n)**(1/3); eps=T*Mt/a
out['J0737 k の大きさ']={'a_ls':a,'eps':eps,'k -13.75 と -2.5 の差で動く s の割合(11.25 eps/3)':11.25*eps/3,'同じく mB の割合(×3)':11.25*eps}
print(out['J0737 k の大きさ'])
# --- 重心の自己加速(受け手型・次数 2)
def self_acc(Pb,e,mA,mB,nn=2):
    n=2*math.pi/Pb; M=mA+mB; eta=mA*mB/M**2; a=(T*M/n/n)**(1/3); eps=T*M/a
    dv=2*math.pi*nn*eps*eta*math.sqrt(1-4*eta)*e/(1-e*e)**1.5*n*a*c; return dv,dv/Pb,dv/Pb/c
nu,nud=44.054068642001,-3.41592e-15; Pbd=-1.247920e-12
dv,acc,aoc=self_acc(Pb,e,1.3382,1.2489); om=math.radians(204.75372)
out['J0737 重心の自己加速(受け手型)']={'dV_per_orbit_m_s':dv,'acc_m_s2':acc,'acc/c_per_s':aoc,'視線の最大の割合 sin i≈1':1,'観測の自転の遅れ |nudot/nu|':abs(nud/nu),'観測の |Pbdot/Pb|':abs(Pbd/Pb),'加速/自転の遅れ':aoc/abs(nud/nu),'加速/公転の縮み':aoc/abs(Pbd/Pb),'基準の時の |sin omega|(ω 204.754 度)':abs(math.sin(om)),'その時の加速の視線の分/自転の遅れ':aoc*abs(math.sin(om))/abs(nud/nu),'向き':'近点の線に沿う(近点と一緒に 16.9 度/年 で回る)','出どころ':'nu, nudot, Pbdot, omega は 2022 年の表(文献の値・原典は未照合)'}
print(json.dumps(out['J0737 重心の自己加速(受け手型)'],ensure_ascii=False,indent=1))
# --- B1534+12(2002 年の表の DD の列): Pb .420737299122, x 3.729464(2), s .975(7), r 6.7(1.0), gamma 2.070(2) ms, wdot 1.755789(9), e .2736775(公開の本の値)
Pb=0.420737299122*DAY; e=.2736775; x=3.729464; n=2*math.pi/Pb; w=1.755789
analyse('B1534 (1) 大きさ r + 形 s',Pb,e,x,w,rs(6.7,1.0,.975,.007,.007),'r・s(2002 年の表)')
def gs(g,sg,s,ss):
    def f():
        G=random.gauss(g,sg)*1e-3; S=min(random.gauss(s,ss),1.0); k=e*(1/n)**(1/3)*T**(2/3)
        # s = x n^{2/3} T^{-1/3} M^{2/3}/mB → mB(M);  G = k M^{-4/3} mB (M+mB)
        lo,hi=.5,8.0
        for _ in range(45):
            M=.5*(lo+hi); mB=x*n**(2/3)*T**(-1/3)*M**(2/3)/S; v=k*M**(-4/3)*mB*(M+mB)
            if v<G: lo=M
            else: hi=M
        return M-mB,mB
    return f
NN=N; N=20000
analyse('B1534 (2) 時計の項 γ_E + 形 s',Pb,e,x,w,gs(2.070,.002,.975,.007),'γ_E・s(2002 年の表)')
analyse('B1534 (3) 時計の項 γ_E + 形 s(2014 年の値: s .9772(16), γ 2.0708(5))',Pb,e,x,w,gs(2.0708,.0005,.9772,.0016),'γ_E・s(2014 年の値)')
Pb=0.1022515592973*DAY; e=0.087777036; x=1.415032; n=2*math.pi/Pb; w=16.899321
analyse('J0737 (6) 時計の項 γ_E + 形 s',Pb,e,x,w,gs(.384045,.000094,.9999369,5e-6),'γ_E・s(2022 年の表)')
# B1913+16: 2 つの質量は wdot と γ_E から決めた値だけを使った → 自己加速だけ
Pb=0.322997448911*DAY; d2=self_acc(Pb,.6171334,1.438,1.390); out['B1913 重心の自己加速(受け手型・質量は一般相対性理論の式で推した文献の値 1.438・1.390)']={'acc/c':d2[2],'文献の |Pdot/P| = 8.62e-18/0.05903':8.62e-18/.05903,'比':d2[2]/(8.62e-18/.05903)}
print(out['B1913 重心の自己加速(受け手型・質量は一般相対性理論の式で推した文献の値 1.438・1.390)'])
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pulsar_masses.json'),'w'),ensure_ascii=False,indent=1)
