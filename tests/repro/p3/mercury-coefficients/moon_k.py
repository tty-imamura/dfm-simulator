# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/mercury-coefficients/moon_k.py rates > tests/repro/p3/mercury-coefficients/moon_rates.txt; python3 -B tests/repro/p3/mercury-coefficients/moon_k.py range 8 > tests/repro/p3/mercury-coefficients/moon_range.txt
# 月: 読みごとの、面と近点の余計な回り(37.2 年・一次)と、往復の残り(8 年・16 個を決め直し)。部品は moon-range の lib.py と rates37.py。横の moon_rates.json か moon_range.json を書き直す
import sys,os,ctypes,json
HD=os.path.dirname(os.path.abspath(__file__)); MR=os.path.join(HD,'../moon-range'); sys.path.insert(0,MR); os.environ['MOON_C']=os.path.join(HD,'moon9.c')
from lib import *
import re
L.setk.argtypes=[ctypes.c_double]*4
COL={'今 受け手':(1,10.,0,0,0,0),'零試験 今 = mode9':(9,10.,4,0,0,0),'K-a1 受け手':(9,4.5,-1.5,0,0,0),'K-a1 対称':(10,4.5,-1.5,0,0,0),'K-a2 受け手':(9,8/3,4,11/3,0,0),'K-a3 受け手':(9,10.,4,0,11,0),'K-a4':(9,4.,0,1,0,0),'K-b 今+κ':(1,10.,0,0,0,11/3),'K-b 今 対称+κ':(2,10.,0,0,0,11/3)}
o={}
if sys.argv[1]=='rates':
    src=open(os.path.join(MR,'rates37.py')).read()
    a=src.index('def el(S)');b=src.index('for m,q in(');pre=src[a:b];exec(pre)
    def one(m,q):
        p=p0.copy()
        for it in range(4):
            S=run(m,p[:12],p[12:],yrs,every=EV,st=True,epf=eps,q=q)[1];res=y-vec(S);c=np.linalg.lstsq(A/sc,res,rcond=None)[0]/sc
            if it<3:
                for j,k in enumerate(idx):p[k]+=c[j]*STEP[k]
        O1,P1,L1=el(S);return [slope(u-w_,EV)*MAS/eps for u,w_ in((O1,O),(P1,P))]
    o={};L.setk(4,0,0,0);z=one(3,10.);o['1PN']=z;print('1PN 交点 %.2f 近点 %.2f'%tuple(z),flush=True)
    for n,(m,q,c,mu,la,ka) in COL.items():
        if ka: continue
        L.setk(c,mu,la,0);d=one(m,q);o[n]=d;B_=q;M_=mu-la
        print('%-18s 足し 交点 %.2f 近点 %.2f | 1PN との差 %+.2f %+.2f | ÷19.2 %+.3f %+.3f | 閉じた式 (B+2μ)/6 = %.3f'%(n,*d,d[0]-z[0],d[1]-z[1],(d[0]-z[0])/19.2,(d[1]-z[1])/19.2,(B_+2*M_)/6),flush=True)
else:
    L.setk(4,0,0,0);yrs=float(sys.argv[2]);s,gm=base();J=jac(s,gm,yrs,1.0);y=run(3,s,gm,yrs,1.0)
    for n,(m,q,c,mu,la,ka) in COL.items():
        if '零' in n: continue
        for opt in (0,1):
            for free,bias in(('all',True),('sg',False)):
                L.setk(c,mu,la,ka);r_=fit(m,opt,yrs,1.0,free=free,J=J,bias=bias,q=q,data=y,iters=10);am,l=harm(r_['res'],1.0);top=sorted(am.items(),key=lambda z:-z[1])[:4]
                o[f'{n}/{"BE"[opt]}/{free}']=dict(rms=r_['rms'],hist=r_['hist'][-2:],top=top,dGM=[float(z) for z in r_['p'][12:]/gm-1]);print('%-16s 光%s %-4s 残り %.3f m'%(n,'BE'[opt],free,r_['rms']),' '.join('%s:%.3f'%z for z in top),'収束 %.1e'%(r_['hist'][-1]-r_['hist'][-3]),flush=True)
json.dump(o,open(os.path.join(HD,'moon_'+sys.argv[1]+'.json'),'w'),ensure_ascii=False,indent=1)
