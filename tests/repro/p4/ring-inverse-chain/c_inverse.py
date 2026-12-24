# 走らせ方(公開の木の根から): python3 -B tests/repro/p4/ring-inverse-chain/c_inverse.py > tests/repro/p4/ring-inverse-chain/c_inverse.txt
# (2) 逆算 f(R) 43 点と、(L)・(W1) の出発の値への依り。(3 の芯)逆回りの速さと動径の安定
from common import *
res={'rows':[]};N=vn2(.5);q=np.sqrt(N)/V;fA=1-q;fB=1-q*q
lo,hi=1-np.sqrt(vn2(.7))/V,1-np.sqrt(vn2(.3))/V
dfA=q*E/V # 速さの誤差(表の errV だけ)を 1 次で
for i in range(43):res['rows'].append(dict(R=float(R[i]),V=float(V[i]),e=float(E[i]),vN=round(float(np.sqrt(N[i])),2),fA=round(float(fA[i]),4),dfA=round(float(dfA[i]),4),fA_U07=round(float(lo[i]),4),fA_U03=round(float(hi[i]),4),fB=round(float(fB[i]),4),uA=round(float(V[i]-np.sqrt(N[i])),2)))
print('R   V   e   vN   fA ±   fA(Υ0.7) fA(Υ0.3) fB  u_A')
for r in res['rows']:print(*r.values())
print('fA in [0,1):',{y:int((((f:=1-np.sqrt(vn2(y))/V)>=0)&(f<1)).sum()) for y in(.3,.5,.7)})
o=OUT;print('outer 19 mean err of fA',dfA[o].min().round(4),dfA[o].max().round(4))
def integ(fm,R0,f0,mode='lin',R1=None,dV=None,y=.5):
  R1=R1 or R[-1];lR=np.log(R);VV=V+(0 if dV is None else dV);NN=vn2(y)
  if mode=='lin':v_=lambda t:np.interp(t,lR,VV);n_=lambda t:np.interp(t,lR,NN)
  else:
    sa,sb=Spl(lR,VV),Spl(lR,NN);v_=lambda t:float(sa(t)[0][0]);n_=lambda t:float(sb(t)[0][0])
  M=1500;s=np.linspace(math.log(R0),math.log(R1),M+1);h=s[1]-s[0];U=f0*v_(s[0]);path=[U]
  def g(t,U):
    w=v_(t)-U
    if w<=0:raise ValueError
    d=v_(t)-n_(t)/w;return d if fm=='L' else 2*d-U
  try:
    for t in s[:-1]:
      a=g(t,U);b=g(t+h/2,U+h/2*a);c=g(t+h/2,U+h/2*b);d=g(t+h,U+h*c);U+=h/6*(a+2*b+2*c+d);path.append(U)
  except ValueError:return None
  return s,np.array(path),np.array([v_(t) for t in s])
P=[12.05,16.07,20.05,24.03,30.08,36.12,44.08];res['start']=[]
print('\n出発の値への依り: 式・出発の半径・出発の f・補間 -> f at',P)
i=lambda x:int(np.argmin(abs(R-x)))
for fm in('L','W1'):
  for R0 in(1.28,2.89,5.15,10.04):
    for nm,f0 in(('0',0.),('f_A',fA[i(R0)]),('f_B',fB[i(R0)]))+((('0.9',.9),) if R0==10.04 else ()):
      for mode in(('lin','cub') if R0==10.04 else ('lin',)):
        z=integ(fm,R0,f0,mode)
        f=None if z is None else [round(float(a),3) for a in np.interp(np.log(P),z[0],z[1]/z[2])]
        res['start'].append(dict(form=fm,R0=R0,start=nm,f0=round(float(f0),4),interp=mode,f=f));print(fm,R0,nm,round(float(f0),4),mode,f)
