# An interacting Wilson strip retains neutral plaquette transmission

Base 012baa8d779b7c1bf25154e641f60f3af1cb6c4a. Additive Track A benchmark after the [kinetic-reference falsifier](2026-12-05-wilson-isotropic-bridge-tilt-separation.md). Starting from a fixed spatial row of edge-sharing Wilson squares, keep the spatial action and the shared edges in the temporal action. The compact weak-coupling vacuum covariance of the thermal curvature marks has an explicit limit. Length-uniform bounds below describe the *family after taking the limit at each fixed length*. They are not a finite-coupling estimate for strips growing under refinement.

## Compact quotient and weak-coupling limit

Take an open row of \(m\) spatial squares and infinite Euclidean time, equal temporal and spatial coupling \(\beta\). Include all bottom and vertical edges in the rooted spatial tree. The \(m\) remaining top edges give based plaquette variables \(p_i\) with product Haar in this tree gauge and residual common conjugation. The central product temporal convolution commutes with spatial gauges and therefore descends to rooted gauge invariants, on which the residual action is simultaneous conjugation. The spatial multiplication on either side of the kinetic step is exactly
\[
M(p)=\exp[-\tfrac{\beta}{2}\sum_i h(p_i)],\qquad h(p)=1-\Re\operatorname{tr}p/2 .
\]
This is a single-square extension of the [previous four-edge calibration](2026-12-01-isotropic-wilson-single-plaquette-spectrum.md), not a replacement for three spatial dimensions.

Write \(p_i=\exp(x_i/\sqrt\beta)\). In the input representative all tree links are identity. Conditional on the new tree links, each final based \(p_i\) is an invertible translated (or inverted) copy of precisely its own private top link; consequently the joint normalized kinetic density is bounded by \(\|k_\beta\|_\infty^m\) relative to product Haar. The first-order term of a based loop is the oriented sum of its edge increments; the two tethers cancel. The private-edge coefficient matrix is diagonal with entries \(\pm1\), so integration of the scaled tree increments gives the density of a nondegenerate Gaussian with mean \(x\), covariance \(C\otimes I_3\), and
\[
C=B B^T=\operatorname{tridiag}(-1,4,-1),
\]
where \(B\) is the signed face-edge incidence matrix. To justify the limiting density computation, integrate normalized independent tree increments in principal exponential coordinates. Their scaled densities have Gaussian upper bounds by \(1-\cos\theta\ge2\theta^2/\pi^2\), and the scaled private-link density factors are bounded uniformly. On compact scaled data, first-order group multiplication gives the asserted face map. Dominated convergence then applies to the tree integral.

Use the square roots of the Haar Jacobians to embed the scaled transfer in \(L^2(\mathbb R^{3m})\), extended by zero outside the principal chart. The two spatial factors give a Gaussian envelope in both endpoints even when multiplied by any fixed polynomial in them. The normalized private-factor supremum and Haar Jacobian bounds then imply Hilbert–Schmidt convergence, also with these endpoint weights, to the positive oscillator kernel proportional to
\[
\exp[-(|x|^2+|y|^2)/4-\tfrac12(y-x)^T(C^{-1}\otimes I_3)(y-x)].
\]
All domination constants so far may depend on \(m\). Perron positivity and simplicity for the finite-graph and limiting kernels give convergence of positive unit grounds and top eigenvalues. They are invariant under common conjugation. For \(\beta h(p_i)\) times the ground vector, boundedness by \(|x_i|^2/2\), local convergence to that polynomial and the weighted eigenvector equation give strong convergence of the marked vector. At a fixed number of time steps, normalized powers converge in operator norm, so the original centered covariance converges.

## Explicit covariance, with upper and static lower comparisons

For a scalar normal mode \(c\) of \(C\), write the kernel as \(\exp[-A(x^2+y^2)/2+bxy]\) with \(A=1/2+1/c,\ b=1/c\). The ground Gaussian exponent is \(s=\sqrt{A^2-b^2}\) in the convention \(e^{-s x^2/2}\). Completing the square in the ground-state transform, equivalently using the [classical Mehler kernel](https://dlmf.nist.gov/18.18.E28), gives stationary variance and one-step mean factor
\[
v(c)=\frac1{2s}=\sqrt{\frac c{c+4}},\qquad
\rho(c)=\frac b{A+s}=\frac{2}{c+2+\sqrt{c(c+4)}} .
\]
The three colors are independent in this limit. Wick's formula for the gauge-invariant mark \(|x_i|^2/2\) yields, at integer time lag \(n\ge0\),
\[
\lim_{\beta\to\infty}\operatorname{Cov}_\beta(\beta h(p_i(0)),\beta h(p_j(n)))
=\tfrac32\, [v(C)\rho(C)^n]_{ij}^2 .
\]
For two squares at one time step this is \(0.0002916569503857131\) numerically. It would be zero if the two square paths were assigned independent references.

On \(|z-4|=3\) take the principal roots \(\sqrt z,\sqrt{z+4}\). Since \(\Re z\ge1\) and the product of these roots has positive real part, \(|v(z)|\le1\) and \(|\rho(z)|\le2/3\). Cauchy's formula gives Taylor coefficients of \(v(z)\rho(z)^n\) about 4 bounded by \((2/3)^n3^{-k}\). A \(k\)-fold power of \(C-4I\) has zero \(ij\)-entry for \(k<d=|i-j|\), and \(\|C-4I\|\le2\). Thus the absolute matrix entry is at most \(3(2/3)^{n+d}\), and the covariance is at most \((27/2)(4/9)^{n+d}\), with neither constant depending on the length of the limiting Gaussian row.

For **equal time**, separated sites have strictly positive covariance in the limiting family. With the normalized arcsine measure \(d\mu(t)=dt/(\pi\sqrt{t(4-t)})\) on \((0,4)\), elementary integration gives \(v(z)=\int z/(z+t)\,d\mu(t)\) for \(z>0\). Let \(J=4I-C\) denote the path adjacency. For \(i\ne j\),
\[
-[v(C)]_{ij}
=\int t[(4+t)I-J]^{-1}_{ij}\,d\mu(t)
\ \ge\ \int t(4+t)^{-(d+1)}\,d\mu(t)
\ \ge\ 2\,8^{-(d+1)} .
\]
Indeed the Neumann expansion is entrywise nonnegative, its first connecting path term has length \(d\) and weight 1, and the arcsine mean is 2. Squaring in the covariance formula gives a lower bound \(6\,8^{-2(d+1)}\) for \(n=0,\ d\ge1\), uniformly over the *limiting* family. This lower bound is not asserted for nonzero time or finite \(\beta\). The row geometry gives \(2I\le C\le6I\); a physically growing transverse family, and the original shared exterior on it, do not follow from this geometry.

Independent internal referee checked quotient, density domination, Perron/weighted convergence, oscillator normalization, Cauchy envelope and static lower bound. Initial checks included 4,900 incidence and 44,100 numerical envelope cases. [Additional fixture](verify-wilson-interacting-open-strip-neutral-covariance.mjs): 22139 exact incidence checks; 477250 numerical covariance probes; two-square n=1: 0.0002916569503857131. Numerical checks verify constants and finite examples, not compact-ensemble sampling or a convergence rate.

This experiment supplies a controlled **interacting** starting point and detects spatial transmission lost by independent plaquettes. The next nontrivial test is a source-local compact-to-interacting-reference error uniform under growing strips, rather than further exact arithmetic on fixed rows. Shared exterior covariance on the full lattice, the native stress normalization, D1, and a continuum mass gap all remain open.
