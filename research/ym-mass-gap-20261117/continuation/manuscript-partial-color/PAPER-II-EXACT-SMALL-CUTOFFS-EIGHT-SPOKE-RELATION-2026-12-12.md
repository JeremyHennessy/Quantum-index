# Paper II core: exact small cutoffs and the hidden eight-spoke relation

December 12, 2026 UTC · Track B B2 · exact base d02b9583af31e536a8352c4c8ee4caec6bc7e1a0 · additive internal proof packet. Frozen original manuscript and readiness B unchanged.

**Main result.** For six equal SU(2) highest weights \(n\), the two-center ten-pair soft-cut rank is now settled for **every admissible carrier grade at inclusive cutoff \(K\le5\)**. Here \(q=\lfloor K/2\rfloor\) and admissibility means \(0\le K<n\). The stable matching formula begins at \(n=7\) for \(q=1\) and \(n=11\) for \(q=2\); below those thresholds it can fail for a genuinely collective reason. At \((n,q)=(10,2)\) the ten cuts remove **576** of the **671** invariant directions, not the matching prediction **577**. All 293 expected independent pair-overlap relations are present. There is exactly one additional relation modulo them, odd under each of three independent swaps. It can be supported on the eight spokes and cannot be represented on any support missing even one spoke. An explicit exact bracket witness is supplied. This does not claim a new invariant ring, a rank result for every graph or all large cutoffs, or a physical energy bound.

## 1. Model and complete equal-label statement

Set \(V_n=\operatorname{Sym}^n\mathbb C^2\), and \(\mathcal I_n=\operatorname{Inv}(V_n^{\otimes6})\) with labelled slots \(X,Y,a,b,c,d\). The graph consists of the eight spokes \(Xi,Yi\) for \(i=a,b,c,d\), the central edge \(XY\), and the leaf edge \(ab\). A soft cut \(U_e\) is the actual invariant subspace with coupled highest weight at most \(K\) across the declared pair. No commutativity between projectors is assumed. The dimension of the common kernel of their orthogonal projections is \(D_n-r(n,q)\), where \(D_n=\dim\mathcal I_n\) and \(r=\dim\sum_e U_e\).

Put
\[
 D_s=((s+1)^3+s+1)/2,\quad
 R=(n+1)(q+1)^2-q(q+1)(q+2)/2,\quad
 J=(q+1)^2+q(q+1)(2q+1)/3,\quad
 U=10R-17J+2D_q .
\]
Then, for this graph:
\[
 \begin{array}{c|c|c|c}
 q &\text{low }n&\text{actual removed ranks in order}&\text{matching formula }r=U\\\hline
 0 &1,2,3&5,15,24&n\ge4\\
 1 &3,4,5,6&34,64,111,153&n\ge7\\
 2 &5,6,7,8,9,10&111,175,260,369,472,576&n\ge11
 \end{array}
\]
The formula also holds at \(q=0,n=1,2\) as direct small exceptions. For \(q=0\) the analytic range \(n\ge4\) is the [earlier exact zero-cut theorem](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md); for \(q=1\), the first two stable grades \(7,8\) are directly checked below and \(n\ge9\) uses that theorem (its \(n=9\) original-space certificate is not generic endpoint injectivity). For \(q=2\), the new \(n=11\) exact rank 667 joins [the exact labelled grades \(12,13\)](PAPER-II-SEGRE-COLLISION-POWER-QUOTIENT-2026-12-12.md), then [the original-space grade \(14\)](PAPER-II-N6Q2-EXACT-TEN-CUT-BOUNDARY-2026-12-12.md), then the theorem for \(n\ge15\). The finite counts in these transition grades match the local matching upper, so the previously proved matching-piece theorem passes to every subfamily in those grades where its named local hypotheses have been checked. At \(q\ge3\) the older exact range \(n\ge6q+2\) is preserved; no new blanket threshold is inferred. Unequal weights and other graphs remain in their separately qualified ranges.

