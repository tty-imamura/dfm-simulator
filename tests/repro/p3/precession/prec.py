# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/precession/prec.py > tests/repro/p3/precession/prec.txt(横の prec.json も書き直す)。後ろに 3.5093e-3 prec_uranus を付けると、天王星の扁平率 J2 だけを替えた prec_uranus.json
# 歳差の率と向き。入力: omega_app.json(計算の核が数えた軸引きずり)と、天体の扁平率・慣性・自転・衛星の値(文献の値・原典は未照合)
import os; HERE=os.path.dirname(os.path.abspath(__file__))
import json,sys
import numpy as np
A=json.load(open(os.path.join(HERE,'omega_app.json'))); NAME=A['NAME']; L=np.array(A['L']); T=1e5; AS=np.degrees(1)*3600; YR=365.25*86400; CY=100*YR
c=np.cross; nn=np.linalg.norm; u=lambda a:a/nn(a)
ang=lambda a,b:float(np.degrees(np.arccos(np.clip(u(a)@u(b),-1,1))))
def az(p,s,sd): q=c(p,s); return float(q@sd/(q@q))    # 極 p のまわりの方位の率(反時計=公転順行を正)
st=np.array(A['none']['st']); s0=np.array(A['none']['s0']); sp=np.array(A['none']['sp'])
W={k:np.array(A[k]['W'])/T for k in ('none','main','prev','lam1')}; gal=W['main']-W['none']; galP=W['prev']-W['none']
out={'L':L.tolist(),'rows':[]}
gm=nn(gal[2]); out['Omega_gal_rad_s']=gm; out['gal_arcsec_cy']=gm*CY*AS
print('Omega_gal',gm,'rad/s =',gm*CY*AS,'arcsec/cy; 周期[年]',2*np.pi/gm/YR)
NINE=[0,1,2,3,5,6,11,13,14]
def orb(i):
    if i==0: return L
    x=st[i,:3]; v=st[i,3:6]
    host={6:[6,7,8,9,10],3:[3,4],11:[11,12],14:[14,15]}.get(i,[i]); m=st[host,6]
    x=(st[host,:3]*m[:,None]).sum(0)/m.sum()-st[0,:3]; v=(st[host,3:6]*m[:,None]).sum(0)/m.sum()-st[0,3:6]; return u(c(x,v))
print('局所 ÷(1/r^3)と、向き: ∠(局所, −太陽の自転)')
for i in NINE:
    sg=np.sign(sp[i]) or 1; s=sg*s0[i]; p=orb(i); r={'name':NAME[i],'ang_s_L':ang(s,L),'ang_s_p':ang(s,p),'ang_p_L':ang(p,L)}
    rr=nn(st[i,:3]-st[0,:3]); Ssun=np.sign(sp[0])*s0[0]
    if i: 
        d=u(st[i,:3]-st[0,:3]); r['loc_r3']=float(nn(W['none'][i])*rr**3); r['ang_loc_mSun']=ang(W['none'][i],-Ssun); r['ang_loc_dip']=ang(W['none'][i],3*(d@Ssun)*d-Ssun)
    for k,O in (('gal',gal[i]),('sun',W['none'][i]),('comp',W['main'][i]),('prevgal',galP[i]),('prevcomp',W['prev'][i])):
        sd=-c(O,s); r[k]={'Om_as_cy':float(nn(O)*CY*AS),'angL':ang(O,L) if nn(O) else None,'ang_s_Om':ang(s,O),'rateL_as_cy':az(L,s,sd)*CY*AS,'rateP_as_cy':az(p,s,sd)*CY*AS,'rateL_rel':az(L,s,sd)/gm,'rateP_rel':az(p,s,sd)/gm,
             'poleMotion_as_cy':float(nn(sd)*CY*AS),'aboutOwnAxis':'−Ω','senseVsSpin':'同' if (-O)@s>0 else '逆','senseVsOrbit':'同' if (-O)@p>0 else '逆'}
    out['rows'].append(r)
    if i: print(NAME[i],'r',round(rr,2),'loc*r3 %.4e'%r['loc_r3'],'ang(-Sun) %.2f'%r['ang_loc_mSun'],'ang(dipole) %.3f'%r['ang_loc_dip'])
for k in ('gal','sun','comp','prevgal','prevcomp'):
    print('==',k,' |Ω|[as/cy] ∠(Ω,L) ∠(σ,Ω) | 率/K (L まわり, 自分の公転極まわり) | −Ω の回り: 公転に / 自転に')
    for r in out['rows']:
        q=r[k]; print('%s\t%.3e\t%s\t%.2f\t%+.4f\t%+.4f\t%s\t%s'%(r['name'],q['Om_as_cy'],'%.2f'%q['angL'] if q['angL'] is not None else '-',q['ang_s_Om'],q['rateL_rel'],q['rateP_rel'],q['senseVsOrbit'],q['senseVsSpin']))
