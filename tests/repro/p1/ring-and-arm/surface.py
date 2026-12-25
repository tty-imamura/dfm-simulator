# 地表の四角い環(鏡 4 枚を時刻ごとに追う・612.6 m × 339.2 m)・直交する腕・空間の動きの合成(重み m/r^p)→ surface.json
# 質量・距離・速さ・観測の上限は、文献の値・原典は未照合。走らせ方(公開の木の根から): python3 -B tests/repro/p1/ring-and-arm/surface.py <出力の階>
import sys,json
from decmath import setdps,mpf,sqrt,sin,cos,radians
setdps(50)
from decmath import pi
C=mpf(299792458);Om=mpf('7.292115e-5');Re=mpf('6.371e6');ft=mpf('0.3048')
out={}
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
def rot(p,t,O):
    a=O*t;return (p[0]*cos(a)-p[1]*sin(a),p[0]*sin(a)+p[1]*cos(a),p[2])
def vel(p,t,O):
    r=rot(p,t,O);return(-O*r[1],O*r[0],mpf(0))
def leg(p,q,t,O):
    a=rot(p,t,O);tau=mpf(0)
    for _ in range(60):
        b=rot(q,t+tau,O);d=[y-x for x,y in zip(a,b)];tn=sqrt(dot(d,d))/C
        if abs(tn-tau)<mpf(10)**-45:break
        tau=tn
    d=[x/(C*tn) for x in d]; return tn,d
def loop(pts,lam,O):
    res=[]
    for seq in(pts+pts[:1],(pts[:1]+pts[1:][::-1]+pts[:1])):
        t=mpf(0);NE=NHr=mpf(0);lam1=None
        for p,q in zip(seq,seq[1:]):
            tau,n=leg(p,q,t,O);v=dot(vel(p,t,O),n)/C;l0=lam*(1-v)/sqrt(1-v*v)
            if lam1 is None:lam1=l0
            NE+=C*tau/lam;NHr+=C*tau/l0;t+=tau
        res.append((NE,NHr,C*t/lam1))
    return [res[0][i]-res[1][i] for i in range(3)]
def rect(E,N,phi,start=0):
    e=(mpf(0),mpf(1),mpf(0));n=(-sin(phi),mpf(0),cos(phi));o=(Re*cos(phi),mpf(0),Re*sin(phi))
    P=[(-E/2,-N/2),(E/2,-N/2),(E/2,N/2),(-E/2,N/2)]
    P=P[start:]+P[:start]
    return [tuple(o[k]+a*e[k]+b*n[k] for k in range(3)) for a,b in P]
phi=radians(41+mpf(46)/60);lam=mpf('5700e-10');A,B=2010*ft,1113*ft
out['MG_cols']=['c/f1','lam0 recomputed at each mirror','lam0 fixed once at emission']
for O,name in((Om,'q0'),(Om/2,'q0.5')):
    for s in range(4): out[f'MG_{name}_corner{s}']=[float(x) for x in loop(rect(A,B,phi,s),lam,O)]
# 直交する腕(往復の相対差 = 東西 − 南北)。rel_lam0 は、時計の因子が、光が進む方向の成分(前の数え方)・rel_lam0_full は、場に対する全速さ
def arms(v,contr=False):
    b=mpf(v)/C;g=sqrt(1-b*b);k=g if contr else 1
    ep=k*(1/(1-b)+1/(1+b))/2; pp=1/g
    hp=k*g*(1/(1-b)**2+1/(1+b)**2)/2; hq=(1/g)*sqrt(1-b**4)/(1-b*b)
    hf=1/(1-b*b)   # 南北の腕の λ0 の列(時計の因子は、場に対する全速さ)。hq は、時計の因子が成分(前の数え方)
    return [float((ep-pp)/pp),float((hp-hq)/hq),float((hp-hf)/hf)]
