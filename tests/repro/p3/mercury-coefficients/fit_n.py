# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/mercury-coefficients/fit_n.py > tests/repro/p3/mercury-coefficients/fit_n.txt
# 模擬の測距: 読み(係数・質量)ごとの残り。planet-table-range/rangefit3d.py の部品を使い、力の列と当て方を作り直す。
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(HERE,'../planet-table-range')); sys.argv=[sys.argv[0]]
import rangefit3d as R, numpy as np, json
# 列: 0-5 状態・6 GM(1e-9)・7 J2(1e-9)・8..11 Λ B μ ρ の 1 目盛り・12 空き
def force(x,v):
    r=np.linalg.norm(x,axis=1)[:,None];n=x/r;rd=(n*v).sum(1)[:,None];v2=(v*v).sum(1)[:,None];g=R.rg/r**2;s=(n@R.POLE)[:,None]
    return np.stack([-R.GM*n/r**2*1e-9,1e-9*(-1.5*R.GM*R.RS**2/r**4)*((1-5*s**2)*n+2*s*R.POLE),-g*n*R.GM/r,g*rd*v,-g*n*v2,-g*n*rd**2,0*n],2)
R.force=force; den=R.Dense(R.yr(1999.),R.yr(2021.2),0.25)
PN=np.array([-4,4,1,0.]);A3=['mer4y','ven','mars'];SH=np.array([2,-2,1,-3.])
PP={s:None for s in A3+['mer314']}
for s in PP:
    nm,t=R.sched(s);i=R.NM.index(nm);P,E,lg,Lx,el=R.partials(den,i,t);k=el>5;PP[s]=(nm,t[k],P[k],E[k],lg[k],Lx[k])
def fit(co,sets=A3,gm='one',xi=0.,free=(),pred=None):
    d=np.array(co)-PN; bod=['earth']+[PP[s][0] for s in sets]; ng={'fix':0,'one':1,'each':len(bod)}[gm]; nf=6*len(bod)
    def rows(ss):
        AA=[];Y=[];lab=[]
        for s in ss:
            nm,t,P,E,lg,Lx=PP[s];A=np.zeros((len(t),nf+ng+len(free)));A[:,:6]=E[:,:6];j=bod.index(nm);A[:,6*j:6*j+6]=P[:,:6]
            if gm=='one':A[:,nf]=P[:,6]+E[:,6]
            if gm=='each':A[:,nf]=E[:,6];A[:,nf+j]=P[:,6]
            for z,f in enumerate(free):
                if f=='J2':A[:,nf+ng+z]=-(P[:,7]+E[:,7])
                elif f=='kappa':A[:,nf+ng+z]=-Lx        # 動径へ +κ rg(軌道と光を同じにずらすのと同じ)
                elif f=='kpl':A[:,nf+ng+z]=-Lx
                else:
                    w=np.array(f);A[:,nf+ng+z]=-((P+E)[:,8:12]@w)
            AA.append(A);Y.append((P+E)[:,8:12]@d+xi*Lx);lab+=[s]*len(t)
        return np.vstack(AA),np.concatenate(Y),np.array(lab)
    A,y,lab=rows(sets);sc=np.linalg.norm(A,axis=0);sc[sc==0]=1
    x=np.linalg.lstsq(A/sc,y,rcond=1e-11)[0]/sc;r=y-A@x
    o=dict(rms=1e3*np.sqrt((r**2).mean()),max=1e3*abs(r).max(),per={s:1e3*np.sqrt((r[lab==s]**2).mean()) for s in sets},free=[float(z) for z in x[nf+ng:]],dlnGM=[-float(z)*1e-9 for z in x[nf:nf+ng]])
    return o
out={}
def show(tag,*a,**k):
    o=fit(*a,**k);out[tag]=o;print('%-44s 全体 %8.2f m 最大 %8.1f |'%(tag,o['rms'],o['max']),' '.join('%s %.1f'%(s,v) for s,v in o['per'].items()),'| 自由',['%.5g'%z for z in o['free']],'dGM/GM',['%.3g'%z for z in o['dlnGM']],flush=True)
NOW=(-14,10,0,0)
CO={'K0 今':NOW,'K-a1 (-3,9/2,0)':(-3,4.5,0,0),'K-a2 (-20/3,8/3,11/3)':(-20/3,8/3,11/3,0),'K-a3 (8,10,-11)':(8,10,-11,0),'K-a4 1PN':(-4,4,1,0)}

print('== 近点の比 1 を保ったまま(q = 6+C・C = 2n)、局所重力の次数 n を替えた時: κ = 1+4n/3')
for n in(2,1,0,-.75):
    C=2*n;q=6+C;show('n=%g q=%g κ=%.4f Δa %.3f km'%(n,q,1+4*n/3,-(1+4*n/3)*R.rg),(-(q+C),q,0,0))
print('== 合わせに使わなかった惑星での残り: κ・λ=11/3・11 を固定(1PN との差から出した数)'); 
for s in A3: show('K-a3 '+s,CO['K-a3 (8,10,-11)'],sets=[s]);show('K-a1 '+s,CO['K-a1 (-3,9/2,0)'],sets=[s]);show('K0 '+s,NOW,sets=[s])
print('外合の往復の差 us %.3f・rg km %.6f・11/3 rg %.5f・14/3 rg %.5f'%(4*11/3*R.rg/299792.458*1e6,R.rg,11/3*R.rg,14/3*R.rg))
