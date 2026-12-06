# Actual native guarded Bohr-window enclosures without an absolute energy cap

December 6, 2026 UTC · Track A C/D1 · base 4adb56e704cdf245787973822fcf3aa007b67bfd.

The [native positive finite grid](2026-12-03-native-signed-source-finite-grid-energy-window-enclosures.md) bounds frequency tests inside an imposed two-endpoint energy window. The [compact Wilson control](2026-12-06-wilson-periodic-seam-inverse-moment-obstruction.md) shows why uninformed endpoint deletion or substituting the vacuum is unsafe. Genuine original blank steps now allow a finite-grid sandwich for **the whole Bohr window**, with no common-energy cutoff or assumption on the discarded tails. The price is a reproducible shorter heat-trace ratio and the original signed source envelope. This is a certificate of where a bound can be **measured** on an exact finite page, not a proof of the requisite smallness.

## Complete source at the original period

Use the actual finite physical Wilson transfer \(T\), \(A=T/\Lambda\), \(\Lambda=\|T\|\), period \(N=2d\), \(Z_N=\operatorname{Tr}A^N\). The full real signed native test F has its original multiplier, stencil and measured exact time placements. In its d-step half-block kernel insist on at least \(r m\) genuine blank steps at **each** end, where \(r=3\) and \(m\) is a positive integer with \(\tau_a=am\) in a fixed compact positive interval. This consumes existing physical clearances only. Require \(\ell=d-2rm\ge1\); the original source and its trimmed block never change in response to a spectral cutoff. Write the vacuum-normalized half kernel
\[
B=A^{rm}G A^{rm},
\]
where G is the original signed \(\ell\)-step block divided by \(\Lambda^\ell\). By boundedness on the finite page \(|G(U,V)|\le M A^\ell(U,V)\) for \(M=\|F\|_\infty\), even when F spans several time slices. This implies a Hilbert–Schmidt bound, not a positive-semidefinite comparison of signed kernels. For an eigenvalue \(\lambda_i>0\) use the actual \(E_i=-a^{-1}\log\lambda_i\); the B entries vanish at either zero eigenvalue because of the strict blank guards.

Let \(f\) be a bounded nonnegative \(C^4\) frequency test with bounded derivatives, not necessarily even. In the positive reflected measure keep the original \(\mu(f)=Z_N^{-1}\sum |B_{ij}|^2 f(E_i-E_j)\). Define \(S=A^m\), \(x_i=\lambda_i^m\), and on the positive unit square let
\[
\varphi(x,y)=(xy)^{2r} f\!\left(\tau_a^{-1}\log(y/x)\right).
\]
Set \(\varphi\) to zero on either axis. The identity
\[
\mu(f)= Z_N^{-1}\langle G,\varphi(L_S,R_S)G\rangle_{\rm HS}
\]
uses exactly the square of the actual padded block, orientation included. Left and right multiplication commute on the Hilbert space of Hilbert–Schmidt operators. Both high-common-energy axes, including the corner where the ratio may have any limit, are safe: each mixed derivative of total order at most four in the interior has absolute bound \(C_\tau\|f\|_{C^4_b}x^{6-i}y^{6-j}\) for i,j derivatives, and hence tends to zero at the relevant axes. The function admits a compactly supported \(C^4\) extension with comparable norm (extend the same formula on a slightly larger positive square with a fixed smooth cutoff, still zero at nonpositive coordinates). Four derivatives give
\[
\int_{\mathbb R^2} (1+|\xi|)\,|\widehat\varphi(\xi)|\,d\xi
  \le C_\tau\|f\|_{C^4_b}
\]
by integration by parts with two Laplacians: the decay is \(|\xi|^{-4}\), enough in two dimensions. Thus paired functional calculus is operator Lipschitz on Hilbert–Schmidt for this test applied to positive contractions. Duhamel compares the two individual exponentials in the Fourier product; no commutation between the two different transfers is needed.

