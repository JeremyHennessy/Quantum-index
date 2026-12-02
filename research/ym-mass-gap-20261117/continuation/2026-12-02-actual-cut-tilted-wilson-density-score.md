# A local Wilson density derivative has a source-tilted Gaussian score bound

2026-12-02 UTC. This improves the exceptional-set charge in the [actual noisy relative response](2026-12-02-growing-noisy-wilson-curvature-response-from-bare-law.md). It directly holds under the positive physical cut tilt even though no useful probability of sparse coherent chart failure under that tilt is yet known.

Fix an active set of bare links **off both complete cuts**, and condition on its inactive exterior. Use the [actual balanced source tilt](2026-12-02-actual-source-tilted-radial-and-dense-box-energy.md), whose weight depends only on that exterior, so the conditional law of the active variables is ordinary compact Wilson. Their dependence need not be a product law; several active links may occur in a single plaquette. In a chart defined using only inactive coordinates, choose fixed imaginary unit-Lie-vector multiples A_e on the active slots. Write `X` for the generator of the product flow `U_e→exp(t A_e)U_e`. It preserves product Haar and commutes with its time translations. Inactive chart choices may depend on the fixed exterior. Let H be the actual Wilson price sum and `H_t=H∘flow_{−t}`. The shifted conditional density ρ_t=exp(−βH_t)/Z has the same exact normalizer as at t=0, since the flow changes neither the cut data nor Haar.

A quaternion plaquette with active factors in either orientation has second directional derivative of its real trace bounded by `(Σ_{e∈p}|A_e|)^2`: differentiate the product twice, and all unchanged factors and rotations have unit norm. Since each link meets at most six plaquettes and an ordinary face has four factors, summing gives the uniform signed Hessian bound

    |X²H_t| ≤ C A,      A=Σ_e |A_e|².                                      (1)

The number of links and exterior field impose no further multiplicative loss. Set Y=β XH_t, the first density score. Haar integration gives E_t Y=0. For any integer p≥1, integrate the derivative of `(XH_t)^(2p−1) exp(−β H_t)` in the actual conditional law. There is no boundary term on the compact product and the exterior, tilt and choices A_e are fixed. The exact recurrence is

    E_t Y^(2p) = (2p−1)β E_t[Y^(2p−2) X²H_t]
                ≤ (2p−1) Cβ A E_t Y^(2p−2).

The even moments are thus controlled by those of a Gaussian with variance CβA, even for nonflat and noncommuting exteriors. Neither a curvature chart nor a regionwise Gaussian approximation is needed for this conditional score estimate. If A is deterministic, the same estimate holds after integrating all exterior configurations under the actual positive physical cut law. If A is exterior dependent, retain the conditional result or take a uniform upper bound for A before this integration. The second density score is

    ρ_t''/ρ_t = Y² − β X²H_t,       ||ρ_t''/ρ_t||_(L^p) ≤ C p β A.

Now let E be a **fixed** bad set in the translated field coordinates and any downstream random seeds with the actual parameter-independent conditional laws; let |F|≤1 be any fixed readout, with branch switches allowed. Derivatives with respect to t fall on the density only. At a given t write α for the event probability measured in the actual shifted law. Hölder with p=max(1,ceil(log(1/α))) gives

    |d²/dt² E_t[1_E F]| ≤ C β A α(1+log(1/α)).                            (2)

The derivative is for the fixed event/readout in the frozen variables, not a moving event. The estimate holds locally and uniformly over t once the event probability is uniformly bounded; it is zero at α=0 by the exact density identity. If the initial law is a shifted product of central Wilson noises, the same proof for their single-link potential replaces βA by `Σ_e λ_e |A_e|²`. Scores have conditional mean zero given the inactive exterior, so they do not create an artificial response for an exterior-only readout.

For the prior Landau translation normalized by final plaquette Φ, of finest support ≤C P and total integer refinement D, one has (A=O(P^6/D^4)) directly from its angle generators. Equation (2) replaces a worst-case β² polynomial rate factor by a linear β squared-direction cost, without using a raw coincident source norm. It does **not** show that α is sufficiently small at the required physical normalization, that bad exteriors are typical or negligible, or that A is bounded as depth grows at fixed output. It is one usable separation between *size of the signed density response on a specified exception* and the remaining *actual source-weighted probability of that exception*. The latter still defeats a uniform sparse exterior repair. A local score bound alone admits the analogous commuting and gapless comparisons and is not a control of neutral/hidden states, physical perimeter, or the complete trace inverse moment.

Internal independent review checked conditional Haar integration, Hessian, uniform moment recurrence, and the frozen-event scope. The [256 compact integration fixtures](2026-12-02-cut-tilted-score-fixture.mjs) check the scalar score recursion, not Wilson simulation or independent mass-gap evidence.
