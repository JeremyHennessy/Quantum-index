# Dress the magnetic observable without changing the Wilson Hamiltonian

December 16 UTC · Track A C/D1 · base 9ad8904bbcd59f5ec81d17ce22c5f87f39623457.

**Result.** In the same exact ordered compact SU(2) strong-electric problem, the full normalized signed rest-source measure now obeys
\[
 \mu_{S,B}([\eta,2\eta])\le Cg^5\eta,\qquad
 g^{11/2}\le\eta\le g,\quad B\ge\max(1,(12/c)\log(1/g)),\quad 0<g\le g_* .
\]
This is uniform in volume and original period. A supported replacement of the **magnetic observable**, with its exact correction kept in the physical spectrum, improves its cold shell debit from \(g^{14}/\eta\) to \(C(g^{16}/\eta+g^{14}\eta)\). The [actual signed remainder](2026-12-16-wilson-remainder-light-split.md) is now comparable to that new debit at the bottom of the interval. No other conjugation of the Hamiltonian, extra normal-form order, or assumed physical threshold is involved.

## 1. Correct the magnetic operator's commutator, not the Hamiltonian

Use the same exact \(\widetilde H=K+D+R\), with \([K,D]=0\), \(D=O_{\rm form,loc}(g)\), and \(R=O_{\rm form,loc}(g^6)\), from the [original ordered Wilson decomposition](2026-12-15-wilson-uncut-submagnetic-rest-bound.md) and [local-form refinement](2026-12-16-wilson-remainder-form-rest.md). The unitary already used for that Hamiltonian is kept fixed. On a positive true transition the actual signed source still has the exact \(-D\) piece, not a trial magnetic mark.

