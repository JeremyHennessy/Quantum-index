# The full compact torque has a genuine one-sided thermal bound

December 15, 2026 UTC · Track A C/D1 · exact base 0e51d4de245e4c81a839f639a6ceaca37da1ab4f · ordered Wilson time limit at fixed spatial regulator, research only.

**Result.** In the admitted weak-coupling compact SU(2) Wilson Gibbs regime at unchanged cell period \(\mathcal B\), the **actual homogeneous total** torque \([H,I_\nu]\) has a gauge-invariant fixed-stencil Hermitian density \(R_x\) on the physical space with
\[
    [H,I_\nu]=\sum_x R_x,\qquad
    \|R_x\rho^{1/2}\|_2+\|\rho^{1/2}R_x\|_2 \le C b^{-1/2}.
\]
With \(R(k)=V^{-1/2}\sum_x e^{ikx}R_x\), the normalized **momentum average** of its positive forward shell mass is at most \(C/b\), with all common thermal energies retained. Its positive commutator shell mass averaged over \(k\) is at most \(C b^{-1}\min(1,2\mathcal B\eta)\) on \([\eta,2\eta]\). This pays a one-sided rather than sandwiched norm, including the kinetic term. This particular density is a representative of the homogeneous torque; its Fourier transform is **not** identified with the exact kinetic-plus-magnetic moving current derivative. Neither bound is pointwise in momentum or calibrated in physical stress units.

## 1. Why the horizontal deformation can be used before taking the trace

The [horizontal cancellation](2026-12-15-wilson-horizontal-kinetic-deformation.md) expresses the symmetric Gauss-horizontal deformation of the true homogeneous current as fixed-stencil two-derivative blocks whose smooth coefficients are \(O(\delta_p)\) for a finite list of nearby plaquettes, \(\delta_p=\sqrt{2h_p}\). The explicitly smooth blocks come from differentiating the actual plaquette products, backward transport, and the difference of the two transport paths around a plaquette. Removing the zero contributions uses the product round metric, exact Gauss horizontality, and the inclusive sum over sites. Polarizing those expressions (not their absolute bound) gives a finite sum of tensors, each transforming by the link adjoints on its indicated tangent legs. Collect by site, transpose-conjugate the off-diagonal blocks locally to make them symmetric, and integrate by parts on the actual product Haar space. Thus the kinetic part has a representative
\[
  R_x^{\rm kin}=\frac1b\sum_{e,f,\alpha,\beta}
  (L_e^\alpha)^* A_{x,ef}^{\alpha\beta} L_f^\beta ,
\]
where \(L_e^\alpha\) is a unit left-frame derivative, the stencils have uniformly bounded size, and \(|A|\le C\sum_p\delta_p\), \(|L_e^\alpha A|\le C\). Bounded derivatives follow from the literal compact link products and not from differentiating \(\delta_p\) at an identity plaquette. Each local operator is gauge-invariant by covariance of the tensor contracted with the frame derivatives and because link gauge actions are isometries. Therefore equality of the total quadratic form on smooth invariant wavefunctions identifies its action on the physical space; no projection of a gauge-variant local output is silently dropped. The magnetic part uses its actual [cubic compact density](2026-12-15-wilson-covariant-cubic-torque.md).

## 2. Pay the differentiated square in the same endpoint law

Let \(D_e=-\Delta_e/(2b)\), \(F=2h_p=\delta_p^2\). The [original magnetic endpoint](2026-12-12-wilson-magnetic-endpoint-bridge.md) gives \(\langle F^j\rangle_\rho\le C_j b^{-j}\) for each fixed \(j\) and the [adaptive electric guard](2026-12-12-wilson-adaptive-electric-guard.md) pays the same-period local moments \(\langle D_e^j\rangle_\rho\le C_j\) used below. The canonical round kinetic normalization is that of [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). All scalar bounds refer to the original normalized trace on the Gauss space; adding a gauge-variant derivative to a test vector in a Haar integration by parts does not change that trace.

