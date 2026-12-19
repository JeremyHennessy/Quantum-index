# Cold Wilson bridge: the vacuum stress response is an endpoint gradient

Track A, C/D1 · December 19 UTC. Test: can the opposite-endpoint antisymmetry of the [same-period bandpass](2026-12-19-wilson-bandpass-bridge-forward-moment.md) bound the stress signal through a closed circulation, without estimating either endpoint's retained prediction? No. At a fixed spatial regulator the complete cold-limit response is an exact endpoint difference. The claim concerns the original Wilson transfer and unmodified mark; convergence uses only a fixed-box transfer property and does not establish a physical gap.

## Actual finite-regulator comparison

Use the real compact finite-box Wilson transfer and the same complete signed two-step symmetric mark J. Normalize the Perron eigenvalue to one, scaling J by the square of the same eigenvalue. This leaves the original path expectation unchanged. Work with normalized configuration Haar measure, or its gauge-invariant quotient. The finite Wilson kernel is continuous and strictly positive (the Gauss average preserves positivity). Its normalized Perron function φ is continuous and strictly positive on a compact configuration space, with squared integral 1. Set P=|φ><φ|, ρ=||T−P||<1. Compactness and strict positivity give this fixed-box number; no uniform estimate of it is assumed. The continuous finite-box marked kernel J is Hilbert–Schmidt and maps φ to a bounded continuous function. For nonnegative powers the relevant maps preserve continuous functions.

Take the original N=2L, d=L−2, 5k≤d, and let \(C_k\) be exactly the numerator from the preceding report. Define \(f=T^k(1-T^k)^3J\phi\) and \(g=f/\phi\), bounded for fixed box and k. Because \((1-T^k)\phi=0\), the mean of g under \(\pi(dx)=\phi(x)^2dx\) vanishes. Replacing ONLY each long power \(T^{d-v}\), \(v=(j+1)k\), by P produces the kernel
\[
 C_\infty(x,y) = f(x)\phi(y)-\phi(x)f(y).
\]
For every original period, even before any limit, the remainder obeys
\[
 \|C_k-C_\infty\|_{\rm HS}\le16\|J\|_{\rm HS}\rho^{d-4k}.
\]
Each of the two orientations contributes at most \(\|J\|_{\rm HS}\rho^{d-4k}\) per absolute coefficient, and the binomial absolute sum is eight. There is no energy cutoff in this estimate.

Let \(S=C_k/T^L\) and let \(Q_L(dx\,dy)=T^L(x,y)^2 dx\,dy/Z_{2L}\) be the **actual original** endpoint law. The following estimate is in this very law, not total-variation replacement of normalized marks:
\[
 \|S-(g(x)-g(y))\|_{L^2(Q_L)}
 \le 16\|J\|_{\rm HS}\rho^{d-4k}
       +2\|g\|_\infty\,\rho^{L-1}\|T-P\|_{\rm HS}.
\]
Multiplying by \(T^L/\sqrt{Z_{2L}}\) cancels the potentially small bridge denominator. Use \(Z_{2L}\ge1\), \(C_\infty=(g(x)-g(y))P(x,y)\), and the spectral bound on \(T^L-P\). In particular the distance to the full subspace of endpoint gradients is no larger than this right-hand side. This is a genuine upper bound on **the residual after subtracting the gradient**; it is not an upper bound on the complete response independent of \(\rho\) or g. Neither parameter can be presumed uniform in refinement or volume.

At fixed box and k as \(L\to\infty\), the squared score instead converges to \(2\|f\|_2^2\) by Hilbert–Schmidt convergence and \(Z_{2L}\to1\). This is exactly twice the positive vacuum bandpass integral with multiplier \(e^{-2h\omega}(1-e^{-kh\omega})^6\) in the previous normalization. If the marked vacuum response has weight at any strictly positive finite frequency it is visible in this gradient. There is no need to assume that the mark is nonzero at every coupling or every box to establish the obstruction.

## Falsification and consequence

In the cold endpoint product law \(\pi\otimes\pi\), for an antisymmetric square-integrable score s, let \(m(x)=\int s(x,y)\pi(dy)\). Then the projection onto gradients is \(m(x)-m(y)\). The squared triangle circulation under \(\pi^{\otimes3}\) is \(3(\|s\|_2^2-2\|m\|_2^2)\): the three diagonal terms each give the score norm and the six cross terms each give \(-\|m\|_2^2\) by conditioning on the shared endpoint. It measures the squared **residual**, not the complete score. Here \(m=g\) for the cold Wilson limit, so the circulation vanishes identically while the norm can be nonzero. The exact gradient itself telescopes under any triangle law, irrespective of endpoint correlations. Do not assume the product-law projection or its identity is valid at finite temperature.

This eliminates an endpoint-cycle-only strategy, not all uses of cycles combined with a separate endpoint estimate. The regulated [transverse Maxwell benchmark](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) (positive-frequency sector) has the same cold gradient structure; its nonzero normalized rest weight of order \(\eta^5\) is still carried entirely by gradients and its inverse fifth diverges as the box grows. Log-soft weight is likewise retained. A hidden state orthogonal to \(J\phi\) is undetected, so no dense-family statement follows. Gauge invariance leaves \(g\) on the gauge quotient; it does not make g independent of either endpoint or exclude coherent neutral transmission. The weighted proof avoids unbounded bridge-division costs at fixed box, but the bound on g is not a relative rare-field estimate and proves nothing uniform in physical units. Signed cancellations in the mark are retained, not replaced by termwise positive bounds.

**Pivot:** stop looking for the absolute low-frequency response in endpoint circulations. Target the unchanged vacuum source acting on the retained endpoint itself, with a Wilson-specific spatially connected estimate at physical scale. The cold comparison is not permitted as a uniform finite-period substitute; original finite-period warm weights, below-period modes and continuum source matching still require proof.

[Reproducible check](verify-wilson-bridge-endpoint-gradient-2026-12-19.mjs): 18,080 exact integer assertions on four-state symmetric positive transfers. Tests include an independently expanded matrix stencil, pure-gradient triangle cancellation, the product-law residual formula and the remainder bound. This checks algebra, not interacting Wilson decay or the physical limits.
