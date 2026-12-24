# 走らせ方(公開の木の根から): RING_TABLE=<ring_dump.mjs の出力> python3 -B tests/repro/p4/ring-inverse-chain/g_lambda.py > tests/repro/p4/ring-inverse-chain/g_lambda.txt
# 直接 + 間接(混ぜ λ)を、実の銀河の大きさの環の器で。後ろの半分は、移動の分を 1/r² に替えた列
from ringlib import *
o=OUT;x=R[o];v=V[o];e=E[o];A_=np.arange(9);B_=np.arange(9,19);N=grid_N(.5);vn=np.sqrt(np.maximum(N,0));res={}
fobs=1-np.sqrt(vn2(.5)[o])/v
Ob=float(at(vn,[3.14])[0]/3.14);print('中心部の回転 Ω_b = v_N(3.14)/3.14 =',round(Ob,2),'km/s/kpc');print('逆算 f_A(10.04→44.08)',fobs[0].round(3),fobs[-1].round(3))
lams=[0,.25,.5,.75,1];bs=np.exp(np.linspace(math.log(100),math.log(.03),31))
def chi(z,k):d=at(z,x)[k]-v[k];return float((d*d/e[k]**2).mean()),round(float(np.sqrt((d*d).mean())),2),round(float(d.mean()),2)
print('列: 重み/式/自分の回り | λ ごと: f_A が 10→44 kpc で増える欄の数 / 解けた欄の数(留め β 31 点)・30→44 で増える数 | P(10〜24 で β と λ を合わせ、26〜44 を外す)')
for p in(1,2):
  g=gal('N0.5',p)
  for kind in('運ぶA','M','W1','L'):
    for sn,s in(('s0',0.),('sB',Ob)):
      line=[];best=(1e99,);full=(1e99,);tab={}
      for lam in lams:
        up=up2=nn=0;z=None;ex=None
        for b in bs:
          Ws=b*WREF[p]
          if kind=='運ぶA':
            z,rho=carry(g,Ws,vn,'H',lam,s);z=z if rho<.9999 else None
          else:z=field_forward(g,Ws,N,kind,'H',lam=lam,s=s,V0=z)[0]
          if z is None or not np.isfinite(z).all() or (z<=0).any():break
          f=1-vn/z;F=f[[19,29,39,59,87]];nn+=1;up+=F[4]>F[0];up2+=F[4]>F[3]
          c=chi(z,A_)[0]
          if c<best[0]:best=(c,lam,b,z)
          c2=chi(z,np.arange(19))[0]
          if c2<full[0]:full=(c2,lam,b,z)
          if ex is None and b<=1.:ex=[round(float(q),3) for q in F]
        tab[lam]=dict(up=int(up),up30_44=int(up2),n=nn,f_beta1=ex);line.append(f'λ{lam}: {up}/{nn}・{up2} β1 {ex}')
      c,lam,b,z=best;c3,l3,b3,z3=full;tag=f'p{p}/{kind}/{sn}'
      res[tag]=dict(tab={str(k):q for k,q in tab.items()},P=dict(lam=lam,beta=float(b),fit=chi(z,A_),pred=chi(z,B_)),S=dict(lam=l3,beta=float(b3),fit=chi(z3,np.arange(19))))
      print(tag,'\n   ','\n    '.join(line),'\n    P λ',lam,'β',round(float(b),3),'合わせ χ²/rms/偏り',np.round(chi(z,A_),2),'外',np.round(chi(z,B_),2),'| 19 点 λ',l3,'β',round(float(b3),3),np.round(chi(z3,np.arange(19)),2),flush=True)
# 天の川
print('--- 天の川(〔文献の値・原典は未照合〕の質量の型・R₀ 8.2 kpc・v₀ 230)');h={p:gal('MW1',p) for p in(1,2)};vm=np.array(DUMP['gal']['MW1']['vN']);Obm=float(at(vm,[3.14])[0]/3.14)
for p in(1,2):
  for kind in('運ぶA','M','L'):
    for sn,s in(('s0',0.),('sB',Obm)):
      for lam in(0,.5,1):
        z=None;hit=None;pr=None
        for b in np.exp(np.linspace(math.log(1000),math.log(.03),100)):
          Ws=b*WREF[p]
          if kind=='運ぶA':z,rho=carry(h[p],Ws,vm,'H',lam,s);z=z if rho<.9999 else None
          else:z=field_forward(h[p],Ws,vm**2,kind,'H',lam=lam,s=s,V0=z)[0]
          if z is None or not np.isfinite(z).all():break
          if at(z,[8.199])[0]>=230:f=1-vm/z;hit=(round(float(b),2),[round(float(q),3) for q in at(f,[5,8.2,15,25])],[round(float(q),1) for q in at(z,[5,8.2,15,25])]);break
        res[f'MW/p{p}/{kind}/{sn}/{lam}']=hit;print(f'p{p}',kind,sn,'λ',lam,'230 に要る β・f_A(5・8.2・15・25)・V',hit)
print('--- 移動の分だけを 1/r² に替える(NGC 3198・〈運ぶ〉読み A・Υ 0.5)。比 = V/v_N(10・15・20・30・44)')
g1,g2=gal('N0.5',1),gal('N0.5',2);vo=grid_vobs()
for b in(.3,1,3,10):
  for nm,z in(('アプリの形(移動だけ・1/r)',carry(g1,b*WREF[1],vn,None)[0]),('移動だけ・1/r²',carry(g2,b*WREF[2],vn,None)[0]),('(II) 移動+回転とも 1/r',carry(g1,b*WREF[1],vn,'O')[0]),('(I) とも 1/r²',carry(g2,b*WREF[2],vn,'O')[0])):
    res[f'移動の重み/{b}/{nm}']=five(z/vn);print('β',b,nm,five(z/vn))
  # 混ぜた形: 移動は 1/r²、回転(腕つき)は 1/r。分母はそれぞれの次元で。V = v + Σw2(V_j−V)/(W2) + Σw1 Ω_j×(x−x_j)/(W1)
  d1,d2=b*WREF[1]+g1['Wo'],b*WREF[2]+g2['Wo'];M=g2['mov']/d2[:,None]+g1['leverO']/d1[:,None];a=b*WREF[2]/d2
  rho=max(abs(np.linalg.eigvals(M)));z=np.linalg.solve(np.eye(NG)-M,a*vn);res[f'移動の重み/{b}/混ぜ']=dict(ratio=five(z/vn),rho=float(rho))
  om=7.3*RG;gate=np.abs((a*om+M@om)/om-1)[[19,39,87]] # 全体が剛体で回る時、V=v に戻るか
  gm=[np.abs((b*WREF[p]/(b*WREF[p]+g['Wo'])*om+((g['mov']+g['leverO'])@om)/(b*WREF[p]+g['Wo']))/om-1).max() for p,g in((1,g1),(2,g2))]
  print('β',b,'混ぜ(移動 1/r²・回転 1/r)',five(z/vn),'ρ',round(float(rho),2),'剛体の門(10・20・44 kpc で 0 に成るべき量)',gate.round(3),'| 揃えた形の門の最大',np.array(gm).round(4))
json.dump(res,open(os.path.join(HERE,'g_lambda.json'),'w'),ensure_ascii=False,indent=0,default=float)
