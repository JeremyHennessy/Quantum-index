# The actual replica exterior mean needs an active witness through every buffered cut

2026-12-02 UTC. This sharpens the exterior-bias obstacle in the real positive Wilson replica calculation. It provides an exact projection formula and a cut-specific test without a Walsh sum or a worst comparison over all hybrid orientations. No physical probability estimate for the necessary cuts is supplied.

## Exact exterior parity projection

In the [positive native Walsh activation](2026-12-02-positive-activation-walsh-parity-span.md) fix the reference pair values and active rows, denoted H. With row space R over F₂, the orientation vectors in that conditional law are uniform on an affine space sigma_0+R^perp. Expose exterior orientation coordinates E, but **do not** also freeze the interior within-slab relative shapes. The new fiber has direction R^perp intersect {x_E=0}, whose annihilator is R+span(E).

Write X=the actual signed two-copy difference of a real source with support I disjoint from E. Its Walsh characters are all on odd subsets of I. On the affine space, group their coefficients by class S mod R, carrying the phase from sigma_0. The squared norm of the exterior conditional mean m_X=E[X|H, sigma_E] on this conditional law is exactly the sum of squared grouped amplitudes in the classes
$$
 (R+\operatorname{span}(E))/R.
$$
For two such differences, the product of exterior means uses precisely these classes, while the integrated conditional covariance uses the complementary classes. This is finite Parseval on the affine space; it changes neither the actual normalized positive history nor the signed source. Do not substitute the functions obtained after freezing the different, coarser relative shapes of the [slab corridor](2026-12-02-positive-replica-corridor-chain-and-exterior-bias.md).

All rows are even, so an odd source character can be observed at the exterior only if an active row combination has odd source parity and odd remaining exterior parity. If no active component meets both I and E, this is impossible by parity in each component. More precisely, there is no odd source subset in R+span(E) if and only if an active-row-preserving flip can flip **all** source variables while fixing the exterior; this is duality for the image of R^perp intersect ker E on the source coordinates. Thus exterior blindness can hold even when ordinary connectivity does not exclude it. In a witness combination, pairing the sites within each even active row into arbitrary fixed pairs yields a multigraph of odd-degree set S symmetric-difference T_E. At least one component must connect I to E; an I to E path is required in **every** chosen such within-row matching graph. At any fixed separating cut, even-even rows can be matched on their own sides and cannot by themselves explain the odd transmission.

## Cut-specific activation with a single flip, not a Walsh sum

Choose buffered nested regions C_j containing I and not meeting E, spaced so each local native factor crosses at most one boundary. Physical spacing larger than the padded support diameter of all included factors, with compatible nonwrapping or periodic geometry, is sufficient. Work with actual local positive paired factors W_a on reference signs as before. Assign crossing factors to their unique cut j and use that cut's involution tau_j which flips all signs in C_j. Instead of expanding their logarithms, split exactly
$$
 W_a(\sigma)= m_a(\sigma)+(W_a(\sigma)-m_a(\sigma)),\qquad
 m_a(\sigma)=\min\{W_a(\sigma),W_a(\tau_j\sigma)\}.
$$
This is a positive augmentation with active status for the second term; individual inactive weights can depend on sigma but are invariant under their assigned flip.

If no factor at cut j is active, tau_j preserves the entire augmented conditional weight, even when other cuts have active factors. At its own cut all weights are invariant inactive ones. Any other factor lies wholly inside or outside C_j, so its paired weight is invariant by full-support symmetry or disjointness. That invariance also holds for its own min and difference weights, because the cut flips commute. Exposed signs are fixed and X reverses. Hence E[X | reference pair, active statuses, exterior signs] is zero whenever any cut is empty. This is a separate exact augmentation from the preceding Walsh rows, not a simultaneous independent use of both.

Conditional on the reference pair and original oriented signs in the true weighted law, activations are independent with local probabilities p_a=1−m_a/W_a. The distinct cut groups are disjoint. The necessary event that every cut is active has conditional probability
$$
 \prod_j\left[1-\prod_{a\text{ crossing }C_j}(1-p_a)\right].
$$
Orthogonal contraction therefore bounds the exterior conditional mean's squared norm by the actual expectation of X² times this product. This is source-weighted and does not treat X as independent of the factors. A product of two exterior means needs a compatible common augmentation before using Cauchy. In the Walsh formulation there is the parallel necessary gate of an odd-crossing row at each cut (pair its witness parity with the cut indicator); merely geometrically crossing even-even rows do not qualify. Neither gate is sufficient for propagation.

## Actual final-bond weighting needs only the one cut flip

At a crossing final bond of the true common-output posterior, this cut activation uses just the positive log loss of the single specified cut flip. Condition deterministically that its matched-offset baseline versus cut-flipped prediction movements in both arms are ≤d, and that the **two baseline families at the same offset** differ by ≤delta. Unlike the earlier worst-hybrid condition, no other hybrid orientation is used. For a true native mixture with dummy offsets at best mode, Jensen aligned to each baseline predictor separately gives p_a≤lambda[d²+d(E_pi1 r1+E_pi2 r2)], with the same posterior offsets and baseline residuals as in the [matched-offset fallback comparison](2026-12-02-fallback-same-arm-source-weighted-activation.md). There its likelihood tilt now uses delta, not d, so the other-arm term costs at most exp(lambda delta²/2) E_own[(r+delta)exp(2 lambda delta r)]. Under delta sqrt(1+lambda) bounded, the true single forward noise moment is O((1+lambda)^(-1/2)); using the same arm's source squared and restoring offsets gives the marked product upper from that note with factors min(1,C[lambda d²+lambda d/sqrt(1+lambda)]). This controls chosen final factors on the explicit deterministic good event, not the at-least-one event after summing all crossing factors along a physical boundary. Other layers do not have a fixed shared output in this calculation.

This isolates the exterior bias using local buffers and exact positive invariance rather than an absolute full-section seam or gluing denominator. The actual probability and source weighting of the cut event through the hierarchy, including neutral transmission and branch complement, are still unknown. There is no Ward excess, extra inverse moment or mass gap, nor a deduction excluding Maxwell, rare-event or hidden-soft-state controls. Independent internal proof checks and 160 affine projection cases with 1,892 nonzero empty-cut cancellation groups passed. No literature-priority claim.
