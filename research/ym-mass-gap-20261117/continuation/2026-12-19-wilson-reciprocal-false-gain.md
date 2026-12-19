# A reflection-even two-sided link score can fake any Wilson block gain

December 19 UTC · Track A C/D1. The [one-way result](2026-12-19-wilson-reciprocal-score-obstruction.md) identified a reciprocal derivative term as the only effect of a Schwinger–Dyson score at separated layers. We now test the actual sign of that term for a real, gauge-invariant, spatially scalar and time-reflection-even family in the compact periodic Wilson law. It can make the five-duration curvature arbitrarily more positive or more negative, at every native period N≥7n. In particular even **exact zero** is not evidence for suppressed spectral weight unless this term is paid separately. The original law and original scalar spectrum do not change.

## 1. A genuine compact non-Abelian construction

At spatial volume V use the original SU(2) full path measure, without fixing gauge. Let R_i be the sum over the spatial plaquettes of all three orientations at slice i of 1−(1/2)Re tr U_p. It depends only on spatial links at that slice. Write G_i=||∇_(I_i) R_i||², with the standard invariant SU(2) metric, and take

    X_i = α V⁻¹/² ∇_(I_i)R_i (R_(i+d)+R_(i−d)−2 E R_i).

Here n≥2, α is real, and d is chosen as either 2n or 4n. Time indices are cyclic. X is gauge-equivariant, smooth, spatially translation/cubic invariant as a vector-field family, and time-reflection even. The scalar multiplying ∇R is bounded at fixed regulator. The centering is optional and does not affect the separated response. With S_i=div_μ X_i use the real corrected slot F_i+S_i for the stress curvature test, not as a newly defined physical stress.

For 2≤ℓ≤N−2, mixed terms with the unchanged scalar vanish by a single Haar integration by parts. Mixed Hessian of the Wilson action between I_0 and I_ℓ is zero. The reciprocal derivative matrices for the score are rank-one tensors, zero unless ℓ=±d. Their contraction is exactly α² m_ℓ² V⁻¹ G_0 G_ℓ pointwise, where m_ℓ=1_(ℓ=d)+1_(ℓ=N−d). Hence for the native normalization B=h² Q_h² D, the **entire** change in the tested curvature is

    B_corrected−B_native
      = 2 α² h² Q_h² V⁻² E[G_0 G_d] Σ_(ℓ=1)^(N−1) W_n(ℓ) m_ℓ².

The relation E[G_0 G_(N−d)]=E[G_0 G_d] follows already by stationarity and interchange of the scalar product. Contact terms are annihilated by the actual duration weights. No estimate on the original signed source, cold exterior approximation, positivity of a deformed transfer or probabilistic independence is being used.

## 2. Both signs occur at every common period

For d=2n, the sum of the two lag weights is W_n(2n)+W_n(N−2n)≥2n, since the first term is 3n and the complement is at least 5n (its only possible negative values are between −n and 0). For d=4n, W_n(4n)=−2n, and W_n(N−4n)≤0; the sum is at most −2n. The coincident case N=8n is one lag with m²=4, so its value is −8n, not two independent contributions. At N=7n the two signed weight totals are exactly +2n and −2n. Thus the corrected contrast need not be positive even for a completely time-reflection-even support pattern. Symmetry of the field is distinct from reflection positivity of a nonlocal observable with this temporal support. In particular no inequality for the true physical forward shell can replace its original positive kernel by this corrected contrast.

The scale of the coefficient is nonzero in the actual model, with a volume-uniform fixed-coupling bound when the spatial side lengths are at least three. Indeed G_i is a sum of squared single-link gradients. For every positively oriented spatial link e in direction 1 at slice i there is an open fixed-size neighborhood with ||∇_e R_i||≥c>0: place the other links of its incident spatial plaquettes near the group identity and e near a trace-zero quaternion. At the center of this neighborhood R_i's terms containing e all have the same nonvanishing derivative (the real normalized trace of e and e⁻¹ coincide). For any such pair e,f in the two distinct time layers, these neighborhoods are jointly realizable in disjoint link sets. Their union involves a bounded number of links and incident Wilson action terms. The conditional density over those links relative to product Haar is bounded below by exp(−C β_max), since the plaquette trace lies in [−1,1]; integrate against the true marginal of the complementary links. Thus the expectation of the product of those two squared gradients is at least c exp(−C β_max), independently of the time separation and spatial volume. Summing those nonnegative terms over the two layers, and using the corresponding bounded single-link gradient upper bound, gives

    c exp(−C β_max) ≤ V⁻² E[G_0 G_d] ≤ C.

No large-β lower estimate or physical normalization of this artificial correction is inferred. In particular choosing α to set B_corrected=0 on any exact shell with B_native>0 simply charges the removed B_native to the reciprocal term, identically. An arbitrary sign or exact disappearance of the response can be manufactured in this way without touching the Wilson source or transfer.

## 3. Exact checks and strategic implication

The [independent direct fixture](verify-wilson-reciprocal-false-gain-2026-12-19.mjs) makes 60,899 exact integer assertions. It verifies both lag signs for 99 widths and every integer period from 7n to 13n, including the coincident half-period convention. In a genuinely interacting periodic spin-ring score analogue, direct enumeration of all 2¹⁴ paths computes the original and altered block variances with both directions and five amplitudes, and reproduces the exact quadratic coefficients with opposite signs. The compact interacting result itself comes from the Haar derivation and the pointwise tensor contraction, not the ring.

This falsifies a two-sided source-fitting route, even with centering and reflection symmetry. It does not exclude a Wilson-specific comparison with a separately controlled debit, or a genuine interacting cancellation in the unmodified signed physical source. The same defect would let a fit obscure free Maxwell's critical response; neither a gapless log control nor a genuinely gapped extensive product is classifiable by the sign of this altered observable. The unmodified low common-energy signal, neutral propagation and physical source normalization are untouched, and the result does not need special rare configurations or a small heat trace. Because both the one-way and symmetry-repaired two-way score routes now fail to give information about the original magnitude, pivot to actual unmodified-source dynamics instead of designing more fitted improvements. The inverse-5/2 stress moment and the mass gap remain open.
