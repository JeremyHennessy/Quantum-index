#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <numeric>
#include <random>
#include <set>
#include <vector>
using namespace std;
constexpr int n=24,K=6,R=512;
using D=array<int,15>; using Perm=array<int,6>;
int idx[6][6]; vector<pair<int,int>> edges; vector<Perm> G;
struct Diagram{D d; array<int,6> h;};vector<Diagram> diagrams;
void paths(int i,vector<int> stack,D d,array<int,6> h){
 if(i==6){if(stack.empty())diagrams.push_back({d,h});return;}
 for(int r=0;r<=min(n,(int)stack.size());r++){
  auto s=stack;auto e=d;auto z=h;
  for(int j=0;j<r;j++){e[idx[s.back()][i]]++;s.pop_back();}
  for(int j=r;j<n;j++)s.push_back(i);
  if(s.size()>(5-i)*n)continue; z[i]=s.size(); paths(i+1,s,e,z);
 }
}
pair<D,int> permute(const D& d,const Perm& p){D t{};int sign=1;for(int k=0;k<15;k++)if(d[k]){auto [i,j]=edges[k];i=p[i];j=p[j];if(i>j){swap(i,j);if(d[k]%2)sign=-sign;}t[idx[i][j]]+=d[k];}return {t,sign};}
map<D,int> orbit(const D& d){map<D,int> c;for(auto&p:G){auto [t,s]=permute(d,p);c[t]+=s;}for(auto i=c.begin();i!=c.end();){if(!i->second)i=c.erase(i);else ++i;}return c;}
struct Input{int type;vector<int> cut;vector<D> ds;};
vector<Input> build(){vector<Input> out;set<array<int,3>> seen;
 for(int k=2;k<=3;k++){seen.clear();for(int mask=0;mask<64;mask++)if(__builtin_popcount((unsigned)mask)==k){vector<int>a,b;array<int,3> shape{};for(int i=0;i<6;i++){if(mask>>i&1){a.push_back(i);shape[i<3?0:i<5?1:2]++;}else b.push_back(i);}array<int,3> other{3-shape[0],2-shape[1],1-shape[2]};if(k==3&&other<shape)continue;if(!seen.insert(shape).second)continue;Perm order;copy(a.begin(),a.end(),order.begin());copy(b.begin(),b.end(),order.begin()+k);Input in{k,a,{}};int count=0;for(auto&d:diagrams)if(d.h[k-1]<=K){count++;in.ds.push_back(permute(d.d,order).first);}assert(count==(k==2?370:84));out.push_back(move(in));}}
 return out;
}
template<int P> int mod(long long x){x%=P;return x<0?x+P:x;}
template<int P> int inverse(int x){int r=1,b=P-2;while(b){if(b&1)r=mod<P>(1LL*r*x);x=mod<P>(1LL*x*x);b>>=1;}return r;}
template<int P> void run(const vector<Input>& inputs){for(int i=2;i*i<=P;i++)assert(P%i!=0);mt19937 rng(20261204);array<array<array<int,25>,15>,R> powers{};set<array<int,6>> samples;
 for(int row=0;row<R;row++){array<int,6>x;do{for(int&i:x)i=rng()%P;}while(!samples.insert(x).second);for(int k=0;k<15;k++){auto [i,j]=edges[k];int z=mod<P>(x[j]-x[i]);powers[row][k][0]=1;for(int m=1;m<=24;m++)powers[row][k][m]=mod<P>(1LL*powers[row][k][m-1]*z);}}
 array<array<int,R>,R> pivot{};array<bool,R> occupied{};set<D> seen;int rank=0,columns=0,pairrank=0;
 for(auto&in:inputs){int ceiling=in.type==2?333:400;int added=0;
 for(auto&d:in.ds){if(rank==ceiling)break;auto c=orbit(d);if(c.empty())continue;if(!seen.insert(c.begin()->first).second)continue;
  vector<pair<vector<pair<int,int>>,int>> terms;for(auto&[t,s]:c){vector<pair<int,int>> z;for(int k=0;k<15;k++)if(t[k])z.push_back({k,t[k]});terms.push_back({z,s});}
  array<int,R> v{};for(int row=0;row<R;row++){long long total=0;for(auto&[t,s]:terms){int a=1;for(auto&[k,e]:t)a=mod<P>(1LL*a*powers[row][k][e]);total+=1LL*a*s;}v[row]=mod<P>(total);}
  for(int k=0;k<R;k++)if(v[k]){int a=v[k];if(!occupied[k]){int b=inverse<P>(a);for(int j=k;j<R;j++)pivot[k][j]=mod<P>(1LL*b*v[j]);occupied[k]=true;rank++;break;}else for(int j=k;j<R;j++)v[j]=mod<P>(v[j]-1LL*a*pivot[k][j]);}
  columns++;added++;
 }
 if(in.type==2)pairrank=rank;
 cout<<P<<" cut "<<in.type<<" ";for(int i:in.cut)cout<<i;cout<<" evaluated "<<added<<" rank "<<rank<<endl;
 }
 cout<<"RESULT "<<P<<" pair "<<pairrank<<" full "<<rank<<" evaluated "<<columns<<" rows "<<R<<endl;
 assert(pairrank<=333&&rank<=400);
}
int main(){for(int i=0;i<6;i++)for(int j=i+1;j<6;j++){idx[i][j]=edges.size();edges.push_back({i,j});}Perm g{0,1,2,3,4,5};do{do{G.push_back(g);}while(next_permutation(g.begin()+3,g.begin()+5));}while(next_permutation(g.begin(),g.begin()+3));assert(G.size()==12);paths(0,{},D{},{});assert(diagrams.size()==7825);auto inputs=build();cout<<"ambient "<<diagrams.size()<<" cut orbits "<<inputs.size()<<endl;run<65521>(inputs);run<1009>(inputs);}
