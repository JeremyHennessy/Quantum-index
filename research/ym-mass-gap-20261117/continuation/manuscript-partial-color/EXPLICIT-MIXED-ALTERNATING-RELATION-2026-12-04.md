# Explicit mixed alternating relation in the complete 25-cut family at n=24, K=6

December 4, 2026 UTC. Track B. Base `c38f70915d9935eed5c3f15d7d389b2ab7e56ee1`. The [exact S6 character obstruction](COMPLETE-CUT-SYMMETRY-OBSTRUCTION-2026-12-04.md) forced at least one extra sign-type relation at n=24,K=6, despite matching exhaustion at the earlier [finite fixtures](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md). This note constructs a nonzero mixed relation in the actual cut domain and proves that the quotient by the known matching relations has sign multiplicity exactly one at this point. The rest of the kernel is not computed. Classical exterior algebra, Clebsch–Gordan theory and finite rational elimination are the inputs. No publication-priority or independent-review claim for this new calculation.

## 1. Alternating cut domain

Use V=Sym^24(C²), with monomial basis v_j=x^(24-j)y^j for 0<=j<=24, and the operators

    E v_j=j v_(j-1), F v_j=(24-j)v_(j+1), H v_j=(24-2j)v_j.

They act by the derivation rule on exterior powers. Let H_inv=Inv(V^⊗6) and let C_cut be the direct sum of the 15 pair and 10 triple soft cut ranges (one for each unordered cut), with inclusive highest-weight cutoff K=6. Write S:C_cut→H_inv for the sum map. The matching kernel submodule M is that of the [reviewed matching theorem](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md), valid here since q=floor(K/2)=3 and n>=6q+2.

Identify the carrier-sign isotype of V^⊗6 with wedge^6 V using the exterior product map pi(v_1⊗...⊗v_6)=v_1∧...∧v_6. Its inverse on the exterior space is the normalized alternating tensor lift. This identification is algebraic, not a statement about the angles or norm of the original soft projections. For a fixed cut, a vector in its slot transforming by sign under its stabilizer has an alternating orbit lift to C_cut: take the sum of its signed translates over cosets of the stabilizer, divided by the orbit size (15 or 10). This is well defined since stabilizer action is by sign. Composing with S and then pi gives exactly the exterior product of the initial slot vector: pi(g v)=sgn(g)pi(v). Consequently each column computed below is the actual image of a specified sign-type domain element, with no unknown relative factors between the pair and triple orbit lifts.

The sign domain in the pair slots is identified by this lift with the low-spin singlets of (wedge^2 V)⊗(wedge^4 V). The exterior weight counts give multiplicities for spins of highest weights 0,2,4,6 respectively:

    wedge^2: 0,1,0,1
    wedge^3: 0,1,0,2
    wedge^4: 4,0,7,4.

Only k=6 occurs on both sides of the pair cut. Choose a highest vector a of weight 6 in wedge^2 and a basis b_1,...,b_4 of the four-dimensional highest space of weight 6 in wedge^4. Each yields a singlet in the admitted pair range,

    p_i = sum_(l=0)^6 (-1)^l F^l a ⊗ F^(6-l) b_i.

There is no binomial coefficient in this convention: E F^l a=l(6-l+1)F^(l-1)a and the two adjacent terms cancel. F kills the sum by the same ladder identity or direct reindexing. The summands are tensor products in the fixed two and four carrier slots, with the normalized alternating lifts within the two groups understood.

For the triple slot, the two sides are wedge^3 V. The block swap of three carriers and three carriers is an odd permutation; the weight-k singlet exchanges with sign (-1)^k. Here k is even, so one takes the antisymmetric combination of distinct multiplicity copies. The multiplicity-one k=2 contributes none and k=6 contributes exactly one. For a highest basis c,d of the k=6 space of wedge^3, define

    t(c,d)=sum_(l=0)^6 (-1)^l F^l c ⊗ F^(6-l) d,
    t=(t(c,d)-t(d,c))/2.

