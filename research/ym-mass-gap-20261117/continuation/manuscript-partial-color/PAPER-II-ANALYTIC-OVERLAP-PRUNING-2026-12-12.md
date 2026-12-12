# Paper II: analytic overlap exactness for the original ten cuts

December 12, 2026 UTC · Track B B2 · exact base dc3c9da42d62306e0dc49edd4ed1ff53b40110c4 · internal proof and scope review. Frozen paper unchanged.

**Result.** In the physical six-slot SU(2) invariant spaces, all relations among the pair-overlap moves for the double star, central edge and leaf chord are exactly its two perfect-matching triangle families, as soon as \(n\ge3q+2\), \(q=\lfloor K/2\rfloor\). The statement holds for **every subfamily of those ten cuts**, with only the contained perfect matchings, and extends under explicit unequal-degree conditions. It replaces the finite modular verification of this key manuscript dependency by a direct proof at growing cutoff. It does **not** assert that all relations among the cuts themselves are overlap moves. Indeed the exact previously established rank ledger now gives extra relation dimensions \(1,7,28\) at \((n,q)=(3,0),(5,1),(8,2)\), respectively, as well as the previously isolated one at \((10,2)\). No physical energy statement follows.

## 1. Exact consolidated cut and relation convention

Work over characteristic zero and use the original labelled spinors \(X,Y,a,b,c,d\). Put \(I_{\boldsymbol d}=\operatorname{Inv}\bigotimes V_{d_i}\), \(V_d=\mathrm{Sym}^d\mathbb C^2\), equivalently the \(SL_2\)-invariant subspace of the original multihomogeneous polynomial ring. There are eight spokes \(Xi,Yi\) for \(i=a,b,c,d\), the center pair \(XY\) and the leaf chord \(ab\). A (positive) cut on \(ij\) has range
\[
 U_{ij}=\{F\in I_{\boldsymbol d}: [ij]^{\,m_{ij}}\mid F\}.
\]
For a physical inclusive pair highest-weight cutoff \(K_{ij}\), \(m_{ij}=\max(0,\lceil(d_i+d_j-K_{ij})/2\rceil)\); a power exceeding \(\min(d_i,d_j)\) gives zero range, which can be dropped. This is the usual multiplicity-free two-carrier fusion, since the determinant factor realizes the channels \(d_i+d_j-2r,\ r\ge m_{ij}\). In the equal-label case \(m=n-q\); assume \(K<n\). Each \(U_e\) is the range of the physical orthogonal cutoff projector, but their sum does not require commuting projectors.

For a subfamily \(G\) form
\[
 C_2=\bigoplus_{e<f<g} U_e\cap U_f\cap U_g,\quad
 C_1=\bigoplus_{e<f} U_e\cap U_f,\quad
 C_0=\bigoplus_e U_e .
\]
Choose any total order on cuts. Use the ordinary alternating restriction/inclusion boundary maps \(d_2:C_2\to C_1,\ d_1:C_1\to C_0\), and let \(d_0:C_0\to I_{\boldsymbol d}\) add all components. Thus \(\mathfrak H(G)=\ker d_0/\operatorname{im}d_1\) is the **extra relation space**. Our theorem is exactness one step earlier: \(d_2\) is injective and \(\ker d_1=\operatorname{im}d_2\). These are different assertions; the nonzero examples below reject exactness at \(C_0\).

Here are precise unequal hypotheses:
1. For each pair of cuts in \(G\) sharing slot \(i\) require \(m_e+m_f>d_i\). Thus every nonzero multiple intersection is a matching: independent bracket polynomials are distinct irreducibles, and their product cannot fit in a shared degree. Do not infer this for a loose cutoff.
2. At each included exterior spoke \(Xi\), \(i=a,b\), call the included opposite partner cuts \(Yj,\ j\ne i\). Require \(\sum_j(d_Y-m_{Yj}+1)\le d_Y+1\). Impose the swapped condition at included \(Yi\) for \(i=a,b\). Empty sets require nothing. Equal labels meet both conditions when \(n\ge3q+2\), since each sum has at most three terms of size \(q+1\), and \(2(n-q)>n\). The hypotheses may hold at smaller grades for individual subfamilies.

