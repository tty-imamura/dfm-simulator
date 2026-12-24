# 環の核の表(約 6.8 MB)は、この階に置いていない。先に作って、環境変数 RING_TABLE で渡す:
#   RING_TABLE=$(mktemp) && node tests/repro/p4/ring-inverse-chain/ring_dump.mjs paper/data/cluster-galaxy-observations.csv > $RING_TABLE && export RING_TABLE
from common import *
if not os.environ.get('RING_TABLE'):sys.exit('RING_TABLE が要る —— ring_dump.mjs で作る(ringlib.py の頭)')
DUMP=json.load(open(os.environ['RING_TABLE']));RG=np.array(DUMP['Ri']);LG=np.log(RG);NG=len(RG)
WREF={1:None,2:None}
def gal(name,p,ex='0.0001'):
  g=DUMP['gal'][name]['p'][f'{p}_{ex}'];return {k:np.array(z) for k,z in g.items()}
for p in(1,2):WREF[p]=gal('N0.5',p)['Wo'][19]   # 10 kpc の周りの重み
def grid_vobs():
  v=np.interp(RG,R,V);return v
def grid_N(y): # 公表の成分の v_N^2 を ln R の 3 次の補間で。44.08 より外は 1/R
  s=Spl(np.log(R),vn2(y));n=s(np.minimum(LG,math.log(R[-1])))[0];return np.where(RG>R[-1],n*R[-1]/RG,n)
def at(z,x):return Spl(LG,z)(np.log(x))[0]
def _dm():
  M=np.zeros((NG,NG));k=2
  for i in range(NG):
    a=max(0,i-k);b=min(NG-1,i+k);M[i,b]+=1/(LG[b]-LG[a]);M[i,a]-=1/(LG[b]-LG[a])
  return M
DM=_dm() # d/dlnR(中心差分・2 点おき で均す)
def dlnR(z):return DM@z
CF={'W1':.5,'L':1.,'B':0.}
def field_forward(g,Ws,N,fm,rot='O',lam=1.,s=0.,V0=None,it=60):
  """〈静止〉の列: U = Σw C/(Ws+Wo)、円は (V-U)(V-D)=N。連鎖つき(源の速さ = 解)。λ は直接(v_N)と間接(解)の混ぜ。ニュートン法"""
  den=Ws+g['Wo'];S=(g['mov']+g['lever'+rot])/den[:,None];Mv=g['mov']/den[:,None];vn=np.sqrt(np.maximum(N,0))
  Ud=(1-lam)*(Mv@vn+s*g['cenQ']/den)
  if fm=='M':T=RG[:,None]*g['ang'+rot]/den[:,None];dd=RG*(1-lam)*s*g['cenW']/den
  else:
    T=CF[fm]*(DM@S);dd=CF[fm]*(DM@Ud)
    if fm=='W1':T=T+.5*S;dd=dd+.5*Ud
  V_=vn.copy() if V0 is None else V0.copy()
  def F(V_):
    U=Ud+lam*(S@V_);d=dd+lam*(T@V_);q=np.sqrt((U-d)**2+4*N);return ((U+d)+q)/2-V_,U,d,q
  r,U,d,q=F(V_)
  for _ in range(it):
    pu=.5*(1+(U-d)/q);pd=.5*(1-(U-d)/q);J=lam*(pu[:,None]*S+pd[:,None]*T)-np.eye(NG)
    dx=np.linalg.solve(J,-r);t=1.
    while t>1e-4:
      Vn=V_+t*dx;rn=F(Vn)
      if np.isfinite(rn[0]).all() and np.abs(rn[0]).max()<np.abs(r).max():break
      t/=2
    else:return None,None
    V_=Vn;r,U,d,q=rn
    if np.abs(r).max()<1e-8:return V_,U
  return None,None
def field_static(g,Ws,Vs,N,fm,rot='O'): # 源の速さ = 与えた Vs(観測)—— 一度だけ
  den=Ws+g['Wo'];U=(g['mov']+g['lever'+rot])@Vs/den;d=RG*(g['ang'+rot]@Vs)/den if fm=='M' else D(fm,U,dlnR(U))
  return ((U+d)+np.sqrt((U-d)**2+4*N))/2,U
def carry(g,Ws,vn,rot='H',lam=1.,s=0.,kind='carry'):
  """〈運ぶ〉: V = a v + [(1-λ)(mov v + s 腕) + λ(mov V + lever V)]/(Ws+Wo)。kind='static' なら a=1"""
  den=Ws+g['Wo'];a=Ws/den if kind=='carry' else 1+0*den
  M=lam*(g['mov']+(g['lever'+rot] if rot else 0*g['mov']))/den[:,None];b=a*vn+(1-lam)*(g['mov']@vn+s*g['cenQ'])/den
  rho=max(abs(np.linalg.eigvals(M))) if lam>0 else 0.
  return np.linalg.solve(np.eye(NG)-M,b),float(rho)
T5=[10,15,20,30,44]
def five(z):return [round(float(q),4) for q in at(z,np.array(T5,float))]
