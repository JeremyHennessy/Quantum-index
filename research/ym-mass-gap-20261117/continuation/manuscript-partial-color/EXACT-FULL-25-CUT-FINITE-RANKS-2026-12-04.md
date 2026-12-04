# Exact complete 25-cut ranks at five finite quarter-cutoff fixtures

December 4, 2026 UTC. Track B, additive research on base `d490dbecab3fd47933be0a37c2d857883600b77b`. This tests the complete equal-weight six-carrier soft-filter family (15 pair cuts and 10 triple cuts, complements counted once), rather than another subfamily. The [full matching relation bound](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) supplies a characteristic-zero upper bound on the removed rank in its stated finite regime. We compare it with independently generated bracket columns and exact integer/modular elimination. The n=16 and n=20 fixtures attain that upper bound. This is an exact finite-dimensional result, not a growing-quarter theorem, scientific-priority certification or statement about physical low energies.

## Plain-language result

Our manuscript's filters remove certain mathematical directions from a space of gauge-invariant states. We previously proved bounds on how many remain. For five specific finite sizes we can now count the survivors of ALL of the filters exactly. At two larger tested sizes, every relation among the cut ranges is already explained by the known matching relations. At smaller sizes extra relations occur. These counts are not the proportion of physical low-energy particles or a percentage of the mass-gap problem solved. The frozen manuscript and its readiness B classification are unchanged.

## 1. A complete constructive basis, with the actual cut spin

Use V_n=Sym^n(C²) on six labeled carriers. The invariant polynomials have degree n separately in each spinor v_i. Let [ij]=det(v_i,v_j). In a given linear order of the six carriers, choose r_i of the n strands of carrier i to close previously open strands, with 0<=r_i<=min(n,h_(i-1)). Put

    h_0=0, h_i=h_(i-1)+n-2r_i, h_6=0.

Match the closing strands to the top of a last-in-first-out stack of previously open carrier labels, then open the remaining n-r_i strands at i. The resulting noncrossing bracket monomial is uniquely determined by the path. Each h_i follows precisely the ordinary Clebsch–Gordan recursion V_h tensor V_n=direct sum V_(h+n-2r). Thus the number of paths is exactly the singlet multiplicity

    D_n=(n+1)(n²+2n+2)/2.

For independence, dehomogenize all carriers as (1,t_i) and use lexicographic monomial order with t_1>...>t_6 in the chosen carrier order. The leading monomial of each bracket [ij], i<j, is -t_i. Consequently the leading exponents of each diagram are (n-r_i)_i, uniquely determining the path. Distinct diagrams have distinct leading monomials. Dehomogenization is injective for polynomials of fixed multidegree, so the D_n diagrams form a basis. This is an elementary version of the classical noncrossing SL(2) invariant basis; the basis itself is not claimed original.

For a cut A, permute the carrier order to put A first. Select precisely those paths with h_|A|<=K, where K is the inclusive highest-weight cutoff. Exactly h_|A| bracket strands cross the cut. All internal brackets are invariant under SU(2) acting on the A variables alone. The remaining h_|A| factors are linear in an A spinor, and their span under the A-side action has highest weight at most h_|A| (a subquotient of the corresponding tensor power of fundamentals). Thus these diagrams lie in the actual sum of admitted A-side spin sectors; no assertion is needed that each is a pure spin eigenvector. Their count is the sum of the corresponding left/right Clebsch–Gordan multiplicity products, i.e. the full cut rank. Independence of the full ordered basis makes this a basis of the actual soft cut range. Permuting back to the original carrier order changes only bracket labels and an overall sign. Every cut is included once.

With K<n, put q=floor(K/2) and k=K-((K-n) mod 2) (the largest admitted triple label with the parity of n). In the tested cases k>=0. The earlier rank formulas are

    R2=(n+1)(q+1)^2-q(q+1)(q+2)/2,
    R3=binom(k+3,3).

We explicitly check the generated number of columns for every one of the 25 cuts against these formulas. The combined rank, not the sum of individual ranks, is required. Identical bracket diagrams can be removed from the combined matrix, since this preserves the span.

## 2. Integer coefficient matrix on an injective chart

