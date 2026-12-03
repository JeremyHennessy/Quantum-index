# Protecting a single axial witness handles atomic clipping at one exact noise layer

2026-12-02 UTC. This controls the membership-switch term of the native fallback selector for one actual fresh compact injection, conditional on an arbitrary preceding field. No all-ancestral-noise cap or typical prior is assumed. It is not a statement about the total approximation error of blocking.

Let t be a fixed axial tag in the same nonwrapping four-dimensional geometry as the [one-link shell](2026-12-02-native-axial-one-link-uniform-shell.md). Write G_t=A_t−κF with κ=cH≥2, use the native H, and pick a deterministic off-tree edge e(t). Let U be the input after exact fresh independent multipliers ξ_j of density proportional to exp(λ Re ξ_j), conditional on any old predictor Q. Let V clip each multiplier at radius u by replacing it with identity when r_j=|ξ_j−1|>u. The common left/right insertion convention does not matter for chord distance: Δ_j=|U_j−V_j|=r_j 1_{r_j>u}. The conditional measures of V may have atoms. All comparisons use U as the continuous marginal for a chosen test link.

**Keep one edge unmodified while clipping the rest.** Define V^(t) equal to V away from e(t) and to U at e(t). A tag-dependent comparison field is legitimate for a bound on that tag's membership. It is not a single jointly defined modified sampler. For each edge j, let n_tj count the off-tree fundamental loops of the axial tree containing j. The shared root prefix cancels inside the trace of each off-tree loop, so its reduced tree path is simple. Gauge-invariant bi-invariant chord telescoping on these loops and on the faces gives
$$
|G_t(U)-G_t(V^{(t)})|
  \le D_t:=\sum_{j\ne e(t)}(n_{tj}+6κ)\Delta_j,
$$
uniformly in the value at e(t). In particular the right-hand side is measurable from the other old draws and Q. A change of eligibility requires |G_t(U)|≤D_t. Use the one-link shell bound
$$
B_0(D_t)=\min\{1,C(1+λ)^{3/2}(1+κ)^K D_t^\alpha\}
$$
for this conditional probability. The shell proof uses arbitrary fixed other links, so neither the fact that V^(t)'s exterior may be entirely clipped nor a correlation between the two exteriors is a problem. The conditional draw under U is still continuous.

**Clip the last edge without losing its full exponential tail.** On the dyadic band 2^j u<r_{e(t)}≤2^(j+1)u (the choice of boundary conventions is immaterial for the continuous draw), switch requires |G_t(V^(t))|≤(1+6κ)2^(j+1)u. The unnormalized fresh multiplier density exp(−λr²/2), when normalized and then restricted to the band, is bounded by C(1+λ)^(3/2) exp(−λ4^j u²/2) times Haar. This compares the *unnormalized restriction* to Haar, and does not claim the conditional distribution on the band is typical. The tree gauge is a fixed Haar isometry, so the separate Haar-only version of the shell estimate applies to V^(t) with its clipped exterior and continuous witness. For λu²≥1 the sum of the bands is bounded by
$$
 B_1=\min\{1,C(1+λ)^{3/2}(1+κ)^K u^\alpha
                      e^{-λu^2/2}\}.
$$
Constants/exponents can be adjusted for wide shells; the geometric decay dominates the fixed 2^(jα). No smaller-than-tail relation at fixed u is claimed: unlike a half-concentration comparison the full exp(−λu²/2) is preserved, but the multiplier is polynomial.

**Sum only the influence that matters.** For any W≥0 measurable from the given tag's exterior, conditional expectation of W times its switch indicator is bounded by W min(1,B_0(D_t)+B_1). For W depending on the still continuous witness take the true conditional L^p norm of W and multiply by min(1,B_0(D_t)+B_1)^(1−1/p). Averaging these estimates over tags gives bounds on membership churn. For example, when two eligible sets E,E' each have fraction at least γ>0, for any calibrated test with responses f_t,f'_t use the exact identity
$$
 \overline f_E-\overline {f'}_{E'}=
 \frac{\sum_{t\in E}(f_t-f'_t)}{|E|}
 +\frac{\sum_t(1_E-1_{E'})(f'_t-\overline {f'}_{E'})}{|E|}.
$$
This permits W=|f'_t−mean_{E'}f'| for direct membership changes instead of paying the same worst-case bound for every flip. It does not supply the missing conditional moment of this weight in the actual physical trace; a uniformly normalized source is not assumed. For the native bound on γ verify c>12 or use the independently specified constructive cutoff; κ≥2 alone does not grant γ>0 here. Nested mode or bond changes are not covered by the tag identity.

As an unweighted finite-layer corollary, reduce α if needed to lie in (0,1]. Then D_t^α≤Σ_{j≠e(t)}(n_tj+6κ)^α Δ_j^α. The spherical Haar law of r has density proportional to r² sqrt(1−r²/4) on [0,2]. The Gaussian tail integral gives E Δ_j^α≤C(1+λ)^(3/2) λ⁻¹ u^(α+1) exp(−λu²/2) at λu²≥1 and 0<u≤2. At fixed tag use its incidence weights explicitly. Uniform tag averaging has E_t n_tj≤CH by ordered route congestion (two root paths per link, fixed transverse coordinates), so concavity gives E_t(n_tj+6κ)^α≤(CH+6κ)^α. This bounds the average B_0(D_t) by an explicit polynomial in the site count and concentration multiplying exp(−λu²/2). For concentration or cap not satisfying λu²≥1, no such tail corollary is needed and the conditional shell bound still holds. Outside weights are retained as above rather than identified with this worst-case polynomial prefactor.

This establishes conditional estimates for exact nonlinear axial fallback membership through a full one-layer (even atomic) noise clip. It removes dependence on a fresh unclipped exterior, not on a single protected conditional draw. Polynomial factors and the actual normalized contrast still need to be paid under the true paired hierarchy. This is not a bound on relative attenuation of a perimeter Wilson loop, coherent non-Abelian transport, the best/bond selectors or an all-depth physical source remainder. It does not distinguish an interacting gap from Maxwell/neutral slow transmission or resolve any low spectral tail. Pivot to the source contrast or a bond calculation, not a smaller cap selected only to improve the unweighted probability.

Independent internal review checked the exact conditional law, Haar dyadic bound and scope limitations. Reproducible arithmetic audit checked 216 pairs of noncommuting quaternion coordinate-patch comparisons (including the separate witness coefficient) and 92 dyadic shell-tail sums.
