# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/ep.py > tests/repro/p3/moon-range/ep.txt
# 太陽への落ち方の差: 係数(m ÷ 比)と、割る/割らない
from lib import *
import json
o={}
s,gm=base()
for yrs in (8,):
    J=jac(s,gm,yrs,1.0);y0=run(0,s,gm,yrs,opt=2);d=1e-10
    for free,bias in(('state',False),('sg',False),('all',True)):
        R_=fit(0,2,yrs,free=free,J=J,bias=bias,data=y0,xt=[0,0,d],iters=8);a,l=harm(R_['res'],1.0)
        # res = 相手 - 模型。朔望の振幅
        top=sorted(a.items(),key=lambda z:-z[1])[:3];o[f'coef_{free}']=a['D']/d;print('係数',free,'朔望の振幅/比 = %.4g m'%(a['D']/d),'rms/比 %.4g'%(R_['rms']/d),top,R_['hist'][-1])
        # 重心の状態と GM で吸う分を見る
G=6.6743e-11;c2=C*C;GME=GMEM-GMM;d=3.844e8
pE,pM=GME/c2/d,GMM/c2/d;print('月の所の地球の ψ %.4e 地球の所の月の ψ %.4e'%(pE,pM))
E={}
E['局所重力(受け手 n2)4(ψ_E@M−ψ_M@E)']=4*(pE-pM)
E['局所重力(対称 n4)同じ']=4*(pE-pM)
# 対称: 相手(太陽)側の項は共通
RE,RM,AUm=6.371e6,1.7374e6,1.496e11
E['もし自分の場も数えると(参考)4(GM_E/R_E−GM_M/R_M)/c²']=4*(GME/RE-GMM/RM)/c2
Yk=10/0.84311/c2 # × GM = R_d
for p in(1,2):
  for rule in('R_d','観測の半径'):
    for kf,kn in ((1.5 if p==1 else 3.0,'体積平均'),(1.0,'1倍')):
      ws=[]
      for g,rad in((GME,RE),(GMM,RM)):
        Lr=Yk*g if rule=='R_d' else rad;ws.append(kf*g/Lr**p)
      S=GMS/AUm**p
      for full in(0,1):
        chi=[(S+full*(o_/d**p))/(w+S+full*(o_/d**p)) for w,o_ in((ws[0],GMM),(ws[1],GME))]
        aE,aM=1-chi[0],1-chi[1];E[f'割る p{p} {rule} {kn} 分母={"自分+太陽+相手" if full else "自分+太陽"}']=2*(aE-aM)/(aE+aM)
E['割らない(分子の重みだけ・局所の因子なし)']=0.0
k=o['coef_state']
for a,b in E.items():print(f'{a:52} 差÷加速 {b:.3e}  ÷1.4e-13 = {abs(b)/1.4e-13:.3g}  朔望の振幅 {abs(b)*k:.3g} m')
json.dump(dict(coef=o,rows=E),open(os.path.join(HERE,'ep.json'),'w'),ensure_ascii=False,indent=1)
