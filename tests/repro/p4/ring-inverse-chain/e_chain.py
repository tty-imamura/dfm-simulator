# 走らせ方(公開の木の根から): RING_TABLE=<ring_dump.mjs の出力> python3 -B tests/repro/p4/ring-inverse-chain/e_chain.py
#   表を ring_dump.mjs … fine で作った時は e_chain_fine.json に書く(刻みを半分にした比べ)
# (1 の続き)連鎖つきの前向き(留め 1 つ・重み m/r)を、Υ・合わせた範囲・内側の点・〈運ぶ〉・天の川・刻みで試す
from scanlib import *
xi=R[3:24];vi=V[3:24];ei=E[3:24]  # 1.28〜9.04 kpc の 21 点(合わせていない)
def inner(z):d=at(z,xi)-vi;return dict(rms=round(float(np.sqrt((d**2).mean())),1),bias=round(float(d.mean()),1),chi2n=round(float(((d/ei)**2).mean()),1))
def stab(z,U,D_,fm,Ngr): # 場 U(R) を固定した時の、円の小さなずれ κ²R²/V²
  s=lambda q:dlnR(q);w=z-U;sl={'M':0*U,'L':0*U,'W1':(s(U)-U)/2,'B':-U}[fm];k=-((sl-w)*(2*w+U-D_)+w*s(U-D_)-s(Ngr))/z**2
  j=(RG>=10)&(RG<=42);return round(float(k[j].min()),3),round(float(RG[j][np.argmin(k[j])]),1)
out={}
print('--- 1. Υ を振る(重みと v_N の両方)・p1 —— 内側 9 点で留め 1 つを合わせ、外の 10 点を外す')
for y in(.3,.5,.7):
  g=gal(f'N{y}',1);Ny=grid_N(y)
  for rot in('O','H'):
    for fm in FORMS:
      tag=f'連鎖/Υ{y}/{rot}/{fm}';scan(tag,lambda b,z0:field_forward(g,b*WREF[1],Ny,fm,rot,V0=z0)[0])
      b=res[tag]['T2']['beta'];z=None;zz=None
      for q in np.exp(np.linspace(math.log(300),math.log(b),40)):z,U=field_forward(g,q*WREF[1],Ny,fm,rot,V0=z)
      den=b*WREF[1]+g['Wo'];d=RG*(g['ang'+rot]@z)/den if fm=='M' else D(fm,U,dlnR(U))
      ex=dict(inner=inner(z),kappa2min=stab(z,U,d,fm,Ny),f5=five(U/z),chi5=five(g['Wo']/den),Ws=b*WREF[1]);res[tag].update(ex);print('   内側 21 点(1.28〜9.04・外した)',ex)
      if y==.5: # 天の川: 同じ留め・規則 2 つ
        h=gal('MW1',1);Nm=np.array(DUMP['gal']['MW1']['vN'])**2;z=None
        for q in np.exp(np.linspace(math.log(3000),math.log(b),80)):
          z,U=field_forward(h,q*WREF[1],Nm,fm,rot,V0=z)
          if z is None:break
        r0=None if z is None else [round(float(q),1) for q in at(z,np.array([5.,8.199,15.,25.]))];res[tag]['MW_same']=r0
        # 230 km/s に要る留め
        z=None;last=None
        for q in np.exp(np.linspace(math.log(3000),math.log(.02),400)):
          z,U=field_forward(h,q*WREF[1],Nm,fm,rot,V0=z)
          if z is None:break
          if at(z,np.array([8.199]))[0]>230:last=(round(float(q),2),[round(float(a),1) for a in at(z,np.array([5.,8.199,15.,25.]))]);break
        res[tag]['MW_need']=last;print('   天の川: 同じ留めで V(5・8.2・15・25 kpc)',r0,'/230 に要る β と V',last)
print('--- 2. 〈運ぶ〉× 式: (V-U)(V-D)=aN・a=Ws/(Ws+Wo)〔置いた形〕')
for p in(1,2):
  g=gal('N0.5',p)
  for rot in('O','H'):
    for fm in FORMS:scan(f'運ぶ×式/p{p}/{rot}/{fm}',lambda b,z0:field_forward(g,b*WREF[p],N*(b*WREF[p]/(b*WREF[p]+g["Wo"])),fm,rot,V0=z0)[0])
json.dump(res,open(os.path.join(HERE,'e_chain_fine.json' if DUMP['fine'] else 'e_chain.json'),'w'),ensure_ascii=False,indent=0)
