# Exact contact-noise subtraction leaves a Wilson staple-alignment observable

**2026-12-01. Actual conditional Wilson identity and a local weak-coupling expansion. No separated rate.**

The [fixed-smear high-zero-jet lower bound](2026-12-01-smoothed-high-jet-wilson-noise.md) was proved from conditional link fluctuations. Those fluctuations can be erased exactly at separated lags, but a measurable part remains. The following calculates it rather than treating the entire norm obstruction as a long-distance effect.

## Remove only the conditional contact piece

Let two real bounded packets use separated link stencils. Choose a set \(D\) of interior links in one or both packets, with no Wilson face containing two chosen links, and such that no packet on the opposite side uses any chosen link of this packet. On the periodic torus require this separation for both arcs. Let \(\mathcal G\) be all the other links. The actual conditional density on \(D\) is a product. Each packet may depend on several selected links on its side, but conditional on \(\mathcal G\) the two disjoint collections are independent. Hence
\[
 \operatorname{Cov}(F,G)=\operatorname{Cov}\bigl(\mathbb E[F\mid\mathcal G],
                                                  \mathbb E[G\mid\mathcal G]\bigr)
\]
exactly, together with unchanged one-point expectations. A reflection-matched and translated choice of link sets gives the same construction at each separated lag; one may use the identity separately for the three lags of a central curvature. If the selections depend on the particular lag or destroy matching, this covariance identity still applies individually but does not by itself create a common positive-transfer packet. The conditional covariance giving the coincident lower bound is absent from these identities.

## The surviving exact squared-defect source

For one chosen link write \(h_p=U\cdot q_p\) with each incident staple \(q_p\) a unit quaternion; the conditional heat bath is \(e^{\lambda n\cdot U}\) with \(\lambda=\beta|\sum q_p|\) and \(n\) its unit direction when nonzero. Let \(c_p=n\cdot q_p\), \(d_p=1-c_p\) and \(r_j(\lambda)=I_{j+1}(\lambda)/I_1(\lambda)\). The exact one-link [central character multipliers](2026-11-30-character-cutoff-transfer-spectrum.md) act on translated characters too by conjugation or matrix orthogonality. With \(\chi_1(h)=2h\), \(\chi_2(h)=4h^2-1\), this gives
\[
 \mathbb E[h_p\mid\mathcal G]=r_1 c_p,\qquad
 \mathbb E[h_p^2\mid\mathcal G]=\tfrac14+r_2(c_p^2-\tfrac14).
\]
Thus a selected-face squared defect is replaced exactly by
\[
 \mathbb E[(1-h_p)^2\mid\mathcal G]
 =\bigl(\tfrac54-2r_1+\tfrac34r_2\bigr)
       +2(r_1-r_2)d_p+r_2d_p^2 .
\]
At \(\lambda=0\) use \(r_1=r_2=0\) and the value \(5/4\); the expression is continuous without choosing a direction there. This influence is only on the exterior staples neighboring the removed link. Unselected-face terms are unchanged. The constant-in-\(d_p\) term still depends on the exterior via \(\lambda\); it is not a field-independent constant.

In the regime with \(\sigma=\lambda/\beta\) bounded away from zero and \(y_p=2\beta d_p\) bounded, the fixed-order [Bessel expansion](https://dlmf.nist.gov/10.40) gives \(r_1=1-3/(2\lambda)+3/(8\lambda^2)+O(\lambda^{-3})\), \(r_2=1-4/\lambda+6/\lambda^2+O(\lambda^{-3})\). Hence uniformly on this local range
\[
 \beta^2\mathbb E[(1-h_p)^2\mid\mathcal G]
   =\frac{15}{4\sigma^2}+\frac{5 y_p}{2\sigma}+\frac{y_p^2}{4}+O(\beta^{-1}).
\]
It agrees with the noncentral Gaussian squared-energy mean, but was obtained from a genuine Wilson heat bath. In particular the conditional projection, although removing the variance that drove the coincident counterexample, still contains signed source-dependent **linear alignment** and quadratic alignment terms of the original weak-coupling scale. Dropping them or treating the exterior-dependent \(r_j\)'s as constants needs a separate estimated subtraction. No estimate of their separated response is supplied by this identity.

Forty independent spherical quadratures of the exact conditional squared defect across eight strengths and five relative orientations matched the Bessel-character formula to \(1.1\times10^{-14}\) in absolute error. The covariance equality and conditional formulas are exact. No continuum identification of the chosen pinned section with this clover test, nor a mass gap.
