# 別の書き方での出し直し(box_laws.py・box_light.mjs は使わない・標準の python だけ): 箱の則を瞬間の比の積分で・比の誤差を無作為の抽出で・相手が 1 つの時の時間発展を適応刻みの RK45 で・空の箱の光を複素数の平面で → box_forms.json
# oneSource の R1〜R3・Lag は、慣性の速さの向きをどう回すかの、比べる列(どれかを採ったという事ではない)。膨張率と b の値は、文献の値・原典は未照合。乱数の種は 1。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p2/whole-rotation/second/box_forms.py <出力の階>
import cmath, json, random, sys
from math import *
out={}
# ---- 1 比の則: 区間の比を「瞬間の比を ln a で積分した平均」(シンプソン)で出す
def simpson(f,a,b,n=2000):
    h=(b-a)/n; return h/3*(f(a)+f(b)+sum((4 if i%2 else 2)*f(a+i*h) for i in range(1,n)))
inst={'exp 1/a':lambda a,K:2*K/a,'exp 1/a^2':lambda a,K:4*K/a**2,'exp 1/sqrt a':lambda a,K:K/sqrt(a),
      '1/(1+2psi)':lambda a,K:(2*K/a)/(1+2*K/a),'1/(1+psi)^2':lambda a,K:2*(K/a)/(1+K/a)}
win=lambda f,K,a,b:simpson(lambda u:f(exp(u),K),log(a),log(b))/log(b/a)
KC=2*log(4)/3
r0=67.4/73.04
Kat2={'exp 1/a':r0,'exp 1/a^2':r0,'exp 1/sqrt a':r0*sqrt(2),'1/(1+2psi)':r0/(1-r0),'1/(1+psi)^2':2*r0/(2-r0)}  # a=2 の瞬間 = r0 を手で解いた形
out['laws']=[dict(law=n,fit=lab,K=K,w=[round(win(f,K,*w),4) for w in ((1,2),(2,4),(1,4),(1,1.5),(2,3),(1,9))],at2=f(2,K)) for n,f in inst.items() for lab,K in (('2/3 ln4',KC),('a=2 で r0',Kat2[n]))]
for r in out['laws']: print(r)
# A を二分法でなくニュートンで: x/sinh x = r, x=lnA/2
def A_of(r):
    x=1.0
    for _ in range(60): g=x/sinh(x)-r; dg=(sinh(x)-x*cosh(x))/sinh(x)**2; x-=g/dg
    return exp(2*x)
out['A']={k:A_of(v) for k,v in (('0.9228',r0),('0.9575',67.4/70.39))}; print(out['A'])
# ---- 2 H0: 誤差の伝わりを無作為の抽出で
random.seed(1); G=random.gauss
for n,h,s in (('73.04',73.04,[1.04]),('70.39',70.39,[1.22,1.33,.70])):
    v=[G(67.4,.5)/(h+sum(G(0,q) for q in s)) for _ in range(200000)]; m=sum(v)/len(v); sd=sqrt(sum((x-m)**2 for x in v)/len(v)); S=sqrt(.25+sum(q*q for q in s))
    out['H0_'+n]=dict(ratio=67.4/h,sd=sd,sep=(h-67.4)/S,linear_sum_sep=(h-67.4)/(.5+sum(s))); print(n,out['H0_'+n])
# ---- 3 適応 RK45
def dopri(f,y,T,tol=1e-12):
    c=[[],[1/5],[3/40,9/40],[44/45,-56/15,32/9],[19372/6561,-25360/2187,64448/6561,-212/729],[9017/3168,-355/33,46732/5247,49/176,-5103/18656],[35/384,0,500/1113,125/192,-2187/6784,11/84]]
    e=[71/57600,0,-71/16695,71/1920,-17253/339200,22/525,-1/40]; cn=[0,1/5,3/10,4/5,8/9,1,1]
    t=0;h=T/1000
    while t<T-1e-14*T:
        h=min(h,T-t);k=[]
        for i in range(7): k.append(f(t+cn[i]*h,[y[q]+h*sum(c[i][j]*k[j][q] for j in range(i)) for q in range(len(y))]))
        er=max(abs(h*sum(e[j]*k[j][q] for j in range(7)))/(1+abs(y[q])) for q in range(len(y)))
        if er<tol: t+=h; y=[y[q]+h*sum(c[6][j]*k[j][q] for j in range(6)) for q in range(len(y))]
        h*=min(4,max(.2,.9*(tol/(er+1e-300))**.2))
    return y
