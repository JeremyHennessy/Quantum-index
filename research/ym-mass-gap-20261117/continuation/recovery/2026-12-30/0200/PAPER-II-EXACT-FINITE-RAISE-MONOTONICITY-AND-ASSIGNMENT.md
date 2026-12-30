# Paper II: exact finite-grade raise monotonicity and asymmetric assignment, beyond the B.2 asymptotic
2026-12-30 02:00 UTC, internal mathematical extension; frozen manuscripts unchanged. Reference [assembled B.2 December 16](../../../manuscript-partial-color/PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md) §§1,3, exact current branch. Section 3 explicitly restricts the existing strict comparisons to limiting function, not finite-q monotonicity. This result proves both strict finite statements conditional on the internally verified actual B.2 hereditary eleven-cut sum-rank theorem. It does not establish that theorem independently, extend to all proper cuts, assign physical energy, or claim worldwide originality.

## Theorem 1: exact assignment difference
Let n=8q+h, q>=1, h∈{0,...,7}, 0<=d,e<=q (here d=δ raised slot a, e=ε raised slot dleaf). Degree vector (n,n,n+2d,n,n,n+2e) in labels (X,Y,a,b,c,dleaf). Exact graph E=[Xa,Xb,Xc,Xdleaf,Ya,Yb,Yc,Ydleaf,ab,ac,XY]. Write K(n,d,e) literally surviving common-kernel dimension per B.2. For 0<=e<d<=q:
 K(n,d,e)−K(n,e,d) = (d−e)[q²+13q(d+e)−d²−e²+2h(d+e)+2q−d−e+2].
This is strictly positive because d²+e²≤q(d+e) and 2q−d−e+2≥2. Denominator dim Inv symmetric, so strict finite-grade survivor FRACTION ordering. Equality at d=e straightforward.

Proof via matching formula and ordinary CG: chord-free matchings (K_{2,4} spokes + XY) symmetric under swapping raises; chord ab and ac have same contribution by b↔c, cannot both appear. For ab used, residual weights for the single chord (q+d,q−d,n,n,n,n+2e) define T_n(d,e); allowed second XY,Xc,Yc (three options) give weights (q+d,q−d,q,q,n,n+2e) defining T_q(d,e). Other two second Xdleaf,Ydleaf and possible triples have residual weights symmetric under d↔e, so cancel. Thus Kdiff=2[−(T_n(d,e)−T_n(e,d))+3(T_q(d,e)−T_q(e,d))].
By pair fusion in spin units,
 T_L(d,e)=Σ_(j=d..q) Σ_(ℓ=0..L) Σ_(r=e..n+e) 1_{|j−r|<=ℓ<=j+r}, L=n or q.
For L=q the upper r bound irrelevant (j+ℓ<=2q<n); j,r<=q terms cancel on swap by symmetric triangle condition. The remainder r>q yields T_q(d,e)−T_q(e,d)=−1/2 Σ_(j=e..d−1) j(j+1): for fixed j, r=q+s up to q+j, number of ℓ is j−s+1.

For L=n, j,r<=q again cancel. Remaining difference is −I−II with
 I=Σ_(j=e..d−1)Σ_(r=q+1..n+e) #{ℓ∈[0,n]:triangle},
 II=Σ_(j=e..q)Σ_(r=n+e+1..n+d) # .
For r>q>=j count r−j..min(n,r+j). Summing r=q+1..n+j gives (n−q)(2j+1) (n≥8q) and removing r=n+e+1..n+j subtracts (j−e)(j−e+1)/2. Thus I=Σ_{j=e}^{d−1}[(n−q)(2j+1)−(j−e)(j−e+1)/2]. For II put r=n+s, sum j=s..q of j−s+1 ⇒ II=Σ_{j=e}^{d−1}(q−j)(q−j+1)/2. Combine to Kdiff=Σ_{j=e}^{d−1}[2(n−q)(2j+1)−(j−e)(j−e+1)+(q−j)(q−j+1)−3j(j+1)]. Elementary sum of quadratic yields displayed exact expression with 2n−3q=13q+2h. Independently verified by grouping actual matching/subset affine forms: set A=e,B=d−e−1,C=q−d, q=A+B+C+1, d=A+B+1, e=A. Subtract swapped grouped dictionaries, exactly 72 nonzero forms, each componentwise sign-definite in (A,B,C,h,1). Expanding those with nonnegative coefficients gives precisely 12 times result. Script included.