To verify the dimensions, write \(m=n-q\). Multiplicity-free pair fusion gives \(U_{ij}=[ij]^m\mathcal I_{\mathbf d(e)}\), with residual degrees \(q\) in slots of the cut and \(n\) elsewhere (we identify SU(2) with its complexified polynomial invariants). Indeed the residual pair's greatest possible highest weight is \(2q\), the bracket is an invariant, and multiplication realizes exactly the summands of that parity below the cutoff, by injection and the ordinary Clebsch–Gordan decomposition. When the pair spin is \(j\in\{0,\ldots,q\}\), the other four slots can be paired into spins \(b,c\le n\). The number with \(|b-c|\le j\le b+c\) is \((2j+1)(n+1)-3j(j+1)/2\): first take the width-\(j\) band, then remove its triangle of \(b+c<j\). Sum to obtain \(R\). For disjoint double cuts, count triples of spins \(a,b\le q,c\le n\) satisfying the triangle inequalities. Because \(n>2q\), the last cap never binds, leaving \(J=\sum_{a,b=0}^q(2\min(a,b)+1)\). A perfect matching of triple cuts counts the triangles with all spins at most \(q\), giving \(D_q\). For example subtract the three disjoint strict failures \(a>b+c\) from \((q+1)^3\). Finally \(D_n\) follows by the degree-\(n\) Hilbert series of the five-generator Segre cubic, or by summing squared three-slot multiplicities \(n-s+1\) for spinor labels \(n+2s\) with \(s\ge0\), and \(n-2t+1\) for \(s=-t<0\).

## 2. Exact characteristic-zero rank, not a repeated finite-field guess

