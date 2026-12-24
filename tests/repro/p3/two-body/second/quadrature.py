# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/two-body/second/quadrature.py → 横の quadrature.json を書き直す。
# 別に書いた計算。上の階の台本の字は使っていない。乱数なし・標準の python だけ。観測の値は、文献の値・原典は未照合。
# 方法: 2 体の相対の運動を、時間で積分せず、動径の求積(近点と遠点の間)で解く。パルサーは誤差の伝播(微分)で解く。
import math, json, os
pi=math.pi; O={}
def gl(n):
    xs=[];ws=[]
    for i in range(n):
        x=math.cos(pi*(i+.75)/(n+.5))
        for _ in range(100):
            p0,p1=1.0,x
            for k in range(2,n+1): p0,p1=p1,((2*k-1)*x*p1-(k-1)*p0)/k
            d=n*(x*p1-p0)/(x*x-1); dx=p1/d; x-=dx
            if abs(dx)<1e-16: break
        xs.append(x); ws.append(2/((1-x*x)*d*d))
    return xs,ws
GX,GW=gl(24)
# --- A. 近点と k。相対: x'=w(1-q u e), w'=-(x/r^3)F, u=1/r。w の角運動量 L は保存。w_r^2 = 2∫_{u_a}^{u} F/(1-q e u') du' - L^2(u^2-u_a^2)
def F(form,q,n,m1,m2,e,u):
    if form=='r': return m2*math.exp(-2*n*e*m2*u)+m1*math.exp(-2*n*e*m1*u)
    return math.exp(-n*e*u)
def orb(form,q,n,eta,ecc,e):
    m2=.5*(1-math.sqrt(max(0,1-4*eta))); m1=1-m2; ua,up=1/(1+ecc),1/(1-ecc)
    g=lambda u:F(form,q,n,m1,m2,e,u)/(1-q*e*u)
    # 差商で書き、両端の 0 を先に括り出す: I(u)=∫_ua^u g; H(u)=2[I(u)/(u-ua)] - L^2 (u+ua); w_r^2=(u-ua)H; H(up)=0 で L^2 を決める
    def mean(a,b): return .5*sum(w*g(.5*(a+b)+.5*(b-a)*x) for x,w in zip(GX,GW))
    mt=mean(ua,up); L2=2*mt/(up+ua)
    N=64; ph=T=0
    def dq(u):  # [mean(ua,up)-mean(ua,u)]/(up-u) = ∫0^1 s·(g(ua+s(up-ua))-g(ua+s(u-ua)))/(s(up-u)) ds → g の勾配(閉じた差商)
        s=0
        for x,w in zip(GX,GW):
            t=.5*(1+x); A=ua+t*(up-ua); B=ua+t*(u-ua); s+=.5*w*(g(A)-g(B))/(up-u)
        return s
    for i in range(N):   # u=mid+amp cosθ, 台形(周期関数なので指数で収まる)。w_r^2=(u-ua)(up-u)[L2-2 dq]
        th=(i+.5)*pi/N; u=.5*(ua+up)+.5*(up-ua)*math.cos(th); R=math.sqrt(L2-2*dq(u))
        ph+=math.sqrt(L2)/R; T+=1/(u*u*(1-q*e*u)*R)
    ph*=2*pi/N; T*=2*pi/N
    return ph-2*pi,T,ph
def pk(form,q,n,eta,ecc):
    r=[]
    for e in (1e-5,2e-5):
        dw,T,ph=orb(form,q,n,eta,ecc,e); r.append((dw/(6*pi*e/(1-ecc*ecc)),((ph/T)**2-1)/e))
    return tuple(2*a-b for a,b in zip(*r))
A=[]
for nm,form,q,n in (('受け手2','r',10,2),('対称4','s',10,4),('対称2','s',10,2),('候補・対称','s',4.5,-1.5),('候補・受け手','r',4.5,-.75)):
    for lab,eta in (('1',.25),('1/3',.1875),('1/10',10/121),('0.122',.122/1.122**2),('1/100',100/10201),('0',1e-9)):
        p,k=pk(form,q,n,eta,.2); A.append([nm,lab,round(p,6),round(k,5)])
O['A 近点と k(求積・離心率 0.2)']=A
# --- B. パルサー: 手の誤差の伝播
T=4.925490947e-6; DAY=86400; YR=365.25*DAY; c=299792458.0
def W(M,Pb,ec): n=2*pi/Pb; return 3*n**(5/3)*(T*M)**(2/3)/(1-ec*ec)*180/pi*YR
def prop(f,x0,sg):
    y=f(*x0); v=0
    for i,s in enumerate(sg):
        a=list(x0); b=list(x0); a[i]+=.1*s; b[i]-=.1*s; v+=((f(*a)-f(*b))/.2)**2
    return y,math.sqrt(v)
