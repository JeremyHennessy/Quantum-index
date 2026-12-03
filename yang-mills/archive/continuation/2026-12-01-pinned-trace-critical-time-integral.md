# A critical weighted upper bound for the actual pinned mixed trace packet

**December 1. An upper in the assessed ordered continuum hierarchy, not an exponential bound or a finite-period moving estimate.** This is for exactly the [fixed positive-clearance mixed trace difference](2026-12-01-pinned-mixed-trace-fixed-delay-retention.md), not a generic field or the ordinary stationary raw plaquette pilot.

Use h=f−f_Δ with f fixed real, smooth, unit-integral and positive time support, Δ>0. Let (M(t)) be its reflected covariance at extra delay t≥0. The [earlier stress Ward argument](2026-11-30-trace-ward-inverse-mass-moment.md) for the pinned Lorentz-covariant stress tensor excludes a null trace shell away from the origin and gives

    ∫_(0<s≤1) s⁻² σ(ds) < ∞

for the massive scalar trace's squared-mass measure σ, after integrating over the phase mixture. The time difference removes each phase's constant piece. We use the assessment's actual component spectrum and mixed pairing in the same scope as the prior argument, not a new identification of the mixed stress with a selected component or a finite-period Bohr spectrum.

## An exact critical integral follows from the Ward moment

In each massive shell use (E=sqrt{|k|²+s}) and the shell convention (d³k/(2E)). Let (F_{m OS}(E,k)) be the Fourier–Laplace smearing factor of f; it tends to 1 at E,k near zero. The nonnegative spectral weight of h is

    |F_OS(E,k)|² (1−e^(−ΔE))² · d³k/(2E) σ(ds).

For any t₀>0, Tonelli over the positive spectrum gives the weight factor (L_{t₀}(E)=int_{t₀}^infty t^7 e^{-tE}dt); at E→0, (L_{t₀}(E)sim7!,E^{-8}). Multiplication by the two time difference factors thus gives the low-energy power E⁻⁶. The full radial shell integral in this convention is

    ∫_{R³} E⁻⁶ d³k/(2E)
      = 2π s⁻² ∫₀∞ y²(1+y²)^(-7/2) dy
      = (4π/15) s⁻².

The integral uses y=tan θ and then u=sin θ, giving 1/3−1/5. A convention with an extra (2π)⁻³ should carry it in both statements. For small s the integral over a fixed small-energy cap has the same leading power and coefficient, since rescaling k by sqrt(s) yields a dominated integrable radial profile. The fixed f factor and nonzero Δ preserve it. At high energies use the finite reflected norm and (L_{t₀}) uniformly bounded for E bounded away from zero. Hence for the actual packet,

    ∫_(t₀)^∞ t⁷ M(t) dt < ∞.

For nonzero fixed f and Δ as above, finiteness on the small-energy region is equivalent to the Ward inverse mass-squared integrability. The conclusion is stronger than (M(t)=o(t^{-8})) alone: the critical weighted tail is integrable. Monotonicity of M and integration over [t/2,t] recover that pointwise little-o without attempting an exponential fit.

## The time tail directly measures the remaining low-mass obstruction

For sufficiently large T and fixed positive constants c,C (depending on f,Δ and separation conventions), the same proof gives

    c ∫_(0<s≤c/T²) s⁻² σ(ds)
      ≤ ∫_T^∞ t⁷ M(t) dt
      ≤ C ∫_(0<s≤1) e^(−T√s/2) s⁻² σ(ds) + C e^(−cT).

For the lower bound restrict |k|≤sqrt(s) and s≤c/T² so that TE remains bounded and all smearing factors retain their lower constants. For the upper bound split at fixed small energy and use (int_T^infty t^7 e^{-tE}dt le 7! 2^8 E^{-8}e^{-TE/2}), then (Egesqrt{s}). The high-energy norm bound adds the last term. The tail estimate exposes the next target: quantify the rate of removal of the small-mass inverse-weight tail, or show it vanishes below a positive threshold. No such extra tail rate is supplied by Ward.

For a synthetic gapless comparison take σ(ds)=s(1+log(1/s))⁻² ds on 0<s≤1, with a scalar conserved tensor improvement as in the earlier Ward counterexample (an underlying scalar measure proportional to s⁻²σ). Its inverse moment is finite. Restricting s to [T⁻²,2T⁻²] and |k|≤T⁻¹ gives (M(T)ge c T^{-8}(1+log T)^{-2}), hence even this critical integrability need not imply any strictly better power or spectral gap. It is not an actual stress generating translations in Wilson theory.

[Fixtures](2026-12-01-pinned-trace-critical-integral-fixtures.mjs) checked the exact radial coefficient and log-weight rescaling; separate internal reviewer checked Tonelli, small-energy comparison and tails. This is for the continuum mixed pairing; the pinned separated convergence transfers a fixed finite family of time samples in its ordered limit, not a weighted integral over growing finite periods. **Next:** obtain an interacting Wilson-specific bound on the low-mass inverse-tail or matched finite-period frequency band beyond this Ward constraint. Still no exponential upper or full mass-gap claim.
