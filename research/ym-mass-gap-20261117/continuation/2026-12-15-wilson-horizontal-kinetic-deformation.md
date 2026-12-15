# Gauss cancellation of the full Wilson current’s flat kinetic deformation

December 15, 2026 UTC · Track A C/D1 · exact base 12d0bbcb0dfd60737ab730e5692f08c6d4ab4096. Actual time-refined Wilson Hamiltonian, homogeneous total current, cell units, research only.

**Result.** The symmetrized kinetic deformation of the original total current annihilates the Gauss-horizontal tangent space at **every flat background**, not just near identity links, including flat configurations with nontrivial holonomies. At arbitrary compact fields its physical quadratic form is controlled by finitely many local curvature factors times neighboring tangent pairs. With the admitted original Wilson Gibbs estimates, this gives
\[
 \frac1V\left\|\rho^{1/2}[H,I_\nu]\rho^{1/2}\right\|_1 \le C b^{-1/2}
\]
at homogeneous zero momentum, for the **complete** commutator including the kinetic term, on the admitted tori and original periods. The norm here is a two-sided thermal **sandwich**, not a forward or commutator spectral norm. In particular it is not a low-energy source bound.

## 1. Actual Gauss cancellation without a flat-link gauge

On the product of round SU(2) link spheres write \(a_i(x)=\dot U_i(x) U_i(x)^{-1}\) and \(T_i f(x)=\operatorname{Ad}_{U_i(x)}f(x+\hat i)\), \(D_i=1-T_i\). Infinitesimal gauge transformations of links are \(D_i\xi\). Therefore the Gauss-horizontal condition is exactly \(\sum_i D_i^*a_i=0\). A smooth gauge-invariant wavefunction has a horizontal gradient, separately for its real and imaginary parts. This is not just the linearized Gauss condition.

Up to the overall minus sign of the [actual current](2026-12-15-wilson-total-current-torque.md), its left-frame vector is \(C_i=S F_{i\nu}\), \(S=1+T_\nu^{-1}\), \(F_{ij}=\operatorname{Im}U_{ij}\). For \(i=\nu\) the formula is zero. If \(A=U_i(x)U_j(x+\hat i)\), \(B=U_j(x)U_i(x+\hat j)\) and \(U_{ij}=AB^{-1}\), then
\[
 \dot U_{ij}=(a_i+T_i a_j)U_{ij}-U_{ij}(a_j+T_j a_i).
\]
Taking the imaginary part after writing \(U_{ij}=1+(U_{ij}-1)\) makes the principal differential \(D_j a_i-D_i a_j\). Its exact remainder is linear in the nearby tangents with coefficients bounded by \(C\delta_{ij}\), \(\delta_{ij}=\|U_{ij}-1\|\). Differentiating the backward transport in \(S\) on \(F_{i\nu}\) has an additional curvature factor since \(|F|\le\delta\). These statements require neither small links nor curvature logarithms.

Thus the contracted differential \(\sum_i\langle a_i,dC_i(a)\rangle\) has leading part
\[
 \sum_i\langle a_i,S D_\nu a_i\rangle-\sum_i\langle a_i,S D_i a_\nu\rangle .
\]
The first part is zero because \(S D_\nu=T_\nu^{-1}-T_\nu\) is skew. In the second, after moving \(D_i\) to the left, the \(\sum_i D_i^* a_i\) term vanishes by horizontal Gauss. The remaining \([S,D_i]\) consists of the two elementary shifted transport paths whose difference is bounded by an elementary plaquette defect. The difference between the left-frame differential and the round covariant derivative contributes on each link a bracket with \(a_i\), whose inner product with \(a_i\) is zero by ad-invariance. This proves the stated quadratic-form bound and exact vanishing on every flat configuration. Polarization gives the symmetric deformation for two horizontal arguments: one can keep the finite-stencil curvature coefficient factorization by polarizing the local bilinear terms of the **remainder expression**, not by polarizing an absolute-value inequality. This yields a finite sum of local blocks with a single displayed \(\delta_p\) factor; its other coefficients have bounded size. It does not control the deformation on vertical tangents.

## 2. Lift the exact deformation to the quantum thermal pairing

