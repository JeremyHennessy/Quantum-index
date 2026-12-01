# A one-parameter symmetric endpoint test for differences between Wilson boundary buffers

**December 1.** Exact finite-regulator open Wilson transfer; does not measure actual leakage in the β=2.5 pilot. This follows the [source-weighted correction](2026-12-01-source-weighted-open-wilson-correction.md) and [positive small-cube boundary calibration](2026-12-01-strong-coupling-open-cube-vacuum-anchor.md).

Use T=M K M, M=exp(βS/2) with S the sum of spatial half traces and K Markov-normalized, and endpoint vector v=M1. For O_n=⟨v,T^n v⟩ and w_b normalized T^b v, put q_b=⟨w_b,w_(b+1)⟩. The actual partition ratio identity is q_b²=O_(2b+1)²/(O_(2b) O_(2b+2)). With N=2b+2 time steps, deleting one full endpoint spatial weight in the open Gibbs law gives O_(N−1)/O_N, and deleting both gives O_(N−2)/O_N, since T M^−1=M1. This follows from conditional Haar normalization, not from an estimator with a bounded variance. A separate internal exploratory β=2.5 open-cylinder pilot saw essentially one contributing endpoint deletion weight among hundreds, before and after exact local checkerboard integration. No ratio was obtained.

## Replace the two-parameter integral with a symmetric upper test

Take v_λ=M exp(−βλ S) from λ=0 to 1, and X_λ=T^(b+1) v_λ. Let n_λ=X_λ/||X_λ||. Then n_0=w_(b+1) and n_1=w_b by the identity above. In the actual open N-step cylinder with both endpoint weights scaled to 1−λ, let C_sym(λ)=Cov(S_L,S_R). Positivity and the symmetric transfer factorization give exactly

    ||d n_λ/dλ||²
      = ∂_λ∂_η log⟨v_λ,T^N v_η⟩ at η=λ
      = β² C_sym(λ) ≥ 0.

The mixed derivative subtracts the product of the two one-end means. The norm identity follows by differentiating the normalized vector; no pointwise sign is assumed for nonsymmetric endpoint couplings. The spherical distance θ=arccos(q_b) between positive normalized endpoint vectors is at most the length of this path, so

    1−q_b² ≤ sin²[min(π/2, β ∫_0^1 sqrt(C_sym(λ)) dλ)].

This is a **one-parameter upper bound** for the change between successive buffers. The unrestricted two-parameter covariance integral is exact for −log q_b², whereas the path bound is generally strict and needs only symmetric endpoint actions. Neither a sampled mean of C_sym nor an ordinary jackknife is a certified upper bound. The endpoint measures remain ordinary Wilson actions with nonnegative endpoint weights.

## Why a small step does not certify leakage

If (U=T/Lambda) has an independently justified upper cap r<1 on nonvacuum eigenvalues and the squared vacuum overlap of w_b is at least p_*>0, then its spectral probability law X∈[0,1] satisfies

    1−q_b² = Var(X)/E X² ≥ p_* ε_b² (1−r)².

Here ε_b² is the nonvacuum weight. The inequality follows from the variance of the ground/excited subset means. Without a cap there can be order-one leakage with q_b arbitrarily close to one. Equivalently, with D_n=log(O_n O_(n+2)/O_(n+1)²), the exact weighted tail is −log(1−ε_b²)=Σ_(j≥2b)(j−2b+1)D_j. This follows by summing the nonnegative curvature of log⟨v,(T/Λ)^n v⟩ twice to its finite ground limit. A finite list gives a lower partial sum, not a leakage upper bound.

[Finite positive-transfer fixtures](2026-12-01-symmetric-endpoint-path-fixtures.mjs) checked 72 endpoint speed and arc comparisons; separate internal review checked powers and the symmetry restriction. No endpoint simulations were commissioned to certify β=2.5: we have neither an independent excited cap nor a numerical tail, and the earlier direct-weight pilot already failed. **Decision:** retain the symmetric screen as a cheaper conditional test for a regulator where a cap is otherwise available. Keep focus on a localized analytic bound beyond the β=.2 small cube rather than substituting apparent buffer flatness for a vacuum projection.
