# Paper II: the exact ten-edge neutral relation at the quarter-cutoff onset

December 14, 2026 UTC · additive Track B2 at f7875eae76f49270c91d9085b4743f26f9c58a7b · equal SU(2) labels \(n=8\), soft highest-weight cutoff \(K=2\). No change to the frozen manuscript or readiness B.

**Result.** In the actual six-carrier invariant space, every nonzero pair-cut first-homology class has minimum edge support exactly **10, 14, or 15**. The six ten-edge lines are precisely the relations on the complete graphs on five of the six slots; their signed lifts already sum to zero in the original direct sum, not just modulo matching boundaries. An explicit bracket formula witnesses the relation that appeared on adding \(bc\) to the eleven-cut family. In fact it does not use the two links to the sixth slot \(d\) and cannot be represented on fewer than those ten edges, even allowing all six-slot matching boundaries.

## Setting and explicit witness

Use labels \(0,\ldots,5=(X,Y,a,b,c,d)\) and \([ij]=\det(x_i,x_j)\), with each spinor having homogeneous degree eight. Write \(U_{ij}\) for the actual invariant subspace divisible by \([ij]^7\). By multiplicity-free Clebsch–Gordan this is exactly the pair-cut range with highest weights zero and two, not a selected coordinate subspace. Distinct adjacent ranges intersect trivially by degree, and disjoint ranges intersect by divisibility by both literal primitive powers. A relation is a tuple in \(\bigoplus_e U_e\) with zero sum. Matching boundaries are pairwise transfers \((u,-u)\) for \(u\in U_e\cap U_f\). Their quotient is the first homology in the [fifteen-link result](PAPER-II-FIFTEEN-CUT-LINKS-AND-FIRST-DEFECT-2026-12-14.md).

Let \(G=S_{\{0,1,2,3,4\}}\), \(H=S_{\{0,1\}}\times S_{\{2,3,4\}}\) and \(\operatorname{Alt}_F=\sum_{p\in F}\operatorname{sgn}(p)p\). These are unnormalized. Set
\[
\begin{split}
P_0&=[01]^7[05][15][23][24][25]^6[34]^7,\\
P_2&=[01]^7[05][15][23]^3[24][25]^4[34]^5[45]^2,\\
P_9&=[01]^7[05][12][23][25]^6[34]^7[45],\\
b&=17P_0-70P_2-36P_9,\qquad a=\operatorname{Alt}_H b .
\end{split}
\]
For \(e=p\{0,1\}\subset\{0,\ldots,4\}\), let \(R^5_e=\operatorname{sgn}(p)p a\), and set the other five entries to zero. The \(H\)-alternation makes this well-defined. Summing over ten cosets gives exactly \(\operatorname{Alt}_G b=0\).

Here is a finite-dimensional proof of that identity independent of a polynomial-expansion zero test. The \(G\)-sign invariant space is \(\operatorname{Inv}(\wedge^5 V_8\otimes V_8)\), of dimension \(8-6=2\): among the five-element subsets of \(\{-8,-6,\ldots,8\}\), eight have sum eight and six have sum ten. Evaluate at \(x_5=(0,1)\), \(x_i=(1,z_i)\) for \(i<5\). The rows for \(z=(-2,-1,0,1,2)\) and \(z=(-2,-1,0,1,3)\) on the three alternating words are
\[
\begin{pmatrix}
35683200&14990400&-12297600\\
452753280&199056960&-173255040
\end{pmatrix}.
\]
The first two columns have determinant \(316036546560000\). Both rows kill \((17,-70,-36)\); the two evaluations therefore determine zero in the entire two-dimensional space. The exact fixture also expands all coefficients in a different check of the same identity.

## Why no matching-boundary change can erase an active edge

Put \(B_{01}=\sum_{f\ne01}(U_{01}\cap U_f)\), using **all** fifteen pair cuts, including those to slot 5. Any matching boundary has its 01 entry in \(B_{01}\). Because \(a\) is \(H\)-alternating and \(B_{01}\) is \(H\)-stable, membership would imply membership in \(\operatorname{Alt}_H B_{01}\). The latter is spanned by alternations of
\[
 [01]^7[05][15][23]^7[24][34][45]^6,\quad
 [01]^7[05][12][23]^7[34][45]^7,\quad
 [01]^7[03][12][23]^7[45]^8.
\]
For completeness, the exact characteristic-zero calculation constructs the six noncrossing bracket basis vectors of residual multidegree \(1,1,1,1,8,8\) for each of the six disjoint partners, then verifies each of the 36 alternating columns against these three vectors. It solves on a nonsingular three-row minor by the integer adjugate and checks **every** remaining coefficient, not just the evaluation minor. The chart above is injective: take \(x_5\) to the vertical axis by \(SL_2\), and normalize the nonzero first coordinates of the others by homogeneity on a dense chart. Base-nine monomial packing is unambiguous because none of the five separate exponents exceeds eight.

