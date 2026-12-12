# A two-sided same-period Wilson thermal budget for literal local source words

December 12, 2026 UTC · Track A D1 method repair · base ad5aa1eb3517232d7e3cb7bf3f87bf0a8f216f42 · fixed spatial regulator.

**Result.** On the full Gauss-invariant interacting time-refined SU(2) Wilson Hamiltonian at fixed spatial mesh, the complete actual local signed electric-plus-magnetic source can be kept in a two-sided Gibbs operator word with a bounded central insertion at arbitrary real times, with an explicit local color-cutoff error \(C\|W\|e^{-cR\log(2+R)}\). The proof uses the original period and true spatial-volume-uniform local electric Gibbs estimates. A single declared high cutoff on a source endpoint suffices; no bound on multiplication of an arbitrary Gibbs operator is used. The result retains all common thermal energies, works for the complete signed source before products, and supplies a concrete norm budget where the previous general multiplier argument failed. Its constants are not spatially refinement-uniform and it does not bound the near-cone retained source.

## 1. Native source, regulator and block domains

Use \(H=(2\kappa)^{-1}\sum C_e-\gamma\sum w_p\), the exact [time-refined interacting Wilson Hamiltonian and physical Gauss space](2026-12-12-wilson-electric-guard-light-front.md), at spatial mesh \(\ell>0\), on the finite nonaliasing periodic torus. Let \(\rho=e^{-BH}/\operatorname{Tr}_{\rm phys} e^{-BH}\) for the actual \(B\ge B_0>0\); denote real-time evolution by \(\alpha_t\). No pressure estimate, vacuum restriction, or independently cooled comparison is used. A source \(F\) of the declared class is any fixed finite real-linear combination of \(C_e/(2\kappa)\) and \(\gamma(1-w_p)\), plus an optional real constant and the actual fixed-mesh physical prefactor. This includes both local Hamiltonian energy and the opposite scalar sign in the prior Hamiltonian source. Let S contain every link involved. Its support and coefficients, not the volume, may set constants.

Let \(P_R\) select all labels \(j_e\le R\) for e in S in the original link Peter–Weyl resolution, and \(Q_{R-1}=I-P_{R-1}\). These are full physical projectors: all ordinary-link Casimirs commute with Gauss. Put \(F_R=P_R F P_R\) and \(D_R=F-F_R\), on the finite-support representation core initially. \(F,F_R,D_R\) are selfadjoint on the appropriate signed-diagonal domain or bounded in the case of \(F_R\): the magnetic term is bounded and \(F_R\) is a bounded perturbation. They preserve the physical Hilbert space.

Multiplication by an actual fundamental plaquette trace shifts each of its four SU(2) highest weights by at most one (opposite orientation uses a dual with the same label bound). This follows from the genuine \(V_j\otimes V_1=V_{j-1}\oplus V_{j+1}\) decomposition, with the negative label omitted. The electric terms are diagonal. In particular \(D_R P_{R-1}=0=P_{R-1}D_R\), without assuming that \(P_R\) commutes with \(F\). Let \(K_S=1+\sum_{e\in S} C_e\). For either \(A=F,F_R\) or \(D_R\), block orthogonality for each possible shift gives
\[
 \|A v\|\le C\|K_S v\|,\qquad
 \|K_S A v\|\le C\|K_S^2 v\|.
\]
For detail, split the magnetic term into finitely many shift vectors on S. Each individual shift block is bounded by the original operator bound: source and target label spaces over fixed shift give orthogonal direct sums. On its nonzero blocks the target \(K_S\) eigenvalue is at most a fixed multiple of the input one. The electric term is diagonal of size \(O(K_S)\). \(P_R\) commutes with \(K_S\), so inserting it leaves both bounds uniform in R. This does not require bounds on the multiplicity of an intertwiner. Extend the inequalities on the corresponding graph domains by cutting the finite set of representation labels and taking the norm limit. In particular \(K_S^2\) form control suffices for \(A^2\), with the exact extra support \(Q_{R-1}\) for \(D_R^2\). No uniform high-label cutoff on the *Hamiltonian* is introduced.

The earlier [native local electric Gibbs tail](2026-12-12-wilson-electric-guard-light-front.md#2-pay-the-gibbs-local-moment-without-changing-the-period) supplies \(\Pr_\rho(j_e>R-1)\le C e^{-cR\log(2+R)}\), uniformly in e, spatial volume, and \(B\ge B_0\) at fixed parameters. All fixed powers of \(K_S\) have bounded expectation, by the finite-support power sum inequality and the established one-link moments, without requiring factorization. Thus
\[
 \operatorname{Tr}(\rho D_R^4)=\|D_R^2\rho^{1/2}\|_2^2
 \le C\,\operatorname{Tr}(\rho K_S^4 Q_{R-1})
 \le C' e^{-c'R\log(2+R)} .
 \tag{1}
\]
The last step is Cauchy–Schwarz for the commuting local labels, followed by the union tail for the finite S. Each assertion about the unbounded factors is valid by summing the physical energy basis after applying the closed-operator bounds above; the finite local polynomial moments are precisely the domain budget. The same comparison with \(Q=I\) gives uniformly bounded fourth moments for \(F,F_R\), and the second-moment omitted budget follows from (1). This keeps the signs in \(D_R\), rather than bounding independent electric and magnetic normalized spectral masses by a ratio of absolute partitions.