# 相手 1 つ(原点・質量 200・自転 S)。受け手 m, 自転 s。W=M/(r^2+e2), Ws=m/e2。複素数 x,v
M,e2=200.,.25
def rhs(rule,m,S,s):
    def f(t,y):
        x,v=y; W=M/(abs(x)**2+e2); Ws=m/e2; chi=W/(W+Ws); C=1j*S*x; U=v+chi*(C-v)
        if rule=='R1': vd=0
        elif rule=='R2': vd=1j*chi*S*v
        elif rule=='R2s': vd=1j*(chi*S+(1-chi)*s)*v
        elif rule=='R3': q=v-C; vd=1j*(chi*S+(1-chi)*s)*q+1j*S*U
        elif rule=='Lag':  # vd=-J^T v, J=d ubar/dx, ubar=chi(x) C(x)(重みの傾きも入れる)
            g=lambda z:(lambda w:(w/(w+Ws))*1j*S*z)(M/(abs(z)**2+e2)); h=1e-5*(1+abs(x)); dx=(g(x+h)-g(x-h))/(2*h); dy=(g(x+1j*h)-g(x-1j*h))/(2*h)
            vd=-complex(dx.real*v.real+dx.imag*v.imag, dy.real*v.real+dy.imag*v.imag)
        return [U,vd]
    return f
rows=[]
for Om in (.05,.005,-.05):
  T=.5*pi/abs(Om) if abs(Om)>.01 else .5*pi/.05
  for m in (0,1e-6,1e-3,.05,2,200):
    row=dict(Om=Om,m=m)
    for rule in ('R1','R2','R2s','R3','Lag'):
        tol=1e-11 if rule!='Lag' else 1e-9
        a=dopri(rhs(rule,m,.03,.01),[20+0j,.3+.2j],T,tol)[0]; b=dopri(rhs(rule,m,.03+Om,.01+Om),[20+0j,.3+.2j+1j*Om*20],T,tol)[0]
        row[rule]=float(f'{abs(abs(b)-abs(a))/abs(a):.3g}')
    rows.append(row); print(row)
out['oneSource']=rows
# ---- 4 空の箱の光: 分けた歩み(位置 → 向き)と、中点に替えた歩み(向きを半分回してから進む)
def light(Om,dt,src=0j,ang=0.,sch='app',L=70,c=30.,R=6):
    z=src;n=cmath.exp(1j*ang);d=Om*dt;dev=0;k=0
    while (k*dt)*c<L-R-1e-9:
        if sch=='app': z=z+1j*d*z+c*dt*n; n*=cmath.exp(1j*d)
        else: h=n*cmath.exp(.5j*d); z=(z*(1+.5j*d)+c*dt*h)/(1-.5j*d); n*=cmath.exp(1j*d)
        k+=1; b=z*cmath.exp(-1j*d*k); f=src+c*dt*k*cmath.exp(1j*ang)
        if c*dt*k>1: dev=max(dev,abs(b-f)/(c*dt*k))
    return dev
out['light']=dict(centre={f'{Om}':[light(Om,.0128/2**i) for i in range(4)] for Om in (.0125,.05,-.05,.1,.2)},mid={f'{Om}':[light(Om,.0128/2**i,sch='mid') for i in range(3)] for Om in (.05,.2)},
  off=[light(.05,.0064,40-30j,k*pi/4)/3.2e-4 for k in range(8)],off_far=[light(.05,.0064,400-300j,k*pi/4)/3.2e-4 for k in range(8)])
for k,v in out['light'].items(): print(k,v)
# ---- 5 時間の伸び: 共動の距離を閉じた積分で、2 つめの合図の着く時刻を割線で解く。窓と読みを振る
def b_num(K,a1,a2):
    H=.1; I=lambda x,y:simpson(lambda u:exp(-2*K*exp(-u))*exp(-u)/H,x,y,400) # int c dt/a (u=ln a)
    d=1e-4; s=I(log(a1),log(a2)); u0=log(a1)+d; lo=log(a2);hi=lo+50*d
    for _ in range(60):
        mid=(lo+hi)/2
        if I(u0,mid)<s: lo=mid
        else: hi=mid
    do=(lo-log(a2))/H; de=d/H; dab=do/de; clk=dab*exp(-K/a2+K/a1); return dab,clk
S=[]
for K in (KC,r0,.9575,.3):
    for a1,a2 in ((1,2),(2,4),(1,4),(1,1.5),(2,3),(1,1.0001),(3,4)):
        dab,clk=b_num(K,a1,a2); L=log(a2/a1); c12=2*K*(1/a1-1/a2); z3=L+c12/2
        S.append(dict(K=round(K,4),win=f'{a1}->{a2}',rho=round(c12/L,4),b_abs=round(log(dab)/L,3),b_scale=round(log(clk)/L,3),b_crest=round(log(clk)/log(clk),3),b_lnz_lnA_plus_dpsi=round(log(clk)/z3,3)))
        print(S[-1])
out['stretch']=S
print('sigma',(1.003-(1-r0/2))/hypot(.005,.010))
json.dump(out,open(sys.argv[1]+'/box_forms.json','w'),ensure_ascii=False,indent=1)
