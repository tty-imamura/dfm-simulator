// 日心の試験粒子。dv/dt=-GM n/r^2 + (rg/r^2){-n[L GM/r+mu v^2+rho rd^2]+B rd v}。RK4・固定の刻み・出力は 3 次のエルミートを避け、5 次(位置・速度・加速度)で補間
#include <math.h>
static void acc(const double*x,const double*v,double GM,double rg,const double*c,double*a){double r2=x[0]*x[0]+x[1]*x[1]+x[2]*x[2],r=sqrt(r2),v2=v[0]*v[0]+v[1]*v[1]+v[2]*v[2],rd=(x[0]*v[0]+x[1]*v[1]+x[2]*v[2])/r;
 double A=-(GM/r2+rg/r2*(c[0]*GM/r+c[2]*v2+c[3]*rd*rd))/r,B=rg/r2*c[1]*rd;for(int i=0;i<3;i++)a[i]=A*x[i]+B*v[i];}
void run(const double*s,double GM,double rg,const double*c,double h,int n,double*o){double x[3],v[3];for(int i=0;i<3;i++){x[i]=s[i];v[i]=s[3+i];}
 for(int k=0;k<=n;k++){double a[3],y[3],w[3],a2[3],a3[3],a4[3],w2[3],w3[3];acc(x,v,GM,rg,c,a);for(int i=0;i<3;i++){o[9*k+i]=x[i];o[9*k+3+i]=v[i];o[9*k+6+i]=a[i];}
  for(int i=0;i<3;i++){y[i]=x[i]+h/2*v[i];w[i]=v[i]+h/2*a[i];}acc(y,w,GM,rg,c,a2);for(int i=0;i<3;i++){y[i]=x[i]+h/2*w[i];w2[i]=v[i]+h/2*a2[i];}acc(y,w2,GM,rg,c,a3);
  for(int i=0;i<3;i++){y[i]=x[i]+h*w2[i];w3[i]=v[i]+h*a3[i];}acc(y,w3,GM,rg,c,a4);for(int i=0;i<3;i++){x[i]+=h/6*(v[i]+2*w[i]+2*w2[i]+w3[i]);v[i]+=h/6*(a[i]+2*a2[i]+2*a3[i]+a4[i]);}}}
