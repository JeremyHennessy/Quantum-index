# Charge opposite high Bohr legs in the actual same-period Wilson source norm

December 12, 2026 UTC · Track A D1 · exact base 7beda6ca83f871ea31aa2fe7ac0731abbb169045 · fixed spatial regulator.

**Result.** In the actual interacting time-refined Wilson Hamiltonian at fixed spatial parameters, the *complete two-leg filtering discrepancy* in a bounded external Bohr band is at most \(C_n\Lambda^{-2n}\) in the original balanced Gibbs Hilbert norm for every fixed positive integer n. Both factors may be full local signed electric-plus-magnetic sources, with arbitrary real-time translates. There is no ceiling on common entering, exiting, or intermediate thermal energies. The estimate prices rather than discards the genuine nonzero opposite-leg paths from the previous batch: the two large intermediate differences each contribute an actual local commutator moment. The surviving low-difference signal, spatial refinement of the constants, and actual front amplitude are still unpaid.

## 1. Native source derivatives and Gibbs moments

Use the exact [time-refined compact SU(2) Wilson Hamiltonian](2026-12-12-wilson-electric-guard-light-front.md) \(H=(2\kappa)^{-1}\sum C_e-\gamma\sum w_p\) at fixed spatial mesh, all physical Gauss singlets, actual normalized thermal \(\rho=e^{-BH}/Z,\ B\ge B_0>0\). Let F and G be the full real local signed Hamiltonian marks of the [balanced source-word proof](2026-12-12-wilson-balanced-source-word.md), including any declared fixed-mesh physical normalization. They may be centered by subtracting constants. Adjoint and gauge symmetries are preserved in the following operations.

