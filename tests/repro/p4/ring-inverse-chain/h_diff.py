# 走らせ方(公開の木の根から・f_two.py の後): RING_TABLE=<ring_dump.mjs の出力> python3 -B tests/repro/p4/ring-inverse-chain/h_diff.py
# (3) 前向きと観測の差。式を先に置く:
#  ΔV(R)   = V_観測 − V_前向き
#  ΔM_球(R) = R (V_観測² − V_前向き²)/G            引きずりの場を忘れ、球のニュートンの重力に直した読み
#  ΔM_場(R) = R (N_要 − v_N²)/G                     引きずりの場 U, D を前向きの解のまま留め、その場の式の下で要る重力に直した読み
#     〈静止〉× 式: N_要 = (V_観測 − U)(V_観測 − D)   〈運ぶ〉読み A: N_要 = v_要², v_要 = [V_観測 − (引きずりの項)]/a
#     〈運ぶ〉× 式: N_要 = (V_観測 − U)(V_観測 − D)/a
#  比べる相手: 見える質量 M_見(R) = R v_N²/G(同じ球の読み)。どちらも円盤ではなく球に直した値で、U を留める(足した質量が場を変える分は入れない)
from ringlib import *
x=R[OUT];v=V[OUT];e=E[OUT];ids=[int(np.argmin(abs(x-q))) for q in(10,15,20,30,44)];res={}
def out(tag,z,Nneed,y,note=''):
  Vf=at(z,x) if len(z)==NG else z;n=vn2(y)[OUT];dV=v-Vf;Mv=x*n/G/1e10;ds=x*(v*v-Vf*Vf)/G/1e10;df=x*(Nneed-n)/G/1e10
  sg=x*2*v*e/G/1e10
  r=dict(Y=y,dV=dV.round(2).tolist(),dMsphere=ds.round(3).tolist(),dMfield=df.round(3).tolist(),Mvis=Mv.round(3).tolist(),sigM=sg.round(3).tolist(),rms=round(float(np.sqrt((dV**2).mean())),2),chi2n=round(float(((dV/e)**2).mean()),2),within2=int((abs(dV)<=2*e).sum()),note=note);res[tag]=r
  print(tag,note,'\n   ΔV',dV[ids].round(1),'rms',r['rms'],'χ²/点',r['chi2n'],'誤差の 2 倍の内',r['within2'],'/19\n   ΔM_球',ds[ids].round(2),'÷見える',(ds/Mv)[ids].round(2),'\n   ΔM_場',df[ids].round(2),'÷見える',(df/Mv)[ids].round(2),flush=True);return Vf
print('半径',x[ids],'kpc。質量は 1e10 太陽質量。M_見(Υ0.5)',(x*vn2(.5)[OUT]/G/1e10)[ids].round(2),'| 観測の誤差だけの σ_M(球)',(x*2*v*e/G/1e10)[ids].round(2))
cur={'R':x,'Vobs':v,'e':e}
def mix(y,p):
  if y==.5:return gal('N0.5',p)
  a,b=gal('N0.3',p),gal('N0.7',p);return {k:a[k]+(y-.3)/.4*(b[k]-a[k]) for k in a}
def static(tag,y,b,fm,rot,p,carryN=False):
  g=mix(y,p);N0=grid_N(y);Ws=b*WREF[p];a=Ws/(Ws+g['Wo']) if carryN else np.ones(NG);z=None
  for q in np.exp(np.linspace(math.log(max(300,3*b)),math.log(b),50)):
    aa=q*WREF[p]/(q*WREF[p]+g['Wo']) if carryN else 1.;z,U=field_forward(g,q*WREF[p],N0*aa,fm,rot,V0=z)
  den=Ws+g['Wo'];d=RG*(g['ang'+rot]@z)/den if fm=='M' else D(fm,U,dlnR(U))
  Uo,do,ao=at(U,x),at(d,x),at(a,x);assert abs((at(z,x)-Uo)*(at(z,x)-do)-ao*vn2(y)[OUT]).max()<120,abs((at(z,x)-Uo)*(at(z,x)-do)-ao*vn2(y)[OUT]).max()
  cur[tag]=out(tag,z,(v-Uo)*(v-do)/ao,y,f'Υ {y} β {b}')
def carr(tag,y,b,rot,p,Ws=None):
  g=mix(y,p);vn=np.sqrt(np.maximum(grid_N(y),0));Ws=Ws or b*WREF[p];z,_=carry(g,Ws,vn,rot);a=Ws/(Ws+g['Wo']);drag=z-a*vn
  vneed=(v-at(drag,x))/at(a,x);cur[tag]=out(tag,z,np.sign(vneed)*vneed**2,y,f'Υ {y} β {b} 要る v {vneed[ids].round(1)}')
cur['vis']=out('見える質量だけ',np.sqrt(vn2(.5)[OUT]),v*v,.5)
carr('アプリの形(1/r・移動だけ・運ぶ A・β1)',.5,1.,None,1)
carr('(I) 1/r²・公転の角速度・宇宙の留め U0.049c・運ぶ A',.5,.2266,'O',2,Ws=3.586e8)
for fm in FORMS:static(f'連鎖 1/r・公転・静止×{fm}(β を 10〜24 で合わせ)',.5,{'M':2.8827,'W1':2.2621,'L':1.8319,'B':1.4929}[fm],fm,'O',1)
F={t:{k[0]:q for k,q in r.items()} for t,r in json.load(open(os.path.join(HERE,'f_two.json'))).items() if '基準' not in t}
q=F['運ぶ×式/p1/O/M']['P'];static('連鎖 1/r・公転・運ぶ×M(Υ と β を 10〜24 で合わせ)',q['Y'],q['beta'],'M','O',1,True)
q=F['静止×式/p1/O/M']['P'];static('連鎖 1/r・公転・静止×M(Υ と β を 10〜24 で合わせ)',q['Y'],q['beta'],'M','O',1)
q=F['運ぶA/p1/O/A']['P'];carr('連鎖 1/r・公転・運ぶ A(Υ と β を 10〜24 で合わせ)',q['Y'],q['beta'],'O',1)
A9=np.arange(9)
for ff in('C1','FL'):
  for fm in('M','L'):
    f,st=FAM[ff];p,_=fit(f,st,fm,x[A9],v[A9],e[A9],vn2(.5)[OUT][A9])[:2];U,RU=f(p,x);d=D(fm,U,RU);cur[f'{ff}/{fm}']=out(f'置いた形 {ff}×{fm}(2 数を 10〜24 で合わせ)',Vcirc(fm,U,RU,vn2(.5)[OUT]),(v-U)*(v-d),.5,str(np.round(p,2)))
json.dump(dict(R=x.tolist(),V=v.tolist(),e=e.tolist(),cols=res,curves={k:np.asarray(z).round(2).tolist() for k,z in cur.items()}),open(os.path.join(HERE,'h_diff.json'),'w'),ensure_ascii=False,indent=0)
