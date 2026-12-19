# Exact retained adjoint identity and a nonlinear Maxwell infrared control

December 19 UTC · Track A C/D1 · original compact Wilson algebra plus a separate free transverse falsification control. This explicitly tests whether the retained adjoint motion becomes harmless by replacing the fundamental source with an adjoint proxy and treating the squared deficit as a higher-order observable.

## 1. The actual compact source identity

For \(U\in SU(2)\) let \(c=\tfrac12\operatorname{tr}_{1/2}U\), \(D=1-c\). With the unnormalized adjoint character \(\chi_1=4c^2-1\), the identity
\[
 D = \frac{3-\chi_1(U)}8+\frac{D^2}2
\]
is literal, including negative plaquettes. The first summand is measurable in the retained projected links, the second is not generally so. Both spatial and temporal insertions carry their original signed coefficients: the equality is linear in each insertion in the native signed two-step kernel. At fixed regulator dividing by the original transfer eigenvalues, centering in the original vacuum and projecting on a physical spectral shell are linear on this identity. The two amplitude vectors therefore add **before** taking their squared norm; omitting either or adding separate intensities would alter the source. This does not use a perturbative expansion, replace the action, or assign time energies to SO(3) representation labels.

The relative-order heuristic \(D^2\) is quartic around the origin does **not** imply four-particle or faster infrared behavior for the raw operator. We test this at the same rest momentum and physical time in the free transverse comparator.

## 2. Exact two-particle coefficient of bounded periodic readouts

Take the three spatial electric and three magnetic components \(\Phi_j\) of the free transverse Maxwell field at equal time, with a rotation-invariant fixed ultraviolet multiplier, compactly supported, bounded and identically one near momentum zero. The equal point vacuum variance \(v>0\) is common to the six components by electric-magnetic duality and rotations. The signed spatial rest pairing uses \(\epsilon_j=+1\) on the electric components and \(-1\) on the magnetic components; this is the full signed quadratic comparator, not the conformal stress trace (which is zero). The rest observable is defined sectorwise in total momentum zero as in the [prior shell calculation](2026-12-19-maxwell-signed-spatial-packet-sharp.md); no unsmeared infinite-volume equal-time norm is asserted.

The Gaussian identity from the scalar creation-annihilation commutator is \(e^{iq\Phi}=e^{-q^2v/2}:e^{iq\Phi}:\). Hence the vacuum-to-two-particle coefficient of \(D_q=1-\cos(q\Phi)\), relative to \(:\Phi^2:\), is \(q^2e^{-q^2v/2}/2\). For the retained adjoint proxy \(A_q=(1-\cos(2q\Phi))/4\) it is \(q^2e^{-2q^2v}/2\); for \(D_q^2/2\) it is \(q^2(e^{-q^2v/2}-e^{-2q^2v})/2\). The last equality follows by expanding the exact \(\cos^2 x=(1+\cos 2x)/2\) identity. All three coefficients are strictly positive for \(q\ne0\). In particular the term that is classically quartic has a real two-particle component caused by contractions, with a nonzero coefficient on the *same* signed rest state. These coefficients multiply the complete signed E/B pairing because the variances agree. This test uses literally bounded periodic observables at fixed ultraviolet cutoff, not a formal weak-field replacement.

A convenient calibration of the adjoint readout is obtained by multiplying its cosine by the inverse vacuum factor and subtracting the vacuum value:
\[
 Q_p=\sum_j\epsilon_j\,\frac{2}{p^2}\int
       \big(1-e^{p^2 v/2}\cos(p\Phi_j(x))\big)\,dx ,
 \qquad p=2q .
\]
Its two-particle component is **exactly** \(\sum_j\epsilon_j\int:\Phi_j^2:dx\); no state or phase of that component has changed. For raw squared-deficit or raw proxy the two-particle intensities instead carry the squares of the explicit calibration constants above. Their nonzero cross term must be retained.

## 3. Infrared estimate for the calibrated nonlinear comparator

The term of degree \(m=2r\ge2\) in \(Q_p\) creates exactly \(m\) free particles from the vacuum with coefficient \(2(-1)^{r+1}p^{m-2}/m!\). The free Hamiltonian and translations preserve particle number, so different \(m\)'s cannot cancel the critical two-particle term. In the shell \([\eta,2\eta]\) at total momentum zero, all momenta have norm at most \(2\eta\). Each squared single-field leg is bounded by a constant times \(|k|\), for both electric and magnetic polarizations. Integrate out the last momentum using the total-momentum delta and bound its factor by \(2\eta\); integrating the other \(m-1\) legs over \(|k|\le2\eta\) gives
\[
 \int_{\sum k=0,\ \eta\le\sum |k|\le2\eta}\prod_i |k_i|\,d^{3(m-1)}k
 \le C^{m}\eta^{4m-3}.
\]
No energy delta is used because this is integrated shell weight, not a pointwise density bound. The six-term signed square is bounded by six times the sum of the individual squares, the \(m!\) Wick norm contributes once, and the two polarizations and Fourier constants are bounded exponentially in \(m\). Thus the sum of all \(m\ge4\) shell weights is \(O_p(\eta^{13})\) at \(\eta\downarrow0\), by the factorial series \(\sum_{m\text{ even}\ge4}4 |p|^{2m-4} C^m\eta^{4m-3}/m!\). This also directly justifies sectorwise definition of the low-shell vector. For the unchanged two-particle part the previously verified density \(C_{\rm M}\omega^4\) applies exactly when \(2\eta\) lies in the cutoff's unity region. Therefore the **nonlinear bounded adjoint-form rest readout** has shell weight \(c_{\rm M}\eta^5+O_p(\eta^{13})\), \(c_{\rm M}>0\). Its inverse fifth is logarithmically divergent. The estimate also gives the same sharp order with the appropriate constant for the raw squared deficit (its finite sum of periodic functions has a factorial tail). Directly subtracting the entire exact two-particle term would make the remaining free inverse fifth locally finite, but it changes the measurement.

## 4. Decision and verification

This is a falsification of treating the retained adjoint proxy as infrared-improved by center reduction, or the squared deficit as automatically paid by its bare order. It is **not** a claim that the actual interacting Wilson spectrum is Maxwell-like. Interacting compact dynamics could provide genuine infrared suppression or a demonstrated source-preserving signed cancellation; the exact identity says which cross term must be included in testing that. It does not pay the missing inverse-\(5/2\) moment, hidden neutral sectors, source calibration across limits or a physical gap. No perturbative or generic bounded-readout argument can give that conclusion uniformly over this comparator.

The [exact arithmetic fixture](verify-wilson-adjoint-proxy-maxwell-soft-weight-2026-12-19.mjs) checks formal Gaussian contractions and exponential coefficient cancellation through total degree 100 using exact integers, and checks the shell exponent and harmonic calibration. The analytic momentum bound, particle-number orthogonality and original SU(2) identity are supplied above, not inferred from the fixture.