The normalized tensor lift of t has the correct sign under every stabilizer element, including exchange of the sides, and lies in the admitted triple range. In exterior product coordinates its image is the exterior contraction of t(c,d) alone because exchanging two degree-three forms gives minus and k=6 is even.

Thus the four pair orbit lifts and this one triple orbit lift form a basis of the five-dimensional alternating cut domain; write them as P_i and Q before applying S. In the rest of the note use p_i^w and t^w for their images under pi S, computed by replacing tensor product by exterior multiplication in the displayed formulas.

## 2. Exact rank and relation

The ambient sign multiplicity is 2, since the dimensions of weight zero and weight two in wedge^6 V are 4370 and 4368. Generate each exterior basis in lexicographic order on increasing tuples of j, use the exact integer E matrices, and obtain their nullspaces by SymPy 1.14.0 DomainMatrix over ZZ. Remove the positive gcd of every returned row (keep the returned sign). These conventions plus the executed script below specify the normalization of all highest vectors. The weight-six basis sizes are:

| exterior power | weight 6 | weight 8 | highest multiplicity | supports of primitive highest vectors |
|---|---:|---:|---:|---|
| 2 | 11 | 10 | 1 | 11 |
| 4 | 351 | 347 | 4 | 295, 329, 343, 345 |
| 3 | 71 | 69 | 2 | 68, 69 |

The five image supports contain 4018, 4040, 4040, 4040 and 3906 nonzero coefficients respectively. They are all killed by E and F; the script verifies this directly in exterior coordinates as well as checking the full ladders and independence of each highest basis.

An explicit two-row minor of the first two columns has rows indexed by

    (0,1,8,18,21,24), (0,1,10,16,21,24)

and matrix

    [   59757687360   -2240913276000 ]
    [ -149394218400  -43533475241760 ].

Its determinant is -2936239290561597974553600, nonzero. Hence the pair columns already span the entire ambient two-dimensional sign space. The last column is nonzero (its coefficient on the second listed row is -89385120), and the following three integer relations hold on EVERY weight-zero coordinate:

    -54 p_1^w +16 p_2^w +7 p_3^w = 0,
    1008 p_1^w +30 p_2^w +13 p_4^w = 0,
    -7425 p_1^w -198 p_2^w +108842279 t^w = 0.

The last equality is therefore an explicit relation in the original cut domain:

    -7425 P_1 -198 P_2 +108842279 Q ∈ ker S.

It is not in M because its triple-slot component is nonzero, whereas every matching relation is supported only on pair slots. The first two displayed relations are independent and span the two-dimensional sign kernel of the pair-only map. The earlier direct sign multiplicity computation gives dim M_sign=2, so those first two relations exhaust M_sign. Since the full sign domain has dimension five and the full sign image has dimension two, the sign kernel has dimension three and the unmatched quotient has dimension exactly one. This proves existence, the actual mixed origin and uniqueness modulo M in this symmetry sector; it does not assert uniqueness of unmatched relations across all S6 irreducibles, or exact total rank 4919.

## 3. Executed reproducibility

Python 3.13.5, SymPy 1.14.0. All coefficients are integers or exact rationals; no floating-point calculation or modular inference is used. The first diagnostic calculation solved the full five-column matrix by rational nullspace and returned the three relations. The final fixture rechecks the relations on every ambient coordinate, and reconstructs the final three columns using just the two-row nonzero minor, independently of the full-matrix nullspace. This is a second algebraic check, not an independent external or mathematical referee.

