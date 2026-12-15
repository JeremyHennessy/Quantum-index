# Many nonzero-momentum signed Wilson probes survive in a shrinking hot window

December 15, 2026 UTC · Track A C/D1 · exact base 07e55358c31e9a9400e1effcb3d9148f0da2718c. Compact SU(2), filled cubic tori \(4\mid L,\ L\ge8\), the unchanged original thermal period and Gauss law. Take time refinement and then the hot electric limit at each fixed spatial graph. These are literal dimensionless signed marks, not the calibrated continuum trace.

**Result.** At every sufficiently large spatial size and for all but \(O(\zeta^2)\) logarithmic measure of \(z\in[\zeta/2,\zeta]\), a **whole growing space** of original signed moving probes has order-one spectral norm within \(CzL^{-3/4}\) of zero per unit source norm. The space has dimension \(\asymp L^{3/4}\), uses no rest mode, and its projected signal survives subtraction of all static configuration observables. The good set is common to the entire space. For almost all of each small interval except the same quantitative exceptional measure, one fixed \(z\) works on an unbounded subsequence of any prescribed sizes. The window still includes the entire time-invariant block: the result does **not** prove any lower on strictly positive weight or conflict with a physical mass gap.

## 1. Select a common coupling by charging the original, unsubtracted pressure