Pb=0.1022515592973*DAY; ec=.087777036; n=2*pi/Pb
MRs=lambda R,s,x:(lambda mB:(1+R)*mB)((x*n**(2/3)*T**(-1/3)*(1+R)**(2/3)/s)**3)
MRr=lambda R,r:(1+R)*r*1e-6/T
Mrs=lambda r,s,x:(s*(r*1e-6/T)*T**(1/3)/(x*n**(2/3)))**1.5
eta=1.0714/2.0714**2; obs=16.899321; B={}
for nm,f,x0,sg in (('質量比+s',MRs,(1.0714,.9999369,1.415032),(.0011,4.9e-6,1e-6)),('質量比+s(x を 1.415028603 に替えた時)',MRs,(1.0714,.9999369,1.415028603),(.0011,4.9e-6,9.2e-8)),('質量比+r',MRr,(1.0714,6.163),(.0011,.016)),('r+s',Mrs,(6.163,.9999369,1.415032),(.016,4.9e-6,1e-6))):
    M,sM=prop(f,x0,sg); w=W(M,Pb,ec); sw=w*2/3*sM/M; k=1+4*eta/3
    B[nm]=dict(M=M,sM=sM,sym=w,ssym=sw,recv=w*k,srecv=sw*k,ratio_obs_sym=obs/w,z_sym=(obs-w)/sw,z_recv=(obs-w*k)/(sw*k))
# 質量比をどれだけ外せば受け手で合うか(s だけの道): W·(1+4η/3)=obs となる R
lo,hi=.3,1.0714
for _ in range(80):
    R=.5*(lo+hi); v=W(MRs(R,.9999369,1.415032),Pb,ec)*(1+4*R/(1+R)**2/3)
    if v<obs: lo=R
    else: hi=R
B['受け手で合わせるのに要る質量比(s の道)']=R; B['その時の r(μs。観測 6.163)']=T*1e6*(1.415032*n**(2/3)*T**(-1/3)*(1+R)**(2/3)/.9999369)**3
O['B J0737']=B
# --- C. 重心の自己加速: 1 周の運動量を、ケプラーの楕円の上の求積で
def dV(m1,m2,e,ec,nn=2,N=4096):   # G=M=a=1。全体の力 = m1 m2/r^2 r̂(1→2)[2nψ_1の分の差] = 2n e m1 m2 (m1-m2)/r^3
    s=0; h=math.sqrt(1-ec*ec)
    for i in range(N):
        f=2*pi*(i+.5)/N; r=(1-ec*ec)/(1+ec*math.cos(f)); s+=math.cos(f)/r**3*r*r/h
    return 2*nn*e*m1*m2*abs(m1-m2)*s*2*pi/N
M=2.587; a=(T*M/n/n)**(1/3); e=T*M/a; m2=1/2.0714; m1=1-m2
v=dV(m1,m2,e,ec)*n*a*c; nd=3.41592e-15/44.054068642001; pd=1.247920e-12/Pb
O['C 自己加速 J0737']=dict(cm_per_s_orbit=v*100,acc=v/Pb,acc_over_c=v/Pb/c,ratio_spin=v/Pb/c/nd,ratio_Pbdot=v/Pb/c/pd,loop_years_recv=360/22.523)
O['C 比 1:3 ε 2e-6 e .2']=dV(.75,.25,2e-6,.2); O['C エンジン(ε 1/90000・e .5・9 回の近点・速さの単位 .1)']=9*.1*dV(.75,.25,1/90000,.5)
# --- D. 速い物質: 直線の上の求積(1 次)。力 -GM/r^2 n[1+μv²+ν(n·v)²]+B(n·v)v。ν は、上の階の台本に無い 4 つめの係数
def fast(q,mu,nu,v,Lx=1e5,N=200000):
    # x=sinh s。横の力積 → 曲がり、縦の速さのずれ → 遅れ。取り分 q は位置の移送
    S=math.asinh(Lx); h=2*S/N; d=0; t=0; dv=0
    for i in range(N):
        s=-S+(i+.5)*h; x=math.sinh(s); r=math.cosh(s); dx=r*h; F=1/r**2*(1+mu*v*v+nu*v*v*x*x/r**2)
        d+=F/r*dx/v/v
        dv+=-.5*F*x/r*dx/v; t+=(-(dv)/v+q/r)*dx; dv+=-.5*F*x/r*dx/v
    return d/4, t/(2*S)      # 光の曲がり 4・遅れ 2·∫ψ
