# A four-seam Wilson comparison preserves the complete signed source

December 11, 2026 UTC · Track A D1/C · base 1799bbe23f6fa135dd00a3c54706fe43465afc08.

**Result.** A genuinely compact Wilson reference with four magnetic seams per original thermal period admits both bounds required by the [relative-clock shell comparison](2026-12-11-wilson-thermal-shell-relative-clock.md): the physical clock change and the *complete signed marked-block difference*. Put the literal source on the unmodified side of a seam, so the comparison changes its exact kernel only by an external multiplication. The source bound needs a true normalized eight-copy input on the original law, not a sup norm of the stress, a private redefinition of its coefficients, or a uniform global heat trace. With a bounded physical right collar the original forward source anchor is retained even as the comparison period grows. A signed-core cancellation test proves why the same norm-only argument is false if the perturbation goes inside the source. This supplies a qualified class of comparisons, not an upper bound on the remaining interacting spectral shell.

## 1. Same compact geometry, meshes and actual period

Let \(A\) be the original positive physical SU(2) Wilson one-slice transfer on its invariant site Hilbert space (see [Lüscher](https://bib-pubdb1.desy.de/record/396349) and [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398)). Use original period \(N=4h\) slices with h even, physical interval \(\tau=ha\), total \(B=4\tau\), and \(C=A^{h/2}\). The unchanged macro transfer is \(T=C^2=A^h\). A real bounded gauge-invariant spatial action change W at the **midpoint slice of each cell** gives the actual compact, time-modulated reference
\[
 \widehat T=C e^{W} C,\qquad
 Z=\operatorname{Tr}T^4=\operatorname{Tr}A^{4h},\quad
 \widehat Z=\operatorname{Tr}\widehat T^4.
\]
The four additions are to unmarked spatial slices; all ordinary temporal plaquettes and all other magnetic factors are unchanged. In temporal gauge this follows simply by splitting at each genuine slice: multiplication by \(e^W\) joins the two existing physical kernels. W is gauge invariant, so multiplication preserves that physical space. This is not a uniform per-slice deformation, and no continuity between distinct original theories is assumed. For a comparison at fixed transferred momentum require W invariant under the same spatial translations. Without that hypothesis one may compare absolute frequencies only.

Subtract a constant from W, if useful, and set \(v=\|W\|_\infty\) for the centered bounded multiplier, constant shifts scaling the corresponding mark and transfer together. The actual order \(e^{-v}T\le\widehat T\le e^vT\) gives
\[
 e^{-4v}\le \widehat Z/Z\le e^{4v},\qquad
 \|\widehat H-H\|\le v/\tau,\quad
 H=-\tau^{-1}\log T,\ \widehat H=-\tau^{-1}\log \widehat T .
\]
The logarithm is taken on the common true positive support; the same log-order form argument as in the cited clock theorem works even when eigenvalues approach zero. The period comparison is exact and does not require uniform upper bounds on \(Z,\widehat Z\). No finite-volume sector is removed.

## 2. Keep the complete source on the unmodified side

Let \(F\) be the prescribed signed native stress mark, assembled using its actual mesh multiplier, local coefficients and actual transports in the [native temporal-gauge kernel](2026-12-11-native-temporal-gauge-marked-core.md). Keep the same functional on the fields in both laws, not a refitted stress in the reference. Choose its actual core of duration \(d_0\) inside the **second half of the marked cell**, with real positive clearances from the seam and end; its support and all connectors avoid the seam. Use \(D\) for the fixed original half-cell marked operator from that seam to the end (duration \(\tau/2\), including its real unmarked padding). The full marked operators compared at the same cell boundaries are exactly
\[
 M= C D,\qquad \widehat M=C e^W D.
\]
The order of factors is time order. One can verify it independently by opening the original nearest-slice integral through the unmodified gauge-projected endpoints and inserting the changed **seam** action only. The reflected mark is the adjoint on the reflected cell, \(\widehat M^*=D^*e^W C\). The full marked operator need not be self-adjoint in this placement. The positive oriented spectral readout of a mark and its adjoint still uses \(|M_{ij}|^2\). Constant transfer factors and signed-source coefficients are retained throughout.

Set \(S_D=Z^{-1/8}\|D\|_{8}\) (Schatten). This is a physically normalized separated signed-source budget. Its exact eighth power is \(\operatorname{Tr}[(D^*D)^4]/Z\), a genuine period-B signed reflected test with eight half-cell bodies. All field stencils remain separated because the source avoids the endpoints, even at a reflection. The existing [higher reflected budgets](2026-12-03-native-higher-schatten-arcs.md) describe the corresponding padded estimate; for related matrix inequalities see [Araki](https://doi.org/10.1007/BF01045887). A uniform bound on \(S_D\) as the selected physical period changes is an independent input; this identity alone does not supply it. No coincident eight-source moment or \(S_\infty\) relaxation is made.

Because \(\|C\|_8=Z^{1/8}\), use actual \(8,\infty,8\) Hölder with \(r=(Z/\widehat Z)^{1/4}\in[e^{-v},e^{v}]\):
\[
 \|\widehat Z^{-1/4}\widehat M-Z^{-1/4}M\|_4
 = Z^{-1/4}\|C(r e^{W}-I)D\|_4
 \ \le(e^{2v}-1)S_D .
\tag{1}
\]
Also \(\|\widehat Z^{-1/4}\widehat M\|_4\le e^{2v}S_D\) and the original mark has norm at most \(S_D\). This pays the **signed marked difference** in the same physical representation. It neither replaces D by the integral of \(|F|\) nor assumes pointwise source positivity. Both laws are actual compact Wilson path laws on the declared geometry, with the reference exact at the four seams.

## 3. Forward anchor and aggregate spectral error

For the earlier relative-clock comparison set the marked duration \(c=\tau=B/4\) and choose exterior operator heat guards \(L+R_0=\tau\), \(R_0>0\) fixed physically, \(L>0\). Fractional coarse guards are functions of the true positive macro transfer, not a claim of uniform microscopic time translation in the seamed reference. In the original one-step law choose the same sequence of admissible core placements with fixed bounded positive physical post-core blank \(\rho\). If \(P_F\) is the complete original kernel for the short core,
\[
 D=e^{-(\tau/2-d_0-\rho)H}P_F e^{-\rho H},\qquad
 z=Z^{-1/2} e^{-(B/2-d_0-R_0-\rho)H}P_F e^{-(R_0+\rho)H}.
\]
Here \(H=-\tau^{-1}\log A^h=-a^{-1}\log A\); all the growing extra padding is on the **initial-energy** side. Thus the positive forward weight differs from placing all spare time on the initial side by \(e^{-2(R_0+\rho)\omega}\), with \(\omega=E_j-E_i>0\). On a fixed positive momentum annulus with \(\omega\) in the target near-null band, this factor is uniformly bounded above and below if \(R_0,\rho\) stay bounded. Placing the source near the wrong end of the cell could instead multiply the desired signal by an unboundedly small \(e^{-cB\omega}\); that is explicitly not used.

For the same compactly supported positive detuning filter of width \(\delta\) used in the clock theorem, denote the positive readouts \(J,\widehat J\). The complementary signed two-frequency problem can be handled only after a separate valid polarization; here the source is the complete signed physical operator before taking its positive reflected square. From (1) and the clock error,
\[
 |\sqrt{\widehat J}-\sqrt J|
 \le S_D\big[e^{2v}-1+2e^{2v}v(1+C_g/(\tau\delta))\big].
\tag{2}
\]
In particular when the cooling scale satisfies \(B\delta\ge c_*>0\), the amplitude difference is bounded by \(C S_D v\) for small \(v\). This includes all common thermal energies at the **same** period; no large-energy projection or vacuum-normalized substitution was made. With independent bounded \(S_D\), an actual reference \(O(\delta^{1/2+\eta})\) energy-density shell estimate, and \(v=O(\delta^{1/4+\eta/2})\), (2) makes the comparison small enough for the [positive energy-density route](2026-12-10-native-positive-energy-density-shell.md). The assessed continuum, cone, and volume hypotheses of that route still apply. In particular the choice of seams is not itself a mechanism for small reference weight.

## 4. Two controls that delimit the result

**Do not move the change into an interfering signed core.** Take a real strictly positive three-state kernel \(A_\varepsilon\) with orthonormal eigenvectors
\[
 u_1=(1/2,1/2,1/\sqrt2),\quad
 u_2=(1/2,1/2,-1/\sqrt2),\quad
 u_3=(1/\sqrt2,-1/\sqrt2,0)
\]
and eigenvalues \(1,\lambda,\varepsilon\) for fixed \(\lambda\in(0,1)\) and small \(\varepsilon>0\). All entries are positive for \(\varepsilon<(1+\lambda)/2\); the transfer is positive definite. Use \(F=\varepsilon^{-1}\operatorname{diag}(1,-1,0)\) and \(D=A_\varepsilon F A_\varepsilon\). The whole leading two-sector block of D vanishes by the signed cancellation and its remaining entries stay bounded (the low heat on the third mode appears on the right or left). Thus every fixed original normalized Schatten norm of D is uniformly bounded. If the small factor \(e^{v\operatorname{diag}(1,-1,0)}\) is instead inserted **inside** that marked route, the new core \(D'=A_\varepsilon e^{v\operatorname{diag}(1,-1,0)} F A_\varepsilon\) has
\[
 \langle u_1,(D'-D)u_2\rangle = \lambda\sinh(v)/(2\varepsilon).
\]
The two-sector comparison transfer \(A_\varepsilon e^{v\operatorname{diag}(1,-1,0)}A_\varepsilon\) is still relatively close to \(A_\varepsilon^2\), and at any fixed period the traces and normalized source scalar factors stay bounded away from zero and infinity. Even taking \(v=\sqrt{\varepsilon}\) gives a diverging original-coordinate source error. This is an off-diagonal core difference, not just an arbitrary scalar that the filter removes. It is a finite positive-kernel obstruction to inferring (1) for an *interior* source perturbation from the original signed norm. It need not be a native stress source.

**No inexpensive dense change is implicit.** On any even spatial three-torus, compare the identity links to the center-valued field with direction-i links \((-1)^{x_j}\mathbf1\), \(j\ne i\), all other links identity. Only the i,j spatial plaquettes pick up minus signs. A uniform per-plaquette coupling variation of magnitude \(|\Delta\beta|\) at a seam therefore has centered oscillation norm at least \(|\Delta\beta|\,|\Lambda_{\rm spatial}|\) even before any source estimation, by comparing those two genuine compact configurations (and open neighborhoods by continuity). Thus (2) is not a license to cancel the full magnetic action on a large seam or a replacement for source-weighted exceptional-field control. It remains compatible with Maxwell, massive, hidden-sector and raw-alignment countertests.

The missing interacting requirement is a reference with an **actual improved near-null bound** and sufficiently small declared seam cost, or an independent physical mechanism not requiring these comparisons. No estimate of the unaltered exterior means, inverse-5/2 moment, null exclusion or common mass threshold is claimed.

[Verification fixtures](verify-wilson-four-seam-signed-source.mjs): 80 exact-placement finite-cycle trace comparisons, 80 corresponding signed Schatten checks, 20 inside-core cancellation tests and 30 complete center-field lattice cases. These are independent formula cross-checks, not external review or simulations of four-dimensional Yang–Mills.
