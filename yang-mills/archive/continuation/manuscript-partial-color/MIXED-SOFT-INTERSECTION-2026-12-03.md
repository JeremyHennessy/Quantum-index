# Exact overlap of pair and triple soft-color ranges

December 3, 2026. Work in Inv(⊗_(i=1)^6 V_(n_i)), over C, with integer highest weights, and soft cutoffs on highest weight (not spin). We calculate the intersection of one triple soft range and any conjunction of pair soft ranges, whether or not their orthogonal projectors commute. This is a subspace count, not a bound on an angle or probability, and does not establish a physical energy floor.

## Formula

Let A be any three labels; its complement is the same test on invariants. Select a set E of distinct unordered pairs e=ij, with inclusive cutoffs K_e (if a pair is repeated use its minimum cutoff). Set
```
p_e = max(0, ceil((n_i+n_j−K_e)/2)),
n'_i = n_i − Σ_(e touches i) p_e,
C = Σ_(e crosses A) p_e.
```
Assume nonnegative original cutoffs. If any n'_i<0 the intersection is zero. Otherwise for the triple cutoff L the exact dimension is
```
Σ_(q≥0, q≤L−C) m_(A,n')(q) m_(Ac,n')(q).
```
Here for side labels a,b,c,
```
m(q) = # { j : |a−b|≤j≤a+b, j≡a+b (mod 2);
                     |j−c|≤q≤j+c, q≡j+c (mod 2) }.
```
This automatically handles parity and all endpoints. A negative L−C gives zero. In the equal-label quarter-cutoff case with a crossing pair, p=n−floor(K/2)∼7n/8>L, so its intersection with that triple range is exactly zero for large n. In fact this exclusion holds whenever p>L, with unequal labels too.

## Proof, including the joint division

In multihomogeneous spinor polynomials the part of a pair representation with total label ≤K_e is exactly divisibility by [ij]^{p_e}. Clebsch–Gordan gives Q-component bracket order (n_i+n_j−Q)/2 and residual maximal-spin component, so the allowed orders give the stated divisible subspace. Distinct pair brackets are nonassociate irreducibles in the ambient polynomial UFD. Therefore simultaneous pair constraints mean precisely divisibility by P=∏_e [ij]^{p_e}. Multiplication by P is injective, and the quotient is a polynomial in the reduced multidegree. Since P is invariant, the quotient of an invariant is invariant.

For any nonzero triple polynomial section, measure vanishing along the thin diagonal of the three corresponding P¹ factors. In standard affine coordinates z=y/x, a highest-weight element of label q is homogeneous of degree d=(Σ_A n_i−q)/2, killed by Σ_(i∈A)∂_(z_i). It is thus a homogeneous degree-d polynomial in the differences from a designated coordinate. It has exactly transverse order d even for an arbitrary nonzero linear combination at that weight, and with complement coefficients. The filtration by order is stable under the side SL₂ action; complete reducibility and the exact order of every highest vector identify its entire order-at-least-d subspace. Equivalently the triple cutoff is vanishing order at least ceil((Σ_A n_i−L)/2).

An internal A bracket has order one; a crossing bracket and a bracket outside A have order zero at the generic thin diagonal. Orders add since the associated graded in transverse differences over the generic coefficient field is a domain. Writing I=Σ_(e internal A)p_e, division lowers the required order by I while the total side degree decreases by 2I+C. Consequently the bound in the quotient is q≤L−C, with the required parity from the reduced side. The complement yields the same cutoff, as expected from invariance. Clebsch–Gordan multiplicities there give the dimension formula. If several triple tests are imposed, the same division shifts each by its own crossing sum, but no reduction of the **joint remaining triple rank** to independent counts follows.

## Verification and scope

The [exact arithmetic fixture](verify-mixed-soft-intersection.mjs) computes the intersection of one pair and one triple via rank(A)+rank(B)−rank(A+B) with exact BigInt elimination in compact charts, independently of the division and diagonal argument. It passed 288 equal and unequal label cases, including 149 positive intersections and crossing and noncrossing pair placements. The internal referee separately reproduced the thin-diagonal order argument including arbitrary multiplicity. A zero intersection need not mean orthogonal projectors or even uniformly separated ranges. It gives no direct-sum theorem for several ranges and does not improve the current 56.706–82.813% quarter-cutoff interval.

This uses classical Clebsch–Gordan and bracket-invariant technology; see [Howard–Millson–Snowden–Vakil, §1.1 and §2.2](https://arxiv.org/abs/math/0505096) for the invariant presentation context, and the [prior ideal calculation](EXACT-ALL-CUT-RANK-2026-12-03.md) for single-cut determinantal powers. We are not asserting novelty of the resulting intersection formula without a theorem-level literature check. No manuscript readiness or physical-gap upgrade.
