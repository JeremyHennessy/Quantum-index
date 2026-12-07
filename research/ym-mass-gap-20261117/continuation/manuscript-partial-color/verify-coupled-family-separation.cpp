#include <array>
#include <cassert>
#include <iostream>
#include <algorithm>
#include <set>
#include <vector>
#include <cstdint>
using namespace std;
using O=array<int,6>;
using Mat=array<array<int,6>,6>;
int crossing(const O&o,int n,int mask){int a[2]={0,0},cost=0;for(int i=0;i<6;i++){int d=n-o[i],c=(mask>>i)&1;assert(d>=0&&o[i]>=0);int take=min(a[c],d);a[c]-=take;d-=take;assert(a[1-c]>=d);a[1-c]-=d;cost+=d;a[c]+=o[i];}assert(a[0]==0&&a[1]==0);return cost;}
Mat graph(int q,int delta,int t,int j,int u,int v){int m=20*q,s=q/10,T=28*m,a=17*m+q-delta,b=3*m,c=8*m+delta;Mat g{};auto add=[&](int x,int y,int z){assert(x<y&&z>=0);g[x][y]+=z;};add(0,1,4*m-q-s);add(0,4,s);add(1,2,t);add(1,4,s-t);add(2,3,j);add(2,4,m-q-t-j);add(3,4,11*m-s+t+delta);add(3,5,4*m-q+s-t-j);add(4,5,20*m+q-s+t+j-delta);add(0,2,T+q-u-v);add(1,2,b+u+v);add(1,3,a-u);add(0,3,u);add(1,5,c-v);add(0,5,v);return g;}
int main(){vector<int> cuts;for(int i=0;i<6;i++)for(int j=i+1;j<6;j++)cuts.push_back((1<<i)|(1<<j));for(int j=1;j<6;j++)for(int k=j+1;k<6;k++)cuts.push_back(1|(1<<j)|(1<<k));assert(cuts.size()==25);uint64_t gc=0,oc=0;for(int q:{10,20,30}){int m=20*q,s=q/10,n=32*m,T=28*m,K=8*m,L=q+s+1;int blocks=0;uint64_t localg=0,localo=0;int old_hi=0;for(int delta=-m;delta<=m;delta+=2*s+1){int a=17*m+q-delta,c=8*m+delta;int lo=20*m+q-s-delta,hi=lo+2*s;if(blocks)assert(hi<old_hi);old_hi=lo;++blocks;for(int t:{0,s})for(int j:{0,s})for(int u=0;u<=q;u++)for(int v=0;v<=q-u;v++)for(int flip:{0,1}){int U=flip?a-u:u,V=flip?c-v:v;auto g=graph(q,delta,t,j,U,V);for(int i=0;i<6;i++){int deg=0;for(int k=0;k<6;k++)deg+=g[min(i,k)][max(i,k)];assert(deg==n);}assert(g[0][2]>=T||g[1][2]>=T);++localg;}
// Check a SUPERSET of all possible actual jet pivots, not their availability.
for(int r=L;r<=2*q+1;r++)for(int e=0;e<=r;e++)for(int t=0;t<=s;t++)for(int j=0;j<=s;j++){O o{n,T+q+s-r,m-q-t+e,15*m-q-j+r-e+delta,20*m+q-s+t+j-delta,0};int avail=0;for(int x:o){avail-=n-x;assert(avail>=0);avail+=x;}assert(avail==0);for(int cut:cuts){assert(crossing(o,n,cut)>K);++localo;}}}
assert(blocks==(2*m)/(2*s+1)+1);gc+=localg;oc+=localo;cout<<"q="<<q<<" disjoint_blocks="<<blocks<<" graphs="<<localg<<" all_cut_checks="<<localo<<endl;}
cout<<"PASS: "<<gc<<" admitted graph fixtures, "<<oc<<" exact cut rejections"<<endl;}
