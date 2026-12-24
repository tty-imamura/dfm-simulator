/* 3 次元の周期の箱: 自転する粒どうしの〈近付けない力〉の気体を、断熱で体積の半分まで縮める(仮定の計算。実在の気体の計算ではない)。
   式は p5/gas-box の gas_box.c と同じで、台本・刻みの決め方・乱数は別。長さは粒の長さ R、速さは始めの自転の速さ、質量は粒 1 つ。
   位置・速さ・自転の蔵を 1 つの常微分方程式として、4 次のルンゲ・クッタで積む。エネルギーの帳簿は合わせ込まず、外れを最後の列に出す。
   組み方: gcc -O3 -march=native -ffast-math adiabatic_box.c -o adiabatic_box -lm
   引数: d0 I g T seed n start(1 格子±5% / 2 乱数) cmp(1 = 時刻 800〜1400 で体積を半分に) 刻みの係数 kappa(隣の蔵の均し。0 = 切る) [力を数える範囲 ÷ 間隔 = 2.2] [1 = 縮めても、範囲を長さで止める]
   出力の列: 時刻・並進のエネルギー・自転の蔵・力の分の PV・並進の分の PV・箱の一辺・帳簿の外れ */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define NM 520
static int N; static double L,d0,I,g,kap,cut=2.2;static int cfix; static double X[NM][3],V[NM][3],E[NM];
typedef struct{double x[NM][3],v[NM][3],e[NM];}S;
static int nb[NM][200],nn[NM]; static double xr[NM][3],Lr;
static double mi(double a){return a-L*rint(a/L);}
static void build(double (*x)[3]){double rc=(cut+.5)*d0*(cfix?1:L/Lr);for(int i=0;i<N;i++){nn[i]=0;for(int j=0;j<N;j++)if(j!=i){double r=0;for(int k=0;k<3;k++){double q=mi(x[j][k]-x[i][k]);r+=q*q;}if(r<rc*rc&&nn[i]<200)nb[i][nn[i]++]=j;}}memcpy(xr,x,sizeof(xr));}
static double PF,PK,tmin,Lz;
static void rhs(double (*x)[3],double (*v)[3],double*e,double H,S*o){
 memset(o,0,sizeof(S)); PF=0;tmin=1e9; double sc=d0*L/Lr; double r1=cut*(cfix?d0:sc);
 for(int i=0;i<N;i++){int m=nn[i];double rx[200][3],r2[200];for(int a=0;a<m;a++){int j=nb[i][a];r2[a]=0;for(int k=0;k<3;k++){rx[a][k]=mi(x[j][k]-x[i][k]);r2[a]+=rx[a][k]*rx[a][k];}}
  for(int a=0;a<m;a++){int j=nb[i][a];if(j<i||r2[a]>r1*r1)continue;double c=1;
   for(int b=0;b<m&&c>0;b++){if(b==a||r2[b]>=r2[a])continue; // 球の中の粒は i から d より近い
     double dt=rx[b][0]*rx[a][0]+rx[b][1]*rx[a][1]+rx[b][2]*rx[a][2];double u=4*(dt-r2[b])/r2[a];if(u<=0)continue;double t=u/.5;if(t>1)t=1;c*=1-t*t*(3-2*t);}
   if(c<=0)continue;double d=sqrt(r2[a]),u[3],w[3],wr=0;for(int k=0;k<3;k++){u[k]=rx[a][k]/d;w[k]=v[j][k]-v[i][k];wr+=w[k]*u[k];}
   double si=2*e[i]/I,sj=2*e[j]/I;if(si<0)si=0;if(sj<0)sj=0;double F=(si+sj)/3*d/((1+d)*(1+d))*c;PF+=F*d/3;
   double gm=g*c*sqrt(.5*(si+sj))/(1+d),q=0,w2=0;
   for(int k=0;k<3;k++){double p=w[k]-wr*u[k];q+=p*p;w2+=w[k]*w[k];double f=F*u[k]-gm*p;o->v[j][k]+=f;o->v[i][k]-=f;}
   double pw=-F*(wr+H*d),sh=si+sj>0?si/(si+sj):.5;o->e[i]+=pw*sh+.5*gm*q;o->e[j]+=pw*(1-sh)+.5*gm*q;
   double ex=kap*c*4*d/((1+d)*(1+d))*(e[j]-e[i]);o->e[i]+=ex;o->e[j]-=ex; // 隣の自転の蔵どうしの均し
   double tm=(d+.3)/(sqrt(w2)+.3);if(tm<tmin)tmin=tm;}}
 PK=0;for(int i=0;i<N;i++)for(int k=0;k<3;k++){PK+=v[i][k]*v[i][k]/3;o->x[i][k]=v[i][k]+H*x[i][k];o->v[i][k]-=H*v[i][k];}}
