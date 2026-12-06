# Native Wilson frequency enclosures on incommensurate original periods

December 6, 2026 UTC · Track A C/D1 · base a4cc8cc7a3c2e3f8d6a55f9cb3ef83640bc5120b.

The [complex-power comparison](2026-12-06-native-original-period-schatten-bohr-comparison.md) removed the shorter heat-trace factor for arbitrary signed path integrands provided N/ℓ was even, where ℓ was the source-containing block length in the original period N. The actual [fixed native scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) is more structured. Its exact quaternion polynomial lets us pay the source via one-step cyclic bounds before any Schatten exponent becomes non-even. This removes the divisibility condition on the actual source support without sidestepping the signed scalar or adding artificial blank steps.

## Assumptions and finite-page result

Use the actual SU(2) Wilson transfer on a finite raw spatial-link slice, with genuine integration over its temporal links and the same magnetic endpoint factors. Write A for the unnormalized true operator and A' for the continuous positive polynomial approximant on the same measure, with final grid evaluation as in the [native link grid](2026-12-03-actual-wilson-positive-grid-full-signed-source.md). Let δ be a uniform bound for the relative pointwise defect of the **unintegrated single-slab weight**, including spatial half factors, and assume Nδ≤1/4. The actual face-prefix construction provides this before any integral. An inequality only on the integrated unmarked transfer would not imply this assumption for marked kernels.

Let N=2d, ℓ=d−g_L−g_R≥1, and g_L,g_R≥m≥1 be actual blank lengths. The padded half-source B=A^{g_L}GA^{g_R} uses the original F, at its original placement, entirely in G. This includes all signed time-dependent smear coefficients in the fixed source. For a finite polynomial expressed as an exact raw quaternion coordinate expansion, define L=Σν |cν| over its monomials. Coordinate factors have modulus at most 1. No condition on N/ℓ is needed. With am the physical guard unit and f(ω)=∫e^{-ivω}\hat f(v)dv, the positive reflected measure of the **complete** signed source at its actual period obeys
\[
|\mu(f)-\mu'(f)|\le C N\delta L^2
  \int_{\mathbb R}(1+|v|/(am))|\hat f(v)|\,dv .
\]
Both original and approximant are independently divided by their actual N-cycle partition. The compared measure keeps all common energies and has smooth tests in the energy difference, not a cap on the absolute energies. The chart is useful at fixed mesh or in an estimate with sufficiently controlled δ and L; it says nothing by itself about spectral mass tending to zero.

## Slab factorization and the exact trace budget

For a monomial, place each temporal-link coordinate in the unique slab containing that link and each spatial coordinate at its actual slice in either adjacent slab **within G**. An endpoint coordinate goes into its inward slab. The placement is only a multiplication of a function of a boundary variable, not a shift of any coordinates in Euclidean time. With W(U,V,g) the single-slab positive density in temporal links g, each marked step has kernel
\[
J_{\nu,s}(U,V)=\int W(U,V,g)\,M_{\nu,s}(U,V,g)\,dg,\qquad |M_{\nu,s}|\le 1.
\]
Products of spatial/temporal links, inverse or conjugated links and signed derivatives already represented as the exact finite bare polynomial are handled by expanding the quaternion polynomial before this assignment. In the polynomial approximant use the **same mark** and the perturbed W'. Then |J_{\nu,s}|≤A and |J'_{\nu,s}−J_{\nu,s}|≤δ A pointwise; |J'_{\nu,s}|≤(1+δ)A. This uses the pre-integration relative estimate. Descendants of different summands need not have the same slab factors.

An individual monomial or step factor need not be gauge invariant and J need not be symmetric or positive semidefinite. Work on the full raw-link slice. Its unmarked gauge-integrated operator already implements Gauss projection. Do not insert another Gauss projector at artificially split marked boundaries: doing so could remove relative color contractions. The original full signed sum is gauge invariant. Fubini in the original intermediate spatial links and temporal links gives exactly G=Σν cν J_{\nu,1}⋯J_{\nu,ℓ}, as well as the corresponding identity for G'. No polynomial or positive part of F is discarded.

At the single-step level use N even: the alternating cycle for Tr[(J*J)^{N/2}] gives ||J||_N≤||A||_N by symmetry of the nonnegative majorant. Apply it to J'−J and J' as well with their stated factors. This even-cycle identity is used only for one-step kernels. Ordinary product Hölder at exponent N/ℓ now gives
\[
\|G\|_{N/\ell}\le L\|A\|_N^\ell,\qquad
\|G'-G\|_{N/\ell}\le [(1+\delta)^\ell-1]L\|A\|_N^\ell .
\]
The second inequality telescopes each ordered product; termwise estimates are only used for certification, while the final measured G and its squared matrix elements retain interference. No non-even Schatten majorant theorem is assumed.

For each Fourier parameter use the earlier complex-power estimate for the two unmarked factors A^{2g_L+iv/a} and A^{2g_R-iv/a}. Their Schatten orders together with the two trimmed factors exactly add to N; the four-factor trace estimate and partition comparison are as in the preceding result. Divide by Tr A^N and then Fourier-integrate. PSD of A,A' is essential for the complex powers and follows from the actual unmarked transfer construction, not from any claim about J. B and B' retain genuine blank steps on both sides. The exact quadrature applies to B' as a whole, with the existing range isometry and sufficient per-link degree for its integrations; no finite-grid spectral claim about J is needed.

## Native normalization and limits

For Θ_x=α+a^{-4}b Ψ_x and real smearing weights w_x, choose the expansion
\[
L\le |\alpha\sum_x w_x| + a^{-4}|b|\,C_\Psi\sum_x|w_x| ,
\]
where C_Ψ is a fixed coefficient norm of the actual finite stencil, not a growing-degree decomposition of a product across every site. If signed net mass is zero the constant cancels exactly before making the comparison; otherwise retain it. A centered sum with explicitly modified coefficients must be paid separately; do not change the source between pages to buy an apparent agreement. On the null space of the padded block the same zero-leg convention as before applies. Smooth cutoff brackets are still required and their difference may contain genuine low-energy weight.

For example, at fixed physical four-volume the face count is O(a^{-4}). Write K for the chosen Poisson tail exponent, so Nδ≤C a^{-4}e^{-Kβ}. For zero net mass, bounded total smearing and the established |b|≤a^{-o(1)}, the complete error is bounded by C a^{-12-o(1)}e^{-Kβ} times the displayed Fourier cost. If β≥c log(1/a) and am bounded below, one can buy any fixed mesh-power error, also for a fixed power-law narrowing of the smooth bracket, by selecting K large enough. This is an existence certificate at the declared size and anchor, not a uniform computation, volume estimate or bound for every frequency scale at once.

This removes a geometric/arithmetic obstruction to the finite-page certificate. It does not remove the actual clearance requirements, the physical raw-amplitude cost, possible volume growth of the one-step face error, exact evaluation difficulty, or the missing **upper bound on true weighted near-zero mass**. It applies to the native fixed finite polynomial and exact linear smears, not arbitrary bounded path functions with no controlled factorization. It does not imply uniform source tightness, ambient neutral decay, the inverse moment, or a mass gap. The tuned positive compact near-doublet remains an applicable negative control for an inference from stable comparison to small measured mass.

**Verification:** separate internal referee checked placement, unintegrated domination, raw Gauss space, complex-power inheritance and grid scope. [Run the 120554 finite diagnostics](verify-native-incommensurate-original-period-bohr-comparison.mjs), including 103141 guard layouts excluded by the old arithmetic requirement for exact product/cycle, timing and ordered-path checks; it does not simulate the four-dimensional continuum limit.