Let \(K=-\sum_e\Delta_e/(2b)\) and \(I_\nu=X\) the actual real divergence-free vector field, with its conventional minus sign. For a smooth physical wavefunction \(\psi\), integration by parts says
\[
 \langle\psi,[K,X]\psi\rangle
   =b^{-1}\operatorname{Re}\int
       \langle\nabla\bar\psi,\nabla_{\nabla\psi} X\rangle .
\]
The term with Hessian of \(\psi\) integrates to \(\tfrac12\int X|\nabla\psi|^2=0\) by zero Haar divergence, with no magnetic-Gibbs integration by parts. Thus the kinetic commutator form on the exact Gauss space has the horizontal coefficient factorization just proved. All link differentiations here can be taken on smooth physical eigenvectors upstairs.

Set \(F_p=\delta_p^2=2h_p\), \(D_e^{\rm kin}=-\Delta_e/(2b)\). In the same eigenstate integration by parts, for any involved plaquette \(p\), even when \(e\) does not occur in it,
\[
 \int F_p|\nabla_e\psi|^2 =
    2b\Re\langle F_p\psi,D_e^{\rm kin}\psi\rangle
     +\tfrac12\int(\Delta_eF_p)|\psi|^2 .
\]
The final multiplier is zero off the plaquette and bounded on it by the round-sphere identity. The [original endpoint moment](2026-12-12-wilson-magnetic-endpoint-bridge.md) gives \(\|F_p\rho^{1/2}\|_2\le C/b\). The [adaptive electric guard](2026-12-12-wilson-adaptive-electric-guard.md) gives \(\|D_e^{\rm kin}\rho^{1/2}\|_2\le C\) as well as \(\|\nabla_e\rho^{1/2}\|_2\le C\sqrt b\). Hence \(\|\delta_p\nabla_e\rho^{1/2}\|_2\le C\). In each polarized local block, put its curvature factor on one derivative and use the product inequality for two Hilbert–Schmidt factors. Any matrix coefficient divided by its displayed \(\delta_p\) is a bounded multiplier, defined as zero when the displayed factor vanishes; this is not division by a thermal density or source amplitude. Each link block costs \(C/\sqrt b\) after the prefactor \(1/b\), and there are \(O(V)\) blocks. This also gives the closed trace-class interpretation of the sandwiched commutator obtained by the smooth form.

For the magnetic term use [the all-field cubic representative](2026-12-15-wilson-covariant-cubic-torque.md). Positivity of the coordinate marginal yields \(\|\rho^{1/2}M\rho^{1/2}\|_1\le\langle |M|\rangle_\rho\) for smooth real multipliers \(M\); the curvature bound costs \(Cb\sum_p\langle \delta_p^3\rangle\le CV/\sqrt b\). Combine both parts at the unchanged period, and no tail-exclusion or near-identity assumption enters. Conventional time-refined Hamiltonian normalization follows [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395); the compensated horizontal deformation is not an imported continuum momentum conservation identity.

**Limitation.** The estimate is extensive before division by \(V\). More decisively, a thermal sandwich does not control forward off-diagonal weight: for \(H=\operatorname{diag}(0,\epsilon)\), a purely off-diagonal probe has vanishing sandwich in the vacuum even with a nonzero vacuum transition. The same counterexample applies to a torque by taking the current with off-diagonal amplitude divided by \(\epsilon\), or with unit current amplitude if only nonzero weight is needed. No extrapolation to inverse moments, near-null gain, normalization at a fixed physical separation, or dense-state gap is supported. Flat Maxwell cancellation is a baseline check, not a mass-generation result; coherent non-Abelian curvature and rare source weighting remain live issues. The previous positive torque f-sum pays a distinct unsandwiched quantity for the magnetic part only.

[Independent fixture](verify-wilson-horizontal-kinetic-deformation-2026-12-15.mjs): build the literal twisted gauge-direction columns, project tangents away from them, and central-difference the unmodified quaternion current. There were 2,013 arithmetic checks across 14 fields (two torus sizes), including 18 zero tests on flat, pure-gauge and nontrivial flat holonomy configurations; maximum flat residual roughly \(1.01\cdot10^{-10}\). The analytic shifted-field argument supplies all backgrounds; the computations do not certify physical spectral control.

**Next:** stay with the real paired spectral law and test a source-local forward/Duhamel estimate that cannot be made small merely by cooling the second endpoint. Further sandwich improvements alone do not address D1.
