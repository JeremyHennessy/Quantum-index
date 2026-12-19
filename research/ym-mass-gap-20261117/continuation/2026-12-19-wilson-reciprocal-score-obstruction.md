# Native Wilson block curvature is unchanged by one-way Schwinger–Dyson improvements

December 19 UTC · Track A C/D1 · exact interacting finite regulator. We test whether a non-Abelian link integration-by-parts correction can remove the leading original scalar stress response while allowing the correction to depend on a long exterior history. Ordinary short-range corrections leave only contact terms. The stronger result is that **one-way time dependence, even over an increasing part of the period, also leaves the original infrared readout exactly unchanged**. The only possible separated correction in this class is reciprocal derivative feedback; its exact bound uses neither exceptional-field clipping nor a comparison with the free law.

## 1. Actual Wilson path and a pair of integration-by-parts identities

Let μ(dU)=Z⁻¹ exp(−A(U)) dU on the full compact periodic Wilson links at fixed finite spatial volume V and period N, with gauge-invariant insertions. The original time-slice scalar action mark F_i is the derivative of the block deformation before summing slots. Its support is within the original one-step plaquette stencil. Allocate independent link coordinates I_i to layers by initial time, including time-like links; the Hessian ∇_(I_i)∇_(I_j) A vanishes beyond cyclic distance 1. The derivative of F_i in I_j is also zero beyond this margin. This formulation assumes no temporal gauge fixing, exterior projection, truncation in irrep or fields, or vacuum limit.

For smooth real vector fields X_i with derivative directions only in I_i, take the score S_i=div_(I_i) X_i−X_i·∇_(I_i) A. The coefficients of X_i are allowed to depend on other slices and on the whole spatial extent. Gauge-equivariant X_i ensure gauge-invariant scores; Haar integration by parts holds prior to taking the gauge-invariant expectation. Write link derivatives using invariant tangent frames. They commute between I_i and I_j for i≠j. Then E S_i=0 and

    E[S_i F_j] = −E[X_i·∇_(I_i) F_j].

In particular both off-contact mixed terms vanish **regardless of the support of the coefficients of X**, as long as the differentiation directions stay in the indicated slices. For distinct slices, applying Haar integration by parts twice gives

    E[S_i S_j] =
      E Σ_(a in I_i,b in I_j) (∂_b X_i^a)(∂_a X_j^b)
      + E Σ_(a,b) X_i^a X_j^b ∂_a∂_b A.

Indeed ∂_a S_j=div_μ,j(∂_a X_j)−Σ_b X_j^b ∂_a∂_b A. Integrate the divergence in j against X_i^a. The two integrations give the displayed plus signs. There are no same-link commutators in this identity. Covariance equals expectation for the scores, because their means are zero. Thus at a separated pair only the **product** of reciprocal derivatives can contribute. Statistical correlation of distant X coefficients alone cannot replace reciprocal derivative dependence.

For any smooth time-translated X whose slice-i coefficients depend only on current and preceding L layers cyclically, with 2L<N, one of the two reciprocal derivative matrices vanishes for every distinct pair. The same conclusion holds for any dependency graph without reciprocal temporal edges. The coefficients may be arbitrary nonlinear functions, with arbitrary dependence on the spatial exterior, and L may grow with N; they need not be small. All changed two-point terms are then genuine contacts, despite potentially long past memory.

## 2. Consequence for the unchanged original-step scalar readout

Use the [actual five-duration Wilson block](2026-12-19-wilson-fixed-period-block-band.md), coefficients (3,−6,1,3,−1), durations n(1,2,3,4,6), common N≥7n, and n≥2. As a test of the proposed improvement replace the first-order per-slot score F_i by F_i+S_i, leaving the native second derivative terms intact. Equivalently use the exact original block ensemble and add the linear-in-s tilt in the block. At zero deformation its curvature is the native contact expectation plus V⁻¹ variance of the corrected block sum. A separately added translation-invariant one-slot second derivative is also canceled. No claim is made that changing the source is a new physical stress; it is a proposed way of bounding the existing response, tested at its exact normalization.

The variance difference at ordered lag d is weighted by W_n(d)=Σ_j c_j (j−d)_+. It is zero through d=n and beyond 6n. All d where W_n does not vanish have cyclic distance greater than 1 for the entire comparison, including the long block's wrapped lags. At equal slots the factor j also cancels. Therefore same-period curvature with the corrected mark is exactly the original curvature for every one-way X above, at each regulator, N,V and β. No analytic continuation, fitting or norm bound is needed. This retains the full interacting action, unmodified mean and all thermal weights. It rules out proving an infrared gain by merely adding such a score to the source, not a Wilson-specific estimate on the original source.

For genuinely two-sided fields let
    a_(i,j) = [V⁻¹ E ||∇_(I_j) X_i||_HS²]^(1/2).
The exact formula provides a direct sufficient error estimate, for h native time and Q_h the physical calibration:

    |B_corrected−B_native| ≤ 2 h² Q_h² Σ_(d=1)^(6n−1)
                                 |W_n(d)| a_(0,d) a_(d,0).

This product, not either derivative in isolation, is the right comparison debit. The exact lattice L¹ mass of W is 6n²: the positive triangle (n,3n) and negative triangle (3n,6n) each have area 3n². In particular the bound is at most 12 t² Q_h² sup a_(0,d) a_(d,0) over retained lags, t=nh. Consequently an argument based only on that supremum requires a normalized reciprocal derivative product of order t⁻⁵ times a summable dyadic factor to compare at a gain over the critical t⁻³ scale. We do not establish this smallness, or smallness of B_corrected. No shellwise numerical magnitude is assumed and no favorable signed cross term is thrown away for an interacting decay claim.

## 3. Controls and research decision

The calculation is independent of β or the group apart from compact Haar calculus and the actual action's temporal locality. It applies to periodic Gaussian Maxwell by the corresponding Gaussian integration by parts for admissible fields (for example finite-regulator smooth polynomially bounded fields in transverse modes with their stationary Gaussian law). Thus the established critical Maxwell scalar block response is invariant under these improvements, not converted into the summable clock channel. A logarithmically improved gapless case is not excluded: the argument is an equality, not decay. The extensive gapped product control is not forced to have a small global heat trace; the identity leaves its original contrast as well. No conclusion on hidden states, gauge-singlet transmission, coherent curvature states or absolute neutral interacting response follows. Those mechanisms must act on the genuine retained response, or a two-sided correction must control its signed reciprocal term with actual physical normalization.

[Exact fixture](verify-wilson-reciprocal-score-obstruction-2026-12-19.mjs) makes 30,615 exact integer assertions, including the lag coefficients and an independent exhaustive 14-site interacting periodic spin-ring analogue. It computes the block variances directly, not from a lag-sum implementation. Nonzero local scores have unchanged contrast; a one-way score depending three layers into the past also leaves it unchanged even when the lag is inside the active range. A two-sided score explicitly changes it. This is a nonvacuity and reciprocal-dependence check, not a simulation of compact Wilson. The exact finite-Wilson result is the Haar derivation above. The result falsifies the proposed one-way Ward/EOM route to a gain. Next test actual neutral dynamics or a genuinely two-sided derivative comparison; do not iterate local score improvements. The physical inverse fifth, source calibration and dense threshold remain open.
