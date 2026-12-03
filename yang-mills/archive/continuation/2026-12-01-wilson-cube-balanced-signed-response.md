# Signed-response benchmark on one exact SU(2) Wilson cube

**2026-12-01. A six-face boundary sphere, with no exterior plaquettes or large-distance limit.**

The [Gaussian signed-transport comparison](2026-12-01-aligned-gaussian-signed-transport.md) leaves an actual interacting correction to measure. The elementary cube boundary gives an exact finite-cell check with both noncancelling and cancelling signed responses.

## Positive common-spin law

For independent face couplings \(\lambda_i>0\), integrate the closed oriented cube boundary over its Haar links. In dimension \(d\) the central Wilson convolution coefficient is \(a_d(\lambda)=2I_d(\lambda)/\lambda\), using the [character recurrence](https://dlmf.nist.gov/10.29) and [Fourier expansion](https://dlmf.nist.gov/10.35). Integrating shared edges by matrix orthogonality locks the spin labels of all six faces and leaves the sphere Euler factor \(d^2\):
\[
 Z=\sum_{d\ge1}d^2\prod_i a_d(\lambda_i).
\]
This is the usual [character-convolution method on a surface](https://jetp.ras.ru/cgi-bin/dn/e_042_03_0413.pdf), applied here solely to the cube boundary. Write \(\rho\) for the normalized summands, \(h_i\) for the face half-trace, and \(g_d=\partial_\lambda\log a_d\). For distinct faces
\[
 \operatorname{Cov}(h_i,h_j)=\operatorname{Cov}_\rho(g_d(\lambda_i),g_d(\lambda_j)).
\]
Moreover \(g_{d+1}-g_d=\partial_\lambda\log(I_{d+1}/I_d)>0\). For \(R=I_{d+1}/I_d\), \(R'=1-R^2-(2d+1)R/\lambda\). It starts strictly increasing at zero, and a first zero of \(R'\) would have \(R''=(2d+1)R/\lambda^2>0\), impossible. Hence distinct-face covariance is strictly positive for all positive couplings. This does not imply that covariances of signed face differences are positive.

## First correction and a signed-balance test

Use \(x_i=1/\lambda_i,\ A=\sum x_i,\ B=\sum x_i^2,\ C=\sum x_i^3\), with \(\lambda_i=t b_i\) and \(b_i\) in a compact positive set. The saddle expansion, up to a parameter-independent constant, reads
\[
 \log Z=\sum_i\lambda_i-\tfrac32\sum_i\log\lambda_i-\tfrac32\log A+
          \tfrac18 A-\frac{3B}{4A}+\frac{5C}{8A^2}
          +O(t^{-2}\operatorname{polylog}t).
\]
A way to keep the Bessel error relative is to shift the Fourier contour to the saddle \(s=\operatorname{arsinh}(d/\lambda)\). The shifted integrand has real Gaussian width \((\lambda\cosh s)^{-1/2}\), phase \(d(\sin\theta-\theta)\), and prefactor \(e^{\lambda\cosh s-ds}\). On \(d\le L\sqrt{t\log t}\), the odd phase integrates to zero at first order and its squared Taylor remainder is \(O(d^2/t^3)\). The real quartic correction yields \(1/(8\lambda\cosh s)\). Expanding the prefactor and width gives the log-Bessel correction \(x/8-d^2x^2/4+d^4x^3/24\), with relative log error \(O(t^{-2}\operatorname{polylog}t)\). Up to two \(b_i\) derivatives retain this order by differentiating the shifted Gaussian estimate (the saddle is a smooth function of \(b_i\) at fixed \(d,t\)); derivatives of the rescaled integrand add polynomial weights to the same integrable Gaussian. The tail beyond this range is negligible to any prescribed power by the generating-function Chernoff bound with tilt of order \(\sqrt{\log t/t}\) and \(L\) sufficiently large; the Bessel derivative recurrence handles a bounded index shift. Gaussian ratio moments \(3/A,15/A^2\) then produce the displayed log partition correction. At equal \(\lambda_i=\beta\), the mixed derivative gives
\[
 \operatorname{Cov}(h_i,h_j)=\frac{1}{24\beta^2}+\frac{7}{288\beta^3}
                  +O(\beta^{-4}\operatorname{polylog}\beta).
\]
The first term agrees with three colors and one sum-zero constraint: the off-diagonal curvature covariance is \(-1/6\), and the Wick energy covariance is \((3/2)(1/6)^2\).

There is also a signed test with **both** leading orders absent. For signed source \(f=\sum c_i h_i\) and \(f'=\sum c'_i h_i\) with disjoint supports, impose \(\sum c_i b_i^{-2}=\sum c'_i b_i^{-2}=0\). The log-score expansion, expressed in \(Y=d^2/t\), gives for each source, apart from deterministic terms, \(t^{-2}(uY/2-vY^2/8)+O(t^{-3}\operatorname{polylog}t)\), with \(u=\sum c_i b_i^{-3}\) and \(v=\sum c_i b_i^{-4}\). Balance cancels the common \(t^{-1}Y/2\) score. The limiting \(Y\) law from the common-spin sum is gamma shape \(3/2\), rate \(A_b/2,\ A_b=\sum b_i^{-1}\). Moment convergence follows from the same tails (also \(0<I_{d+1}/I_d<1\) by the displayed differential equation, so the exact score grows at most linearly in \(d\)). Hence
\[
 \lim_{t\to\infty} t^4\operatorname{Cov}(f,f')
 =\frac{3uu'}{2A_b^2}
   -\frac{15(uv'+vu')}{4A_b^3}
   +\frac{45vv'}{4A_b^4}.
\]
For instance take \(b=(1,2,1,2,1,1)\), with contrast \((1,-4)\) on faces \(1,2\) and the same contrast on \(3,4\). Then \(A_b=5,u=u'=1/2,v=v'=3/4\), and the positive limit is \(21/8000\). Since the same couplings are paired across disjoint supports, this observable covariance is exactly a variance of the common-spin score contrast at finite \(t\), not a sign assumption. At equal \(b_i\), a zero-sum contrast on disjoint supports instead cancels exactly by the identical score functions.

Independent cosine quadrature of the positive Bessel series gave, at \(t=100,200,300\), respectively \(0.00268531,0.00265489,0.00264487\) for the scaled balanced covariance (limit \(0.002625\)); the unbalanced equal-coupling correction was \(0.02454606,0.02442524,0.02438522\) (limit \(7/288\)). This is an exact local benchmark for proposed signed-correction identities. Neither survival nor cancellation on this two-dimensional boundary sphere is a four-dimensional infrared statement, evidence for a physical gap, or a novelty claim.
