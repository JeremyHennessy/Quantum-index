# The actual longitudinal product washes out even with parallel cycles revealed

2026-12-02 UTC. This extends the restricted [neutral path estimate](2026-12-02-actual-neutral-chain-source-covariance-bound.md) to a bundle of short cycles. It controls the additional information in **one longitudinal product after the relative labels have already been seen**. It does not bound the relative labels or the marginal covariance they may carry.

## Exact conditional bundle law at the native stop

Fix the retained graph Y and use its deterministic rooted coordinates from the [residual-gauge description](2026-12-02-native-conditional-gauge-forest-neutral-activation.md). Between each successive pair of nodes in an additional contracted chain, allow a bundle of parallel oriented links, all distinct; invert reverse-oriented links with the corresponding deterministic change in centers. Write V_i for the first, or trunk, link of slice i. For every other link in that bundle retain its literal matrix relative to the trunk, Z_(i,a)=V_(i,a) V_i⁻¹, and write Z_(i,1)=1. The coordinate change preserves product Haar: at fixed V_i each nontrunk link changes by right translation. These are literal root-coordinate labels, not a gauge-average to their conjugacy classes. Observing Z can reduce the residual interior stabilizers.

Given the complete native earlier predictors/tags Q and Y, the actual added links still have independent normalized penalty factors before conditioning on these Z values. Changing variables and conditioning on all of them makes the different trunk slots **independent** again, with slice-specific conditional density proportional to

    exp(Σ_a λ_(i,a) Re[Z_(i,a) V_i Q_(i,a)⁻¹]).

The exponent is a single linear function of V_i, by cyclicity of the real quaternion trace. Thus this is exactly a translated central link heat bath with nonnegative concentration at most K_i=Σ_a λ_(i,a), even if the relative matrices and predictors are noncommuting. If its vector is zero the trunk is Haar. It is essential to condition on **all** earlier centers before factorizing the trunks: the posterior of those centers after Y,Z need not be independent.

For the total trunk product P along k slices, move all deterministic centers out of the convolution by conjugation. The Haar L² norms of centered initial/final factors are at most C(1+K_1)^(3/4) and C(1+K_k)^(3/4); the mean-zero intermediate spectrum is bounded by r_1(K_i)≤1−c/(1+K_i), as in the [actual bare convolution argument](2026-12-02-actual-bare-straight-lift-conditional-haar-washout.md). Hence at k≥2

    ||density(P|Q,Y,Z)−1||∞
      ≤ C [(1+K_1)(1+K_k)]^(3/4) exp(−c Σ_(1<i<k) (1+K_i)^−1).

This includes arbitrary actual prior and relative labels. For bounded width w and a fixed native stop the upper band Λ_m makes it O_(w,m)(exp(−c_(w,m) k)) uniformly in N,p. Variable width is paid by the displayed sum, not generally by a uniform rate.

## Actual marked incremental implication

Conditional on Y,Z, the preceding uniform likelihood ratio is retained by any earlier normalized positive source tilt. For signed earlier F,G, use the same conditional centered numerator and martingale identity as in the [isolated-path source bound](2026-12-02-actual-neutral-chain-source-covariance-bound.md). The effect of adding P on the product of singleton means is at most (ε/(1−ε))²||F||₂||G||₂ when the displayed error is ε<1. Its negative is the effect on the integrated conditional mixed covariance. If the complete fixed-stop observed graph and its deterministic ancestry fit opposite both normalized bare sources, replace the norms by their exact complete bare-cut projections, which have bounded separated reflected physical norms. This controls only the refinement of the observation from (Y,Z) to (Y,Z,P), without assumptions on the actual law or source relevance of Z.

There is **no** remaining Haar fiber assertion for all raw trunks after the Z's are fixed. Their local transported cycle orientations, or the relative-cycle measurements themselves, may carry a shared gauge-neutral source long after the total trunk product has become nearly Haar. The bound is neither for an arbitrary dense restored graph nor for its pre-existing normalized two-marker covariance. There is no selected forced-cavity estimate, stronger Ward moment or gap. It preserves Maxwell/neutral, coherent and hidden or logarithmically improved gapless possibilities; it is not a cure for relative source/perimeter normalization elsewhere. Independently checked and [3072 finite compact fixtures](verify-native-cyclic-bundle-trunk.mjs), not external or formal verification.
