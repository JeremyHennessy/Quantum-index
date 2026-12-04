# Exact five-cut rank for arbitrary unequal SU(2) labels and cutoffs

December 4, 2026. Additive Track B. The [previous five-cut computation](EXACT-MATCHING-TWO-TRIPLE-RANK-2026-12-04.md) gave exact addition for equal labels under a jet-length condition. This removes both restrictions for the same selected family. No new numerical bound for the full twenty-five-cut family is claimed.

## Formula

Take six nonnegative integral highest weights. Fix a perfect matching e,f,g and write g={v,w}. The five cuts are e,f,g and the two triples e∪v and e∪w. Each has its own inclusive integer highest-weight cutoff, denoted K_e,K_f,K_g,K_v,K_w; −1 denotes an empty restriction. Use the Clebsch–Gordan interval C(x,y)={|x−y|,|x−y|+2,…,x+y}. For each e-label A∈C(n_e1,n_e2) and f-label B∈C(n_f1,n_f2), let z=n_v and u=n_w, and put
```
D = |C(A,B) ∩ C(z,u)|,
d_g = |C(A,B) ∩ C(z,u) ∩ [0,K_g]|,
d_v = |C(A,z) ∩ C(B,u) ∩ [0,K_v]|,
d_w = |C(A,u) ∩ C(B,z) ∩ [0,K_w]|.
```
The ambient dimension is Σ_(A,B) D. The dimension surviving all five tests is exactly
```
Σ_(A>K_e, B>K_f) max(0, D−d_g−d_v−d_w).
```
Thus parity, empty blocks, and zero labels require no conventions besides the stated intervals. The positive part is essential: three ranges do not remain mutually independent when their dimensions sum to more than the block dimension.

## Proof, including saturation

The pair decompositions on e and f are multiplicity one. Both Casimirs commute with all five projectors: e and f are each wholly on one side or the other of a triple cut. In an (A,B) block that is soft on e or f the entire block is removed. Else the three remaining ranges are precisely the three different two-versus-two pairings of the four spinors with degrees a=(A,B,z,u). On an invariant vector a pair and its complement have the same partial label. Odd total or an empty common CG interval gives D=0.

For D>0, on each opposing pair ij|kl, universal divisibility in this invariant block is by brackets raised to powers p_ij=max(0,(a_i+a_j−a_k−a_l)/2). This follows from the common total-label constraint and the usual bracket realization of the lower CG channels. The brackets for distinct pairs are nonassociate irreducibles, so divide by their joint monomial in the polynomial ring. This is an isomorphism onto the invariant space of the remaining degrees: the monomial is invariant, injective, and divides every invariant by the argument just given. The four residual degrees are the same r; indeed the decrements at i and j differ by (p_ik−p_jl)+(p_il−p_jk)=a_i−a_j. In the four-equal-degree space the paired bracket forms X=[12][34], Y=[13][24], Z=[14][23] satisfy X−Y+Z=0. The r+1 products X^jY^(r−j) are independent since X/Y is a nonconstant cross-ratio, so binary homogeneous degree r is the whole block by Clebsch–Gordan. In particular D=r+1.

For a cutoff K on ij|kl, extra divisibility after the universal product is by the corresponding paired form to power q=max(0,ceil((min(a_i+a_j,a_k+a_l)−K)/2)). The two opposing bracket exponents beyond their respective universal exponents are equal. Near a generic [ij]=0 the paired form has first-order vanishing and either different paired form is a unit, so this is binary divisibility by its linear form, of rank d=max(0,r−q+1). Equivalently d is the common CG interval count above, which handles parity automatically.

In the perfect polar pairing, the annihilator of L^q Sym^(r−q) is vanishing at [L] to jet length d, including d=0 for an empty range. To see this, contract the q forced copies of L and the r−q free inputs and use an affine chart containing the three distinct points. A polynomial annihilates the whole range exactly when its derivatives of orders 0 through d−1 vanish there. The annihilator of the sum is the intersection of these three vanishing conditions. Distinct support points require divisibility by their product with multiplicities d_g,d_v,d_w, whose kernel dimension is exactly max(0,r+1−Σd_i), whether or not the jets oversubscribe the binary space. This proves the formula without assuming commuting triple projectors, independence of three ranges, or equal carrier weights.

## Scope and attribution

This goes beyond an o(n) perturbation of equal labels: all finite unequal weights and arbitrary distinct cutoffs are included. It solves only the three residual pairings inside a fixed matching recoupling, not arbitrary overlapping choices of several matchings; it gives no exact full-family rank. The underlying bracket geometry and cross-ratio are classical, see [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230). Jet conditions at distinct points are ordinary univariate polynomial divisibility. The branch-level result is the exact selected five-cut saturation formula, not novelty of these ingredients. Originality of the manuscript remains unresolved and readiness stays B. These are local invariant dimensions, not physical energies or source weights.

## Independent checks and example

An internal referee independently reconstructed the saturated case, zero and empty blocks, parity, and the universal power reduction. The [six-spinor fixture](verify-unequal-five-cut-rank.mjs) checked 560 exact rank certificates across 40 label vectors and 4,830 bracket graphs, including 219 oversubscribed blocks (with repetitions across test settings). It expands genuine six-spinor bracket polynomials and certifies the required rank by a nonzero minor modulo 1009; the proof supplies the matching upper rank. Each bracket graph with no more than K crossing edges belongs to the soft range because internal brackets are invariant under that side and the crossing residual degree bounds its highest weight.

Example: (4,2,4,2,2,4) with cutoffs (0,0,3,3,3) has ambient dimension 24, exactly 6 surviving dimensions, and three oversubscribed hard blocks. This is not the old near-equal asymptotic estimate.