## 2. The exact two-sided order is the repair

For such a selfadjoint \(X\), apply the elementary Hilbert–Schmidt inequality to \(X^2\rho^{1/2}\) and \(\rho^{1/2}X^2\), or use an eigenbasis of \(\rho\). It gives
\[
 \|X\rho^{1/4}\|_4^4=\|\rho^{1/4}X\|_4^4
 =\operatorname{Tr}(\rho^{1/2}X^2\rho^{1/2}X^2)
 \le\operatorname{Tr}(\rho X^4).
 \tag{2}
\]
Indeed the difference of traces has entries \((\sqrt{\rho_i}-\sqrt{\rho_j})^2 |(X^2)_{ij}|^2/2\ge0\). Cut the trace and use the finite fourth moment to pass to the limit. Equation (2) is the elementary fourth-power case of the [Araki–Lieb–Thirring norm inequality](https://arxiv.org/pdf/1909.03581#page=5); no external originality is claimed for it. Real-time conjugation leaves these norms invariant because the original \(\rho\) commutes with H.

For two stated local sources \(F,G\), at arbitrary real times \(t,s\), and any bounded operator W on the physical space, define the actual balanced word by closing its product of Schatten factors \(\rho^{1/4}\alpha_t(F)\,W\,\alpha_s(G)\rho^{1/4}\). Its Hilbert–Schmidt norm is at most \(C_F C_G\|W\|\) by the exact \(S_4\)-operator-\(S_4\) Hölder order. Replacing just \(F\) by \(F_R\) costs \(C\|W\|e^{-cR\log(2+R)}\) by (1)–(2); replacing both sources costs the sum of their respective budgets. The estimate is uniform in the elapsed times, support separation, volume and original B at fixed parameters. It includes the signed difference of two such words, e.g. the ordinary commutator for \(W=I\), using the same sources in each order. There is no multiplication bound of the form \(\|W X\|_{\rm Gibbs}\le C\|X\|_{\rm Gibbs}\) on an arbitrary X, and W cannot simply be moved to an outer edge. This precise internal placement is what avoids [the native two-corner Gibbs amplification obstruction](2026-12-12-wilson-quantum-thermal-flux-obstruction.md).

This is not a bound after inserting heat between F and G or shortening the chosen period. In particular simultaneous large common thermal energies are still part of each product. Any further imaginary-time move or replacement with the original split-site isotropic source requires its own source and domain comparison.

## 3. Transfer to a genuine positive-frequency test, not a shell estimate

On a torus of M sites and for a translated local source, let \(F_p=M^{-1/2}\sum_x e^{-ipx}F_x\). With the usual original one-sided Gibbs trace, any measurable frequency/momentum test \(0\le h(\omega,p)\le1\), and spectral pairs with \(\omega=E_j-E_i\), use the original norm
\[
 {\cal N}_h(F)^2=\frac1M\sum_{p,i,j}h(\omega,p)\rho_i |(F_p)_{ji}|^2 .
\]
The reverse triangle and spatial Parseval give \(|{\cal N}_h(F)-{\cal N}_h(F_R)|\le \sqrt{\operatorname{Tr}(\rho D_{R,0}^2)}\le C e^{-c R\log(2+R)}\). This is independent of M and of the choice of window h; no imaginary derivative or division near zero is used. Both \({\cal N}\)'s retain the actual clock and common thermal energies. For compact positive frequency at bounded B there is also an exact conversion of the **quadratic spectral weight** from the balanced form, by \(e^{B\omega/2}\); the constants need not be uniform as B goes to infinity in that conversion. Neither argument asserts that the color-truncated source is a truncated Hamiltonian or that its retained weight decays with the window width. The earlier [same-period signed color retention](2026-12-12-wilson-signed-source-color-retention.md) covers a different finite-time core under its own normalized fourth-budget hypothesis. Here the actual instantaneous time-refined local source budget is paid unconditionally at fixed spatial parameters and for an ordered two-source word.

**Limits and next decision.** This opens a precise source-specific alternative to an impossible generic Gibbs multiplier transfer. It shows that a fixed-mesh on-front estimate can be sought after one appropriately growing local color ceiling with a proved error, but it supplies no such estimate and no uniform control of the constants when \(\ell\to0\). It does not apply to arbitrary auxiliary raw gauge rotations or arbitrary unbounded middle factors. Maxwell retains a gapless spectral continuum even where thermal source norms are finite; log-soft, hidden low-energy, coherent and neutral contributions persist. Do not infer interacting mass generation, the inverse-5/2 moment, or removal of common hot transitions. Next use the actual bounded **central** signed rotor forces in this order and test whether connected gain survives physical normalization, or pivot to a direct on-front amplitude bound rather than improving the tail alone.

[Fixture](verify-wilson-balanced-source-word.mjs): independent Casimir-plus-shift cutoff, thermal fourth-moment, noncommuting central unitary products and omission tests on finite correlated controls. The analytic application relies on the true native Gibbs tail; these matrix fixtures are not a continuum or external referee proof.
