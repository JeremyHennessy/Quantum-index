# Actual-law second-order reduction for a pair of retained compact commutators

December 7 UTC · Track A C/D1. Extend the [fixed-exterior calculation](2026-12-07-wilson-unmarked-staple-commutator-response.md) to *all* Wilson exteriors with a uniform moment charge, using the [unshifted marked-action bound](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). The output is a new source formula and an absolute error at thermal scale, not spatial decay of the retained sources.

## Exact one-link mean

Use an isotropic SU(2) torus meeting the marked-action geometry and length hypotheses, with β≥1 and log(2+β)/N bounded. Orient the six incident plaquettes of X as X·B_i. Let S_B=Σ B_i, σ=|S_B|, n=S_B/σ for σ>0 (set n=B_1 otherwise). For the two based plaquette words P=XB_1⁻¹ and Q=XB_2⁻¹ define
```
K = 1−Re[P,Q],   V = √β Im(B_1 B_2⁻¹),   A = √β Im(n B_1⁻¹),
J = β Σ_(i<j)(1−B_i·B_j),   κ = βσ .

```
The scalar combinations used below are gauge invariant. In the P chart the bath axis is n B_1⁻¹. Its second moment tensor on the four real quaternion components is mI+(1−4m)nnᵀ in the respectively rotated frame, where m=Z'(κ)/(κZ(κ)), m(0)=1/4. This follows from symmetry in the three perpendicular directions and unit total squared norm. The exact commutator identity tested earlier gives
```
C := E[β²K | outside X] = 4 β m |V|² + 2(1−4m)|A×V|².

```
In particular the retained source is not just the conditional-axis commutator: it also contains a quadratic exterior contribution from thermal directions.

## Actual exterior error budget, including exceptions

Let W=β Σ_i (1−X·B_i), the original six incident scores, not an independent model. The chord triangle gives J≤10W and |V|²≤4W (the latter uses just faces 1 and 2). For σ≥3 use 1−X·n=(W/β−(6−σ))/σ≤W/(3β), so |A|²≤cW by the same chord triangle. If σ<3 then W≥3β and the bounded spherical embedding yields the same inequality. These inequalities are pointwise on the full original law and yield bounded moments of every fixed order for the relevant exterior quantities. In particular Pr(J>β)≤c exp(−c'β) by the original marked-action estimate; it is not necessary to impose the deterministic favorable exterior.

The exact identity κ²=36β²−2β J gives κ=6β−J/6+O(J²/β) on J≤β. Apply the proved spherical expansion m=κ⁻¹−3/(2κ²)+O(κ⁻³) there and get
```
βm = 1/6 + β⁻¹ (J/216 − 1/24) + O(β⁻² (1+J²)).
F₀ = 2|A×V|² + (2/3)|V|²,
F₁ = (J/54 − 1/6)|V|² − (4/3)|A×V|² .

```
After multiplication by the thermal-scale source factors the pointwise remainder on the good event is ≤c β⁻² times a fixed polynomial in W. On the bad event all compact factors, including C, grow at worst polynomially in β, so the actual probability controls every fixed L^p error there. Thus globally on the original ensemble, for each fixed finite p≥1,
```
|| C − F₀ − β⁻¹F₁ ||_p ≤ c_p β⁻²,
|| C ||_p + || F₀ ||_p + || F₁ ||_p ≤ c_p .

```
The constants are uniform in position and compatible volume at the stated bound on log(2+β)/N. This keeps the leading conditional mean and its coupling to background angles. In the symmetric one-axis family of the preceding note the cross product vanishes; the J term reduces to precisely its unmarked-staple sensitivity.

## A pair of original sources, not a covariance under forced exteriors

Choose two test links X,Y with no common incident plaquette and with each commutator supported on two incident plaquettes of its own link. Given every other variable, the conditional laws of X,Y are independent since no action term contains both. Each reduced mean is measurable in that same exterior. Therefore at arbitrary separation satisfying this geometric condition the *original* connected covariance equals the covariance of its two retained means, exactly. Denoting primed quantities from Y, the uniform L² estimate and Cauchy–Schwarz yield
```
Cov(β²K_X, β²K_Y) =
    Cov(F₀,F₀') + β⁻¹[Cov(F₀,F₁') + Cov(F₁,F₀')] + O(β⁻²).

```
This formula needs no independence of the retained exteriors. In particular the first term cannot be discarded just because the active links are independently drawn conditional on them. The main unresolved estimate is a bound on the full sums of the quadratic and quartic terms under the joint exterior law, with the signed native stress stencil and the physical source factors charged. The absolute thermal error does not pay arbitrary powers of inverse mesh, provide the first missing inverse moment, or establish a mass gap. The Maxwell and hidden-low-weight controls remain applicable.

Internal verification: 34,879 exact quaternion and reciprocal coefficient assertions, in addition to the analytic conditional tensor, probability and two-link factorization arguments. No scientific priority claim.
