# 走らせ方(公開の木の根から): python3 -B tests/repro/p4/ring-inverse-chain/second/r2_inv.py > tests/repro/p4/ring-inverse-chain/second/r2_inv.txt
# 渦 1 つの場(2 分法)・遠くで平ら・逆算(L, W1)・逆回りの速さ・要る留め
from ringk import *
o=R>10;x=R[o];v=V[o];e=E[o]
def bis(f,a,b):
  fa=f(a)
  for _ in range(200):
    m=(a+b)/2;fm=f(m)
    if (fm>0)==(fa>0):a,fa=m,fm
    else:b=m
  return (a+b)/2
def VC(fm,U,P,N):
  D={'M':U,'W1':(U+P)/2,'L':P,'B':0*U}[fm];return (U+D)/2+np.sqrt((U-D)**2/4+N)
shape={'芯の渦':(lambda x,c:(x/(1+(x/c)**2),x*(1-(x/c)**2)/(1+(x/c)**2)**2)),'平ら':(lambda x,c:(x/np.hypot(x,c),x*c*c/np.hypot(x,c)**3))}
def amp(sh,fm,c,xi,vi,Ni): # 1 点を通る振幅(単調なので 2 分法)
  u,p=shape[sh](np.array([xi]),c);return bis(lambda a:VC(fm,a*u,a*p,np.array([Ni]))[0]-vi,0,2000)
print('T1 両端の 2 点')
N=N43(.5)[o]
for sh in shape:
  for fm in('M','W1','L','B'):
    g=lambda c:(lambda a:VC(fm,*(a*q for q in shape[sh](x[-1:],c)),N[-1:])[0]-v[-1])(amp(sh,fm,c,x[0],v[0],N[0]))
    cs=np.exp(np.linspace(0,math.log(300),60));gs=[g(c) for c in cs];roots=[bis(g,cs[i],cs[i+1]) for i in range(59) if (gs[i]>0)!=(gs[i+1]>0)]
    for c in roots:
      a=amp(sh,fm,c,x[0],v[0],N[0]);z=VC(fm,*(a*q for q in shape[sh](x,c)),N);d=(z-v)[1:-1];print(sh,fm,'c %.2f a %.2f'%(c,a),'rms %.2f'%np.sqrt((d**2).mean()),'V(30) %.2f'%z[11])
print('定数の速さ: T1 rms',np.sqrt(((np.average(v[[0,-1]],weights=1/e[[0,-1]]**2)-v[1:-1])**2).mean()).round(2),'T2 外',np.sqrt(((np.average(v[:9],weights=1/e[:9]**2)-v[9:])**2).mean()).round(2))
print('外の 10 点: 平均',v[9:].mean().round(2),'ばらつき',v[9:].std().round(2),'内の 9 点の平均',v[:9].mean().round(2))
print('逆算: 後退の陰的な積み(中点則・細かさ 40000)')
lr=np.log(R)
def back(fm,y,R0,f0):
  i=int(np.argmin(abs(R-R0)));M=40000;s=np.linspace(lr[i],lr[-1],M+1);h=s[1]-s[0];Vs=np.interp(s,lr,V);Ns=np.interp(s,lr,N43(y));U=f0*Vs[0];o={}
  g=lambda U,v,n:(v-n/(v-U)) if fm=='L' else (2*v-U-2*n/(v-U))
  for k in range(M):
    vm=(Vs[k]+Vs[k+1])/2;nm=(Ns[k]+Ns[k+1])/2;U1=U+h*g(U,Vs[k],Ns[k])
    for _ in range(3):U1=U+h*g((U+U1)/2,vm,nm)
    U=U1
    if U>=vm:return None
  return U/Vs[-1]
for fm in('L','W1'):
  for R0,f0 in((10.04,0),(10.04,.384),(10.04,.9),(1.28,0),(1.28,.4)):print(fm,R0,f0,back(fm,.5,R0,f0))
print('逆回りの速さ(生の表・なめらかにしない): M = V-2v_N・B = -N/V。Υ 0.3/0.5/0.7')
for r0 in(12.05,20.05,30.08,42.0):
  i=int(np.argmin(abs(R-r0)));print(R[i],'M',[round(float(V[i]-2*math.sqrt(N43(y)[i])),1) for y in(.3,.5,.7)],'B',[round(float(-N43(y)[i]/V[i]),1) for y in(.3,.5,.7)],'V の誤差',E[i])
i=int(np.argmin(abs(R-30.08)))
for r in(28,30,32):pass
print('M の生の 24〜36 kpc',[(round(float(R[k]),1),round(float(V[k]-2*math.sqrt(N43(.5)[k])),1)) for k in range(43) if 24<R[k]<37])
print('要る留め(源 = 観測・Υ・厚み h)');vo=np.interp(X,R,V);vo=np.where(X<R[0],V[0]*X/R[0],vo);W={1:3.081e9,2:1.582e9}
for p in(1,2):
  for h in(1e-4,.1,.3,.6):
    for y in(.3,.5,.7):
      if y!=.5 and h!=.3 and h!=1e-4:continue
      Wo,O,SH,TH=kern(SIG(y),p,h);S=at(X*(O@vo),x);w=at(Wo,x);vn=np.sqrt(N43(y)[o]);st=(S/(v-vn)-w)/W[p];A=(S-v*w)/(v-vn)/W[p]
      # 〈運ぶ〉×M: v-S/(s+w)=sqrt(s/(s+w)) vn
      C=[]
      for j in range(len(x)):
        f=lambda ls:v[j]-S[j]/(math.exp(ls)+w[j])-math.sqrt(math.exp(ls)/(math.exp(ls)+w[j]))*vn[j]
        L=np.linspace(math.log(1e-4*W[p]),math.log(1e3*W[p]),400);F=[f(l) for l in L];c=[bis(f,L[k],L[k+1]) for k in range(399) if (F[k]>0)!=(F[k+1]>0)];C.append(math.exp(c[-1])/W[p] if c else float('nan'))
      C=np.array(C);sl=lambda q:round(float(np.polyfit(np.log(x),np.log(q),1)[0]),2) if (q>0).all() else 'x'
      print(f'p{p} h{h} Υ{y}','静止M',st[[0,6,-1]].round(3),sl(st),'| 運ぶA',A[[0,6,-1]].round(3),sl(A),'| 運ぶM',C[[0,6,-1]].round(3),sl(C))
