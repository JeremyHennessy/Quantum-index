# The actual bounded-energy native midpoint stress measure converges under time refinement

Track A D1 · December 20 UTC · actual compact SU(2), fixed finite spatial torus, small nonzero Hamiltonian magnetic coupling. The [preceding Hamiltonian result](2026-12-20-wilson-hamiltonian-time-refinement-stress.md) controlled the limiting Hamiltonian and explicitly did not identify the finite-step source measures with it. Here an all-label electric derivative domination and the **exact native ground-state equation** close this identification on bounded energy windows, including the vacuum inverse fifth with a compact cutoff. No spatial limit, thermally populated near-degeneracy bound or full uncut finite-step midpoint inverse moment is asserted.

## 1. Electric insertion bound for all representations and volumes

Set h=1/β, s=κ/β, W=e^(sV/2) and T=W K_β W as in the preceding result. On the gauge-invariant Peter–Weyl decomposition each eigenvalue Q of K_β is a finite product of ratios R_ν=I_(ν+1)(β)/I_ν(β), ν≥1, including also the empty product. By the [Bessel integral](https://dlmf.nist.gov/10.32.E2) and integration by parts, R_ν=E[t], and R'_ν=Var(t). With Y=1−t and a=ν−1/2, the density on (0,2) is proportional to exp(−βy)y^a(2−y)^a. Integrating the derivative of (y−E[Y])y times that density gives
`β Var(Y)=E[Y]−a Cov(Y,Y/(2−Y)) ≤ E[Y].`
Boundary terms vanish because a>0; the integrals of g(y)=y/(2−y) against this density converge because a>0. The covariance is nonnegative by the independent-copy identity and monotonicity of g. Positive β gives 0<R_ν<1. Hence 0≤βR'_ν≤1−R_ν. For a product the sum of the one-replacement terms Σ_i(1−R_i)∏_(k≠i)R_k is the probability of exactly one failure in an independent Bernoulli experiment and is at most 1−Q. This product argument applies also to repetitions of the same ratio; it is only an algebraic bound, not an independence assumption on Wilson fields.

Consequently there is a spectral multiplier B_β on the **original** link transfer with
`β² ∂_β K_β=B_β H_(0,β),   H_(0,β)=β(I−K_β),   0≤B_β≤I.`
Define B_β=I on the empty product. On each fixed representation βY tends in its first two moments to Gamma(a+1,1), by changing variables z=βy and dominated convergence using z^a exp(−z) times the bounded factor (2−z/β)^a. Thus β(1−R_ν)→a+1 and β²R'_ν→a+1. For every fixed product this implies B_β→1, and contractivity gives strong convergence to I. The all-label estimate, not a tail expansion at bounded spin, controls the following application to the moving vacuum.

## 2. Identify the original insertion as an actual norm limit

Let Λ_β be the top eigenvalue and Ω_β the unit vacuum, with phase chosen to converge to the Hamiltonian Ω. Use the preceding fixed-volume norm-resolvent result: Λ_β→1 and E_β^0=β(1−Λ_β)→E^0, the bottom of H=H₀−κV. With ψ_β=WΩ_β, the eigenvalue equation, without expansion of K on a moving vector, yields
`H_(0,β) ψ_β=[E_β^0 I+βΛ_β(I−W^−2)]ψ_β → (E^0+κV)Ω=H₀Ω`
in norm. Here V is bounded at each fixed volume and W^−2=e^(−κV/β). B_β applied to this norm-convergent sequence still converges to its limit. For the original derivative D=−β∂_β T−s∂_s T the two partial derivatives are evaluated at the native parameters, not along the curve s=κ/β. The exact identity
`βD=−W B_β H_(0,β) W−(κ/2)(VT+TV)`
then gives βD Ω_β→−(H₀+κV)Ω in norm. Projecting away the convergent vacuum and dividing by √v yields the vector −2κ(V−⟨V⟩)Ω/√v. This retains both signed pieces and the original vacuum subtraction.

## 3. Preserve the midpoint factor and physical clock

For the [native midpoint measure](2026-12-20-wilson-native-signed-fine-mark-bridge.md), write x=β(Λ_β−τ), E_β(x)=−β log(1−x/(βΛ_β)) for each eigenvalue τ of T. The measure for the centered vector in §2 has the additional multiplier (Λ_β τ)^−1, which is Λ_β^−2 exp(E_β(x)/β). For every continuous compactly supported test f in energy (or a cutoff times E^−5 vanishing on the vacuum neighborhood), the combined multiplier
`f(E_β(x)) Λ_β^−2 exp(E_β(x)/β)`
extends as zero at x=βΛ_β and converges uniformly on the nonnegative spectrum to f(x). Indeed E_β(x)≥x/Λ_β, so nonzero terms have bounded x, on which both factors converge uniformly. Apply continuous functional calculus to β(I−T)−E_β^0 I using its norm-resolvent convergence to H−E^0 and the just-established source vector convergence. On the common low-energy gap one may insert a fixed continuous cutoff near zero, not change any positive spectral weight. Sharp finite windows follow at continuity endpoints. The same argument applies to exp(−tE) for fixed t>0 since for β≥2/t the remaining tail is bounded by Λ_β^−2 exp(−t x/(2Λ_β)). The bare inverse fifth lacks this damping: a uniform bound near τ=0 does **not** follow from norm convergence of the centered vector alone. The limiting Hamiltonian full inverse fifth remains bounded by the previous volume-uniform estimate.

## Scope and checks

The algebraic fixture checks the derivative product inequality via two distinct formulas, its empty/end-point cases, and the exact ground-state rewrite in rational arithmetic. The proof also keeps the native midpoint multiplier: without an energy cap or damping it is unbounded at the opposite end of the spectrum. The source comparison itself supplies **no** gap; its low-window use inherits the proven strong-electric gap. No deduction of mass generation from the comparison is valid for Maxwell, a log-soft spectrum, or a hidden dark low-energy state. The bounds here hold at each fixed spatial volume, with the limiting stress bound uniform only under the prior small-κ hypothesis and with no uniform refinement rate claimed. The physical isotropic/running path, spatial limiting theory and near-degenerate finite-temperature response are open. No originality priority is asserted for the Bessel derivative inequality.

[Exact replay](verify-wilson-native-midpoint-time-limit-2026-12-20.mjs): 176515 exact checks. The symbolic covariance and functional-calculus arguments, not the fixture, establish the theorem.