# ふつうの力学(値は、文献の値・原典は未照合)
R2=lambda *a: sum(m*(x**2) for m,x in a)/2
P=dict(金星=(4.404e-6,.337,2.9924e-7,224.701,.00677,0,0),地球=(1.08263e-3,.33070,7.292115e-5,365.256,.0167,0,0),火星=(1.9566e-3,.3644,7.08822e-5,686.98,.0934,0,0),
 木星=(1.4696e-2,.2640,1.75853e-4,4332.6,.0489,R2((4.70e-5,5.90),(2.53e-5,9.39),(7.80e-5,14.97),(5.67e-5,26.34)),0),
 土星=(1.6291e-2,.22,1.6378e-4,10759.2,.0565,R2((2.367e-4,20.27),(4.05e-6,8.745),(1.93e-6,6.26),(1.09e-6,4.89)),0),
 天王星=(float(sys.argv[1]) if len(sys.argv)>1 else 3.3434e-3,.225,1.01237e-4,30688.5,.0457,R2((4.06e-5,17.05),(3.54e-5,22.83),(1.47e-5,10.41),(1.44e-5,7.47)),0),
 海王星=(3.4084e-3,.23,1.08338e-4,60182.,.0113,0,0))
moon=dict(M=7.346e22,a=3.844e8,e=.0549,i=5.145); G=6.674e-11
out['newton']={}
print('== ふつうの力学(太陽トルク・衛星は母天体に固く付くとして J2+q)—— 自分の公転極まわり・公転順行が正 [″/世紀]')
nm={r['name']:r for r in out['rows']}
for k,(J2,C,s,Pd,e,q,_) in P.items():
    n=2*np.pi/(Pd*86400); ce=np.cos(np.radians(nm[k]['ang_s_p'])); a=-1.5*n*n/s*(J2+q)/C*ce*(1-e*e)**-1.5
    d={'sun_as_cy':-1.5*n*n/s*J2/C*ce*(1-e*e)**-1.5*CY*AS,'with_sat_as_cy':a*CY*AS,'eps':nm[k]['ang_s_p'],'q':q}
    if k=='地球': 
        H=J2/C; m=-1.5*G*moon['M']/moon['a']**3/s*H*ce*(1-moon['e']**2)**-1.5*(1-1.5*np.sin(np.radians(moon['i']))**2); d['moon_as_cy']=m*CY*AS; d['total']=d['sun_as_cy']+d['moon_as_cy']; a=d['total']/CY/AS
    d['over_gal']=a*CY*AS/(nm[k]['gal']['rateP_rel']*gm*CY*AS); out['newton'][k]=d; print(k,{x:float('%.5g'%y) for x,y in d.items()})
# 極の向きの推奨式(文献の値・原典は未照合)からの検算
rd=lambda a,d:np.array([np.cos(np.radians(a))*np.cos(np.radians(d)),np.sin(np.radians(a))*np.cos(np.radians(d)),np.sin(np.radians(d))])
e0=np.radians(23.43928); ecl=lambda v:np.array([v[0],v[1]*np.cos(e0)+v[2]*np.sin(e0),-v[1]*np.sin(e0)+v[2]*np.cos(e0)])
def polerate(p,a0,a1,d0,d1,flip):
    f=lambda t:flip*ecl(rd(a0+a1*t,d0+d1*t)); h=1e-3; return az(p,f(0),(f(h)-f(-h))/(2*h))*AS/100
i,O=np.radians(.77263783),np.radians(74.01692503); pU=np.array([np.sin(i)*np.sin(O),-np.sin(i)*np.cos(O),np.cos(i)])
pV=ecl(rd(278.007642,65.566999)); out['pole']={}
for nme,p,a in (('金星',pV,(272.7391,-0.08154,67.1510,-0.04739,-1)),('天王星',pU,(77.311864,.0001858313,15.171402,.0000182771,1))):
    x=(polerate(p,*a),polerate(L,*a)); f=a[4]*ecl(rd(a[0],a[2])); out['pole'][nme]=x+(ang(f,p),ang(f,L)); print('極の式',nme,'自分の公転極まわり %+.5f ″/年・L̂ まわり %+.5f ″/年・傾き %.4f / %.4f'%(x+(ang(f,p),ang(f,L))), '公転極の差(状態から/式)',round(ang(p,orb(2 if nme=='金星' else 13)),4))
json.dump(out,open(os.path.join(HERE,(sys.argv[2] if len(sys.argv)>2 else 'prec')+'.json'),'w'),ensure_ascii=False,indent=1)
