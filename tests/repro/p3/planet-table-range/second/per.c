// per.py が gcc -O2 で作って使う。平均の周期の、窓への依り方。ニュートンだけ・太陽 + 8 惑星・吉田の 6 次(シンプレクティック)・刻み 1 日。窓ごとに、黄経の単純な最小二乗の傾き(窓の重み無し)と、端から端の回り。
#include <stdio.h>
#include <math.h>
#include <string.h>
#define N 9
static double m[N],x[3*N],v[3*N],x0[3*N],v0[3*N];
static void kick(double h){for(int i=0;i<N;i++)for(int j=i+1;j<N;j++){double d[3],r2=0;for(int k=0;k<3;k++){d[k]=x[3*j+k]-x[3*i+k];r2+=d[k]*d[k];}double q=h/(r2*sqrt(r2));for(int k=0;k<3;k++){v[3*i+k]+=m[j]*d[k]*q;v[3*j+k]-=m[i]*d[k]*q;}}}
static void lf(double h){for(int i=0;i<3*N;i++)x[i]+=h/2*v[i];kick(h);for(int i=0;i<3*N;i++)x[i]+=h/2*v[i];}
int main(){for(int i=0;i<N;i++){if(scanf("%lf",m+i)!=1)return 1;for(int k=0;k<3;k++)scanf("%lf",x0+3*i+k);for(int k=0;k<3;k++)scanf("%lf",v0+3*i+k);}
 double w3=.784513610477560,w2=.235573213359357,w1=-1.17767998417887,w0=1-2*(w1+w2+w3),w[7]={w3,w2,w1,w0,w1,w2,w3};
 double win[]={250,500,1000,2000,3000};
 for(int s=1;s>=-1;s-=2){memcpy(x,x0,sizeof x);memcpy(v,v0,sizeof v);double la[N],lp[N],S=0,T=0,TT=0,Y[N]={0},TY[N]={0};int wi=0;for(long n=0;wi<5;n++){double t=n;
  for(int i=1;i<N;i++){double l=atan2(x[3*i+1]-x[1],x[3*i]-x[0]);if(!n)la[i]=0;else{double d=l-lp[i];d-=2*M_PI*rint(d/2/M_PI);la[i]+=d;}lp[i]=l;Y[i]+=la[i];TY[i]+=t*la[i];}S+=1;T+=t;TT+=t*t;
  if(t>=win[wi]*365.25){printf("%+.0f",s*win[wi]);for(int i=1;i<N;i++)printf(" %.6f/%.6f",fabs(2*M_PI*(S*TT-T*T)/(S*TY[i]-T*Y[i])),fabs(2*M_PI*t/la[i]));printf("\n");wi++;}
  for(int k=0;k<7;k++)lf(s*w[k]);}}return 0;}
