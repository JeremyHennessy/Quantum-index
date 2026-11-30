# Doubly used Wilson links admit an exact random Haar surgery

**2026-11-30. Full-strength conditional identity for overlapping words, including repeated use inside one word. Does not solve the collective short-loop response.**

The [shared-path calculation](2026-11-30-overlap-shared-path-channel-reduction.md) uses a single tensor product across a path shared by distinguishable closed words. More generally choose any conflict-independent set D of inner Wilson links, each used exactly twice in the complete product F of normalized loop traces and absent from the mark Y. The words may cross and have arbitrary other repetitions. Independence here means no ordinary action plaquette uses two selected links. Condition on all other links. At a selected e the heatbath has tilt \(z_e\le6\beta_I\), axis \(\widehat v_e\), and exactly
\[
 \mathbb E(qq^\top\mid\text{off }q)
 =(1-r_2(z_e))\,I/4+r_2(z_e)\,\widehat v_e\widehat v_e^\top
\]
from the [quadratic response](2026-11-30-exterior-wilson-perimeter-filter-for-seam-words.md). Since F is a degree-two homogeneous polynomial in each selected quaternion, its expectation is precisely the following product of conditional operations. For each e, choose independently:
- with probability \(1-r_2(z_e)\), Haar-average the selected link;
- with probability \(r_2(z_e)\), evaluate the selected link at its unit \(\widehat v_e\).

The choices depend on the fixed remaining fields but not on selected values. The identity acts on the original polynomial, so later removal of a backtrack or reduction of its displayed degree creates no problem. It is a convex combination of actual averages and evaluations, not an unsigned graph probability for the entire reference pairing sum.

## Exact local surgery and lack of a universal contraction factor

Write normalized trace as w. After cyclically positioning the two appearances, the following four Haar operations cover different words and the same word, choosing orientations as needed:
\[
\begin{aligned}
 \int w(qA)w(qB)\,dq&=\tfrac14 w(AB^{-1}),&
 \int w(qA)w(q^{-1}B)\,dq&=\tfrac14 w(AB),\\
 \int w(qAq^{-1}B)\,dq&=w(A)w(B),&
 \int w(qAqB)\,dq&=-\tfrac12 w(A^{-1}B).
\end{aligned}
\]
The first two are the S³ second moment; the third is Haar conjugation onto the scalar, and the fourth follows from \(\int qAq\,dq=-A^{-1}/2\) for unit A. Products of appropriately based return paths in these formulas are closed words, even when A and B individually run between different endpoints. The updated terms are gauge invariant under the remaining inner gauge law. These four operations were checked on 96 inputs with the exact degree-two Haar quadrature on quaternion basis directions.

This also identifies a constraint on taking absolute values: if a link is traversed forward and backward within the **same** word, projecting it can split that word into two without any coefficient less than one. No general counting argument may assign a factor 1/4 to every doubled-link singlet. The \(-1/2\) case also shows why diagram-by-diagram positive signs cannot be assumed.

## One same-word overlap and a precise multi-link test

Consider a simple segment P, traversed once forward and once back inside \(w(P A P^{-1} B)\), with closed returns A,B at its ends. Take h conflict-independent usable links in P absent from A,B,Y and other words. Averaging **any one** of those links over Haar makes the entire product P Haar with the other path values fixed. The result for this word is then always \(w(A)w(B)\), regardless of which selected links are integrated, and the other words are not changed. Thus
\[
 \big|\mathbb E_I\big[Y\,G\{w(PAP^{-1}B)-w(A)w(B)\}\big]\big|
 \le 2\mathbb E_I|Y|\,
     \exp[-4h/(6\beta_I+4)]
\]
for a product G of other normalized words avoiding the selected links. Only the all-evaluation choice can contribute to the error. The last bound uses \(1-r_2(z)=4A(z)/z\ge4/(z+4)\) from the [strict mean barrier](2026-11-30-seam-heatbath-projector-null-mixing.md). The product residual is not a claim that the return loops are independent; it may have an unsuppressed connected expectation against Y.

More generally, suppose a set of Haar choices has a readily verified algebraic property: whenever it holds, *all* the resulting surgeries and remaining evaluations produce the same reference function \(G_0\) of the nonselected fields, independent of which good choices occurred. If \(|F|,|G_0|\le1\), the entire marked error to \(G_0\) is bounded by
\[
 2\mathbb E_I\big[\,|Y|\ \mathbb P(\text{bad choices}\mid\text{nonselected})\big].
\]
For example, if it suffices to use Haar at least once in each of t designated sets \(D_i\), then a union bound is \(\sum_i e^{-4|D_i|/(6\beta_I+4)}\), not requiring disjointness of the sets. The equality of the residual across the good choices is essential: the choice probabilities depend on the actual fields, so even different constant residuals cannot automatically be discarded against a centered Y. This reduces particular overlapping networks to a verifiable surgery condition, but no coverage or small-probability theorem for the full pairing ensemble or its normalized trace response follows here.
