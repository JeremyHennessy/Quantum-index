# Asymmetric quartet completion forces literal invariant summation rank loss at every prime-power grade
December 19 UTC · Track B modular companion · no modification to characteristic-zero B.2

Take the literal eleven cuts \(XY,Xi,Yi\) for \(i=a,b,c,d\), together with \(ab,ac\), at \(m=\ell^k\ge7\), \(q=\lfloor m/7\rfloor\), \(n=m+q\), on every carrier. In characteristic \(\ell\), the actual invariant summation loses rank, relative to its characteristic-zero rank, by **at least**
\[
 14S(q)-D_q,\qquad
 S(q)=\sum_{t=0}^{\lfloor(q-1)/2\rfloor}(2t+1)(q-2t),
 \qquad D_q=\frac{(q+1)^3+(q+1)}2 .
\]
This is positive for every \(q\ge1\) and is asymptotic to \(2q^3/3\). In particular there is no longer a large-grade restriction on the *existence* of summation-rank loss along the prime-power sequence. This is not a full rank formula.

## 1. Powered quartet detector

Use the [four-active quartet detector](PAPER-II-B2-FOUR-ACTIVE-RESIDUE-RANK-LOSS-2026-12-19.md): for each of the fourteen quartets meeting \(\{X,Y\}\), the three matching products in the classical Plücker identity each admit a literal pivot. Put the signed complementary bracket in each pivot slot and sum. The degree-one chain is a cycle, detected modulo all ambient pair boundaries by summing multiplication within the slots of any one of its matchings. Degree-two columns with other matchings cannot enter those slots in a four-active block: there is exactly one possible disjoint complement to a chosen edge in that block. The two copies from a column of the chosen matching cancel. This uses the [classical bracket/Plücker framework](https://arxiv.org/abs/0909.3230) of Howard, Millson, Snowden and Vakil, not an assertion that their invariant-ring relations already compute this literal mixed-degree rank.

Power the brackets by \(m\) via Frobenius. Order an eligible quartet as \(A,B,C,D\) and the remaining vertices as \(y,z\). Its high chain is an actual algebraic-group invariant cycle. Projecting to any fixed residue monomial with precisely that active quartet gives the original high \(z_S\) multiplied by the corresponding scalar residual coefficient.

## 2. Independent asymmetric completions

Choose integers \(i,j,k\ge0\) with \(k+2\max(i,j)<q\). Set \(l=i+j+k\), \(a_*=(j-i)_+\), \(b_*=(i-j)_+\), and \(p=m-q+l\). Multiply the powered quartet chain by
\[
 [AB]^i[CD]^j[BD]^k
 [Ay]^{q-i-a_*}[Az]^{a_*}[By]^{q-i-k}
 [Cz]^{q-j-b_*}[Cy]^{b_*}[Dz]^{q-j-k}[yz]^p .
\]
Every exponent is nonnegative. The bracket degrees on \(A,B,C,D\) are each \(q\). The number of links from active columns to \(y\), before adding the \(yz\) factor, is \(2q-2i-k-a_*+b_*=2q-l\), and likewise for \(z\). Both inactive degrees are therefore \(m+q\). The completion is invariant, so each cycle is genuinely invariant. No invariants functor exactness is used.

At every active vertex residue exponents stay below \(m\), since their total is \(q\). Inactive residue variables are restricted to exponents below \(m\) to select exactly this four-active block. To find a leading term, first compare \(A_0,C_1,B_0,D_1\) exponents lexicographically, in that order. Maximizing \(A_0,C_1\) forces all factors incident to \(A,C\), including \(AB,CD\). Then maximize \(B_0,D_1\), forcing all remaining non-\(yz\) factors. This fixes the active leading tuple
\[
 (q,q,q-i,q-j),
\]
and leaves, up to sign, precisely the inactive polynomial
\(y_1^{2q-l-b_*}y_0^{b_*}z_0^{2q-l-a_*}z_1^{a_*}[yz]^p\).
Among these terms maximize \(y_0\). The unit leading term has inactive exponents
\[
 y_0^{p+b_*}y_1^{2q-l-b_*} z_1^{p+a_*}z_0^{2q-l-a_*}.
\]
It survives truncation because \(l+\max(a_*,b_*)=k+2\max(i,j)<q\) and \(2q<m\); all exponents are nonnegative. The sign is still a unit in characteristic 2. Distinct \((i,j)\) have distinct leading active tuples, and for fixed \((i,j)\) distinct \(k\) have distinct leading \(y_0\) powers. The lexicographically greatest leading residue of any nonzero linear combination therefore witnesses its nonzero coefficient. The quartet matching detector promotes this to independence modulo even the **ambient** boundaries; lifting ambient primitives into invariants is unnecessary. Families for different quartets are separated because a powered chain supported on another quartet cannot occur at residue blocks with exactly this quartet active.

## 3. Rank consequence and scope

For \(t=\max(i,j)\) there are \(2t+1\) ordered pairs and \(q-2t\) allowed \(k\). This proves \(\dim H_{1,\ell}\ge14S(q)\). The [exact pair-loss theorem](PAPER-II-B2-FROBENIUS-PAIR-RANK-2026-12-19.md) gives pair rank loss \(D_q\); the degree-one space is characteristic-free in dimension and exact in characteristic zero in the assembled B.2 family. Consequently summation rank loss is at least \(14S(q)-D_q\). Writing \(q=2u\) or \(q=2u+1\), elementary summation yields
\[
 14S(2u)-D_{2u}=(16u^3+24u^2+2u-3)/3\quad (u\ge1),
 \qquad
 14S(2u+1)-D_{2u+1}=(u+1)(16u^2+32u+27)/3 .
\]
The first five bounds are 9, 13, 50, 75, and 155. The earlier 14q family is already included (set \(i=j=0\)); do not add its dimension or the separate earlier cubic family without a disjointness result. This obstructs using the characteristic-zero summation rank at these specific primes and grades. It does not identify the full integral torsion, affect the characteristic-zero theorem, establish scientific priority, or bear on the physical mass gap. Frozen text unchanged; readiness B.

[Exact verifier](../verify-paper-ii-b2-all-grade-quartet-rank-loss-2026-12-19.mjs): 2,387 assertions. Independently expands the bracket factors in the ordinary polynomial ring, truncates residues, checks their leading signed coefficients and multidegrees, and compares the arithmetic of the positive bound across 401 grades. The analytical detector proves the actual homology implication, not the finite replay.
