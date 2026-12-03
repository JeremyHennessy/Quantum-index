# A true periodic Wilson upper for neutral layer correlations, averaged in anisotropy

December 2, 2026 UTC. This bounds a **complete connected layered correlation in the actual interacting bare periodic law**, without freezing its exterior, dropping a low-disagreement part, or substituting a Gaussian. The upper averages over a controlled interval of actual spatial coupling. It does not bound the unperturbed isotropic value or the physically normalized trace. This extends the earlier [local-penalty vacuum susceptibility](2026-12-01-even-source-penalty-averaged-susceptibility.md) to a spatially extensive zero-momentum layer, finite periodic time and its exact neutral conditional representative.

## A finite periodic pressure estimate

Take a spatial side L≥4, T≥4 time slices, V=L³T sites. Write H_s for the sum of all purely spatial Wilson face prices and H_t for all temporal face prices. Keep the actual temporal coupling β≥1; use spatial coupling θβ, θ∈[1/2,2], on the same compact periodic lattice. Let A_t be the unscaled sum of spatial plaquette prices on slice t, so H_s=Σ_t A_t. Set

    f(θ)=V^(-1) log ∫exp[−β(H_t+θ H_s)] dHaar,
    C_θ(t)=β² L^(-3) Cov_θ(A_0,A_t).

At finite volume f is real analytic on the real line, f'≤0, and its exact pressure curvature is

    f''(θ)=β² V^(-1) Var_θ(H_s) = Σ_(t=0)^(T−1) C_θ(t).

As in the [matched SU(2) normalization](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md), fix a full tree and take a cap on the 3V+1 remaining links at θ=1: this lower bounds the unnormalized partition function by e^(−C V) β^(−3(3V+1)/2). For an upper at θ=1/2, drop every face except the temporal faces on the T−1 unwrapped steps, normalize by the Haar temporal forest, and integrate the 3L³ independent open chains. Their T−1 factors per chain give upper e^(C V) β^(−3(3V−3L³)/2). Thus

    f(1/2)−f(1) ≤ C [1 + log(2+β)/T].

From elementary convexity and f'≤0 it follows that

    ∫_1^2 Σ_t C_θ(t) dθ  = f'(2)−f'(1)
                         ≤ −f'(1) ≤ 2(f(1/2)−f(1))
                         ≤ C [1 + log(2+β)/T].

These estimates neither invoke chessboard dilution nor replace periodic time by open time in the **correlation law**. Dropping the time seam only upper-bounds a partition function in the separate pressure comparison.

## Positivity separates the contribution at a large time

