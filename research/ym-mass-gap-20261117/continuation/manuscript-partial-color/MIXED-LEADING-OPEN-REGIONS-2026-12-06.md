# Two new growing leading-monomial regions improve the full mixed survivor upper bound

December 6, 2026 UTC · Track B · base 97c10ed558f0e5f0286f3ab9ac958056bd78ea81.

For six equal SU(2) carriers with inclusive quarter cutoff \(K=\lfloor n/4\rfloor\), the full 25-cut simultaneous survivor fraction now has the additive upper bound
\[
 \limsup_{n\to\infty}\frac{\dim\ker_{\rm all}}{D_n}\le\frac{311}{384}
 =80.989583\ldots\%.
\]
This improves the earlier best displayed seven-cut upper bound \(623/768\approx81.1198\%\) by \(1/768\) of the ambient dimension. It does not compute the exact fraction. The proof is a uniform rank certificate on the \(n=32L\) progression, but uses leading monomials rather than presuming the plane-jet map computes the rank. Nothing here concerns the physical energies of surviving directions.

## Old cyclic support and a new pair outside that order

Use vertices \(0,1,\dots,5\) in cyclic order and all edge brackets \([ij]\), \(i<j\). For a bracket multigraph whose vertex degrees are \(n\), the lex leading monomial has \(X_i\)-exponent \(o_i\) and \(Y_i\)-exponent \(n-o_i\), where \(o_i\) is the number of its edges from vertex \(i\) to a greater vertex. Use \(X_0>X_1>\cdots>X_5\) before the \(Y\)'s. Distinct opening vectors therefore give independent products regardless of edge crossings, as can be seen by taking the largest leading monomial in a linear combination. The [classical noncrossing basis](https://arxiv.org/abs/math/0505096) picks one stack graph for each ambient opening vector: at each vertex close the newest still-open strands first, then open its own strands. For an interval cut that basis contains exactly the soft part by filtering its crossing count, as proved in the [cyclic-family analysis](NONCROSSING-UPPER-2026-12-03.md). Its six adjacent pair cuts and three distinct contiguous triple cuts \(012,123,234\) give exact removed rank \(R_{\rm cyc}=6R_2-9J_2+2J_3+3R_3\), asymptotic fraction \(11/64\). We add directions with openings **outside** that union.

Put \(a=n/8\), so the required multiplicity of a single internal pair edge is \(7a\). Take \(n\) divisible by 32 initially. Normalize openings as
\[
 (o_0,\dots,o_5)/n=(1,x,y,z,w,0),\qquad y=2-x-z-w.
\]
Consider the rational region
\[
 7/8<x<1,\quad 0<z<1/8,\quad
 1/8<w<11/8-x,\quad x+z+w>9/8 .
\]
Here \(1/2<y<7/8\). Reserve \(7a\) edges \((0,3)\). The remaining forward graph exists for every integer opening point in the region. To see this, treat each opening count as supply at its vertex and each \(n-o_i\) as demand. Subtract the reserved edge count from supply at 0 and demand at 3, which maintains nonnegative quantities and equal totals. Since every earlier vertex can send to every later vertex, the necessary demand-prefix inequalities are sufficient by greedy filling. At vertex 1 the inequality is \(x\ge7/8\); at vertex 2 it is \(2x+y\ge15/8\). At and after vertex 3 the reservation cancels in the prefix comparison. At vertex 3 the inequality is \(2x+2y+z\ge2\), at vertex 4 it is \(3-w\ge2\), and vertex 5 is total equality. These hold throughout the region. The resulting bracket product lies in the \((0,3)\) soft range: the internal brackets are invariant under the two-carrier diagonal action, while the two vertices together have at most \(2n-14a=K\) remaining degrees. Equivalently it is divisible by \([03]^{7a}\). Its leading monomial has the prescribed openings, not necessarily the edge set of the stack graph.

## No openings in this region were already counted

For each adjacent nonwrap pair \(i,i+1\), its internal edge multiplicity is at most \(\min(o_i,n-o_{i+1})\), below \(7a\) from the region inequalities. For the wrap pair \(0,5\), in the noncrossing stack graph every opening at vertex 4 goes to vertex 5. Thus its edge \((0,5)\) has multiplicity at most \(n-o_4<7a\). For each interval triple the crossing count is the sum of its outgoing openings and incoming closes; their difference equals twice the total openings in the triple minus \(3n\). For \(012\) and \(234\) this net difference has absolute value greater than \(K\), since their opening sums divided by \(n\) are respectively \(3-z-w\) and \(2-x\). For \(123\) the net is \(n(1-2w)\), and its first vertex necessarily closes \((1-x)n\) incoming exterior strands. Hence total crossings are at least \(n(3-2x-2w)>K\). In particular none of the old cyclic basis elements has these openings.

Reverse the carrier order. This sends openings to \(n-o_{5-i}\), takes the extra pair to \((2,5)\), and permutes the cyclic families up to complement. It preserves noncrossing and the crossing counts under the corresponding cut permutation, so the reflected vectors are also outside the old cyclic union. They are disjoint from the first region: their second opening fraction is \(1-w<7/8\). For each opening vector in either region choose one of its certified products. Their distinct leading monomials, also disjoint from the leading monomials of every cyclic column, prove a simultaneous lower bound on the full removed rank.

## Exact lattice count and scaling

Write \(x=(7a+i)/n\), \(z=j/n\), \(w=(a+k)/n\). Then \(1\le i,j\le a-1,\ 1\le k\le3a-i-1\), and keep \(i+j+k>a\). For one region the exact count is
\[
 N_a=(a-1)^2(5a/2-1)-\binom{a}{3}.
\]
The first term sums the full rectangular-by-row range; the excluded positive triples of sum at most \(a\) automatically satisfy every other upper cap, and count \(\binom{a}{3}\). Thus \(N_a=(7/3)a^3+O(a^2)\). The actual full removed rank on this progression is at least \(R_{\rm cyc}+2N_a\). As \(D_n\sim n^3/2\), the rank fraction gains \(7/384=14/768\) beyond \(11/64\). Subtracting gives \(311/384\). The [neighboring actual-rank theorem](NEIGHBORING-MIXED-RANK-STABILITY-2026-12-05.md) transfers this limsup to all equal grades and all asymptotically equal, even-total labels with nearby quarter cutoffs; there is no statement of exact finite equality off the progression.

Independent internal review checked the ordered graph feasibility, cyclic exclusions, reflection, and count. The [fixture](verify-mixed-leading-open-regions.mjs) checks 116,384 opening certificates and their cyclic exclusions over six progression grades, including 154 additional directions at \(n=32\) and 58,374 at \(n=192\). The classical bracket basis, straightening and monomial order are established, not claimed novel; originality of this quantitative certificate remains to be audited. This is additive; the frozen manuscript and readiness B are unchanged. The two regions are explicit subsets, not the complete feasible union; optimizing all forward transportation regions is a possible next rank lower-bound route, not a proof that the matching rank ceiling is saturated.