## Stable complete-grid comparison and sharp annuli

Apply the [same positive polynomial face approximant and exact quadrature](2026-12-03-native-signed-source-finite-grid-energy-window-enclosures.md), with relative pointwise cost \(\delta\) per step after summing the face approximations, \(N\delta\ll1\). Use identical guards, source and period. A genuine blank step still at each end of the trimmed G is convenient for exactly evaluating its polynomial range on the grid (allocate only the removable guard steps, leaving these one-step blanks). Use \(A'=T'/\|T'\|\), \(S'=A'^m\), and \(G'\), \(Z_N'\) as calibrated on that approximant. Both before taking traces and for top normalization the positive relative kernels give a ratio \(1+O(\delta)\) of top eigenvalues (the common scalar cancels out of all Bohr differences). Telescoping contractions then gives \(\|S-S'\|\le C m\delta\). The signed trimmed block satisfies
\[
\|G-G'\|_{\rm HS}\le C\ell\delta M\|A^\ell\|_{\rm HS}.
\]
This uses a pointwise absolute bound on the signed *difference*, not positivity of F. Trace powers 2ℓ and N both obey the corresponding positive kernel comparison \(1+O(N\delta)\), including after normalization, because they are exact cyclic positive integrals. Consequently
\[
|\mu(f)-\mu'(f)|\le C_\tau\|f\|_{C^4_b}(N+m)\delta M^2 R,\qquad
R=\frac{\operatorname{Tr}A^{2\ell}}{\operatorname{Tr}A^N}.
\]
The two Hilbert–Schmidt factors come from the trimmed kernel, so the shorter trace ratio **must not** be silently dropped. However its upper enclosure at the actual regulator can be obtained from \(R'\) with an explicit \(e^{O(N\delta)}\) comparison: both traces are native positive-grid trace powers. This is not the use of a shorter thermal period as the measured law. The original spectral measure and denominator are unchanged; the shorter trace is only a stability constant. For any fixed regulator and tolerance the positive polynomial approximation can be made sufficiently accurate after checking this value. No practical upper bound on the required grid size is asserted.

A closed annulus \([\omega,2\omega]\) with \(\omega>0\) can be sandwiched pointwise by two nonnegative smooth tests differing only in edge neighborhoods of width \(\eta<\omega/4\), with \(C^4_b\) norms \(O(1+\eta^{-4})\). The result is an honest two-sided enclosure at the **original** period and for every common energy; tests for a signed orbit may preserve both orientations separately. Unlike a single bounded energy box, this does not fail merely because all the weight in a bin comes from high common energies. No small thickness of the upper/lower bracket difference is assumed. At exactly zero frequency one cannot use a continuous upper test that annihilates the diagonal and simultaneously covers all arbitrarily small positive frequencies. Use separated annuli; no summation through zero is justified by this argument.

## Remaining physical cost

A harmless tensor spectator already illustrates why this comparison is not uniform automatically: if one untouched two-state spectator has ratios 1 and \(w\in(0,1)\), its factor in R is \((1+w^{2\ell})/(1+w^N)>1\); M independent copies amplify that factor exponentially with M. Yet an internal source tensored with the corresponding spectator transfer powers has the exact same normalized Bohr measure: identical spectator energy at the two endpoints cancels, and its full-period trace factor cancels the denominator. Thus the cost here measures the approximation procedure, not genuine physical spectator-induced frequency weight. A native source-relative, volume-uniform way to exploit that cancellation (or a certified quantitative spectral computation with a genuinely useful grid size) remains open.

Separate internal referee checked axes, signs, original guards, trace powers, and energy-filter scope. [Fixture](verify-native-guarded-all-energy-bohr-grid.mjs) passed 65,591 paired diagonal, regulator and spectator checks. This does not control \(\int_{(0,1]}s^{-5/2}\sigma(ds)\) or establish a threshold. No main merge, production or manuscript change.
