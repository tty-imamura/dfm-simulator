# 走らせ方(公開の木の根から): python3 -B tests/repro/p4/ring-inverse-chain/second/r4.py > tests/repro/p4/ring-inverse-chain/second/r4.txt
# アプリの今の形(移動だけ・m/r)を自分の核で・要る留め ÷ 周りの重み・4 つの式を外の 10 点の〈一定の速さ〉と比べる・混ぜの列の剛体の門
from ringk import *
def movk(sig,p,h):
  M=np.zeros((n,n));L=np.zeros((n,n));Wo=np.zeros(n)
  for i,r in enumerate(X):
    for sgn,Ln in((-1,r),(1,RM-r)):
      if Ln<=1e-9:continue
      tm=math.asinh(Ln/h);t=(gx+1)*tm/2;x=r+sgn*h*np.sinh(t);w=gw*tm/2*h*np.cosh(t);k=x>1e-9;x,w=x[k],w[k];A=r*r+x*x+h*h;B=2*r*x
      if p==2:I0=2*math.pi/np.sqrt((A-B)*(A+B));I1=(A*I0-2*math.pi)/B
      else:K,Ee=KE(2*B/(A+B));q=np.sqrt(A+B);I0=4*K/q;I1=(A*I0-4*q*Ee)/B
      m=sig(x)*x*w;P=interpM(x);Wo[i]+=(m*I0).sum();M[i]+=(m*I1)@P;L[i]+=(m*(r*I0-x*I1)/x)@P
  return Wo,M,L
W={1:3.081e9,2:1.582e9};vn=np.sqrt(np.maximum(Nx(.5),0));A={p:movk(SIG(.5),p,1e-4) for p in(1,2)}
o=R>10;x=R[o];v=V[o];n5=N43(.5)[o];ii=[0,6,11,18]
def go(p,b,lev,Ws=None):
  Wo,M,L=A[p];s=Ws or b*W[p];d=(s+Wo)[:,None];S=(M+(L if lev else 0))/d;return np.linalg.solve(np.eye(n)-S,s/(s+Wo)*vn)
for nm,z in(('アプリ m/r 移動だけ β1',go(1,1,0)),('m/r² 移動だけ β1',go(2,1,0)),('m/r 移動+回転 β1',go(1,1,1)),('m/r² 移動+回転 β1',go(2,1,1)),('m/r² 移動+回転 宇宙の留め 3.586e8',go(2,0,1,3.586e8))):
  q=at(z,x);print(nm,'V/v_N(10,20,30,44)',[round(float(at(z,k)/at(vn,k)),3) for k in(10,20,30,44)],'ΔV',(v-q)[ii].round(1),'ΔM/見える',((v**2-q**2)/n5)[ii].round(2),'rms',round(float(np.sqrt(((v-q)**2).mean())),1))
for b in(1,3):
  d1=b*W[1]+A[1][0];d2=b*W[2]+A[2][0];M=A[2][1]/d2[:,None]+A[1][2]/d1[:,None];a=b*W[2]/d2;om=7.3*X;g=(a*om+M@om)/om-1
  print('混ぜ β',b,'V/v_N',[round(float(at(np.linalg.solve(np.eye(n)-M,a*vn),k)/at(vn,k)),3) for k in(10,20,30,44)],'門',[round(float(at(g,k)),3) for k in(10,20,44)],'ρ',round(float(max(abs(np.linalg.eigvals(M)))),2))
print('要る留め ÷ 周りの重み(Υ 0.5・源 = 観測・h 1e-4/0.3)');vo=np.where(X<R[0],V[0]*X/R[0],np.interp(X,R,V))
for p in(1,2):
  for h in(1e-4,.3):
    Wo,O,_,_=kern(SIG(.5),p,h);w=at(Wo,x);S=at(X*(O@vo),x);vv=np.sqrt(n5);st=(S/(v-vv)-w);ca=(S-v*w)/(v-vv)
    print('p',p,'h',h,'静止M W_s/W_o',(st/w)[ii].round(2),'運ぶA',(ca/w)[ii].round(2),'W_o の冪',np.polyfit(np.log(x),np.log(w),1)[0].round(2))
