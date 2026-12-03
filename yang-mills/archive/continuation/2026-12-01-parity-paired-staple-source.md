# Pair the alternating staple rotations before taking Wilson norms

**Scope.** A volume-uniform norm gain for a scalar source decomposition on the true isotropic SU(2) measure. No separated covariance bound is asserted. The [coherent rotation](./2026-12-01-coherent-staple-rotation.md) writes Mβ=Σ c_n T_n(1−2s), where c_n≥0, c_n is decreasing for n≥1, and Σ n c_n=O(β log(2+β)).

Set θ=arccos(2s−1) and h_n=cos(nθ)−1. After subtracting Mβ(1) the exact expansion is Σ_{n≥1}(−1)^n c_n h_n. Group n=2k with n−1. Each paired term is

    U_k = c_n(h_n−h_{n−1}) − (c_{n−1}−c_n)h_{n−1}.

The adjacent power difference is gauge-invariant: compression of adjacent powers of −W minus each other. No expansion of either rotation into individual loop words is needed. The unit scalar anchor at s=1 is essential when estimating the second term. The two bounds

    |h_n−h_{n−1}| ≤ n θ²,      |h_n| ≤ n² θ²/2

follow from the cosine difference and the elementary bound on sin. Folded monotonicity gives Σ_{j≥1}j²(c_j−c_{j+1})=Σ_{j≥1}(2j−1)c_j by summation by parts; the boundary term vanishes at each fixed β. Consequently the sum of absolute pair sizes, and separately the sum of their Lᵖ norms for p≥1, satisfy

    Σ_k |U_k| ≤ C β log(2+β) θ²,
    Σ_k ||U_k||_p ≤ C β log(2+β) ||θ²||_p.

Using pointwise chord geometry, this gains a factor Θ(θ²) where the staples are aligned, even though the unpaired normalized length has a logarithmic expectation and the original absolute coefficient mass is 6β.

## Actual Wilson magnitude of the terms

For an arbitrary completion of the deleted link X, the exact identity 1−s=(1/36)Σ_{i<j}|B_i−B_j|² and the chord triangle inequality give 1−s≤C Σ_i(1−X·B_i). Since θ=2 arcsin sqrt(1−s)≤π sqrt(1−s), it suffices to bound the latter plaquette defects. For dyadic periodic boxes use the one-cube estimate of [Bhattacharjee et al., Theorem 140 v6](https://hexagonmath.org/pdf/2610.00341v6), as a stated input: for small chord threshold ρ, the one-plaquette tail is bounded by min(1,Cβ⁶ exp(−cβρ²)). For larger angles use the tail at a fixed small threshold and the bounded group diameter. Integrating after the split ρ²=C₀ log(2+β)/β gives ||1−w_p||_p≤C_p log(2+β)/β for every fixed finite p. The star is of fixed size and the inequality is under the full Wilson law, so its projected exterior version has the same norm bound. It follows that

    Σ_k ||U_k||_p ≤ C_p log²(2+β)

uniformly in the admitted volumes. Centering individual groups costs at most 2. No annealed tail has been used as a conditional estimate. No convergence to a continuum field is asserted.

For disjoint selected star regions, the original covariance equals the exact sum of paired exterior covariances (by the earlier conditional projection). Thus an estimate proportional to both local grouped L² sizes would pay at most O(log⁴(2+β)), not O(β²), in local factors. Merely applying Cauchy–Schwarz gives no spatial or temporal decay. A next test must supply the actual vanishing separated response, or show that long modes in the grouped scalar obstruct a prospective estimator.

## Reproduction

Direct truncated cosine sums and paired sums were compared at 101 angles including endpoints, for six rational pole parameters a in {.0001,.003,.03,.25,1,4}, using 120 complete pairs per value. All 606 cases agreed within 2.23×10⁻¹⁶; the largest nonzero-angle ratio |h_n−h_(n−1)|/(nθ²) was .938. This checks the regrouping, not the true Wilson tail input.