# Vacuum chessboard bounds for actual temporal defects and Gaussian radial failures

**2026-12-01. Stationary ordinary Wilson history at fixed spatial cutoff and volume first. Bounds uniform in dyadic spatial size.**

The [vacuum alignment argument](2026-12-01-vacuum-latent-temporal-alignment.md) bounded a single temporal defect in mean. Its matched transfer entropy can also be combined with the actual Wilson site-reflection estimate, by using long thermal tori and taking their time period to infinity at each fixed spatial lattice. This yields multisite defect control for the true stationary history and for the auxiliary variables of its [Gaussian factorization](2026-12-01-gaussian-latent-physical-transfer.md). It does not give collective control of angular Wilson fluctuations.

## Passing a rectangular chessboard bound to the vacuum

Take a spatial torus of side \(L=2^j\ge4\) and thermal time length \(T=2^k\) tending to infinity. A bad closed unit four-cube is one with a plaquette at Frobenius distance \(>\rho\) from identity. The site reflection factorization used in [Bhattacharjee et al., Theorem 140](https://hexagonmath.org/pdf/2610.00341v6) works with different dyadic axis lengths: the reflections can disseminate along one axis at a time, with the exponent the reciprocal of the product \(V=L^3T\). The closed unit-cube mark is unchanged by each corresponding reflection of orientation. Hence a prescribed set \(A\) of \(m\) distinct cubes has all-bad probability at most the all-torus bad probability to the power \(m/V\).

If all cubes are bad, \(S=\sum_p(1-\operatorname{Re}U_p)\ge V\rho^2/16\), since each plaquette is in four closed cubes. Reserve half the action for integration. The chessboard expression is bounded by
\[
 \left[
    e^{-\beta V\rho^2/32}\,
    \frac{Z_{L,T}(\beta/2)}{Z_{L,T}(\beta)}
 \right]^{m/V}.
\]
On the ordinary physical lattice \(Z_{L,T}\) is the trace of the gauge-compressed transfer power (for the same \(1-\operatorname{Re}\) convention). At fixed \(L,\beta\), the positive compact trace-class transfer with simple positive top has \(T^{-1}\log Z_{L,T}(\beta)\to\log\Lambda_\beta\). Fixed finite-time gauge-invariant cylinder laws converge to their stationary vacuum histories: insert the fixed cylinder in its finite segment of the trace and divide the remaining transfer power by \(\Lambda_\beta\) to that power. The normalized powers converge to the vacuum projector; trace norm follows from trace class and the strictly smaller next eigenvalue at this fixed lattice. No uniform rate in \(L\) is used. Indicator cylinders as here are bounded, so the corresponding finite-segment insertion is bounded by the unmarked positive kernel in absolute value.

For any fixed finite set of anchors in this limit, the earlier two-sided bound \((c\beta^{-3/2})^{3L^3}\le\Lambda_\beta\le(C\beta^{-3/2})^{3L^3}\) thus gives the uniform true-vacuum estimate
\[
 \mathbb P_{\rm vac}\{\text{all cubes in }A\text{ bad}\}
       \le\{\min(1,e^{C_0-\beta\rho^2/32})\}^{m}.
\]
In particular the prefactor in the rate is constant in \(\beta\); no \(\log\beta\) loss remains before the Gaussian augmentation. The claim concerns arbitrary fixed finite \(A\) at each lattice; one can then choose \(A\) depending on the mesh, without exchanging the \(T\to\infty\) limit with it. Rectangular geometric enumeration at three sizes verified the fourfold cube incidence for every face.

## Add independent auxiliary failures without assuming independent defects

Along an open finite segment of the stationary history, temporal gauge makes a temporal plaquette defect equal to \(1-X_e\cdot Y_e\) for adjacent slices. The simultaneous residual gauge rotation preserves the norm of the error below. Add the conditional Gaussians to time steps:
\[
 g_e=\sqrt\beta(X_e+Y_e)+\zeta_e,\qquad
 \zeta_e\ \text{independent standard Gaussian in }\mathbb R^4
\]
conditionally on the entire history (equivalently independent noise can be drawn separately). Each individual two-slice augmented law is exactly the earlier one. At each space-time anchor mark a failure if its closed cube is bad at threshold \(\rho=K/\sqrt\beta\) or if any of the three outgoing spatial links across its time step has \(|\zeta_e|>K\). A nonfailed anchor has, for those links,
\[
 |g_e/(2\sqrt\beta)-X_e|\le C K/\sqrt\beta
\]
and the corresponding bound to \(Y_e\); their scaled radii are then bounded away from zero at sufficiently large \(\beta\). By a union over witness assignments (cube or one of three noises) and independence of the noise witnesses from the Wilson history, the probability every anchor in \(A\) fails is at most
\[
 [\,\min(1,e^{C_0-K^2/32})+12 e^{-K^2/4}\,]^{|A|},
\]
where the Gaussian Markov factor uses \(\mathbb E e^{|\zeta|^2/4}=4\). Repeated cube-shared plaquettes are already handled by chessboard, not treated as independent. Distinct outward noise marks are distinct link-time noises.

Choose fixed \(K\) large so that \(6400\) times the bracket is below \(1/2\). The standard spanning-tree walk count on the 80-neighbor anchor graph now makes a failed cluster of \(m\) sites meeting a fixed finite set of \(M\) possible roots have probability at most \(M\,2^{-m}\). On the tuned mesh this excludes any connected failed chain of fixed physical diameter meeting a fixed physical window with probability tending to one. It does not permit discarding all failed sites or their descendants globally, and says nothing of frequent **good** small-angle collective transport.

There is no claimed control on the conditional angular interactions after quotienting the latent field, on its weighted collective Poincaré constant, or on a stress-packet spectral threshold. This is a genuine averaged geometric restriction on where the proposed auxiliary coordinates are ill-aligned, not a mass-gap proof.
