# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/precession/second/ring_formula.py > tests/repro/p3/precession/second/ring_formula.txt
# 源 1 つ・円運動の近似の式 f* = -H v/(2U) の数。0<f*<1 の半径の幅。
import numpy as np
M,R,s,G=56.834,60.3,.016528,6.674; r=np.arange(74.7,137,.05)
for n,q,p,B in (('share D0.1',3,1,.1),('share .3',3,1,.3),('share .03',3,1,.03),('share 1',3,1,1),('pull',3,2,3.24204e-5),('q2',2,1,.1),('q4',4,1,.1),('q3.5',3.5,1,.1)):
    K=M/(M+B*r**p);U=s*r*K*(R/(R+r))**q;v=np.sqrt(G*M/r);H=2-q*r/(R+r)-p*(1-K);f=-H*v/2/U;o=r[(f>0)&(f<1)];print(n,(round(o.min(),2),round(o.max(),2)) if len(o) else None)
