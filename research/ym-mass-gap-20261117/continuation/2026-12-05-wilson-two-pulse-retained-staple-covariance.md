# A nonzero neutral seam covariance survives deleting both local temporal baths

December 5, 2026 UTC · Track A C/D1 · base cdd43440e7b2b6d62473867d58f60f4fe7f55034. In the [adjacent full Wilson pulse geometry](2026-12-05-wilson-adjacent-pulse-thermal-scalar-covariance.md), the two direct thermal plaquette values have nonzero covariance. This batch proves that a literal covariance survives even for **retained** scalars that do not use the two marked temporal links. The proof uses the actual interacting side actions and the original period. The supports are still adjacent on the physical scale; this is not an estimate on the fully active interface.

## Actual thermal scalar left in a side exterior

Use the unmodified mirror-side law from the two-pulse proof. Each marked temporal plaquette contains a chosen side temporal link with d≥2 actual incident staples; require nonaliasing geometry and an alternate retained staple with a private spatial link (as in the ordinary compatible side boundary). Rotate the marked target to 1. Let S be the sum of the d unit staples in this frame, x the marked thermal deficit, and
\[
 \ell=\beta(|S|-\operatorname{Re}S).
\]
The statistic \(\ell\) is measurable off the chosen temporal link. The [actual damped boundary estimates](2026-12-05-wilson-damped-boundary-staple-response.md) give all fixed moments of x and \(\ell\), uniformly in the side volume. Those estimates identify conditional means and demonstrate a prescribed coherent exterior, but do not establish the joint covariance of the two retained exterior observables.

Here is nonconcentration under the true side law. Choose the private alternate spatial link Y, appearing only in that alternate target V among the chosen temporal link's staples and not in the reference frame. Conditional on all other links, including the marked temporal link U, V is a Haar isometry of Y. Its conditional Haar density is bounded by \(C\beta^{3/2}\); this follows from its one-link tilt at parameter ≤6β and the normalizing cap estimate of the [full active pattern proof](2026-12-05-wilson-full-seam-conditional-pattern.md).

Let the good event be that all d unit targets are within chord \(R/\sqrt\beta\) of 1. Its complement has probability at most \(C e^{-cR^2}\) by the triangle inequality through the actually drawn U and the uniform exponential bounds on original temporal deficits. On this event for fixed large R and \(\beta\) sufficiently large, use the positive-real chart and \(v=\sqrt\beta\,\operatorname{Im}V\). The conditional density in v is at most C on the cap by the Haar Jacobian, and
\[
 \ell=\frac{\beta|\operatorname{Im}S|^2}{|S|+\operatorname{Re}S}
      =\frac{|v+w|^2}{2d}+O_R(\beta^{-1}),
 \qquad w=\sqrt\beta\,\operatorname{Im}(S-V).
\]
The chart fixes w given all other links. On the cap the v and w ranges are bounded; a three-dimensional shell of fixed squared-radius interval length h has volume \(O_R(h)\), uniformly in its center. Therefore for every interval I of length h,
\[
 \Pr(\ell\in I)\le C e^{-cR^2}+C_R(h+\beta^{-1}).
\]
This restricts the integration to the good event and adds the bad probability; it does not condition on a good event depending on Y before using the conditional density.

Put \(s=1/4\), \(Z_s=\mathbb E e^{-sx}\), and let \(\mu_s\) be the side law tilted by \(e^{-sx}/Z_s\). Jensen and the exact \(\mathbb E x\le3/2\) give \(Z_s\ge e^{-3/8}\). Choose R, then h small, then \(\beta\) large so the uniform interval probability in \(\mu_s\) is ≤1/2. Two independent copies then differ in \(\ell\) by at least h/2 with probability ≥1/2, proving \(\operatorname{Var}_{\mu_s}(\ell)\ge c>0\).

## Retained covariance in the actual coupled law

For the exterior of the chosen temporal link let \(M=\mathbb E[e^{-sx}\mid\mathcal E]\) and \(B=\mathbb E[xe^{-sx}\mid\mathcal E]\). The original damped feature estimates give
\[
 B-M(\alpha+\gamma\ell)=O_{L^2}(\beta^{-1}),\qquad
 \alpha=\frac{3}{2(d+s)},\quad \gamma=\frac{d}{(d+s)^2}>0.
\]
To obtain this error combine their \(L^4\) estimates with the uniform \(L^4\) bound on \(\ell\); no division by a small conditional M is needed. Pair against \(\ell-\mathbb E_{\mu_s}\ell\), then divide only by \(Z_s\). This yields
\[
 \operatorname{Cov}_{\mu_s}(\ell,x)
   =\gamma\operatorname{Var}_{\mu_s}(\ell)+O(\beta^{-1})\ge c'.
\]

The opened compact radial tilt \(K_\beta(x,y)\) lies between zero and one and converges uniformly on compacts to
\[
 K(x,y)=\sum_{i\ge0} a_i x^i y^i e^{-s(x+y)},\qquad
 a_i=\frac{1}{4^i(2i+1)!},
\]
by the [compact radial limit](2026-12-05-wilson-adjacent-pulse-thermal-scalar-covariance.md) and the [hyperbolic series](https://dlmf.nist.gov/4.33). First apply this limiting kernel to the **current** actual unmodified side laws, not to an assumed limiting distribution of the exteriors. For identical mirror inputs, the connected covariance of \(\ell_L,\ell_R\) is the Gram determinant of the two feature vectors for 1 and \(\ell\), divided by the square of the tilted normalization Z. Keeping only the first two features gives
\[
 \operatorname{Cov}_{K}(\ell_L,\ell_R)
 \ge \frac{Z_s^4}{24\,Z^2}\,
       \operatorname{Cov}_{\mu_s}(\ell,x)^2\ge c''>0.
\]
The omitted terms are squares. Expansion is legitimate for these nonnegative marks by monotone convergence and the uniform moments; \(K\le1\) and \(Z\) is uniformly bounded below by the compact core. Compact convergence \(K_\beta\to K\) and uniform moments of x and \(\ell\) transfer all four normalized terms with \(o(1)\) error uniformly in side volume (truncate x,y and apply Hölder to the remaining tails). The true original-period relative density bound changes covariance by \(O(\eta)\) using the same product-law norms and bounded inverse normalizer. Thus for large β and sufficiently small η, \(\operatorname{Cov}_{\mathrm{actual}}(\ell_L,\ell_R)\ge c_*>0\).

Both observables omit the chosen temporal link on their own side, so the covariance survives projecting out those two local baths. This neither deletes all retained local innovations nor establishes long-range coherence. It is compatible with strict single-seam contraction and with gapless comparators. The exact untreated obligation is a source-weighted upper bound on broad retained modes at nonzero physical separation, including cancellations in the complete signed normalized trace. A local covariance lower bound cannot pay its inverse moment.

Separate internal review checked the private-link geometry, the conditional shell estimate, the tilted pairing and the covariance transfer. [Numerical diagnostics](verify-wilson-two-pulse-retained-staple-covariance.mjs): 8,000 quaternion cap cases, 1,200 shell inequalities and 550 Gram checks. These are not production claims, peer review, or a physical mass-gap result.
