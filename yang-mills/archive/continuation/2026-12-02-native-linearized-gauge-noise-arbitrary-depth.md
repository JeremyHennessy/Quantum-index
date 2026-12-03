# Linearized gauge drifts can be averaged through arbitrary actual native depth

December 2, 2026 UTC. This supplies a concrete nonflat comparison using the [native two-copy overlap bound](2026-12-02-native-noise-two-copy-overlap-frobenius-action.md). It is not limited to exact pure gauge changes: replacing the compact site action by the exponential of its **linearized** link angle produces real quadratic non-Abelian errors. For prescribed independent isotropic site perturbations the genuine blocking noise pays those errors at fixed output even when their total squared action diverges. The result does not say that observed Wilson predictor differences are of this type.

## Exact predictable alignment, including noncommuting links

At a native step first form all actual predictors q_e and tags on the common history, without imposing a quiet chart. Assign independent bounded isotropic imaginary site vectors φ_x, with |φ_x|≤h, before drawing the fresh edge noises. These can have site-dependent radial laws fixed predictably in the geometry; vertices outside the prescribed set have φ_x=0. Require gauge-equivariant laws and support choices (e.g. deterministic marked coordinates and rotationally invariant vector draws). For every edge e=(x,y) incident to a moving site, replace the center by

    q'_e=exp(A+B) q_e,       A=φ_x,       B=−Ad_(q_e) φ_y.

The exact compact site action would instead use exp(A)exp(B)q_e. Apply the site gauge g_x=exp(−φ_x) to the outputs. In the aligned representative the new center is

    q~_e = R(A,B) q_e,       R=exp(−A) exp(A+B) exp(−B).

Every incident edge, including an edge across the marked boundary, is included. The [predictable native gauge rule](2026-12-02-predictable-gauge-quotient-wilson-source-action.md) conjugates the independent fresh noises by g at their respective tail vertices; their joint conditional central law is exactly preserved. Importantly g is chosen before any of those noises. Subsequent actual tags and native maps are gauge-equivariant, and the prescribed fresh perturbation law is also equivariant. Thus induction gives the same law of physical outputs for the original alternative and its aligned representative, jointly with the unchanged bare input. This is an orbit-law comparison, not equality of raw gauge histories; the hidden φ is not a visible state used by later selectors.

The unit-quaternion product on the fixed bounded leaf gives, uniformly in all q_e,

    R(A,B)=1−[A,B]/2+O(h³),       |R−1|≤C h².

For example multiplying the three exponential series, the linear terms drop, and the second-order remainder is (BA−AB)/2. The fields at their two endpoints commute only in a special case. The real radial loss is exactly Re(R−1)=−|R−1|²/2. In fact independent isotropic sites imply that A and B are independently isotropic even for nonflat q_e. The law of R is invariant under simultaneous SU(2) conjugation, hence its expectation is real; the exact identity gives |E(R−1)|≤C h⁴. No cancellation of the random commutator itself is claimed. Alternatively independent centered symmetric endpoints kill the quadratic expectation and simultaneous sign symmetry kills the cubic expectation, with the same mean order.

## A joint proxy despite shared sites

Let δ_e=(R(A,B)−1)q_e be the aligned unit-center displacement and set Y_e=√(λ_e r_(λ_e)) δ_e in the exact two-copy overlap criterion. Its marginal mean has magnitude at most C√λ_e h⁴. The joint proxy can be paid without an independent-edge assumption. At a fixed shared visible history, displacements in each proper edge-color class have disjoint independent site endpoints. The number of colors is bounded by a constant because the lattice degree is bounded. Within one color, scalar Hoeffding for each centered bounded displacement and independence bound its linear exponential by exp(C Σ_e λ_e h⁴ |v_e|²). Hölder across the fixed number of colors, rescaling each exponent by that number, gives the same upper with a different constant for all quaternion test vectors v. Thus a valid positive joint proxy is block diagonal with blocks Cλ_e h⁴ I_4, even though the true conditional covariance need not be diagonal.

For M marked bonds and comparable rates λ (or use the sums below), the exact comparison pays

    ||m||² ≤ C Σ_e λ_e h⁸,
    ||Σ||_HS² ≤ C Σ_e λ_e² h⁸,
    ||Σ||_op ≤ C max_e λ_e h⁴.

For comparison, the leading imaginary residual is −A×B. Its cross-edge covariance vanishes at this order for distinct edges sharing only one site because the other endpoint is centered and independent. At each edge its variance is positive for nonzero isotropic radii at both ends: if the coordinate variances are σ_x², σ_y², the leading local covariance is 2σ_x²σ_y² I in the imaginary tangent. This makes clear why the pointwise gauge-aligned residual is not actually an exact gauge change. The proxy bound does not use this leading covariance to approximate the distribution or assume residual independence.

## Arbitrarily many physical refinements in the actual comparison

On a deterministic bounded physical ancestry use h_i≤C a_i^α with α>1/2, logarithmic native λ_i, and at most C a_i^(-4) marked bonds at level i. All histories have the uniform conditional envelopes above. Starting sufficiently deep, the covariance proxy norm is less than 1/2, and the actual likelihood squared-moment exponent along the visible aligned history is at most

    b_k ≤ C Σ_(i≥k) a_i^(8α−4) (1+log(1/a_i))².

This tends to zero as k increases, uniformly over arbitrary terminal depth by the verified geometric native clock. In the explicit fixed-radius isotropic example with both ends active on order a_i^(-4) bonds, the expected *gauge-aligned quadratic residual action* is of order λ_i a_i^(4α−4) and can diverge when 1/2<α<1. Thus a total-motion requirement would miss precisely a comparison that the actual noisy law can mask. The final laws in the aligned representation are close in the likelihood sense of the previous note; any fixed output gauge-invariant O with a paid norm inherits its corresponding comparison. If the complete changed cone is truly opposite a bare reflected cut from a signed physical mark, one can also apply that note's signed separated-source bound with its actual four-point norm, not by dividing by a possibly vanishing expectation. Bare law, native link representation, tag rules and final normalization are not altered in either comparison.

## Remaining proof barrier

The new estimate pays *approximate gauge drifts from prescribed independent isotropic site noise*, with their real noncommutative residual and no flat-background requirement. A decomposition of true source-weighted Wilson predictor differences into such a gauge-like part plus a controlled physical coherent remainder is not proved. One cannot relabel a measured coherent flux as this independent site field, and gauge choices made using the fresh edge noise need different accounting. Full stochastic fixed-output stability, genuine curvature transport, neutral ambient decay and the first missing trace inverse moment remain open. This is an actual native-noise comparison, not a proof of a physical gap. Commuting fields give a degenerate commuting diagnostic, but also do not solve the full Wilson problem.

Independent mathematical review and the [compact color and rate fixture](2026-12-02-verify-native-linearized-gauge-noise.mjs) check alignment, sign symmetry and overlapping edge covariance. No claim of an actual upstream numerical law.
