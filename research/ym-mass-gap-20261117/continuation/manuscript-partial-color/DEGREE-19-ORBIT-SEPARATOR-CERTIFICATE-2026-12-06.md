# Exact degree-19 orbit interpolation for the full mixed-rank symmetry reduction

December 6, 2026 UTC · Track B, additive custodian investigation. Base reviewed: `2be70e325e99c342f81b98ea7b03431c0171ecc7`. Not a Calvin cycle receipt.

## Question and result

[Actual mixed-rank isotype equidistribution](ACTUAL-MIXED-RANK-ISOTYPE-EQUIDISTRIBUTION-2026-12-06.md) proves that a fixed-degree orbit separator permits comparison of the full mixed-cut rank to its permutation-invariant part, using bounded shifts of carrier degree and cutoff. Its universal construction uses degree |G|-1, hence 719 for S6. Can the fixed shifts be made much smaller without assuming any mixed-rank exhaustion?

**Yes, degree 19 suffices for S6.** An exact integer orbit-evaluation matrix has a full 720-row-rank certificate modulo each of two primes. This replaces the degree-719 existence construction by a degree-19 rational separator. It does not establish minimal degree, eventual rank saturation, the limiting survivor fraction, physical low-energy weight, or originality.

## Exact certificate and characteristic-zero implication

Take the six ordered rational spinors (1,x_i) at x=(0,1,4,10,23,57). Evaluate on every one of their 720 permutations, using the following oriented perfect-matching bracket products: 01·23·45, 01·25·34, 03·12·45, 05·12·34, 05·14·23. Each product belongs to R_1, since each of the six carriers occurs once. Consequently every degree-d monomial in these five sections lies in R_d. No assertion that the selected monomials span the entire ring is needed.

Let E be the integer evaluation matrix with 720 rows and the degree-19 monomials as columns. The exact modular column-elimination fixture below finds 720 independent columns after examining 1,923 monomials, at both p=65521 and p=65519. Primality of both moduli was checked by trial division through their integer square roots. Multiplications use signed 64-bit intermediates. A nonzero modular minor is a nonzero integer minor, so rank(E over Q)=720. Thus there exists h in R_19 with rational coefficients whose evaluations are 1 at the identity ordering and 0 on each of the other 719 permutations. No explicit rational coefficient vector is required for the existence argument.

For any subgroup G of S6, use this same h on the subgroup orbit. The translate matrix M_(a,b)=a(bh) evaluated at the chosen spinors is a permutation matrix (up to inversion convention), hence has nonzero determinant in the domain R. This is precisely the hypothesis of the earlier two-injection proof. Reusing its checked equivariant multiplication inclusions and nearby-rank stability, now with d=19, replaces the previous shifts:

| Quantity | Previous full-S6 construction | New explicit orbit certificate |
|---|---:|---:|
| Carrier shift d | 719 | 19 |
| Common cutoff shift 3d | 2157 | 57 |

For the backwards comparison the cutoff must admit the prescribed subtraction; at quarter cutoff K=floor(n/4), K>=57 is equivalent to n>=228. Other hypotheses of the original asymptotic theorem, including the nearby-rank bounds, still apply. This is not a claim of an exact finite-rank formula at n=228 or a numerical bound on the unspecified O(n²) constant. The full-S6 trivial-isotype reduction and its leading 1/720 fraction remain unchanged. A smaller shift makes the theoretical comparison less coarse; no measured runtime improvement is claimed.

## Executed verification

g++ (Debian 14.2.0-19) 14.2.0, -O3 -std=c++17. Exact modular elimination; the second run changes only P, not the algorithm. Both runs printed:

    degree=19 rank=720 columns_examined=1923
    PASS full 720 point orbit evaluation rank at degree 19

