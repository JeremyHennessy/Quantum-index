# Cold Wilson rest bound below \(g^2\) without another normal-form order

December 16 UTC · Track A C/D1 · base 8132ac23a2f659e48d9755566581c64bf4989936.

**Result.** In the same actual ordered compact SU(2) strong-electric theory, the normalized spatially uniform signed commutator measure obeys
\[
 \mu_{S,B}([\eta,2\eta])\le C g^5\eta,\qquad
 g^{5/2}\le\eta\le g,\quad
 B\ge1,\quad B\ge (12/c)\log(1/g),\quad 0<g\le g_* .
\]
Constants are uniform in volume and in the original period. This extends the [previous cold \(g^2\) endpoint](2026-12-16-wilson-cold-excitation-rest.md) without a new normal-form order, using a source identity **before** dividing by frequency. No bound at fixed \(g\) down to zero and no continuum mass gap is asserted.

## 1. A centered local remainder costs the square root of density

Use the [exact normal form](2026-12-15-wilson-uncut-submagnetic-rest-bound.md), \(\widetilde H=K+D+R\), \(R=O_{\rm loc}(g^6)\), on the exact Gauss space; the Hamiltonian setting is the compact link framework of [Kogut and Susskind](https://doi.org/10.1103/PhysRevD.11.395). Put \(k=\langle K\rangle_\rho/V\) at the original period \(B\) for the true rotated Gibbs law. Write \(P_A\) for the support-vacuum projector on a finite set of links \(A\) and \(P_A^\perp\le\kappa_1^{-1}\sum_{e\in A}K_e\). For any bounded interaction \(T=\sum_A T_A\) of strength \(t\) (uniform summed norm at a link) with \(P_A T_A P_A=0\) termwise, the support decomposition into two cross blocks and the excited block gives
\[
 |\langle T\rangle_\rho|\le CtV(k+\sqrt{k}).
\]
In detail, if \(p_A=\langle P_A^\perp\rangle\), an excited block costs \(\|T_A\|p_A\); a cross block costs \(\|T_A\|\sqrt{p_A(1-p_A)}\) by state Cauchy–Schwarz. Sum using \(\sum_A\|T_A\|\le CtV\), \(\sum_A\|T_A\|p_A\le Ct\langle K\rangle\), and scalar Cauchy–Schwarz. Exponentially localized interactions are allowed; no support size is forced to stay microscopic. Gauge projection only restricts the states: the projection estimate is a full-link operator estimate.

Apply this first to \(R\) after subtracting each supported vacuum scalar. The electric-diagonal \(D\) still pays \(CgkV\) after its scalar is subtracted. The same entropy inequality as the previous cycle yields
\[
 (1-Cg-Cg^6-\tfrac12)k
 \le C g^6\sqrt{k}+C B^{-1}e^{-cB},
\]
and hence \(k\le C(g^{12}+B^{-1}e^{-cB})\), by scalar Young absorption. This is sharpened rotated occupation, not a gap assumption or a finite-volume vacuum-weight estimate. The finite-order construction retains the existing compact-link domain proof; the bounded-spin prethermal analogy in [Abanin et al.](https://arxiv.org/abs/1509.05386) does not provide this Gibbs estimate.

## 2. The previously singular \(Q\) term can instead be paid as the magnetic block

For physical transitions of the exact \(\widetilde H\) with positive frequency, its own off-diagonal matrix element vanishes. Therefore \(Q=\widetilde H-D\) in the previous signed decomposition can be treated **exactly as \(-D\)** on those transitions. This is not a modification of the physical source. The previous estimate bounded \(Q\) by \([\widetilde H,Q]/\omega\), incurring a singular squared error. Instead,
\[
 [D,[\widetilde H,D]]=[D,[R,D]]
\]
because \([K,D]=0\). This double commutator has strength \(O(g^8)\). Decompose \(D\) into supported Hermitian electric-diagonal densities as in the previous proof. For each nested support term in \([D,[R,D]]\), the outer \(D\)-density acts as a scalar on that union vacuum, so the term's vacuum-to-vacuum block vanishes, even though \(R\) need not preserve the vacuum. Thus its period-\(B\) positive first spectral moment per normalized source is at most \(C g^8(k+\sqrt{k})\).

For \(J\), the existing decomposition similarly gives a first moment at most
\[
 C[g^5 k+g^{10}(k+\sqrt{k})].
\]
The \(g^5 k\) comes from \([J,[D,J]]\) being itself supported on excited local blocks, and the \(g^{10}\) part from applying the same centered-remainder bound to \([J,[R,J]]\). Bounds on the summed nested interaction norms are precisely the finite-incidence/exponentially weighted normal-form estimates, with a fixed loss of exponential weight. After replacement of \(Q\) by \(-D\), use the triangle inequality in the nonnegative array of exact signed pair weights. The exact two off-electric inversions still supply the other source errors with bounds independent of original period. For \(0<\eta\le g\le g_*\) this proves, before optimizing the lower endpoint,
\[
 \mu_{S,B}([\eta,2\eta])\le C\left[
 \frac{g^5 k+g^8(k+\sqrt{k})}{\eta}
 +g^5\eta+\frac{g^{15}}{\eta^3}\right].
\]
Here the last two terms are \(L_\eta g^2\eta^4\) and \(L_\eta g^{12}(1+\eta^2)\) from the exact off-electric and bounded discarded terms, with \(L_\eta\le C(g/\eta)^3\). Those estimates used the compact-time filter and hold before enforcing the old \(g^2\) lower shell boundary. The \(\eta^{-5}\) term from the previously inverted \(Q\) is **absent**, not renormalized. All measures use the original energy differences and \(V^{-1/2}\) source normalization.

Under the stated cooling \(k=O(g^{12})\), so the common-block debit is \(O(g^{14}/\eta)\), at most \(Cg^5\eta\) on the new band. Its lower edge \(g^{5/2}\) comes entirely from \(g^{15}/\eta^3\le g^5\eta\), the still untreated bounded remainder. At this endpoint the bound is \(O(g^{15/2})\). Cooling is a condition on the actual period, not deletion of common thermal energies.

## 3. Falsification and limits

A zero supported vacuum block is not a zero operator, and arbitrarily small electric excitation density does not exclude rare exact near-degenerate transitions or hidden physical low modes. The bound degenerates for shells below the new endpoint if the bounded remainder is treated as arbitrary. This is why the result is not a positive physical threshold and cannot pay the continuum inverse-5/2 moment by extrapolation. Maxwell and logarithmically improved gapless controls are not excluded; the proof uses the named compact electric expansion, support vacuum and signed-source identity. The two-level thermal parity control has no unique electric support vacuum and does not qualify for the occupation bound; no comparison to a global vacuum phase is used.

**Next decisive test.** Identify the actual bounded remainder's connected spectral weight directly rather than increasing the inverse frequency budget or extrapolating its generic finite-ball upper bound. [Fixture](verify-wilson-cold-subquadratic-rest-2026-12-16.mjs) independently checks the exact signed \(D\) commutator identity with degenerate kinetic blocks and unrestricted remainders, each vacuum-block claim, and the cold shell exponent range including the next excluded test scale (19,332 assertions). Analytic Gibbs and operator estimates, not the fixture, prove the result. No external review or novelty claim.
