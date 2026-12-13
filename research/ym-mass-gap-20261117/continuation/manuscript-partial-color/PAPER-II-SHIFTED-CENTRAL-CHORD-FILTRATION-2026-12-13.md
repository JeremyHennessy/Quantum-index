# Paper II: the shifted central cut pays the literal chord filtration

December 13, 2026 UTC · Track B B2 · exact base 259fc114024afb3d299a2628f16cbdff28f74ab0 · additive original-invariant rank bound. Frozen manuscript/readiness B unchanged.

**Result.** At the previously unresolved unequal augmented-pole boundary, any actual central overlap is divisible by \([ab]^{10j-1}\), even though the old saturated first-residue test has a \(4j+1\)-dimensional kernel. The true collision lattice, not the saturation alone, distinguishes which directions can contribute at each order. A two-direction derivative sweep combined with that lattice bounds the full original central **excess** by \(2(4j+1)^2\). The first finite grade improves to excess at most 30 via original polynomial tests. These are lower bounds on the tenth increment, not a claim that its remaining kernel is zero.

## 1. Statement and exact original spaces

Use the [shifted family at the augmented boundary](PAPER-II-AUGMENTED-COLLISION-PROJECTORS-2026-12-13.md#4-exact-examples-that-actually-exceed-the-old-merged-budget):
\[
(D_X,D_Y,d_a,d_b,d_c,d_d)=(23j-1,33j-1,26j,33j,22j-1,31j-1),\quad j\ge1,
\]
with spoke lengths \(s_X=(7j,11j,2j,j)\), \(s_Y=(8j,j,12j,3j)\). In the actual six-slot invariant space \(S\) is the sum of eight original bracket-power ranges, \(L\) the original chord range with power \(26j\), and \(C\) the original full central range with power \(m=23j-1\). The previous exact rank of \(S+L\) is unchanged. For any \(F\in C\cap(S+L)\), write \(F=[XY]^mQ\), uniquely. Then
\[
 [ab]^{10j-1}\mid Q,\qquad
 \dim\frac{C\cap(S+L)}{C\cap L}\le 2(4j+1)^2.                  \tag{1}
\]
Consequently the tenth increment \(\Delta_C=\dim(S+L+C)-\dim(S+L)\) satisfies
\[
 178j^2+j-3\ \le\ \Delta_C\ \le\ 210j^2+17j-1.               \tag{2}
\]
For \(j=1\), a separate finite exact certificate below improves the lower endpoint from 176 to **196**, with upper 226. This is a bound on the same actual selected noncommuting projector sum, not an inclusion–exclusion assumption or an assertion about an arbitrary tensor chart.

## 2. The true first nonzero coefficient of a star sum

Work at the generic height-one prime \(\delta=[ab]\), in its discrete valuation ring. At one center with degree \(D\), hold the larger of the two colliding families fixed in its unit frame \((u,v)\), with length \(t\), and write the other, of length \(s\le t\), at \(u+\delta v\) after rescaling by units. The fixed block has pure basis \(e_r=v^ru^{D-r}\), \(0\le r<t\). In the quotient by those rows, the moving columns \(v^h(u+\delta v)^{D-h}\) have coefficients \(\binom{D-h}{r-h}\delta^{r-h}\). Order the rows by \(r=t+i\) and columns by \(h=s-1-k\). Factoring their orders gives the constant matrix
\[
 C_{ik}=\binom{D-(s-1-k)}{t+i-(s-1-k)}
 \quad\text{with monomial scale }\delta^{t-s+1+i+k}.
\]
All leading square minors of its first \(s\) rows are units. In a \(q\)-column leading block, factor invertible factorials from rows and columns to get the falling factorials \(r^{\underline h}\) at \(h=s-q,\ldots,s-1\); factor out the smallest common falling factorial in each row. The remaining consecutive degrees \(0,\ldots,q-1\) at distinct rows give a Vandermonde, hence a nonzero determinant. Unweighted lower-diagonal-upper elimination followed by putting back the row/column orders gives exact pivots with exponents \(t-s+1+2i\), \(0\le i<s\): lower coefficients gain \(\delta^{i-k}\) and upper coefficients gain \(\delta^{k-i}\). The normalized pivot directions reduce to the literal consecutive \(e_{t+i}\), not unspecified vectors at the collision.

Include the unaffected \(c,d\) families. The complete merged cluster with length \(t+s\) and the two other families have distinct generic directions and total length at most \(D+1\), so are independent modulo the prime by apolarity. They extend to a unit integral basis; \(c,d\) stay exact. This proves the diagonal module description for both true center stars. In their tensor product the star sum has, in each pair of basis directions, the ideal with order the **minimum** of the two exponents (an absent direction has order infinity). Thus if the true sum is divisible by \(\delta^v\), its quotient's first coefficient belongs to the sum with exactly the merged lengths
\[
 \begin{split}
 x(v)&=11j+\min\big(7j,\max(0,\lfloor(v-4j+1)/2\rfloor)\big),\\
 y(v)&=8j+\min\big(j,\max(0,\lfloor(v-7j+1)/2\rfloor)\big).
 \end{split}                                                   \tag{3}
\]
The chosen moving center frame can differ between \(X,Y\) (the larger member is \(b\) at \(X\), \(a\) at \(Y\)); their reductions use the same merged direction. This argument applies to a true original polynomial combination after localization. It does **not** assert that every local residual relation has a global polynomial decomposition.

## 3. Sweep the two axes before the last derivative

Let \(v<26j\) be the first chord order of a genuine nonzero \(Q\) in (1). The \(L\) part disappears at this order; the first coefficient \([XY]^m Q_v\) lies in the exact leading star from (3). In a unit frame for the three distinct remaining directions take the merged leaf along \(e_0\), \(c=e_1\), \(d_{\rm leaf}=(1,1)\). Write the \(Y\) coordinates as \(u=Y_1,\ w=Y_0\). The \(X\)-derivative product with lengths \(x=x(v),2j,j\) leaves all coefficients of \([XY]^r\), \(r=20j-1-x\), times
\[
 P(u,w)=u^{x}w^{2j}(u-w)^j Q_v(u,w) .
\]
The remaining \(Y\)-test must vanish for each of the monomials \(u^s w^{r-s}\) in those coefficients, \(0\le s\le r\). Use the merged and \(c\) derivatives first:
\[
 R_s=\partial_w^{\,y}\partial_u^{\,12j}(P u^s w^{r-s}),\quad
 n'=33j-1-y-12j .
\]
The final \(d_{\rm leaf}\) derivative says \((u-w)^{\,n'-3j+1}\mid R_s\). In \(R_r\) the least possible \(u\)-degree is \(x+r-12j=8j-1\), too large: \((8j-1)+(n'-3j+1)>n'\). Hence \(R_r=0\). Descend in \(s\): the coefficients of \(P\) tested by \(R_s\) and \(R_{s+1}\) agree on their common interval, with nonzero factorial multipliers. If \(R_{s+1}=0\), only the largest \(u\)-degree monomial of \(R_s\) can remain, and it is not divisible by \(u-w\). Thus every \(R_s\) is zero. The tested interval of exponents in \(P\) is \([12j-r,33j-1-y]\); its left edge is below \(x\), the minimum before testing. Therefore \(P\) is divisible by \(u^{33j-y}\). The two other displayed factors are coprime to \(u\), giving the necessary condition
\[
                      u^{p_v}\mid Q_v,\qquad p_v=33j-x(v)-y(v).
                                                               \tag{4}
\]
Conversely, (4) is sufficient for annihilation by this **reduced directional test**, since the \(w\)-derivative then kills every monomial. This is not sufficiency for an original relation. At \(v<10j-1\), \(x(v)+y(v)<23j\) and (4) needs strictly more than the residual degree \(10j\); at \(v=10j-1\), only \(Q_v\propto u^{10j}\) can pass. In the saturated limit \(x=18j,y=9j\), the condition returns \(p_v=6j\), exactly the [earlier saturated kernel](PAPER-II-THREE-POINT-CHORD-CENTRAL-2026-12-13.md#4-why-the-previously-shifted-augmented-boundary-family-is-different). The gain is the actual lattice's nilpotent delay, not contradicting that prior calculation.

## 4. Count an original, globally homogeneous bound

For each \(v<26j\), divide the actual invariant \(Q\) by the literal \([ab]^v\) and set \(b=a\). Its homogeneous merged degree is \(59j-2v\). The nonzero residue of its valuation layer injects into this invariant space: kernel of literal restriction to dependent spinors is the bracket ideal, as is seen on a generic unit chart and then by primitivity; for homogeneous polynomials restriction \(b=a\) detects the same generic divisor. Condition (4) therefore gives an original residue bound by
\[
 \dim\operatorname{Inv}
  (V_{10j-p_v}\otimes V_{59j-2v-p_v}\otimes V_{22j-1}\otimes V_{31j-1}).
\tag{5}
\]
The removed bracket is \([aY]^{p_v}\), invariant; field divisibility extends to the polynomial by its primitive irreducibility. Negative degrees give zero. The last step at \(v=26j\) is exactly \(C\cap L\), not counted as excess.

For \(v\ge10j-1\) the \(Y\) delay is saturated. Set \(k=x(v)-11j\). The two first-slot degrees in (5) become \(k-3j,46j+k-2v\); their fused band must meet the other pair's band \([9j,53j-2]\) with step two. The exact counts in the three successive ranges are:
- \(10j-1\le v\le18j-2\): \(k-3j+1\), each value \(1,\ldots,4j\) twice.
- \(18j-1\le v\le20j\): \(4j+1\) in each of \(2j+2\) orders.
- \(20j+1\le v\le24j\): \(24j-v+1\); higher orders contribute zero.

Their sum is \(2(4j+1)^2\). For the intact \(C\), let the \(ab\) fused weight be \(7j+2a\), \(0\le a\le26j\), and \(cd\) weight \(9j+2b\), \(0\le b\le22j-1\). Coupling with \(10j\) is exactly \(-4j\le a-b\le6j\); the lower sum inequality is automatic. Counting this strip gives \(\dim C=210j^2+21j\). Literal chord division restricts the \(ab\) weight to \(7j\), yielding \(\dim(C\cap L)=4j+1\). Equations (1)–(2) follow.

## 5. Independent finite-grade pressure and precedence

Run the [verification script](verify-paper-ii-shifted-central-chord-filtration.mjs), optionally with `--original`. It checks 440 nonzero weighted collision pivots, 27 literal expanded directional ranks including both sides of the forced-order boundary, and 50 independently enumerated fusion counts. The optional original-grade test at \(j=1\) separately enumerates the 177 semistandard bracket monomials in the reduced \(Q/[ab]^9\) space. It evaluates 486 necessary coefficient conditions from the two centers' actual dual testers at the chord. The \(i\)-th dual tester uses the larger axis's exact dual root power \(t\) and a monic degree-\(i\) polynomial chosen so the last \(i\) consecutive derivatives of \(x^t A_i(x)\) vanish at the moving root. Factor the lowest falling factorial to obtain a Vandermonde on the shifted consecutive degrees; all denominators are verified invertible modulo 65521. After restoring the collision coordinate, the smaller family's remaining derivatives are of order at least \(t-s+1+2i\); multiplying by the other dual factors preserves the order by the Leibniz rule. The free testers use the full four-arm dual factors. Testing the original bracket \([XY]^{22}Q\) gives modular row rank 142. This is a lower bound on the characteristic-zero test rank, so the actual excess is at most \(177-142-5=30\); it neither finds nor asserts 30 true relations.

The factored minors and the power/apolar dictionary are classical: compare [Klein–Spreij's Hermite interpolation setup](https://staff.science.uva.nl/p.j.c.spreij/KleinSpreijSiam%282003%29.pdf#page=3), [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10), and [Howard–Millson–Snowden–Vakil](https://ems.press/journals/jems/articles/4241) for the ambient bracket algebra. [Speyer's Theorems 1.1–1.2](https://content.algebraicgeometry.nl/2014-1/2014-1-002.pdf#page=2) address flat osculating Schubert conditions and their degeneration, not the valuation filtration of this unsaturated sum and its globally homogeneous excess. The unequal collision delays generalize the already recorded equal-length Smith calculation. The original advance is turning the actual delayed leading star plus a directional sweep into a growing ten-cut rank bound, not claiming novelty for a Vandermonde or the ambient invariant ring. External priority and complete separate referee remain open.

**Next decisive test:** impose higher-order consistency of the surviving leading coefficients against true global column decompositions, rather than enlarging the saturated residue or treating necessary local coefficients as actual overlap. The result leaves a quantified mathematical gap in the manuscript and makes no assertion about interacting Wilson transfer energies or the physical mass gap.
