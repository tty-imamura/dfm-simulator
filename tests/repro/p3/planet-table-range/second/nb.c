// fit.py が gcc -O2 で作って使う。太陽 + 6 惑星(水金地火木土)の非線形の積分。GBS 外挿(2,4,...,14 分割)・long double・固定の大きい刻み H 日。
// 太陽の項にだけ (L,B,mu,rho) の一次の補正 + 太陽の扁平 J2。惑星どうしはニュートン。標準入力: L B mu rho J2 t0 t1 H と 7 行(GM, x, v km・日)。出力: 2 進 double [t][体][x,v,a](重心)。
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define N 7
typedef long double D; static D gm[N],L,B,mu,rho,J2; static const D C=299792.458L*86400; static D P[3];
static void acc(const D*y,D*g){const D*x=y,*v=y+3*N;D*a=g+3*N;memcpy(g,v,sizeof(D)*3*N);memset(a,0,sizeof(D)*3*N);
 for(int i=0;i<N;i++)for(int j=i+1;j<N;j++){D d[3],r2=0;for(int k=0;k<3;k++){d[k]=x[3*j+k]-x[3*i+k];r2+=d[k]*d[k];}D q=1/(r2*sqrtl(r2));for(int k=0;k<3;k++){a[3*i+k]+=gm[j]*d[k]*q;a[3*j+k]-=gm[i]*d[k]*q;}}
 for(int i=1;i<N;i++){D n[3],w[3],r2=0,v2=0,rv=0,s=0;for(int k=0;k<3;k++){n[k]=x[3*i+k]-x[k];w[k]=v[3*i+k]-v[k];r2+=n[k]*n[k];v2+=w[k]*w[k];rv+=n[k]*w[k];}D r=sqrtl(r2),rd=rv/r;for(int k=0;k<3;k++){n[k]/=r;s+=n[k]*P[k];}
  D g0=gm[0]/(r2*C*C),j=-1.5L*J2*gm[0]*695700.0L*695700.0L/(r2*r2);for(int k=0;k<3;k++){D f=g0*(-n[k]*(L*gm[0]/r+mu*v2+rho*rd*rd)+B*rd*w[k])+j*((1-5*s*s)*n[k]+2*s*P[k]);a[3*i+k]+=f;a[k]-=f*gm[i]/gm[0];}}}
static void gbs(D*y,D H){static const int nn[7]={2,4,6,8,10,12,14};D T[7][6*N],g0[6*N];acc(y,g0);
 for(int l=0;l<7;l++){int n=nn[l];D h=H/n,a[6*N],b[6*N],c[6*N],g[6*N];memcpy(a,y,sizeof a);for(int i=0;i<6*N;i++)b[i]=y[i]+h*g0[i];
  for(int m=1;m<n;m++){acc(b,g);for(int i=0;i<6*N;i++)c[i]=a[i]+2*h*g[i];memcpy(a,b,sizeof a);memcpy(b,c,sizeof b);}
  acc(b,g);for(int i=0;i<6*N;i++)T[l][i]=(a[i]+b[i]+h*g[i])/2;
  for(int m=l-1;m>=0;m--){D q=(D)nn[l]/nn[m];q=q*q-1;for(int i=0;i<6*N;i++)T[m][i]=T[m+1][i]+(T[m+1][i]-T[m][i])/q;}}
 memcpy(y,T[0],sizeof(D)*6*N);}
int main(){D t0,t1,H,y[6*N],y0[6*N],g[6*N];if(scanf("%Lf%Lf%Lf%Lf%Lf%Lf%Lf%Lf%Lf%Lf%Lf",&L,&B,&mu,&rho,&J2,&P[0],&P[1],&P[2],&t0,&t1,&H)!=11)return 1;
 for(int i=0;i<N;i++){if(scanf("%Lf",&gm[i])!=1)return 1;for(int k=0;k<3;k++)if(scanf("%Lf",&y0[3*i+k])!=1)return 1;for(int k=0;k<3;k++)if(scanf("%Lf",&y0[3*N+3*i+k])!=1)return 1;}
 long a=lroundl(-t0/H),b=lroundl(t1/H);double*o=malloc(sizeof(double)*(a+b+1)*9*N);
 for(int s=-1;s<=1;s+=2){memcpy(y,y0,sizeof y);long m=s<0?a:b;for(long k=0;k<=m;k++){acc(y,g);double*q=o+(a+s*k)*9*N;for(int i=0;i<N;i++)for(int c=0;c<3;c++){q[9*i+c]=y[3*i+c];q[9*i+3+c]=y[3*N+3*i+c];q[9*i+6+c]=g[3*N+3*i+c];}if(k<m)gbs(y,s*H);}}
 fwrite(o,sizeof(double),(a+b+1)*9*N,stdout);return 0;}