In the original label order fix carriers 5 and 6 to (1,0) and (0,1), and carriers 1..4 to (1,t_i). Orient every bracket by the original increasing index. A bracket with carrier 6 is 1, one with carrier 5 is -t_i, and the others are t_j-t_i. Each column expands as an integer polynomial of total degree 2n in four variables, with individual exponent at most n. The restriction is injective on multihomogeneous SL(2)-invariant polynomials: on the dense open set where [56] and each [i6] for i<=4 are nonzero, an SL(2) change of frame followed by nonzero individual spinor scalings places the six projective carriers in this chart. If an invariant polynomial vanishes on the chart, homogeneity and invariance make it vanish on that dense open set, hence identically. This also proves that the coefficient matrix measures the actual vector-space rank, not just rank on a special degenerate evaluation.

Exact characteristic-zero elimination can be done by primitive integer columns: remove the gcd of all coefficients; for existing pivot u and incoming v with leading coefficients a and b at the same row, replace v by (a/gcd(a,b))v-(b/gcd(a,b))u and again remove content. These are invertible rational column elimination operations on the span together with the retained pivots. For an independent lower certificate, reduce the original integer matrix modulo a prime. The existence of a nonzero minor modulo p implies a nonzero integer minor, so modular rank is a characteristic-zero LOWER bound on the removed rank. Multiple primes alone never give an upper bound.

## 3. Exact results and matching relation saturation

The previously reviewed bound (for n>=6q+2) is

    U=15 R2 -45 J2 +15 J3 +10 R3,
    J2=(q+1)(2q²+4q+3)/3,
    J3=(q+1)^3-q(q+1)(q+2)/2.

It supplies rank<=min(D_n,U) because the independent matching relations are in the kernel of the sum map from the individual cut slots. It does NOT imply equality in general. We establish equality at n=4,16,20 by a modular lower certificate reaching U; n=8 and 12 are established by exact primitive integer elimination. In all five cases K=floor(n/4)=n/4.

| n | inclusive K | triple k | ambient D_n | pair R2 | triple R3 | U | exact removed rank | exact survivors | survivor fraction |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 4 | 1 | 0 | 65 | 5 | 1 | 55 | 55 | 10 | 2/13 |
| 8 | 2 | 2 | 369 | 33 | 10 | 400 | 335 | 34 | 34/369 |
| 12 | 3 | 2 | 1105 | 49 | 10 | 640 | 635 | 470 | 94/221 |
| 16 | 4 | 4 | 2465 | 141 | 35 | 1835 | 1835 | 630 | 126/493 |
| 20 | 5 | 4 | 4641 | 177 | 35 | 2375 | 2375 | 2266 | 2266/4641 |

For n=16 and n=20 equality means the dimension of the entire kernel of the 25-slot sum map is exactly 45 J2-15 J3, equal to the proven dimension of the matching-relation submodule already embedded in it. Consequently every relation in these particular finite tests is generated by that submodule. In particular the triple ranges are independent modulo the full pair sum in these fixtures. At n=12 there are five additional independent relation dimensions beyond the matching submodule; at n=8 there are 65. These are concrete controls against claiming universal equality merely from the pair matching argument. The strong finite-size and parity fluctuations in the survivor fractions prevent extrapolating these five values to an asymptotic fraction. The established liminf 229/384 and limsup 53/64, and the frozen manuscript interval, are unchanged.

## 4. Reproduction

The following Python 3 script is the executed basis and coefficient generator, with primitive integer elimination and modular reference solver. It generates the exact input matrices for the faster GMP/C++ solver shown after it. The normal invocation `python full_rank.py 4 8 12` ran the Python solver for 4 and 8, and began 12 before the execution time limit; the exact 12 rank was subsequently completed with the GMP solver. The n=16 GMP exact run was stopped at a 13-second diagnostic limit and is not counted as a completed exact elimination; the matching upper bound plus exact modular lower bound supplies its exact characteristic-zero rank instead. The n=20 rank uses the same rigorous sandwich. The finite results do not rely on floating point arithmetic.

