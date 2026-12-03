# A singlet sheet survives exact gauge averaging on the elementary Wilson cube

2026-12-02 UTC. Actual SU(2) Gibbs law on the full open elementary three-dimensional lattice cube, with all six face interactions. This is a static compact diagnostic about gauge symmetry, not the earlier vacuum transfer test, not a growing box, and not a continuum Wilson bound.

## Independent face coordinates and one closed-surface factor

Gauge-fix the four vertical links and three consecutive bottom links of the cube to one. They form a spanning tree. Product Haar leaves the remaining bottom link B and the four top edge variables T_i independent Haar, with a common cyclic orientation from i=1 through 4. Write \(B_i=1\) for i=1,2,3 and \(B_4=B\). Choose the consistently oriented bottom W₀=B⁻¹ and side variables \(V_i=B_iT_i^{-1}\), using the fixed vertical gauges. Conditional on B the transformation on each T_i preserves Haar; thus \(W_0,V_1,\ldots,V_4\) are exactly five independent Haar face coordinates in the reference measure. The top product satisfies
\[
 W_{\mathrm{top}}=T_1T_2T_3T_4=(W_0V_4V_3V_2V_1)^{-1}.
\]
All face traces in the Gibbs weight are kept. In these coordinates any product of six characters integrates to zero unless all representation indices agree; when the common index is j, the integral is \(d_j^{-4}\), \(d_j=j+1\). This follows by four applications of character convolution \(\int\chi_j(U)\chi_k(U^{-1}V)dU=\delta_{jk}\chi_j(V)/d_j\) and the last character orthogonality integral. It is the ordinary sphere character calculation in this explicit cellulation (compare [Rusakov's sphere partition-function calculation](https://doi.org/10.1142/S0217732390000780) for broader context). No novelty is asserted for the character identity itself.

For the half-trace \(w(U)=\frac12\operatorname{Tr}U\), expand \(e^{\beta w}=\sum_{j\ge0} c_j(\beta)\chi_j(U)\), where \(c_j(\beta)=2d_j I_{j+1}(\beta)/\beta\) by SU(2) Haar radial integration. Set \(r_j=c_j/(d_jc_0)=I_{j+1}/I_1\), \(r_0=1\). At strictly positive face couplings \(\boldsymbol\beta\), the normalized cube partition function is exactly
\[
 \frac{Z(\boldsymbol\beta)}{\prod_f c_0(\beta_f)}
   =\sum_{j\ge0}d_j^2\prod_f r_j(\beta_f).
\]
The series and the differentiated series converge uniformly on compact intervals of positive couplings by the factorial Bessel bounds. The common representation is a single *already gauge-invariant closed sheet*, not an open charged line between the faces.

## Nonzero opposite-face covariance for arbitrary positive couplings

Let \(P_j\) be the probability on j from these positive normalized weights, and \(L_j(b)=\partial_b\log r_j(b)\). For distinct faces a,b the actual normalized plaquette covariance satisfies
\[
 \operatorname{Cov}_{\boldsymbol\beta}(w_a,w_b)
    =\partial_{\beta_a}\partial_{\beta_b}\log Z
    =\operatorname{Cov}_{P}\big(L_j(\beta_a),L_j(\beta_b)\big).
\]
No separate one-face product is left unnormalized. If \(\beta_a=\beta_b\), the right side is a strict variance, since \(L_0=0\) and \(L_1>0\): \(r_1\) is the tilted mean of w and \(r_1'\) its strictly positive tilted variance.

More generally the scores increase strictly in j for all positive couplings. To check this, set \(Y_\nu=I_\nu'/I_\nu\). The modified Bessel equation gives \(Y_\nu'=1+\nu^2/b^2-Y_\nu/b-Y_\nu^2\). For \(\nu>\mu\ge1\), the difference obeys a linear equation with positive forcing \((\nu^2-\mu^2)/b^2\) and is initially positive by \(Y_\nu\sim\nu/b\). It stays strictly positive, so \(L_j=Y_{j+1}-Y_1\) increases in j. The pairwise formula for covariance now gives a positive lower term \(P_0P_1L_1(\beta_a)L_1(\beta_b)\), even when the two couplings differ.

In particular keep the two opposite face couplings fixed and put a common small \(u>0\) on the four side faces. Since \(r_1(u)=u/4+O(u^3)\), higher j start at \(u^{4j}\) and the denominator is \(1+O(u^4)\),
\[
 \operatorname{Cov}(w_a,w_b)
   =4 r_1'(\beta_a) r_1'(\beta_b)\,(u/4)^4+O(u^6).
\]
The leading term is linear in the *whole* side-sheet amplitude \(r_1(u)^4\), not linear in a side coupling or in a single fundamental link. A putative symmetry rule which squares every already-neutral connected activity therefore cannot hold just from gauge singletness. This does not test a two-elementary-color-connector bound on the actual 4D calibrated stopped source.

## Weak-coupling check with all six couplings equal

For \(\beta\to\infty\), the exact face chart above makes the flat maximum unique. Set the first five face logarithms to \(X_i/\sqrt\beta\) using the unit SU(2) quaternion angle; the sixth logarithm linearizes to \(-\sum_{i=1}^5 X_i/\sqrt\beta\). The leading action is \(\frac12\sum_{i=1}^6 |X_i|^2\) on \(\sum_i X_i=0\), since \(w(\exp X)=\cos|X|\). Outside a fixed small neighborhood of the identity one of the five independent face defects costs a fixed positive action; inside, those same five defects bound \(c\sum|X_i|^2\) after rescaling. Laplace convergence therefore holds for joint polynomial moments of the rescaled defects \(\beta(1-w_i)\), not merely in distribution. The limiting \(X_i\)'s have covariance in color coordinates
\[
 \mathbb E(X_i^aX_j^b)=\delta_{ab}(\delta_{ij}-1/6).
\]
Since the defect limits are \(|X_i|^2/2\), Wick pairing gives, for any distinct faces,
\[
 \lim_{\beta\to\infty}\beta^2\operatorname{Cov}(w_i,w_j)=\frac1{24},
 \qquad
 \lim_{\beta\to\infty}\beta^2\operatorname{Var}(w_i)=\frac{25}{24},
 \qquad
 \lim_{\beta\to\infty}\operatorname{Corr}(w_i,w_j)=\frac1{25}.
\]
The same signs for w and its defect follow because covariance multiplies both changes by −1. The [character-sum fixture](2026-12-02-wilson-cube-neutral-sheet-fixture.mjs) is a numerical cross-check: for equal β=100, 250, 400 the scaled covariances are 0.0419121, 0.0417643 and 0.0417276, approaching 1/24. The unequal endpoint small-side check tends to its positive predicted coefficient. These are tests, not rigorous numerical enclosures; the analytic limits and the fixed-coupling strict sign were checked separately.

## Consequence for the stopped-coarse question

This genuine small Wilson law shows a scalar correlation in a common representation weight after integrating all the gauge directions. A blanket symmetry-only argument that discards a singly counted, already-neutral spanning sheet loses a real term, even at weak coupling. The common j is an exact character-sum variable here, not a claim that it is a variable of the pinned RG block. The unit cube shrinks in physical units, and this law is neither the pinned 4D law nor the propagated renormalized trace marker. The next meaningful bound must exploit how neutral sheets themselves are priced or canceled at large physical separation, or show that the *specific reduced trace* is orthogonal to that scalar channel. No long-distance rate or mass gap follows from this finite control.
