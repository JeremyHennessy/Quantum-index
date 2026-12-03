# The exact zero-momentum counterterm for the Gaussian Wilson energy probe

This is a **quadratic transverse benchmark**, not the interacting SU(2) theory or its pinned stress. The [signed-staple projection](2026-12-01-signed-staple-smooth-transverse-test.md) retained the smooth local transverse signal. The new test asks a different question: does the equal-spacing bare electric-minus-magnetic insertion at zero *external spatial momentum* already have the cancellation of a conserved energy? Even at the quadratic lattice there is a precise, nonzero cutoff remainder.

For a real nonzero transverse Fourier mode let \(\lambda>0\) be the dimensionless eigenvalue of the spatial curl-curl operator C, and absorb the common quadratic coupling in the coordinate x. The one-step transfer kernel is proportional to
\[
T(x,y)=\exp[-(x-y)^2/2-\lambda(x^2+y^2)/4].
\]
In the stationary history \(\cosh\omega=1+\lambda/2\), \(\rho=e^{-\omega}\), and \(v=\mathbb E X_j^2=1/(2\sinh\omega)\). For example the temporal inverse covariance has symbol \(2+\lambda-2\cos k\); inversion gives the covariance \(v\rho^{|j-k|}\). Thus the centered square \(Q(x)=x^2-v\) is a Doob eigenfunction with eigenvalue \(\rho^2\), and \(\mathbb E Q^2=2v^2\). Exclude the (non-normalizable, in this approximation) flat spatial zero modes; 'zero momentum' here refers to the sum over space of the **quadratic source**, which pairs opposite internal momenta.

Put \(E_j=(X_j-X_{j+1})^2/2\), \(B_j=\lambda X_j^2/2\), and take the reflection-even **slice-centered** probe \(F_j=(E_{j-1}+E_j)/2-B_j\). The centered one-sided electric projection is \((1-\rho)^2 Q/2\), by the conditional mean \(\mathbb E[Y\mid X]=\rho X\) and constant conditional variance. Conditioning the entire mark on its right edge \(X_{j+1}\),
\[
b_F=\left[\tfrac14(1+\rho^2)(1-\rho)^2-\tfrac{\lambda}{2}\rho^2\right]Q
    =\tfrac14(1-\rho)^4 Q,
\]
where \(\lambda=(1-\rho)^2/\rho\). For two disjoint reflected spans (n≥2) the covariance is exactly \(\langle b_F,P^{n-2}b_F\rangle=2v^2[(1-\rho)^4/4]^2\,\rho^{2(n-2)}\). Thus the bare zero-momentum source does not annihilate the vacuum projection at finite spacing. Its coefficient is suppressed by two powers of small \(\omega\) relative to the individual electric or magnetic coefficients, not identically absent. If instead the source is **edge-centered** \(E_j-(B_j+B_{j+1})/2\), its one-sided coefficient is \(- (1-\rho)^4/(4\rho)\); the placement matters.

## Exact cancellation by a finite-range correction, for this benchmark

For the slice-centered probe replace \(\lambda\) in \(B_j\) by \(\lambda(1+\lambda/2)=\lambda\cosh\omega\). Then its outer conditional centered coefficient is **exactly zero** for every nonzero mode. Summing modes gives the spatial quadratic operator \(C+C^2/2\) as the magnetic multiplier. This is finite range at the same regulator, not a fitted or nonlocal division by a small denominator. The claim is annihilation of the vacuum endpoint projection of the inserted mark and, hence, its separated two-point function at zero external momentum in the Gaussian benchmark. It is not a claim of conservation as an operator on all excited states. For the differently placed edge-centered probe the multiplier for the same cancellation is \(C(I+C/2)^{-1}\), exhibiting another reason to match the source placement rather than interchange the two insertions.

The two residual and corrected-coefficient identities were checked with exact rational arithmetic for 1,176 choices \(\rho=p/q\), \(0<p<q<50\). The formulas do not require these rational fixtures.

**Next test.** The nonperturbative Wilson version must actually match the chosen probe and time placement, rather than assume a finite-spacing Ward identity from the continuum name. Look for a local interacting correction or an obstruction already at the first non-Gaussian vertex; distinguish zero external momentum from the nonzero momenta needed by the stress-visible threshold probes. There is no gap or continuum claim from this Gaussian calculation.