# 観測の誤差を振る(出発 = f_A・100 組)
rng=np.random.default_rng(44)
for fm in('L','W1'):
  z=[]
  for _ in range(100):
    d=E*rng.standard_normal(43)*OUT;j=i(10.04);f0=1-math.sqrt(N[j])/(V[j]+d[j]);t=integ(fm,10.04,f0,'lin',dV=d)
    if t:z.append(t[1][-1]/t[2][-1])
  res[f'MC_{fm}']=[len(z),round(float(np.mean(z)),4),round(float(np.std(z)),4)];print('MC',fm,'f(44.08)',res[f'MC_{fm}'])
for fm in('L','W1'):
  for y in(.3,.7):
    f0=1-math.sqrt(vn2(y)[i(10.04)])/V[i(10.04)];t=integ(fm,10.04,f0,'lin',y=y);print(fm,'Υ',y,'f(44.08)',round(float(t[1][-1]/t[2][-1]),4))
# なめらかにした曲線の上で: 要る場・逆回りの速さ・動径の安定
x=R[OUT];X=np.log(x/20);pv=np.polyfit(X,V[OUT],3,w=1/E[OUT]);pn=np.polyfit(X,np.log(N[OUT]),4)
vs=lambda r:np.polyval(pv,np.log(r/20));ns=lambda r:np.exp(np.polyval(pn,np.log(r/20)))
print('なめらか: V の残り rms',np.sqrt(((vs(x)-V[OUT])**2).mean()).round(2),' v_N の残り rms',np.sqrt(((np.sqrt(ns(x))-np.sqrt(N[OUT]))**2).mean()).round(2))
rr=np.exp(np.linspace(math.log(10.04),math.log(44.08),2001));vv=vs(rr);nn=ns(rr);h=math.log(rr[1]/rr[0]);res['smooth']=[]
for fm in FORMS:
  if fm=='M':U=vv-np.sqrt(nn)
  elif fm=='B':U=vv-nn/vv
  else:
    U=[vv[0]-math.sqrt(nn[0])]
    for k in range(2000):
      g=lambda u,a,b:(a-b/(a-u)) if fm=='L' else 2*(a-b/(a-u))-u
      a=g(U[-1],vv[k],nn[k]);b=g(U[-1]+h*a,vv[k+1],nn[k+1]);U.append(U[-1]+h/2*(a+b))
    U=np.array(U)
  RU=np.gradient(U,h);d=D(fm,U,RU);w=vv-U
  # 小さなずれ: R''=F(R,w)、w は保存量に沿って動く。kappa^2 = -dF/dR
  slope={'M':0*U,'L':0*U,'W1':(RU-U)/2,'B':-U}[fm] # d(Rw)/dR
  dwdlnR=slope-w # R dw/dR
  F=lambda w,U,d,n:w*(w+U-d)-n
  T=np.gradient(U-d,h);dn=np.gradient(nn,h)
  k2=-(dwdlnR*(2*w+U-d)+w*T-dn)/vv**2 # R*dF/dR*... : F=T0/R・円で T0=0 なので R^2 dF/dR = R dT0/dR
  back=U+d-vv
  for r in(12,15,20,24.03,30.08,36,42):
    k=int(np.argmin(abs(rr-r)));res['smooth'].append(dict(form=fm,R=r,U=round(float(U[k]),1),f=round(float(U[k]/vv[k]),3),back=round(float(back[k]),1),kappa2=round(float(k2[k]),3)))
  print(fm,'min kappa2R2/V2 (11-42kpc)',k2[(rr>11)&(rr<42)].min().round(3),[ (z['R'],z['f'],z['back'],z['kappa2']) for z in res['smooth'] if z['form']==fm])
print('参考: 見える質量だけの κ²R²/v_N²',[(r,round(float(2+np.gradient(np.log(nn),h)[int(np.argmin(abs(rr-r)))]),2)) for r in(15,30,42)])
json.dump(res,open(os.path.join(HERE,'c_inverse.json'),'w'),ensure_ascii=False,indent=0)
