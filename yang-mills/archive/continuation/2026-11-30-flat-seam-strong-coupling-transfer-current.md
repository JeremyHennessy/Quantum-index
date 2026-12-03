# A flat conditional Wilson seam has an algebraic strong-coupling twist response

**2026-11-30. Obstruction to a background-uniform exponential conditional Hessian. No assertion about the Wilson-averaged physical seam.**

The [small fresh-seam expansion](2026-11-30-fresh-seam-uniform-conditional-locality.md) controls the conditional effective action up to a fixed small coupling. A strong endpoint test is available without extrapolating that expansion. Use the same cross-link incidence graph of the embedded cube and condition both noncross sides to be exactly flat (all noncross links equal to the unit, in a chosen gauge). The conditional partition is then exactly the ferromagnetic O(4) product-sphere integral with action \(\lambda\sum_{xy}q_x\cdot q_y\). Here “strong coupling” refers to large **seam coefficient λ**, not the strong gauge-coupling/high-temperature Wilson regime.

Take two distinct tangential links in the interior of one boundary face, well away from corners. Each such old-link edit changes exactly one incidence bond because it lies on just one outward side. Give them independent inner SU(2) twists with a common unit imaginary quaternion generator, choosing the sign convention so their edge interactions are \(h_e(t_e)=q_y\cdot e^{t_eA}q_x\), where A is real skew and \(|Aq|=1\). Exterior links are held fixed. Write \(b_e=\delta_y-\delta_x\) for oriented incidence, \(\mathcal L\) for the unit-conductance graph Laplacian, and \(+\) for the inverse on the constant-free subspace.

## Strong endpoint on each fixed graph

For e≠f, differentiation of the conditional normalized Haar integral yields
\[
 \partial_{t_e}\partial_{t_f}\log Z\big|_0
 =\lambda^2\,\mathrm{Cov}_{\lambda}(g_e,g_f),\qquad
 g_e=q_y\cdot A q_x.
\]
There is no mixed derivative of the bare action because the two edits affect different single bonds. At any fixed finite connected seam graph the maximizers in q are the synchronized configurations \(q_x=q_*\in S^3\). The connection across corners makes this graph connected. In a tubular neighborhood of the compact maximum manifold, the transverse quadratic form of the negative action is \(\frac12\sum_{xy}|\xi_y-\xi_x|^2\) on tangent vectors with \(\sum_x\xi_x=0\), which is strictly positive there. Ordinary finite-dimensional Laplace scaling gives the constant-free Gaussian fluctuations with covariance \(\mathcal L^+\otimes I_3\), conditional on any q_*. To justify moments, use a fixed small tubular neighborhood where the action deficit bounds the transverse squared norm above and below, and exponential suppression away from it by compactness. For the scaled insertion,
\[
 \sqrt{\lambda}\,g_e
   \longrightarrow \langle \xi_y-\xi_x,Aq_*\rangle .
\]
The equality is its first-order expansion around the diagonal; the mean of the limiting centered Gaussian is zero. The limiting covariance is independent of the point on the maximum manifold since \(|Aq_*|=1\). Hence
\[
 \lim_{\lambda\to\infty}\lambda^{-1}
    \partial_{t_e}\partial_{t_f}\log Z\big|_0
  = b_e^\top\mathcal L^+ b_f .
\]
For one repeated edge the same derivation adds the direct second derivative of the bond, giving \(b_e^\top\mathcal L^+b_e-1\). In particular this is a Hessian of the actual conditional effective action for link rotations, not the spin two-point function of a gauge-variant auxiliary variable. These calculations take λ to infinity at each fixed graph; there is no estimate uniform in n of the Laplace remainder.

## Large faces give an algebraic witness

Put both bonds far from all edges of one growing cube face, aligned in the same tangent direction and separated by r lattice units along that direction. For fixed r the Laplacian transfer current tends to that on the simple cubic lattice as the side n tends to infinity. A direct network squeeze is available: within large tangent boxes about the two bonds delete the exterior edges (free) or short the exterior (wired); the quadratic energies for any finitely supported dipole combination are ordered by the corresponding variational principles. Free and wired limits on \(\mathbb Z^3\) agree by the [finite-energy harmonic criterion](https://www.stat.berkeley.edu/~aldous/206-SNET/Papers/lyons_peres.pdf#page=357): any harmonic potential with square-summable gradient has each gradient coordinate harmonic and in \(\ell^2\); the Fourier symbol has zero set only at the origin, so each gradient is zero. Thus diagonal quadratic responses squeeze, and polarization handles the two-bond entry. This uses only fixed tangent boxes eventually contained in a face; no boundary spectral gap of the entire seam is assumed.

For \(r\ge1\), write \(a(q)=2(2-\cos q_2-\cos q_3)\) and \(2(\cosh\kappa(q)-1)=a(q)\). Fourier transforming the current symbol \(2(1-\cos k_1)/(2(1-\cos k_1)+a(q))\) in \(k_1\) first gives
\[
 K(r)=-\int_{[-\pi,\pi]^2}
       \frac{a(q)}{2\sinh\kappa(q)}e^{-r\kappa(q)}\frac{d^2q}{(2\pi)^2}
     \sim -\frac{1}{2\pi r^3}.
\]
The point q=0 is understood by continuity. The integral is strictly negative, with no cancellation of its tail. The asymptotic follows by rescaling q by 1/r near the origin, where \(\kappa(q)\sim|q|\) and \(a/(2\sinh\kappa)\sim |q|/2\); outside any small disk there is exponential suppression. Numerical quadrature gives \(r^3K(r)=-0.19638,-0.16617,-0.16075,-0.15956,-0.15936\) for r=4,8,16,32,64, tending to \(-1/(2\pi)\approx-0.15915\).

So a bound of the form \(C e^{-cr}\) on the absolute **λ-normalized mixed twist Hessian**, uniform in λ, graph size and all noncross backgrounds, is false. The order of this obstruction is fixed graph λ→∞, then n→∞ at fixed r, then r→∞; it does not identify the rates in the pinned joint lattice scaling. Exactly flat noncross fields also have zero Haar probability; their neighborhoods only give finite-cutoff continuity, not a useful lower probability or a lower bound after Wilson averaging. This rules out transferring the small-λ conditional mechanism by a worst-background strong-coupling Hessian estimate. The relevant next step is a genuinely Wilson-weighted signed response, or a test on a fixed coarser scale where the effective coupling and relevant field fluctuations are jointly controlled.
