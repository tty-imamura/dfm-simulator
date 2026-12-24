# 渦の無い動き(重み 1/r)の、地表の近くの u(方向 e1・e2・星の向き)と、時間の微分 → 画面(curl_free_flow.txt)
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/residual-speed/curl_free_flow.py
from main import *
E,V=orbit(np.array([.75*YR]))
for f in (1,1.5,3,10,100,1000,1e4,1e5):
    s=stars['plane'];e1,e2=basis(s); n=.5*s+.866*e1
    X=E+R*f*1.0001*n[None]; m=Mod('B',n=1,kind='p'); u=m.u(X,E,V)[0]; dt=1.; E2,V2=orbit(np.array([.75*YR+dt])); du=(m.u(X,E2,V2)[0]-u)/dt
    h=1e-4*R*f; J=np.array([(m.u(X+h*np.eye(3)[j],E,V)[0]-m.u(X-h*np.eye(3)[j],E,V)[0])/(2*h) for j in range(3)]).T
    print(f, 'u(e1,e2,s)',(u@np.array([e1,e2,s]).T).round(2),'curl',np.linalg.norm([J[2,1]-J[1,2],J[0,2]-J[2,0],J[1,0]-J[0,1]]),'|J|',np.abs(J).max(),'du/dt·r/c',np.linalg.norm(du)*R*f/c)
