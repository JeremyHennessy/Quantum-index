# Exponential actual source attenuation along an isolated neutral stopped corridor

2026-12-02 UTC. At full native noise strength, this bounds a restricted **source-bearing** neutral channel, after the [exact conditional forest deletion](2026-12-02-native-conditional-gauge-forest-neutral-activation.md). It can handle pre-existing retained holonomies with restricted residual groups at the two ends. It pays the resulting change in both the stopped singleton and integrated conditional mixed terms. It does not estimate the full stopped graph or prove stress-trace decay.

## Exact sufficient statistics, even for restricted endpoints

Retain actual output Y on an arbitrary graph I at a fixed stop m, using the explicit positive posterior of the previous note. Restore edges E forming one simple path of length k in the contracted graph of retained components, with every intermediate retained component having full residual SU(2), and with no further added observations at those nodes. The two end components may have arbitrary stabilizers. Use fixed root coordinates within each retained component via its actual retained-tree transport. The oriented new link in these coordinates transforms by independent residual endpoint gauges. Inverting reversed traversal is harmless.

Use only the residual full gauges at the k−1 interior nodes; the endpoints are fixed. They act transitively on the raw edge configurations at fixed oriented path product P. Indeed replacing the path-edge coordinates by its k−1 partial products and its total product is Haar-measure preserving, and each internal gauge acts independently on the corresponding partial product, fixing the total. Thus conditional on Y, on P and on any earlier gauge-invariant source vector, the remaining restored raw path coordinates have exactly the Haar fiber law. In particular observing the whole path adds no information beyond P for any such true source. This is a statement after residual gauge averaging conditional on Y, not that the raw edge output given all predictable centers is invariant separately under every interior gauge.

## A bounded relative likelihood on the actual latent fields

Given all earlier fields, native tags and actual Y, the restored path's fresh noises are genuinely independent (the observed factors had distinct edge slots). The root-coordinate path product is the product of deterministic predictor factors interleaved with translated/inverted central noises. Move the deterministic products out, conjugating these true central noises by the corresponding deterministic prefixes. The exact conditional density of P is a translate of a convolution of its actual k penalty factors.

The [fixed-stop upper native band](2026-12-02-stopped-wilson-noise-and-flag-density.md) bounds all those rates by a constant Λ_m uniformly over terminal depth and admissible periods. Each factor has bounded Haar L² norm and nontrivial Fourier multiplier uniformly ≤r<1: for SU(2), the [positive angular heat mixture](2026-12-02-native-heat-floor-relative-arbitrary-depth.md) bounds all degrees by the fundamental, and each concentration ≤Λ_m. For k≥2 place the first and last centered densities in L² and bound the middle convolutions on the mean-zero space, to get

    ||density(P|Q,Y)−1||∞ ≤ C_m r^(k−2) = ε_k.

A deterministic translation does not alter this bound. For k=1 simply use finite density bounds, not a small-error assertion. This is exponential in native length at one **fixed** m; the constants need not be uniform when m changes.

The same construction applies to several paths with distinct edges and disjoint unrestricted interiors, each interior not an endpoint of another path; endpoints may be shared. Conditional on earlier variables and Y the different path-product noises are independent, and residual averaging yields independent Haar fiber coordinates. Their likelihood ratio to independent Haar products is between prod_i(1−ε_i) and prod_i(1+ε_i). When Σ ε_i is small this is between 1−δ and 1+δ with δ≤CΣ ε_i. For one path take δ=ε_k. The ratio comparison survives any normalized positive earlier gauge-invariant source weight (including a bare positive trace tilt) or arbitrary integration on Y. It assumes no independence of latent predictors or of earlier marks.

## Both normalized marker terms can be paid in a separated physical geometry

Let f_0=E[F|Y] and f_1=E[F|Y,V_E] for a real earlier gauge-invariant F, and similarly for G. Write k(P,Q) for the joint likelihood in product coordinates. Conditional on Y the centered numerator is E[(F−f_0)(k−1)|Y]. Hence, when δ<1,

    |f_1−f_0| ≤ δ/(1−δ) E[|F−f_0||Y].

The corresponding integrated stopped-singleton **increment** is, by the actual tower and orthogonality,

    E[f_1g_1]−E[f_0g_0]=E[(f_1−f_0)(g_1−g_0)],
    |increment| ≤ (δ/(1−δ))² ||F||₂ ||G||₂.

A cutoff-uniform raw equal-point L² does not follow. In the following restricted physical geometry it is not required: place the **entire** deterministic ancestry of Y and V_E inside a bare half separated from both normalized trace sources by its two complete bare antipodal cuts B. Replace F and G in the singleton conditional means by their actual projections E[F|B] and E[G|B], using bare Markov separation and independent downstream seeds. These are gauge invariant and their L² norms are the fixed physically normalized separated reflection norms, as in the [pinned cut qualification](2026-12-02-pinned-trace-buffered-coarse-norm-qualification.md). The signed trace source need not be replaced by a raw positive envelope. The same increment bound now pays those genuine projected norms uniformly in the ordered regulator tails for each fixed source geometry. For translations along the separating plane, retain the same perpendicular clearances and reflected norm conventions.

The total source covariance itself is unchanged when observations are added. Thus the change in the **integrated conditional mixed covariance** is exactly the opposite increment, by the actual normalized two-marker identity. This controls redistribution of both terms caused by the specified path, not the size of either pre-existing full contribution or the pointwise conditional covariance. At fixed stop and fixed normalizations the restricted contribution has genuine exponential attenuation in the path length. There is no asserted probability that all routes of the full observed graph enjoy this topology: intersecting paths, short cycles or restricted interior components, and the unmodified entire stopped and forced covariance are all outside the argument. No first missing stress moment or gap. Maxwell/gapless neutral mechanisms, raw relative/perimeter effects, hidden light states and coherent nonlinear curvature remain. Independent check and [768 finite likelihood/covariance checks](verify-native-neutral-chain-source-bound.mjs), not formal or external review.
