#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int cost(const array<int,6>& o,int n,int mask){int available[2]={0,0},cross=0;for(int i=0;i<6;i++){int c=(mask>>i)&1,d=n-o[i],self=min(available[c],d);available[c]-=self;d-=self;assert(available[1-c]>=d);available[1-c]-=d;cross+=d;available[c]+=o[i];}assert(available[0]+available[1]==0);return cross;}
int main(int argc,char**argv){vector<int> masks;for(int i=0;i<6;i++)for(int j=i+1;j<6;j++)masks.push_back((1<<i)|(1<<j));for(int j=1;j<6;j++)for(int k=j+1;k<6;k++)masks.push_back(1|(1<<j)|(1<<k));assert(masks.size()==25);for(int a=1;a<argc;a++){int n=atoi(argv[a]);uint64_t total=0,hit=0;array<uint64_t,25> first{};for(int x=0;x<=n;x++)for(int z=0;z<=n;z++)for(int w=0;w<=n;w++){array<int,6> o{n,x,2*n-x-z-w,z,w,0};if(o[2]<0||o[2]>n)continue;int s=0;bool valid=true;for(int i=0;i<6;i++){s-=n-o[i];if(s<0){valid=false;break;}s+=o[i];}if(!valid)continue;assert(s==0);total++;for(int j=0;j<25;j++){if(cost(o,n,masks[j])<=n/4){hit++;first[j]++;break;}}}assert(total==(uint64_t)(n+1)*(n*n+2*n+2)/2);cout<<n<<" "<<total<<" "<<hit<<" "<<total-hit<<" first";for(auto v:first)cout<<" "<<v;cout<<endl;}}
