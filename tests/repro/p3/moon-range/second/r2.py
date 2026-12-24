# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/second/r2.py y8 <r1.py が書いた階> > tests/repro/p3/moon-range/second/r2_8.txt
# r1 の道から、往復の距離の残り(線形の決め直し)と、原因の分け
import numpy as np,os,sys
T=sys.argv[1]
Z=np.load(os.path.join(sys.argv[2],T+'.npz'));Y=Z['Y'];MN=list(Z['MN']);nM=len(MN);t=np.arange(len(Y))*1.
c=299792.458;x=Y[:,0,2]-Y[:,0,1];d=np.linalg.norm(x,axis=1);n=x/d[:,None]
D={m:((Y[:,1+k,2]-Y[:,1+k,1])*n).sum(1)*1e3 for k,m in enumerate(MN)} # m
VE=Y[:,0,4]-Y[:,0,3];LE=-d*(n*VE).sum(1)**2/2/c**2*1e3 # 光E − 光B
P=np.array([((Y[:,1+nM+k,2]-Y[:,1+nM+k,1])*n).sum(1)*1e3 for k in range(15)]).T
P=np.hstack([P,np.ones((len(t),1))])
SIG=np.array([1e6/1e6]*3+[.2/.1]*3+[1e5/1e4]*3+[.2/.01]*3+[1.,1.,1.,1e9]);SIG=np.array([1e3/1e3*1.]*3+[2.]*3+[10.]*3+[20.]*3+[1e-6*1e0]*3+[1e9])
SIG[:12]=[1e3/1e3]*3+[0.2e-3/1e-4]*3+[100/10]*3+[.2e-3/1e-5]*3 # 歯止め: 重心 1000 km・0.2 m/s・月 100 km・0.2 m/s
SIG[12:15]=[1e-6,1e-5,1.2e-5*(4.03e5/4.9e3)] # 太陽 1e-6・地球と月 1e-5・月 1e-3 の相対
rate=dict(D=12.19074912,lp=.98560028,l=13.06499295,F=13.2293502);A={'D':(1,0,0,0),'2D':(2,0,0,0),'年':(0,1,0,0),'2D-l\'':(2,-1,0,0),"l-l'":(0,-1,1,0),"l+l'":(0,1,1,0),'l':(0,0,1,0),'2l':(0,0,2,0),'2D-l':(2,0,-1,0),'2F-l':(0,0,-1,2),"D+l'":(1,1,0,0),"D-l'":(1,-1,0,0),"2D+l":(2,0,1,0),"2l'":(0,2,0,0),'D-l':(1,0,-1,0),'D+l':(1,0,1,0)}
H=[np.ones_like(t),t]
for q in A.values():
    w=np.radians(sum(a*b for a,b in zip(q,rate.values())));H+=[np.cos(w*t),np.sin(w*t)]
H=np.array(H).T
def fit(y,idx,lam=1e-3):
    M=P[:,idx];R=np.diag(lam*np.sqrt(len(t))/SIG[idx]);BB=np.vstack([M,R]);s=np.sqrt((BB**2).sum(0))
    p=np.linalg.lstsq(BB/s,np.r_[y,np.zeros(len(idx))],rcond=1e-15)[0]/s;r=y-M@p;h=np.linalg.lstsq(H,r,rcond=None)[0]
    am=sorted(((k,np.hypot(h[2+2*i],h[3+2*i])) for i,k in enumerate(A)),key=lambda z:-z[1]);return np.sqrt((r**2).mean()),am,p
S16=list(range(16));S13=list(range(12))+[13];S7=list(range(6,12))+[13]
g=lambda *k:sum(D[a] for a in k)
rec=g('dragS','dragEM','locS','locEM');sym=rec+D['symX'];M=D['1PN'];L=LE
def show(name,y):
    o=[]
    for I in(S16,S13):
        r,a,p=fit(y,I);o.append('%.3f ['%r+' '.join('%s %.2f'%z for z in a[:4])+']')
    r16=fit(y,S16);print(f'{name:34}',' | 13: '.join(o),'| 月のGM %.1e'%r16[2][14] if 0 else '',flush=True)
if __name__=='__main__':
    print(T,'残り m: 16 個 | 13 個')
    for nm,y in(('受け手 光B',rec-M),('受け手 光E',rec-M+L),('対称 光B',sym-M),('対称 光E',sym-M+L),('引きずりだけ 光B',g('dragS','dragEM')-M),('局所だけ 光B',g('locS','locEM')-M),('ニュートン 光B',-M),('ニュートン 光E',-M+L)):show(nm,y)
    print('-- 1 つの項だけ(1PN を引かない)')
    for k in MN:show(k,D[k])
    show('光E−光B だけ',L)
    print('-- 原因を外す(受け手 光B から)')
    show('回り 15.7 を戻す',rec-M-D['rot']);show('互いの場の局所(落ち方の差)を外す',rec-M-D['locEM']);show('両方外す',rec-M-D['locEM']-D['rot']);show('太陽の引きずりの ψ を一定に',rec-M-D['dragS']+D['dragS0']);show('相対の速さだけ縮める分を外す',rec-M-D['scale']);show('同 + 互いの場を外す',rec-M-D['scale']-D['locEM'])
    show('太陽の引きずり: 時と共に変わる分だけ',D['dragT']);show('太陽の引きずり: 傾き(回り)だけ',D['dragG']);show('受け手から 時の分を外す',rec-M-D['dragT']);show('受け手から 傾きの分を外す',rec-M-D['dragG']);show('同・光E 時の分を外す',rec-M+L-D['dragT'])
    r,a,p=fit(D['EP'],S7[:-1]);print('EP 1e-10 → 朔望 %.4f m(月の状態だけ)→ 差1あたり %.3e'%(dict(a)['D'],dict(a)['D']/1e-10))
