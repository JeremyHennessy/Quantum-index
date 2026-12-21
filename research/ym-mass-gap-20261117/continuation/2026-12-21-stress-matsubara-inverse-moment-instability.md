# Exact finite stress readouts and uniform imaginary-frequency accuracy do not control the missing inverse moment

December 21 UTC · Track A A1/C/D1 · falsification of a proposed ambient continuation shortcut. First identify the exact unchanged Wilson readout to which the obstruction applies; then construct a **positive** comparison with the same local Hamiltonian and uniformly gapped vacuum.

## 1. Original source, no changed normalization or deleted common bands

Let \(S\) be the actual normalized self-adjoint rest source at fixed finite spatial regulator and original period \(B\), in the ordered compact Hamiltonian setting. Use its full positive-frequency dissipative measure
\(\mu(d\omega)=\sum_{i,j:E_j>E_i}(p_i-p_j)|S_{ij}|^2\delta_{E_j-E_i}(d\omega)\), \(p_i=e^{-BE_i}/Z_B\). All common thermal energies are included. Remove only the exact equal-energy block before taking the zero Matsubara coefficient, not every mode with small positive frequency. No source renormalization is done. The exact scalar KMS formula used in the [Wilson Matsubara calculation](2026-12-12-wilson-nonzero-matsubara-screen.md), pairing both frequency directions, gives
\[
 \mathcal S(z)=\int_0^\infty \frac{\rho(dx)}{x+z},\qquad
 x=\omega^2,\qquad \rho=(\omega\mapsto\omega^2)_*(2\omega\,\mu),\qquad z=\nu_n^2 .
\]
Here the zero readout is the **plateau-subtracted** \(\int x^{-1}\rho(dx)\), the first dissipative commutator moment is \(\frac12\int\rho(dx)\), and the wanted low inverse-fifth positive-frequency test is \(\frac12\int_{(0,1]}x^{-3}\rho(dx)\). The last variable conversion applies to this frequency test; it is not a new identification with an auxiliary operator's spectrum. At finite regulator the off-diagonal identity with the bounded magnetic representative justifies the Gibbs expansion for the complete signed rest readout. For a finite first moment the leading large-\(z\) coefficient is the mass of \(\rho\). If finite, \(\mathcal S''(0^+)\) sees the inverse cubic moment (including the finite high part); real positive-axis accuracy of \(\mathcal S\) need not control this derivative.

## 2. Explicit positive perturbation, preserving exact constraints

Fix any finite distinct \(z_1,\ldots,z_m>0\), including any selected original Matsubara points, and take \(m+2\) fixed distinct anchor locations \(x_k>1\), with fixed strictly positive weights \(b_k\). For \(0<\delta<1/2\) and small \(\epsilon>0\) define
\[
 R_\delta(z)=
 \frac{(-1)^{m+1}\epsilon\delta\,z\prod_{j=1}^m(z-z_j)}
 {(z+\delta)\prod_{k=1}^{m+2}(z+x_k)} .
\]
Its real partial-fraction residues at the negative poles give a signed measure \(r_\delta\). The residue at \(-\delta\) is
\(\epsilon\delta^2\prod_j(\delta+z_j)/\prod_k(x_k-\delta)>0\), comparable to \(\epsilon\delta^2\); each anchor residue has absolute value at most \(C\epsilon\delta\) since the anchors are fixed and separated. Since \(R_\delta\) is \(O(z^{-2})\), the mass perturbation is exactly zero. Its exact zeros at \(0,z_1,\ldots,z_m\) preserve the static and the selected readouts. For **all** real \(z\ge0\), use \(z/(z+\delta)\le1\) and the two-degree surplus in the remaining rational function to get
\[
 \sup_{z\ge0}(1+z)^2 |R_\delta(z)|\le C\epsilon\delta.
\]
Now choose a decreasing geometric sequence \(\delta_j=e^{-dj}\) with \(d>0\) large enough that \(\delta_1<1/2\). The measure \(\rho_1=\rho_0+\sum_j r_{\delta_j}\), \(\rho_0=\sum b_k\delta_{x_k}\), is positive for sufficiently small \(\epsilon\); only the finite positive anchor weights are reduced, by a summable small amount. The mass, static readout and **all** specified finite exact data agree. The displayed weighted norm differs by at most \(C\epsilon\sum_j\delta_j\), including every unsampled Matsubara frequency and, stronger, the whole \(z\ge0\) axis. But the baseline has no low weight, while \(\int_{(0,1]}x^{-3}\rho_1(dx)\) diverges since each soft atom contributes at least \(c\epsilon/\delta_j\). There is no atom at zero. Keeping just one atom instead produces arbitrarily large finite values as \(\delta\downarrow0\) under coefficient differences tending to zero.

