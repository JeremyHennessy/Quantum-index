# Exact Wilson transfer through a unit-width plaquette tube

**2026-12-01. Open transverse cross section, arbitrary longitudinal extent, isotropic positive SU(2) weights. No four-dimensional or fixed physical transverse-width claim.**

Unlike the [single Wilson cube](2026-12-01-wilson-cube-balanced-signed-response.md), sequential cells sharing a face carry repeated transfer. A \(1\times1\) spatial plaquette times a long axis admits an exact shared-face transfer with a weak-coupling limit that can be diagonalized. This gives an interacting local-geometry benchmark for distinguishing finite-width gaps from the desired physical-scale statement.

## Gauge compression along the tube

Each cross section consists of a square of four links with an ordinary Wilson face weight \(W_\beta(g)=e^{\beta\operatorname{Re}g}\), where \(g\) is the section holonomy. Each longitudinal step has four temporal Wilson plaquettes. Integrating the longitudinal links is the gauge projection at a section. The gauge-invariant Hilbert space on a square is the space of class functions on SU(2) with Haar inner product: tree gauge fixes three links and the remaining holonomy transforms by conjugation. Its orthonormal basis is the set of characters indexed by dimension \(d\ge1\). A loop character in dimension \(d\) lives in that representation on each of its four links. With normalized single-link Wilson convolution, the scalar multiplier is \(I_d(\beta)/I_1(\beta)\) on that link, so the normalized side-step operator \(C_\beta\) has eigenvalues \([I_d(\beta)/I_1(\beta)]^4\) in the character basis. This uses the same character coefficient calculation as the [direct cutoff](2026-11-30-character-cutoff-transfer-spectrum.md), not a heat-kernel replacement.

Remove constant factors irrelevant to ratios, and split the cross-face action evenly:
\[
 T_\beta=W_\beta^{1/2} C_\beta W_\beta^{1/2},
 \qquad W_\beta=e^{-\beta(1-\cos\theta)}.
\]
The stationary operator is positive and compact. Its powers give the interior shared-face propagation, with endpoint half-weights as needed for open boundaries; periodic tube partition is its trace with the overall constants restored. No factorization of the shared-face correlations into independent cube covariances was assumed.

## Norm limit and explicit spectral ratio

Under class Haar measure \((2/\pi)\sin^2\theta\,d\theta\), multiplication by the Haar square root maps characters to normalized \(\sin(d\theta)\). Set \(x=\sqrt\beta\,\theta\), include the unitary Jacobian, and extend by zero outside \(0<x<\pi\sqrt\beta\). On \(L^2(\mathbb R_+)\) the resulting kernel is
\[
 W_\beta(x/\sqrt\beta)^{1/2}W_\beta(y/\sqrt\beta)^{1/2}
 \frac{2}{\pi\sqrt\beta}\sum_{d\ge1}[I_d/I_1]^4
       \sin(d x/\sqrt\beta)\sin(d y/\sqrt\beta).
\]
Here and below the Bessel functions are at \(\beta\). For \(d/\sqrt\beta\) in a compact interval, the saddle expansion of [the Wilson cube calculation](2026-12-01-wilson-cube-balanced-signed-response.md) gives \(I_d/I_1\to e^{-(d/\sqrt\beta)^2/2}\), uniformly in that interval. For an integrable bound, shift the [integer-order Fourier contour](https://dlmf.nist.gov/10.35) by \(s=\operatorname{arsinh}(d/\beta)\). Bounding its absolute integral by a Gaussian gives
\[
 I_d/I_1\le C\exp[-\beta\,\{z\operatorname{arsinh}z-\sqrt{1+z^2}+1\}],
 \qquad z=d/\beta,
\]
since the integral bound has prefactor \(O((\beta\cosh s)^{-1/2})\) and \(I_1\gtrsim e^\beta/\sqrt\beta\). The bracket is bounded below by \(c z^2\) for \(z\le1\) and \(cz\) for \(z\ge1\). This bounds the scaled absolute series uniformly and controls the large rescaled-spin tail. Also \(W_\beta(x/\sqrt\beta)^{1/2}\le e^{-c x^2}\) on its domain. The Riemann sum therefore converges pointwise and, by domination, in Hilbert–Schmidt norm to
\[
 K(x,y)=e^{-(x^2+y^2)/4}\frac{1}{\sqrt{8\pi}}
    [e^{-(x-y)^2/8}-e^{-(x+y)^2/8}].
\]
This is the odd subspace of the whole-line Gaussian kernel with exponent \(-3(x^2+y^2)/8+xy/4\), represented on the half-line. The whole-line eigenvalues form a geometric sequence by the Hermite generating formula: if the exponent is \(-A(x^2+y^2)+Bxy\), the ratio is \(B/(2A+\sqrt{4A^2-B^2})\). It can also be obtained by integrating each polynomial times the common Gaussian eigenfunction, which is triangular in polynomial degree. Here the ratio is \(r=3-2\sqrt2\). The first two **odd** levels are degrees \(1,3\). Norm convergence and min-max therefore give the exact weak-coupling limit of the tube's normalized second eigenvalue,
\[
 \lim_{\beta\to\infty}\lambda_1(T_\beta)/\lambda_0(T_\beta)
       =(3-2\sqrt2)^2=17-12\sqrt2.
\]
This is a strict per-step contraction uniformly at sufficiently large \(\beta\) in this particular geometry. Bounded cross-section observables in the stationary tube obey the corresponding spectral covariance bound after subtracting the vacuum component.

Independent midpoint-kernel quadrature and power iteration give respective ratios \(0.03080685,0.02995753,0.02969314,0.02953862\) at \(\beta=20,50,100,250\), approaching \(0.02943725\). The limiting spectral statement is analytic and does not rely on these checks.

The unit-width transverse section shrinks to zero physical width at continuum mesh. The gap in longitudinal lattice units, even though established here for the actual shared-face Wilson coupling, cannot be compared with growing transverse widths or the full four-dimensional Wilson theory by monotonicity asserted without proof. Boundary seams and extra transverse degrees could change the spectral ratio. The next geometric use would be a controlled width-dependent comparison (or a concrete failure thereof), not interpreting this tube as evidence of a continuum mass gap.