eq=Om*mpf('6.378137e6')
out['v_equator']=float(eq)
lat={'equator':0,'Cleveland41.5':41.5,'Berlin52.5':52.5,'Dusseldorf51.2':51.2}
L=mpf(11);l1887=mpf('5.5e-7')
out['arms']={k:dict(v=float(eq*cos(radians(p))),rel_cf1=arms(eq*cos(radians(p)))[0],rel_lam0=arms(eq*cos(radians(p)))[1],rel_lam0_full=arms(eq*cos(radians(p)))[2],rel_cf1_contr=arms(eq*cos(radians(p)),True)[0],rel_lam0_contr=arms(eq*cos(radians(p)),True)[1],fringe1887_rot90=float(2*(2*L/l1887))*arms(eq*cos(radians(p)))[0]) for k,p in lat.items()}
out['arms_beta0.5_check_12f']=[float(12/(1-mpf('.25'))),float(12/sqrt(mpf('.75')))]
out['1-q_needed']={f'{lim}_{k}':float(sqrt(2*mpf(lim))*C/(eq*cos(radians(p)))) for lim in('1e-17','1e-18') for k,p in lat.items()}
out['v_limit_m/s']={lim:float(sqrt(2*mpf(lim))*C) for lim in('1e-17','1e-18')}
out['v_limit_1887_km/s']={k:float(sqrt(mpf(k)/(2*(2*L/l1887)/2))*C/1000) for k in('0.02','0.01')}
# 合成
G=mpf('6.6743e-11');AU=mpf('1.495978707e11');Ms=mpf('1.98841e30');Me=mpf('5.9722e24')
bod=[('sun',Ms,AU,mpf('29784.7')),('moon',mpf('7.346e22'),mpf('3.844e8'),mpf('1022')),('jupiter',mpf('1.898e27'),mpf('6.29e11'),mpf('3.0e4')),('galaxy(1e11Msun@8.2kpc)',Ms*mpf('1e11'),mpf('8.2')*mpf('3.0857e19'),mpf('2.3e5'))]
comp={}
for p in(1,2,3,4):
    we=Me/Re**p;w=[m/d**p for _,m,d,_ in bod]
    for sel,nm in((1,'E+Sun'),(3,'E+Sun+Moon+Jup'),(4,'+galaxy')):
        W=we+sum(w[:sel]);parts=[x/W*b[3] for x,b in zip(w,bod[:sel])]
        # 太陽だけの分をベクトルの主とし、上限は絶対値の和
        fe=we/W;u=sum(parts);curl=p*fe*u/Re   # u_rel=(1-fe)V の高さの微分 = p·fe·(1-fe)V/r
        vE=eq
        comp[f'p{p} {nm}']=dict(w_ratio={b[0]:float(x/we) for x,b in zip(w,bod[:sel])},earth_share=float(fe),u_rel=float(u),each=[float(x) for x in parts],aniso_half_b2=float((u/C)**2/2),cross_with_465=float(u*vE/C**2),curl=float(curl),curl_over_2Om=float(curl/(2*Om)))
out['compose']=comp
# 合成の場の回り(高さの微分)を、縦の環の 1 周の積分でも出す: 4 辺・u は V 方向
def circ(p,h,l):
    f=lambda r: (Ms/AU**p)/(Ms/AU**p+Me/r**p)*mpf('29784.7')
    return (f(Re+h)-f(Re))*l
out['vertical_loop_curl_check_p2']=float(circ(2,mpf(1),mpf(1)))
# 重い源の光線を分けるアプリの門: 4GM/(Rc²) と 0.02
out['alpha_max']={'sun':float(4*G*Ms/(mpf('6.957e8')*C*C)),'earth':float(4*G*Me/(Re*C*C)),'threshold':0.02}
json.dump(out,open(sys.argv[1]+'/surface.json','w'),ensure_ascii=False,indent=1);print(json.dumps(out,ensure_ascii=False,indent=0))