## Theorem 2: finite survivor fraction strictly increasing in EACH raise
For every q>=1,0<=h<=7, 0<=d,e<=q, the fraction K(n,d,e)/D(n,d,e) strictly increases under either allowed single integer increment. Therefore exact finite-grade minimal endpoint is both raises0, maximal both q, and Theorem1 controls assignment when unordered raises fixed. This is not inferred from leading cubic.

Prove by exact finite symbolic positivity certificate of 8 exhaustive regimes. To increase d by1 (d<q), set nonnegative A,B,C,h (h<=7):
 1 d>=e,d+e<q: (q,d,e)=(2A+B+C+1,A+B,A).
 2 d>=e,d+e>=q: (2A+B+C+2,A+B+C+1,A+B+1).
 3 d<e,d+e<q: (2A+B+C+2,A,A+B+1).
 4 d<e,d+e>=q: (2A+B+C+1,A+B,A+B+C+1).
Each covers exactly the corresponding integer inequalities by solving for nonnegative variables; second raise increment use same parametrizations with d,e swapped. Matching formula from B.2: for each of 38 graph matchings M, subtract from each endpoint of (i,j) in M its power (R_i+R_j)/2−q (R=(n,n,n+2d,n,n,n+2e)); for resulting degrees r_i set v_i=r_i+1, θ_J=Σv_i/2−Σ_{i∈J}v_i. Then 12K=Σ_{M,J}(-1)^(|M|+|J|)(θ_+−θ_+³), 12D same M empty. Compute affine 5-tuples in A,B,C,h,1 exactly. Group coefficients by equal θ before expanding. Every nonzero grouped form is componentwise nonnegative or nonpositive, except ±(B−1) in base K of some regimes. For B integer>=0 these are polynomial-safe: positive part of B−1 agrees with cubic polynomial even at B=0 (−1−(−1)^3=0); opposite 1−B never contributes nonzero (B=0 gives +1−1=0). No piecewise floating test. Keep each appropriate polynomial and compute cross P=144(K1 D0−K0 D1) by exact integer sparse convolution. Reproducible finite polynomial coefficient proof: every nonzero monomial coefficient strictly positive and constant coefficient strictly positive. Root independently implemented affine grouping/finite difference, matching enumeration and polynomial arithmetic; confirms all 8 reviewer results:
 first raise regimes1..4: (#nonzero,min,constant,max)
 (124,288,1347840,275755104)
 (125,576,60228144,892506240)
 (123,288,29883600,427621512)
 (124,288,1955520,322857360).
 second raise:
 (124,144,497664,138508704)
 (125,288,28882224,455448624)
 (123,144,16561584,233976216)
 (124,144,957888,171029808).
All degrees<=5 from exact cancellation; denominator D0,D1 positive (actual nonempty invariant spaces). As polynomial nonnegative on all nonnegative parameters (constant>0), proves strict increase for every admitted finite integer. This is a finite symbolic certificate covering infinite grades, not a numerical finite-grade fit. Exact attached code reproduces all positive coefficients and 72-form assignment identity. Agent also checked finite examples n=8 through100; not necessary for proof.

## Attribution/limitation
The matching rank equality is the project's existing B.2 theorem. Individual SU2 triple fusion and six-weight truncated cubic are classical; prior packet explicitly credits polygon-space volume and invariant theory. Finite ordering extends its own stated asymptotic conclusion. Classical AKLT powered-bracket and quantum LLL antecedents already credited. Whether these exact corollaries or underlying particular eleven-cut sum rank are new to world literature still unverified; no readiness change, publication, external referee or mass-gap inference. 
