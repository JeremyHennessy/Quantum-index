# The fixed-twisted-torus Haar expansion cannot be continued termwise at logarithmic coupling

December 10, 2026 UTC · Track A B/C/D1 and limited manuscript prior-art comparison · base a2a68af174f2fd430db0df19af78de84a3ab1922.

**Result.** A fresh primary result supplies a serious model of interacting neutral binding but not a shortcut to the native stress estimate. In the actual gauge-fixed **twisted compact Wilson** expansion of Misumi, the sum of the magnitudes of the exact isolated cutoff and Haar log-partition coefficients at a single base-edge block tends to one along β comparable to log N, for **any** whole-block cutoff radius. Even after subtracting any fixed number of local terms of the log-Haar power series and keeping a Gaussian reference with uniformly bounded single-block precision, the same obstruction holds for the residual Haar factor. This is a statement about absolute perturbative smallness in this expansion, not about its normalized interacting correlations or the existence of a gap.

## 1. The outside result and the exact transfer question

[Misumi, arXiv:2612.00849v1](https://arxiv.org/pdf/2612.00849v1#page=9), Theorems 1–5 and Proposition 1, treats the SU(2) Wilson theory on an open base exhausting two infinite directions, with two compact directions of **fixed** lattice side N and one unit of magnetic 't Hooft flux. The preprint reports a proof of a gapped vacuum and a genuinely interacting center-neutral pole below an interacting two-torelon threshold, with magnetic plaquette overlap. The reference line mass \(2\operatorname{arsinh}(\sin(\pi/(2N)))\) is present before interactions. Proposition 1 and §VI use the cancellation of reducible pair propagation and count extra covariance crossings to gain analyticity past the threshold. This is useful guidance: the neutral interaction has to be controlled after removing **actual repeated propagation**, not by declaring each magnetic transition positive.

The bound is not for our untwisted original-period transfer or our literal normalized signed scalar. As explicitly discussed in [§III C](https://arxiv.org/pdf/2612.00849v1#page=13), fixed physical \(L=aN\) requires a growing N and logarithmic coupling; the proof bounds are not uniform in N. Formally \(N\omega_0\to\pi\), so the reference kinematic threshold itself scales as \(\pi/L\) in physical units and disappears if one only decompactifies that reference. It says nothing by itself about an interacting threshold after decompactification. In the untwisted geometry, even classical global coercivity about the identity flat orbit fails: choose every direction-3 link equal to \(\exp(i\theta\sigma_1/N)\) and the rest identity. Every plaquette is flat but the compact Wilson holonomy has trace \(2\cos\theta\), not generally the identity trace. This is not gauge-removable by periodic site transformations. Neither the absence of a trivial center-character coordinate in the twisted chart nor a vacuum pole excludes small original-period excited-to-excited frequencies.

## 2. A uniform *lower* covariance bound for one exact edge block

Use the variables and Wilson normalization of [§§II, IV and V A](https://arxiv.org/pdf/2612.00849v1#page=16), Eqs. (2), (29), (43) and (44). Fix an actual base edge e. Its \(N^2\) lifted links have one common sign removed and \(d=3N^2\) unrestricted infinitesimal principal-log coordinates near the flat origin. Set \(\Phi=\sqrt{\beta}\,q\) and use the preprint's Gaussian reference, precision \(K\), covariance \(C=K^{-1}\). Both compact-slice frames are fixed while varying this block; other chart coordinates are unchanged. At the flat point the variation therefore changes only the lifted links above e. After the center sum, the reference \(K\) is exactly the Hessian from the original unscaled flat-branch plaquette action in these coordinates, not the Hessian with an N-dependent small eigenvalue substituted for every direction (Eq. (43), identification immediately following (44)).

Hold other coordinate blocks fixed and vary the edge with direction \(v=(v_y)\). Each incident oriented plaquette has absolute trace second derivative at most \((\sum_{y:\,\mathrm{link}(e,y)\in p}|v_y|)^2\), by product differentiation and unit operator norms. This includes seam conjugations, inverse orientations and the sign in the signed trace. The point is a minimum. At most four varied links contribute to one plaquette and each varied link occurs in at most six plaquettes in the four-dimensional geometry, with fewer at a base boundary. Hence, writing \(K_{ee}\) for the principal block, \(0<K_{ee}\preceq24I\), uniformly in N and base volume. The full \(K>0\) at each finite N by the chosen twisted chart. Its Schur complement gives
\[
 C_{ee}=(K_{ee}-K_{e\bar e}K_{\bar e\bar e}^{-1}K_{\bar e e})^{-1}
 \succeq K_{ee}^{-1}\succeq 24^{-1}I_d .
\]
This is a lower bound, not a mixing or an inverse upper bound. It uses the actual local Wilson Hessian, including the base magnetic plaquettes, and retains all correlations with the rest of the Gaussian. No uniform bound on the Hessian in the compact-site chart is required.

## 3. The exact cutoff/Haar singletons do not become a small perturbation

Use the exact normalized Haar factor \(J_e\), extended by zero outside its principal-log and positive-average-trace domain. The constant factor from the sign quotient cancels in the ratio to the edge density at the origin. In the domain [Appendix A, (A3)](https://arxiv.org/pdf/2612.00849v1#page=52) gives
\[
 J_e(\Phi)=\prod_y\left[\frac{\sin(|\Phi_y|/\sqrt{\beta})}{|\Phi_y|/\sqrt{\beta}}\right]^2,\qquad 0\le J_e\le1 .
\]
Take **any** cutoff \(0\le\chi_e\le1\) measurable in this block; in the source expansion it is the indicator of the prescribed norm ball. The singleton coefficients of the separately marked logarithm of the normalized partition function at all label variables zero are the Gaussian expectations of \(\chi_e-1\) and \(\chi_e(J_e-1)\). This follows directly by differentiating the exact labeled selection sum (Eqs. (49), (51)); the empty selection is one and each singleton is permitted. No assumption about a sign of the other connected coefficients is used. The two numbers are nonpositive and their absolute sum is exactly \(1-\mathbb E_C[\chi_e J_e]\).

Euler's [sine product](https://dlmf.nist.gov/4.22.E1) and \(-\log(1-u)\ge u\) give \((\sin t/t)^2\le e^{-t^2/3}\) on \(0\le t<\pi\). Integrating this Gaussian bound yields
\[
 1-\mathbb E_C[\chi_e J_e]\ \ge\
 1-\det(I+2C_{ee}/(3\beta))^{-1/2}
 \ \ge\ 1-\left(1+\frac{1}{36\beta}\right)^{-3N^2/2}.
\]
It is also at most one. Thus if \(\beta\asymp\log N\) the sum tends to one, uniformly in the finite base volume wherever e exists. At least one of the two exact singletons has absolute size at least \(1/2-o(1)\); the result even holds if they are combined into the single factor \(\chi_eJ_e-1\). Degenerate choices \(\chi_e=0,1\) obey it. For vanishing absolute singleton sum, \(\beta/N^2\to\infty\) is necessary as \(N,\beta\to\infty\), not sufficient. This tests the literal expansion about its normalized Gaussian and also demonstrates failure of a uniform small unmarked coefficient bound that includes these first-order absolute coefficients. It does not claim that a different regrouping, recentering, or connected observable expansion must fail.

## 4. No fixed-order log-Haar subtraction repairs this singleton test

For a fixed integer \(m\ge0\), let \(b_\ell=2\zeta(2\ell)/(\ell\pi^{2\ell})>0\), and set
\[
 R_{e,m}(\Phi)= J_e(\Phi)\exp\!\left(\sum_y\sum_{\ell=1}^{m}b_\ell(|\Phi_y|^2/\beta)^\ell\right)
\]
in the original domain and zero elsewhere. Absolute convergence of the logarithm of Euler's product inside each principal link ball gives
\[
 R_{e,m}\le \exp[-b_{m+1}\beta^{-(m+1)}\sum_y|\Phi_y|^{2(m+1)}].
\]
For **any** centered Gaussian whose edge covariance satisfies \(C_{ee}\succeq cI_d\) with fixed \(c>0\), diagonalize the edge covariance to couple \(\|\Phi_e\|^2\) from below by \(c\chi_d^2\). Applying Markov to \(e^{-\chi_d^2/2}\) gives
\[
 \mathbb P(\|\Phi_e\|^2<cd/2)\le e^{-(\log 2/2-1/4)d}.
\]
On the complementary event Jensen's power-mean inequality over the \(N^2\) links gives
\(\sum_y|\Phi_y|^{2(m+1)}\ge N^2(3c/2)^{m+1}\).
Consequently,
\[
 \mathbb E_C[\chi_e R_{e,m}]
 \le e^{-(\log 2/2-1/4)3N^2}
  + \exp[-b_{m+1}(3c/2)^{m+1}N^2/\beta^{m+1}].
\]
The absolute residual singleton sum again tends to one at \(\beta\asymp\log N\). This includes absorbing the quadratic Haar term into a Gaussian precision: adding \(2/(3\beta)\) to its edge block leaves a uniform upper bound there. Higher subtractions in this statement are explicit residual factors **tested against a Gaussian**. Absorbing those higher powers into a non-Gaussian reference, moving to fixed-size spatial cells, or separately normalizing accepted blocks is outside the theorem. Although the normalizing determinant already suggests a possibly removable vacuum contribution, a large vacuum coefficient is not by itself an error in a normalized correlation. That distinction prevents misuse of this obstruction as a stress bound.

## 5. Interpretation and manuscript comparison

- For Track A, the result falsifies direct whole-fiber absolute continuation already before source insertions, including with a different cutoff radius or a fixed number of Haar Taylor corrections. Merely taking the preprint's fixed-N weak-coupling constants at logarithmic coupling is not justified. Growing compact N requires a genuinely normalized regrouping or multiscale blocking, and the untwisted surviving collective component must additionally be paid, rather than deleted. Examine an irreducible *signed* neutral kernel in the native law only if its subtraction controls correlated exterior means at fixed physical separation and keeps the full original stress normalization and common energy contributions.
- For Track B, [Theorems 2/4 and §VI](https://arxiv.org/pdf/2612.00849v1#page=31) are much closer to an actual interacting **vacuum pole** than our fixed-period deletion/comparison. They use exact covariance cuts, a twist with a free kinematic gap, and an inverse-pair kernel, not local proper-subset spin deletion. Their result does not compare all physical windows of the original trace with deleted windows in the same thermal period; a vacuum pole cannot pay arbitrary near-degenerate excited transitions. Conversely our comparison, even if it preserves every tested low physical level, gives neither an irreducible attractive kernel nor a pole. The finite SU(2) common-kernel rank is not inferred by either operator method. Credit the neutral crossing/resummation technique; the frozen manuscript readiness and priority claims remain unchanged. This is a focused theorem-level comparison, not a claim to have refereed the preprint.
- Falsification checks: the fixed-N limit gives no contradiction (the displayed bounds need not be positive as \(\beta\to\infty\) at fixed N); the result occurs in a model with a claimed fixed-N **gap**; the untwisted Maxwell/log-soft controls still have their slow sectors; rare exceptions or microscopic absolute estimates have not been promoted to normalized decay. Correlated neutral means, hidden states, the inverse-5/2 native stress moment and a common continuum mass gap **remain open**.

[Independent exact-arithmetic fixtures](verify-twisted-wilson-fiber-haar-obstruction.py) check signed Wilson plaquette derivatives with actual twisted seam products, principal-block inverse algebra, exact sine-series coefficients, and stable scale sanity checks. Internal verification: 57,200 signed plaquette Hessian checks, 105 exact Schur pairs, 12 exact series coefficients by two derivations and 23 scale checks. These independently reconstruct inputs; this is not external or a separate referee review.
