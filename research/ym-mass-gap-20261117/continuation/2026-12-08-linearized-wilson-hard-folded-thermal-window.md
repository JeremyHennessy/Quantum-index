# The harmonic Wilson transfer excludes a hard folded vacuum branch and pays its thermal Bohr atom

December 8 UTC · C/D1. The [staggered control](2026-12-08-staggered-soft-band-high-pass-physical-falsifier.md) shows why positivity and smooth matching alone cannot exclude a soft mode at microscopic spatial momentum. Here use the **actual quadratic symbol of the isotropic plaquette Wilson action**, not an arbitrary positive Gaussian model, to find the precise kinematic estimate at that first level. At fixed original thermal period a hard pair folding into near-zero total momentum can still make zero Bohr frequency; its weight, not its frequency, is what the estimate suppresses. This is a harmonic result, not the nonlinear compact-transfer estimate.

## Exact isotropic time dispersion

Take the Hessian of the Wilson action at the flat configuration, in temporal gauge on the spatial transverse polarizations at nonzero k, with mesh a in **all** directions. This yields three independent color copies. In physical Fourier coordinates on a spatial torus of side L and volume V=L³, its time form per transverse oscillator is the standard nearest-time quadratic form with spatial symbol
```
λ(k)=4Σ_j sin²(ak_j/2),     E_a(k)=(2/a) asinh(sqrt(λ(k))/2).
```
For example the periodic Green recurrence is (2+λ) C(n)−C(n+1)−C(n−1) = a δ_(n=0) in the oscillator normalization with kinetic form Σ_n|A_(n+1)−A_n|²/(2a); its decaying solution satisfies 2 cosh(aE)=2+λ. Summing temporal images gives, at lag t∈[0,P] in a period P∈aN,
```
C_a(t,k)= a [exp(−tE_a(k))+exp(−(P−t)E_a(k))]
               / [2 sinh(aE_a(k))(1−exp(−P E_a(k)))] .
```
All tests below use magnetic curls and hard modes, so no treatment of a free flat zero oscillator is needed. The magnetic curl is a Fourier multiplier of operator norm O(a^(-1)), and the transverse projection has norm one. For k hard at fixed dimensionless Brillouin distance η/2 from zero, the per-leg prefactor for the curl is at most C_η/a for a sufficiently small at fixed P>0, uniformly in spatial volume. This argument is based on the exact quadratic action, not its continuum dispersion; see [Lüscher–Weisz](https://arxiv.org/abs/hep-lat/9502017) for lattice-propagator background and [Lüscher's compact transfer construction](https://bib-pubdb1.desy.de/record/396349) for the separate physical positivity result. Positivity alone supplies neither this dispersion nor its analogue for rough compact fields.

## Folded low frequencies and their weight

Let q be a fixed bounded physical external spatial momentum. Evaluate any fixed finite quadratic magnetic stencil with bounded coefficients, including signed high-pass differences, Fourier normalized by V^(-1/2) times its spatial sum with cell measure a³. Keep its Fourier components with at least one constituent k satisfying |ak|_BZ≥η, using principal-zone distance on the reciprocal torus, and take the self-pairing against the conjugated mark. At sufficiently small a, its other constituent q−k satisfies |a(q−k)|_BZ≥η/2 by the triangle inequality. Consequently both oscillator energies are ≥e_η/a, with
```
e_η=2 asinh(sin(η/(4√3)))>0
```
for a fixed small η such as η≤π, using at least one large coordinate in the principal cube. The vacuum hard contribution in this quadratic model therefore only has frequencies ≥2e_η/a, even when total spatial momentum is zero. The Wick coefficient is a nonnegative Hilbert-Schmidt square after symmetrizing the two constituents. The factor V^(-1) in its sum follows from the mark's volume normalization, not from a bound on the full thermal partition function.

At period P>0, the two Green factors have four terms. The two same-direction terms carry frequencies ±(E_1+E_2); neither contributes to |ω|≤Ω when Ω is fixed and a is small. Each opposite-direction term has |ω|=|E_1−E_2| and a thermal exponent (P−t)E_1+tE_2 or its swap, both at least P e_η/a for all original lags. At q=0 this difference is **exactly zero** for hard partners k,−k, so the low-frequency filter cannot remove it by a strict hard Bohr threshold. Its low-band covariance weight, including that atom, is nonetheless bounded by
```
C_η a^(-5) exp(−P e_η/a).
```
Indeed two curl propagator prefactors cost C_η a^(-2) and V^(-1) times the number of Fourier modes is a^(-3). Bound the bounded-stencil multiplier and the finite polarizations/colors directly. For the low-window measure in the fixed-lag normalization this applies also at t=0; bounded polynomial further source multipliers are absorbed at fixed P. No expense from spectator oscillators is charged: the normalized periodic Gaussian covariance already sums those exactly. By contrast a cutoff P of order a is not paid by this bound.

## Remaining nonlinear test

The exact Wilson **harmonic** action thus does not have the soft staggered vacuum branch of the preceding abstract control, and it handles even hard pairs folded into low thermal frequencies without requiring a small global heat trace. But the compact Wilson model has no supplied independent curls or exact constituent decomposition about its typical exterior, so this estimate cannot be imported into the original-law stress trace. In particular the full signed native mark includes time-spanning pieces, and its physical low-frequency band is not a two-oscillator band. Maxwell already satisfies this hard kinematic exclusion while remaining gapless. The next actual-law test must pay nonlinear transfer from local microscopic curvature variation into the low neutral scalar sector, with a source-weighted bound excluding persistent aliases at fixed physical separation; an estimate on external total momentum alone misses the folded pair.

Verification: exact Green recurrence and termwise positivity/energy argument; 123,763 hard labels, 2,475,260 lag checks, and 123,763 exact zero-Bohr pairing controls numerically corroborate the estimates. No compact sampling or independent referee is implied.