For each fixed n, the actual \(D_n(F)=i^n\operatorname{ad}_H^n F\) on the finite-representation core is supported on a finite region \(S_n\) formed by growing the original support along interacting neighboring plaquettes at most n times. A Casimir commutator does not grow support; plaquette multipliers disjoint from the existing support commute even on the raw link space. Their restrictions remain physical. More precisely, decompose into changes of the tuple of ordinary-link labels on \(S_n\). Only finitely many shift vectors occur for fixed n. On each such block the operator grows at most as \(C_n(1+\sum_{e\in S_n}C_e)^{(n+2)/2}\) in the input label. This is proved by induction: a fundamental compact plaquette multiplier has per-link shifts at most one, with bounded block norms; commuting one with a previously shifted block preserves polynomial degree and uses input/output labels differing only by a fixed amount. Commuting the electric sum multiplies the same block by its total kinetic eigenvalue difference; the link differences \(j'(j'+2)-j(j+2)\) are linear in \(j+1\) for bounded \(|j'-j|\). The base electric mark has degree two and the magnetic mark degree zero. Taking the finite shift sum gives the claimed bound, and the same bound applies to the adjoint on the core. In particular \(D_n^*D_n\) and \(D_nD_n^*\) obey polynomial relative graph bounds: apply the estimate twice, comparing the polynomial weight across each fixed shift. Closure on those graph domains follows by spectral truncation of the finitely many ordinary links.

The actual same-period [local electric moment theorem](2026-12-12-wilson-electric-guard-light-front.md#2-pay-the-gibbs-local-moment-without-changing-the-period) gives all the needed moments of the local polynomial weight, uniformly in spatial volume and \(B\ge B_0\) at fixed \(\ell,\kappa,\gamma\). Indeed the moment of a finite sum is bounded by a fixed multiple of the sum of the marginal moments. No factorization of the interacting state is invoked, and support size is bounded only for each fixed n. Consequently
\[
 \|D_n(F)\rho^{1/4}\|_4+\|\rho^{1/4}D_n(F)\|_4\le C_n(F).
 \tag{1}
\]
For example, the fourth power of the right weighted norm is no greater than \(\operatorname{Tr}(\rho (D_n^*D_n)^2)\) by Hilbert–Schmidt Cauchy–Schwarz, as in the balanced source theorem; the analogous left formula uses \(D_nD_n^*\). The domain claims can also be read in the physical H eigenbasis: at fixed spatial regulator H is elliptic on the compact link configuration space with smooth bounded potential, so these eigenvectors are in the requisite smooth core closure. Thus the exact commutator matrix element is \((i(E_i-E_j))^nF_{ij}\). Equations (1) remain true for real-time translates by unitary conjugation commuting with \(\rho\).

## 2. Smooth gates and the exact two-high-leg decomposition

Let \(\eta\) be a fixed smooth even cutoff with \(0\le\eta\le1\), equal one for \(|z|\le1\) and zero for \(|z|\ge2\). Write \(F_\Lambda\) for the exact real-time Fourier smear with spectral multiplier \(\eta(\omega/\Lambda)\). This is well-defined in both thermal \(S_4\) norms: real-time conjugation is strongly continuous in those norms, and the smearing kernel is integrable. The same definition, or its exact entries on the common physical basis, works without claiming \(F_\Lambda\) bounded in operator norm. For the large part,
\[
 (F-F_\Lambda)_{ij}=\Lambda^{-n}\,m_n((E_i-E_j)/\Lambda)\,D_n(F)_{ij},
 \quad m_n(z)=\frac{1-\eta(z)}{(iz)^n}.
\]
The inverse Fourier kernel of \(m_n\) is L¹: \(m_n,m_n'\in L^2\), so Plancherel and Cauchy–Schwarz with the weight \(1+t^2\) apply. Scale t to see the L¹ bound does not depend on \(\Lambda\). This and (1) give a high-leg \(S_4\) cost \(C_n\Lambda^{-n}\) on either side. Exactly the same argument gives that cost for the smaller high leg starting at \(\Lambda/4\), and for the band-pass multiplier \(\eta(z)(1-\eta(4z))/(iz)^n\). Each test keeps the original period and uses only differences, not a projection onto low absolute energies. The standard spectral transfer rule for such smearing is [the Arveson transfer relation, Eq. (3.15)](https://link.springer.com/content/pdf/10.1007/s00023-015-0440-y.pdf#page=10); the following explicit split is in the original Wilson eigenbasis.

Let \(\Pi_\Omega\) retain the external entries with \(|E_i-E_j|\le\Omega\) and assume \(\Lambda\ge4\Omega>0\). Define \(F_{\ell,h}\) with multiplier \(\eta(\omega/\Lambda)(1-\eta(4\omega/\Lambda))\), and \(G_{h,s}=G-G_{\Lambda/4}\). At each intermediate energy \(E_k\), put \(x=(E_i-E_k)/\Lambda,\ y=(E_k-E_j)/\Lambda\). On \(|x+y|\le1/4\) one has the identity
\[
 1-\eta(x)\eta(y)
 =(1-\eta(x))(1-\eta(4y))
   +\eta(x)(1-\eta(4x))(1-\eta(y)).
\]
Indeed a leg with \(|x|>1\) cannot be paired with \(|y|<1/2\) in this external band, and the symmetric statement also holds. Thus **exactly**
\[
 \Pi_\Omega(FG-F_\Lambda G_\Lambda)
 =\Pi_\Omega\big[(F-F_\Lambda)G_{h,s}+F_{\ell,h}(G-G_\Lambda)\big].
 \tag{2}
\]
Each row/column of an unbounded source in a fixed physical eigenspace is ℓ² by the local graph domain; cutting or band-passing its entries is bounded pointwise. The indexed matrix products thus converge absolutely at each external pair by Cauchy–Schwarz. More generally the balanced products are precisely the Hilbert–Schmidt closure of their two weighted \(S_4\) sides, so (2) agrees with the original exact products in that norm. No inner energy sum is restricted.

With the original balanced norm \(\|X\|_{\rm bal}=\|\rho^{1/4}X\rho^{1/4}\|_2\), the external projector is a Hilbert-norm contraction. Apply the two genuine high-leg factors from (1) to both terms in (2) with Schatten Hölder to get
\[
 \|\Pi_\Omega(FG-F_\Lambda G_\Lambda)\|_{\rm bal}
 \le C_n(F,G)\Lambda^{-2n}.
\]
Constants are independent of spatial volume, separation, both real-time translates, and the original \(B\ge B_0\) at fixed spatial Hamiltonian parameters. Ordered products, their difference, and the literal signed commutator follow by linearity, not by relying on opposite signs to cancel positive terms. For the actual oriented one-sided quadratic detector restricted to a bounded positive Bohr band and \(B\le B_1\), the corresponding norm cost has at most the additional factor \(e^{B_1\Omega/4}\), from the exact weight relation \(\rho_j\rho_i\) product square roots versus incoming \(\rho_j\). It is not uniform as \(B_1\to\infty\) by this argument. See the [physical plateau obstruction](2026-12-12-wilson-bohr-leg-filter-obstruction.md): a nonzero replacement bias is allowed here and is exactly what (2) charges.

## 3. Physical limits and next step

This supplies a real positive budget on the high intermediate contribution that the previous tested factorwise simplification could not delete. It is a difference-frequency error rather than a high common-energy trace bound; none of the two-leg arguments factorizes the thermal state or conditions away correlated exterior fields. This paper has not shown growth control of \(C_n\) with n or with \(\ell\downarrow0\); the local commutator factors and original normalized stress can both worsen in spatial units. For \(\Omega\) in a fixed physical annulus, this reduces an interacting fixed-mesh problem to a bounded-difference retained signal with a known absolute error, not a proof of decay on a shrinking shell or of a positive threshold. Maxwell supplies gapless examples with the same formal spectral split. Numerical controls cover genuinely high common centers; they cannot rule out neutral transmission or hidden low-energy states. Continue with the signed retained on-front source or a spatially uniform estimate of the actual current moments, not merely another rearrangement. The inverse-5/2 moment and the common mass gap remain unpaid.

[Fixture](verify-wilson-opposite-bohr-excursion-budget.mjs): 89,536 exact spectral triangles, including 78,016 high-common-energy triangles, 1,188 finite shift power budgets and 494 opposite physical-loop gaps. These are corroborating algebra, not the proof of actual interacting spectral decay or outside refereeing.
