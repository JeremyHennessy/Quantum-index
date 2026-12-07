# Nonlinear compact endpoint interactions: a signed covariance bound and loss of a calibrated cancellation

December 7 UTC · Track A C/D1. On the adjacent-path compact Wilson vacuum strip, physically change the weights on the two measured faces by a gauge-invariant quartic penalty. The complete covariance of the literal action marks remains of order \(h^{-4}\) in the ordered limit, with an explicit coefficient after the change of law. However the previously compensated bounded marks **reacquire** an \(h^{-4}\) term even under arbitrarily small fixed positive penalties at both faces. The dynamically perturbed measure at the two endpoints is non-Gaussian in the chart; the proof does not split it into independent conditional residuals.

## Genuine compact change of measure

Keep the [compact strip and rooted marks](2026-12-07-acoustic-spatial-exterior-covariance-cancellation.md), \(F_i=\beta(1-\operatorname{Re}U_i)\). At one time slice insert
\[
w_i(F_i) w_j(F_j),\qquad w_\ell(y)=e^{-\eta_\ell y^2},\quad 0\le\eta_\ell\le M.
\]
This is an explicit modification of the action at those faces, not a change in the readout or a bulk Wilson price. It is gauge invariant and the weights are between zero and one. The vacuum Markov measure for the surrounding unmodified strip defines the original distribution at this slice; the actual insertion defines the new distribution after division by its partition factor. For every fixed h the weighted compact ground chart converges for this bounded change of measure and for the action observations by uniform moments and positivity of the limiting normalization. In the chart \(F_\ell=|X_\ell|^2/2\); the added quartic penalty makes the reweighted two-site measure non-Gaussian when a penalty is positive. The rest of the strip has not been claimed stable under nonlinear changes.

## Source-relative bound in the reweighted, correlated law

Let \(u_i,u_j\) be the original marginal single-color variances, \(\rho=c/\sqrt{u_i u_j}\) their original color correlation, and \(H_i=(|X_i|^2-3u_i)/(\sqrt6\,u_i)\). For radial functions in the two variables, the degree-two component of the Gaussian cross expectation is rank one, with normalized state \(H_i,H_j\). This follows by the three-color Mehler Hermite expansion: degree one is odd; degree two invariant under rotations is spanned by the centered squared radius. The same-color alignment of the frames makes the transported coefficient \(\rho^2\). All odd degrees are absent. For radial \(a_i,a_j\) with finite Gaussian \(L^2\) norms, the remainder is bounded by \(|\rho|^4\|a_i\|_2\|a_j\|_2\) by Cauchy–Schwarz on degrees at least four. Thus this is a bound for the **complete** radial pairing, not just a low-mode sample.

Write \(\nu_\ell\) for the individual tilted marginal law obtained by applying \(w_\ell\) at zero cross correlation. Its normalizer is uniformly bounded below for \(u_\ell\) in a compact positive interval, \(0\le\eta_\ell\le M\), by restricting to a common bounded-radius set. Apply the preceding pairing estimate to the four combinations \(w_i,w_i f_i\) against \(w_j,w_j f_j\) and form the exactly normalized connected determinant. The order-\(\rho^2\) terms containing one marginal mean cancel. For bounded radial \(f_\ell\), or literal \(f_\ell=F_\ell\), this gives
\[
\operatorname{Cov}_{\text{tilted}}(f_i,f_j)
=\rho^2\,\operatorname{Cov}_{\nu_i}(f_i,H_i)
           \operatorname{Cov}_{\nu_j}(f_j,H_j)+O_M(\rho^4),
\]
with a uniform error for these source classes and variance intervals. In particular for the literal \(F_\ell\) each coefficient is \(\sqrt{2/3}\operatorname{Var}_{\nu_\ell}(F_\ell)/u_\ell>0\), bounded away from zero under bounded tilts by continuity and full support. With \(|c|\asymp h^{-2}\) from the natural exterior calculation, this yields the advertised \(h^{-4}\) under an actual nonlinear compact deformation after the ordered limit. No conditional independence assumption of the tilted pair entered.

## A concrete calibration obstruction

Now keep, as an unchanged readout, the [previously compensated](2026-12-07-bounded-wilson-quartic-anchor-exterior.md) \(f(F)=e^{-F}+a e^{-2F}\), where a was chosen to make \(\operatorname{Cov}_{\eta=0}(f,F)=0\) at the actual reference variance u. Let \(\alpha=3/2\), \(r_1=(1+u)^{-1}\), \(r_2=(1+2u)^{-1}\), \(D=r_1^\alpha(1-r_1)>0\). The calibration implies \(a r_2^\alpha(1-r_2)=-D\). The derivative at \(\eta=0\) of \(\operatorname{Cov}_{\nu_\eta}(f,F)\) is minus the joint centered third moment of \(f,F,F^2\). Because the reference \(f,F\) covariance vanishes, this is \(-\operatorname{Cov}_0(f,F^3-\alpha u F^2)\). Using the Gamma law of F and \(E[e^{-tF}F^m]=(1+tu)^{-\alpha}(\alpha)_m(u/(1+tu))^m\), the derivative is exactly
\[
 D(r_1-r_2)(\alpha)_2 u^3[(\alpha+2)(1+r_1+r_2)-\alpha]>0.
\]
For clarity the second and third unnormalized moment differences are proportional to \(-D(r_1-r_2)\) and \(-D(r_1-r_2)(1+r_1+r_2)\), respectively. The remaining Taylor error is \(O(\eta^2)\) by polynomial moments for nonnegative \(\eta\). This restores both degree-two overlaps at first order in the true local interactions, uniformly over the reference variance interval for small tilts. When both penalties are fixed small and positive the ambient leading term is of order \(\eta_i\eta_j h^{-4}\), dominating the old \(h^{-8}\) scale. One unchanged anchor would still remove that particular degree-two **product**; no claim of a universal effect from a one-sided change.

## Checks and boundary

Independent radial integration under the actual quartically tilted two-site Gaussian chart uses the angular factor \(\sinh(t)/t\), not the Hermite expansion, and checks positivity, the covariance coefficient and the calibration derivative (444 checks). The analytic weighted determinant and Gamma calculation prove the claim without numerical fit. This pays a signed combined estimate under a narrowly controlled genuine interaction change, but not an ambient multiscale change, the full normalized stress trace, historical same-period soft transitions, or the first physical inverse moment. Ordered compact transfer is only for fixed width; massless comparisons can share this obstruction. A next step must control a spatially extended or typical interacting exterior rather than optimizing endpoint calibrations.

[Independent quadrature fixture](verify-nonlinear-compact-endpoint-tilt-source.mjs).
