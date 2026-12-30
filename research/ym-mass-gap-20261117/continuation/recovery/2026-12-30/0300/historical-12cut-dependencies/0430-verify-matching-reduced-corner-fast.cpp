// Independent finite-field coefficient-projection implementation.
// Any exact full rank after deterministic linear projection proves rank of actual polynomial map.
#include <bits/stdc++.h>
using namespace std;
using U=uint32_t; using L=long long;
int prime=1009;
int fac[256],inv[256],fall[256][256],bc[256][256];
int powmod(int a,int b){L x=a,r=1;while(b){if(b&1)r=r*x%prime;x=x*x%prime;b>>=1;}return r;}
void tables(){fac[0]=1;for(int i=1;i<256;i++)fac[i]=L(fac[i-1])*i%prime;inv[255]=powmod(fac[255],prime-2);for(int i=255;i>0;i--)inv[i-1]=L(inv[i])*i%prime;for(int i=0;i<256;i++)for(int j=0;j<=i;j++){fall[i][j]=L(fac[i])*inv[i-j]%prime;bc[i][j]=L(fall[i][j])*inv[j]%prime;}}
U pack(int x,int y,int z,int a){return U(x)|(U(y)<<8)|(U(z)<<16)|(U(a)<<24);}
U sw(U x){return (x&0xff00ff00u)|((x&255u)<<16)|((x>>16)&255u);}
uint64_t mix(uint64_t x){x+=0x9e3779b97f4a7c15ULL;x=(x^(x>>30))*0xbf58476d1ce4e5b9ULL;x=(x^(x>>27))*0x94d049bb133111ebULL;return x^(x>>31);}
int cnt(int a,int b,int c,int d,int hi=10000){if(min({a,b,c,d})<0||((a+b-c-d)&1))return 0;int lo=max(abs(a-b),abs(c-d)),h=min({a+b,c+d,hi});if((lo-a-b)&1)lo++;return h<lo?0:(h-lo)/2+1;}
vector<tuple<int,int,int>> cases(int q){vector<tuple<int,int,int>> v;int r=q+1,s=2*q+1;for(int de=0;de<8;de++){int n=8*q+de,E=n-3*r,L=n-4*r;if(n<7*q+6)continue;for(int t=0;t<=s;t++){int jj=-1;for(int j=0;j<=q;j++){int W=3*j+6*r-n,P=2*j+r,h=L-2*j,U0=2*(s-t)-h;if(cnt(W,W,L,U0)>cnt(P,L,P,U0,E-2*j-2))jj=j;}if(jj>=0)v.emplace_back(n,t,jj);}}return v;}
using Basis=array<int,25>;
vector<Basis> basis(array<int,5> ds){vector<Basis> out;int D=accumulate(ds.begin(),ds.end(),0)/2;for(int a=0;a<=ds[0];a++)for(int b=0;b<=ds[1];b++)for(int c=0;c<=ds[2];c++)for(int d=0;d<=ds[3];d++){int e=D-a-b-c-d;if(e<0||e>ds[4])continue;array<int,5> top{a,b,c,d,e};vector<int> u,v;for(int i=0;i<5;i++){u.insert(u.end(),top[i],i);v.insert(v.end(),ds[i]-top[i],i);}Basis mat{};bool good=true;for(int i=0;i<D;i++){if(u[i]>=v[i]){good=false;break;}mat[u[i]*5+v[i]]++;}if(good)out.push_back(mat);}return out;}
using Mat=vector<vector<int>>;
int ff_rank(Mat a,int rows){int cols=a.size(),k=0; // columns as rows for elimination
 for(int j=0;j<rows&&k<cols;j++){int i=k;while(i<cols&&!a[i][j])i++;if(i==cols)continue;swap(a[i],a[k]);int c=powmod(a[k][j],prime-2);for(int z=j;z<rows;z++)a[k][z]=L(a[k][z])*c%prime;for(i=k+1;i<cols;i++)if((c=a[i][j]))for(int z=j;z<rows;z++){int x=a[i][z]-L(c)*a[k][z]%prime;a[i][z]=x<0?x+prime:x;}k++;}return k;
}
void run(int n,int t,int seed){int q=n/8,r=q+1,E=n-3*r,s=2*q+1,D=2*(s-t);auto bs=basis({q,q,E,E,D});int dim=0;for(int j=0;j<=q;j++)dim+=2*min(j,s-t)+1;assert((int)bs.size()==dim);
 int rows=2*dim+11;Mat plus,minus;
 for(auto mat:bs){
  int m=mat[1]+n-q;mat[1]=0;unordered_map<U,int> terms{{0,1}};
  for(int x=0;x<4;x++)for(int y=x+1;y<5;y++){int k=mat[x*5+y];if(!k)continue;unordered_map<U,int> nxt;U sx=U(1)<<(8*x);
   if(y==4){for(auto [a,v]:terms)nxt[a+sx*k]=(k&1)?prime-v:v;}
   else{U sy=U(1)<<(8*y);for(auto [a,v]:terms)for(int h=0;h<=k;h++){int c=L(v)*bc[k][h]%prime;if(h&1)c=prime-c;U b=a+sx*h+sy*(k-h);int &w=nxt[b];w+=c;if(w>=prime)w-=prime;}}
   terms.swap(nxt);
  }
  vector<int> col(rows,0),refl(rows,0);
  for(auto [key,v]:terms){if(!v)continue;int X=key&255,Y=(key>>8)&255,Z=(key>>16)&255,A=(key>>24)&255;
   int lower=max(0,2*r-n+Y+m),upper=min(m,n-2*r-X);
   for(int h=lower;h<=upper;h++){int xx=X+h,yy=Y+m-h;int c=L(v)*fall[n-yy][2*r]%prime*bc[m][h]%prime;if(h&1)c=prime-c;if(!c)continue;
    for(int l=max(0, r-A);l<=min(r,xx);l++){if(n-xx<3*r-l||E-A<l)continue;int p=L(c)*fall[xx][l]%prime*fall[n-xx][3*r-l]%prime*fall[A][r-l]%prime*fall[E-A][l]%prime*bc[r][l]%prime;if((r-l)&1)p=prime-p;if(!p)continue;U out=pack(xx-l,yy,Z,A-r+l);uint64_t x=mix(uint64_t(out)^uint64_t(seed)),y=mix(uint64_t(sw(out))^uint64_t(seed));int i=x%rows,j=y%rows;col[i]=(col[i]+L(p)*(1+(x>>32)%(prime-1)))%prime;refl[j]=(refl[j]+L(p)*(1+(y>>32)%(prime-1)))%prime;}
   }
  }
  vector<int> cplus(rows),cminus(rows);for(int i=0;i<rows;i++){cplus[i]=(col[i]+refl[i])%prime;cminus[i]=(col[i]-refl[i]+prime)%prime;}plus.push_back(cplus);minus.push_back(cminus);
 }
 int p=ff_rank(plus,rows),m=ff_rank(minus,rows);cout<<"n "<<n<<" q "<<q<<" t "<<t<<" p "<<prime<<" dim "<<dim<<" ranks "<<p<<" "<<m<<endl;assert(p==dim&&m==dim);
}
int main(int argc,char**argv){if(argc<3)return 1;prime=atoi(argv[1]);tables();for(int i=2;i<argc;i++){int q=atoi(argv[i]);for(auto[n,t,j]:cases(q))run(n,t,90421);}}
