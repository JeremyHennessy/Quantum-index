# Resolve the light signed Wilson remainder by its exact electric split

December 16 UTC · Track A C/D1 · base 803b10582b330036eca9ac37b97afc0b327ea7d3.

**Result.** In the exact same cold ordered compact SU(2) rest problem, the full signed physical commutator measure satisfies
\[
  \mu_{S,B}([\eta,2\eta])\le Cg^5\eta,\qquad
  g^{9/2}\le\eta\le g,\quad
  B\ge\max\{1,(12/c)\log(1/g)\},\quad 0<g\le g_* .
\]
The estimate is uniform in spatial volume and original period. The old \(g^{12}/\eta\) debit of the assembled bounded remainder is improved to \(C(g^{12}\eta+g^{16}/\eta)\). The new boundary is set by the *diagonal magnetic block* bound \(g^{14}/\eta\), not that remainder. No new Hamiltonian normal-form order, chart approximation, or physical-energy identification is used. The fixed-interaction infrared remains unresolved.

## 1. Work on the assembled exact source term

Keep the exact fifth-order rotated Hamiltonian \(\widetilde H=K+D+R\), \([K,D]=0\), and all operators from the [uncut signed decomposition](2026-12-15-wilson-uncut-submagnetic-rest-bound.md), including the [local electric-form bounds](2026-12-16-wilson-remainder-form-rest.md). On positive physical transitions the original source, apart from its unchanged factor 2, reads
\[
   -D+J+\omega^2 X+\omega E_2+F,\qquad F=E_0+E_1 .
\]
Here \(F\) is the actual Hermitian assembled remainder of local form strength \(O(g^6)\), not a new observable. \(E_2\) is anti-Hermitian and is tested through \(iE_2\) for positive spectral norms; \(\omega\) denotes the true energy difference. Apply the exact electric time average **to \(F\) after it has been assembled**, writing \(F_d=\mathcal E F\), \(F_o=(1-\mathcal E)F\). Termwise averaging is legitimate because the exact bounded remainder has an absolutely summable supported expansion at each finite volume, and the period action preserves the weighted local form norm. No kinetic projection is imposed on the Gibbs state.

The diagonal \(F_d\) has the following positive first moment:
\[
 \int\omega\,\mu_{F_d,B}(d\omega)
 \le C\bigl[g^{13}k+g^{18}(k+\sqrt{k})\bigr],
 \qquad k=V^{-1}\langle K\rangle .
\]
Indeed its anchored terms can be chosen locally electric diagonal. The termwise \([F_d,[D,F_d]]\) is locally electric diagonal and kills the supported electric vacuum, so its strength \(g^{13}\) is weighted by \(k\). For \([F_d,[R,F_d]]\) only the vacuum-to-vacuum block vanishes (outer supported \(F_d\) acts as a scalar on that vacuum); use the [centered local support estimate](2026-12-16-wilson-cold-subquadratic-rest.md) at strength \(g^{18}\). These are actual Gibbs expectations. Under its cold bound \(k=O(g^{12})\), the resulting shell debit is \(Cg^{24}/\eta\).

## 2. Pay only light off-diagonal transitions through the exact Hamiltonian

Write \(A=\mathcal I F_o\), \(C_1=\mathcal I[D,A]\), and \(P=A-C_1\). The distinction between \(\mathcal E\) and \(\mathcal I\) is the same exact cyclic averaging and bounded inverse used in the preceding theory; a standard antecedent of that operator method is [Abanin et al.](https://arxiv.org/abs/1509.05386). Here both are applied to the actual remainder on the compact link lattice, not to a finite-spin surrogate. Since \(D\) commutes with \(K\), \(\mathcal E[D,A]=[D,\mathcal E A]=0\). Thus \([K,A]=F_o\) and \([K,C_1]=[D,A]\) as bounded forms. These relations hold for quasi-local sums by the supported construction and absolute convergence at fixed volume; each inverse has a bounded commutator with \(K\) on its domain. The weighted local form bounds, with fixed support-norm losses, are \(A=O(g^6)\) and \(C_1=O(g^7)\).

There is therefore the **exact** identity
\[
 F_o=[\widetilde H,P]+T,\qquad
 T=[D,C_1]-[R,P],\qquad T=O_{\rm form,loc}(g^8).
\]
\(P\) is anti-Hermitian and \(T\) Hermitian. The first cost in \(T\) is \(g^8\) and the second \(g^{12}\). This is a finite transformation of a tested observable, not an iteration of the Hamiltonian, and no infinite-order inverse is asserted. On a true physical pair \([\widetilde H,P]_{mn}=\omega P_{mn}\), independent of the individual energies or their overlap with kinetic sectors. The local first-moment bound for the exact period and bounded form-local operators now pays
\[
 \mu_{F_o,B}([\eta,2\eta])
 \le C(1+k)\left(g^{12}\eta+\frac{g^{16}}\eta\right).
\]
The factor \(\eta\) rather than \(\eta^{-1}\) in the first term follows by applying the true \(\omega^2\) amplitude-square multiplier on the shell. This step targets only *light-frequency weight*, without estimating it as if all of \(F\)'s high-frequency first moment were light. All thermal pairs and near-degenerate transitions remain in the array.

## 3. Recombine and locate the new first obstacle

The \(-D+J\) part still has the cold first-moment cost \(Cg^{14}/\eta\), by the exact \(Q=-D\) argument. The \(\omega^2 X\) finite-ball term costs \(Cg^5\eta\) for \(\eta\le g\), and \(\omega E_2\) costs \(Cg^{12}\eta\) once the previous remainder form bound is used. By positivity and the pair-array triangle inequality,
\[
 \mu_{S,B}([\eta,2\eta])
 \le C\left(g^5\eta+\frac{g^{14}}\eta+\frac{g^{16}}\eta
             +\frac{g^{24}}\eta+g^{12}\eta\right).
\]
All but the \(g^{14}/\eta\) term allow a lower endpoint strictly below \(g^{9/2}\). That term crosses \(g^5\eta\) precisely at \(\eta=g^{9/2}\). The next decisive test is a source-specific estimate of the light part of the actual magnetic \(D\)-block **without paying its whole positive first moment**; more inversions of \(F_o\) alone do not move the current boundary.

An instructive check is \(R=0\) with a finite diagonal-in-\(K\) \(D\): \([D,\mathcal I F_o]\) remains off-electric even when \(D\) splits otherwise degenerate electric states, and no kinetic frequency was used as a physical gap in the estimate. Conversely a genuine \(R\) can give off-electric observables matrix elements between very near physical energies. It was retained in \(T\), not discarded or assumed exponentially cold. Gapless and logarithmically soft comparators are not excluded by a moving strong-electric band; the complete inverse-5/2 physical target and dense common threshold remain open. No continuum assertion or external review.

[Fixture](verify-wilson-remainder-light-split-2026-12-16.mjs) checks the exact two-inverse identity with noncommuting excited blocks and unrestricted \(R\), the symmetry of the resulting generator, the diagonal cancellation and the boundary exponents, 12,232 assertions (finite matrix inverses use a numerical tolerance). The local form and source identities establish the theorem.
