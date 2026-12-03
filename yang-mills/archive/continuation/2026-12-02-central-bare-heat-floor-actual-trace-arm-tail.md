# The actual trace arm pays the high-spin tail for one central bare Wilson bond

2026-12-02 UTC. This closes the source-specific high-spin residual in the [previous actual central heat-floor test](2026-12-02-native-central-heat-floor-high-character-obstruction.md) for a genuine **bare transfer-bond edit**. The bound uses the same even period and the original partition function, not a full operator norm comparison. It is not a central estimate for arbitrary changes in a blocked descendant.

## Matched reflection with the antipodal bond retained

Use the actual positive spatial Wilson transfer T=D C P_g D with all notation and positive half-weights as before. On an even period P=2L+2 put the central and antipodal transfer bonds opposite each other; reflection about their midpoints exchanges the two remaining L-step arms. The fine mesh reflection is shifted from the site-centered version by half a mesh; use the fixed matched native normalized signed packet F in one arm with strictly positive physical clearance from both ends, and its exact reflected copy. Its fixed translated smooth smears and normalization qualify as the same separated continuum source in the ordered limits. There is no source on either edited boundary. Denote its actual signed arm insertion kernel by N(x,y), near end x and far end y. Write Z_P=Tr T^P. The original signed pairing is positive and equals

    M₂ = Tr(N* T N T)/Z_P = ||T^(1/2) N T^(1/2)||_HS²/Z_P.

For replacing only the central crossing transfer T by T' the numerator with original denominator is Tr(N* T' N T)/Z_P. The retained T at the far cut matters for normalization.

## Polynomial tail for this actual signed source

For a marked transverse link b on the near slice, let Π_> be its representation degree projection above K=ceil(L₀β), where L₀ can be an arbitrarily large fixed constant. This commutes with C and P_g, not necessarily with D. The high contribution to the actual centered pairing is

    Tail_b = ||C^(1/2) P_g Π_>(D N) T^(1/2)||_HS²/Z_P.

The exact bare integral for D(x)N(x,y) depends on x_b only via exp(β x_b·S) after all other integration variables including normal gauge links are fixed. This is because the two near endpoint spatial half-weights together make a complete spatial action there, and one normal plaquette enters the arm at a fixed near link. At most four tangent plaquettes and one entering normal plaquette touch it, so |S|≤5. Inverse traversals still give real-linear functions of the unit quaternion x_b. F is independent of x_b by its positive stencil clearance; no statistical independence between F and the other links is claimed.

Write e^(β x_b·S)=e^(−5β) e^u, u=β(5+x_b·S)∈[0,10β]. Truncate the series for e^u at degree K. Its pointwise relative error is an upper tail of a Poisson random variable of mean u, bounded uniformly by δ_L₀≤exp(−c_L₀ β) with c_L₀ arbitrarily large for large L₀. For instance for k=K+1≥10β the exponential bound is exp(k−10β+k log(10β/k)). Integrate this truncated polynomial against the true signed F and all other fixed-endpoint Gibbs factors. It gives a kernel J polynomial of degree ≤K in x_b, hence Π_> J=0 by the degree decomposition of coordinate polynomials on S³. It need not itself be gauge invariant. The pointwise remainder R=D N−J obeys

    |R(x,y)| ≤ δ_L₀ ||F||∞ D(x) T^L(x,y).

Here T^L is the true vacuum arm weight, since after replacing |F| by its bound the exact same bare arm is integrated. No ratio to a signed conditional mean is assumed.

The high projection commutes with C and P_g and is a contraction; it may therefore be removed **after** dropping J for the upper bound. In trace form the remaining square is Tr(R* C P_g R T). Both C P_g and T have nonnegative kernels (the first by averaging positive convolution over gauge transformations), so the pointwise envelope gives

    Tr(R* C P_g R T)
      ≤ δ_L₀² ||F||∞² Tr((D T^L)* C P_g (D T^L) T)
      = δ_L₀² ||F||∞² Z_(2L+2).

This step does not assume pointwise kernel positivity of T^(1/2), only of T itself and the actual projected convolution. Thus Tail_b≤δ_L₀²||F||∞², including the exact same far partner and partition. For the native normalized grade-four signed packet [the actual cutoff envelope](https://github.com/JeremyHennessy/Quantum-index/commit/2d6feffbfdc5edb6ed6d523c5dbbb425070cdbb6) is ||F||∞≤C a^(-4-o(1)); at β asymptotically comparable to log(1/a) the high term is smaller than any prescribed cutoff power with L₀ sufficiently large. The cusp of an RG selector is irrelevant here: the analytic variable is a bare Wilson link away from the source.

## Genuine central comparison at this one bare slice

Choose the heat floor small enough that q exp(C_L₀ β) also beats the desired cutoff power on all degrees ≤K, using the [previous Bessel lower bound](2026-12-02-native-central-heat-floor-high-character-obstruction.md). Then the normalized central signed pairing error is at most

    q exp(C_L₀ β) M₂ + δ_L₀² ||F||∞².

This is relative to M₂ in ordered tails where its fixed positive physical value is bounded below. For several transverse links in the same central transfer bond, use their commuting projections: the at-least-one-high projection is at most the sum of the individual ones. The low-band log error adds, and all factors have global relative multiplier ratio in [0,(1−q)^(-1)]; for total q mass small enough the high error coefficient is again ≤1. At fixed physical transverse volume the mark count is O(a⁻³), which both chosen powers can pay. If one normalizes by the new partition, its relative change is bounded by the product of the same pointwise law ratios, also paid. This is a comparison to the actual signed physical bare pair for these actual specified central **kinetic** changes, not an abstract form theorem on arbitrary signed functions.

No arbitrary positive-width center slab, descendant edit at a fixed physical output, or conditional neutral covariance estimate follows. The proof specifically needs the local analytic Gibbs factor in one bare link variable and an edit diagonal in its harmonic representation. Nonlinear predicted centers, selectors straddling the cut, full blocking depth, perimeter-attenuated mixed expectations and the unshifted trace's large separation remain open. The claim is compatible with Maxwell and hidden/neutral gapless channels; no first missing trace moment or mass gap. Independent proof check and [640 finite transfer/polynomial checks](verify-central-actual-trace-arm-tail.mjs), not a formal or external review.