Use the labelled degree-one bracket products
\[
 (z_0,z_1,z_2,z_3,z_4)=
 ([01][23][45],[01][25][34],[03][12][45],[05][12][34],[05][14][23])
\]
with labels \(0,\ldots,5=(X,Y,a,b,c,d)\). The classical equal-weight invariant ring is the single cubic quotient (HMSV [§1.4, six-mark exception](https://arxiv.org/html/0909.3230v1#S1.SS4) and [Theorem 2.5, noncrossing bases](https://math.umd.edu/~millson/papers/hmsvfinalversion.pdf#page=11)). In these coordinates the relation is
\[
 F=z_0^2z_3+z_0z_1z_3-z_1z_2z_4
      +z_0z_2z_3+z_0z_3z_4+z_0z_3^2 .
\]
The [integer rank verifier](verify-paper-ii-ten-cut-exact-small-grades.mjs) checks it by direct substitution at six distinct original projective marks, and checks each of the ten linear generator pairs against directly expanded brackets containing that exact original pair. The collision image has projective dimension two and therefore coincides with the plane cut by its two independent linear equations in \(\mathbb P^4\). This is original-label verification, not a guess from a symmetric Segre presentation that could apply the outer automorphism of \(S_6\).

The degree-\(n\) collision range is the \(m\)-th symbolic power of that plane prime: on the dense stable two-mark collision locus the vanishing of the primitive bracket is a local transversal, and generic vanishing of order \(m\) implies global bracket divisibility in the multihomogeneous polynomial ring. This also follows from the explicit [collision ideal identification](SEGRE-COLLISION-IDEAL-IDENTIFICATION-2026-12-03.md). The ordinary homogeneous powers agree. To recall the needed algebra, write the cubic along a plane \((a,b)\) as \(aQ_1(x)+bQ_2(x)+O((a,b)^2)\). A common nonconstant factor of the two quadratics would give a projective curve of singular points, because all derivatives tangent to the plane vanish there. The Segre cubic has only isolated nodes ([Dolgachev §2](https://arxiv.org/pdf/1501.06432#page=3)), so the quadratics are coprime. The associated graded along the plane is \(\mathbb C[x,A,B]/(AQ_1+BQ_2)\), a domain by this coprimality and linearity. Thus multiplying by anything outside the plane prime preserves the vanishing order, which proves ordinary = symbolic. No claim that its near-node Cartier condition is automatic is used.

If \(A,B\) are its two linear forms, columns \(A^{m-j}B^j\) times the degree-\(q\) normal monomials, \(0\le j\le m\), therefore span the **whole original cut**, not just a subspace of conveniently sampled vectors. Reducing the single monic relation by its leading monomial supplies a genuine basis of the ambient quotient. The executable exact rank proof reduces every column in that basis over the integers; then uses pivot subtraction with integer cross multiplication and primitive gcd division. These are nonzero rational row scalings and exact cancellations. Zero residuals and distinct pivots prove both inequalities over characteristic zero at once, rather than relying on modular agreement for an upper bound. This gives the whole displayed low-grade table and all the listed subfamily ranks, including the \(n=11,q=2\) check and the exact negative controls at \(n=6,q=1\) and \(n=10,q=2\).

## 3. Isolate a true extra relation from the expected overlaps

Let \(C_0=\bigoplus_{e\in E}U_e\), \(d_0:C_0\to\mathcal I_n\) addition, and \(C_1=\bigoplus_{\{e,f\}}(U_e\cap U_f)\), with \(d_1\) sending \(v\) to \(+v,-v\) in its two slots; \(d_0d_1=0\). Define the explicitly augmented relation defect
\[
                         \mathfrak H=\ker d_0/\operatorname{im}d_1 .
\]
Overlaps sharing a vertex vanish by primitive divisibility and \(2m>n\). The disjoint overlaps are exactly \([e]^m[f]^m\mathcal I_{(q,q,q,q,n,n)}\) up to permuting slots. There are 17 disjoint pairs and two perfect matchings in the full graph. The latter produce two independent oriented triangle families in \(\ker d_1\): their three pair-index slots do not overlap with each other, and on their own three slots a nonzero vector occurs in each. This gives the unconditional upper \(\operatorname{rank}d_1\le17J-2D_q\).

The [second independent original-bracket verifier](verify-paper-ii-eight-spoke-relations.mjs) uses no five-variable cubic. In the affine chart \((\infty,0,1,x,y,z)\) it expands the actual powers times **all** noncrossing weighted bracket words in the remaining degrees. Such words span (and in this setting form the HMSV basis): one can also lift to distinct copies of each mark, uncross by the Plücker identity, and then specialize. A convenient explicit generator enumerates at each slot the number of arcs closed from the stack and then the number opened to the remaining slots; the last-in-first-out rule realizes exactly the noncrossing graphs. Restriction to the chart is injective on any specified multidegree, because the projective group can normalize the first three distinct marks and the individual spinor scale factors are fixed by the multidegrees. Thus coefficient calculations in the chart are faithful, including among formal copies indexed by \(e\).

Integer columns reduced modulo prime 65521 attain the stated overlap upper in each row below; reduction only gives a rank **lower** over characteristic zero, and it becomes exact here only because of the independent triangle upper. The full \(d_0\) ranks are independently exact as in §2. Consequently:
\[
\begin{array}{c|c|r|r|r|r}
n&q&\dim C_0&\operatorname{rank}d_0&\operatorname{rank}d_1&\dim\mathfrak H\\\hline
6&1&250&153&92&5\\
7&1&290&198&92&0\\
9&2&780&472&293&15\\
10&2&870&576&293&1\\
11&2&960&667&293&0
\end{array}
\]
At the negative cases, the expected local overlap rank did not fail: the extra class lives in the actual kernel of addition after all expected pair moves are accounted for. In particular the single missing rank at \(n=10\) cannot be repaired by merely recounting two- or three-cut overlaps.

## 4. Exact symmetry and minimal support of the missing class

The commuting slot swaps \(g_1=(XY),g_2=(ab),g_3=(cd)\) preserve the graph. For each product involution \(g\), calculate the two ranks in the images of \(1\pm g\), using \(g[ij]=[g(i)g(j)]\) with its original orientation sign and permuting the formal component labels. This is not a permutation only of monomial labels while forgetting the determinant sign. On \(C_0,\operatorname{im}d_0,\operatorname{im}d_1\) the two modular lower bounds always sum to their already proved full characteristic-zero ranks; since the plus and minus spaces split over characteristic zero, each lower is exact. Taking the character difference gives the representation on \(\mathfrak H\). If \(\chi_i(g_j)=(-1)^{\delta_{ij}}\):
\[
 \mathfrak H(10,2)=\chi_1\chi_2\chi_3,\qquad
 \mathfrak H(6,1)=
 2\chi_1\chi_2+\chi_1\chi_3+2\chi_1\chi_2\chi_3 .
\]
The sums denote direct sums with those multiplicities, not a scalar approximation.

For any edge \(e\) put \(W_e=\sum_f(U_e\cap U_f)\), over \(f\ne e\). The projection of a global relation to \(U_e/W_e\) factors through \(\mathfrak H\). Its image has dimension
\[
 R+\operatorname{rank} d_{0,E\setminus e}-\operatorname{rank}d_{0,E}-\dim W_e.
\]
This follows because a component of a relation at \(e\) is exactly an element of \(U_e\cap\sum_{f\ne e} U_f\), and every pair-overlap element can be changed by a pair move. At \(n=10,q=2\), the exact dimension of \(W_e\) in each orbit is the number of disjoint partners times 19, minus 15 for each perfect matching through \(e\): the explicitly cancelling triple families give the upper and the original polynomial chart attains it. These are the actual values:
\[
\begin{array}{c|r|r|r}
 e&\dim W_e&\operatorname{rank}d_{0,E\setminus e}&\text{image in }U_e/W_e\\\hline
 Xa\ (\text{orbit of four})&57&547&1\\
 Xc\ (\text{orbit of four})&61&551&1\\
 XY&19&508&0\\
 ab&65&554&0
\end{array}
\]
Therefore no representative of the unique nonzero class can omit any spoke. The eight-spoke subgraph itself has rank 467; its 12 pair-overlap blocks are independent, because the full \(d_1\)-kernel consists exactly of its two disjoint triangle families and neither triangle is contained in the eight spokes. Thus its own defect dimension is \(8(87)-467-12(19)=1\). Existence in the full graph of a representative on the eight spokes can be shown without relying on these numbers alone: the checked witness below has that exact support. Alternatively, the coordinate at \(XY\) of any representative is in its sole overlap with \(ab\), so it can be removed by a pair move. In the nine-cut graph without \(XY\), the remaining overlap span at \(ab\) has dimension \(65-19=46\): four remaining blocks and two independent triple identities give the upper 46, and adjoining the removed 19-dimensional overlap reaches 65 only if this upper is attained. The intersection of \(U_{ab}\) with the eight-spoke sum likewise has dimension \(87+467-508=46\), so one can remove \(ab\) by a further move that does not reintroduce \(XY\). Both the support necessity and existence are statements about **the original cut spaces**, not their projection into a generic chart before descent.

**Explicit witness.** The second verifier encodes one 51-term list of integer-labelled monomials on the two orbit representatives \(Xa,Xc\). Each has its own bracket to power eight, all six original degrees exactly ten, and the appropriate component label. Apply \(\sum_{g\in(\mathbb Z/2)^3}\chi_1\chi_2\chi_3(g)\,g\) to each formal term and add with the encoded integer coefficients. The code checks the total polynomial cancels over **integers** on the injective original chart, not merely modulo a prime. Its tuple of component polynomials has exactly all eight spokes nonzero. Inserting this tuple into the separately certified rank-293 pair-relation space raises its rank modulo 65521 to 294; the exact rank of that space was already 293, so this proves a nonzero characteristic-zero class. The table of finite ranks proves uniqueness independently. Thus this is a concrete witness, not just a comparison between two extrapolated counts. It is an algebraic relation, not a proposed low-energy Wilson eigenstate.

## 5. Scope ledger and theorem-level priority check

| Prior result actually examined | Mathematical overlap | What remains specific to this packet |
|---|---|---|
| [Howard–Millson–Snowden–Vakil](https://math.umd.edu/~millson/papers/hmsvfinalversion.pdf), §1.4 and Theorem 2.5 | Classical cubic, labelled bracket model, and unequal-multidegree noncrossing basis; these are inputs. | Does not assert the ten-plane moving-degree ranks or the existence/character/support of the surplus relation for these powers. |
| [Bernal Guillén–Maclagan](https://arxiv.org/pdf/1712.08193#page=1), Theorem 1.1 and §2 (also Lemma 3.3 on orders) | A more general 40-generator Picard-graded presentation, with explicit divisor data and symmetry; in principle it can support other computations. | The same observation is not a published evaluation of these specific transfer-cut ranks, of the augmented relation space, or of the original eight-spoke witness. The smaller five-generator formulation is a concrete application, not a competing Cox presentation. |
| [Maszczyk](https://arxiv.org/pdf/0811.3997#page=3), §2.1 equations (5)–(8), distributive vanishing statement and Corollary 1 | The alternating intersection complex and its distributive exactness criterion are established. | The declared weighted family need not be distributive; an explicit nonzero augmented class is established here with its exact sign and unavoidable graph support. Not a claim to invent the complex. |
| [Ardila–Postnikov](https://arxiv.org/pdf/0809.2143), Proposition 3.1 and Theorem 5.3 | Power inverse systems and Hilbert-series calculations for polynomial-ring ideals generated by powers of linear forms. | Here the ideals are powers of plane primes with linear **pairs** in a cubic quotient, already labelled by physical fusion cuts. Those hypotheses do not directly assert the computed rank or its relation module. |

Classification: the ring, fusion, divisor powers framework and alternating complex are established methods; the specific sharp finite boundary, explicit surplus relation and its symmetry are verified concrete extensions, **potentially original with priority unresolved**. A search not finding this exact configuration does not establish world priority. This note is an internally checked theorem-and-negative-control packet for Paper II, not the complete independent referee of both papers. It does not generalize the finite pattern to every \(q\), transfer it to unequal labels, compute the full simultaneous 25-cut kernel, or conclude anything about a spectral gap. The strongest new dependency to attack later is an analytic description of these original-space surplus classes across a genuinely growing cutoff, not a longer list of modular ranks.
