# Cooling the full signed Wilson shell at each moving momentum

December 16 UTC · Track A C/D1 · original compact ordered-time SU(2) Wilson Hamiltonian, fixed spatial regulator, known gapped strong-electric regime. Base 8e7dbd04e49fd003105584f016b12b8f9c2c3202.

**Result.** With the conventions of [full signed moving cooling](2026-12-16-wilson-full-signed-moving-cooling.md), each allowed spatial momentum \(k\) of the complete, unbounded signed source satisfies
\[
\mu_{S,B,k}([\eta,2\eta])\le C(1+B)^4 e^{-d_g B}(1+B^2+g/\eta)^3,\qquad d_g=6(1-C_0g)>0.
\]
The bound is volume uniform at the same \(B\ge B_*, 0<g\le g_*\) and in the same low, positive, subgap plateau as the original momentum-average theorem. Consequently forward weight at an individual \(k\) is bounded by the displayed right hand side divided by \(1-e^{-B\eta}\). Unlike the average theorem, the fixed-mode proof pays a spatial cone and does not retain a small-\(\eta\) detailed-balance gain in the bound for \(\mu\). No new gap, continuum comparison, or alternate Gibbs law is assumed.

## 1. A spatial commutator pays the fixed Fourier mode

For a bounded Hermitian local translated mark \(A_x\), use the original-frequency [odd compact-time test](2026-12-15-wilson-finite-ball-magnetic-shell.md). Its time kernel has bounded \(L^1\) norm and support \(|t|\le(2\eta)^{-1}\), and the multiplier is odd, nonnegative for positive frequencies, and uniformly positive on the shell. The exact Lehmann integral is the sum of two nonnegative tests on \(k\) and \(-k\). Bounding either by their sum requires no inversion symmetry. With \(V^{-1/2}\) normalization, translation invariance reduces the tested normalized Fourier commutator to \(\sum_z e^{ikz}\operatorname{Tr}\rho[A_0(t),A_z]\) up to harmless conventions for direction and sign. The same formulas hold for bounded quasi-local translated marks. No spatial correlation estimate for ordinary thermal covariance follows from this commutator argument.

## 2. Keep the cooled main term and remove the kinetic truncation without a volume loss

Put \(N=\lceil64(1+B)\rceil\) and split the original mark as \(S_x^{<N}+\sum_{n\ge N}T_{x,n}\); \(T_{x,n}\) is its true kinetic stencil restricted link by link to label \(n\), with the original signs. Only the mark is split, never the Gibbs law or the transfer. First apply the exact fixed even Gevrey-2 subgap filter (one on both shell signs) and subtract the vacuum scalar for \(S_x^{<N}\). Call the resulting bounded Hermitian operator \(F_x\). Its local Gibbs norm squared is \(\le C(1+N)^4\rho\), \(\rho=e^{-d_gB}\), by the same double compression and endpoint density as the momentum-average theorem. The fixed Gevrey filter used in [endpoint comparison-rate cooling](2026-12-16-wilson-endpoint-cooling-momentum-budget.md) approximates \(F_x\) in the **original** frame by a radius-\(r\) operator at cost \(C(1+N)^2 e^{-c\sqrt r}\). This is linear in input operator norm and fixed original support. Combining that original-frame locality and the bounded-interaction real-time estimate (onsite kinetic evolution factored out) with stationarity and Gibbs Cauchy–Schwarz gives
\[
 |\operatorname{Tr}\rho_B[F_0(t),F_z]|
 \le C(1+N)^4\min\{\rho,\exp[-c\sqrt{(d(0,z)-v g|t|)_+}]\}.
\]
The local approximation acts before the associated interaction-picture commutator estimate. In the far region use supported radii one quarter of the positive distance beyond an enlarged cone; polynomial support factors are covered by weakening the stretched exponential. This use of [Nachtergaele–Sims–Young, §§3.1–3.2](https://arxiv.org/abs/1810.02428) works on the ambient link product with bounded Wilson faces and arbitrary independent onsite generators; the state is the physical Gauss trace and the original marks commute with gauge transformations. Scalar vacuum subtraction does not change the commutator. Both Gibbs norms in the thermal branch are those of a single bounded Hermitian mark, so this bound introduces no assumption about the connected expectation of distant fields.

Sum the near ball of radius \(vg|t|+C_1(1+B)^2\) using the first branch. Beyond it use half the stretched exponent to pay \(\rho\); the remaining tail is summable against the three-dimensional shell count. Section 1 now bounds the squared shell seminorm of the bounded part by \(C(1+N)^4\rho(1+B^2+g/\eta)^3\). The filter changes no retained matrix entry.

The key additional step is not to estimate the plane-wave remainder by its local forward norm. For each **single-label** bounded \(T_{x,n}\) separately,
\[
 \|T_{x,n}\|\le C(n+1)^2,\qquad
 \|T_{x,n}\rho_B^{1/2}\|_2^2\le C(n+1)^4 e^{-n/2}.
\]
The second estimate uses the existing original-law one-link tail and fixed stencil Cauchy–Schwarz. It requires no independence of links or joint smallness. Each label projection is a bounded operator on one local link; the Lieb–Robinson prefactor sees its norm but not its representation dimension. This time there is no prefilter and the original norm-commutator tail is an ordinary exponential outside the cone. Hence 
\[
 |\operatorname{Tr}\rho_B[T_{0,n}(t),T_{z,n}]|
 \le C(n+1)^4\min\{e^{-n/2},\exp[-c(d(0,z)-v g|t|)_+]\}.
\]
Split the spatial sum at \(vg|t|+C_2(1+n)\). For the far branch use half the spatial exponent to pay \(e^{-n/2}\); summation leaves a uniform polynomial cone volume. The compact-time test gives the squared shell seminorm
\(C(n+1)^4e^{-n/2}(1+n+g/\eta)^3\) for each \(T_n(k)\). The odd test is positive off the shell as well, so contributions outside it cannot invalidate the upper bound. Summing **square roots**, not squared shell weights, pays all cross-label interference through the triangle inequality of the positive shell seminorm. The geometric tail gives at most
\[
 C(1+N)^2 e^{-N/4}(1+N+g/\eta)^{3/2}
\]
in that seminorm. Finite partial sums converge to the full mark in the Gibbs matrix-element norm at every finite volume by the local tail and a finite spatial triangle inequality. The volume-uniform estimates survive that limit; they never multiply the final remainder by \(\sqrt V\). Since \(d_g\le6\), \(N\ge64(1+B)\), and \(1+N+g/\eta\le C(1+B^2+g/\eta)\), the residual squared bound is dominated by the announced main estimate.

## 3. Control cases and status

A momentum average with one atom of height \(V\) and all other weights zero has unit mean, so Parseval alone cannot give this result. A volume-uniform rate here comes from the spatial sum of the **commutator** and the fixed-frame true local excitation density, not from excluding all excited states of a large box. Nothing here rules out gapless transverse Maxwell or logarithmically softened spectra outside the assumed dressed gap. It does not remove coherent curvature, hidden neutral modes, or rare relative error after changing source normalization. At fixed \(B\), the cost can grow as \(\eta^{-3}\) in the positive commutator estimate; the absolute normalized inverse-\(5/2\) moment and the weak physical-scale/dense thresholds remain open.

[Separate arithmetic checks](verify-wilson-full-signed-fixed-momentum-cooling-2026-12-16.mjs): 2500 assertions for odd-test sign at independent complex \(k,-k\) matrices, shell-count envelopes, tail absorption and the single-atom negative control. These are tests of proof components, not a numerical determination of Wilson dynamics or external referee review.
