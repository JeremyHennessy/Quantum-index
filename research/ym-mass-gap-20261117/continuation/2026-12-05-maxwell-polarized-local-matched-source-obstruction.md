# Maxwell polarization test: the matched subtraction is not a local soft suppression

December 5, 2026 UTC · Track A / D1 negative control. The [compact planar vacuum comparison](2026-12-05-wilson-planar-matched-quadratic-soft-source.md) found a strong low-energy cancellation for one explicit spatially uniform, signed source. Test the mechanism directly in a comparator with the two transverse polarizations of four-dimensional continuum free Maxwell. The equal-weight subtraction is invisible at **exactly zero total spatial momentum**, but it retains leading soft spectral weight at any fixed nonzero timelike momentum ratio. A localized spatial smearing with nonzero mean gives the same leading soft density for the sum and the subtraction. Thus the zero-momentum result does not supply a generic local-source gain.

## Conventions and physical polarizations

Use a single canonical Maxwell field in \(3+1\) dimensions. Let \(B=\nabla\times A\) and \(E_E=\partial_\tau A|_{\tau=0}\) for the free transverse radiation field. Thus at the time slice \(E_E=[H,A]\) (anti-self-adjoint) and is not the Hermitian Minkowski electric operator; its Wick square is Hermitian. Set
\[
 Q_\pm=\tfrac12:\!(E_E\cdot E_E\ \pm B\cdot B)\!: .
\]
All statements below concern the positive vacuum two-particle spectral measure, or bounded-energy spectral cutoffs followed by positive time smearing; a spatial smearing alone need not give a finite ultraviolet vector at time zero. Wick ordering removes the vacuum. Use one-particle Fourier measure \(d^3k/(2\pi)^3\) with \(A\) coefficient \(1/\sqrt{2k}\), where \(k=|\mathbf k|\).

For two created momenta \(\mathbf k,\boldsymbol\ell\) with cosine \(z=\widehat{\mathbf k}\cdot\widehat{\boldsymbol\ell}\), choose a common normal n to their plane, and pair it with \(\mathbf n\times\widehat{\mathbf k}\) and \(\mathbf n\times\widehat{\boldsymbol\ell}\) in the two polarization spaces. The exceptional collinear set is obtained by continuity of the norm identities (and is immaterial to phase-space integration). The electric creation factors +k and +ℓ give the real polarization matrix \(\mathrm{diag}(1,z)\), after removing the common amplitude \(\sqrt{k\ell}/4\) from \(Q_\pm\). The magnetic pair gives \(-\mathrm{diag}(z,1)\): each spatial creation derivative contributes one imaginary factor, so their product is minus. Thus the two matrices are
\[
 \mathrm{diag}(1\mp z,z\mp1),\qquad
 \|\mathrm{matrix}\|_{\rm F}^2=2(1\mp z)^2 .
\]
Their Frobenius inner product is zero at each configuration. The Bose pairing factor of two makes the squared two-particle integrand \(k\ell(1\mp z)^2/4\) relative to the product Fourier measures. This compares the Euclidean sum and difference with the **same** polarization and normalization; one must not substitute the sign of the Hermitian electric operator here.

## Exact timelike spectral matrix