## 2. Kill exterior flows with an actual physical degree test

Take \(v\in\ker d_1\). In the component of an exterior cut \(Xi\) with \(i=a,b\), all overlapping partners are opposite spokes \(Yj\) with \(j\ne i\). There is no coordinate for the chord at an exterior cut and none for \(XY\), by the first hypothesis. The sum with signed incidences vanishes in this component. Each summand has the **common original factor** \([Xi]^{m_{Xi}}\), which does not use the \(Y\) spinor; divide this polynomial factor before comparing the remaining summands. Over the field of all variables but \(Y\) the remaining \(Y\)-polynomials are in
\[
 B_j=[Yu_j]^{m_{Yj}}\,\mathrm{Sym}^{\,d_Y-m_{Yj}}(Y).
\]
These are direct in the stated size limit. For completeness let \(s_j=d_Y-m_{Yj}+1\), \(E_{u_j}=u_{j,0}\partial_{Y_0}+u_{j,1}\partial_{Y_1}\). A change to coordinates along \(u_j\) and a complement gives \(B_j=\ker E_{u_j}^{s_j}\) in degree \(d_Y\). The annihilator under the nondegenerate coefficient apolar form is precisely the multiples of the corresponding dual linear form to power \(s_j\), by transposition of that derivative. The different leaf spinors give distinct dual linear forms over the field. Their principal ideals intersect in the product ideal, whose codimension in degree \(d_Y\) is \(\sum_j s_j\) when this sum is at most \(d_Y+1\), including equality. Since \(\dim B_j=s_j\), this proves directness. This standard binary inverse-system argument does not make a claim about descent of rational coordinates: each actual divided term was polynomial, and if it is zero over the field it is already zero in the original ring.

The exterior \(Xi\) equation therefore forces **each** incident pair block to vanish, and the same argument applies at exterior \(Yi\). At \(XY\), its only possible partner \(ab\) similarly vanishes from a single equation. This holds whether or not the other five edges or any selected opposite partners are actually present. No low-degree global inverse or arbitrary orthogonal projector commutation was used.

## 3. Two triangles exhaust every remaining kernel

Only \(Xc,Xd,Yc,Yd,ab\) can now remain as cut labels in pair blocks. Their disjointness graph is exactly two triangles sharing the vertex \(ab\):
\[
 \{Xc,Yd,ab\},\qquad \{Xd,Yc,ab\},
\]
or the induced subgraph when a cut is missing. If only one pair edge of a triangle remains its value is zero by the equation at a nonshared endpoint. If all three remain, the two nonshared equations imply that their three values, with the boundary signs, are copies of the **same original polynomial**. It belongs to all three cut ranges. They are therefore exactly the alternating boundary of that triple element. The equation at \(ab\) then follows automatically triangle by triangle. The pair-index supports of the two triangle families are disjoint, so \(d_2\) is injective. There is no fourth nonzero intersection because four disjoint pairs cannot fit in six labels. This establishes exactness and covers every subset without a generic projection back to the actual invariant space. As a countercheck, the combinatorial disjointness graph **before** using the original degree caps has other cycles; treating its edges as identical scalar labels would count spurious relations.

Thus the exact rank is the sum of the dimensions of the disjoint overlap ranges, minus the dimensions of each contained perfect matching triple. All dimensions can be counted by independent three-pair fusion: choose the allowed contraction indices of the specified pairs and freely fuse the rest, retaining triples whose highest weights have even sum and satisfy the triangle inequalities. In the equal-label case a single cut has rank \(R=(n+1)(q+1)^2-q(q+1)(q+2)/2\); each disjoint pair overlap has rank \(J=(q+1)^2+q(q+1)(2q+1)/3\); the triple rank is \(D_q=((q+1)^3+q+1)/2\). For a direct derivation, label fused spins by integers; for a fixed soft spin \(j≤q\) the two unrestricted spins in \([0,n]^2\) give \((2j+1)(n+1)-3j(j+1)/2\). For two soft spins use the interval of length \(2\min(j,k)+1\) since \(2q<n\). For three soft spins subtract each strict triangle-inequality failure separately from \((q+1)^3\). For \(G\) containing \(m_2\) disjoint pairs and \(m_3\) complete matchings,
\[
 \operatorname{rank}d_1=m_2 J-m_3D_q,\quad
 \dim\mathfrak H(G)=|G|R-m_2J+m_3D_q-\dim\sum_{e\in G}U_e.
\]
For the full graph \((m_2,m_3)=(17,2)\). The upper bound \(U=10R-17J+2D_q\) is exact for the span **if and only if** the extra relation space is zero. The physical simultaneous kernel of the projectors still has dimension \(D_n-\dim\sum_e U_e\), not \(D_n-U\) at a defective grade.

