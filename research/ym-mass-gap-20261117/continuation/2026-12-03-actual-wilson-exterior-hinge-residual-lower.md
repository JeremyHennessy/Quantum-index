# An actual Wilson exterior-mean residual survives a dense signed plaquette average

December 3, 2026. In the original compact Wilson law, the [signed pivot contrast's conditional mean](2026-12-03-actual-wilson-signed-pivot-gram.md) retains ambient fluctuation of order one at a dense square-summed scale. A coarse observation omitting specified private exterior hinges cannot explain that fluctuation. This is a lower bound for a genuine local Wilson conditional observable, not for the complete physical stress trace, and does not establish physically separated covariance.

## Exact buffer geometry and conditional mean

Choose m middle-slice pivot links e_j in separated spatial patches, with enough empty lattice buffer that pivot star variables of different patches do not interact by a Wilson face. For each e_j pick as v_j the spatial link parallel to e_j on the far side of one incident spatial plaquette, labeled face 1. That v_j occurs in precisely one of the six staples of e_j on a nonaliasing lattice. Relative to the oriented pivot link, varying v_j is a Haar isometry of its unit target z₁ by left/right multiplication, possibly inversion. It does not change z₂,…,z₆. Choose distinct e_j orientation patches so no v_j belongs to the staples of a different pivot, and no original Wilson face contains two v_j.

Let μ_j=E[β(h₁−h₂)| all links except e_j], with expectation in the genuine Wilson measure. In its common oriented pivot chart put S=Σ_(l=1)^6 z_l, R=6−|S|. The exact previous formula gives μ_j=−β r(β|S|)S·(z₁−z₂)/|S| if S≠0. Its exterior Gram approximation is
```
J_j=−(β/6) (Σ_(l=3)^6 z_l)·(z₁−z₂).
```
Here the self-products and mutual dot product of z₁,z₂ cancel exactly. On |S|≥3 the deterministic error is ≤C(βR²+R), and elsewhere ≤Cβ, as in the cited previous derivation. Since R=min_u Σ_l h_l(u), βR is bounded by the sum of the six actual scaled face prices at every configuration. The original joint exponential moment on compatible pages with log(2+β)/N bounded pays every fixed moment of βR uniformly and Pr(R>1)≤C e^(−cβ). Consequently
```
||μ_j−J_j||_(L²(original)) ≤ C/β .
```
This is the ordinary original probability norm, not a new signed trace upper or assumption of independent exterior fields.

## Private hinges force residual square mass at the central-limit scale

Let G retain every gauge link except v₁,…,v_m; in particular it may retain the original e_j. Then the v_j have conditionally independent exact one-link Wilson baths. Each is vMF on S³ with concentration ≤6β. After any left/right/inverse isometry, its covariance in all four quaternion coordinates has minimum eigenvalue ≥c/(1+β)². For a proof the axial component, rescaled as b(1−U_parallel) at b≥1, has positive density mass in two fixed disjoint intervals inside (0,1), and each transverse variance is E(1−U_parallel²)/3; for b≤1 compare to Haar. Conditioning here is on the genuine original Wilson fields, no conditioned source tilt is treated as a heat bath.

The coefficient of z₁ in J_j, given G, has magnitude (β/6)|Σ_(l=3)^6 z_l|. On R≤1 the four-target sum projects onto the S direction by at least 3, since the complete sum of axial deficits is R. The coefficient event that its resultant norm is at least 3 is itself G-measurable: the R≤1 check just certifies this event on the actual field, and the four remaining z_l do not depend on v_j. Therefore its original probability is ≥1−C e^(−cβ). The vMF covariance lower now gives
```
||J_j−E[J_j|G]||₂² ≥ c .
```
Since I−E[·|G] is an orthogonal projection, the μ_j−J_j error above changes the square-root norm by at most C/β. For all sufficiently large β, the exact μ_j, not just the Gram approximation, satisfies the same type of uniform lower bound.

Each μ_j depends on its own v_j only once G is fixed. Thus the residuals μ_j−E[μ_j|G] are pairwise orthogonal under the actual probability law by conditional independence. For **any deterministic real weights**, including weights that normalize a growing family by 1/√m,
```
E |Σ_j w_j μ_j − E[Σ_j w_j μ_j | G]|² ≥ c Σ_j w_j² .
```
No sum of pointwise approximation errors over m was used: the comparison was made within each orthogonal term. For any statistic S measurable with respect to G, the squared regression residual is no smaller by nested orthogonal projection. Thus increasing the number of patches alone does not replace these actual exterior means by deterministic profiles when the relevant hinges are omitted. The estimate remains meaningful for m on the order of a cut's area in lattice sites, at fixed physical cross-section and with deterministic bounded conflict geometry.

## Scientific boundary

This result concerns ambient **local** exterior-mean noise for a specific signed star proxy, not the full physically normalized native scalar or its long-distance connected covariance. Positively correlated exterior contributions over separated physical regions might still decay or cancel in that native source; the lower bound doesn't decide either question. The relevant coarsenings are precisely those measurable without the chosen hinges, not all genuine physical blocking maps. This heat-bath mechanism could also occur in a massless comparator. Its use is to rule out an actual deterministic-exterior/averaging shortcut; the next obligation is to control the **correlated** part relevant to the complete trace. Internal independent review checked private hinge geometry, actual covariance, ordinary norm transfer and conditional orthogonality. [Finite fixture](verify-exterior-hinge-gram.mjs) checks 8,192 exact algebraic identities and 1,706 good-shape geometry instances, not the physical theory.
