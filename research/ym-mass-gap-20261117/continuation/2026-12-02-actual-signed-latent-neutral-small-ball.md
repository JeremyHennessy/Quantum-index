# Signed sums of actual latent Wilson stars retain typical fluctuations

December 2, 2026 UTC. This strengthens the [actual neutral-star variance lower](2026-12-02-actual-neutral-star-collective-variance-lower.md). The lower variance by itself could come from a small exceptional set. Here the signed sum of a packed family has a cutoff-uniform **small-ball bound at its own coefficient norm**. It tests an explicit, ordinary bare neutral source even after the central links have been integrated out. It is not an estimate of the off-diagonal covariance of disjoint packets or of the full signed Ward trace.

## An oblique scalar of the true one-link law has a bounded density at scale β

Let q have density proportional to exp(κ n·q) on S³ with respect to probability Haar, as in the actual Wilson heat bath or its transported private pivot, κ≤6β. For an arbitrary unit vector v consider the scalar x=v·q. Write r=(1−x²)^(1/2), a=n·v, b=(1−a²)^(1/2). Under Haar the scalar x has density proportional to r, and the remaining uniform S² azimuth contributes sinh(κ b r)/(κ b r) in the tilted law (use its continuous value at zero). Restricting a Haar cap around the vMF mode bounds its normalizer below by c e^κ(1+κ)^(-3/2). Thus the scalar density is bounded by

    C (1+κ)^(3/2) r exp[−κ(1−a x−b r)]/(1+κ b r).

This implies a uniform sup bound C(1+κ), even if the observation direction is oblique to the mode. For κ≥1, if r≤κ^(-1/2) use the prefactor directly. Otherwise, if b≥r/2, the denominator costs at least κ r²/2 and the prefactor becomes at most C√κ/r≤Cκ. If b<r/2, use 1−a x−b r=[(a−x)²+(b−r)²]/2≥r²/8 and maximize r exp(−κr²/8). Bounded κ is immediate from the same displayed bound. This estimate does not use a favorable exterior or Gaussian replacement.

## Good private pivots in the genuine latent means

Let the packed marked central links e have six unit staples q_j with pairwise private far parallel links as in the previous [actual packing test](2026-12-02-actual-neutral-star-collective-variance-lower.md). Specifically no candidate far pivot is in another marked star's footprint, and no ordinary Wilson plaquette touches two candidate pivot links of different stars. Work in the ordinary bare law, or under any nonnegative integrable density that ignores the candidate pivot links and has positive normalizer. Boundary conditioning is also allowed if all candidates are integrated, all their action terms are retained and each candidate's conditional law is still the true Wilson vMF. No restriction on the other source weights is needed.

For a fixed choice of one pivot per star and an exterior that holds all others fixed, the conditional pivot links are independent. Each staple at the chosen pivot is a Haar isometry of that link. Put S=Σ_j q_j, S_0=S−q_j, s_0=|S_0| and x=q_j·S_0/s_0 when s_0>0. The exact central-link-averaged star is

    Z_e = β(6−σ r_(βσ)),       σ=|S|=(1+s_0²+2s_0x)^(1/2),

where r_κ is the axial vMF mean. On the exterior-measurable event s_0≥1, the map x↦Z_e is monotone with derivative magnitude at least cβ. Indeed r_κ≥c κ/(1+κ) and r'_κ≥0, so (s_0/σ)(r_(βσ)+βσ r'_(βσ))≥c uniformly there, including the end case by continuity. The oblique scalar-density estimate therefore bounds the conditional real density of this Z_e by an absolute constant. The potential scale ambiguity of the pivot direction is gone; all bounds are in the actual β-scaled microscopic units.

## No adaptive pivot selection, no independent star law

For deterministic real c_e, not all zero, put W=Σ_e c_e² and F=Σ_e c_e Z_e. Average over one uniformly random pivot index per star chosen independently of the entire gauge field. For each **fixed full configuration** at least one pivot is good in each star, since the average of |S−q_j|² over its six indices is 1+(2/3)|S|². If W_good is the sum of the c_e² of the selected good pivots, then 0≤W_good≤W and its expectation in the independent choices is at least W/6. Consequently the event W_good≥W/12 has probability at least 1/11 for every fixed full field. In particular

    1_(F∈I) ≤ 11 E_choice[1_(F∈I) 1_(W_good≥W/12)]

for every real interval I. For each fixed choice, **now** condition on its exterior links. This is the step where all good indicators, and hence the displayed good-weight event, become fixed. No pivot is selected after seeing its own sample. The independent good Z_e variables have uniformly bounded real densities. By the [weighted density inequality of Rudelson–Vershynin](https://arxiv.org/abs/1402.4492) (Theorem 1.2), their weighted sum has density at most C/W_good^(1/2); convolution with the independent sum over bad pivots does not increase that bound. Averaging the exterior and pivot choices gives

    P(F∈I) ≤ min(1, C |I| / (Σ_e c_e²)^(1/2)).

The same proof works for joint real intervals of finitely many disjoint marked subcollections with no conflicts between their global pivot sets. At fixed field the choices are independent between subcollections, so use the product of their favorable probabilities, and after exterior conditioning apply the independent conditional density bounds to each sum. This gives the product of the small-ball bounds with absolute constants per subcollection. This assertion concerns joint **small intervals**, not factorization of the actual full laws or absence of covariance.

In particular for any centering constant (including the unconditional mean), the magnitude of a signed sum is at least c||c||₂ with uniformly positive probability. Its variation cannot be explained purely by rare configurations at this scale, even under a qualifying positive cut tilt. When all pivots are strictly integrated inside a Wilson slab, the corresponding event kernel has the same small-ball factor relative to the **same** positive unmarked kernel pointwise in its endpoints. For arbitrary signed L² endpoints this supplies an absolute normalized matrix-element bound using their norms, not a ratio to an unknown signed amplitude. A same-vector low-band diagonal comparison, if its spectral premise is verified, is obtained as in the [slab diagonal estimate](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md).

## Research consequence

This is a typical-fluctuation counterpart to the rigid cap and rare cluster estimates: after exact central averaging, a locally signed packet can neither be treated as deterministic nor paid by the exceptional high-action sector alone. It places the nontrivial quantity at the ambient covariance of ordinary latent means, rather than an artifact of rare variance. It does not match this packed microscopic model to the physically normalized signed Ward trace, give decay of a normalized pair, or prove that these same typical fluctuations propagate across distance. In particular the free quadratic comparison can retain nonzero ordinary fluctuations, and hidden low spectral weight, coherent curvature, perimeter and relative-source issues remain. No new D1 inverse moment, stochastic fixed-output limit, or mass gap is claimed.

Independent internal review and [finite scalar and pivot arithmetic checks](2026-12-02-verify-latent-neutral-small-ball-arithmetic.mjs); the exact product-law concentration theorem is used only for conditionally independent pivots, not for the ambient source.
