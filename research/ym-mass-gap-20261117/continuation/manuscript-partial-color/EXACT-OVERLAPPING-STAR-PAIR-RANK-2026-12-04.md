# Exact overlapping star-pair rank via a bounded-polynomial derivative

December 4, 2026 UTC. Additive Track B. This addresses **up to five overlapping pair cuts around a common carrier**. Unlike the [unequal matching and two triple formula](UNEQUAL-FIVE-CUT-EXACT-RANK-2026-12-04.md), no two of these pair cuts are disjoint. The result allows unequal labels and independent thresholds. It does not by itself solve the equal-quarter full-family problem.

## Explicit formula and regime

Use six nonnegative highest weights n₁,…,n₆; carrier 6 is the common center. For cut {i,6} with inclusive cutoff K_i≥0 set q_i=max(0,ceil((n_i+n₆−K_i)/2)); a negative cutoff or q_i>min(n_i,n₆) contributes no range. Let I be the set of remaining constrained leaves. If any q_i=0 on I, its range is the entire invariant space, so survival is zero. Otherwise assume
```
q_i ≤ n₆+1  (i∈I),     q_i+q_j ≤ n₆+1  (i,j∈I distinct).
```
Only **single and pair** sums appear, even with five active leaves. Define δ_i=n_i−q_i+1 for i∈I and zero otherwise, L=Σ_i δ_i, and ñ_i=n_i−δ_i. Then the common-kernel dimension for these tests is exactly
```
dim Inv(V_ñ₁⊗···⊗V_ñ₅⊗V_(n₆+L)).
```
Thus it is an ordinary Clebsch–Gordan multiplicity with shifted labels; subtract from the original invariant dimension for the removed rank. This assertion is dimension-only, not a natural unitary map between the invariant spaces. It includes vacuous tests, odd total parity (zero), and vanishing ambient invariant spaces.

## Fixed-spinor chart and the exact lifting step

In the multihomogeneous polynomial model evaluate the central spinor at (0,1) and dehomogenize the other five at x_i=1 with variables z_i. The remaining polynomial has total degree d=(Σ_(i≤5)n_i−n₆)/2 and individual degrees at most n_i. If d is not an integer, or is negative, there were no invariants. The unipotent subgroup fixing (0,1) translates all z_i, so D=Σ_i ∂/∂z_i annihilates it. This is an isomorphism to that kernel: at fixed multidegree the evaluated polynomials are exactly the highest-weight n₆ vectors in the tensor product of the first five factors. This follows by expanding those factors into irreducibles and contracting each unique singlet against the fixed central spinor; representations other than n₆ do not contribute. Dehomogenization is injective in the fixed multidegree.

A low pair label j corresponds to divisibility by [i6]^((n_i+n₆−j)/2). The soft pair range is precisely the bracket-power subspace of exponent q_i; compare the [exact all-cut ideal identification](EXACT-ALL-CUT-RANK-2026-12-03.md). In the fixed-spinor chart [i6]=x_i, so divisibility is equivalent to reducing the z_i degree cap to n_i−q_i. For a subset J⊆I let C_J^k be the degree k monomial box with all those reductions. Let U_k=Σ_i C_{i}^k. D lowers degree preserving caps. On a box of cap sum S, D is the raising operator of the tensor SU(2) representation with these new caps after rehomogenizing. Its target weight S−2d+2 is positive if 2d≤S+1. Every irrep contributing that positive target weight has a predecessor weight with nonzero raising coefficient, so the derivative is onto C_J^(d−1). By the displayed condition this holds for singleton and pair boxes; d=0 uses a zero target. This is ordinary product-of-chains Lefschetz theory, e.g. [Stanley](https://math.mit.edu/~rstan/pubs/pubfiles/42.pdf).

Each soft range is ker(D|C_i^d). A polynomial x∈ker(D|U_d) can be decomposed as x=Σ_i x_i in singleton boxes. The derivative y_i=D x_i sums to zero. For each monomial choose one among its occupied boxes and use it as a hub: split the cancellation into antisymmetric y_ij lying in pair intersections, with y_i=Σ_j y_ij. Pair surjectivity lifts every y_ij to an antisymmetric x_ij in C_ij^d. Replacing x_i by x_i−Σ_j x_ij gives a decomposition of x into individual soft ranges, without any lift in triple or higher boxes. Thus the rank of their sum is dim U_d−dim U_(d−1) by singleton surjectivity. In particular, positive parts of the signed higher intersection differences must **not** be substituted in this formula.

The ambient dimension is the difference of coefficient counts of the full box at d and d−1 by the same raising argument. Its complement to U at the monomial-counting level consists of exponent vectors with e_i≥δ_i for every active i. Translate these exponents down by δ. The resulting difference is the difference of coefficient counts in the box ñ at d−L and d−L−1. Its representation weight is Σ ñ_i−2(d−L)=n₆+L. This proves the shifted-multiplicity formula, without claiming the geometric monomial complement is the actual orthogonal joint kernel.

## Where the missing rank lives beyond the sufficient condition

For each k=d,d−1 take the alternating Čech chain complex of the nonempty cap intersections, with a singleton in degree 0. Each monomial's occupied singleton set gives a simplex complex, so positive-degree homology is zero and H₀=U_k. Let Q be the termwise cokernel complex of D between those two complexes. If the surjectivity condition is dropped the exact rank is
```
dim U_d − dim U_(d−1) + dim H₀(Q) − dim H₁(Q).
```
For the proof set J_D=im D as a complex. The chain short exact sequence with quotient Q gives 0→H₁(Q)→H₀(J_D)→U_(d−1)→H₀(Q)→0. The sequence from the kernel complex into the degree-d complex onto J_D identifies the image of H₀(ker D) in U_d (the sum of singleton soft ranges) as the kernel of the surjection onto H₀(J_D). This yields the formula. The sufficient condition kills Q in degrees 0 and 1; no acyclicity in higher degrees is needed. At equal labels and K/n→1/4, q_i/n→7/8, so the pair condition fails. This identifies the new obstruction maps, not their ranks in that regime.

## Reproduction and contribution scope

For (n₁,…,n₅;n₆)=(4,4,4,4,4;8) with every cutoff 4, all q_i=4 and pair sums are 8≤9; triple sums already fail the threshold. The original invariant dimension is 64 and the shifted dimensions are (3,3,3,3,3;13), giving 5−1=4 surviving dimensions and removed rank 60. Clipping each higher intersection difference to its positive part instead would report rank 70, larger than the whole space. The [independent modular bracket fixture](verify-overlapping-star-pair-rank.mjs) corroborates this example and 593 further eligible checks over 27 weight shapes and 4,692 bracket graphs, including 38 higher-intersection oversubscription settings across those examples. It finds nonzero expected maximal minors; the proof supplies the upper bounds. Internal referee independently verified the chart, overlap lifts and both homology signs.

The standard invariant coordinates, bracket span, and ordinary box Lefschetz result are not novelty claims; see also [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230). The specific added theorem is the rank of an overlapping family when only its single/pair boxes are surjective, with the exact shifted-weight result and the higher-intersection obstruction. Scientific priority remains unresolved (readiness B). The frozen paper, prior quarter bounds, and all physical-energy claims are unchanged.
