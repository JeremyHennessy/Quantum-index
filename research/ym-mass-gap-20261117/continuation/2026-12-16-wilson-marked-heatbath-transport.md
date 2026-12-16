# Original marked Wilson heatbath: quadratic transport with separate axial and transverse rates

December 16 UTC · Track A C/D1 · original finite-regulator compact SU(2) Wilson law. Improves [aligned Hellinger](2026-12-16-wilson-adaptive-staple-alignment.md) and preserves the [native signed prediction](2026-12-16-wilson-signed-staple-prediction.md). This is an actual conditional transport estimate and an independent squared-error budget for an entire face-separated block, not an exterior mixing hypothesis.

## 1. Exact quantile transport and analytic rates

Conditional on the complement of a free link, the normalized Wilson heatbath is \(e^{\kappa \widehat c\cdot x}/Z(\kappa)\) in quaternion coordinates, \(\kappa=|c|\). Write \(z=1-\widehat c\cdot x\) and \(r(z)=\sqrt{z(2-z)}\); conditionally on \(z\) the transverse direction is uniform on \(S^2\) independently. The density of \(z\) on \((0,2)\) is \(f_\kappa(z)\propto e^{-\kappa z}\sqrt{z(2-z)}\). Use the *same* uniform quantile to generate \(z_\kappa,z_{\kappa'}\). With \(\mu_\kappa=\mathbb E z_\kappa\), differentiating the CDF at fixed quantile gives velocity \(\partial_\kappa z_\kappa=-\tau_\kappa(z_\kappa)\), where
\[
 \tau_\kappa(z) f_\kappa(z)=\int_0^z(\mu_\kappa-t) f_\kappa(t)\,dt.
\]
This is the ordinary one-dimensional Stein kernel (see [Saumard, §2](https://arxiv.org/abs/1804.03926)); the following two-endpoint estimate uses the actual SU(2) Haar factor.

Taking the derivative of \(z f_\kappa(z)\) gives \([3/2-\kappa z-g(z)]f_\kappa(z)\) with \(g(z)=z/[2(2-z)]\). Both boundary terms vanish and \(g\) is integrable under \(f_\kappa\), so \(3/2-\kappa\mu_\kappa=\mathbb E g\). Integrating the derivative from zero to \(z\), the additional term \(\int_0^z(\mathbb E g-g)f_\kappa\) is nonnegative by monotonicity of \(g\); hence \(0\le\tau_\kappa(z)\le z/\kappa\) for \(\kappa>0\). For \(z\le1,\kappa\le1\), the left-integral density ratio is bounded by \(e\sqrt2\) for \(0<t\le z\), so \(\tau_\kappa(z)\le C z\). For \(z\ge1\) the density is nonincreasing for every \(\kappa\ge0\); the equivalent tail formula \(\int_z^2(t-\mu_\kappa)f_\kappa(t)dt/f_\kappa(z)\) gives \(\tau_\kappa(z)\le2(2-z)\). Together these imply the all-z bound \(Cz/(1+\kappa)\), and separately the sharper upper endpoint bound \(2(2-z)\).

The density gives \(\mathbb E z^j\le C_j/(1+\kappa)^j\) by the small-\(z\) denominator and Gamma numerator (as in the preceding heatbath bound). Thus \(\|\partial_\kappa z_\kappa\|_2\le C(1+\kappa)^{-2}\). For the transverse magnitude, \((r')^2=(1-z)^2/[z(2-z)]\). On \(z\le1\), \((r'\tau)^2\le C z/(1+\kappa)^2\); on \(z\ge1\), the upper endpoint bound gives \((r'\tau)^2\le 4(2-z)/z\le4\), and the latter region has probability at most \(\mathbb E z^3\). Hence \(\|\partial_\kappa r(z_\kappa)\|_2\le C(1+\kappa)^{-3/2}\). Integrate these speeds in the common quantile space using Minkowski:
\[
 \|z_\kappa-z_{\kappa'}\|_2\le C\,d/(1+k)^2,\qquad
 \|r(z_\kappa)-r(z_{\kappa'})\|_2\le C\,d/(1+k)^{3/2},\quad
 d=|\kappa-\kappa'|,\; k=\min(\kappa,\kappa').
\]
The corresponding squared costs are **quadratic** in the mismatch, not square roots of a total-variation error. Neither rate can improve uniformly for \(\kappa'=2\kappa\to\infty\): \(\kappa z_\kappa\) converges in fixed moments to Gamma\((3/2,1)\) by the explicit density and dominated convergence. The axial means differ by order \(\kappa^{-1}\); the transverse root second moments differ by order \(\kappa^{-1/2}\) (also for any single unit transverse projection, since its direction has second moment \(1/3\)). Such differences lower-bound the transport under every coupling.

## 2. Keep the original signed observable, including the deterministic difference

For a fixed signed incident plaquette mark \(M_b\), use the notation \(B,v\) and signed deficit of the preceding result. In a measurable orthonormal frame with first axis \(\widehat c\), let \(a=v\cdot\widehat c,\ u=v_\perp\) as a vector in \(\mathbb R^3\), and \(\delta=B-a\). At \(\kappa=0\) choose an arbitrary measurable axis; the link remains Haar, so the decomposition still gives its exact true observable. Then
\[
 M_b=\delta+a z-r(z)u\cdot \Theta,\qquad \Theta\sim\mathrm{Unif}(S^2).
\]
For any two actual exteriors choose same quantile and same \(\Theta\) in their frames. This is literally a coupling of the two conditional laws of the unmodified observables, not an assumption that their physical meanings agree after a rotation. By Minkowski or axial/transverse orthogonality, the difference of the **mean-centered** marks in this coupling has \(L^2\) norm bounded by
\[
 C\left[\frac{|a-a'|}{1+k}+
 \frac{\|u-u'\|}{(1+k)^{1/2}}+
 d\left(\frac{|a'|}{(1+k)^2}
 +\frac{\|u'\|}{(1+k)^{3/2}}\right)\right].
\]
Centering factors are orthogonal projections in the coupling space (no factor of two required for their \(L^2\) norms). The transverse geometry remains present: for fixed \(\lambda=\max|b_i|/w_i\), \(\|u\|^2\le 2\lambda^2 W\Delta\), by weighted Cauchy–Schwarz and \(1-(s_i\cdot\widehat c)^2\le 2(1-s_i\cdot\widehat c)\). Frames may align the two transverse vectors for one scalar comparison; one cannot separately align multiple marked directions simultaneously without verifying their Gram geometry. The deterministic mean difference is **exactly**
\[
 d_b=\delta-\delta'+a\mu_\kappa-a'\mu_{\kappa'},
\]
regardless of frame choice. It can be nonzero at \(d=0\), as the actual six-staple sign switch demonstrates. Dropping it would change the physical source.

## 3. A dense separated-block error budget, and the term that does not tensorize

For two specified complements, if no two free links of the block share a plaquette, use independent copies of this coupling for all free links. For a signed sum of distinct incident source terms, assign each term to its only free link and keep exterior-only source values (their difference \(d_{\mathrm{ext}}\) is deterministic conditional on the pair). The squared discrepancy of the full native sum is **exactly**
\[
 \left|d_{\mathrm{ext}}+\sum_e d_{b,e}\right|^2
 +\sum_e\mathbb E\big|\widetilde M_{b,e}-\widetilde M'_{b,e}\big|^2.
\]
Indeed centered differences are independent conditional on the complement pair; the mean differences are not centered around a random exterior law. Thus the fluctuation error adds in quadrature even for dense simultaneous changes on such a block and includes every original signed weight, while coherent exterior means have a separate explicit square. For an arbitrary joint law of real exteriors and any nonnegative measurable weight on it, integrate this identity and its conditional upper bound; cancellation or decorrelation is only valid if proved for the actual first term. No bound requires that each ancestral variable is small, and replacing expected source weighting by an unweighted exceptional probability is not justified.

Two controls isolate the limit. The same-radius sign-switch exteriors give a nonzero first term even when the radial heatbath cost is zero. A shared Bernoulli exterior selecting the same admissible sign at all block sites versus the opposite sign in the second sample gives squared coherent error of order the block size squared, not its size; this tests the implication from conditional product structure, and is **not** a claim about the probability of that collective field in the periodic Wilson law. Different shapes of massless and logarithmically softened gapless exteriors and hidden states are still compatible with the local estimate. Neither this comparison nor its sharp radial rates bound actual signed exterior covariance at fixed physical separation, the complete kinetic-plus-magnetic normalization through blocking, or the inverse-\(5/2\) moment. Next target the correlated mean term in the real original-period law; do not optimize the conditional fluctuation estimate in isolation.

[Independent numerical fixture](verify-wilson-marked-heatbath-transport-2026-12-16.mjs): 148,814 computed Stein-kernel point checks, 66 quantile-pair comparisons across 67,584 points, and 175 exact finite tensorization controls. The estimate, constants up to universal factors, and endpoint arguments are analytic and do not rely on quadrature.
