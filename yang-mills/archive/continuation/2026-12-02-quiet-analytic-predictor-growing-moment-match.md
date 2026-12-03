# Uniform quiet-chart polynomialization and increasing exact character matching

2026-12-02 UTC. This advances a nonlinear approximation strategy, rather than estimating another fixed Taylor coefficient. The actual conditional best predictor admits a geometry-uniform convergent expansion in route variables, and a positive capped central law can match a number of moments growing as \(\lambda/\log\lambda\). The full nonquiet predictor and physically normalized arbitrary-depth propagation remain open.

## A fixed complex radius independent of patch size

Work in a specified common quiet fine gauge with positive margins for both native minimizing cuts. Write \(T_{xy}\) for the averaged ordered route quaternion (the score is linear in this average), with \(T_{yx}=\overline T_{xy}\) under quaternion conjugation, and \(T_{xx}=1\). At a minimizing frame the single-coordinate stationarity equation, using the unanchored quotient by common left rotation, says \(h_x\) is positively aligned with \(z_x=E_y h_y\overline T_{xy}\) near identity. Indeed the diagonal adds a multiple of \(h_x\) without changing direction or the variational condition, and both h and z are near 1. The actual minimizer is uniformly close by the [anchor alignment lemma](2026-12-02-actual-block-predictor-fine-witness.md), and centering by the [unweighted quaternion mean](2026-12-02-nonflat-best-branch-relative-influence.md) keeps it near identity.

With \(h_x=(\sqrt{1-u_x\cdot u_x},u_x)\) and \(E_xu_x=0\), set \(S=E_x\sqrt{1-u_x\cdot u_x}\). For small sup norm of u it is bounded away from zero. The normalized coordinate stationarity map can be written as
\[
 h_x^{\rm next}=\operatorname{norm}\bigg(1+
        \frac{E_y h_y(\overline T_{xy}-1)}{S}\bigg),
\]
then apply the common left recentering by the inverse normalized unweighted mean and take vector coordinates. Dividing out \(S\) is essential: the remaining dependence on u is multiplied by the small route displacement. Complexify the four quaternion components, use their complex bilinear dot for the square root in \(\operatorname{norm}\), and use quaternion conjugation algebraically (do not conjugate complex coefficients). On a fixed small complex sup ball in u and in \(\overline T-1\), all scalar denominators stay near 1. The map sends the u ball to \(O(\|\overline T-1\|_\infty)\) with derivative in u at most \(C\|\overline T-1\|_\infty\) in sup norm. These follow by the product derivative rules and probability averaging; no bound incurs patch cardinality. Shrink the route radius to \(r_*>0\) so the derivative is at most 1/2. Iteration from zero converges uniformly to an analytic fixed point in the route inputs. The actual centered minimum is a fixed point in this ball and hence equals it. The extension is defined even for nearby invented complex arrays; only real admissible arrays are asserted to give the actual predictor.

Include each straight connector near identity as a further input. The raw connector product and normalized weighted bond mean are analytic on a smaller fixed complex radius, as is a four-bond trace in the centered gauges. There are no singular denominators there and the map is bounded independently of geometry. The scalar trace remains analytic rather than taking its absolute value. Along a complex radial parameter, Cauchy's coefficient bound gives a **total route-degree** K polynomial \(P_{\le K}\) with
\[
 |F-P_{\le K}|\le C q^{K+1}\quad
 \text{when every route/connector displacement has norm }\le q r_*,\
 0<q\le\tfrac12 .
\]
This is a uniform full-strength approximation on that domain. Each route uses any given unoriented fine edge at most once; inverse is linear quaternion conjugation for unit inputs. Thus after substitution the degree in each **fine edge** is at most K (even if the total fine-link degree is far larger). For all compact route arrays the polynomial itself grows at most \(C C_0^{K}\), by the same Cauchy bound on a scaled ray in that bounded direction, using homogeneity of the coefficients. This is not an off-chart approximation of the actual predictor.

## An increasing-degree positive matching law

Let \(y=\lambda x\) be scaled noise price, \(\mu\) its actual law, \(x_0\in(0,2)\) the fixed cap, and \(p=\mu(y>\lambda x_0)\). The body interval [1,2] has actual y-density bounded below uniformly for large \(\lambda\), by its Gamma-\(3/2\) limit (also direct from the Haar price density). Take the ordinary orthonormal Legendre polynomials \(p_\ell(y)=\sqrt{2\ell+1}P_\ell(2y-3)\) on this interval with Lebesgue measure. Define the compensating density there by
\[
 \Delta(y)=\int_{z>\lambda x_0}
                    \sum_{\ell=0}^K p_\ell(y)p_\ell(z)\,\mu(dz).
\]
The kernel reproduces exactly the restriction of any polynomial through degree K, evaluated at all real z, since reproduction is a polynomial identity. Adding \(\Delta(y)\,dy\) to the actual cap restriction therefore restores every discarded moment through K, including mass. On [1,2], \(|p_\ell|\le\sqrt{2\ell+1}\); on \(0\le z\le2\lambda\), \(|p_\ell(z)|\le\sqrt{2\ell+1}(C\lambda)^\ell\), by the Legendre recurrence after enlarging C. Consequently
\[
 \|\Delta\|_\infty\le C(K+1)^2p(C\lambda)^K.
\]
Choose \(K=\lfloor\kappa\lambda/\log\lambda\rfloor\) with \(0<\kappa<x_0\), since \(\log p=-x_0\lambda+O(\log\lambda)\). Then the norm is at most \(\exp[-(x_0-\kappa-o(1))\lambda]\). This is eventually smaller than the body density lower bound; the law is positive, probability-normalized, supported in the cap, and its total variation difference has the same exponential upper. Restoring angular centrality gives exact character matches through K by the [finite-degree argument](2026-12-02-positive-capped-character-matched-noise.md).

For a fixed earlier predictor Q and fixed common fine gauge, the independent original and capped noises give exactly the same conditional expectation of the polynomial \(P_{\le K}\). On a shrinking quiet threshold \(q\lesssim \lambda^{-\alpha}\) with any fixed \(\alpha>0\), the approximation cost there is \(\exp[-(\alpha\kappa-o(1))\lambda]\), a physical mesh power on the actual rate. Off-chart polynomial magnitude is at most \(\exp(o(\lambda))\), but the predictor need not be approximated there. A valid expectation transfer needs a bound on the **source-weighted difference of those off-chart errors**. The [chart-escape lower](2026-12-02-quiet-route-blanket-error-lower.md) means charging them indiscriminately is not enough. In particular one cannot use equality of polynomial moments only inside a conditioning event that depends on the same noises. No good-chart frequency at arbitrary fixed-output depth, no relative normalization of the full masked/forced trace, and no interacting gap is obtained. These laws also admit the massless comparators and do not remove coherent curvature, hidden weights or neutral propagation. Independent internal reviews checked the complex contraction, polynomial degree and positivity of the increasing match.

The [real-map fixture](2026-12-02-centered-route-contraction-fixture.mjs) passed 96 checks of recentering and sup norm contraction over four geometry sizes. It does not test the branch complement or complex exactness beyond the proved domain.
