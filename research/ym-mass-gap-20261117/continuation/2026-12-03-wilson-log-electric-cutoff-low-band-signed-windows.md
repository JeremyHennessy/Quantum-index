# Logarithmic ordinary-cut electric cutoff preserves the true bounded physical band and resolved signed weights

December 3, 2026 • Track A / C,D1. On the actual positive gauge-invariant isotropic compact Wilson transfer A with norm one, finite spatial torus and original even period N=2L, use exactly the [one-sided complex endpoint](2026-12-03-native-ordinary-cut-local-electric-tail-CANDIDATE.md) and [bounded Schur character averages](2026-12-03-native-collective-electric-moment-ordinary-cuts.md). No hypothetical modification of the Wilson face law, resampling of temporal links, or spectral-gap assumption. The prior [thermal closeness theorem](2026-12-03-wilson-ordinary-cut-all-slice-gibbs-compression.md) alone does NOT imply this stronger conclusion.

## Operator-norm rather than thermal comparison

For fixed s>0 on one link the actual complexified one-sided kernel K_s is dominated entrywise in absolute value by exp(C) A, C=(3/2) beta (cosh(4s)−1). Hence pointwise |K_s f|≤exp(C) A|f|, and ||K_s||≤exp(C) on the raw Haar space, including for f outside the gauge-invariant subspace. This does not assert PSD order between complex and real kernels. The bounded finite electric cutoff satisfies A P_R exp(2sH) P_R A=K_s* P_R K_s, so Schur averaging retains this operator-norm bound squared. Taking monotone positive forms gives ||Q_e A||²≤(J+1) exp[2C−2sJ] for the link label exclusion Q_e=1_(n_e≥J); use the monotone Schur weight and its top-weight term as in the previous estimate.

Take Q as the union of those commuting events over all links, P=1−Q, and T=PAP (zero extended); set
```
delta² := M_links (J+1) exp[3 beta (cosh(4s)−1)−2sJ].
```
Then ||QA||≤delta by positive order Q≤sum_e Q_e. Separately the previous Schatten calculation gives Tr(Q A^N)/Z≤delta² with Z=Tr A^N. The latter is not inferred from ||QA|| alone. We now have the genuinely norm-small perturbation ||A−T||≤2delta since A−T=QA+PAQ. The cutoff commutes with the full gauge projection, but need not commute with A.

Minimax matches ordered eigenvalues with multiplicity (pad by zero); ||A−T/||T||||≤4delta if 2delta<1. On each fixed absolute physical-energy ceiling E_*, original eigenvalues are ≥exp(−aE_*); logarithms therefore change by O(exp(aE_*)delta/a) if delta≪exp(−aE_*). This does not assert individual eigenvector identities at degeneracies. Directly ||Q Pi_[0,E_*]||≤delta exp(aE_*) by bounding A^(−1) restricted to that band. In particular the preceding hidden-light-state countermodel is no longer a counterexample: it had ||QA|| nearly one.

## Keep the actual complete signed packet

Let H=A^g B A^h be the full signed reflected half-source packet of length L, where B is the unchanged complete native packet and g,h≥1 genuine blank clearance. Let q be the maximum of the qualified signed Schatten budgets required for the two orientations and the unweighted HS bound. Keep K=PHP; this is a finite matrix with actual continuous Wilson integrations still inside the source. There is no projector substituted inside B. The earlier Schur endpoint estimates, applied separately and combined by the positive projection union bound, give
```
||QH||_HS/sqrt(Z), ||HQ||_HS/sqrt(Z) ≤ q delta,
||H−K||_HS/sqrt(Z) ≤ 2 q delta.
```
The same qualification (fixed arity and compatible separated packet placement) pays ||H||_HS/sqrt(Z)≤q. This argument uses the full signed packet and does not pay a norm of an unnormalized bare spatial observable.

For the two-energy measures with original weights |H_ij|²/Z, and compressed weights |K_ij|²/Z_T in the actual eigenbases, use Z_T=Tr T^N and compare vacuum-relative energies of A and T/||T||. The total physical period is the same. Switching the compressed transfer normalization consistently in both H-length units and Z_T would cancel the common factor since N=2L.

Put m=ceil(t/a), t>0 fixed, and S=A^m, S'= (T/||T||)^m; their distance is ≤4m delta. For a smooth test f(E,E') compactly supported in both absolute energies (smoothly extended across E=0), pull back by E=−log(x)/(am), E'=−log(y)/(am) to a smooth compact extension phi, vanishing at zero axes. Fourier/Duhamel on commuting HS left/right multiplication gives operator difference at most 4m delta times the first absolute Fourier moment of phi (with the Fourier convention constant), exactly as in the prior [positive-grid filter argument](2026-12-03-native-signed-source-finite-grid-energy-window-enclosures.md). No eigenvector comparisons enter. Projection of the packet costs at most 4 q² delta ||f||∞; changing Z to Z_T costs at most 2 q² ||f||∞ N delta² if N delta²<1/2 by the earlier thermal Jensen estimate. Thus the absolute resolved-weight error is bounded by
```
q² [4 m delta K_f + 4 delta ||f||∞ + 2 N delta² ||f||∞].
```
The infinity at eigenvalue zero is outside the test. No transition-frequency statistic using uncontrolled high absolute energies is included.

At fixed physical spatial volume and thermal period, beta≤c log(1/a) and J=ceil(K_0 log(1/a)), delta beats any preassigned power of a by choosing K_0 sufficiently large. For a fixed compact absolute-energy window and smooth transition multiplier psi((E−E')/w), 0<w≤1, choose a fixed smooth localization inside bounded energies. Four derivatives give ||(1−Delta)^2 phi||_1=O(w^−4) on a fixed support (across E=0 choose a fixed extension in energy and use the same multiplier), hence K_f=O(w^−4) by integrating (|u|+|v|)/(1+u²+v²)^2 in two dimensions. In particular one predeclared mesh-polynomial frequency resolution w≥a^kappa is affordable in **absolute comparison error**. It is not a bound on the original weights themselves, uniform in arbitrary w at fixed a, a relative estimate for tiny source weights, an estimate of the high common spectrum, or uniform integrability of the stress inverse moment.

## Meaning and limits

This replaces a single-slice thermal-only statement with norm-accurate full transfer compression and resolved original-period signed-source comparisons on bounded energies. It preserves light states if present. Maxwell and logarithmically soft spectra are not excluded by such comparison, and signed near-diagonal transitions can survive unchanged even under exactly cut-free finite projection. Neither the low-frequency weights nor the physical decay have been proved. No order of continuum and volume limits is exchanged. The next decisive question is whether the actual finite compressed magnetic dynamics yields a source-weighted upper bound in these windows, not a further improvement of the electric cutoff.

Independent compact-operator referee verified the order, domain, Schur and signed-source estimates and the distinction between norm and thermal tails. [Exact signed matrix fixture](verify-log-electric-cutoff-signed-windows.mjs) checks 5,390 polynomial two-energy analogues; neither fixtures nor the reviewer imply peer review.
