# 走らせ方(公開の木の根から): python3 -B tests/repro/p4/ring-inverse-chain/second/r5_const.py > tests/repro/p4/ring-inverse-chain/second/r5_const.txt
# 比べる基準: 一定の速さ 1 つを、内側の点で合わせて、外の 10 点を見る
from ringk import *
for lo in(10,8,5,1.2):
  s=(R>lo)&(R<25);c=np.average(V[s],weights=1/E[s]**2);d=c-V[R>25];print('一定の速さ: 合わせ',lo,'〜24 kpc 点',s.sum(),'値',c.round(2),'外の rms',np.sqrt((d**2).mean()).round(2),'合わせの rms',np.sqrt(((c-V[s])**2).mean()).round(2))