static unsigned long long sd;static double rn(){sd^=sd<<13;sd^=sd>>7;sd^=sd<<17;return (sd>>11)/9007199254740992.0;}
int main(int c,char**a){d0=atof(a[1]);I=atof(a[2]);g=atof(a[3]);double T=atof(a[4]);sd=88172645463325252ULL*(2*atoi(a[5])+1);int n=atoi(a[6]),st=atoi(a[7]),cmp=atoi(a[8]);double hf=atof(a[9]);kap=atof(a[10]);if(c>11)cut=atof(a[11]);if(c>12)cfix=atoi(a[12]);
 for(int i=0;i<50;i++)rn();N=n*n*n;L=Lr=n*d0;double L0=L;int p=0;
 if(st==1){for(int i=0;i<n;i++)for(int j=0;j<n;j++)for(int k=0;k<n;k++,p++){X[p][0]=(i+.5+.1*(rn()-.5))*d0;X[p][1]=(j+.5+.1*(rn()-.5))*d0;X[p][2]=(k+.5+.1*(rn()-.5))*d0;}}
 else while(p<N){double q[3]={rn()*L,rn()*L,rn()*L};int ok=1;for(int j=0;j<p&&ok;j++){double r=0;for(int k=0;k<3;k++){double z=mi(q[k]-X[j][k]);r+=z*z;}if(r<.09*d0*d0)ok=0;}if(ok){memcpy(X[p],q,sizeof q);p++;}}
 for(int i=0;i<N;i++)E[i]=I/2; build(X); static S k1,k2,k3,k4;static double xx[NM][3],vv[NM][3],ee[NM];double t=0,W=0,U0=N*I/2,emax=0,nxt=0;double tc0=800,tc1=1400;
 while(t<T){double mx=0;for(int i=0;i<N;i++){double r=0;for(int k=0;k<3;k++){double z=mi(X[i][k]-xr[i][k]*1.0);r+=z*z;}if(r>mx)mx=r;}
  int inc=cmp&&t>=tc0&&t<tc1; if(sqrt(mx)>.2*d0*.79||inc)build(X);
  double H=0,dL=inc?-(1-pow(2,-1./3))*L0/(tc1-tc0):0;H=dL/L;
  rhs(X,V,E,H,&k1);double Pa=PF+PK,Hf=PF,Kf=PK;double h=hf*tmin;if(h>.3)h=.3;if(cmp){if(t<tc0&&t+h>tc0)h=tc0-t+1e-12;if(inc&&t+h>tc1)h=tc1-t+1e-12;}
  if(t>=nxt){double K=0,es=0;for(int i=0;i<N;i++){es+=E[i];for(int k=0;k<3;k++)K+=.5*V[i][k]*V[i][k];}double er=fabs(K+es-U0-W)/U0;if(er>emax)emax=er;printf("%.3f %.8g %.8g %.8g %.8g %.6g %.2e\n",t,K,es,Hf,Kf,L,er);nxt+=T/480;}
  #define ST(f,kk) for(int i=0;i<N;i++){ee[i]=E[i]+f*h*kk.e[i];for(int k=0;k<3;k++){xx[i][k]=X[i][k]+f*h*kk.x[i][k];vv[i][k]=V[i][k]+f*h*kk.v[i][k];}}
  double Ls=L;double w1=-3*H*Pa;
  ST(.5,k1);L=Ls+.5*h*dL;H=dL/L;rhs(xx,vv,ee,H,&k2);double w2=-3*H*(PF+PK);ST(.5,k2);rhs(xx,vv,ee,H,&k3);double w3=-3*H*(PF+PK);ST(1.,k3);L=Ls+h*dL;H=dL/L;rhs(xx,vv,ee,H,&k4);double w4=-3*H*(PF+PK);
  for(int i=0;i<N;i++){E[i]+=h/6*(k1.e[i]+2*k2.e[i]+2*k3.e[i]+k4.e[i]);for(int k=0;k<3;k++){X[i][k]+=h/6*(k1.x[i][k]+2*k2.x[i][k]+2*k3.x[i][k]+k4.x[i][k]);V[i][k]+=h/6*(k1.v[i][k]+2*k2.v[i][k]+2*k3.v[i][k]+k4.v[i][k]);}}
  W+=h/6*(w1+2*w2+2*w3+w4);t+=h;}
 fprintf(stderr,"ledger %.2e\n",emax);}
