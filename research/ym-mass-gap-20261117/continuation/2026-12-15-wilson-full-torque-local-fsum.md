# A prescribed-momentum first-moment budget for the full compact torque

December 15, 2026 UTC · Track A C/D1 · base 9e50c52d04acb3753d1fb2d77e5020bd1d69293e · original-period ordered Hamiltonian limit, research only.

**Result.** Under the same local magnetic endpoint and electric moment hypotheses as the [one-sided full torque](2026-12-15-wilson-torque-forward-norm.md), the *same* gauge-invariant fixed-stencil density \(R_x\) satisfies
\[
 \|[H,R_x]\rho^{1/2}\|_2\le C b^{-1/2}.
\]
At every finite spatial volume and every admitted thermal period, for real \(f\), \(A_f=\sum_x f_xR_x\), the original positive commutator measure satisfies
\[
 \int_{0+}^\infty \omega\,d\mu_{A_f}(\omega)
   \le C b^{-1}\sum_x f_x^2.
\]
Here \(R_x\) uses the Hermitian convention for the torque (insert the common factor \(i\) if the current is Hermitian). In particular this applies to homogeneous momentum and to both real Fourier quadratures at each prescribed momentum, with no worsening in spatial volume, no electric or common thermal cutoff, and no momentum average. It is a first **positive** moment, not an infrared estimate; \(\mu_{A_f}([\eta,2\eta])\le C\|f\|_2^2/(b\eta)\) worsens as \(\eta\downarrow0\). The density is not identified with the moving physical derivative away from zero momentum. This extends the previous magnetic-multiplication-only f-sum by paying the full differential part.

## 1. A local true endpoint estimate

Use the round-frame normalization of [Kogut and Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395), \(D_e=-\Delta_e/(2b)\), \(V=b\sum h_p\), \(F_p=2h_p\), \(\delta_p=\sqrt{F_p}\). Write \(\|M\|_\rho=\|M\rho^{1/2}\|_2\). All statements are initially on smooth invariant eigenvectors. A fixed word of \(m\le3\) frame derivatives is \(O(b^{m/2})\) in this norm: sum squared norms over frame indices using adjoints and commuting link Casimirs to get \((2b)^m\langle \prod D_{e_j}\rangle_\rho\); positive commuting scalar arithmetic-geometric mean bounds this by the available individual \(m\)-th moments. No commutation with \(\rho\) is used. The earlier weighted integration by parts also gives \(\|F_p L_f^\beta\|_\rho\le Cb^{-1/2}\), and therefore the same bound for \(\delta_p\delta_q L_f^\beta\) by the pointwise inequality \(2\delta_p\delta_q\le F_p+F_q\).

With finite sums over stencil indices suppressed, the actual kinetic density is \(b^{-1}(A LL + B L)\), with \(A=O(\sum\delta_p)\), \(B\) uniformly bounded, and derivatives of \(A,B\) through any fixed order uniformly bounded. These derivatives are of the smooth tensors, not square roots of the plaquette action. Since \(\Delta_u\) commutes with each frame derivative, its commutator with this density uses only the terms from \([\Delta_u,M_G]=M_{\Delta_u G}+2\sum_\alpha M_{L_u^\alpha G}L_u^\alpha\). The largest derivative order is three, coefficient bounded with prefactor \(b^{-2}\), so the whole electric-on-kinetic bracket is \(O(b^{-1/2})\). Only links in the coefficient or derivative support can contribute.

For the magnetic-on-kinetic bracket, \(|LV|/b\le C\sum\delta_q\), \(|LLV|/b\le C\) on each fixed stencil. The differentiated terms are \(A(LV)L/b\), bounded by the weighted product estimate above; multiplication terms \(A(LLV)/b\) and \(B(LV)/b\) are \(O(b^{-1/2})\) by the original first \(F_p\) moment. The multiplication torque \(R_x^{\rm mag}=bT_x\) is represented by smooth local products of at least three curvature factors, via the [literal compact cube identity](2026-12-15-wilson-covariant-cubic-torque.md); bounded smooth path transport may occur between factors. One derivative costs at most one curvature factor and two derivatives at most two. Thus \(|L T_x|\le C\sum F_p\) and \(|\Delta T_x|\le C\sum\delta_p\). The electric-on-magnetic bracket is then \(O(b^{-1/2})\) by the same weighted first derivative and multiplication estimates, while magnetic-on-magnetic vanishes. Absolute coefficient bounds are all-configuration; no rare-field truncation or law change. All norm bounds extend from thermal eigenvector sums using positive absolute convergence.

## 2. Why no spatial clustering is needed for this particular moment

Let \(J_x=[H,R_x]\), a local differential expression supported in a fixed enlargement of the stencil. Terms \([R_y,J_x]\) with disjoint link support vanish as operator expressions on the full product space, then also on the invariant domain. For other terms, thermal Cauchy–Schwarz on eigenvectors bounds the expectation of the double bracket by \(2\|R_y\|_\rho\|J_x\|_\rho\le C/b\), since \(J_x\) is skew on this domain. Each site has uniformly bounded degree in the overlap graph, even on a periodic torus. Hence
\[
 |\langle [A_f,[H,A_f]]\rangle_\rho|
 \le (C/b)\sum_{x\sim y}|f_xf_y|\le (C'/b)\|f\|_2^2.
\]
The product terms may equivalently be defined as the associated quadratic forms; each smooth Gibbs eigenvector gives the same differential expression by integration by parts. Expanding the two commutators in the physical eigenbasis gives twice the first moment with weights \(p_i-p_j\) for \(E_j>E_i\), since \(\langle i|[A_f,[H,A_f]]|i\rangle=2\sum_j(E_j-E_i)|A_{ji}|^2\). Absolute convergence follows from \(\|A_f\|_\rho\|[H,A_f]\|_\rho<\infty\) at each finite volume before the overlap reduction. The cell-Hamiltonian statement passes to vacuum at fixed spatial regulator whenever the admitted local budgets remain uniform in period. No continuum interchange is asserted.

## 3. Referee checks and limit of the mechanism

The two derivations of the first moment are independently checked by exact signed integer matrix weights; disjoint support and strict overlap are tested with tensor-local and two-cell sources. The arithmetic in the three derivative grades and in the \(\delta_p\delta_q L\) weight is checked separately; fixtures do not replace the compact endpoint hypotheses. See [audit](verify-wilson-full-torque-local-fsum-2026-12-15.mjs).

Positive weight concentrated at \(\epsilon\) can have fixed forward mass and first moment tending to zero even in a local family. At finite period detailed balance weakens the commutator first moment further; in the vacuum a single bright soft transition still defeats any universal inverse-moment implication. A massive extensive spectator is compatible with the bound, and arbitrary invisible states may be adjoined. Maxwell and logarithmically refined gapless measures are not excluded by a positive moment. Coherent exterior means need not cluster just because the equal-time *double commutator* is local. Neither scalar calibration, perimeter-relative normalization nor an absolute stress shell estimate has been obtained. Because both the averaged forward moment and this individual-momentum positive moment fail to debit an unchanged soft line, pivot to an actual source-weighted connected estimate, not higher commutators.
