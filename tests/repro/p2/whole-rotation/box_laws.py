# 箱の則(局所光速 c/c0 = f(a) の形 7 つ)から: 2 つの膨張率の比 ρ・係数 K と読む a・観測の組との差・時間の伸びの冪 b・天体が 1 つの時の源の分け前・重みの冪 1 と 2 の比べ → box_laws.json
# 仮定の計算の記録。膨張率と b の観測の値は、文献の値・原典は未照合。箱の中で 3 つの K は、比に合わせて選んだ数。
# 宇宙全体を回した時の恒等式は、標準の形の記録 wholerot-w373a を見る(ここには書かない)。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p2/whole-rotation/box_laws.py <出力の階>
import json,sys
from math import *
out={}
KC=2/3*log(4)
# 則: c_loc/c0 = f(a)。波長 w は保たれると置く。R(a)=f(1)/f(a)。rho = -dlnR/dlna = dlnf/dlna
laws={
 'E1 exp, box~1/a (今の則)':lambda a,K:exp(-2*K/a),
 'E2 exp, box~1/a^2':lambda a,K:exp(-2*K/a**2),
 'E05 exp, box~1/sqrt a':lambda a,K:exp(-2*K/sqrt(a)),
 'I1 1/(1+2psi)':lambda a,K:1/(1+2*K/a),
 'I2 1/(1+psi)^2':lambda a,K:1/(1+K/a)**2,
 'P 反比例 (箱だけ) c~a':lambda a,K:a,
 'P05 c~sqrt a':lambda a,K:sqrt(a)}
def rho(f,K,a,b): return log(f(b,K)/f(a,K))/log(b/a)
def inst(f,K,a): h=1e-5; return rho(f,K,a*(1-h),a*(1+h))
def solve(g,lo=1e-9,hi=200):
    if g(lo)*g(hi)>0: return None
    for _ in range(300):
        m=(lo+hi)/2
        if g(lo)*g(m)<=0: hi=m
        else: lo=m
    return m
W=((1,2),(2,4),(1,4))
T=[]
for n,f in laws.items():
    free=n.startswith('P')
    for lab,g in (('K=(2/3)ln4 固定',None),('1→4 が 1 に成る K',lambda K:rho(f,K,1,4)-1),('a=2 の瞬間が 0.922782 に成る K',lambda K:inst(f,K,2)-67.4/73.04)):
        if free and g is not None: continue
        K=KC if g is None else solve(g)
        if K is None: T.append(dict(law=n,how=lab,K=None)); continue
        T.append(dict(law=n,how=lab,K=None if free else round(K,6),w12=round(rho(f,K,1,2),4),w24=round(rho(f,K,2,4),4),w14=round(rho(f,K,1,4),4),inst2=round(inst(f,K,2),6)))
out['laws']=T
print('--- 則の表'); [print(t) for t in T]
# 0.924 の出どころ: 条件〈a=A で R=1/A〉→ K = lnA/(2(1-1/A))。a で読む瞬間の比 = 2K/a
print('--- 条件 A と、読む a'); S=[]
for A in (2,3,4,5,9):
    K=log(A)/(2*(1-1/A)); S.append(dict(A=A,K=round(K,6),read={str(round(a,4)):round(2*K/a,6) for a in (1,sqrt(A),2,3,A)},identity_sqrtA=round((log(A)/2)/sinh(log(A)/2),6)))
    print(S[-1])
out['calib']=S
# 2 つの H0
P=(67.4,.5); pairs=[('73.04 (Riess2022)',73.04,1.04),('73.17',73.17,.86),('73.49',73.49,.93),('70.39 (CCHP2024 1.22,1.33,0.70 の二乗和)',70.39,sqrt(1.22**2+1.33**2+.70**2)),('69.96 (公開の原稿の字 1.05,1.12)',69.96,hypot(1.05,1.12))]
H=[]
for n,h,s in pairs:
    r=P[0]/h; sr=r*hypot(P[1]/P[0],s/h)
    A=solve(lambda A:(log(A)/2)/sinh(log(A)/2)-r,1.0001,1000)
    H.append(dict(pair=n,sigma=round(s,3),ratio=round(r,6),err=round(sr,4),sep_sigma=round((h-P[0])/hypot(P[1],s),2),K_needed_at_a2=round(r,4),diff_from_0p9242_in_sigma=round((KC-r)/sr,2),w12=round(2*r*(1-.5)/log(2),4),w24=round(2*r*(.25)/log(2),4),w14=round(2*r*.75/log(4),4),A_if_read_at_sqrtA=round(A,3)))
    print(H[-1])
r2=67.36/73.04; print('67.36/73.04',r2); out['H0']=H; out['r_6736']=r2
# 時間の伸び: 共動の源と受け手の間を、箱の光 dr/dt=Hr+c_loc(a) が運ぶ → int c dt/a が 2 つの合図で同じ → dto/dte=(ao/ae)(ce/co)
# 絶対時間 b_abs = 1-rho・共動の時計(dtau=e^-psi dt, c=c0 e^-2psi)b_clk = 1-rho/2
print('--- 時間の伸び b'); B=[]
for K in (0,.001,.01,.0227,.3,.922782,KC,1.5):
    f=laws['E1 exp, box~1/a (今の則)']; row=dict(K=round(K,6))
    for a,b in W:
        q=rho(f,K,a,b); z=b/a-1; clk=(b/a)*exp(-K*(1/a-1/b)); row[f'{a}->{b}']=dict(rho=round(q,4),b_abs=round(1-q,4),b_clk=round(1-q/2,4),chk=round(log(clk)/log(b/a),4))
    B.append(row); print(row)
out['stretch']=B
bo,sb=1.003,hypot(.005,.010)
out['b_obs']=dict(b=bo,s=sb,rho_from_b=2*(1-bo),s_rho=2*sb,dev_sigma_at_rho_0p9228=(bo-(1-.922782/2))/sb,two_sigma_upper_rho=2*(1-bo)+4*sb)
print(out['b_obs'])
# 天体 1 つ
print('--- 天体 1 つ: 源の分け前 W/(Wself+W)、W=M/(r^2+e^2)、M=1,eps=1; 受け手 m'); O=[]
for m in (0,1e-6,1e-3,1):
    row=dict(m=m,**{f'r={r}':(1/(r*r+1))/((m)+1/(r*r+1)) for r in (1,10,100,1e4,1e8)}); O.append(row); print({k:(float(f'{v:.6g}')) for k,v in row.items()})
out['onebody']=O
# 重み m/r と m/r^2: 自分の長さ L、質量の比 q=M/m、x=r/L
print('--- 重みの比'); R=[]
for q in (1,10,1000):
    for x in (1,2,10,100,1000):
        s1=(q/x)/(1+q/x); s2=(q/x**2)/(1+q/x**2); R.append(dict(q=q,x=x,share_1=s1,share_2=s2,ratio=s1/s2,rot1=x*s1,rot2=x*s2)); print({k:float(f'{v:.5g}') for k,v in R[-1].items()})
out['weights']=R
json.dump(out,open(sys.argv[1]+'/box_laws.json','w'),ensure_ascii=False,indent=1)