Use the genuine spatial-slice Wilson transfer on the gauge-invariant Hilbert space. It is the temporal kernel between two positive half-slice spatial multipliers; temporal link integration implements the gauge projection. The SU(2) temporal one-edge convolution is positive semidefinite since e^(β U·V) has a series of positive tensor kernel powers: restrict to unit quaternions and use the sign convention for half traces. The product over all spatial links commutes with the gauge projection. This directly proves positivity for the anisotropic transfer used here, consistently with [Lüscher's transfer construction](https://doi.org/10.1007/BF01614090). The single-edge series converges in trace norm by summing the trace of the finite-rank positive terms, equal to their diagonal integral. Products, the orthogonal gauge projection and half-slice bounded multipliers preserve trace class. The positive-valued kernel after gauge integration makes the top eigenfunction simple at each fixed spatial volume and β, with no uniform simplicity gap assumed.

In the thermal trace let B=A−E_θ A, with the mean of A_t at that same T. In an eigenbasis of the transfer, the numerator of C_θ(t) is proportional to Σ_ij λ_i^(T−t) λ_j^t |B_ij|². In particular C_θ(t)≥0. Each off-diagonal i,j pair with λ_i≥λ_j≥0 contributes a nonnegative multiple of q^t+q^(T−t), with q=λ_j/λ_i≤1; it is nonincreasing for integer 0≤t≤floor(T/2). The diagonal terms are constant. Thus for all 0≤t≤floor(T/2),

    0 ≤ ∫_1^2 C_θ(t) dθ ≤ C [1 + log(2+β)/T]/(t+1).

No sign has been imputed to spatial pointwise correlations. This is the gauge-neutral zero-spatial-momentum layer only.

At fixed spatial L and β, send T→∞ first in the usual positive-transfer ground projection at each θ. For every fixed number of positive and negative steps, their finite thermal sum occurs in the full nonnegative periodic sum. Fatou in θ and monotone convergence in the number of steps give

    ∫_1^2 Σ_(t∈Z) C_θ^vac(t) dθ ≤ C,

uniformly in L and β. Write the corresponding positive spectral measure ν_θ of the vacuum-centered actual layer multiplied by β/L^(3/2), for the vacuum-normalized transfer. Then exactly

    ∫_1^2 ∫_[0,1) (1+λ)/(1−λ) dν_θ(λ) dθ ≤ C,
    ∫_1^2 ν_θ([e^(−u),1)) dθ ≤ C u,       u>0.

For the last inequality, (1−λ)/(1+λ)≤1−e^(−u)≤u on this interval. These are **lattice-time** weights; the measure is associated with the spatial layer, not a D1 stress-trace packet, and not the link-update generator.

## The long separation is exactly the full latent neutral layer correlation

For a spatial link e in slice t, let X_e^s=βΣ_(spatial p∋e) h_p. In four dimensions there are four spatial plaquettes around such a link. Then β A_t=(1/4)Σ_(spatial e in slice t)X_e^s. The true anisotropic central-link conditional integrates with S_θ=S_t+θ S_s where S_s and S_t are the corresponding staple sums at e. Its exact neutral mean is

    Z_e^s = β[4−r_(β|S_θ|) (S_θ·S_s)/|S_θ|],

with the subtracted term set to zero if S_θ=0. This is a genuine function of short relative staple traces, including both spatial and temporal staple pairs. It is not the earlier six-face mean with a replaced β. Define 𝒵_t=(1/4)Σ_(spatial e in slice t) Z_e^s. For two slices with cyclic temporal separation ≥2 the exact conditional replacement can be applied to each cross pair: X_f^s does not use e; Z_e^s also cannot use the central f on the distant slice. Hence

    C_θ(t) = L^(-3) Cov_θ(𝒵_0,𝒵_t),    min(t,T−t)≥2.

There is no independence assumption for overlapping stars within either slice. The same statement passes to the fixed-spatial vacuum history at finite separation. Thus the upper actually bounds the complete neutral **ambient** slice correlation after averaging θ, not just a colored contribution or an exterior-conditioned covariance.

## Why the pointwise isotropic and physical problems are still open

Even a family having the exact positive-transfer sandwich structure can hide a susceptibility spike at θ=1. For 0<ε<1 take

    K_ε(θ) = diag(1,e^(−(θ−1))) [[1,ε],[ε,1]] diag(1,e^(−(θ−1))),
    A = diag(0,2).

This is positive definite and entrywise positive, and has −(log Λ)'=E A∈[0,2]. Thus its susceptibility integrates to at most 2 over [1,2]. At θ=1 the vacuum-centered A has norm one, and the single nonvacuum eigenvalue of K_ε/Λ is (1−ε)/(1+ε); its two-sided susceptibility is exactly 1/ε. This is stronger than an abstract convex-function counterexample to using convexity, positivity and the sandwich alone. It is not a Wilson counterexample or evidence that the actual Wilson family has such a spike. The Wilson-specific issue is now to transfer the spectral bound to a fixed exact isotropic coupling without paying the susceptibility itself.

In particular no pointwise decay follows at θ=1, no conjectured stability under an arbitrary physical source tilt was used, and this bare layer is not the signed renormalized trace. On the continuum spacing clock the normalization of a physical volume-integrated dimension-four source can exhaust this microscopic bound before one sees a fixed physical delay. A small inverse transfer moment can already occur in gapless spectra; the free Maxwell energy test also permits summability in lattice time. There is no exclusion of hidden light states, rare relative effects or the long-distance normalized D1 obstruction.

Independent internal review checked the pressure normalization, positivity, Fatou limit and full cross-pair replacement. The [finite transfer and spike fixture](2026-12-02-verify-periodic-neutral-susceptibility.mjs) checks exact thermal accumulation and the sandwich counter on positive finite matrices, not the continuum interacting limit.
