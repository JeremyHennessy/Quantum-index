# Off-cut signed curvature response under a genuinely separated physical source

2026-12-02 UTC. This extends the [true bare noisy-chain response](2026-12-02-growing-noisy-wilson-curvature-response-from-bare-law.md) to a physically normalized **signed** trace-weighted expectation. The imposed curvature readout lies in a region separated tangentially from both source packets. No probability bound under the extended positive cut tilt is inferred for off-cut events, and no decay estimate for the unperturbed covariance follows.

## Exact reflection bound without projecting an off-cut event

Let F, θF be the fixed native trace packets and choose an orthogonal site reflection π as in the [cut-tail result](2026-12-02-orthogonal-reflection-source-weighted-cut-tails.md). Call their actual signed bare product A=F θF. Both source supports lie strictly in the π-negative half, and all four original and π-reflected packets are mutually separated by fixed physical gaps. Write M₂=E A and M₄=E[A πA]≥0. The [native separated n-point limits](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf#page=6) at four distinct supports bound M₄ in the ordered regulator tails, without a coincident norm of A. For any real local V in the π-positive half, reflection Cauchy and then ordinary Cauchy give

    |E[A V]| ≤ √M₄ √E[V πV] ≤ √M₄ ||V||₂.                               (1)

If V includes independent native auxiliary seeds supported in this window, integrate the seeds first. The averaged function still has support in the same half and its ordinary L² norm is no larger than the joint seed norm. Unlike the positive cut tilt formula, (1) does not require V to be on the primary cut. It directly estimates the signed normalized correlation with its actual bare insertion.

For example, let V be any bounded signed mask with |V|≤1_E, where E is the existence, inside one fixed compact physical π-positive window, of a self-avoiding bare plaquette path of length ℓ≈R/a_N, R>0 fixed, with at least a fraction ρ>0 of faces satisfying β h_p≥A₀. Then E[V πV]≤Pr(E∩πE). The original and reflected window are disjoint; enumerate both paths and both marked sets. The true [bare fractional energy bound](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) charges all distinct marked faces at once. At large enough fixed A₀(ρ), the at most C a_N^(-8) choices of the two starting faces and exponential path/mark counts give Pr(E∩πE)≤C a_N^(-8)exp(−2cℓ). Thus the actual signed contribution is at most C√M₄ a_N^(-4)exp(−cℓ), which vanishes in the fixed-window mesh limit. This prices long **lateral** excursions in the signed response; a central connecting path for which no plane separates it from both sources is not covered.

## A remote imposed curvature probe through the actual noisy maps

Use experiment 2 of the [growing noisy-chain proof](2026-12-02-growing-noisy-wilson-curvature-response-from-bare-law.md) at target level m: true bare level N=m+k, local axial chart in the complete ancestry of one observed 12 plaquette, actual tagged predictors and fresh compact noise kernels. Put J_Φ for the real final plaquette trace with the selected imposed Landau twist in the finest chart, and G(Φ)=E[J_Φ]. Place the entire ancestry box and every face touched by the twist strictly in the π-positive half, around a fixed physical target with positive distance to the plane. The native allowed growing depth has size at most C a_m P in physical units, where P is the product of padded stage factors used in the earlier proof; this tends to zero. Consequently one can keep the margins at all sufficiently fine cutoffs. The construction of A uses fixed source tests with the exact same fine cutoff and normalization as in the native hierarchy. Averaging the root Lie axis by independent Haar conjugation, and then averaging the actual seeds, makes the local perturbed readout gauge invariant and does not change its law tested against the gauge-invariant A.

Let K(Φ)=E[A J_Φ]. For a fixed real B₀ restrict to |Φ|≤B₀ a_m², which lies strictly inside the previous analytic comparison window c/P² for large m. The elementary local chart twist can be implemented as a raw-link map on the active non-tree links only: conjugate the fixed chart rotations back by the tree-based tail gauge. It leaves the inactive tree and all raw links outside the neighborhood untouched, is Haar bijective conditional on the tree coordinates, and hence leaves the bare value of A unchanged. This makes the following two pieces genuinely local when tested by (1).

**Good piece.** Use the same smooth first-field cutoff in the chart and independent later radial caps as before. For the good piece differentiate the analytic chain in the shifted first coordinates. After averaging seeds, the difference V_Φ of this second derivative from (cos Φ)'' is local in the π-positive half. The prior uniform analytic derivative comparison gives pointwise error C P⁵ M on good initial fields and all good seeds, with M the maximum of the actual gauge-chart and radial deviations. On the complementary seed/configuration events, derivatives of the smooth good piece are bounded by a fixed polynomial in P. Using the genuine bare moment, including its second moment by integrating the same tail, yields

    ||V_Φ||₂ ≤ C P⁶ sqrt(log(2+P)/B) + C P^K exp(−cB/P⁶),                (2)

where B=hatβ_m and constants may change from those in the ordinary bound. In the exponential absorb the square root from the exceptional-event probability by decreasing c. Root averaging preserves the norm bound by Jensen.

**Bad piece.** Change variables by the first-field twist before taking either derivative, so the bounded tagged readout and fixed chart/seed exception indicator do not vary with Φ. Since A is unchanged by this off-source transformation, derivatives fall only on the localized density ratio

    D_Φ(U)=exp{−β[H(T_(−Φ) U)−H(U)]}.

The exact Haar change of variables gives this ratio with no extra partition factor. Only O(P⁴) incident plaquettes change, including the exterior collar. For fixed |Φ|≤B₀ a_m², `D_Φ≤exp(Cβ|Φ|P^K)=1+o(1)` on the actual clock. Compact product differentiation then bounds the absolute second derivative of this ratio by a polynomial in β,P. Its multiplier, the bounded bad readout after the variable change, is supported in the fixed first-field or later-seed exception, whose ordinary probability is at most C P^K exp(−cB/P⁶). Therefore the local bad derivative has ordinary L² norm at most a corresponding polynomial times exp(−c'B/P⁶). This does not differentiate a discontinuous tag or branch selector. It also does not insert the large pointwise supremum of a bare physical source.

Applying (1) to both pieces proves

    |K''(Φ) − M₂ (cos Φ)''| ≤ √M₄ · o(1)

uniformly over the stated real window and the actual (1≤k≤\log B/(100\log\log B)) regime: B and all actual strengths are comparable and P≤B^(1/20), as before. The exact native covariance under global conjugation that reverses the chosen Cartan axis gives evenness of K and G. Integrating twice yields the genuinely source-weighted signed comparison

    K(Φ)−K(0) = M₂(cos Φ−1) + √M₄·o(Φ²).                              (3)

For a fixed source with positive limiting M₂, this is relative also after dividing by M₂ in the ordered tails. Without that lower bound it is still an absolute normalized-source bound at order Φ² rather than a curvature-independent absolute clip error.

Taking Φ=ℬ a_m² gives physical a_m^(-4) scaling. Subtracting M₂ times the earlier unweighted response shows that the **connected increment**
`a_m^(-4)[Cov(A,J_(ℬ a_m²))−Cov(A,J_0)]` tends to zero at this specified fixed remote geometry, along the admissible growing-depth regime, taking the mesh first at each period. The remainder weights are bounded separated tests in the subsequent selected large-period limit. This does **not** say that the starting connected covariance is small or that the physical trace is a shifted raw plaquette.

## Scope

The weight in (3) is the actual signed bare product of physically normalized source insertions, not the extended positive measure f(C)² for arbitrary off-cut observables. Confusing these would erase the still-open conditional projection problem. The curvature test is induced by a specified weak local twist, separated from both source packets. It does not control arbitrary histories under native absolute source weighting, central linking paths, the complete conditional and stopped terms, arbitrary refinement at fixed m, or a mass gap. Commuting and massless comparators can have the same local imposed response; the result cannot exclude neutral or hidden soft modes or undo long-loop perimeter attenuation.

Independent mathematical review checked the separation, frozen likelihood ratio, evenness and limit order. The [fixture](2026-12-02-remote-signed-response-fixture.mjs) checked 20 compact reflection/derivative configurations as auxiliary arithmetic, not Wilson simulation or external proof review.
