# Anisotropy averaging can miss an entire normalized isotropic soft channel

2026-12-02 UTC. The [actual Wilson anisotropy-averaged layer bound](2026-12-02-periodic-neutral-layer-anisotropy-averaged-bound.md) is a genuine interacting statement. The following finite positive-transfer countertest rules out upgrading it using positivity, analytic pressure, the exact positive-multiplier transfer comparison, or one-slice laws alone. It is not a counterexample to an isotropic Wilson bound.

## The exact transfer with the same multiplier structure

For x=θ−1 and 0<ε<1, let Z=diag(−1,1), A=δ(1+Z) with δ>0. For the two-state counting reference set

    T_x=e^(−xA/2) [[1,ε],[ε,1]] e^(−xA/2)
       = e^(−δx) [[e^(δx),ε],[ε,e^(−δx)]].

The kernel is entrywise positive and positive definite, with simple upper eigenvalue λ₊=e^(−δx)(cosh δx+√(sinh²δx+ε²)). The second eigenvalue has the minus sign and is also positive. These facts apply at every x, with no singularity at x=0 for finite ε. In the vacuum-centered Z covariance only the second state contributes. Diagonalization gives its exact oscillator strength and ratio:

    w_x=ε²/(sinh²(δx)+ε²),
    q_x=(cosh δx−√(sinh²δx+ε²))/(cosh δx+√(sinh²δx+ε²)),
    C_x(t)=w_x q_x^|t|.

In particular C_0(t)=[(1−ε)/(1+ε)]^|t|. Every ε has **exactly the same** full isotropic one-slice Z law (a symmetric sign), and the cutoff covariance has no constant vacuum plateau. At x=0 the first anisotropy derivative of C vanishes by conjugating Z→−Z. This does not control the curvature: w''_0=−2δ²/ε².

The periodic trace partition and vacuum pressure have the same convexity identity as the multiplier-deformed Wilson transfer: insertions of A taken over all slices give second pressure derivative as the susceptibility per time slice; the T→∞ identity follows also from the displayed eigenvalues. Their first derivatives lie in [−2δ,0] by the spectral differentiation formula. Hence

    ∫₀¹ δ² Σ_(t∈Z) C_x(t) dx ≤ 2δ.

There is a stronger failure even for normalized, unweighted geometric time:
 
    ∫₀¹ C_x(t) dx ≤ ∫₀∞ [1+(δ x/ε)²]⁻¹ dx = π ε/(2δ)

uniformly for every integer t. This used sinh(δx)≥δx for x≥0 and q≤1. The isotropic value does not inherit this smallness. The smoothing interval has natural width ε/δ rather than fixed anisotropy width. This conclusion does not rely on sign-indefinite kernels or rough boundary phases.

## Complete continuum hidden band, not a surviving constant eigenvector

Let δ=√a and ε_i=(a/2)E_i with E_i∈(0,1]. Take the finite tensor product of these transfers, using the sum of the A_i as the deformation. Its top state is still unique; the normalized centered source is N^(−1/2) Σ_i (Z_i−⟨Z_i⟩_x). Independence in the top state and product transfer make its covariance exactly N⁻¹ Σ_i C_(x,i). Thus the normalized anisotropy averages vanish O(√a) uniformly in time and in N. In fact for fixed x>0 the amplitude is O(a/x²), uniformly in all chosen E_i. The susceptibility statement remains valid per factor; the bounded action insertion per factor δZ does not become the physically normalized centered sign without dividing by δ. The elementary projected rare-action and positivity properties by themselves do not detect this hidden band.

For t=floor(r/a) and fixed r, at x=0 the ratios converge after powering to exp(−r E_i), uniformly for E_i in [0,1]. Choose positive E_i via quantiles of the normalized density ρ(dE)=c E²/log(e/E) dE on (0,1] and N=N(a)→∞. The exact continuum isotropic limit is then C₀(r)=∫exp(−rE)ρ(dE). It tends to zero, with no hidden vacuum atom. It has support down to zero, finite ∫E⁻²ρ(dE), and divergent ∫E⁻³ρ(dE) (logarithmically in log(1/E)). This is an analogous pair of moment tests for a toy positive time spectral measure. It is **not** the actual scalar spatial mass-squared measure σ and does not prove failure of its moment. All finite-cutoff vacuum one-slice distributions for this isotropic normalized source depend on N alone, not on the E_i, so static agreement also cannot detect the lost low-energy information.

## Strategy effect and missing premise

The proof rules out obtaining the missing fixed-coupling upper from pressure averaging plus generic transfer structure or local equilibrium laws. A proof by interpolation in anisotropy would require an independently justified modulus **for the actual normalized neutral channel**, with enough quantitative strength to exclude concentration in a shrinking coupling interval. None follows here from positivity or nonsingular fixed-volume analytic dependence. Prefer a direct fixed-coupling physical estimate if such a modulus is unavailable. This is a neutral hidden-state and log-soft negative control, not a proof of mass generation, exclusion of the Wilson program or a new theorem about the physical spectral measure.

Independent internal review checked the pressure identity, exact covariance, tensor product and ordered soft-band limit. [260 arithmetic checks](2026-12-02-verify-anisotropy-hidden-band.mjs) covered the finite spectra, susceptibility and scaling. No interacting law was simulated.