Write \(\Omega=k+\ell\), \(\mathbf P=\mathbf k+\boldsymbol\ell\), \(p=|\mathbf P|\) and \(s=\Omega^2-p^2\). Express the joint measure as \(d\Omega\,d^3P/(2\pi)^3\) times a density per channel. At \(0<p<\Omega\), using \(\mathbf P\) as polar axis, the energy delta removes the angle between \(\mathbf k\) and \(\mathbf P\); its Jacobian gives
\[
 \int \frac{d^3k}{(2\pi)^3 k\ell}\,\delta(\Omega-k-\ell)\,H
 =\frac1{4\pi^2p}\int_{(\Omega-p)/2}^{(\Omega+p)/2} H\,dk
\]
for a rotation-invariant integrand H at the fixed momenta. The formula extends in the rest-frame limit. In terms of \(\mu=(2k-\Omega)/p\), it is \(1/(4\pi^2)\) times uniform averaging on [-1,1]. The relations
\[
 k\ell(1-z)=s/2,\qquad
 k\ell(1+z)=p^2(1-\mu^2)/2
\]
follow directly from energy and momentum addition. Applying the polarization squares and averaging \((1-\mu^2)^2\), the exact timelike density matrix in the \(Q_+,Q_-\) basis is diagonal, with
\[
 \rho_+(\Omega,\mathbf P)=\frac{s^2}{64\pi^2},\qquad
 \rho_-(\Omega,\mathbf P)=\frac{(8/15)p^4}{64\pi^2}.
\]
There is no extra collinear atom; the original independent momentum measure gives that locus measure zero. Independent colors multiply both densities by their number. This is a direct two-creation calculation in the same free-vector setting as the classical conformal correlators of [Osborn–Petkou](https://arxiv.org/abs/hep-th/9307010), not a new interacting spectral law. It differs from the earlier [aligned quartic regression test](2026-12-04-maxwell-spatial-temporal-quartic-regression-mismatch.md), which used an unequal residual at exactly zero spatial momentum.

At fixed \(\eta=p/\Omega\in(0,1)\) both weights have order \(\Omega^4\), with ratio \((8/15)\eta^4/(1-\eta^2)^2\). The extra four powers relative to the sum require the momentum ratio to shrink on the order of Ω (for example \(p=O(\Omega^2)\)); they are not uniform on a timelike cone with nonzero opening. Also, even allowing an arbitrary real scalar retuning of the magnetic coefficient, the source \( :E_E^2:/2-\zeta :B^2:/2\) has density
\[
 \big[(1-\zeta)^2\rho_+ + (1+\zeta)^2\rho_-\big]/4 .
\]
The minimum over \(\zeta\) is \(\rho_+\rho_-/(\rho_++\rho_-)\), still positive of order \(\Omega^4\) uniformly on every closed ratio interval interior to (0,1). This algebraic comparison allows more freedom than a local source redefinition; it shows scalar retuning alone cannot eliminate the angular soft content at nonzero timelike ratio.

## Localized sources lose the projection gain

For fixed smooth compactly supported spatial f, integrate either density with \(|\widehat f(\mathbf P)|^2\,d^3P/(2\pi)^3\). If \(\widehat f(0)\ne0\), the radial coefficients are equal:
\[
 \int_0^1 \eta^2(1-\eta^2)^2d\eta=\frac8{105}
   =\frac8{15}\int_0^1\eta^6d\eta .
\]
Consequently both one-color energy densities are asymptotic to
\[
 \frac{|\widehat f(0)|^2}{1680\pi^4}\,\Omega^7,\qquad \Omega\downarrow0 .
\]
More generally if the first nonzero homogeneous Taylor term of \(\widehat f\) has degree m, the two densities both have order \(\Omega^{7+2m}\) and the leading subtraction-to-sum ratio is \((2m+3)(2m+5)/15\). The angular integral of the squared leading polynomial is common and positive, and the ratio follows by integrating the two radial polynomials with \(\eta^{2+2m}\). In particular the exact zero-momentum cancellation does not give an extra power for a fixed localized f, even if several spatial moments vanish.

The [pinned native smooth scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) is proportional in its smooth jet to the **sum** of all Euclidean curvature squares. In this tangent calculation that is \(Q_+\) up to the common convention, not \(Q_-\). No calibration on typical rough interacting fields is asserted, and the actual stress-trace invariant-mass spectral measure is not identified with this energy-momentum measure. This rules out carrying the planar subtraction gain over purely by a polarization, spatial localization, or smooth-coefficient argument; it does not rule out a Wilson-specific source inequality or a genuine estimate at a prescribed zero-momentum projection.

Separate internal review checked canonical signs and normalization, boost averaging, orthogonality and localized powers. [Diagnostic fixture](verify-maxwell-polarized-local-matched-source-obstruction.mjs): 601 polarization configurations, 30,300 kinematic identities, 30,300 scalar optimization checks, and 301 exact radial moment checks. These are not external review or proof of any interacting claim.
