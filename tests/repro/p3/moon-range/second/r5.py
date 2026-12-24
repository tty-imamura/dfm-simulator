# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/second/r5.py > tests/repro/p3/moon-range/second/r5.txt
# 2 体。1.6 cm は GM が吸うか —— 自分の式(平面・線形の変分)
import numpy as np
c=299792.458;c2=c*c;mu=4.0350323550e5;a=381810.330647;e=.0549;D=86400.
et=4902.8/mu;et=et*(1-et);m1,m2=1-4902.8/mu,4902.8/mu
def F(y,q):
    # q=0 ニュートン+変分: y=[x,w | δDFM | δ1PN | 4 状態 | GM]
    Y=y.reshape(-1,4);x,w=Y[0,:2],Y[0,2:];r=np.hypot(*x);o=np.empty_like(Y);o[0]=np.r_[w,-mu*x/r**3]
    dx=Y[1:,:2];A=-mu*(dx/r**3-3*(dx@x)[:,None]*x/r**5);o[1:,:2]=Y[1:,2:];o[1:,2:]=A
    P=mu/r/c2
    o[1,:2]+=-10*P*w                          # 引きずり: 両方の体の分の和 10(ψ1+ψ2)
    f=4*P*(m1*m1+m2*m2)                        # 受け手: 月は地球の場・地球は月の場
    o[1,2:]+=mu*x/r**3*f
    v2=w@w;rd=x@w/r
    o[2,2:]+=-mu/r**3/c2*(((1+3*et)*v2-2*(2+et)*mu/r-1.5*et*rd**2)*x-2*(2-et)*(x@w)*w) # 1PN 相対(教科書の式)
    o[-1,2:]+=-mu*x/r**3
    return o.ravel()
n=np.sqrt(mu/a**3);Y=np.zeros((8,4));Y[0]=[a*(1-e),0,0,n*a*np.sqrt((1+e)/(1-e))]
for k in range(4):Y[3+k,k]=[1,1,1e-6,1e-6][k]
y=Y.ravel();h=D/8;out=[y]
for i in range(8*1200):
    k1=F(y,0);k2=F(y+h/2*k1,0);k3=F(y+h/2*k2,0);k4=F(y+h*k3,0);y=y+h/6*(k1+2*k2+2*k3+k4)
    if i%8==7:out.append(y)
Y=np.array(out).reshape(-1,8,4);x=Y[:,0,:2];u=x/np.hypot(x[:,0],x[:,1])[:,None]
R=(Y[:,1:,:2]*u[:,None]).sum(2)*1e6 # mm
d=R[:,0]-R[:,1]
for nm,I in(('GM 固定',[2,3,4,5]),('GM も',[2,3,4,5,6])):
    M=R[:,I];s=np.sqrt((M**2).mean(0));p=np.linalg.lstsq(M/s,d,rcond=1e-10)[0]/s;q=d-M@p;print(nm,'残り rms %.4f mm 最大 %.4f'%(np.sqrt((q**2).mean()),abs(q).max()),'GM の相対 %.3e'%(p[-1] if len(I)==5 else 0))
