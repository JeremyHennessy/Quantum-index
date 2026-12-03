# A volume-independent one-link spectral price for the ordinary Wilson transfer

**2026-12-01. Actual isotropic discrete-time SU(2) Wilson transfer. A one-link conditional estimate, not a global gap.**

The neighboring [conditional contact calculations](2026-12-01-bounded-heatbath-alignment-compensation.md) use the Euclidean Wilson heat bath on a link. A distinct conditional estimate holds for the **physical time-transfer coupling** of two adjacent slice configurations in their actual vacuum. It supplies a price at the physical energy scale for a single discarded link at the usual logarithmic tuning. It still needs a collective estimate to address the vacuum complement. For corresponding but distinct local/collective comparisons for a continuous-time Hamiltonian, see [Mihajlovic, §§25–26](https://arxiv.org/html/2611.11534v1).

## Exact two-slice coupling

Work first on the full spatial link Hilbert space before imposing gauge invariance. In temporal gauge the ordinary transfer kernel has the form
\[
 T(X,Y)=W(X)^{1/2} W(Y)^{1/2}\prod_e e^{\beta\,\operatorname{Re}(X_eY_e^{-1})}
\]
up to constants, where \(W\) is the spatial Wilson weight. The strictly positive compact kernel has a unique positive top vector \(\psi\) and eigenvalue \(\Lambda\). Simultaneous gauge transformations commute with \(T\); uniqueness makes \(\psi\) physical. The physical transfer is the restriction to the invariant subspace; working on the full space lets us use the displayed unaveraged positive kernel for physical vectors without requiring any temporal gauge choices in the final observable. The ground-state transform \(P\) is reversible for \(\pi(dX)=\psi(X)^2dX\). Adjacent stationary slices have joint measure
\[
 \Lambda^{-1}\psi(X)T(X,Y)\psi(Y)\,dX\,dY.
\]
For real \(f\), \(\mathcal D_P(f)=\langle f,(1-P)f\rangle_\pi=\frac12\mathbb E(f(X)-f(Y))^2\).

Fix a link \(e\) and the exterior \(X_{\hat e}=x\) of the first slice. Conditional on \(Y=y\) as well, the remaining \(X_e\) has the tilt
\[
 \nu_{x,y}(du)=
 \frac{e^{\beta\operatorname{Re}(u y_e^{-1})}\nu_{x,0}(du)}
      {\int e^{\beta\operatorname{Re}(v y_e^{-1})}\nu_{x,0}(dv)},
 \qquad
 \nu_{x,0}(du)\propto \psi(x,u)W(x,u)^{1/2}du .
\]
The base depends on the actual vacuum and exterior, but **not** on \(y\). The temporal factor lies in \([e^{-\beta},e^\beta]\), so \(\nu_{x,y}\ge\epsilon\,\nu_{x,0}\) with \(\epsilon=e^{-2\beta}\). There is no need to compare the vacuum to product Haar.

## Common-component variance, without paying the exponent twice

For fixed \(x\), write \(\nu_{x,y}=\epsilon\nu_{x,0}+(1-\epsilon)\nu_{x,y}^{\rm res}\), and let \(\mu_{\rm res}\) be the residual mixture over the actual conditional \(Y\) law. For \(g(u)=f(x,u)\), the conditional mean as a function of \(Y\) is a constant plus \(1-\epsilon\) times its residual mean. Hence
\[
 \operatorname{Var}_{Y|x}(\mathbb E[g\mid x,Y])
 \le(1-\epsilon)^2\operatorname{Var}_{\mu_{\rm res}}(g)
 \le(1-\epsilon)\operatorname{Var}(g\mid x).
\]
The last step is law of total variance for the common/residual mixture. It saves the extra \(e^{-2\beta}\) loss that would result from comparing each tilt pointwise to its mixture rather than exploiting joint variance. Therefore, averaging the complementary conditional variance and using the fixed value \(f(Y)\) as a possible predictor of \(f(X)\), one obtains
\[
 \mathcal D_P(f)\ge\tfrac12 e^{-2\beta}\,
       \|f-\mathbb E_\pi[f\mid X_{\hat e}]\|_{L^2(\pi)}^2 .
\]
The same argument conditions on the exterior of a set of \(k\) links and yields \(e^{-2k\beta}/2\) for that entire conditional variance. It does not treat the interacting vacuum variables in the set as independent. These inequalities extend from bounded functions by approximation and hold in particular for gauge-invariant \(f\).

At physical time spacing \(a\), the positive log-transfer energy satisfies \(a^{-1}(-\log P)\ge a^{-1}(1-P)\) in quadratic-form sense on the physical subspace. With \(\beta\sim B\log(1/a)\), \(B=11/(3\pi^2)\), the one-link coefficient is \(e^{-2\beta}/(2a)=a^{2B-1+o(1)}/2\), which grows rather than vanishes. In particular on the subspace with zero exterior conditional mean at a specified link, no physical low-energy sequence can live entirely in that subspace. More generally bounded-energy normalized vectors have one-link residual squared at most \(2a e^{2\beta}\) times their energy bound, uniformly in volume and link. This is an actual quantitative constraint on all low-energy states of the regulated transfer.

**What remains.** Engagement with each link can be individually tiny even when the vector is far from constant collectively. No sum of the one-link bounds can be taken with a harmless constant merely because each is valid, and the \(k\)-link price degrades with \(k\). A usable collective projection estimate (or control of the actual density-packet overlap with collective low states) is still missing. The bound does not establish a stress-visible or full gap. Three hundred seeded finite-channel tests checked the common-component variance step; the Wilson inference follows analytically from the exact temporal row.
