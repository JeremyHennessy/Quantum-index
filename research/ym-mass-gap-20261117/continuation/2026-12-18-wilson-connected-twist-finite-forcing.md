# A finite real-forcing certificate for the actual Wilson stress–twist contrast

December 18, 2026 UTC · Track A C/D1. Exact finite-regulator original compact spatial SU(2) Hamiltonian and Gauss trace, original thermal period B, unchanged gauge-invariant Wilson multiplication marks. This pays the **inference error** from finitely many bounded real-source twist partition measurements to a connected two-mark Euclidean response. The gain is near-linear in the real-source error and does not divide by a small twisted partition function. It is not a small interacting source–twist contrast or a spectral moment estimate by itself.

## 1. Use the original positive twisted path with two time locations

Write \(\rho=e^{-BH}/Z\), let \(U_g\) be a global electric-center twist and let \(t_g=\mathrm{Tr}(\rho U_g)\). As in the [center flux debit](2026-12-18-wilson-center-flux-stress-debit.md), the trace here is on the actual Gauss space. Take bounded real gauge- and center-invariant multiplication marks F,G, and a Euclidean separation \(0<\tau<B\). They may be the actual compact local Wilson packets or the true homogeneous rest representative \(M=2\kappa W/\sqrt V\), with the normalization carried consistently through both exponents. Define
\[
 D_{g,\pm}(z)=
 Z^{-1}\mathrm{Tr}\!\left[(U_g-t_g I)e^{-(B-\tau)H}e^{zF}e^{-\tau H}e^{\pm zG}\right].
\]
For real z the two traces are positive before taking their **signed difference** (strictly positive for the underlying inserted partition functions). The unperturbed twisted heat kernel is a positive path weight with a translated endpoint and a shared Gauss integration; the two real multipliers do not change that twist. For complex z take absolute values in the same integral. On \(|\Re z|\le q\),
\[
 |D_{g,\pm}(z)|\le 2e^{q L_0},\qquad L_0=\|F\|_\infty+\|G\|_\infty .
\]
In fact both separate terms have the prefactor \(t_g\le1\), but retaining the displayed uniform estimate avoids ratios \(1/t_g\). Holomorphy follows by bounded multipliers and trace Hölder or directly by dominated path integrals. Multiplication marks and the heat terms preserve the full Gauss trace. No classical factorization of the two times is used.

Writing \(K_g(\tau;F,G)=Z^{-1}\mathrm{Tr}[(U_g-t_g I)e^{-(B-\tau)H} F e^{-\tau H}G]\), exact ordered differentiation yields
\[
 D_{g,+}''(0)-D_{g,-}''(0)=4K_g(\tau;F,G).
\]
Both one-end second derivative terms cancel, including the finite-temperature diagonal/common-energy contributions at each endpoint. The formula retains the ordered two-end product. Here “connected” means subtraction of the original response times the mean twist, not silently centering within each sector. For a contact-free and stationary-plateau-free comparison, subtract the same \(K_g(B/2;F,G)\) before drawing conclusions about the positive-frequency source (two independently certified comparisons, so their error budgets add). The homogeneous subtraction of a multiple of H is only justified in that positive-frequency or plateau-subtracted comparison, not for individual raw generating functions. At \(\tau=B/2\) there is no asymptotic inference: it is just another finite measurement.

For read-only real-source comparisons one may measure ordinary ratios \(Z_g(z)/Z_{\mathrm{untwisted}}(z)\), not a signed complex ensemble. For each forcing sign \(D(z)\) equals the difference of this ratio from \(t_g\), times \(Z_{\mathrm{untwisted}}(z)/Z_{\mathrm{untwisted}}(0)\). On \([-r,r]\) the latter factor is at most \(e^{rL_0}\). This makes the absolute real forcing tolerance below sufficient without assuming small nontrivial-sector probability.

## 2. Quantified finite probe, without differentiating noisy data