```python
from itertools import combinations
from collections import defaultdict
from math import gcd
from functools import reduce
from hashlib import sha256
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ, Matrix

n=24
k=6

def basis(d,w):
    return [a for a in combinations(range(n+1),d) if d*n-2*sum(a)==w]

def act(v,down=False):
    out=defaultdict(int)
    for a,c in v.items():
        for i,j in enumerate(a):
            t=j+1 if down else j-1
            if t<0 or t>n or t in a: continue
            b=a[:i]+(t,)+a[i+1:]
            out[b]+=c*((n-j) if down else j)
    return {a:c for a,c in out.items() if c}

def primitive(v):
    g=reduce(gcd,v.values(),0)
    return {a:c//g for a,c in v.items()} if g else {}

def digest(v):
    return sha256('\n'.join(','.join(map(str,a))+':'+str(c) for a,c in sorted(v.items())).encode()).hexdigest()

def highs(d,w):
    src=basis(d,w); tar=basis(d,w+2); ix={a:i for i,a in enumerate(tar)}
    mat=defaultdict(dict)
    for j,a in enumerate(src):
        for b,c in act({a:1}).items(): mat[ix[b]][j]=ZZ(c)
    M=DomainMatrix(dict(mat),(len(tar),len(src)),ZZ)
    out=[primitive({a:int(c) for a,c in zip(src,row) if c}) for row in M.nullspace().to_list()]
    assert len(out)==len(src)-len(tar)
    assert all(not act(v) for v in out)
    assert Matrix([[v.get(a,0) for v in out] for a in src]).rank()==len(out)
    print('highest basis',d,w,len(src),len(tar),'multiplicity',len(out),'supports',[len(x) for x in out])
    return out

def wedge(a,b):
    out=defaultdict(int)
    for x,c in a.items():
        for y,e in b.items():
            if set(x)&set(y): continue
            s=(-1)**sum(i>j for i in x for j in y)
            out[tuple(sorted(x+y))]+=s*c*e
    return {a:c for a,c in out.items() if c}

def ladder(a,k):
    v=[a]
    for l in range(1,k+1):
        v.append(act(v[-1],True))
        assert act(v[l])=={x:l*(k-l+1)*z for x,z in v[l-1].items()}
    assert not act(v[-1],True)
    return v

def singlet(a,b,k):
    af=ladder(a,k);bf=ladder(b,k);w=defaultdict(int)
    for l in range(k+1):
        for x,c in wedge(af[l],bf[k-l]).items():w[x]+=(-1)**l*c
    w={a:c for a,c in w.items() if c}
    assert not act(w) and not act(w,True)
    return w

counts={(d,w):len(basis(d,w))-len(basis(d,w+2)) for d in (2,3,4) for w in (0,2,4,6)}
print('low exterior multiplicities',counts)
assert [counts[4,w] for w in (2,6)]==[0,4]
assert [counts[3,w] for w in (0,2,4,6)]==[0,1,0,2]
assert [counts[2,w] for w in (0,2,4,6)]==[0,1,0,1]
ambient=basis(6,0); target=basis(6,2)
assert (len(ambient),len(target))==(4370,4368)
a,=highs(2,6); B=highs(4,6); c,d=highs(3,6)
P=[singlet(a,b,k) for b in B];T=singlet(c,d,k);C=P+[T]
assert singlet(d,c,k)=={x:-z for x,z in T.items()}
assert T
for i,v in enumerate([a,*B,c,d]): print('highest digest',i,digest(v))
print('image supports',[len(v) for v in C]); print('image digests',[digest(v) for v in C])
rows=((0,1,8,18,21,24),(0,1,10,16,21,24))
M=Matrix([[v.get(r,0) for v in C] for r in rows])
det=M[:,:2].det()
assert det==-2936239290561597974553600
print('two-row witness',M.tolist(),'pair determinant',det)
relations=[(-54,16,7,0,0),(1008,30,0,13,0),(-7425,-198,0,0,108842279)]
for r in relations:
    assert all(sum(q*v.get(z,0) for q,v in zip(r,C))==0 for z in ambient)
print('exact integer relations',relations,'coefficient checks',len(ambient)*len(relations))
for i in (2,3,4):
    xy=M[:,:2].inv()*M[:,i]
    assert all(C[i].get(z,0)==xy[0]*P[0].get(z,0)+xy[1]*P[1].get(z,0) for z in ambient)
    print('independent two-row reconstruction',i,tuple(xy))
assert all(set(v).issubset(ambient) for v in C)
print('PASS: exact pair rank 2; total sign rank 2; one unmatched mixed relation modulo M_sign')
```

