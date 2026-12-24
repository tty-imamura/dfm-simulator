// 走らせ方(公開の木の根から): D=$(mktemp -d) && gcc -O2 -o $D/two tests/repro/p3/mercury-coefficients/second/two.c -lm && $D/two > tests/repro/p3/mercury-coefficients/second/two.txt
#define _GNU_SOURCE
// 試験粒子の 2 体。規則そのもの(位置の進みと力の因子)を、そのまま積分。long double RK4。G M=1,a~1。
#include <stdio.h>
#include <math.h>
typedef long double R; static R q,C,mu,la,rho,E;
static void f(const R*y,R*d){R r=sqrtl(y[0]*y[0]+y[1]*y[1]),p=E/r,w2=(y[2]*y[2]+y[3]*y[3])*E,rd=(y[0]*y[2]+y[1]*y[3])/r;
 R b=1-q*p,F=1-C*p+mu*w2+la*(2*p-w2)+rho*rd*rd*E; d[0]=b*y[2];d[1]=b*y[3];d[2]=-F*y[0]/(r*r*r);d[3]=-F*y[1]/(r*r*r);}
static void st(R*y,R h){R a[4],b[4],c[4],d[4],z[4];f(y,a);for(int i=0;i<4;i++)z[i]=y[i]+h/2*a[i];f(z,b);for(int i=0;i<4;i++)z[i]=y[i]+h/2*b[i];f(z,c);for(int i=0;i<4;i++)z[i]=y[i]+h*c[i];f(z,d);for(int i=0;i<4;i++)y[i]+=h/6*(a[i]+2*b[i]+2*c[i]+d[i]);}
static R s(R*y){return y[0]*y[2]+y[1]*y[3];}
// 近点→遠点→近点。出: 近点の進み・近点から近点の時間 T・a=(rp+ra)/2
static void orb(R e,R eps,R*o){E=eps;R y[4]={1-e,0,0,sqrtl((1+e)/(1-e))};R h=2*M_PIl/6000,t=0,ra=0,rp0=1-e;int k=0;R pr=1e-30L;
 while(1){R u[4];for(int i=0;i<4;i++)u[i]=y[i];st(y,h);R sn=s(y);t+=h;if((k==0&&pr>0&&sn<0)||(k==1&&pr<0&&sn>0)){R lo=0,hi=h,z[4];for(int j=0;j<70;j++){R m=(lo+hi)/2;for(int i=0;i<4;i++)z[i]=u[i];st(z,m);if((s(z)>0)==(k==0))lo=m;else hi=m;}
   R r=sqrtl(z[0]*z[0]+z[1]*z[1]);if(k==0){ra=r;k=1;}else{o[0]=atan2l(z[1],z[0]);o[1]=t-h+lo;o[2]=(rp0+ra)/2;return;}}
  pr=sn;}}
int main(){struct{const char*n;R v[5];}c[]={{"K0",{10,4,0,0,0}},{"K-a1",{4.5L,-1.5L,0,0,0}},{"K-a2",{8/3.L,4,11/3.L,0,0}},{"K-a3",{10,4,0,11,0}},{"K-a4(1PN)",{4,0,1,0,0}},{"n=0 q=6",{6,0,0,0,0}},{"q9/2 だけ(C4)",{4.5L,4,0,0,0}},{"K0+rho=-11",{10,4,0,0,-11}},{"K-a2+rho=-11(=K-b の書き換え)",{8/3.L,4,11/3.L,0,11}},{"K-a1+rho=5",{4.5L,-1.5L,0,0,5}}};
 // rho の符号: 加速度の補正 -n rho rd^2 → 因子 F に +rho rd^2 → 式の ρ=+。K-b の ρ=-11 は F に -11 rd^2
 c[8].v[4]=-11;
 R es[3]={0.05L,0.2056L,0.6L};
 for(int i=0;i<10;i++){q=c[i].v[0];C=c[i].v[1];mu=c[i].v[2];la=c[i].v[3];rho=c[i].v[4];printf("%-32s",c[i].n);
  for(int j=0;j<3;j++){R e=es[j],d=1e-6L,A[3],B[3];orb(e,d,A);orb(e,-d,B);
   // 近点の進み dw=6 pi p eps/(a(1-e^2)); k: n^2a^3-1=k eps/a, n=2pi/T(近点から近点)/恒星 n=(2pi+dw)/T
   R p=(A[0]-B[0])/(2*d)*(1-e*e)/(6*M_PIl);R ka=(powl(2*M_PIl/A[1],2)*powl(A[2],3)-powl(2*M_PIl/B[1],2)*powl(B[2],3))/(2*d);
   R ks=(powl((2*M_PIl+A[0])/A[1],2)*powl(A[2],3)-powl((2*M_PIl+B[0])/B[1],2)*powl(B[2],3))/(2*d);R k1=6/(1-e*e)-9;
   printf(" | e%.2Lf p %.5Lf ka %.4Lf dk %.4Lf",e,p,ka,ks-k1);}
  printf("\n");}
}
