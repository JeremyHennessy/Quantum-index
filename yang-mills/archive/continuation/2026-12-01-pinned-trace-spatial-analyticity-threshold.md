# A small-spatial-momentum analyticity target for the pinned trace channel

**December 1.** An equivalent conditional route to a positive scalar trace invariant-mass threshold, not a proof of analyticity or the full gap. This uses the actual assessed mixed trace shell measure from the [Ward calculation](2026-11-30-trace-ward-inverse-mass-moment.md) and its [critical time integral](2026-12-01-pinned-trace-critical-time-integral.md). Finite-period Bohr data do not supply this momentum transform.

Fix t₀,Δ>0. On real z=|k|² let G(z) be the spatial Fourier transform of the trace two-point function, integrated in time from t₀ to infinity after its forward second time difference of step Δ. The difference removes the mixed phase constant, and the trace has no null shell by the Ward argument. Use the d³k/(2E) shell convention, absorbing any fixed Fourier constant in G. In terms of the positive massive squared-mass measure σ, the representative is

    G(z) = ∫ F(z+s) σ(ds),
    F(y)=e^(−t₀√y)(1−e^(−Δ√y))²/(2y).

This representative is defined by the spectral transform (ordinary pointwise fixed momentum for z>0), not by assuming finite lattice spatial Fourier kernels converge uniformly over growing supports. The time integral is finite by the fixed positive t₀ and tempered σ. The apparent zero denominator is removable as a *continuous value* F(0)=Δ²/2; there is still a square-root branch. For complex z off the negative axis use the principal square root. The high-mass exponential gives domination on compact z-sets.

## The cut jump has definite sign at small negative z

For z=−x+i0 and s<x write w=√(x−s). The integrand becomes (2e^{-i(t₀+Delta)w}sin²(Delta w/2)/w²), hence

    −Im G(−x+i0)
       = ∫_(0<s<x) 2 sin((t₀+Δ)w) sin²(Δw/2)/w² σ(ds)
       ≍ ∫_(0<s<x) √(x−s) σ(ds)

for all sufficiently small x>0. The imaginary part of s≥x vanishes, including s=x. The small-w slope of the integrand is Δ²(t₀+Δ)/2 and strictly positive. Boundary convergence is dominated at the finite-mass threshold because F is continuous there, and at large mass by exponential damping. Thus there is no cancellation of small mass across the cut. A holomorphic extension through any disc about z=0 agrees with the real positive values and is real on the real part of that disc by reflection. This is impossible if there is positive σ mass arbitrarily near zero. Conversely a positive threshold s_* allows a holomorphic continuation at least in |z|<s_* by the same dominated integral away from the cut. Therefore a positive trace threshold is equivalent to holomorphy in some disc about zero. It is not the common Hamiltonian gap in other sectors.

Ward gives only (-operatorname{Im}G(-x+i0)=o(x^{5/2})), not a vanishing cut. The critical integral of x^(-7/2) times the magnitude of this jump is finite precisely under the same inverse moment near s=0. Indeed Tonelli and x=su reduce the inner integral to s⁻² times ∫_(1)^∞ u^(-7/2)√(u−1) du=4/15 (use s below half the cutoff for the converse).

## A concrete real-axis estimate that would suffice

Use the exact positive representation

    F(y)=½∫_0^Δ∫_0^Δ e^(−(t₀+u+v)√y) du dv.

The scalar Gaussian subordination integral, (e^{-Asqrt y}=(A/(2sqrt{pi}))int_0^infty 	au^{-3/2}e^{-A²/(4	au)}e^{-	au y}d	au), makes G a Laplace transform of a positive measure in τ. Its density is the product of ∫e^(−sτ)σ(ds) and a strictly positive factor asymptotic to a constant times τ^(-3/2) at large τ. At small τ, the t₀ Gaussian suppression beats the polynomial-tempered spectral growth. For integer n≥1 the finite right derivative criterion is therefore

    (−1)^n G^(n)(0+) < ∞   iff   ∫_(0<s≤1) s^(-(n−1/2)) σ(ds)<∞.

This follows by differentiating at z>0 and monotone convergence as z decreases to zero, then rescaling τ by 1/s. The existing Ward moment covers n≤2. Already the third derivative asks for s^(-5/2), not furnished by Ward; the earlier gapless log-weighted comparison fails it. Finiteness of any single derivative, or even smoothness, is not the gap criterion. A noncircular uniform factorial estimate (0le(-1)^n G^{(n)}(0^+)le C n! R^{-n}) for all n would give a positive exponential moment in τ at each smaller rate by summing the positive series, hence a holomorphic disc. Conversely holomorphy gives such derivative bounds at smaller radii by Cauchy's estimate. These estimates are not established for the actual Wilson hierarchy.

[Scalar fixture](2026-12-01-trace-spatial-analyticity-fixtures.mjs) checks the sign and the critical Beta integral; separate internal review checked the threshold and moment implications. **Next concrete test:** seek a Wilson-specific bound on the first missing momentum derivative or an all-orders analytic norm after the inverse-mass tail, rather than extrapolate low-order Ward constraints. The tool here is a diagnostic, not a claimed infrared estimate.
