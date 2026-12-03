# Exact temporal divergence of the vertical derivative of a neutral bank mark

The earlier [aligned-field calculation](2026-12-01-bank-temporal-gauge-soft-mode.md) found soft directions for slowly changing site frames in the bank action. Here the first-derivative cancellation extends to **all** bank backgrounds, in a form with a quantitative actual-law coefficient. It does not require a common chart or a smallest eigenvalue estimate.

Let \(s_j=g_{j-1}+g_j\), \(\Delta g_j=g_j-g_{j-1}\), and \(M_f(s)=\mathbb E_s f(X)\) in the exact one-slice Wilson bridge with pin \(\sqrt\beta\,s\cdot x\). Take f to be a real gauge-invariant magnetic or other single-slice probe; at finite regulator the formula is valid for smooth or bounded f. For a spatial site field of imaginary quaternions \(\alpha\), write \((D_\alpha g)_e=\alpha_u g_e-g_e\alpha_v\). Each bank direction can be chosen independently: \(\dot g_j=D_{\alpha_j}g_j\). Independent frame transformations are **not** asserted to be symmetries of the bank action.

Gauge invariance of \(M_f\) implies \(dM_f(s)[D_\alpha s]=0\). The decomposition
\[
D_{\alpha_{j-1}}g_{j-1}+D_{\alpha_j}g_j
=\tfrac12 D_{\alpha_j+\alpha_{j-1}}s_j
  +\tfrac12 D_{\alpha_j-\alpha_{j-1}} \Delta g_j
\]
therefore gives
\[
\dot M_f(s_j)= J_j(\alpha_j-\alpha_{j-1}),\qquad
J_j(\alpha)=\tfrac{\sqrt\beta}{2}\operatorname{Cov}_{s_j}
          \left(f(X),\sum_e (D_\alpha \Delta g_j)_e\cdot X_e\right).
\]
The derivative covariance follows by direct differentiation of the finite bridge integral. The exact time difference needs no flatness; at equal banks the coefficient also vanishes identically. For a finite time sum \(\sum_j w_j M_f(s_j)\), the derivative in bank-frame coordinates is the discrete adjoint difference of \(w_jJ_j\), with no endpoint term for periodic or compactly supported profiles. This is for single-slice marks; a temporal bond mark also involves the relative gauges of two slices and is not covered.

## Actual-law size of the current

At a true stationary history (conditional Gaussians as in the [two-bank representation](2026-12-01-two-bank-neutral-source-transfer.md)), uniformly in the spatial regulator volume and for fixed finite exponents p,
\[
\|\Delta g_{j,e}\|_p\le C_p,\qquad
\|X_{j,e}-n_{j,e}\|_p\le C_p\beta^{-1/2},
\quad n_{j,e}=\frac{s_{j,e}}{|s_{j,e}|}.
\]
The first follows from \(\Delta g_j=\sqrt\beta(X_{j+1}-X_{j-1})+\zeta_j-\zeta_{j-1}\) by the triangle inequality through \(X_j\) and the true vacuum temporal tails. The second uses those same tails and \(|n-X|\le|s_j/\sqrt\beta-4X|/2\); choose any unit quaternion if \(s=0\), a null event. This bound does not require independence of the factors \(\Delta g\) and \(X-n\).

Given the two banks, subtract \(n_{j,e}\) in the second slot of the covariance. Conditional Cauchy–Schwarz, Jensen, and Hölder yield
\[
\|J_j(\alpha)\|_{L^2(\mathrm{banks})}
 \le C \|f(X_j)\|_{L^4(\mathrm{vac})}
       \sum_{e=(u,v)} (|\alpha_u|+|\alpha_v|).
\]
In detail, let \(B=\sum (D_\alpha\Delta g)_e\cdot(X_e-n_e)\). The \(L^4\) norm of the conditional standard deviation of B is at most \(\|B\|_4\le\sum (|\alpha_u|+|\alpha_v|)\|\Delta g_e\|_8\|X_e-n_e\|_8\). The prefactor \(\sqrt\beta\) cancels their \(O(\beta^{-1/2})\) product. The conditional standard deviation of f has \(L^4\) norm at most \(\|f\|_4\). The same bound holds for centered f using its centered fourth norm. This estimate is annealed, not a uniform bound on each realization.

For a single fixed spatial field \(\alpha\) and time modulation \(\alpha_j=\eta_j\alpha\), the summed derivative divided by \((\sum_j|\eta_j-\eta_{j-1}|^2)^{1/2}\) is bounded pointwise by \((\sum_j w_j^2 |J_j(\alpha)|^2)^{1/2}\). Its \(L^2\) bound scales with \(\|w\|_{\ell^2}\), with a uniform constant for fixed spatial support and a uniformly bounded \(L^4\) source. In this precise derivative pairing the inverse temporal gradient does not produce a small-frequency loss. This is **not** a Poincaré or infrared estimate for the full law: the metric in frame coordinates, current correlations, physical smearing and transverse directions have not been controlled. Gauge noises of a local mark can couple through multiple orders; no inference of exponential time decay follows.

The exact decomposition was checked with 96 noncommuting integer-quaternion fixtures for the real plaquette product on an oriented four-edge loop. Common-frame derivatives vanished exactly; with distinct frame velocities and banks the surviving relative derivative was nonzero in all 96, and doubling the direct derivative matched the relative-current formula each time.

**Next test:** obtain either spatial \(\ell^2\) control for an extensive neutral source (the present bound uses the frame generator's \(\ell^1\) size), or an exact nonlinearity/second-derivative estimate distinguishing relative-frame effects from physical transverse propagation. Do not infer a full-sector gap from the one-source first-derivative cancellation.