Split the *actual* remainder \(R=R_d+R_o\) by the local electric time average. Define two supported observable corrections
\[
 B_1=\mathcal I[R_o,D],\qquad C_1=\mathcal I[D,B_1],
 \qquad U_1=C_1-B_1,\qquad M=D+U_1 .
\]
Both corrections are Hermitian because their inputs are anti-Hermitian. Both are off-electric with local strengths \(O(g^7)\) and \(O(g^8)\), respectively. Every inverse is of the exact local electric cohomology type; it neither assumes nor concludes that distinct electric labels give a physical threshold. The interaction norms can lose fixed support weights in these finitely many operations. As \([K,B_1]=[R_o,D]\) and \([K,C_1]=[D,B_1]\), one has the exact form identity
\[
 [\widetilde H,M]=A+G+L,\qquad
 A=[R_d,D],\quad G=[D,C_1],\quad L=[R,U_1].
\]
The \(g^7\) term \(A\) is diagonal, \(G\) is off-electric of strength \(O(g^9)\), and the unrestricted term \(L\) has strength \(O(g^{13})\). The basic electric inverse is classical in normal-form methods (cf. [Abanin et al.](https://arxiv.org/abs/1509.05386)); this calculation instead moves contributions within a tested source while keeping the same exact compact-link Hamiltonian and thermal period.

## 2. Pay the new magnetic first moment at the actual cold density

Let \(k=V^{-1}\langle K\rangle\) under the exact original-period rotated Gibbs state. The [cold occupation estimate](2026-12-16-wilson-cold-subquadratic-rest.md) gives \(k=O(g^{12})\) under the stated cooling. The nested commutator in the positive magnetic first moment \(\int\omega\,\mu_{M,B}(d\omega)=\langle[M,[\widetilde H,M]]\rangle/(2V)\) has six terms:

| Term | Local strength | Supported vacuum control |
|---|---:|---|
| \([D,A]\) | \(g^8\) | locally diagonal and vacuum-annihilating |
| \([U_1,A]\) | \(g^{14}\) | zero vacuum scalar, since the local \(A\) is diagonal |
| \([D,G]\) | \(g^{10}\) | off-electric, so zero vacuum scalar |
| \([U_1,G]\) | \(g^{16}\) | general bounded term |
| \([D,L]\) | \(g^{14}\) | zero vacuum scalar from its outer diagonal \(D\) |
| \([U_1,L]\) | \(g^{20}\) | general bounded term |

The statements apply to supported densities obtained by pairing overlaps. For example both entries of \([D,A]\) act by scalars on the union vacuum and their commutator remains locally electric diagonal; vanishing scalar implies vanishing of both vacuum blocks. Averaging \(R\) termwise supplies locally diagonal densities for \(R_d\). For \(G\) use \(\mathcal E[D,C_1]=0\) already at each union because the \(D\) density commutes with the union's \(K\) and the \(C_1\) density is off-electric. Thus the off-electric claim is stronger than just a cancellation after summing translations. For \(L\) no parity is imposed. The bounded form/domain and thermal energy-moment proof is unchanged from the local-form theorem, since \(M\) has a bounded commutator with \(K\).

Use the occupation factor \(k\) for the first row, \(k+\sqrt{k}\) for zero vacuum scalars, and the direct norm for the two unrestricted rows. Per site the first moment is then bounded by
\[
 C\bigl[g^8 k+(g^{10}+g^{14})(k+\sqrt{k})+g^{16}+g^{20}\bigr]
 \le Cg^{16}.
\]
This is an actual absolute signed first-moment bound across all thermal pairs. Small rotated occupation has not been used to conclude that any individual physical gap is large.

## 3. Keep the exact correction and the original rest source

The physical magnetic term is \(D=M-U_1\). The correction \(U_1\) is off-electric of strength \(f=O(g^7)\), not a free dropped counterterm. The [two-inverse light estimate](2026-12-16-wilson-remainder-light-split.md) applies to **any** supported off-electric Hermitian input of form strength \(f\) in this exact Hamiltonian: writing it as one true commutator of size \(O(f)\) plus residual size \(O(g^2 f)\), then using the local first moment, gives \(C(1+k) f^2(\eta+g^4/\eta)\). In particular it pays \(C(g^{14}\eta+g^{18}/\eta)\) for the full exact \(U_1\). This factor is a true energy difference on original transitions, not an approximation of kinetic and physical bands. Together with \(Cg^{16}/\eta\) for \(M\), this proves the improved magnetic shell bound.

For \(J\) the previous cold first moment is at most \(Cg^{18}\), from \(g^5 k+g^{10}(k+\sqrt{k})\). The original \(\omega^2 X\), \(\omega E_2\), and \(F\) estimates from the light-split note still pay \(Cg^5\eta,\ Cg^{12}\eta,\ C(g^{12}\eta+g^{16}/\eta+g^{24}/\eta)\), respectively. Combining these through the same positive pair measure and quadratic inequality yields \(Cg^5\eta\) when \(\eta^2\ge g^{11}\). The proof retains physical energy normalization and original \(B\) exactly; the two additional observable corrections are a proof device, not a new physical source.

## 4. Stress test and next pitfall

When \(R_o=0\), both corrections vanish, and only the original electric-diagonal commutator \([R_d,D]\) remains. Its signed first moment pays local occupation, as expected. An unrestricted \(R_o\) need not satisfy that implication; both \(G\) and \(L\), and the spectrum of the identity correction \(U_1\), have been charged. A finite compact lattice estimate over a shrinking interval is compatible with logarithmically soft weights, massless comparisons, and states invisible to this scalar source. In particular the new bounds still do not pay fixed-\(g\) spectral weight as \(\eta\to0\), the inverse-5/2 physical moment, or a dense common threshold.

The two \(g^{16}/\eta\) debits now come from different operators (the corrected magnetic first moment and the assembled off-electric remainder). An additional order in only one of them cannot by itself extend the cutoff. Prefer a genuine low-frequency comparison in the retained block rather than more finite-order bookkeeping. [Fixture](verify-wilson-magnetic-observable-dress-2026-12-16.mjs) checks exact-form algebra, block symmetries, vacuum scalar cancellations, and the endpoint exponents (19,001 assertions; finite inverse comparisons use a numerical tolerance). No external review or priority claim.
