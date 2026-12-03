# Kinetic parity mixing up to small thermal-order Wilson carriers

December 3, 2026. This strengthens the [relative kinetic half-step estimate](2026-12-03-relative-kinetic-wilson-parity-mixing.md) by replacing its carrier-size requirement ((n+2)^3≤cβ) with ((n+2)^2≤c_*β). In particular sufficiently small **fixed positive multiples** of the thermal scale (sqrt β) are admissible. The state family, genuine full-strength Wilson half-step, and periodic gauge constraints are unchanged. There is no claim for arbitrary thermal labels or the full physical spectrum.

## First absolute moment on a fixed carrier

As in the [single-face harmonic proof](2026-12-03-fixed-label-wilson-magnetic-leakage.md), after freezing the other links a plaquette price coordinate (t=mathrm{Re},U_p) acts as the axial coordinate on the degree-n spherical harmonic fiber. Each SO(3) branch ℓ corresponds to normalized Gegenbauer weight parameter λ=ℓ+1 and polynomial degree j=n−ℓ. Its multiplication recurrence is
```
t p_j = a_j p_(j+1) + a_(j−1) p_(j−1),
a_j²=(j+1)(j+2λ)/(4(j+λ)(j+λ+1)).
```
Take coefficients with negative subscripts as zero. For λ≥1 the coefficients a_j² are nondecreasing, since they equal one quarter times (1-lambda(lambda-1)/[(j+lambda)(j+lambda+1)]). The exact ratio also gives a_(j+1)²≤3 a_j². For that branch with probability density |p_j|² times its normalized weight, the second moment is a_j²+a_(j−1)²≥1/[2(n+2)], and the fourth moment is
```
a_j² a_(j+1)² + (a_j²+a_(j−1)²)² + a_(j−1)² a_(j−2)²
 ≤ 4 (E t²)².
```
The recurrence is the [standard normalized Gegenbauer recurrence](https://dlmf.nist.gov/18.9). Hölder, (E t²≤(E|t|)^{2/3}(E t⁴)^{1/3}), gives (E|t|≥rac12sqrt{E t²}≥c/sqrt{n+2}). This bound is branchwise; integrating the angular harmonics removes cross terms, and taking the resulting positive mixture preserves the uniform lower bound. Thus for every normalized uniform-label ψ and every plaquette,
```
∫ |F_p| |ψ|² ≥ c/(n+2)^(1/2).
```
The first moment rather than the previous second moment is the material improvement at full magnetic strength.

## Improved magnetic separation, unchanged kinetic denominator

For even n, the same disjoint-sign conditioning on V/2 checkerboard faces gives
```
||e^(βF/2)ψ||² ≥ exp[Σ_(p chosen) ∫ |ψ|² log cosh(β F_p)].
```
Now use log cosh u≥|u|−log 2 and the new first-moment lower. For ((n+2)^2≤c_*β) on the fine tail this is at least ( exp[c β V/sqrt{n+2}]); the V log 2 term is absorbable. Consequently the relative norm of the part of f outside (F≥c' V/sqrt{n+2}) is exponentially small at that scale, with the opposite bound for its checkerboard partner. The true Wilson product kinetic kernel linking the two good sets has Schur norm at most (exp[C V-c β V/(n+2)]), by the same summed plaquette-chord comparison, since the square of magnetic separation per site is now of order (1/(n+2)).

The [already proved Laguerre–Casimir bound](2026-12-03-relative-kinetic-wilson-parity-mixing.md) still bounds the actual denominator (langle f,Kfangle/|f|²) below by (exp[-CV(n²/β+n+1)]). With c_* sufficiently small and ((n+2)^2≤c_*β), the cross suppression absorbs this denominator loss. Thus the exact relative ratio is
```
||P_- K^(1/2) f||² / ||K^(1/2) f||²
 = 1/2 + O(exp[−c β V/(n+2)]).
```
As before this is uniform on arbitrary superpositions in the same fixed-label space, so the image under the actual half-step and its checkerboard image are nearly orthogonal. The result applies to the cubic-scalar center-trivial survivors at small coefficients of (nsimsqrt β), compatible with proportional local soft cutoffs. It does not establish that such fixed labels describe the actual physical low band, or that the checkerboard sector has low energy or observable stress overlap. It gives no result for the return through the second magnetic factor, vacuum normalization, homogeneous physical spectral threshold, or mass gap.

Independent internal review checked the first absolute moment, mixture, threshold and normalization. [29,524 exact recurrence checks](verify-wilson-thermal-order-parity.mjs) verify the finite angular inequalities used here.