Let \(K=\sum_e |p_e|^2\), \(F_p=\operatorname{tr}(U_p)/2\), \(W_p=1-F_p\), \(W=\sum_pW_p\), and \(H=K+zW\). Use the [true hot Gauss clock](2026-12-14-wilson-hot-gauss-dynamics.md); \(\pi_z\) is its actual reduced Gibbs law, the original \(z=Bg\). Let \(N=L^3\). Use the reduced position measure at \(z=0\), not the Haar product, and set
\[
 p_L(z)=N^{-1}\log E_{0}\exp(z\sum_p F_p), \qquad
 \chi_L(z)=p_L''(z)=N^{-1}\operatorname{Var}_z W.
\]
At fixed tori this exact original pressure differentiates without removing any exterior field. In invariant edge cotangent coordinates, center flips preserve the Gauss Gaussian and the adjoint determinant. Given all adjoint links, write \(F_p=\eta_p F_p(\widehat U)\); the conditional sign law is proportional to \(\exp(z\sum_p\eta_pF_p(\widehat U))\). Pick one sign in \(p\) and condition on all other signs. Its conditional tanh field has absolute argument at most \(4z\), since a link meets four faces and \(|F_p|\le1\). Thus \(|E_zF_p|\le4z\), uniformly over all adjoint configurations, and \(p_L'(0)=0\). Convexity and the actual coupling derivative give
\[
 \int_0^\zeta z\chi_L(z)\,dz
 \le\zeta\, [p_L'(\zeta)-p_L'(0)]\le12\zeta^2 .
\]
In particular for any fixed \(\eta>0\), the set
\(B_L=\{z\in[\zeta/2,\zeta]: z^2\chi_L(z)>\eta^2\}\)
has \(dz/z\)-measure at most \(12\zeta^2/\eta^2\). This bound includes contact terms; inverse-coupling **spectral** integration is never attempted here. It controls a susceptibility only after multiplying by the original magnetic coefficient squared. No \(z\)-by-\(z\) pressure bound is claimed.

## 2. One pressure event for a growing family with the exact native weights

Let \(K_L=\lfloor L^{1/4}/8\rfloor\), for sufficiently large \(L\), and let \(\mathcal F_L\) be the real mean-zero Fourier subspace with integer wavevector components in \([-K_L,K_L]\). Its real dimension is \((2K_L+1)^3-1\asymp L^{3/4}\), and every \(f\in\mathcal F_L\) has \(\|\nabla_{\rm lat}f\|_2\le C L^{-3/4}\|f\|_2\). Keep the actual edge average \(a_e\) and four-corner face average \(b_p\) of \(f\). Write \(T_f=\sum_e a_e|p_e|^2\), \(M_f=z\sum_p b_pW_p\), \(H_f=T_f+M_f\), \(S_f=T_f-M_f\) and circle for actual Gibbs centering.

The [cubical magnetic pressure bound](2026-12-14-wilson-hot-radial-weighted-pressure.md) follows from the known [positive three-axis dissemination](2026-12-14-wilson-localized-ambient-signed-pressure.md) with the Gaussian coefficients unchanged and only the compact plaquette coefficients perturbed. It bounds the variance of an arbitrary cube-shared \(W\) packet by \(\chi_L(z)\|f_{\rm cube}\|_2^2\) with no positivity assumption on noncollinear covariances. To compare to the native source, assign each Fourier mode of \(f\) to shifted cube centers by its exact phase; this defines real \(f_{\rm cube}\) with the same square norm. Refer two coefficient stencils to the same face center of orientation \(ij\), with perpendicular direction \(l\). Their multipliers are respectively \(\cos(k_i/2)\cos(k_j/2)\) and \(\cos(k_l/2)\). Their difference is \(O(\max_i |k_i|^2)=O(L^{-3/2})\). By Plancherel across each orientation, followed by Cauchy on the \(3N\) faces, the difference of stencils is at most \(C\|f\|_2\) in \(\ell^1\). Bounded \(W_p\) and contraction of centering therefore give
\[
 \|M_f^\circ\|_2\le z\sqrt{\chi_L(z)}\|f\|_2+Cz\|f\|_2
 \le(\eta+C\zeta)\|f\|_2\quad(z\notin B_L).
\]
This jointly controls the actual magnetic source over the whole Fourier space, not merely a finite list of Fourier modes selected by observing their response.

## 3. Unweighted projection of the complete signed source

Let \(Q\) subtract conditional position expectation; on the enlarged static space the same argument includes all auxiliary radius data because the momentum is independent of them conditional on the links. These are static conditional projections, not dynamical substitutions. By the earlier [transported Gauss loop](2026-12-14-wilson-hot-slow-density-innovation.md), for a fixed family of edge-disjoint faces the conditional variance of \(T_f\) is at least one half the sum of the squared face weights. Use only the \(xy\) orientation and divide into the two checkerboard classes \(x+y\bmod 2\) (valid periodically, since \(L\) is even). Each class separately provides an orthonormal loop family for every compact connection. Taking the maximum of the two sums shows
\[
 \|QH_f^\circ\|_2^2\ge\tfrac14\sum_{p\parallel xy}|b_p|^2\ge c_0^2\|f\|_2^2,
\]
since the corner average multiplier is uniformly bounded below on \(\mathcal F_L\). This is independent of every exterior field. The [actual energy current](2026-12-14-wilson-hot-kinetic-annulus.md) satisfies \(\|LH_f\|_2\le C_c z\|\nabla_{\rm lat}f\|_2\). Let \(P\) project onto \(|u|\le \ell_L=C_*zL^{-3/4}\) in the actual hot clock, with \(C_*\) fixed large enough that \(\|(1-P)H_f^\circ\|\le(c_0/4)\|f\|_2\) by the spectral theorem. We do not infer a low-frequency upper by dividing by a low cutoff. Instead use only contraction of \(Q\) and \(P\), their not necessarily commuting, and exactly \(S_f=H_f-2M_f\):
\[
 \|QP S_f^\circ\|_2
 \ge \|QH_f^\circ\|_2-\|(1-P)H_f^\circ\|_2-2\|M_f^\circ\|_2
 \ge (c_0/2)\|f\|_2 .
\]
Here choose \(\eta\) and then \(\zeta\) small absolute constants. This is an unweighted **lower** for the full original signed source; it is not a derivative norm or a lower for the unsigned energy density substituted in its place.

The lower yields \(\dim\mathcal F_L\) independent directions in \(PS^\circ(\mathcal F_L)\) with a uniform minimum singular value, even after \(Q\). All zero-momentum observables, including every function of the *total* energy, are exactly orthogonal to \(PS^\circ(\mathcal F_L)\) before \(Q\), by translation invariance and commutation of \(P\) with translations. Removing any additional prescribed subspace of dimension \(r\) from the low-window observation can be made harmless on a source subspace of codimension at most \(r\), by intersecting with the kernel of that projection (do the same after \(Q\) if that is the chosen observation). This does not bound the dimension of the true time-invariant subspace in a **moving** sector. It excludes a bounded list of collective offsets, not an extensive null space.

For any prescribed \(L_j\to\infty\), the set on which this good-set argument fails for all sufficiently large \(j\) is \(\liminf_j B_{L_j}\) and has measure at most \(12\zeta^2/\eta^2\) on the same fixed logarithmic interval, by Fatou for indicators. Outside it a single fixed \(z\) works for infinitely many \(j\); no assertion about every \(z\) or the whole sequence. At fixed graph and such \(z\), the established original forward Bohr weak convergence transfers the lower to the open enlarged hot window, using a nonnegative continuous cutoff equal to one on \([-\ell_L,\ell_L]\). Polarization on the finite-dimensional real packet space and convergence of its matrix entries give a simultaneous lower on that fixed graph, with no uniform quantum error as \(L\) grows. The physical band has width \(O(hz L^{-3/4}/B)\), \(h=\sqrt{B\Delta}\).

## 4. Exact scope and decisive next test

The preceding local free primitive isolates the center-even same-face torque. This result does **not** bound that torque separately; it bypasses the free expansion and shows that a broad uniformly vanishing **zero-inclusive** estimate on the intact signed source would be false on the stated good sets. A commuting extensive example with a local conserved energy in every cell can put all the surviving moving directions exactly at zero even when the global energy is orthogonal. The pinned harmonic comparison in the earlier slow-density report illustrates a different possibility: an honest small positive band may survive in energy but cancel in signed stress. Neither is a Wilson spectral computation. Maxwell, logarithmically soft spectra and hidden states remain valid controls. No bound for the inverse-5/2 moment, zero-atom exclusion, common threshold, or four-dimensional continuum theory follows. Next, isolate an **actual moving zero block versus sharp low Bohr masses** in these particular source packets, or a controlled fixed-physical signed renormalization that changes this diagnostic, rather than proving a stronger zero-inclusive lower in the same hot units.

[Checks](verify-wilson-hot-moving-signed-window-2026-12-15.mjs): 5,584 periodic checkerboard plaquettes, 141 exactly compared cube/native Fourier multipliers, 42 pressure-integration fixtures, six dimension/error checks and 120 spectral cut/countermodel fixtures. They verify the geometric and analytic reductions, not an empirical Wilson frequency spectrum.
