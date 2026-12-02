# Positive local quotient trace tests quantitatively dominate the mixed stress test

December 2, 2026 UTC. This uses the [native SO(3) reduction of the actual signed trace](2026-12-02-pinned-trace-local-so3-reduction-native-periods.md) and the [synchronized mixed scalar test](2026-12-02-synchronized-local-stress-shell-test.md). It verifies the same quotient reduction for the **actual normalized mixed stress insertion** and gives a quantitative substitute using only positive reflected norms of the scalar trace. It does not give an interacting decay rate.

## Actual native local representatives at separated support

Use the same pinned normalized Euclidean degree-four tensor component T00 and scalar Θ as in the synchronized test. In [Tensor.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Tensor.lean) the 00 Wick multiplier is one. The degree-four tensor components are fixed field labels. The [representative step in HierarchyBridge](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/HierarchyBridge.lean) applies to each such fixed label, not merely the centered trace. Its native Wilson regularity and local section give a fixed finite bare stencil and gauge invariance. The subpower terminal-inverse bound from the [normalization check](https://github.com/JeremyHennessy/Quantum-index/blob/2d6feffbfdc5edb6ed6d523c5dbbb425070cdbb6/research/ym-mass-gap-20261117/continuation/2026-11-26-trace-normalization-rare-pattern-cutoff.md) is a bound for any fixed degree-four representative: the product column estimate is independent of the chosen bounded reference coefficients, the section is finite-dimensional and fixed, and the explicit degree is four. It therefore gives the same (a^{-4-o(1)}) token envelope for T00 (and its fixed conjugated/reflected representatives). It does not give a coincident physical L² estimate.

Let a(t) be a fixed nonnegative smooth nonzero unit-integral profile supported in [δ,D] with δ>0, and g(x) a fixed nonzero real smooth compact spatial profile with integral zero. Use (a_R(t)=a(t/R)/R), (g_R(x)=g(x/R)). Fix physical R before the native mesh and period limits. Use the separately qualified finite discrete zero-mass prescription to remove translation-constant expectations, or use the exact finite two-point covariance before taking limits. The total absolute smear weight is O(R³) at fixed R. Both supports are physically separated from their reflections by positive clearance.

The same local-box sign determination, switching and conditional mean localization apply to each signed token, including the T00 component. Thus replacing both packets by their localized quotient means on radius (O(log(1/a))) lattice windows changes the finite mixed covariance by less than any fixed cutoff power, for each fixed R. Reflection carries those quotient windows to the reflected ones. No sign of the finite mixed response or finite-lattice scalar/spin-2 splitting is claimed. The ordered Ward mixed number is still the actual (-E[T_{00}(a_Rg_R)	hetaTheta(a_Rg_R)]). Its sign and scalar interpretation are only used **after** the pinned limit.

## A positive scalar-only observable controls the whole mixed dyadic test

In the actual ordered mixed continuum let (X_R=-langle T_{00,R},	hetaTheta_Rangle) as before and set

    Y_R=⟨Θ_R, θΘ_R⟩,    Θ_R=Θ(a_R g_R).

The fixed-R Y is also measured by the localized SO(3) version of Θ in the actual bare reflected cut, with the same limit. Each finite-regulator localized scalar has a positive reflected norm; in the bare law it is the squared L² norm of its conditional expectation on the **complete raw** two-slice cut. This does not assume that conditioning on the quotient alone is a Markov cut.

Let (A(z)=int a(t)e^{-zt},dt), let (sigma(ds)) be the nonvacuum trace squared-mass measure, and write (lambda(ds)=s^{-2}sigma(ds)) for s>0 as in the Ward result. Define (w_y(q)=|A(sqrt{|q|²+y²})|²/(2sqrt{|q|²+y²})). Changing spatial momentum to q=Rk in the scalar shell integral gives exactly

    Y_R=∫ Ψ(R√s) λ(ds),     Ψ(y)=y⁴ ∫ |ĝ(q)|² w_y(q) d³q.

The factor R⁴ comes from the two spatial smear Fourier weights and the three-dimensional shell measure, then R⁴s²=y⁴. The corresponding mixed formula from the earlier tensor calculation is

    X_R=∫ Φ(R√s) λ(ds),     Φ(y)=(y²/3) ∫ |q|² |ĝ(q)|² w_y(q) d³q.

The trace has no null shell and the spatial zero integral removes phase means. In particular no spin-2 channel appears in either formula. Both kernels are strictly positive for y>0. The following explicit kernel bounds give a practical comparison of the two actual tests:

    Φ(y) ≤ C Σ_(j≥0) 4^(-j) Ψ(2^j y),
    Ψ(y) ≤ C Φ(y/2).

For y≤1, Φ(y)≤C y², and choose j such that 2^j y∈[1,2] where Ψ is bounded below. Its coefficient 4^(-j) is comparable to y². For y≥1, the ratio Φ(y)/Ψ(y) is at most C/y²: under the finite measure (|ĝ(q)|²dq), multiplication by the decreasing radial weight w_y cannot increase the normalized mean of the increasing radial function |q|². This follows by expanding their covariance with two independent samples. The unweighted mean of |q|² is finite. For the second bound at small y use Ψ=O(y⁴), Φ(y/2)≥c y² from any fixed annulus with nonzero |ĝ|². At large y, (Psi(y)le C y^3 A(y)^2); the same annulus gives (Phi(y/2)ge c y A(sqrt{y²/4+C_0})^2). The positive-time support gives (A(z+h)le e^{-delta h}A(z)) for h≥0, which pays the polynomial ratio. The intervening compact range follows by continuity and strict positivity.

Integrating the positive kernels gives the promised actual **dilation domination**

    X_R ≤ C Σ_(j≥0) 4^(-j) Y_(2^j R),      Y_R ≤ C X_(R/2).

Multiplying by R and summing dyadic radii yields equivalent bounds for (sum_R R X_R) and (sum_R R Y_R) (up to constant factors and one fixed starting term), since moving the scale in the first comparison costs a summable (2^{-3j}). Consequently a summable weighted upper on the **positive scalar-only localized quotient cut norm** would pay the same missing (s^{-5/2}) moment as the mixed measurement. Even quantitative decay bounds stronger than (R^{-1}) on Y transfer through this filter. This domination is stronger than identifying just the same integral condition, but it is an inequality between two ordered continuum measurements, not a finite-regulator Ward identity.

## Effect on D1

The two-label mixed diagnostic remains valid with genuine localized quotient functions. One can instead use a single positive reflected norm at dyadic scales and control the mixed diagnostic by the explicit positive weighted bound. This removes the need to estimate a sign-indefinite finite mixed insertion to obtain D1 if the positive scalar norm can be bounded. Exact positivity is preserved by the local quotient replacement on each half, but gives no estimate of decay as R grows. Logarithmically softened gapless spectra can fail these weighted sums, and Maxwell can pass the comparison without a gap. The typical continuous quotient covariance, complete source-weighted physical bound and all-channel gap are unresolved.

Independent internal review and [shell-kernel checks](2026-12-02-verify-positive-trace-to-mixed-shell.mjs) check the scaling and dominance, not an interacting decay estimate or formal replay.
