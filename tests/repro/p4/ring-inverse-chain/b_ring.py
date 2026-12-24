# 走らせ方(公開の木の根から): RING_TABLE=<ring_dump.mjs の出力> python3 -B tests/repro/p4/ring-inverse-chain/b_ring.py > tests/repro/p4/ring-inverse-chain/b_ring.txt
# (1 の続き)源が広がった円盤の場(環の器)× 式 4 —— 合わせる数は留め 1 つ
from scanlib import *
print('照らし: W_o(10 kpc)',WREF,'(前の版の走りの記録 3.0807e9・1.5823e9)')
g=gal('N0.5',2);Wbg=3.586e8;z,_=carry(g,Wbg,np.array(DUMP['gal']['N0.5']['vN']),'O');print('照らし: (I)U0.049c F2 運ぶ f',five(1-np.array(DUMP['gal']['N0.5']['vN'])/z),'(前の版の走りの記録 0.264/0.329/0.348/0.330/0.288)')
for p in(1,2):
  g=gal('N0.5',p);w=WREF[p]
  for rot in('O','H'):
    for fm in FORMS:
      scan(f'源=観測/p{p}/{rot}/{fm}',lambda b,z0:field_static(g,b*w,vo,N,fm,rot)[0])
      scan(f'連鎖/p{p}/{rot}/{fm}',lambda b,z0:field_forward(g,b*w,N,fm,rot,V0=z0)[0])
    scan(f'連鎖/p{p}/{rot}/運ぶA',lambda b,z0:(lambda z:z[0] if z[1]<.9999 else None)(carry(g,b*w,vn,rot)))
  scan(f'連鎖/p{p}/移動だけ/運ぶA',lambda b,z0:(lambda z:z[0] if z[1]<.9999 else None)(carry(g,b*w,vn,None)))
  scan(f'連鎖/p{p}/移動だけ/静止A',lambda b,z0:(lambda z:z[0] if z[1]<.9999 else None)(carry(g,b*w,vn,None,kind='static')))
# 除く半径への依り(〈静止〉の場の形は、近い源の重みに依る)
for p in(1,2):
  for ex in('0.0001','0.001','0.01'):
    g=gal('N0.5',p,ex);w=WREF[p];scan(f'除く半径{ex}/p{p}/O/M',lambda b,z0:field_static(g,b*w,vo,N,'M','O')[0])
json.dump(res,open(os.path.join(HERE,'b_ring.json'),'w'),ensure_ascii=False,indent=0)