The executed fixture blob at p=65521 is `98ccc003bc4fdee7c0bdc8ff8b32b63e4b5727b3`; at p=65519 it is `3f620048082688b9901bc40b173da1b17962e8bf`. An earlier exploratory sweep gave modular rank 719 at degree 18 for this configuration and prime, but this is NOT a characteristic-zero upper bound or proof of optimality, and is not used.

Save the exact following source as orbit.cpp and run `g++ -O3 -std=c++17 orbit.cpp -o orbit && ./orbit`. For the second run replace the modulus by 65519.

```cpp
#include <array>
#include <vector>
#include <algorithm>
#include <iostream>
#include <cassert>
#include <cstdint>
using namespace std;
constexpr int P=65521, N=720;
int norm(long long x){x%=P;return x<0?x+P:x;}
int mul(int a,int b){return int((1LL*a*b)%P);}
int power(int x,int k){int y=1;while(k){if(k&1)y=mul(y,x);x=mul(x,x);k>>=1;}return y;}
int main(){
 // five Catalan noncrossing matchings of six ordered points, with oriented brackets
 const int edges[5][6]={{0,1,2,3,4,5},{0,1,2,5,3,4},{0,3,1,2,4,5},{0,5,1,2,3,4},{0,5,1,4,2,3}};
 const array<int,6> x={0,1,4,10,23,57};
 vector<array<int,5>> orbit; array<int,6> p={0,1,2,3,4,5};
 do{array<int,5> v;for(int a=0;a<5;a++){v[a]=1;for(int b=0;b<6;b+=2)v[a]=mul(v[a],norm(x[p[edges[a][b+1]]]-x[p[edges[a][b]]]));}orbit.push_back(v);}while(next_permutation(p.begin(),p.end()));
 assert(orbit.size()==N);
 for(int d:{19,20}){
  vector<array<vector<int>,5>> powtab(N);
  for(int i=0;i<N;i++)for(int j=0;j<5;j++){powtab[i][j].resize(d+1);powtab[i][j][0]=1;for(int k=1;k<=d;k++)powtab[i][j][k]=mul(powtab[i][j][k-1],orbit[i][j]);}
  vector<vector<int>> piv(N);int rank=0,columns=0;vector<array<int,5>> witness;
  for(int a=0;a<=d&&rank<N;a++)for(int b=0;b<=d-a&&rank<N;b++)for(int c=0;c<=d-a-b&&rank<N;c++)for(int e=0;e<=d-a-b-c&&rank<N;e++){
   array<int,5> powers={a,b,c,e,d-a-b-c-e};vector<int> v(N,1);++columns;
   for(int i=0;i<N;i++)for(int j=0;j<5;j++)v[i]=mul(v[i],powtab[i][j][powers[j]]);
   for(int i=0;i<N;i++){if(!v[i])continue;if(piv[i].empty()){int inv=power(v[i],P-2);for(int j=i;j<N;j++)v[j]=mul(v[j],inv);piv[i]=move(v);++rank;witness.push_back(powers);break;}
    int f=v[i];for(int j=i;j<N;j++){int t=v[j]-mul(f,piv[i][j]);v[j]=t<0?t+P:t;}
   }
  }
  cout<<"degree="<<d<<" rank="<<rank<<" columns_examined="<<columns<<endl;
  if(rank==N){assert(witness.size()==N);cout<<"PASS full 720 point orbit evaluation rank at degree "<<d<<endl;return 0;}
 }
 return 1;
}
```

## Scope and next decision

Classical bracket invariants, polynomial interpolation, modular minors, and the earlier equidistribution proof are explicitly reused. No separate external or independent mathematical referee has reviewed this new improvement; the two arithmetic runs are same-algorithm corroboration, not independent peer review. The certified additive survey interval remains 229/384 to 101/128 as separate asymptotic bounds, not an exact limit. Keep the frozen manuscript and readiness B unchanged. The next substantive Track B target is the leading rank of the trivial isotype, not further small improvements to separator degree. Track A remains Calvin's primary actual-source, original-period low-frequency problem. Do not edit his receipt or claim a new physical result.