O['D 速い物質 [q,μ,ν]→(曲がり÷光, 遅れの係数)']={str(z):fast(*z,1.0) for z in ((10,0,0),(0,0,0),(4.5,0,0),(4.25,.5,0),(4,1,0),(5,-1,3))}
# ν が近点と k に残す量(相対の加速度を RK4・力 -ν ε ṙ²/r² r̂ だけ)
def nuorb(nu,e,ec,ns=20000):
    def f(s):
        x,y,vx,vy=s; r2=x*x+y*y; r=math.sqrt(r2); rd=(x*vx+y*vy)/r; g=-(1+nu*e*rd*rd)/(r2*r); return (vx,vy,g*x,g*y)
    s=[1-ec,0,0,math.sqrt((1+ec)/(1-ec))]; h=2*pi/ns; t=0; pd=0; ev=[(0,s[0],0)]
    def st(s,h):
        a=f(s); b=f([u+h/2*w for u,w in zip(s,a)]); cc=f([u+h/2*w for u,w in zip(s,b)]); d=f([u+h*w for u,w in zip(s,cc)])
        return [u+h/6*(p+2*q+2*r+z) for u,p,q,r,z in zip(s,a,b,cc,d)]
    D=lambda s:s[0]*s[2]+s[1]*s[3]
    g0=1e-300
    while len(ev)<3:
        s1=st(s,h); g1=D(s1)
        if (g0<0)!=(g1<0) and t>0.1:
            lo,hi=0,h
            for _ in range(50):
                m=(lo+hi)/2
                if (D(st(s,m))<0)==(g0<0): lo=m
                else: hi=m
            z=st(s,lo); ev.append((t+lo,math.hypot(z[0],z[1]),math.atan2(z[1],z[0])))
        s=s1; g0=g1; t+=h
    dw=ev[2][2]; aa=.5*(ev[0][1]+ev[1][1]); return dw,((2*pi+dw)/ev[2][0])**2*aa**3-1
z=[]
for ec2 in (.1,.2,.4):
    b=nuorb(0,0,ec2); r=nuorb(1,1e-5,ec2); z.append([ec2,(r[0]-b[0])/(6*pi*1e-5/(1-ec2**2)),(r[1]-b[1])/1e-5,(r[1]-b[1])/1e-5/ec2**2])
O['D ν=1 の [e, 近点の分, k の分, k の分÷e²]']=z
# --- E. 運動引きずりを入れた時の、円の公転の率: 何を固定するか(q 10)
e=1e-6; q=10
fixr=(math.sqrt(1-q*e)-1)/e                 # 距離を固定
L=1/(1-q*e); lo,hi=.9,1.1                    # 初めの位置と、見かけの速さ v=w(1-qe)=1 を固定(w の角運動量 L)
g=lambda u:L*L*u-1/(1-q*e*u)
for _ in range(100):
    m=(lo+hi)/2
    if g(m)<0: lo=m
    else: hi=m
u=(lo+hi)/2; O['E 公転の率のずれ ÷ ε']={'距離を固定':fixr,'初めの位置と速さを固定(平均の半径へ)':(L*u*u*(1-q*e*u)-1)/e}
# --- F. 同期へ戻るか: 論文 3 の式 U=(W_i C_i + W_j C_j)/(W_i+W_j)・C=v+s×(p-p_k)・課す回転 ½∇×U を、受け手の所で差分。W_i(自己の重み)は受け手の近くで一定
def half(si,sj,al,f,n=1.0):   # 円・両方の星。受け手 (1,0)・源 (0,0)、重心を質量 1:1 で (0.5,0)。W_j=w0 r^-al
    pi_,pj=(1.,0.),(0.,0.); cm=.5; vi=(0,n*(1-cm)); vj=(0,-n*cm); w0=f/(1-f)
    def U(x,y):
        r=math.hypot(x,y); Wj=w0*r**(-al); Wi=1
        ci=(vi[0]-si*(y-pi_[1]),vi[1]+si*(x-pi_[0])); cj=(vj[0]-sj*(y-pj[1]),vj[1]+sj*(x-pj[0]))
        return [(Wi*a+Wj*b)/(Wi+Wj) for a,b in zip(ci,cj)]
    h=1e-4; return .5*((U(1+h,0)[1]-U(1-h,0)[1])-(U(1,h)[0]-U(1,-h)[0]))/(2*h)
rows=[]
for al in (1,2):
    for s in (.99,1,1.01): rows.append([al,s,half(s,s,al,.5)-s,-(al/2)*.25*(s-1)])
O['F 両方の自転が s の時、受け手に課す回転 - 自転 [α, s, 差分, 式 -(α/2)f(1-f)(s-n)]']=rows
def relax(s1,s2,al,k=1.,t=60,h=.01):
    for _ in range(int(t/h)): d1=half(s1,s2,al,.5)-s1; d2=half(s2,s1,al,.5)-s2; s1+=h*k*d1; s2+=h*k*d2
    return s1,s2
O['F 課す回転へ緩む、と置いた時の t=60 の自転(初め 1.01,1.01 / .99,1.03・α=2)']=[relax(1.01,1.01,2),relax(.99,1.03,2)]
# --- G. 月: 太陽の決定力の年変化が、内側の重力に入る(4ψ・8ψ)
ps=1476.625/1.495978707e11; O['G 月']={k:[m*ps*.0167,m*ps*.0167*3.844e8] for k,m in (('受け手 4ψ',4),('対称 8ψ',8))}
json.dump(O,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'quadrature.json'),'w'),ensure_ascii=False,indent=1)
for k,v in O.items(): print(k); print('  ',json.dumps(v,ensure_ascii=False) if not isinstance(v,list) else '\n   '.join(map(str,v)))
