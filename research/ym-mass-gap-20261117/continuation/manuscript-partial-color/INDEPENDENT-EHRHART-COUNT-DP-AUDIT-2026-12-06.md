# Independent Bellman audit of the single-bracket opening count

December 6, 2026 UTC · Track B verification / custodian · source checkpoint `79a8be88fe22fa5469334cf652eac37c6c486dca`.

This is an additive verification of [the Ehrhart count](MIXED-LEADING-EXACT-EHRHART-COUNT-2026-12-06.md) and [the rational-volume certificate](MIXED-LEADING-EXACT-VOLUME-2026-12-06.md), not a fresh Calvin cycle. Calvin concurrently advanced Track A to the growing magnetic strip. Preserve his receipt and proof-obligation register. Frozen manuscript and readiness B unchanged.

## Independent exact algorithm

For six forward-bracket vertices at equal grade n, fix a feasible opening vector o and one of the 25 cuts (15 pairs, 10 complementary triple representatives). At a vertex, let S be the total number of currently available earlier openings and d=n-o_v the demand. Let c in {0,1} be the membership color of the current vertex. D(i) is the least crossing cost over all partial forward matchings leaving i color-1 openings available; the other S-i are color 0. Initially S=0 and D(0)=0. Unreachable states have infinite cost.

After satisfying the demand, but before adding o_v new openings, let j be the remaining color-1 supply. The feasible preceding states are exactly j <= i <= j+d and 0 <= j <= S-d. The two consumed supplies are i-j and d-(i-j), which are both nonnegative and cannot exceed their respective available stocks. Since every previously opened vertex can connect to the current later vertex, no other edge restrictions arise. The next state is j+c o_v with total supply S-d+o_v. Its recurrence is

    D_new(j+c o_v) = min_(j <= i <= j+d) [ D(i) + (d+j-i if c=1, i-j if c=0) ].

By induction it enumerates all feasible color allocations and computes their minimum, independently of whether the greedy exchange proof is used. The implementation evaluates the sliding-window minimum with a monotone deque. All computations are exact integers; INF is safely larger than the maximum possible cost on the tested grades. At the final vertex supply is zero, and D(0) is the exact optimum. Count each feasible opening once if any cut optimum is <= n/4. This computes single-bracket certification only, not the rank of the full mixed sum.

## Executed result

Compiled and executed the following separate implementation using g++ -O3 -std=c++17. It evaluated **all 25 cuts at every feasible opening**, without stopping on the first successful cut.

| n | Ambient openings | Certified openings | Cut optimizations |
|---:|---:|---:|---:|
| 8 | 369 | 208 | 9,225 |
| 16 | 2,465 | 954 | 61,625 |
| 24 | 7,825 | 2,560 | 195,625 |
| 32 | 17,985 | 5,350 | 449,625 |
| Total | 28,644 | 9,072 | 716,100 |

Terminal result: `PASS 716100 independent cut optimizations`.

The observed counts agree exactly with C(k)=54k^3+106k^2+50k-2 for k=1,2,3,4. The original report's denominator/period and 24-residue-point certificate is needed for its all-positive-integer statement; this independent finite test does not replace that certificate or prove the formula by extrapolation. The previously derived asymptotic ceiling is (256-54)/256=101/128=78.90625%, not 82.8125% (the frozen earlier ceiling). It remains a limsup upper bound, not a limiting survivor fraction. The archived 56.706% lower bound remains separate and the exact mixed rank and originality remain open.

## Reproducible fixture

Save the following as ym_cut_dp.cpp, then run `g++ -O3 -std=c++17 ym_cut_dp.cpp -o ym_cut_dp && ./ym_cut_dp`.

```cpp
#include <algorithm>
#include <array>
#include <cassert>
#include <deque>
#include <iostream>
#include <vector>
using namespace std;
const int INF=1000000;
// Bellman recurrence over ALL feasible allocations of each demand, not greedy.
int dp_cost(const array<int,6>& o,int n,int mask){
  vector<int> dp(1,0); int supply=0;
  for(int v=0;v<6;++v){
    int d=n-o[v], c=(mask>>v)&1, rem=supply-d;
    assert(rem>=0); vector<int> next(rem+o[v]+1,INF);
    deque<int> q; int added=-1;
    auto value=[&](int i){return dp[i]+(c?-i:i);};
    for(int j=0;j<=rem;++j){
      while(added<j+d){++added;while(!q.empty()&&value(q.back())>=value(added))q.pop_back();q.push_back(added);}
      while(q.front()<j)q.pop_front();
      if(dp[q.front()]<INF)next[j+c*o[v]]=value(q.front())+(c?d+j:-j);
    }
    supply=rem+o[v];dp.swap(next);
  }
  assert(supply==0&&dp.size()==1&&dp[0]<INF);return dp[0];
}
int main(){
 vector<int> cuts;for(int i=0;i<6;i++)for(int j=i+1;j<6;j++)cuts.push_back((1<<i)|(1<<j));for(int i=1;i<6;i++)for(int j=i+1;j<6;j++)cuts.push_back(1|(1<<i)|(1<<j));
 long long checks=0;
 for(int n:{8,16,24,32}){
   long long count=0,hit=0,cut_checks=0;
   for(int x=0;x<=n;x++)for(int z=0;z<=n;z++)for(int w=0;w<=n;w++){
     array<int,6> o{n,x,2*n-x-z-w,z,w,0};if(o[2]<0||o[2]>n)continue;
     int s=0;bool valid=true;for(int a:o){s-=n-a;if(s<0){valid=false;break;}s+=a;}if(!valid)continue;assert(s==0);++count;
     bool any=false;for(int mask:cuts){int c=dp_cost(o,n,mask);assert(c>=0);any|=c<=n/4;++cut_checks;}hit+=any;
   }
   long long k=n/8;assert(count==(n+1LL)*(n*n+2*n+2)/2);assert(hit==54*k*k*k+106*k*k+50*k-2);checks+=cut_checks;
   cout<<"n="<<n<<" ambient="<<count<<" certified="<<hit<<" checks="<<cut_checks<<endl;
 }
 cout<<"PASS "<<checks<<" independent cut optimizations"<<endl;
}
```

No external peer review, priority certification, physical-energy conclusion, infrared bound, or manuscript alteration follows. This is a separate arithmetic and algorithm audit. Return the substantive research priority to Calvin's actual original-period source-weighted neutral dynamics, as the unified plan directs.
