# Exact two-shift rank with the minimal Taylor vanishing condition

December 8 UTC · Track B · additive. The [diagonal obstruction](JOINT-RANK-DIAGONAL-LIFT-OBSTRUCTION-2026-12-08.md) bounded every additional interior correction. For s=0 that bound is attained for **every** admissible q,a,c,T,J, not just at the first wider-gap example. Write m=a+c−2q−2 and use h=binom(q+2,2), h′=binom(q+1,2). Then
```
rank = 2(T+1)(J+1)h − J(2T+1)h′
       − (T−m)₊(J−2m−2)₊(q−m)₊ .
```
The statement remains conditional on admissibility of the original bracket family and its prior exact lift; it is an exact result for the supported coefficient problem over Q regardless. It does not claim an all-s formula.

## A codimension-one membership criterion at s=0

Let U=1−X, V=1−Y and M=VV₀+UV₁ as in the first interior report. The support of M is contained in the disjoint lower triangle T_(q+1) and high triangle (a,c+1)−T_(q+1). In fact multiplying V₀ by V or V₁ by U gives these coordinate/total caps, and the upper triangle's minimum degree is g=a+c−q≥q+3. Each element of M has vanishing order at least q+2 at (1,1); moreover its high-part coefficients sum to zero. The latter holds because the high parts are separately multiplied by V or U with no crossing into the lower triangle.

Conversely any polynomial on these triangles satisfying both restrictions belongs to M. To see this, for any prescribed high polynomial there is exactly one lower polynomial making the combined Taylor jet below order q+2 zero: translation to (1,1) is an isomorphism on polynomials of degree ≤q+1. The zero-sum restriction on the high support has codimension one. Thus this space has dimension |T_(q+1)|−1=(q+1)(q+4)/2. In M, the common syzygy of VV₀ and UV₁ consists of (Uh,−Vh). Simultaneous vanishing of their supported gap coefficients forces h to have low degree ≤q−1 or high degree ≥g (use the two identities h_e=Xh_(e−1)=Yh_(e−1) across q+1,…,g−1); coordinate caps leave the high triangle (a−1,c)−T_(q−1). Its vanishing order is at least q. The same lower-jet isomorphism leaves exactly h′ choices from the high triangle. Hence dim M=2h−h′=(q+1)(q+4)/2, proving the membership test by inclusion and equal dimension.

## A lift for every structurally possible obstruction

Use the α,γ,D,H of the earlier proof. Start from any allowed
```
P = b (X−Y) X^(a−q−1) Y^(c−q) Q,
```
where the homogeneous XY degree of Q is q−m−1, its A degree at most T−m−1, and b degree at most J−2m−3. Negative degree means no nonzero candidate. Set the gap coefficients c_(q+1+k)=D^(m−k)H^kP for k=0,…,m. Leave all c degrees ≥g zero. The initial coordinate divisors ensure deg_X P≤a−1−m, deg_Y P≤c−m, so the entire prescribed gap part has caps a−1,c. Choose the unique polynomial of degree ≤q canceling its Taylor jet below order q+1. This choice is coefficientwise and linear in P. It does not create endpoint or parameter-degree violations: all gap coefficients have a factor b and b degree at most J−2, A degree at most T−1. In particular the endpoint coefficients of c are zero.

Now (αU+γV)c=(D−H)c has no terms in the missing degrees q+2,…,g−1 by the recurrence, and its coordinate caps put its high part in the required triangle. Multiplication raises Taylor vanishing from q+1 to at least q+2. Its only high homogeneous part is −H c_(g−1), hence divisible by X−Y and zero at (1,1). The codimension-one characterization proves actual membership in M for each parameter coefficient. Matching interior coefficients lifts the relation by the previous two-shift decomposition; the zero endpoints were checked separately. Conversely that earlier theorem identifies the kernel of the map to P with the baseline relations. This proves equality to the entire structural parameter space, of dimension (T−m)₊(J−2m−2)₊(q−m)₊.

## Checks and limitations

The exact rational witness algorithm checks 50 complete narrow-window cases, q=2,…,5, recovering both first m=2 corners at q=3 for s=0, plus 64 wider-window individual basis lifts with several XY and A,b slots. For the tested edge m=q−1 and first parameter window, the exact Taylor solver rejects every tested s≥1 case; this does not establish a general bound for s>0. The fixture independently builds Taylor columns and both M generator spaces rather than assuming the codimension-one criterion. The [classical invariant ring](https://arxiv.org/abs/math/0607372) is background; this bounded-support formula is not a claim about ambient generators, full 25-cut rank, priority, or energy. Frozen manuscript and readiness B unchanged. Next: characterize the high-jet obstruction for s>0 or show the actual supported family implies a new outside-cut overlap.
