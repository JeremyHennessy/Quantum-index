# High relative-cycle disagreements are suppressed in both actual marked source terms

2026-12-02 UTC. This extends the [actual crossed-source large-gap bound](2026-12-02-actual-posterior-relative-cycle-disagreement-tail.md) to **both** the same-arm and crossed pieces of the true normalized two-marker law in a specified buffered geometry. It supplies a spatial exponential price for these high-disagreement marked contributions at an actual fixed deep stop. It does not prove that all remaining terms, or the physical trace itself, exhibit such a rate.

## The physically normalized same-arm product is paid by a different norm

Keep the actual observation V_T and marked Q/tag buffers of the previous identity, on the positive half of a complete bare spatial site reflection π. Take two real normalized earlier bare trace packets F,G on the negative half so that F,G,πF,πG are pairwise separated with fixed clearance. Write B for the complete antipodal bare separator. The actual two posterior arms are conditionally independent given V_T; each has the genuine one-copy forward marginal with respect to the observed native noise. Denote

    F^B=E[F|B],   G^B=E[G|B],   A^B=E[FG|B].

The cut norm of A^B is not bounded by multiplying the first two norms. Instead bare half-Markov factorization and reflection give the exact identity

    ||A^B||₂² = E[(FG) π(FG)].

This is a genuine separated four-source physical norm, finite in the actual ordered tails under the [qualified pinned source interface](2026-12-02-pinned-trace-buffered-coarse-norm-qualification.md). It does not use a coincident raw product norm. The same factorization gives the individual physically separated two-point norms of F^B,G^B.

Let D be any signed coefficient depending only on the entire observed V_T and the corresponding opposite-half earlier predictor records in the two arms, with |D|≤prod_(s∈S) d_s^p. Here the marked relative-cycle differences d_s are those of the actual two separate earlier centers given the same V_T, using edge-disjoint bundled slots S. Bare separation before the posterior split makes the replacement of the **signed product** F_1G_1 by A^B_1 exact in E[F_1G_1 D]. No projection of the absolute product is taken. The other arm is independent given V_T, so adding it to the conditioning of the opposite-half record cannot affect this conditional mean. For crossed F_1G_2, use the previous separate projections.

Expand the product gap bound into products of actual radial errors as before. For each term, apply Cauchy across the two whole arms, with A^B in one arm and no source in the other. In each genuine forward marginal the assigned independent radial errors factor from the earlier source, so

    |E[F_1G_1 D]| ≤ ||A^B||₂ (C p/(1+λ_*))^(p |S|/2),
    |E[F_1G_2 D]| ≤ ||F^B||₂ ||G^B||₂ (C p/(1+λ_*))^(p |S|/2).

The reflected norm is needed for F_2G_2 in the same way; there is no assumption F and G are independent. λ_* is the minimum native marked penalty. These assertions require the **entire** observed/marked ancestry to be buffered, not just the displayed marked positions.

## Marked contributions of both exact covariance terms

Take F,G centered by their true finite-law means (for the signed translational differences this is exact). In the positive conditional two-arm law the true integrated conditional mixed term and stopped singleton covariance have respective replica forms

    ½ E[(F_1−F_2)(G_1−G_2)],       E[F_1G_2].

For a latent-dependent mark D insert it directly into these genuine replica expectations. Using the previous bounds, both resulting marked components are controlled by

    C [ ||A^B||₂ + ||F^B||₂ ||G^B||₂ ] (C p/(1+λ_*))^(p |S|/2).

For D an event indicator this separates actual portions of the exact replica integrals. If D depends on both latent copies, it is not generally the same as multiplying the conditional covariance by a V_T-measurable event. If D=1 this recovers the unmarked decompositions but not the displayed small factor for a nonempty S. There is no arbitrary signed product outside the reflected buffers.

## An exponential bound for specified high-disagreement paths

On the event d_s≥u at every marked slot, use D≤u^(-p|S|)prod d_s^p and take p of order (1+λ_*)u² (when large enough), with sufficiently small fixed coefficient. This gives a cost exp(−c (1+λ_*)u² |S|) times the true physical-norm prefactor, for both marked terms.

For example, consider any **verified** graph of possible relative-cycle labels, with degree ≤b, such that labels on a simple path have a conflict graph of maximum degree ≤M when two reuse an observed edge slot. A path of length ℓ with at least ρℓ high disagreements then has at least ρℓ/(M+1) mutually edge-disjoint high labels, by greedy selection. Starting at any of n₀ fixed anchors, there are at most n₀ b^ℓ paths and at most 2^ℓ subsets of labels to test. Summing the **absolute** source estimates (or bounding absolute source after the exact projections with the same norm argument) pays the union by

    C_norm n₀ exp(−[c ρ (1+λ_*)u²/(M+1)−log(2b)] ℓ).

At a fixed true sufficiently deep stop λ_* is large and can pay this under the stated graph conditions. In the signed replica application do the exact Markov projection for the actual union event first, and use the positive projected absolute integrand to sum path events, so no unjustified union bound on signed integrals is used. The stopped reference mesh is not sent to infinity with ℓ. The actual physical projection norms are uniform in their ordered tails when the reflected source clearances are fixed.

This suppresses the true **exceptional high-disagreement** part of both marked responses. It does not prove that their relevant long neutral part contains such high gaps, bound a sea of smaller within-noise-scale disagreements, or remove the pre-existing observed means. Central/overlapping geometry and the selected normalized signed cavity are still unestimated; no first missing inverse stress moment or mass gap. The argument is compatible with massless/Maxwell and logarithmically improved neutral or hidden low-energy channels. Independent check and [576 finite replica arithmetic checks](verify-both-marked-covariance-pieces.mjs); no external or formal verification.