For any smooth scalar \(u\) and any smooth real weight \(W\), product-sphere integration by parts yields
\[
 \int W|\nabla_e u|^2=2b\operatorname{Re}\langle Wu,D_e u\rangle
                       +\tfrac12\int(\Delta_e W)|u|^2.
\]
First apply \(W=F^2\) to each actual thermal eigenvector and sum. The exact plaquette calculation gives \(|\Delta_e F^2|\le C F\) (and it is zero when \(e\notin p\)) by \(|\nabla_e F|^2\le4F\) and bounded \(\Delta_e F\). With \(\|F^2\rho^{1/2}\|_2=O(b^{-2})\) and \(\|D_e\rho^{1/2}\|_2=O(1)\) this yields
\(\|F L_f^\beta\rho^{1/2}\|_2^2\le C/b\).
Then take \(W=F\), \(u=L_f^\beta\psi\). The compact Casimir commutes with all frame derivatives on its link and with derivatives on other links, so \(D_e u=L_f^\beta D_e\psi\), even for \(e=f\). The sum over \(\beta\) of the squared thermal norms of the latter is \(2b\langle D_e D_f D_e\rangle_\rho\le Cb\). The positive link Casimirs commute among themselves, so the scalar inequality \(s^2t\le(2s^3+t^3)/3\) justifies this without commuting either with the interacting Gibbs density. The remaining \(\Delta_e F\) term costs \(C\langle|\nabla_f|^2\rangle_\rho\le Cb\). Consequently
\[
 \|\delta_p L_e^\alpha L_f^\beta\rho^{1/2}\|_2^2\le C b
\]
for every selected plaquette and link pair, without a joint-tail factorization.

Expanding the local divergence form gives a curvature times second derivative and a bounded coefficient times first derivative, each with prefactor \(b^{-1}\). Both are now \(O(b^{-1/2})\) in one-sided norm. The multiplication part has the same bound by the third magnetic moment. Hermitian placement gives the reverse norm; unbounded operators are interpreted on smooth eigenvectors first and the squared sums converge by the displayed inequalities. This is a genuine advance over the preceding \(\rho^{1/2}R\rho^{1/2}\) estimate: a cold second endpoint cannot force the one-sided weight to zero.

## 3. What this buys in the actual spectral law

Fourier orthogonality in the Hilbert–Schmidt norm gives
\[
 V^{-1}\sum_k \|R(k)\rho^{1/2}\|_2^2
     = V^{-1}\sum_x\|R_x\rho^{1/2}\|_2^2\le C/b .
\]
Restricting the positive sums to \(E_j-E_i\in[\eta,2\eta]\) preserves the bound with original weight \(p_i\), rather than \(p_i p_j\). For the commutator apply detailed balance \((p_i-p_j)=p_i(1-e^{-\mathcal B\omega})\); the stated shell factor follows. At fixed spatial regulator in the subsequent vacuum limit the forward bound persists. At fixed \(\mathcal B\) an inverse-first positive commutator moment of this torque density, integrated in spatial momentum, is bounded by \(C\mathcal B/b\); this is **not uniform in the vacuum limit**. A collective sector may concentrate weight into one or very few spatial modes, so this momentum average does not supply the homogeneous \(k=0\) bound of the same size. Furthermore the factor \(1/b\) alone does not overcome physical normalization, and the full signed scalar source is not a torque density. Maxwell, log-soft spectra, unseen low states, coherent sources and exceptional-field amplification therefore still block extrapolation to D1. A volume-uniform fixed-momentum or separated kernel with actual physical normalization is still needed.

[Independent exact audit](verify-wilson-torque-forward-norm-2026-12-15.mjs) checks 1,584 weighted first/second differentiated identities and 1,584 Casimir-derivative identities against integer Fourier arithmetic, plus six cold-endpoint two-level controls. It verifies the compact product-rule counting by a separate elementary example, not by simulating Wilson Gibbs fluctuations. The all-configuration curvature coefficients come from the preceding quaternion/Gauss derivation; their spectral use here uses the exact Wilson endpoint estimates.
