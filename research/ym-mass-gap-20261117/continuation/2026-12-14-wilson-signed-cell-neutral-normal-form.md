# Local second-order dressing of the neutral magnetic contribution to the full Wilson signed cell

December 14, 2026 UTC · Track A D1/C · exact base 06f8c3801a87593b50de66201c4fda03b45e8e85. Ordered time-continuum, actual finite spatial compact SU(2) Wilson Hamiltonian. Research-only.

**Result.** The new neutral cancellation can be converted into an **unweighted** upper on a specified positive Bohr band for the complete signed ordered Hamiltonian cell, averaged over spatial momenta. The electric label projection is used only to build explicit local correctors, never to cut the physical spectrum. No small total magnetic norm or fixed-volume spectral cluster separation is required. At weak magnetic strength and sufficiently small momentum-to-frequency ratio, the total band amplitude is quadratic in the local coupling down to the frequency scale \(g^2/\Delta\). A second local corrector supplies the extra power in the remainder that permits this scale. This is not an infrared bound down to zero, an estimate for the physical light cone at native coupling, or the complete four-dimensional renormalized scalar.

## 1. Native geometry and precise band

Use the [Hamiltonian normalization and opposite-edge current](2026-12-12-wilson-opposite-edge-thermal-current.md#1-exact-original-setting-divergence) on a finite nonaliasing periodic cubic spatial lattice, with probability Haar, full Gauss invariance and original Gibbs \(\rho=e^{-BH}/Z_B,\ B\ge B_0>0\). Put \(K=\sum_e K_e=-\Delta\sum_e\Delta_e\), where the second \(\Delta_e\) denotes the link Laplace operator, \(U=\sum_p U_p\), \(U_p=1-\operatorname{tr}_2 U_p^{\rm hol}\), and \(H=K+gU\), \(g>0\). Thus \(K/\Delta\) has integer spectrum. Use \(V=|\Lambda|\) for the spatial site count and \(f_k(x)=V^{-1/2}e^{ikx}\). Define the literal corner-averaged packet
\[
 K_f=\sum_e\overline f_e K_e,\quad U_f=\sum_p\overline f_p U_p,\quad
 H_f=K_f+gU_f,\quad S_f=H_f-2gU_f .
\]
The bars are spatial endpoint/corner averages, **not** conjugation. The \(g\) and \(\Delta\) are the actual energy units in the ordered Hamiltonian. Any further physically prescribed normalization must be charged explicitly.

Take \(0\le h(\omega,k)\le1\) supported in \(0<\delta\le\omega\le\Delta/2\), and set \(R_h=\sup_{h>0} d(k)/\omega\), \(d(k)=(\sum_\nu|e^{ik_\nu}-1|^2)^{1/2}\). Define
\[
 \mathcal N_h(A)^2=\frac1V\sum_{k,i,j}h(E_j-E_i,k)\rho_i
       |\langle\psi_j,A_{f_k}\psi_i\rangle|^2 .
\]
Here \((E_i,\psi_i)\) are exact eigenpairs of \(H\). Every common hot input stays in the positive sum. On this positive band the midpoint weight is smaller. The \(1/V\) in front of the momentum sum is essential; a pointwise unweighted estimate for one arbitrarily chosen \(k\) does not follow by dropping it.

## 2. Second local homological correction, with the surviving commutators shown

Use \(\mathsf P_0\) for the zero grade of \(K\) and \(\Gamma\) for its sawtooth inverse on the other grades from the [previous rigorous local inverse](2026-12-14-wilson-collective-neutral-gradient-debit.md#1-actual-wilson-operators-and-the-local-inverse). They preserve the actual support of a bounded local operator and gauge invariance; \(\|\Gamma C\|\le \pi\|C\|/(2\Delta)\) and \([K,\Gamma C]=C-\mathsf P_0 C\) on the graph domain. In particular \(A_p=\mathsf P_0 U_p\) and \(\mathsf Y_p=\Gamma U_p\) are bounded. Define
\[
 U_0=\mathsf P_0 U,\quad U_\ne=U-U_0,\quad Y=\Gamma U,\quad
 X_f=\mathsf P_0 U_f,\quad Y_f=\Gamma U_f,\quad
 W_f=\mathsf P_0[U_\ne,Y_f],\quad W=W_1 .
\]
Products and commutators here are genuine physical ones. The total \(Y\) is not claimed to have a volume-uniform norm; it appears only inside connected commutators of bounded local terms.

Define
\[
 J_f=[U_0,X_f],\quad
 L_f=[U,[Y,X_f]]+\tfrac12[U,W_f],\quad
 N_f=\mathsf P_0 L_f,\quad Q_f=\Gamma L_f .
\]
The critical zero-grade identity is
\[
 \mathsf P_0[U,[Y,X_f]]=\tfrac12[W,X_f],\qquad
 N_f=\tfrac12\{[W,X_f]+[U_0,W_f]\}.                             \tag{1}
\]
First, \(Y\) has no zero grade and \(X_f\) commutes with \(K\), so the \(U_0\) part of the first bracket is zero after projection. For the remaining \(U_\ne=[K,Y]\), apply Jacobi to \(\mathsf P_0[K,[Y,[Y,X_f]]]=0\). It implies
\(\mathsf P_0[Y,[U_\ne,X_f]]=-\mathsf P_0[U_\ne,[Y,X_f]]\).
The other Jacobi identity now gives precisely the factor \(1/2\) in (1). The argument does not select any specific Clebsch labels in the neutral space.

For the corrected source
\[
 \mathcal X_f=X_f-g[Y,X_f]-\tfrac g2 W_f+g^2 Q_f,
\]
one then obtains the **exact** identity
\[
       [H,\mathcal X_f]=gJ_f-g^2N_f+g^3[U,Q_f].                  \tag{2}
\]
Indeed the first correction cancels \(g[U_\ne,X_f]\) exactly because \([K,X_f]=0\). The next correction contributes the missing \(-g^2[U,W_f]/2\). The last one subtracts the nonzero grade of \(L_f\), leaving (1). This does not rely on a convergent approximate block diagonalization. On \(D(K)\) the nested operators used for Jacobi preserve the graph domain; the relevant commutators with \(K\) are bounded by construction. The familiar homological setup is related to the [static large-energy expansion of Abanin et al.](https://arxiv.org/abs/1509.05386); the actual local source identities and equilibrium use here are different from a long-time dynamics estimate.

Both \(J_f\) and \(N_f\) are finite-range sums of **differences of the actual packet weights**, as can be checked before any thermal trace. Write \(W_f=\sum_{p}\overline f_p W_p\) with \(W_p=\mathsf P_0[U_\ne,\mathsf Y_p]\), supported in a fixed neighborhood of \(p\), \(\|W_p\|\le C/\Delta\). Then
\[
 J_f=\tfrac12\sum_{p,q}(\overline f_q-\overline f_p)[A_p,A_q],\quad
 N_f=\tfrac12\sum_{p,q}(\overline f_q-\overline f_p)[W_p,A_q].
\]
For \(f=1\) both vanish exactly. If \(f=f_k\), fixed displacements and corner averages express each difference as \(f_k(x)\) times a finite sum of phase differences bounded by \(C d(k)\). The underlying finitely many local operator templates are independent of \(k\). All terms without a gradient have fixed support as well: after factoring \(f_k\) and the unit-modulus corner coefficients, \([Y,X_f]\) and \(W_f\) cost \(C/\Delta\) locally, and \(Q_f\) and \([U,Q_f]\) cost \(C/\Delta^2\). These claims follow by retaining only overlapping supports at each of the finitely many brackets. They are not norm estimates for multiplying arbitrary thermal words by an extensive operator.

## 3. All-hot, momentum-averaged bound on the complete signed cell

For a bounded template \(A_x\), spatial Parseval gives
\[
 \frac1V\sum_k \operatorname{Tr}\rho A_{f_k}^*A_{f_k}
       = \frac1V\sum_x\operatorname{Tr}\rho A_x^*A_x
       \le \sup_x\|A_x\|^2.
\]
Use the same inequality with a physical spectral mask by first enlarging to the whole positive sum, and move any scalar ratio bounded on the mask outside the norm. On the positive band, (2) together with \(\omega(\mathcal X_f)_{ji}=[H,\mathcal X_f]_{ji}\) yields
\[
 \mathcal N_h(g X)\le C\left[
      \frac{g^2}{\Delta}+\frac{g^3}{\Delta^2}
         +(g^2+g^3/\Delta)R_h
         +\frac{g^4}{\Delta^2\delta}\right].                     \tag{3}
\]
The first two terms are the difference between the original neutral source and its corrected version, not changes of source normalization. Every coefficient and power of \(g\) is carried explicitly.

The charged complement has \(\mathcal N_h(g(U-X))\le Cg^2/\Delta\) on the same band. To check the volume factor, extend the [local nonzero-grade argument](2026-12-13-wilson-local-charge-low-band.md#2-all-thermal-inputs-at-the-actual-bohr-window) by applying spatial Parseval *before* the input Gibbs sum. For a fixed input eigenvector, each Fourier component in the kinetic time variable satisfies \((\omega-r\Delta)(U_{f,r})_{ji}=g[U,U_{f,r}]_{ji}\). Cauchy–Schwarz over \(r\ne0\) costs \(C/\Delta^2\) in the square on \(\omega\le\Delta/2\). Sum over outputs and both Fourier axes; Parseval in kinetic time and space turns the resulting norm into the average of \(\|[U,V_t U_x V_t^*]\psi_i\|^2\) for the finitely many anchored plaquette templates. Only touching terms of \(U\) occur, so that bound is uniform volume. Use bounded Fejér sums and Fatou for the physical spectral sum, then sum the same original \(\rho_i\). No conclusion of this step concerns the exact \(r=0\) component, which is why (3) is needed.

Finally the exact conserved-energy cell relation gives
\[
 [H,H_f]=g\sum_p\sum_{e\in p}(\overline f_p-\overline f_e)[K_e,U_p].
\]
For the \(\mu\)-edge at the lower end of a \(\mu\nu\) plaquette based at \(x\), its Fourier factor is \(f_k(x)(1+e^{ik_\mu})(e^{ik_\nu}-1)/4\); it has the opposite sign at the upper edge. Thus \(\mathcal N_h(H_f)\le C_E g R_h\) with \(C_E\) a local first-derivative Gibbs budget. This budget can be paid at fixed ordered parameters without postulating small fields. The product rule on the smooth physical core bounds the square of each \([K_e,U_p]\) on a vector by \(C\Delta^2(1+\|\nabla_e\psi\|^2)\) for unit \(\psi\). At finite regulator the actual energy eigenfunctions are smooth by ellipticity and the smooth bounded potential; the Gibbs sums use the following volume-free control. Positivity of \(U\), a constant gauge-invariant trial for the vacuum, and Gibbs convexity give
\[
 \frac{\operatorname{Tr}(\rho K)}V
 \le \frac2{BV}(\log Z_H(B/2)-\log Z_H(B))
 \le Cg+\frac6{B_0}\log\operatorname{Tr}_{L^2(SU(2))}
                  e^{-(B_0\Delta/2)(-\Delta_e)} .
\]
Use \(H\ge K\) for the upper partition and the full product heat trace as an upper bound on the physical one; only the log partition per site is used, not a bounded heat trace across volumes. There are three oriented independent positive edges per site in the cubic lattice. Hence \(C_E\) is uniform in volume and \(B\ge B_0\), with its explicit dependence on \(\Delta,g,B_0\). Combining the three contributions in the true Hilbert norm yields
\[
 \boxed{\displaystyle
 \mathcal N_h(S)\le C_E' g R_h+C\left[
 \frac{g^2}{\Delta}+\frac{g^3}{\Delta^2}
       +(g^2+g^3/\Delta)R_h+\frac{g^4}{\Delta^2\delta}\right].}    \tag{4}
\]
Plotting or guessing an exact thermal gap is not part of this estimate.

## 4. Capability and boundaries

In the controlled weak local regime \(g\le c\Delta\) with \(B_0\Delta\) bounded below, \(C_E'=O(\Delta)\). On masks where \(\delta\gtrsim g^2/\Delta\) and \(R_h\lesssim g/\Delta^2\), (4) gives amplitude \(O(g^2/\Delta)\), or squared weight \(O(g^4/\Delta^2)\), without ever requiring \(g\|U\|\ll\Delta\). The second dressing improves the neutral remainder from a \(g^3/(\Delta\delta)\) amplitude cost to \(g^4/(\Delta^2\delta)\). The gradient terms identify precisely what cannot be canceled in this calculation at nonzero momentum. The earlier [global kinetic-cluster bound](2026-12-13-wilson-rest-kinetic-cluster-selection.md) has a different scope: no lower window edge in its exact rest result, but it assumes a small *total* magnetic interaction. The [weighted neutral per-mode result](2026-12-14-wilson-collective-neutral-gradient-debit.md) is not superseded at individual momenta by an averaged estimate.

There is no estimate at \(\delta=0\) here; a narrower physical window can still contain positive low-energy spectral weight. Native logarithmic-coupling spatial refinement need not make \(g/\Delta\) small, and the actual physical near-null tube need not have the \(R_h\) margin. The complete renormalized scalar, both retained exterior terms, the inverse-5/2 moment and common continuum threshold remain unpaid. The Maxwell, log-soft, genuine gapped-vacuum hot and hidden-singlet controls therefore survive. In particular this is a constructive partial bound for the ordered cell, not a newly proposed solution to the mass gap.

[Independent finite controls](verify-wilson-signed-cell-neutral-normal-form-2026-12-14.mjs) verify 12 projected second-order bracket identities, 12 exact paired current differences, 60 full corrected-operator identities, 15 exact rest cancellations, and 602 geometric phase checks on correlated periodic examples. The finite controls verify the algebra, not the compact Hamiltonian continuum assumption. No originality or outside referee claim.
