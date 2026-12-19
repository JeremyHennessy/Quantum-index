# The literal central cut is essential for both observed order-49 directions

December 19 UTC · Track B · additive Paper II B.2 companion · research only

At the six-carrier grade \(m=7,q=1,n=8\), delete only the literal \([XY]^7\) slot in the eleven-cut sum. The other ten slots remain unchanged, including the four exchanged pairs. The reduced integral image has rational rank **230 instead of 251**, and its cokernel's 7-primary torsion is **\((\mathbb Z/7)^{10}\)**: both order-49 factors disappear. Moreover the actual degree-two filtered map from the deleted lattice into the full lattice has zero image. This identifies a dependence on the central-cut inclusion at this grade, not a localization of a representative to that slot alone.

| Signs for \((X\,Y),(b\,c)\) | Full \(d_1\) orders \(1,7,49\) | After deleting \(XY\), orders \(1,7,49\) | Exact rational rank lost | Image dimension in depth one | Image dimension in depth two |
|---|---:|---:|---:|---:|---:|
| \(+,+\) | \(61,2,0\) | \(59,1,0\) | 3 | 1 | 0 |
| \(+,-\) | \(54,4,0\) | \(53,3,0\) | 2 | 3 | 0 |
| \(-,+\) | \(60,4,1\) | \(55,2,0\) | 8 | 1 | 0 |
| \(-,-\) | \(57,7,1\) | \(53,4,0\) | 8 | 3 | 0 |
| Total | \(232,17,2\) | \(220,10,0\) | 21 | 8 | 0 |

## 1. The comparison is an image-lattice map

Let \(A=\mathbb Z_{(7)}\), \(V\) be the whole degree-eight invariant target over \(A\), \(I\subset V\) the full literal image, and \(J\subset I\) the ten-slot image. The latter is equivariant: the removed edge is setwise fixed by both involutions even though \(X\leftrightarrow Y\) reverses the sign of its seventh power. The projectors and the unit-triangular monomial coordinate representation are exactly those in the [preceding symmetry replay](PAPER-II-B2-SEVEN-ADIC-SYMMETRY-2026-12-19.md). No algebraic change is made to any exchanged or fixed remaining cut. The target is also unchanged.

For a submodule \(L\subset V\) define
\[
 F_i(L)=\{u\bmod 7V:\ u\in V,\ 7^i u\in L\}.
\]
These are ascending subspaces of the same \(V/7V\). They are functorial for \(J\subset I\); the depth-i map is \(F_i(J)/F_{i-1}(J)\to F_i(I)/F_{i-1}(I)\). Its rank equals \(\dim(F_i(J)+F_{i-1}(I))-\dim F_{i-1}(I)\). These are ambient subspace joins, not differences of unrelated integer ranks.

The first certificate retains every ambient pivot vector in the column-only filtered elimination. After exact unit-pivot clearance, later columns have zero coordinates in all previous pivot rows; their residual entries divide by seven at the next stage. Mod-seven reductions of the retained pivot columns through stage i furnish a basis of \(F_i(L)\). For an explanation, one may first clear pivot columns using row operations that preserve the residual pivot-row planes: in the resulting diagonal form \(7^{v_j}\), the statement is literal, and undoing the unit row operations returns the stored leading directions in ambient coordinates. Redundant projected columns generate the image lattice since four is a unit in \(A\). Reductions at precision \(7^3\) determine the first three stages. Rank saturation below certifies there is no deeper finite valuation, including after deletion.

There is also a direct quotient interpretation for the highest full layer in this example. Writing \(C=V/I\), the map \(C[49]\to F_2(I)/F_1(I)\) sends a representative u to its reduction. It kills \(C[7]\). Conversely if its reduction is in \(F_1(I)\), then \(u=v+7w\) with \(7v\in I\) and \(v\in V\). Both u and v are in the rational saturation of I, so w is too. The verified 7-primary exponent of C is 49, so \(49w\in I\), and \(7u\in I\). Thus \(C[49]/C[7]\) is exactly this detected layer. The quotient before deletion has no such top layer. At depth one the table reports the functorial **filtered** image only; it does not claim to identify the full map on order-seven torsion, which can meet the subgroup obtained by multiplying order-49 classes by seven.

## 2. Independent rank saturation

- [Filtered-image verifier](../verify-paper-ii-b2-central-cut-filtered-2026-12-19.mjs): uses literal seven-power polynomials for each symmetry type and both pivot directions; verifies the three successive subspace inclusions and the two join dimensions. Field-101 ranks after deletion are \((60,56,57,57)\).
- [Integer-rank verifier](../verify-paper-ii-b2-central-cut-rational-2026-12-19.mjs): expands with signed integers and no modular representatives, then performs exact BigInt fraction-free elimination. Zero and equal/up-to-sign duplicate rows and columns are removed only for characteristic-zero rank, never for Smith subspace inference. The four exact ranks independently match the field ranks. It checks 1,678,065 nonzero exact divisions. The expansion has at most 24 bracket factors per monomial product, each with two terms; summing four signed symmetry translates bounds every matrix coefficient by \(4\cdot2^{24}\) and allows exact Number accumulation before the rank calculation. An early implementation using unsigned large-modulus representatives was rejected: multiplying those representatives could exceed Number's exact-integer range and gave impossible ranks above the full map. The independent path now uses signed no-modulus coefficients throughout.
- Exact full rational ranks \((63,58,65,65)\) were already certified in the preceding symmetry and onset work. In every row the detected Smith order counts hit the independently established ranks. No finite order 343 or higher can be hiding in either image at this grade.

The elementary filtered elimination is standard local Smith theory; see [Dumas–Saunders–Villard, §4.1](https://perso.ens-lyon.fr/gilles.villard/BIBLIOGRAPHIE/PDF/valence0.pdf#page=5). The finite conclusion concerns this literal grade and map, not a novelty claim for the method.

## 3. Research consequence and limit

The exchanged cuts alone do not produce either observed depth-two direction in the full target. Including the central cut changes the cokernel at this depth in both central-odd isotypes. This is evidence of an **interaction with** the remaining cuts: it does not say that the central-cut slot alone has an order-49 elementary divisor, nor that every future depth-two defect is central-cut-dependent. Only the first differential's deletion has been computed; no claim on the deleted complex's first homology or higher grade behavior. A sharper structural follow-up is to compute the image sublattice of the central cut in \(V/J\), or a representative relation for each odd character, and identify which mixed relations cause the two factors. The frozen text and manuscript readiness B remain unchanged; no publication or external review.
