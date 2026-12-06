# Local sharpness of the two-corner defect estimate

December 6, 2026 UTC · Track B · base f09f28133af46878df4745757e51572f77f521cf.

The [graded two-corner bound](TWO-CORNER-GRADED-DEFECT-2026-12-06.md) leaves open whether tightening a single corner can change the leading rank deficit. It cannot be done from the current local constraints alone: the one-corner graded model has exactly the previously bounded strip dimension. We also sharpen the finite top-grade cost from quadratic to linear. These are statements about a selected two-pair, ten-triple family, not the complete 25 cuts.

## Exact local model

Keep the notation b=(n−k)/2, m₀=⌊b/2⌋, e=2ℓ+2−b, d=2ℓ−k at grade m₀≤ℓ≤k with k≥12 and b≥3k/2, in the stated quarter regime. Empty grade ranges are simply absent. The previously proved binary Hermite decomposition at each corner has ordinary overlap I of dimension e, whose first e jets after dividing the distinguished polar power give an isomorphism to the truncated one-variable polynomial space. The other summand S, after dividing the same polar, consists of one-variable polynomials with orders d through ℓ, in an affine homogeneous chart at the distinguished root. This uses S's actual power factor, not a monomial basis assumption for I. Each ruling has these same dimensions, though they may use different I subspaces.

The previous bound used the necessity of order at least ℓ for the other corner's projected homogeneous leading coefficient on the smooth tangent quadric. Within that local model it is also sufficient: in Segre coordinates [1:x:y:xy] at the corner, the three linear forms vanishing at the corner can be chosen as x,y,xy. Their homogeneous degree-ℓ monomials span exactly the bidegree-(≤ℓ,≤ℓ) polynomials with i+j≥ℓ. For each allowed (i,j), the unique exponents in the three forms are ℓ−j, ℓ−i, i+j−ℓ. This is a statement about a leading coefficient on one tangent quadric, not an extension theorem for all actual polynomial relations. Changes of affine trivialization have a nonzero local unit and do not change the order condition.

Below the top, the first e by e rectangle in the previous proof forces the I⊗I component to vanish. The two strips I⊗S and S⊗I can overlap in Taylor coordinates only when both indices are at least d. Since ℓ≥⌊3k/4⌋ and k≥12 implies 2d≥ℓ, there is no overlap *below* total order ℓ. Thus testing the lower-triangle vanishing can be done on each strip independently (the strips are a direct sum because I∩S=0). In I⊗S, expand S in y^j with d≤j≤ℓ. The allowable I coefficient must vanish to x-order at least ℓ−j; the first-e jet isomorphism makes the rank of this constraint exactly min(e,ℓ−j), even when the specified order exceeds e. The local allowed dimension is therefore exactly

    2 Σ_(j=d)^ℓ max(0,e−ℓ+j) = 2 Σ_(i=1)^e min(k−ℓ+1,i).

The factor 2 is the two strips at *one* anchor. In particular the existing leading-order sum cannot be improved merely by more accurate counting of those same one-anchor local constraints.

## Improved top grade

At ℓ=k, set e_k=2k+2−b. If the top grade exists then e_k≥0. The first e_k square of jet coordinates permits only i+j≥k. Its maximum sum satisfies 2(e_k−1)−k=3k+2−2b≤2, so at most six rectangular coordinates can remain per anchor. The kernel of the entire rectangular data map has no I⊗I component. Its pure-strip dimension is ≤2e_k by the same exact counting at d=k. Both anchors together therefore pay at most 4e_k+12 instead of (k+1)(k+2). The full filtered bound, when the range is nonempty, is

    dim K ≤ 4e_k+12 + 4 Σ_(ℓ=m₀)^(k−1) Σ_(i=1)^(2ℓ+2−b) min(k−ℓ+1,i).

This changes the finite bound, not its cubic term or the two-pair/all-ten-triple liminf/limsup. It proves neither their coincidence nor anything stronger for the full family.

## Primary-source attribution and next discriminating test

The nodes and distinguished Segre planes are classical; see [Eklund, §2.4](https://link.springer.com/article/10.1007/s40879-018-0216-2#Sec6), which records the ten nodes and plane configuration (see the titled subsection). The annihilator identification for powers of linear forms in an ambient polynomial ring with fat-point ideals is also prior art: [Iarrobino, §1.3, Lemma E, pp. 330–331](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/310B3B09C05CD35FCC58D04D1FDBB110/S0010437X97099995a.pdf/div-class-title-inverse-system-of-a-symbolic-power-iii-thin-algebras-and-fat-points-div.pdf#page=12), including unequal powers. It directly supplies the ordinary apolar dictionary, not simultaneous local-to-global lifting in the Segre coordinate ring with both pair ranges and ten projected sectors. The present exact local count is an elementary consequence of the previously verified Hermite decomposition and Segre monomials, not a standalone novelty claim. A next decisive test would map the compatibility of the *two* anchors and the other-node constraints on these allowed layers, or exhibit a local solution that cannot lift. Merely estimating the local triangle again will not narrow the leading interval.

Separate internal referee verified the exact local image and ranks, top-grade ceiling and global limitation. [Fixture](verify-two-corner-local-sharpness.mjs) executed 24,036 exact checks, including 54 finite-field binary-ruling/rectangle instances; the analytic proof is characteristic zero, the fixture is not a lift or a rank proof for the global module. Frozen manuscript and readiness B remain unchanged.
