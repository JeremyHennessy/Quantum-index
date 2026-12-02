# The retained fields carry the physical trace anchor, and the same mechanism passes Maxwell

2026-12-02 UTC. These are two independent checks on the actual coherent-rotor route. The first gives a quantitative nonzero lower bound on the retained collar covariance with the **same** original pinned trace at its known physical anchor. The second shows why the conditional estimates and the new retained-field Hessian cannot by themselves improve the physical infrared law.

## The genuine retained collars do not lose the known physical trace signal

Use the real zero-mass signed normalized trace packet of the [existing pinned mixed fixed-delay result](2026-12-01-pinned-mixed-trace-fixed-delay-retention.md). For one of its fixed qualified positive delays, denote by F_a,G_a the two full sampled bare markers on the original periodic page, related by reflection and translation as in that result. They have disjoint normal support with fixed positive physical clearance; for all sufficiently large selected period pages there is clearance along both arcs of the time circle. Choose disjoint full collars containing those complete supports, with positive physical padding on both sides. Take the actual coherent live links and retained records of the [rotor bound](2026-12-02-actual-coherent-magnetic-rotor-slab-contraction.md) on that same page, with m growing at least logarithmically at the fixed physical transverse volume.

The exact total covariance identity is
```
Cov(F_a,G_a)=E Cov(F_a,G_a|W)+Cov(E[F_a|W], E[G_a|W]).
```
The first term is faster than any assigned mesh power by the actual rotor bound, keeping the original cutoff normalization. The [bond-cut localization](2026-12-02-actual-coherent-rotor-conditional-mean-collar.md) turns the two means into bounded collar functionals f_a,g_a with L¹ errors faster than any assigned mesh power after multiplying by the other source sup. These statements use fixed local stencil degree and the known polynomial source envelopes, not coincidence bounds or a proposed class of cutoff-dependent trace packets. Consequently for each fixed power K,
```
|Cov_actual(f_a,g_a)−Cov_actual(F_a,G_a)| = O(a^K)
```
on sufficiently fine meshes at each qualified period. The known zero-mass input cancels the constant phase contributions in the prescribed ordered limit. Hence at the already qualified anchor, where the original normalized covariance tends to M_s>0, the actual retained-field covariance is at least M_s/2 on suitable ordered tails. It is **not** permissible to approximate the two retained collar means by decorrelated functions with a vanishing error at the physical scale. This uses the known anchor rather than proving a new lower rate or replacing the ordered mixed limit by an ordinary stationary vacuum.

## A matched massless quadratic countercontrol

Use noncompact free lattice Maxwell on a finite four-torus, with action (β/2)||dA||². Fix pure gradients by an inactive tree and fix the four flat harmonic periods using winding representatives in inactive links. A spaced family of parallel active spatial edges can avoid all these choices; for its direction retain an untouched column, and use the other inactive orientations to connect. The finite curl covariance is β⁻¹ times the orthogonal projector onto exact two-forms (the chosen gauge and harmonic coordinates remove the null kernel only). In particular the variance of an individual face is ≤β⁻¹.

Freeze all inactive links and split the same m active spatial edge values into a common scalar x_t and the differences z_(t,e) with sum zero per slice. This is a constant Lebesgue coordinate Jacobian. Inactive contributions enter linearly. There are four separate spatial face squares per active edge and one temporal difference for each position at each step. Their quadratic dependence splits exactly:
```
βm/2 Σ_t [4|x_t|²+|x_(t+1)−x_t|²]
 + β/2 Σ_(t,e) [4|z_(t,e)|²+|z_(t+1,e)−z_(t,e)|²].
```
The cross quadratic terms vanish by the zero sum, although actual means retain the frozen linear sources. Integrating x keeps the genuine strong nearest-time β stiffness of the retained relative field and induces no distant Hessian on its z variables. Relative representative coordinates are transformed to these zero-sum coordinates by a fixed linear isomorphism. The x covariance is (βm)⁻¹(4I+Δ_cycle)⁻¹, with geometric decay in the cyclic graph distance, e.g. from the Neumann series of (6I−adjacency)^−1. This matches both structural ingredients of the recent compact result.

For a scaled scalar curvature square built from finitely many faces, use β a^(-4) times the centered quadratic (for this Gaussian model). Conditional linear face covariance from the x part is bounded by C/(βm) times a geometric lag factor, with bounded local offsets. Conditional means have unconditional L² sizes at most C/√β by Jensen and the true curvature variance. Wick expansion of two possibly noncentered squared Gaussian variables is 2c²+4 μ₁ μ₂ c for cross covariance c; linear combinations of finite local terms obey the same bound. Thus the averaged conditional contribution at fixed positive physical separation is at most C a^(-8) times a geometric lattice lag factor, and vanishes. The retained Gaussian means carry the whole noncontact scalar covariance.

For example in this comparator's periodic continuum limit followed by increasing periods, the nonzero spatial Fourier modes yield the scalar Green factors exp(−ωl) and exp(−ω(N−l)) over 2sinh(ω)(1−exp(−Nω)), with cosh(ω)=1+2Σ sin²(ak_i/2). At fixed positive normal separation, one discrete derivative on both faces pays these by an exponential in physical |k| times C(|k|+1/P); the k=0 electric difference costs O(1/(L³P)) after scaling. This supplies dominated separated curvature convergence to the usual Maxwell derivatives of 1/(4π²|x|²), with periodic terms disappearing on the large-volume tail. The continuum covariance of (1/2)Σ_(i<j):F_ij²: is a positive sum of half the squared curvature cross covariances. At r along a coordinate axis their six diagonal magnitudes are 1/(π²r⁴), giving 3/(π⁴r⁸) per independent color, hence no exponential gap in this comparator. The curvature derivative can also be obtained by the standard [lattice Green expansion](https://doi.org/10.1112/S0024611598000458). This scalar is **not** Maxwell's conformal stress trace, which vanishes. The test defeats the inference from conditional contraction and near/far retained Hessian structure alone; it does not claim that every possible full stress Ward identity is modeled by Maxwell.

## Effect on the next argument

The true compact retained fields demonstrably carry the normalized signal; conditional loss is not the missing step. The matched gapless comparator shows that near-time stiffness and vanishing induced distant Hessian do not supply the needed physical decay. A different interacting estimate must act on the ambient retained-field correlations or on their true normalized source weights. No proof of the first missing inverse moment, no lower physical spectral threshold, and no mass gap follow.

Independent internal review checked both the actual signed source comparison and the matched Gaussian decomposition. [956 finite checks](2026-12-02-verify-retained-rotor-maxwell.mjs) test decimation and the cyclic Green function, not a numerical measurement of the Wilson signal.
