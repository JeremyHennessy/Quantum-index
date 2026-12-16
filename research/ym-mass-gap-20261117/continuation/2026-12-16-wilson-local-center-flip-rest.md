# A local center flip improves the actual signed Wilson rest-shell bound

December 16 UTC · Track A C/D1 · base 431251972315f5d9e43863f7f00c2303ec1e2772.

**Result.** On even periodic spatial tori, in the same ordered compact SU(2) electric units as the [original uncut rest-shell theorem](2026-12-15-wilson-uncut-submagnetic-rest-bound.md), the exact normalized signed rest source obeys
\[
 \mu_{S,B}([\eta,2\eta])\le
 C\,\frac{g^5}{\eta}\bigl(g+\min\{1,Bg\}\bigr),
 \qquad 0<g\le g_*,\quad g^2\le\eta\le g,\quad B>0 .
\]
All constants are independent of spatial volume and the original period \(B\). For bounded \(B\) this gains a power of \(g\) over the previous theorem, including at \(\eta=g^2\). It does **not** extend the frequency window, improve the bound when \(Bg\) is large, give an upper bound for unrestricted forward weight, or prove any fixed-coupling infrared threshold.

## 1. Retain the actual signed common block

Write \(H=K-gW\) on the Gauss Hilbert space, with actual magnetic plaquette multiplication \(W=\frac12\sum_p\chi_1(U_p)\). Reuse the exact fifth-order local conjugation from the original theorem, so \(\widetilde H=K+D+R\), \(D=gD_1+g^2D_2+\cdots\) with \(R=O_{\rm loc}(g^6)\), and the part of the signed physical source in question has \(J=g^2J_2+O_{\rm loc}(g^3)\), \(J_2=-D_2\), \([K,J]=0\). Measures are the original thermal signed commutator measures, with \(V^{-1/2}\) applied only once to source matrix elements. No kinetic label is being treated as a physical energy.

For a positive-direction spatial link based at \(x\) in direction \(d\), multiply its SU(2) variable by \(s_d(x) I\), \(s_d(x)=(-1)^{\sum_{\nu<d}x_\nu}\), and for a reversed orientation use the same sign as the underlying link. On even periods this is periodic. Each elementary spatial plaquette has sign \(-1\), including seam plaquettes: for \(d<e\) the \(e\)-link sign changes under the \(d\)-translation and the \(d\)-link sign does not change under the \(e\)-translation. The resulting unitary \(P\) commutes with the local gauge action and \(K\); it sends \(W\) to \(-W\). The electric cohomology maps commute with this operation, so \(D_1=-{\cal E}W\) is odd and \(D_2=-{\cal E}[A_1,W_o]/2\) is even, as both \(A_1\) and \(W_o\) are odd. Consequently
\[
 [J,[\widetilde H,J]]
 =g^5\,O+O_{\rm loc}(g^6),\qquad
 O=[J_2,[D_1,J_2]],\quad POP^*=-O .
\]
The expansion uses the bounded interaction commutator norms already proved for the actual Wilson normal form. Because \(J\) commutes with \(K\), no unbounded differentiation of \(R\) is needed. \(O\) is a sum of uniformly bounded, gauge-invariant local terms of uniformly bounded cardinality and range. Choose each density odd by replacing any initial anchored density \(O_x\) by \((O_x-P O_x P^*)/2\); this leaves the sum unchanged and does not enlarge its support.

## 2. Local Gibbs comparison, not an extensive sign perturbation

For each anchored odd term \(O_x\) use \(P_x\), the same central sign modification on **only the links of its support**. It preserves the Gauss subspace, commutes with \(K\), and \(P_x O_xP_x^*=-O_x\) exactly. In the rotated Hamiltonian it changes only terms of \(D+R\) meeting that bounded support. The local interaction bound, summed over the support of \(O_x\), thus gives \(\|P_x\widetilde H P_x^*-\widetilde H\|\le Cg\), independent of the total number of links. The argument works with exponentially localized terms, since the interaction norm bounds the unrestricted sum of norms touching any fixed link. No independence, vacuum comparison, global sign-flip free energy, or pure phase is required.

For completeness, at fixed finite volume take any bounded Hermitian perturbation \(A\) of a self-adjoint heat-trace Hamiltonian. In the interpolating thermal states \(\rho_t\) of \(H+tA\) at period \(B\), the Duhamel derivative of the normalized Gibbs density is \(-B\int_0^1 \rho_t^u(A-\operatorname{Tr}\rho_t A)\rho_t^{1-u}\,du\). The trace-norm bound is \(2B\|A\|\) by Schatten Hölder, with the endpoints obtained by continuity or the operator-norm bound on the zero power. For the compact finite lattice the heat trace exists and a bounded perturbation keeps it finite; Duhamel follows from trace-class differentiation of this heat semigroup at positive period. This is the standard thermal-response differentiation mechanism (see [Kubo 1957](https://www.jstage.jst.go.jp/article/jpsj1946/12/6/12_6_570/_article/-char/en)); the volume-uniform step here is the compact gauge-invariant local sign operation, not a new trace-perturbation theorem. Using the trivial norm bound as well,
\[
 |\langle O_x\rangle_{\widetilde H,B}|
 =\tfrac12|\langle O_x\rangle_{\widetilde H,B}
       -\langle O_x\rangle_{P_x\widetilde H P_x^*,B}|
 \le C\min(1,Bg).
\]
Summing the densities and using the exact thermal double-commutator identity proves a first positive moment for \(J\) of at most \(C g^5(g+\min(1,Bg))\) per site with the original normalization.

## 3. Put the other exact signed terms back

The original rest theorem bounds the exact off-electric and \(Q\) errors by
\[
 C(1+g/\eta)^3\bigl(g^{14}/\eta^2+g^2\eta^4+g^{12}(1+\eta^2)\bigr).
\]
For \(g^2\le\eta\le g\le1\), these terms are bounded respectively by constants times \(g^{17}/\eta^5,\ g^5\eta,\ g^{15}(1+\eta^2)/\eta^3\), each at most \(C g^6/\eta\). Dividing the improved first moment by \(\eta\) and adding these errors proves the stated full signed-source estimate. Pair weights are those of the unchanged exact Hamiltonian and period; no high common-energy tail, zero gap substitution, representation cutoff, or exchange of limits is used.

## 4. Falsification and next step

The extra factor cannot be extended to \(Bg\gg1\) by this local symmetry alone. The exact two-level control \(K=0,\ H=gX,\ J=g^2 Z,\ P=Z\), with Pauli \(X,Z\), has \([J,[H,J]]=-4g^5 X\) and thermal expectation \(4g^5\tanh(Bg)\). Independent copies (and arbitrary decoupled gapped spectators) retain the normalized per-site crossover. This is a negative control for the inference from local sign comparison, not the actual Wilson source or a sharpness claim for that model. It also clarifies why global heat-trace smallness is immaterial here. Maxwell and logarithmically soft controls are not excluded; the proof relies on compact magnetic sign parity and the stated lattice window, not on a universal gap mechanism. Hidden low modes, original-period large-\(Bg\) behavior, physical calibration, the inverse-5/2 moment and a dense common threshold remain open.

The next test is a Wilson-specific estimate on the *connected local Gibbs response to the sign patch* at large \(Bg\), or a separate reduction of the actual even retained response, without assuming uniform mixing. The [5,806-check fixture](verify-wilson-local-center-flip-rest-2026-12-16.mjs) checks the cochain over all seam positions of five even tori, exact two-level commutator signs and the four endpoint exponent inequalities over 101 shell scales. It does not replace the local Hamiltonian or thermal proof. No external review or novelty claim.
