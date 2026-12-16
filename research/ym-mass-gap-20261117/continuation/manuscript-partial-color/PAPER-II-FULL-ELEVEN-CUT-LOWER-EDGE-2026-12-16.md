# Paper II: the full eleven-cut positive lower edge collapses exponentially

December 16 UTC · Track B · exact base 1a0c05801bbfca4c6452c2081a26fc4d6ca51afa. Additive internal theorem using the existing literal-quarter exactness result. No external priority or physical-energy claim.

**Theorem.** In the equal-label sector of the [literal-quarter eleven-cut theorem](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md), let \(n\) be sufficiently large, \(q=\lfloor n/8\rfloor\), and \(\mathsf B_n=\sum_{e}P_e\) on the actual six-carrier singlet. In **each** isotype with \(b\leftrightarrow c\) odd and \(X\leftrightarrow Y\) either even or odd, \(\mathsf B_n\) has a *strictly positive* eigenvalue at most
\[
 C n^{3/2}\frac{(n!)^2}{(n-q-1)!(n+q+1)!}\ \le\ C n^{3/2} e^{-n/128}.
\]
In particular, adding all nine other projectors to the nearly parallel adjacent pair does **not** repair the small positive edge in this actual graph. This settles the upper estimate for the full-family smallest positive eigenvalue, not its sharp rate or geometry at a raised cutoff.

## 1. Use exactness to describe every possible repair

Write \(\mathscr D=\bigoplus_e U_e\) with its sum Hilbert product, and \(D:\mathscr D\to\mathcal I\), \(D(u_e)=\sum_e u_e\). Then \(DD^*=\mathsf B_n\). On the range of positive singular values this is exactly the physical singlet inner product of the manuscript, not a polynomial coefficient norm.

By the manuscript's exactness at \(C_1\), every vector in \(\ker D\) is a linear combination of vectors from two-edge intersections put with opposite signs on their two coordinates. In particular its \(e\)-coordinate belongs to
\[
 K_e=\sum_{f:\, f\cap e=\varnothing} U_e\cap U_f\subset U_e.
\]
Here disjointness is actual slot disjointness. The difference test needs only this coordinate restriction, not a uniform bound on the conditioning of the sum defining \(K_e\) and not any assertion that the link ranges are mutually orthogonal. Check the literal graph: at \(e=Xb\) the only compatible partners are \(Ya,Yc,Yd,ac\). Thus three same-center links and one chord must be accounted for. If full exactness failed, \(\ker D\) could include additional components that repair the near-parallel cancellation; the enlarged-cutoff relation defects are a concrete reason not to drop the hypothesis.

## 2. A commuting envelope for a sum of noncommuting link ranges

