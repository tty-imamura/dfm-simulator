# (1) 平均から渦だけ抜く(対称な射影): 中心で V/3 か。(2) 回る空間(u=Ω×r)の中の、光の向きの回り
# → forms.json。走らせ方(公開の木の根から): python3 -B tests/repro/p1/telescope-image/forms.py <出力の階>
import numpy as np, json, sys
n=128; L=24.; x=(np.arange(n)-n/2)*L/n; X,Y,Z=np.meshgrid(x,x,x,indexing='ij'); r2=X*X+Y*Y+Z*Z
out={}
for nm,ch in (('球の境を滑らかに(半径 2)',.5*(1-np.tanh((np.sqrt(r2)-2)/.4))),('ガウス',np.exp(-r2/4))):
    k=2*np.pi*np.fft.fftfreq(n,L/n); KX,KY,KZ=np.meshgrid(k,k,k,indexing='ij'); K2=KX**2+KY**2+KZ**2; K2[0,0,0]=1
    F=np.fft.fftn(ch); u=np.fft.ifftn(KX*KX/K2*F).real; out['射影の中心 '+nm]=float(u[n//2,n//2,n//2])
Om=np.array([0,0,1.]); k=np.array([1.,0,0]); J=np.array([np.cross(Om,e) for e in np.eye(3)])  # J[i]=∂_i u
P=lambda v:v-(v@k)*k
out['dk/dt R1']=list(-P(k@J)); out['dk/dt R2']=list(-P(J@k)); out['Ω×k(空間と一緒に回る)']=list(np.cross(Om,k))
json.dump(out,open(sys.argv[1]+'/forms.json','w'),indent=1,ensure_ascii=False)
for a,b in out.items(): print(a,b)
