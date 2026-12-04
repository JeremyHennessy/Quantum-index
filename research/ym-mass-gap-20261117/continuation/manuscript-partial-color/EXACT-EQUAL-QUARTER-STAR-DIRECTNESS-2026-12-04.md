# Exact five-star rank at the equal-label quarter cutoff

December 4, 2026 UTC. Additive Track B. Unlike the earlier [box lifting](EXACT-OVERLAPPING-STAR-PAIR-RANK-2026-12-04.md) and [oversized pivot](EXACT-ACTIVE-PIVOT-STAR-RANK-2026-12-04.md), this computes the combined rank of all five overlapping soft pair cuts when all six labels are equal and the cutoff grows like a quarter of the label.

## Criterion for unequal weights and cutoffs

Let s be the highest weight of the central carrier 6 and n_i those of the five leaves. Use inclusive cutoff K_i and q_i=max(0,ceil((n_i+s−K_i)/2)), omitting negative cutoffs, q_i>min(n_i,s), and zero-dimensional ranges. If
```
Σ_(active i) (s−q_i+1) ≤ s+1 ,
```
then the sum of the invariant soft ranges is direct. Its dimension is the sum of the invariant multiplicities obtained by individually subtracting q_i from n_i and s. This is not an orthogonality assertion.

In the multihomogeneous binary-spinor model the ith range is [i6]^q_i times the invariant space with those reduced weights. To see equality, a two-carrier tensor product has irreps of highest weight n_i+s−2j, once each, for j=0,…,min(n_i,s). Multiplication by the invariant determinant power [i6]^q_i injects the lower-degree pair space and shifts j by q_i, exactly filling all the admitted irreps. Passing to invariants after tensoring the remaining factors yields the claim.

Consider the central spinor as two variables and pass to the fraction field L of the independent leaf-spinor coordinates. Polynomial coefficients embed injectively. The pair determinants are binary forms ℓ_i=[i6] whose projective points are distinct over L, since their coefficient-row determinants are nonzero leaf brackets [ij]. The ith soft range lies in W_i=ℓ_i^q_i Sym^(s−q_i)(L²). Under degree-s apolar pairing, its binary annihilator consists of polynomials vanishing to order s−q_i+1 at the corresponding projective point: for ℓ_i=X, a dual monomial with X exponent at least q_i is excluded, so everything surviving has complementary-variable exponent at least s−q_i+1. A change of coordinates proves the general statement. The common annihilator is exactly the degree-s polynomials divisible by the product of the distinct point factors with these prescribed powers. Thus
```
dim_L Σ_i W_i = min(s+1, Σ_i(s−q_i+1)).
```
In the claimed range this equals the sum of the dimensions of W_i, so any relation among invariant soft ranges also vanishes summand by summand over L, hence over C. If the binary sum is saturated outside that range, invariant saturation need not follow. The relevant apolarity is classical binary Hermite interpolation, a special case of [Emsalem–Iarrobino, Theorems I and IIA](https://staff.math.su.se/shapiro/ProblemSolving/IarrobinoI.pdf#page=8). The [earlier fat-point audit](SHARED-LEG-RANK-CLASSICAL-FAT-POINT-COMPARISON-2026-12-03.md) concerns individual or intersection dimensions, not directness of this sum. Scientific priority of this application is unresolved.

## Five equal cuts

For all labels n, and 0≤K<n, put k=floor(K/2), so q=n−k. The criterion becomes 5(k+1)≤n+1. It holds eventually whenever K/n has limit below 2/5, including quarter scaling. The individual rank is
```
R₂=Σ_(j=0…k)[(n+1)(2j+1)−(3/2)j(j+1)]
  =(n+1)(k+1)²−k(k+1)(k+2)/2 .
```
The simultaneous survivor dimension for these five cuts is exactly D_n−5R₂, with the classical D_n=((n+1)³+(n+1))/2. At quarter scale k/n→1/8, and the survivor fraction tends to 1−10[(1/8)²−(1/2)(1/8)³]=437/512. For example at n=9,K=2 exactly 320 out of 505 survive. The directness criterion is not automatic: for n=1 the three rank-two singlet ranges for {1,6},{2,6},{3,6} span only five dimensions; there is a nontrivial Plücker relation ([16][23]−[26][13]+[36][12])[45]=0.

This is an exact subfamily result. It neither changes the existing bounds for all 25 pair/triple cuts nor establishes that any survivors have low physical energies. Readiness remains B, and the frozen paper is untouched. Internal referee independently checked the apolar orders, localization, rank and asymptotic fraction. [9,083 exact checks](verify-equal-quarter-star-directness.mjs) cover the finite coefficient sum, binary ranks, the two direct invariant-rank examples n=4 and n=9, and the n=1 counterexample. The characteristic-zero proof does not depend on the fixtures.
