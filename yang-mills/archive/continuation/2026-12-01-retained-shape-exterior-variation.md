# The projected Wilson curvature still fluctuates through an exterior staple

A nonzero local variance of the [shared-face shape](2026-12-01-two-link-retained-shape-weak-coupling.md) could have been entirely due to the two links that generate the shape. This checks the **conditional mean after both are integrated out**, in the original Wilson law. It proves a surviving microscopic exterior fluctuation, not a long-distance connected effect.

Take \(U_1\) to be the positive longitudinal link at 0, \(U_2\) its parallel translate by \(e_1\), and \(W\) the transverse \(e_2\)-link from 0, with longitudinal, \(e_1\), and \(e_2\) distinct axes. Then W participates in exactly one of \(U_1\)'s five exterior staples and none of \(U_2\)'s, and not in the shared face or its tree frames. This was independently checked by enumerating all 11 incident faces. Put \(F=\beta(1-\Re U_{\rm shared})\) and \(M=\mathbb E[F\mid\text{all links except }U_1,U_2]\). Conditional on all links except W, including the sampled \(U_1,U_2\), W has its exact one-link Wilson heat bath. Although M ignores those two sampled links, using them in this conditioning is legitimate for a lower variance bound.

## A true exterior of W on which the variation is visible

Let \(W_0\) be the unit direction of the sum of its six frozen staples when that sum is nonzero. Consider the true sample event that all faces incident to W or either pair link have chord at most \(K/\sqrt\beta\). Its probability is \(\ge1-Ce^{-cK^2}\) uniformly at large \(\beta\), by the [actual Wilson tail](2026-12-01-vacuum-chessboard-latent-failures.md) and a fixed finite union. On that event the W staple sum has norm \(6-O(K^2/\beta)\), and \(|W-W_0|\le C K/\sqrt\beta\). Replacing W by \(W_0\) in all nearby face products changes any chord by at most this amount. In particular one can define a **W-exterior-measurable** good event by testing the same finite faces with W set to \(W_0\) at an enlarged threshold, and requiring the norm of the W staple sum at least 5. The preceding true sample event implies this certificate. Choose K large and fixed so its probability is bounded below by a positive constant.

With this exterior frozen, write \(W=W_0\exp(\xi/\sqrt\beta)\). The exact W heat bath in these scaled coordinates gives uniformly positive probability to any fixed-radius ball with center in a fixed bounded range of \(\xi\). For example the relative density is \(e^{-\beta\sigma_W(1-\cos(|\xi|/\sqrt\beta))}\) times the Haar Jacobian; \(5\le\sigma_W\le6\) and normalizing this density, on \(|\xi|\le\pi\sqrt\beta\), yields comparable Gaussian bounds on fixed compact subsets. No assumption on the shape orientation of the true exterior is made.

## Compute the effect of the one variable

In the pair's exact conditional formula write \(A_1(W)=A_{10}+T(W)\) with T a fixed real orthogonal map on link quaternions (left/right factors and possibly inversion); \(A_2\) is fixed. The certificate makes \(T(W_0)\) and each of the other four unit vectors summing to \(A_1(W_0)\) lie within \(O(K/\sqrt\beta)\) of its normalized direction. With any bounded \(\xi\) this remains true after the prescribed W variation, and \(\alpha_i=|A_i|=5+O_{K,\xi}(\beta^{-1})\). If \(n_i=A_i/\alpha_i\) and \(d(W)=\sqrt\beta\log[n_1(W)^{-1}n_2]\) in principal coordinates, the linearization of normalization at \(A_1(W_0)\) gives
\[
d(W)=d_0-\tfrac15 O\,\xi+o(1),\qquad d_0=d(W_0),
\]
where O is some orthogonal map of the 3-dimensional tangent spaces in the chosen coordinates. More explicitly, T maps the tangent at \(W_0\) isometrically to the tangent at its nearly aligned image \(T(W_0)\); rotate that tangent to \(n_1(W_0)\) with an \(O(K/\sqrt\beta)\) change. Normalizing \(A_1\) then divides by \(5+o(1)\), and differentiating the near-identity relative logarithm has the displayed minus sign. The errors are uniform on bounded \(\xi\) on the passed certificate. The direction O need not be fixed in advance or chosen continuously to use the uniform bounds.

Use the previous uniform two-link Laplace result. In this family it gives
\[
M(W)=\frac37+\frac{25}{98}\left|d_0-\tfrac15 O\xi\right|^2+o(1),
\]
uniformly on bounded \(\xi\) at fixed K. Since \(d_0\) is bounded, choose small \(\xi\)-balls about \(5O^{-1}d_0\) and \(5O^{-1}(d_0-e)\) with a unit tangent e. The first produces a mismatch near zero and the second a mismatch near e; the M ranges are separated by a fixed positive amount at large \(\beta\). Both balls have uniform positive conditional probabilities by the W heat bath. (One may choose e as any fixed unit coordinate in the displayed chart.) This yields
\[
\mathbb E\operatorname{Var}(M\mid\text{all except }W)\ge c>0
\]
uniformly at large \(\beta\) and the stated true-law volumes. The order-one upper bound \(\|M\|_2\le\|F\|_2\le C\) follows from the original plaquette tails, without conditioning on the certificate.

## A source normalization warning

For a collection of such triplets in disjoint stencils separated by a fixed sufficient microscopic buffer, fix the exterior of all their W's. The active W heat baths factor, and each \(M_i\) depends on its own W and not others. The conditionally independent variance sums then prove \(\operatorname{Var}(\sum_i c_i M_i)\ge c\sum_i c_i^2\) for arbitrary real weights. No joint probability that all certificates pass is used: the lower bound is an average sum of the local positive probabilities. Thus removing the primary pair noise leaves a second genuine UV contribution in a coincident-norm test. For a distant opposite mark, the second conditional innovation in W can itself be erased exactly by conditional expectation on its exterior. Neither observation proves a nonzero separated covariance of the surviving means.

**Next test.** A useful scale step would control what remains after projecting out a *whole overlapping local block*, not iterate one-link noise lower bounds. The \(O(1)\) mismatch fluctuations alone do not pay a physical packet normalization, distinguish slow modes, or establish a mass gap.