The four evaluation points
\((-2,-1,0,1,2)\), \((-2,-1,0,1,3)\), \((-2,-1,0,2,3)\), and \((-3,-1,0,1,2)\), on these three alternations and \(a\), give after positive row division by \(4,12,12,512\):
\[
 \begin{pmatrix}
132&-129&-628&-588\\
1588&-801&-4268&14868\\
1588&-2481&-4520&-45612\\
132&-129&-880&-588
\end{pmatrix}
\]
of determinant \(-284497920000\). So \(a\notin B_{01}\); by permutation each active entry survives modulo its entire local boundary sum. In particular it survives even after admitting the previously omitted cuts. This certificate uses exact polynomials and exact integer arithmetic; finite-field rank is not needed to certify the obstruction.

## Global structure and support

For the transposition \(t_i=(i\,5)\) let \(R^i=-t_i R^5\) (\(i\ne5\)), keeping \(R^5\) unchanged. The transformation is \(pR^i=\operatorname{sgn}(p)R^{p i}\) since \(R^5\) is \(G\)-sign. The resulting sum transforms by sign already before quotienting. The full first chain space has no sign: the cut stabilizer \(S_2\times S_4\) would require the residual two endpoint slots to be symmetric after factoring the odd bracket, so a \(V_2\) multiplicity in \(\wedge^4V_8\). The two weight multiplicities at 2 and 4 are both 11. Thus \(\sum_iR^i=0\) as tuples; direct exact expansion also checks the 01 component of this signed identity. Since the sign twist of the standard module is irreducible and the quotient image is nonzero, the six classes span a five-dimensional module with exactly that one relation. The prior exact rank computation shows that this is the entire full pair-cut \(H_1\) at this grade.

For any edge \(e\), the component map \([R]\mapsto R_e\bmod B_e\) is well-defined. Only \(R^i\) with \(i\notin e\) contribute. The four such images sum to zero, transform by sign-twisted permutations of the four complementary labels, and are not all zero by the determinant. Their three-dimensional standard quotient is irreducible over characteristic zero. Consequently for a class \(\sum c_i[R^i]\) the \(e\) component vanishes modulo \(B_e\) **if and only if** the four coefficients outside \(e\) are equal. Coefficients are defined up to adding a constant to all six.

For a nonconstant coefficient vector its largest equal block has size at most five. If it has size five, exactly five edge components can be absent and the representative is a multiple of one of the ten-edge tuples. If it has size four, exactly one edge component can be erased: it belongs to \(B_e\), so write it as a sum of pair overlaps and subtract their matching boundaries at that edge. The other fourteen are unavoidable. If every equal block has size at most three, all fifteen components are unavoidable. This proves the exact support classification without counting edge incidences of an arbitrary chosen lift. On the former eleven-plus-\(bc\) family the ten-edge support is exactly the complete graph missing \(d=5\), so this is an explicit generator of its previously certified one-dimensional defect. No attempt is made to extrapolate this support classification to unequal labels or growing \(q\).

## Reproduction and precedent

Run [the exact fixture](verify-paper-ii-ten-edge-neutral-relation-2026-12-14.mjs) with Node; it checks both alternation arguments, 36 original overlap columns, and the displayed determinant. An independent reversed four-leaf noncrossing calculation over 65521 gives rank 239 for the ten-edge family against alternating rank 240, and rank 225 equal to its upper bound upon removing one edge. This corroborates but does not replace the analytic support argument.

[Howard–Millson–Snowden–Vakil, Proposition 2.6](https://math.stanford.edu/~vakil/files/hmsv030708.pdf#page=6) supplies the integral noncrossing basis; their [Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) describes relations of the underlying invariant algebra, not matching homology at this fixed separate-divisor-power multidegree. The explicit signed orbit and sharp support follow here from that basis, small exact identities and ordinary symmetric-group representations. [Maszczyk, Theorem 1](https://arxiv.org/pdf/0811.3997#page=3) gives acyclicity under distributivity; this actual tuple certifies a failure of the needed distributivity, not a new general resolution theorem. These comparisons do not establish worldwide novelty or external review. This is a finite-grade representation-theoretic result, not control of energy, a trace inverse moment or a physical mass gap.
