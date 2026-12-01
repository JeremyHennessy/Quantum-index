# A contact-free positive-time spectral test in the stationary Wilson transfer

**Scope:** ordinary true Wilson vacuum at fixed spatial regulator first. This moves the projected curvature packet to a positive-time norm in the reconstructed transfer space. It is a diagnostic with the required limit order, not a calculated interacting decay rate.

## Exact removal in the physical norm, not just a covariance coefficient

Take a real signed curvature packet F supported wholly at strictly positive Euclidean time, far enough from the reflection slice that one extra plaquette layer remains at positive time. Use the [independent-link contact projection](./2026-12-01-signed-packet-contact-projection.md) F₀ on the positive half, and the corresponding reflected mask on the negative half. Write R=F−F₀. Reflection of R reads no erased links of the original mask. Therefore the Osterwalder–Schrader seminorm obeys

    ||[R]||²_OS = E[(θR)R] = 0.

This is an exact finite-cutoff null statement, even when E[R²] is bounded below by a constant times Σ weights². Positivity identifies [F]=[F₀] after quotienting null vectors. In ordinary stationary temporal transfer it also follows by conditioning positive and negative histories on the intervening physical time slice. This null statement is for positive-time supported packets with the stipulated clearance, not arbitrary coincident, straddling or thermal-centered operators. The [stationary quotient time-band theorem](./2026-12-01-one-sided-temporal-quotient-chain.md) gives a separate approximation for quotient data; it does not alter this exact full-Wilson equality.

## Use a normalized positive-time norm instead of the raw variance

Let P be the vacuum-normalized positive Wilson physical transfer and H_a=−a⁻¹ log P on spectral modes with P>0 (kernel modes, if present, are discarded by any strict positive power). Subtract the vacuum component from ψ=[F₀]=[F]. Write C(t)=<ψ,e^(−tH_a)ψ> for t>0, taking integer lattice delays for quantities measured by shifts. If C(t)>0 and Δ>0, define R(t,Δ)=C(t+Δ)/C(t). With ν_t the spectral probability weighted by e^(−tE), R=E_νt[e^(−ΔE)].

- The log-convexity of C by Cauchy–Schwarz makes R nondecreasing as the starting time increases. Accordingly −log R/Δ is an **upper**, not lower, bound on the bottom of the spectral support visible to this ψ. If visible bottom m exists as the infimum of its nonzero support, R(t,Δ) tends to exp(−mΔ) as t→∞ by exponential concentration of tilted measures arbitrarily near that infimum.
- For a proposed threshold s>0 and q=exp(−sΔ), elementary spectral splitting gives max(0,(R−q)/(1−q))≤ν_t(E≤s)≤min(1,R/q). A ratio above exp(−sΔ) rules out the claim that this packet has no spectrum below s (strictness handles an atom at s). One ratio below exp(−sΔ) does not certify that claim.
- Even finitely many small ratio intervals cannot exclude a tiny positive weight at arbitrarily small energy with no additional analytic control. A positive **common lower** rate requires uniform late-time bounds (and then coverage of physical states), not short-delay fits. This is not the same normalization as Corr(F,G) in the raw coincident law.

Verified both spectral inequalities and monotonicity on 512 independently generated finite positive spectral measures. The actual interacting Wilson ratios are not claimed measured or evaluated.

## Gauge-invariant free comparator at fixed physical delay

For a single nonzero transverse momentum k on a spatial torus, take one real Fourier mode B of a magnetic curl in the noncompact free Maxwell comparison. Its Gaussian nearest-neighbor time operator is a scalar mode with decay exp(−ω_k n) at n steps, where 2(cosh ω_k−1)=4Σ_j sin²(k_j/2). This follows by inserting a decaying geometric solution into the scalar discrete Green recurrence; spatial curl multiplication changes the normalization, not the time factor. The gauge-invariant centered square B²−E B² has ratio exp(−2ω_k n) by Wick pairing. For the lowest nonzero k at fixed physical period L_phys, it tends to exp(−4πΔ/L_phys) at physical increment Δ; as L_phys grows this tends to 1. Thus the test can and should register a true slow gauge-invariant mode in a massless control, even with no local contact artifact. This is not a statement about interacting Wilson dynamics.

**Next:** find an actual uniform late-positive-time packet estimate, or calibrate a particular Wilson packet by identifying a nontrivial physical spectral window and a cutoff-stable norm. Do not substitute the now-separated local variance loss or a finite-time upper diagnostic for a lower mass bound.