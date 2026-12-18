# Paper I: dense same-midpoint soft-color counts from separated Wilson estimates

December 18, 2026 UTC · Track B · additive scope and priority audit. This is a consequence of the frozen Theorem 2, not an independent originality claim and not a continuum or mass-gap result.

## 1. Shared links do not obstruct this precise family

Keep the literal compact isotropic midpoint \(A=RR^*/\Lambda\), original period \(N\), physical Gauss space and all the frozen [Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion) assumptions, including the cutoff \(J+1\le\gamma\sqrt\beta\) and the appropriate period condition on the Schatten conclusion. At each vertex in an arbitrary finite set \(D\) prescribe **one** nonempty proper subset and let \(P_x\) be its soft-color projection. At different vertices the subgroup rotations commute on the upstairs link space: disjoint links have separate factors, and on a shared link the outward rotations at opposite ends are, respectively, left multiplication and right multiplication by the inverse. This uses orientation rather than treating the tensor factors of neighbouring stars as disjoint. Averaging against the finite central character sums then commutes as well. Each projection separately commutes with the full gauge group (via common conjugation at its center and opposite-end commuting actions), so the statement persists on the invariant space. Multiple crossed subsets at the **same** vertex need not commute and are excluded.

For \(S\subseteq D\) let \(P_S=\prod_{x\in S}P_x\). The periodic nearest-neighbour ball of radius three has at most 63 vertices, since it is the image of the 63 integer sites of \(\ell^1\)-radius three in \(\mathbb Z^3\). Greedy packing selects \(I\subseteq S\) of size at least \(\lceil |S|/63\rceil\) with distance at least four. \(P_S\le P_I\), so
\[
 \|P_S \Pi_u\|\le(1+e^{u/2})e^{-c|S|/63},\qquad
 \|P_S A^\ell\|_{S_p}\le 2e^{-c|S|/63}Z_N^{1/p},\quad p=N/\ell\ge2 .
\]
For example the second comparison squares the load to \(\|A^\ell P_S A^\ell\|_{S_{p/2}}\) and uses positive-order monotonicity of the individual eigenvalues. No hidden disjointness assumption on \(S\) itself was added. This only pays one separated witness per at most 63 active stars; it does not identify the cost of each adjacent pair separately.

## 2. Weighted exponential count estimate in the actual blank factor

For arbitrary deterministic weights \(w_x\ge0\) put \(K=\sum_{x\in D} w_x P_x\), and let \(Q_k=1_{[k,\infty)}(K)\), \(k>0\). Define \(r=e^{-2c/63}\) and
\[
 G(t)=\prod_{x\in D}\big[1+r(e^{t w_x}-1)\big],\qquad t\ge0 .
\]
At a fixed midpoint the finite joint functional calculus gives the **operator identity**
\[
 e^{t K}=\prod_{x\in D}\big[1+(e^{t w_x}-1)P_x\big].
\]
This is not a hypothesis that occupations have an independent Gibbs distribution. The coefficients in its subset expansion are nonnegative. Since \(Q_k\le e^{-tk}e^{tK}\), sandwich by \(A^\ell\) and apply the triangle inequality in \(S_{p/2}\), retaining the separate empty term:
\[
 \frac{\|Q_k A^\ell\|_{S_p}^2}{Z_N^{2/p}}
 \le e^{-tk}\{1+4[G(t)-1]\}
 \le 4e^{-tk}G(t).
\]
The identical expansion sandwiched by \(\Pi_u\), using the operator norm bound for each subset, gives
\[
 \|Q_k \Pi_u\|^2 \le (1+e^{u/2})^2e^{-tk}G(t).
\]
Take the infimum over \(t\ge0\) and use the trivial bounds one as needed. For weights one and \(M=|D|\), \(k/M=\theta>r\), the elementary minimization gives \(e^{-M D_{\mathrm{bin}}(\theta\|r)}\) where \(D_{\mathrm{bin}}=\theta\log(\theta/r)+(1-\theta)\log((1-\theta)/(1-r))\); \(\theta=1\) is its limiting formula. These formulas bound the **normalized Schatten load**, not only an expectation and not an altered-clock system. At the same period \({\rm Tr}(A^N Q_k)/Z_N\le \|Q_k A^\ell\|_{S_p}^2/Z_N^{2/p}\) follows by Hölder pairing \(A^\ell Q_k A^\ell\) with \(A^{N-2\ell}\), including \(\ell=N/2\) by trace. The expectation alone would not justify the reverse inference.

## 3. Exactly what this buys in the manuscript program

Insert \(1-Q_k\) in a qualified blank segment only. The same original denominator, even Schatten exponents and complete source-clearance requirements in Theorem 2 are unchanged. Its telescoping bound has this new count load in place of the earlier all-marks load, and does not require changing the source windows. Under the same admissible low-band overlap condition the same Ritz argument with \(Q_k\) gives the vacuum-relative level comparison, up to its existing smallness condition. There is no conclusion about propagation of states that survive this **one-sided** deletion. The schedule of separate midpoint insertions is still subject to the original temporal requirements; no independent count across time or unbuffered signed seam is asserted. The bound is compatible with coherent curvature, low neutral hidden states, and the site/midpoint distinction. It does not pay Track A or purport to rule out Maxwell-like low frequency weight.

## 4. Precedents, exact differences and disposition

* [Draper–Gupta, §3.2 Eqs. (47c)–(48) and §3.3 Eqs. (53c)–(54)](https://arxiv.org/html/2610.23681v1#S3) provide the exact finite-period doubled spatial-site insertions for a selected link irrep and for a chosen fixed-label site-singlet. Their half spatial actions flank the seam. Their expectation convention describes probability; it is not this kinetic-midpoint weighted threshold and normalized Schatten load. A useful implication runs **here** from the load to probability by Hölder; the converse is unavailable without more input. The [project's native finite-period diagnostic](PAPER-I-FINITE-PERIOD-NATIVE-SEAM-PRIORITY-2026-12-18.md) also checks explicitly why substituting the site probability for the midpoint load would be wrong.
* [Biskup–Chayes–Starr, Theorem 2.4, Eq. (2.23), printed p. 619](https://www.math.ucla.edu/~lchayes/lchayes_website_folder/new_publications_folder/bcs_quantum.pdf#page=9) supply the reflection-positive dissemination of products of translated disjoint spatial operators into full-block products. They attribute the fundamental chessboard consequence to their earlier reference. Their standard argument is important prior art. It neither automatically turns shared-star rotations into a joint functional calculus nor supplies the actual isotropic midpoint load / original-period signed window comparison. Conversely this note does not prove a more general chessboard estimate or replace the geometric and reflected Wilson estimates used for the separated inputs.
* The dense step here uses basic endpoint action algebra, greedy packing, positive expansion and Schatten Hölder. **Classification: direct consequence of the project's separated estimate plus standard mathematics.** Do not market it as a standalone original theorem. The substantive remaining priority question is the original exposed geometry estimate on the genuine midpoint and its source-relative signed use, not the combinatorial corollary. Readiness B, frozen manuscript unchanged.

[Verification fixture](verify-paper-i-dense-soft-count-2026-12-18.mjs): 29,915 checks on periodic packing, opposite quaternion actions, weighted generating sums and binary minimization. Finite arithmetic supports but does not replace the operator proof. Internal only.