```python
from itertools import combinations
from collections import Counter
from functools import lru_cache
from math import comb, gcd
import sys

@lru_cache(None)
def diagrams(n):
    out=[]
    def rec(i,stack,edges,levels):
        if i==6:
            if not stack: out.append((tuple(sorted(Counter(edges).items())),levels))
            return
        for r in range(min(n,len(stack))+1):
            new=stack[:len(stack)-r]
            ee=edges+[(u,i) for u in (stack[-r:] if r else [])]
            new += [i]*(n-r)
            if len(new)>(5-i)*n: continue
            rec(i+1,new,ee,levels+(len(new),))
    rec(0,[],[],())
    return tuple(out)
def moved(diagram,order):
    return tuple(sorted((tuple(sorted((order[i],order[j]))),m)
                        for (i,j),m in diagram))
def cols(n,K):
    ds=diagrams(n)
    assert len(ds)==(n+1)*(n*n+2*n+2)//2
    cc={}; U=set()
    cuts=list(combinations(range(6),2))+[s for s in combinations(range(6),3) if 0 in s]
    for A in cuts:
        order=A+tuple(i for i in range(6) if i not in A)
        c=[moved(d,order) for d,levels in ds if levels[len(A)-1]<=K]
        assert len(c)==len(set(c))
        cc[A]=len(c);U.update(c)
    return ds,cc,sorted(U)
@lru_cache(None)
def polynomial(d):
    p={(0,0,0,0):1}
    for (i,j),m in d:
        if j==5:continue
        if j==4:
            z={}
            for a,c in p.items():
                b=list(a);b[i]+=m;z[tuple(b)]=c*(-1)**m
            p=z;continue
        z={}
        for a,c in p.items():
            for k in range(m+1):
                b=list(a);b[i]+=k;b[j]+=m-k;b=tuple(b)
                z[b]=z.get(b,0)+c*(-1)**k*comb(m,k)
        p={a:c for a,c in z.items() if c}
    return p
def modrank(cs,p):
    piv={}
    for col in cs:
        v={k:c%p for k,c in col.items() if c%p}
        while v:
            k=min(v);c=v[k]
            if k not in piv:
                a=pow(c,-1,p);piv[k]={j:w*a%p for j,w in v.items()};break
            for j,w in piv[k].items():
                x=(v.get(j,0)-c*w)%p
                if x:v[j]=x
                elif j in v:del v[j]
    return len(piv)
def rational_rank(cs):
    piv={}
    for col in cs:
        v=col.copy()
        while v:
            k=min(v);c=v[k]
            if k not in piv:
                g=0
                for x in v.values():g=gcd(g,x)
                if c<0:g=-g
                piv[k]={j:x//g for j,x in v.items()};break
            u=piv[k];a=u[k];g=gcd(a,c);a//=g;c//=g
            if a!=1:v={j:w*a for j,w in v.items()}
            for j,w in u.items():
                x=v.get(j,0)-c*w
                if x:v[j]=x
                elif j in v:del v[j]
            if v:
                g=0
                for x in v.values():
                    g=gcd(g,x)
                    if g==1:break
                if g>1:v={j:w//g for j,w in v.items()}
    return len(piv)
def prepare(n):
    K=n//4;ds,cc,U=cols(n,K)
    q=K//2;k=K-((K-n)%2)
    R2=(n+1)*(q+1)**2-q*(q+1)*(q+2)//2
    R3=comb(k+3,3)
    assert all(v==(R2 if len(A)==2 else R3) for A,v in cc.items())
    polys=[polynomial(d) for d in U]
    assert all(c and all(sum(k)==2*n and max(k)<=n for k in c) for c in polys)
    rows=sorted(set().union(*(c.keys() for c in polys)));ix={k:i for i,k in enumerate(rows)}
    print(n,K,len(ds),len(U),len(rows))
    with open(f'matrix{n}.txt','w') as f:
        print(len(rows),len(U),file=f)
        for col in polys:
            print(len(col),*(z for a,c in sorted(col.items()) for z in (ix[a],c)),file=f)
    return polys
if __name__=='__main__':
    for n in map(int,sys.argv[1:] or ['4','8','12','16','20']):
        p=prepare(n)
        if n<=8:
            print('exact Q rank',rational_rank(p))
            for prime in (1009,10007,65521):print(prime,modrank(p,prime))
```

The generator above consolidates the original full_rank.py and generate_matrix.py into one reproducible listing. The output files use zero-based sorted exponent-row indices. The following two compiled solvers read those same files. Exact rank at n=12 was computed by primitive GMP integers (g++ -O3 rank.cpp -o rank -lgmpxx -lgmp):