Take the conical coherent product \(u\) of the [actual isolation theorem](PAPER-II-CONICAL-ELEVEN-CUT-ISOLATION-2026-12-15.md): \(X\) points up, \(b,c\) point down, and \(Y,a,d\) have axial component \(1/3\) and equally spaced transverse directions. Let \(\Pi\) be Haar averaging and \(\psi=\Pi u/\|\Pi u\|\). That theorem proves \(\|\Pi u\|\ge c n^{-3/4}\) by an explicit nondegenerate Gaussian saddle; the standard coherent-intertwiner comparison is [Livine–Speziale, §3.2](https://arxiv.org/pdf/0705.0674#page=10). The exact antipodal binomial-weight tail from the [pair theorem](PAPER-II-LITERAL-QUARTER-ADJACENT-FRAME-2026-12-15.md) gives
\[
 \|(1-P_{Xb})\psi\|,\ \|(1-P_{Xc})\psi\|\le r_n:=C n^{3/4}\sqrt{f_j},\quad
 f_j=\frac{(n!)^2}{(n-j)!(n+j)!},\quad j=q+1.
\]

For each of the four partners \(f=ij\) above, define \(L_f=\mathbf1_{\{|J_i^z+J_j^z|\le q\}}\) on the **full carrier tensor product**. The image of the low total spin projector for that pair is contained in \(\operatorname{Ran}L_f\) because its total spin is at most q; no such inclusion is asserted for arbitrary other components or directions. All four \(L_f\) commute, since each is a function of the *same* six individual axial spin components, even when the corresponding cut projectors do not commute. Put \(L=1-\prod_f(1-L_f)\). The entire coordinate repair space \(K_e\) is contained in \(\operatorname{Ran}L\), hence \(P_{K_e}\le L\) in the upstairs space. This envelope controls the sum of the ranges without dividing by any angle between them.

In \(u\), each axial pair measurement is a sum of \(2n\) independent spinor Bernoulli variables minus \(n\) (this independence is only before gauge averaging). The mean is \(+n/3\) for \(Ya,Yd\) and \(-n/3\) for \(Yc,ac\). Selecting the applicable one-sided tail for each pair gives \(\langle u,L_f u\rangle\le \exp[-(5/24)^2 n]\) by Hoeffding, since \(q\le n/8\). The commuting union has probability at most four times this bound; no probabilistic independence across \(f\) is needed. Since \(K_e\) is made of singlets, \(P_{K_e}\Pi=P_{K_e}\), so
\[
 \|P_{K_e}\psi\|\le \frac{\sqrt{\langle u,Lu\rangle}}{\|\Pi u\|}
 \le C n^{3/4}e^{-25n/1152}.
\]
It would be incorrect to apply the Bernoulli estimate after Gauss conditioning, or to bound the sum of actual noncommuting projections by a probabilistic union. The common-axis envelope and the singlet projection equality are what make the argument valid.

## 3. Produce a small positive singular value with both characters

Let \(w\in\mathscr D\) have coordinates \(P_{Xb}\psi,-P_{Xc}\psi\) on the two indicated edges and zero elsewhere. Its image has norm at most \(2r_n\). It is odd under \(\tau=(b\,c)\) since the identical coherent spinors there give \(\tau\psi=\psi\). Let \(\sigma=(X\,Y)\) act by simultaneous unitary relabeling of the carrier and graph coordinates (no oriented chain is involved in degree one). Then \(w_s=w+s\,\sigma w\), \(s=\pm1\), has the claimed character and \(\|D w_s\|\le 4r_n\). The \(Xb\) coordinate of \(\sigma w\) is zero. For every \(z\in\ker D\) the \(Xb\) coordinate \(z_e\) lies in \(K_e\), so
\[
 \|w_s-z\|\ge \operatorname{dist}(P_{Xb}\psi,K_e)
 \ge 1-r_n-C n^{3/4} e^{-25n/1152}.
\]
In the last step \(P_{K_e}P_{Xb}=P_{K_e}\). Let \(v_s=(1-P_{\ker D})w_s\); this has the same character, has norm at least \(1/2\) for all sufficiently large \(n\), and \(Dv_s=Dw_s\). The min–max bound on \(D^*D\) restricted to the **kernel complement** of this symmetry sector is now \(64 r_n^2\). Passing positive singular values to \(DD^*\) preserves the sector. This certifies a positive eigenvalue rather than a test vector largely in the null space.

## 4. Checks, limits and originality

The [exact small-axis fixture](verify-paper-ii-full-eleven-cut-lower-edge-2026-12-16.mjs) independently enumerate graph disjointness and ± symmetries, check the common-axis envelope by lattice weights, and compare its coarse exponential bound to direct rational Bernoulli tails. The theorem depends on actual full \(\ker D=\operatorname{im} d_2\), not a computation of abstract intersections alone. The classic near-parallel-lines example completed by the perpendicular axis has a relation among the three lines that is not generated by pair intersections; our \(\ker D\) conclusion would fail there. This also explains why the nonorthogonal hereditary decomposition does not imply a good frame and why approaching 2 in the previously checked even sectors did not answer this question.

The sum-of-projections/Gram spectral transfer is standard linear algebra (compare [Halmos's two-subspace theorem](https://www.ams.org/tran/1969-144-00/S0002-9947-1969-0251519-5/S0002-9947-1969-0251519-5.pdf#page=4) for the adjacent pair, not the full graph). The substantive extension here is the full physical-intertwiner frame failure from the literal relation complex plus an explicit common-axis bound on every repair coordinate. Independent internal and broader nearest-prior review of this new result remain open; overall readiness B. No assertion for the enlarged-cutoff chain, individual physical Hamiltonian energies, stress-trace weight or the Yang–Mills gap. The Maxwell, hidden-state, neutral, sign and normalization controls are unchanged because no physical transfer claim is made.