Observed final output:

    low exterior multiplicities {(2, 0): 0, (2, 2): 1, (2, 4): 0, (2, 6): 1, (3, 0): 0, (3, 2): 1, (3, 4): 0, (3, 6): 2, (4, 0): 4, (4, 2): 0, (4, 4): 7, (4, 6): 4}
    highest basis 2 6 11 10 multiplicity 1 supports [11]
    highest basis 4 6 351 347 multiplicity 4 supports [295, 329, 343, 345]
    highest basis 3 6 71 69 multiplicity 2 supports [68, 69]
    highest digest 0 27e564f384d72d693dd1d80ab7cff059f9187c6991e0ec04079af73c8a77f8d9
    highest digest 1 3ac728bf779ff07b60dd89f8ab54128ee4cd13acc8aa327a6bdd3a4e6190fd99
    highest digest 2 5acbfab4e49a6dd242b660db84d78cca218ec442849f4cdc0e02aee208b1a878
    highest digest 3 418a5e9391fcc4ce7a601529233edd5934e620fa1852b5242f1c31bd0184662f
    highest digest 4 5e3bda168dc67ed8fb537510904ddae25302956fb10b86df785642321d0474f4
    highest digest 5 a94340a540c84c7ea89b916889478f7710c650e071331c2d05973012a996c7ab
    highest digest 6 b44302b09049f603b05afca1c92e4ac4d1262d43b2aa546688849ac8f52c0763
    image supports [4018, 4040, 4040, 4040, 3906]
    image digests ['3904261dd2f94bde9edc883896f86a0b53dfd2d1c3abf47912de87c3d6263081', 'b69b053f6621236ab689f020f108bb757287a5593b5a36ff346462dd9b11ed69', 'e8c8eea7b1382c18d357d2789f3d07c568a7920b9239ccceeb5f6e696e8a202b', '8fea377c5a113b03a7ef1b730e7a45f4361758a1c7aa4cad936be4fcc56768c8', '90c171e5bd0ae0ac4ba96f6412fe15f22e4f608c17f51d7d66d30f2c74121939']
    two-row witness [[59757687360, -2240913276000, 5583075361920, 537819186240, 0], [-149394218400, -43533475241760, 98352616582080, 112045663800000, -89385120]] pair determinant -2936239290561597974553600
    exact integer relations [(-54, 16, 7, 0, 0), (1008, 30, 0, 13, 0), (-7425, -198, 0, 0, 108842279)] coefficient checks 13110
    independent two-row reconstruction 2 (54/7, -16/7)
    independent two-row reconstruction 3 (-1008/13, -30/13)
    independent two-row reconstruction 4 (7425/108842279, 198/108842279)
    PASS: exact pair rank 2; total sign rank 2; one unmatched mixed relation modulo M_sign

The 13,110 coefficient equalities and further 13,110 two-row reconstruction equalities include zero coordinates; they are not independent experiments or independent mathematical referees. The digests specify the exact highest-vector and image normalizations used for the integer coefficients; an alternative exact nullspace basis changes the coefficient list but not the relation multiplicity.

## Disposition

The character obstruction is now realized by an actual relation with a nonzero triple-slot component, and the alternating-sector relation count is closed at n=24,K=6. This narrows the next manuscript investigation to unmatched relations in other isotypes and the growing-cutoff family; there is no proof that the finite defect disappears at a later threshold. The overall survivor lower bound 2906 at n=24 remains a bound rather than an exact count; the known asymptotic interval and frozen manuscript are unchanged. Track B selected for this bounded cycle because the concurrent research has isolated the collective halo's spectral weight as the unresolved Track A obstacle, and the explicit alternating relation is a decisive reachable follow-up rather than repeating local screening. The [original halo spectral comparison](../2026-12-04-actual-wilson-halo-original-period-spectral-error.md) remains a measurement reduction, not a physical infrared estimate. No full interacting stress-source bound, inverse moment, physical threshold, continuum construction, or mass-gap proof. Readiness B, originality unresolved, new result pending independent internal mathematical review. Preserve authoritative Calvin receipt, previous register, frozen paper, approved application, main, scheduler. No Phase 15, publication or outreach.