```cpp
#include <bits/stdc++.h>
#include <gmpxx.h>
using namespace std;
using Z=mpz_class;
int main(int argc,char** argv){
 ifstream f(argv[1]);int m,n;f>>m>>n;
 vector<map<int,Z>> pivot(m);int rank=0;Z a,b,g;
 for(int c=0;c<n;c++){
  int t;f>>t;map<int,Z> v;
  for(int j=0;j<t;j++){int r;Z a;f>>r>>a;v[r]=a;}
  while(!v.empty()){
   int k=v.begin()->first;b=v.begin()->second;
   if(pivot[k].empty()){
    g=0;for(auto &z:v){mpz_gcd(g.get_mpz_t(),g.get_mpz_t(),z.second.get_mpz_t());if(g==1)break;}
    if(b<0)g=-g;if(g!=1)for(auto &z:v)z.second/=g;
    pivot[k]=move(v);rank++;break;
   }
   auto &u=pivot[k];a=u.begin()->second;
   mpz_gcd(g.get_mpz_t(),a.get_mpz_t(),b.get_mpz_t());a/=g;b/=g;
   if(a!=1)for(auto &z:v)z.second*=a;
   for(auto &z:u){auto &q=v[z.first];q-=b*z.second;if(q==0)v.erase(z.first);}
   if(!v.empty()){
    g=0;for(auto &z:v){mpz_gcd(g.get_mpz_t(),g.get_mpz_t(),z.second.get_mpz_t());if(g==1)break;}
    if(g>1)for(auto &z:v)z.second/=g;
   }
  }
 }
 cout<<"exact integer rank "<<rank<<"\n";
}
```

The modular solver (g++ -O3 modrank.cpp -o modrank) uses exact residue arithmetic in the three specified primes. For the finite matrices here input integers fit signed 64-bit; this implementation is not asserted safe for arbitrarily growing n without revisiting that bound.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char** argv){
 ifstream f(argv[1]);int m,n,p=argc>2?atoi(argv[2]):1009;f>>m>>n;
 vector<vector<pair<int,int>>> piv(m);vector<int> v(m),inv(p);
 inv[1]=1;for(int i=2;i<p;i++)inv[i]=(p-(long long)(p/i)*inv[p%i]%p)%p;
 int rank=0;
 for(int c=0;c<n;c++){
  fill(v.begin(),v.end(),0);int t;f>>t;
  for(int j=0;j<t;j++){int r;long long a;f>>r>>a;v[r]=(a%p+p)%p;}
  for(int k=0;k<m;k++){
   if(!v[k])continue;int b=v[k];
   if(piv[k].empty()){
    int a=inv[b];for(int j=k;j<m;j++)if(v[j])piv[k].emplace_back(j,(long long)v[j]*a%p);
    rank++;break;
   }else for(auto [j,w]:piv[k])v[j]=(v[j]+p-(long long)b*w%p)%p;
  }
 }
 cout<<p<<" rank "<<rank<<"\n";
}
```

Recorded execution:

| n | distinct columns | used coefficient rows | rank mod 1009 | mod 10007 | mod 65521 | completed exact integer elimination |
|---:|---:|---:|---:|---:|---:|---:|
| 4 | 69 | 85 | 55 | 55 | 55 | 55 (Python) |
| 8 | 543 | 489 | 335 | 335 | 335 | 335 (Python) |
| 12 | 783 | 1469 | 635 | 635 | 635 | 635 (GMP) |
| 16 | 2362 | 3281 | 1835 | 1835 | 1835 | not completed; matching bound proves equality |
| 20 | 2902 | 6181 | 2375 | not run | not run | not run; matching bound proves equality |

Exact counts at 16 and 20 require only one of the nonzero modular minors plus the already reviewed bound, not agreement of several primes. The script is a finite arithmetic certificate, not external mathematical review. The constructive basis/count argument and scope should receive independent internal review before any change to readiness or a growing-family theorem. No claim of a novel invariant basis. Further priority work must establish the relation to classical SL(2) invariant straightening and determine whether the matching relation kernel exhausts the full cut family at sufficiently large quarter cutoff. This is a more sharply testable question than repeating subfamily counts.

## Disposition

The full finite family is now counted at five explicit quarter-cutoff points, including two nontrivial cases where matching relations exhaust the kernel. At n=8 and 12 extra relations survive. A growing-quarter exact rank theorem remains open, as does originality. This is an additive Track B investigation chosen because repeated local Track A reductions leave the same coherent Wilson covariance unresolved. It does not bound that covariance, the critical stress inverse moment or the mass gap. Preserve the frozen manuscript, prior numerical interval, existing research receipt and main/production layout. No Phase 15, publication, outreach or priority certification.