One can also make the exact original-period **Euclidean** correlators uniformly close on the entire circle, not merely selected Fourier values. On \(0\le\tau\le B\), the kernel multiplying \(\rho\) is \((e^{-\omega\tau}+e^{-\omega(B-\tau)})/[2\omega(1-e^{-B\omega})]\). Its magnitude on soft atoms is at most \(C_B/x\), so the soft error is at most \(C_B\epsilon\sum\delta_j\); the anchors contribute the same order with a fixed constant. No claim of equality of the exact complete data is made. This is consistent with the classical [Baym–Mermin uniqueness result](https://ndlsearch.ndl.go.jp/books/R100000136-I1360292620612412416) for admitted analytic functions with exact infinite data and with the general ill-conditioning studied by [Silver, Sivia and Gubernatis](https://doi.org/10.1103/PhysRevB.41.2380).

## 3. Fixed gapped local Hamiltonian realizing both measures

The positivity test can be made in a single common, translation-invariant, strictly onsite Hamiltonian. On each site use a vacuum \(|0\rangle\) of energy 0, finite distinct anchor doublets of energies \(E_k,E_k+\sqrt{x_k}\) with \(E_k\ge1\), and soft doublets of energies \(j+c_0,j+c_0+\sqrt{\delta_j}\), \(c_0\ge1\), all in a Hilbert-space direct sum. The Gibbs trace per site is finite for every \(B>0\); the product vacuum gap is at least 1 uniformly in volume. For a prescribed atom weight \(w\) at \(x=\omega^2\) in \(\rho\), put a real off-diagonal matrix element of squared size
\[
 \frac{w Z_{\rm site}}{2\omega e^{-B E}(1-e^{-B\omega})}
\]
only between the two excited levels of that doublet. Set the other elements, including on the vacuum, to zero. With \(d>B\), this is bounded on the soft doublets: \(w=O(\epsilon\delta_j^2)\), denominator comparable to \(e^{-Bj}\delta_j\), hence squared amplitudes \(O(\epsilon e^{Bj}\delta_j)\). The same fixed onsite and many-body Hamiltonian serves both sources, and after choosing each source at that chosen original period the operator stays fixed; equality of readouts at other periods is not claimed. Over a finite torus use exactly \(V^{-1/2}\sum S_x\), as in the rest normalization. The Gibbs state is a product; local expectations vanish and disjoint-site correlations factor, so the normalized connected correlator, retarded response, and dissipative measure are exactly their single-site versions. Both sources have zero stationary block, identically zero vacuum response and exact retarded locality, and every soft line is an excited-to-excited transition with the correct detailed balance. If desired one can append the same identical independent gapped vacuum-visible response in both systems without changing any comparison.

Consequently no inference to the missing inverse moment can follow solely from finite exact Euclidean samples, a controlled static term and first moment, uniform absolute readout errors, a uniform vacuum gap, and retarded spatial locality. This control does not assert existence of these compensating changes for the **fixed Wilson source**. It specifies what a new ambient proof must use: an estimate that cannot tolerate this scale of soft mass, such as a genuinely dynamical near-resonance bound, not another improved error bar in a non-infrared norm.

[Replay](verify-stress-matsubara-inverse-moment-instability-2026-12-21.mjs) independently checks 11,088 exact BigInt rational assertions for partial fractions, positive soft residues, preserved mass and readouts. The original-source pairing, analytic estimates and fixed local Hamiltonian realization are proved above, not inferred from the fixture. Internal verification only; no originality claim.