## 4. Consolidated ledger: what is settled and what is not

| Equal-label scope | Physical sum \(r\) | Exact overlap rank and implication |
|---|---|---|
| Stable eight and nine cuts, \(n\ge5q+4\) | \(8R-12J,\ 9R-12J\) by [divided-column descent](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md) and the actual central injection | \(12J\), so no extra relation in those ranges. |
| Stable ten cuts | \(U\) for \(q=0,\ n\ge4\); \(q=1,\ n\ge7\); \(q=2,\ n\ge11\); \(q\ge3,\ n\ge6q+2\), using the [small-grade ledger](PAPER-II-EXACT-SMALL-CUTOFFS-EIGHT-SPOKE-RELATION-2026-12-12.md) and the [full boundary proof](PAPER-II-N6Q2-EXACT-TEN-CUT-BOUNDARY-2026-12-12.md) with its separately qualified generic scope | \(17J-2D_q\), zero extra relation. The proof of the sum at a growing boundary still uses its own hypotheses; nothing here extends that threshold. |
| \((3,0)\), \((5,1)\), \((8,2)\) | exact existing physical ranks 24, 111, 369 | \(15,92,293\); the extra relation dimensions are \(1,7,28\), respectively. |
| \((6,1)\), \((9,2)\), \((10,2)\) | exact existing physical ranks 153, 472, 576 | \(92,293,293\) now analytic. Extra relation dimensions \(5,15,1\), agreeing with the previous direct checks. In the last grade the previous eight-spoke witness is indispensable; this proof neither assumes nor changes its sign/support. |

For the lower grades not meeting the hypothesis, keep the separately exact old physical rank table; do not infer their overlap exactness from this result. For example at \(n=3q+1\) three families each of size \(q+1\) cannot be independent over the generic leaf field. That is a genuine limitation of the exterior pruning step, not proof of a new physical syzygy at every such grade. The unequal theorem pays the pair-overlap differential only, not the unequal leaf-chord/sum-rank bound or the 25-cut problem, and it uses an original polynomial embedding, not a permutation of abstract Segre planes.

## 5. Verification and precise attribution

[Clean bracket-coordinate checks](verify-paper-ii-overlap-pruning.mjs) enumerate all 1,024 graph masks and separately test the physical binary partner direct-sum minors, including the equality bound. A fresh original chart expands all noncrossing multidegree columns and obtains characteristic-zero **lower** ranks through prime 65521 at \(n=3,5,8,10\); the exact uppers are from the separately verified [integer Segre quotient computation](verify-paper-ii-ten-cut-exact-small-grades.mjs), not from those modular lowers. The proof above gives the actual all-grade overlap-kernel upper and lower without either calculation.

[Maszczyk, equations (5)–(8) and the distributive-lattice vanishing criterion](https://arxiv.org/pdf/0811.3997#page=3) provide the established intersection complex, not exactness in this particular non-distributive physical family; its extra relation is explicitly nonzero. [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10) provide the standard inverse-system mechanism, not the labelled graph pruning. [Howard–Millson–Snowden–Vakil, §1.4 and Theorem 2.5](https://math.umd.edu/~millson/papers/hmsvfinalversion.pdf) provide the classical original invariant ring and noncrossing basis. This is a concrete analytic extension for an exact manuscript dependency, not a new intersection complex, claimed world priority, external referee release or an energy estimate. Readiness B remains because the full integrated paper and novelty comparison are not yet independently settled. The separate primary mass-gap obligations are unchanged.
