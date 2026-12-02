# The actual common-output posterior has a source-weighted large-relative-cycle tail

2026-12-02 UTC. This bounds discrepancies **between two earlier records with the same observed raw output**, not the covariance of the neutral relative-cycle means themselves. It is an annealed native estimate independent of a quiet chart or predetermined hybrid movement.

## True forward marginals inside the paired posterior

At a fixed actual stop use the [true positive last-step law](2026-12-02-normalized-wilson-two-marker-covariance.md). Select a set of observed output links V_T and record the actual fine history and tags relevant to them. Given V_T take two conditionally independent copies of the earlier records using their true Bayes normalization. For each arm i, the joint law of that record and V_T is the true one-copy forward marginal. Consequently, for distinct marked observed edges e, the radial errors

    A_(i,e)=|V_e−Q_(i,e)|

in that arm are actual central noise chords, independent of its pre-noise history and independent across e (native rates fixed at a given regulator). There is no corresponding unconditional independence between the two arms. If using root coordinates of a retained raw Y included in V_T, the same deterministic endpoint transports act in both arms, preserving chords. No independence of those transports is needed.

For an actual two-link relative center η=Q_a Q_b⁻¹ in those coordinates, between the two earlier records the chord is at most

    d=|η_1−η_2| ≤ A_(1,a)+A_(2,a)+A_(1,b)+A_(2,b).

This is triangle on compact unit products through the **same actual raw** observations, not a substitution of independent center draws. For a family S of edge-disjoint two-link bundles, mark their d_s, and let λ_* be the minimum native rate of their underlying slots. The unconditioned annealed bound is

    E prod_(s∈S) d_s^(2p) ≤ (C p/(1+λ_*))^(p |S|),   p≥1.

Indeed expand each finite sum after using convexity (Σx)^q≤4^(q−1)Σx^q. Each product term assigns one radial edge to one arm at each bundle. Cauchy across the two entire arms then uses the exact independent one-copy radial moments within each assigned set. The actual Haar radial tail gives E A^(q)≤(C q/(1+λ))^(q/2) uniformly q≥2 (for λ small use compact boundedness; integrate the Gaussian tail for λ large). This argument needs edge distinctness, not disjoint entire predictor supports.

## Signed crossed physical weighting without a same-point norm

For any two real earlier sources F,G with L² norms on their true single-arm laws, and any coefficient D whose absolute value on the paired record is at most prod_(s∈S)d_s^p, the same expansion gives the sharper crossed bound

    |E[F_1 G_2 D]| ≤ ||F||₂ ||G||₂ (C p/(1+λ_*))^(p |S|/2).

In each summand apply Cauchy to |F_1| times its assigned radial factors and |G_2| times its assigned radial factors. Their one-arm squared expectations factor exactly, because an earlier source and its own forward central radial noises are independent. No higher moment of either source and no absolute source-density envelope is needed. This pertains to **crossed** F_1 G_2, not arbitrary same-arm mixed products.

For actual normalized signed bare F,G there is a precise separated application. Require the complete output V_T and all predictors/tags used by D to have their ancestors in a bare half opposite both source supports with positive clearance, and D to depend only on that record and the observed slots. In each arm use the complete antipodal bare separator B of that half. Conditional independence of bare halves given B with independent downstream seeds gives E[F|B, opposite-half record, V_T]=E[F|B], and likewise for G. Since the arms are conditionally independent given V_T, replacing each **signed** factor in the crossed expectation by its own E[F|B], E[G|B] is exact. One may then take absolute values and use the resulting physically normalized separated reflected L² norms, as in the [qualified bare cut](2026-12-02-pinned-trace-buffered-coarse-norm-qualification.md). It would be wrong to project |F| the same way or to include arbitrary observed links elsewhere in V_T. This derivation uses the true source, not a normalized polynomial surrogate.

For example on the event d_s≥u at every marked slot, the crossed signed expectation costs the displayed bound times u^(-p|S|). Taking p of order (1+λ_*)u² with a sufficiently small fixed coefficient (when this is large) gives exp(−c(1+λ_*)u²|S|) relative to those separate source norms. Similar unweighted bounds follow by Markov. If actual nonnegative normalized pair weights instead have a verified joint density bound B, Hölder costs at most B^(1/p)(C p/(1+λ_*))^|S| for the product of squared d_s. That envelope is not asserted for the selected forced source. The exponential price here concerns actual high **posterior disagreement**, not the probability of pre-conditioning large relative cycles. Summing geometrically marked choices only makes sense once distinctness/multiplicity is audited and the rate pays the combinatorial choices.

This improves the true normalized rare-configuration handle for a specific portion of the neutral posterior. It does not show that the full forced/stopped covariance has these difference factors, does not bound typical differences below the native noise scale, does not control the pre-existing latent neutral means, and does not extend to arbitrary overlapping or central source observations. A coherent quiet neutral field and all the Maxwell or logarithmically improved low-spectral alternatives remain possible. No first missing stress moment, long-distance full upper or gap. Independent derivation and [2560 finite checks](verify-actual-posterior-relative-cycle-tail.mjs); no formal or external review.
