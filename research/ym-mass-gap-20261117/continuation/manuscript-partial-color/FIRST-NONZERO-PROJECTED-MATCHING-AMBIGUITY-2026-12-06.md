# Exact onset of nonzero alternating matching ambiguity at cutoff ten

December 6, 2026 UTC · Track B · base 322a7a7784cd666b7f56cd5a88b11fbb3585fcd3. The [all-25 support result](N24-ALTERNATING-FULL-TWENTY-FIVE-SLOT-SUPPORT-2026-12-06.md) used annihilation of each matching component by the alternating projector for even n and inclusive highest-weight cutoff K≤9. At K=10 the obstruction is not merely a limitation of its triangle proof: for every even n≥20 there is a matching relation with **nonzero** alternating projection in an individual pair slot. At even n≤18 the projection of any two-disjoint-soft-pair intersection is zero at K=10. This does not determine the support of mixed pair/triple relations at cutoff ten; it falsifies a proposed generalization of the diagnostic.

## First possible irreducible channel and explicit vectors

As before, an alternating projection forces each of the three pair spins odd (even carrier n), and repeating a spin forces a minus sign under swapping those two pairs, an even carrier permutation. For the two soft spins the choices up to K=10 are 1,3,5. The unique unordered distinct triangle with both soft and all odd is (3,5,7), with 3 and 5 the soft entries. (The pair 1,5 can only reach odd spin 5 distinct from neither, and 1,3 only reaches 3; with 3,5, the odd options are 3,5,7.) For even n<8 the spin seven cannot appear.

In the monomial basis e_i=x^(n−i)y^i, the highest vector of weight 2j in the alternating equal-carrier pair is
[
a_{n,j}=sum_{0≤i<n−j−i}(-1)^i\binom{n-j}{i} e_i∧e_{n-j-i}.
]
It is the exterior projection of the elementary bracket highest vector, up to a nonzero constant. Use the normalized intertwiner at component e_i of a spin-j carrier defined by e_i↦(2j−i)! F^i a_{n,j}, where F e_i=(n−i)e_(i+1); it differs by the same scalar (2j)! at every component from the usual highest-weight normalization. In three auxiliary spinor variables of degrees 6,10,14 the invariant is [12][13]^5[23]^9. Apply these three intertwiners, then wedge the three exterior degree-two outputs. This vector lies in ∧⁶V_n and is precisely the test for a nonzero full alternating projection of the (3,5,7) matched singlet. No dimension bound or generic-rank argument substitutes for testing it.

For even n=8,10,12,14,16,18 the entire witness is identically zero by exact enumeration. For even n=20,22,…,34 it is nonzero; one coefficient at n=20 on (0,1,13,14,15,17) is −5862899152197255168000000. Exact application of E and F checks the constructed output really is invariant. The n=40 coefficient on (0,1,14,33,35,37) is 34057130182871378558976000000, obtained by both full exterior multiplication and the targeted formula below.

## An all-grade positivity certificate beyond the finite checks

For even n≥36 use the fixed pattern (0,1,14,n−7,n−5,n−3). Every possible pair in this coefficient joins a low L from (0,1,14) to a high n−d from (n−7,n−5,n−3), because any pair has index sum between n−j and n+j and j≤7. This also ensures n−j>2L, so any highest pair used to reach the target can be represented in the increasing-index convention with the low input first. For j and one prospective pair the ladder exponent is i=j+L−d and the coefficient is zero if i∉[0,2j]. Otherwise, with (z^{\underline{k}}) a falling factorial, it is exactly

    (2j−i)! Σ_(0≤s≤min(i,L)) (−1)^(L−s) binom(i,s)
         (n−L+s)_(fall s) (j+L−s)_(fall (i−s)) binom(n−j,L−s).

This follows by distributing the i lowering operations with s on the low carrier and i−s on the high one. Every summand is polynomial in n of degree ≤L. Multiply over the three pairs, include the joining permutation sign and the auxiliary bracket coefficient, and sum over permutations of the low and high assignments. The resulting witness coefficient G(n) has degree ≤0+1+14=15. This is an a priori polynomial bound, not extrapolation from observed zeros.

Use forward differences at x=0 of the polynomial G(36+2x). The [exact fixture](../verify-first-nonzero-projected-matching-ambiguity.mjs) computes positive differences of orders 0 through 8 and exact zeros in orders 9 through 15, independently using the targeted coefficient. For reference the order-0 and order-8 values are 11020651433634785918976000000 and 466480864945609113600000. The Newton expansion through degree 15 is exact; its basis binom(x,k) is nonnegative for integer x≥0 and the constant is strictly positive. Hence G(n)>0 at every even n≥36. Together with the finite enumerations this proves the stated sharp onset at even n=20 for K=10.

## Implication and limits

Take the actual matched singlet f at spins (3,5,7) in U_e∩U_f, where e,f denote the two soft pairs. The vector with +f in e's slot, −f in f's slot and zero elsewhere is a pair-only matching relation. Each of these two coordinates has nonzero alternating projection for even n≥20. Thus, at cutoff ten, changing the representation of a vector as a sum of pair-cut vectors can change its **individual** alternating projections even though their sum stays fixed. At the quarter-weight scale n=40,K=10 this invalidates the extension of the slot diagnostic immediately, not just at an oversized cutoff. It does not contradict the exact n=24,K=6 result and does not prove any mixed alternating vector can be realized with a missing cut at the larger cutoff.

Classical ingredients: the [odd-column 3j exchange phase](https://dlmf.nist.gov/34.3.iii) and the standard [bracket invariant algebra](https://arxiv.org/abs/0909.3230). The explicit all-grade nonvanishing is a finite-grade diagnostic and an additive priority candidate only; no full literature priority or external review is claimed. Frozen manuscript and readiness B unchanged. Next measure the span of these local matching images before attempting a larger-cutoff support theorem.
