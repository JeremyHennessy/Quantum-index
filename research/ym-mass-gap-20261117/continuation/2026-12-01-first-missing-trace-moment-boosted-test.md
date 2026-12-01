# The missing third trace derivative is a boosted stress spectral test

**December 1.** Exact criterion for the assessed continuum scalar trace spectrum. It identifies a concrete Wilson-specific estimate not available from the fixed Euclidean tests. It does not prove that estimate, a trace gap, or the full gap.

The [spatial transform](2026-12-01-pinned-trace-spatial-analyticity-threshold.md) has finite third right derivative exactly when ∫_(0<s≤1) s^(−5/2) σ(ds)<∞ for the actual massive trace shell measure. The [Ward proof](2026-11-30-trace-ward-inverse-mass-moment.md) supplied only the s⁻² moment by comparing to T₀₀ on a fixed boosted annulus. Can the missing half-power be targeted in that same actual spectrum without confusing low absolute energy with near-null invariant mass?

## Cut to the boosted scalar stress vector

On 1≤r=|k|≤2 and 0<s≤1, E=√(r²+s), take the finite positive scalar Ward measure

    dη = [r⁴/(9s²)] · d³k/(2E) σ(ds).

Its coefficient is the squared trace-to-T₀₀ cross-density in the prior Ward proof. It is dominated by the actual T₀₀ spectral measure, but is only the component in the trace direction. To realize it as a vector in a reconstructed component, choose a compact smooth spacetime bump g with Fourier transform bounded away from zero on the compact momentum annulus. Inside the annular positive-mass spectral projection take the translation-cyclic space of Θ(g)Ω. The projection of T₀₀(g)Ω onto that space has norm density |ĝ|² times dη, by the cross Radon–Nikodym formula. Multiplying on the annulus by the bounded reciprocal of ĝ (or of its modulus) gives exactly dη. This is a **nonlocal spectral** vector. It does not assert local realization by the original raw lattice mark. Use it phasewise and mix the positive pairings as in the previous analysis.

## The exact null translation comparison

For unit vector ω the true continuum spectrum condition gives H−ω·P≥0. Average the autocorrelation of this cut scalar vector against exp(−t(H−ω·P)) over the direction ω, with normalized spherical measure. Denote the result by L(t). On each (s,k),

    average_ω e^(−t(E−ω·k))
       = [1−e^(−2tr)]/(2tr) · exp[−t s/(E+r)].

On the fixed annulus E+r lies between 2 and 2+√5, and every prefactor except the explicit powers of t and s is bounded above and below for t≥1. Thus for suitable positive constants

    c/t ∫ e^(−Cts) s⁻²σ(ds) ≤ L(t) ≤ C/t ∫ e^(−cts) s⁻²σ(ds),

with the integrals over 0<s≤1. Tonelli gives

    ∫₁^∞ t^(1/2)L(t)dt < ∞   iff   ∫_(0<s≤1) s^(−5/2)σ(ds)<∞,

since ∫₁^∞ t⁻¹/²e^(−cts) dt is comparable to s⁻¹/² there. Ward and exclusion of a scalar null atom yield only L(t)=o(t⁻¹). A bound L(t)=O(t^(-3/2−ε)) would suffice for the new inverse moment. The full cut T₀₀ vector would give a sufficient stronger upper, but may contain other spin or null contributions that the scalar trace does not see. Low total energy H is not the same test; this annulus has E≥1 even at invariant mass near zero.

## Replace a long null evolution by a fixed Euclidean time and a growing boost

Use dimensionless t in fixed units and set rapidity ρ=log t. For the appropriate boost convention, the boosted energy operator on the original vector is (K_ho=Hcoshho-(omegacdot P)sinhho). Then exactly

    2 K_ρ = t(H−ω·P) + t⁻¹(H+ω·P).

On this original cut support (0le H+omegacdot Ple 2+sqrt5). The fixed Euclidean time 2 autocorrelation of the unitarily boosted vector therefore lies between exp[−(2+√5)/t] times the null evolution correlation and the null evolution correlation itself. The angular average and phase integration preserve the comparison. This makes the needed input explicit: control fixed Euclidean time on a family of increasingly boosted, spectrally projected states. It does not follow from convergence for fixed compact Euclidean tests, from a regular pointwise phase kernel, or from a gapless finite-period Bohr estimate. No interchange of boost, mesh and period limits has been justified.

[Fixtures](2026-12-01-trace-boosted-screen-fixtures.mjs) checked the angular comparison and boost error at 80 parameter triples. Separate internal review checked projection, positivity and Mellin powers. **Decision:** use the boosted estimate as a precise possible route to the first missing spatial derivative, not as a solved inequality. It still needs actual source-specific dynamics or uniform control of the growing family, and even the third derivative alone would not give a gap.