Fix \(r>0\) and a Bernstein ellipse parameter \(\varrho>1\), and let \(M=2\exp[r L_0(\varrho+\varrho^{-1})/2]\). For \(f(x)=D(rx)\), the ellipse bound is M. Laurent expansion of \(f((w+w^{-1})/2)\) gives the usual Chebyshev coefficient bound \(2M\varrho^{-k}\); see [Trefethen, Theorems 8.1–8.2](https://people.maths.ox.ac.uk/~trefethen/trefethen_sample.pdf#page=21). Let \(P_N\) be the degree-N Chebyshev truncation. Then \(\|f-P_N\|_{[-1,1]}\le C_\varrho M\varrho^{-N}\) and \(|f''(0)-P_N''(0)|\le C_\varrho M(N+1)^2\varrho^{-N}\), since \(|T_k''(0)|\le k^2\) and the analytic expansion may be differentiated at 0.

Sample at \(x_j=\cos(j\pi/J)\), \(j=0,\ldots,J\), with \(J\ge\lceil 2\pi N\rceil\). Suppose the measured D for both forcing signs has absolute value ≤ε on the grid, including certified measurement error. Apply the trigonometric Bernstein derivative inequality to \(P_N(\cos\theta)\): distance to the nearest grid point is ≤\(\pi/(2J)\), so the polynomial supremum is at most twice its sampled maximum. Applying the inequality twice also gives \(|P_N''(0)|\le N^2\|P_N\|_{[-1,1]}\), since the second angular derivative at \(\pi/2\) is exactly \(P_N''(0)\). This standard trigonometric inequality applies to the real Chebyshev truncation (D is real on the real interval). Altogether,
\[
 |K_g(\tau;F,G)|\le
 C_\varrho r^{-2} (N+1)^2\,(\epsilon+M\varrho^{-N}).
\]
Take \(N=\max(1,\lceil\log(M/\epsilon)/\log\varrho\rceil)\) for \(0<\epsilon\le M\). The error is \(O_\varrho(r^{-2}\epsilon[1+\log(M/\epsilon)]^2)\) from \(O_\varrho(1+\log(M/\epsilon))\) real samples per sign. No analytic continuation of noisy samples is performed. The logarithm-square order cannot be dropped in this unrestricted ellipse class: an even-degree \(\epsilon T_N\) has real supremum ε, ellipse size ≤\(\epsilon\varrho^N\), and second derivative magnitude \(\epsilon N^2\). These extremizers need not be Wilson generating functions; the sharpness is at the analytic inference layer.

## 3. Decision and verification

The result supplies a route from an **independently proved** real-source partition stability to an unchanged Euclidean two-marker bound, including the genuinely connected exterior effect of the twist. For example, use local forced plaquettes in the exact heat kernel, then bound the signed spatial sum; it is not legitimate to multiply a local bound by an uncontrolled volume or treat one pair as all separations. For the unchanged homogeneous source, the bound retains \(L_0/r\) through M and \(r^{-2}\); taking \(r\) of order \(1/L_0\) controls the ellipse constant but costs \(L_0^2\). A physical-scale theorem must actually pay that cost (or use a proven stronger moment window for the true source) and find a suitable uniform real-source stability estimate. This batch establishes neither. The compact Maxwell [large-winding comparison](2026-12-18-maxwell-toron-sector-contrast.md) remains compatible with zero normalized rest contrast. Finite forcings at a fixed resolution cannot certify an inverse fifth or defeat the [finite data obstruction](2026-12-18-wilson-readout-inverse-fifth-nonidentification.md). The original Wilson neutral dynamics and the full physical source are not replaced by a generating-function surrogate.

[Fixture](verify-wilson-connected-twist-finite-forcing-2026-12-18.mjs) independently reconstructs ordered polarization on a positive four-point transfer with a nonzero actual connected response, and verifies the exact Chebyshev derivative magnitude across degrees. 6,536 integer assertions passed. The abstract Chebyshev/Bernstein estimates are classical; no priority claim. No experiment on Wilson configurations is inferred from the fixture, and frozen manuscript readiness remains B.
