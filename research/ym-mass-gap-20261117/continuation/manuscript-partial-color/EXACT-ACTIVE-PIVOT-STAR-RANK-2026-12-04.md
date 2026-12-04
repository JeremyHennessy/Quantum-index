# Exact star rank with an active oversized pivot

December 4, 2026 UTC. Additive Track B. Extends the [overlapping star-pair formula](EXACT-OVERLAPPING-STAR-PAIR-RANK-2026-12-04.md) to a different regime. At least one active carrier must have enough degree to serve as a translation pivot. This does not treat six equal positive labels at the quarter cutoff.

## Proposition

Use the earlier star notation: center highest weight s, five leaf weights n_i, degree d=(sum n_i−s)/2, and active lowering amounts q_i=ceil((n_i+s−K_i)/2), with the earlier inactive, empty, full, and parity conventions. The soft range i in the fixed-center-spinor chart is the kernel of D=sum_i ∂_i in homogeneous degree d subject to individual caps n_j, with the cap of i reduced to a_i=n_i−q_i.

Choose an active pivot h with n_h≥d and t=a_h in [0,d−1]. Put u=d−t−1. For the four nonpivot variables, write C_v for the unrestricted cap box of degree v, with caps n_i (i≠h); write C_{i,v} for the box with the single active cap i reduced. Assume that dim C_{i,d}≥dim C_{i,u} for every active nonpivot i. Then the survival dimension is

```
min(dim C_d, dim C_u) − |union of the nonpivot reduced boxes in degree u|.
```

Here the union counts distinct monomials. If dim C_d≥dim C_u, the answer is the coefficient at degree u−sum δ_i in the product of geometric polynomials with caps n_i−δ_i, where δ_i=a_i+1 for active nonpivot cuts and zero otherwise. A negative degree gives zero.

The dimension tests are finite arithmetic. Two sufficient shortcuts for an individual box are cap sum S≥d+u, or an individual cap ≥d. There is no pair-box surjectivity assumption. In particular this result is not a formal claim that all properly overlapping cap families have exact inclusion–exclusion.

## Proof

Translation invariance gives the unique form F(z)=g(z_i−z_h : i≠h), with g=F|_{z_h=0}. For nonpivot i, cap e_i≤n_i (or ≤a_i) holds precisely when the corresponding cap holds for g: one implication follows by substitution, the other by setting z_h=0. Since n_h≥d, the original pivot imposes no constraint. The reduced pivot cap t holds precisely when the Taylor coefficient in z_h of order t+1 vanishes identically, i.e. A g=0 for A=(sum_{i≠h}∂_i)^(t+1). All higher coefficients then vanish.

On any cap box of sum S, A is a power of the SU(2) raising operator from weight S−2d to weight S−2u, in the polynomial product basis. The sets of irreducible strings containing these respective weights are nested: at common parity they are exactly the strings with highest weight at least the corresponding absolute weight. Hence the cross-weight rank is the smaller of the source and target dimensions, including zero spaces. This is the ordinary box Lefschetz calculation, not the new rank result. If S≥d+u then the target absolute weight is no smaller than the source one. If there is a cap ≥d, ordinary integration in that variable gives a right inverse of D at all the requisite degrees: with J the integration and D' the sum of the other derivatives, use J sum_{j≥0}(−D'J)^j, finite because D' lowers total degree in the other variables. Every term stays within all caps. Recall the classical context in [Stanley, 1980](https://math.mit.edu/~rstan/pubs/pubfiles/42.pdf).

Under the hypothesis each nonpivot soft range maps onto C_{i,u}; the entire pivot range is ker A. The quotient by all the soft ranges is therefore im A divided by the sum of the C_{i,u}. The dimension of that sum is exactly their union monomial count. If A is onto the full box, the monomials outside the union have each e_i≥δ_i, and translating gives the stated coefficient. These are dimensions of quotients, not claims about a distinguished basis in the orthogonal common kernel.

## Growing family outside the previous criterion

Take integer m≥1, leaf weights (16m,16m,16m,m,m), center 18m and inclusive cutoffs (4m,4m,4m,17m,17m). The five cuts are active with q=(15m,15m,15m,m,m). The previous pair condition fails (30m>18m+1). Choose the first leaf as pivot, d=16m, t=m, u=15m−1. The full box and every singly reduced box retain a cap 16m, so all required maps are onto. The unrestricted degree-d box has dimension (m+1)^2(15m+1). Translating the surviving degree-u monomials gives degree 13m−5 in caps (15m−1,15m−1,m−1,m−1). For small coordinates j,k in [0,m−1] there are 13m−4−j−k allocations to the two large coordinates; their upper caps are inactive. The exact answer is m²(12m−3), asymptotically four fifths of the original space. At m=1 the count is 9 of 64. Another boundary example is three nonzero leaves (6,6,6,0,0), center 6 and singlet tests on the first three leaves: exact count 4 of 7.

The unequal family gives a nontrivial five-cut comparison with growing labels; the two small leaves use a different cutoff. It does not improve the existing equal-label all-cut survival interval. For six equal positive labels, d=2n, so no leaf can serve as this pivot. Nor do these dimension bounds supply an energy or stress-trace estimate. Scientific priority of the manuscript remains unresolved. An internal referee separately checked the Taylor exponent, both surjectivity arguments, the quotient calculation, and the growing family.

The [fixture](verify-active-pivot-star-rank.mjs) uses direct first-derivative kernels in the original five variables over an exact prime field, independently of the pivot formula. It checks the growing-family counts directly and retains non-surjectivity cases as outside the theorem. Finite arithmetic is a verification aid, not the proof.
