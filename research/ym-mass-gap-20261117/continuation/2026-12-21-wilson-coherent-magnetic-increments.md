# Coherent exact-rest magnetic increments at the original Wilson period

December 21 UTC · Track A1/D1 · coupled compact Gauss-projected SU(2), fixed spatial regulator, ordered continuous-time Hamiltonian. The preceding [single-time magnetic estimate](2026-12-21-wilson-fixed-time-magnetic-increment.md) pays each plaquette. The extension below pays the **time difference of the full coherent normalized sum**, without assuming independent plaquettes, clipping endpoints, or discarding common thermal energies. It does not bound its absolute low-frequency weight.

## Estimate

Use the preceding Hamiltonian \(H_\gamma=-a_0\Delta+\gamma U\), \(a_0=1/(2I)\), \(U=\sum_p h_p\), \(V=L^3\), \(b=\sqrt{I\gamma}\), and \(t_*=\sqrt{I/\gamma}\). Set \(F=bU/\sqrt V\) and hold this multiplier fixed throughout the comparison. For the same dyadic tori as the preceding result, assume \(b\ge 2\sqrt2\), \(B\ge2\sqrt2\,t_*\), and bounded \(\log b/L\). Then at the original coupling and period,
\[
 {\mathbb E}_{B,\gamma} e^{\lambda(F(t)-F(0))}
 \le \exp\bigl(C\,\lambda^2\min(t,B-t)/t_*\bigr),
 \qquad |\lambda|\le\sqrt{V/32},\quad 0\le t\le B .
\]
Constants use the same fixed round kinetic normalization, and the upper bound on \(\log b/L\) but not volume, temperature or coupling separately. On a fixed box the vacuum version follows by \(B\to\infty\) with \(t\) fixed.

Each link belongs to four plaquettes and \(|\nabla_e h_p|^2=1-w_p^2\le2h_p\) for an incident link, where \(w_p=1-h_p\). Cauchy–Schwarz on each link and summing counts each plaquette four times, so \(|\nabla F|^2\le(32b^2/V)U\). This includes every coherent cross term without bounding the individual increments and then summing their norms. For \(W=e^{\lambda F}\) the real form of the conjugated operator is bounded below by \(H_{\gamma-\delta}\),
\[
 \delta=\frac{32a_0\lambda^2b^2}{V}
        =\frac{16\gamma\lambda^2}{V}\le\gamma/2 .
\]
The gauge-invariant core and compactness are unchanged. Apply the [Davies-type form argument](https://www.cambridge.org/core/books/heat-kernels-and-spectral-theory/39DC7EE2A5DCCE9DEF581D2F52A73E1F) exactly as in the local report, now on antisymmetric powers with reference \(H_{\gamma-\delta}\). Min-max on that reference gives the singular-value product bounds; positive-part integration of their logarithms gives \(\|W e^{-tH_\gamma}W^{-1}\|_{B/t}\le Z_B(\gamma-\delta)^{t/B}\). The other trace factor is the unedited original \(e^{-(B-t)H_\gamma}\). Thus the volume cost inside the increment bound is only
\[
 \left(\frac{Z_B(\gamma-\delta)}{Z_B(\gamma)}\right)^{t/B}.
\]
In particular, replacing both factors by the relaxed Hamiltonian or omitting the power \(t/B\) would not yield the time-resolved estimate.

The original fixed-time plaquette result is available throughout \(\gamma'\in[\gamma/2,\gamma]\) under the stated assumptions. It bounds \(\langle U\rangle_{B,\gamma'}\le C V/b\) by summing first moments, since \(b'=\sqrt{I\gamma'}\ge b/\sqrt2\); the assumptions also ensure \(B\ge2\sqrt{I/\gamma'}\). Duhamel differentiation under the finite-box trace (bounded magnetic perturbation) gives \(-(\log Z_B)'=B\langle U\rangle\). Integration yields \((t/B)\log[Z_B(\gamma-\delta)/Z_B(\gamma)]\le C t\delta V/b=C' t\lambda^2/t_*\). Cyclic stationarity and both signs give the same bound for \(B-t\). The comparison is a bound on the original path expectation, not a replacement of the observed state. In particular it controls rare coherent increments at moderate deviations: Chernoff with the clipped optimizer gives a two-sided bound of form \(2\exp[-c\min(u^2t_*/\min(t,B-t),u\sqrt V)]\).

## Physical meaning, spectral limit and falsification

At exact rest the original signed kinetic-minus-magnetic sum agrees **off equal energies** with \(-2F/t_*\). No finite spatial proxy is used. Consequently the increment estimate is uniform under volume increase for the dimensionless magnetic representative of that source, and any fixed small physical time error multiplied by a squared amplitude normalization can be budgeted using \(2C\min(t,B-t)/t_*\) for the second moment of \(F(t)-F(0)\). In particular, for a deterministic nonnegative time averaging density \(k\) supported in \([0,r]\subset[0,B]\), Jensen in the time parameter bounds the mean square error of replacing \(F(0)\) by \(\int k(t)F(t)\,dt\) by \(2C \int t\,k(t)\,dt/t_*\). This is a coherent exact-rest estimate, not a bound on \(F(0)\) or on its mean.

To see the remaining obstacle directly, for \(E_j>E_i\) let the lower-energy-weight measure be \(\nu_B(d\omega)=Z_B^{-1}\sum e^{-BE_i}|F_{ij}|^2\delta_{E_j-E_i}(d\omega)\). Expanding the exact original trace gives
\[
 {\mathbb E}_{B,\gamma}(F(t)-F(0))^2
 =2\int_{(0,\infty)}(1-e^{-t\omega})(1-e^{-(B-t)\omega})\,\nu_B(d\omega).
\]
Every stationary term cancels. At fixed \(B\) the weight vanishes quadratically at zero, and at fixed \(t\) in vacuum it vanishes linearly. Thus this estimate cannot establish a positive threshold or the missing inverse moment. For example a gapless scalar vacuum spectral density proportional to \(\omega^2\,d\omega\) on \((0,1]\) has all these positive-power second-moment integrability properties and fails sufficiently strong inverse-power tests. This is a test of the scope of the second-moment inference, not a Wilson spectral model. Neither short-time normalization through the isotropic continuum limit nor an absolute physical Gibbs-vacuum difference has been established. The next gain must come from a near-degeneracy estimate or a genuinely source-weighted comparison of the retained thermal and vacuum states, not another increment norm.

[Replay](verify-wilson-coherent-magnetic-increments-2026-12-21.mjs): 46,876 exact structural checks (periodic incidence, signed coherent Cauchy bound and Bohr factorization). The form, pressure and measure arguments above are analytic. Internal verification only; no originality or mass-gap claim.
