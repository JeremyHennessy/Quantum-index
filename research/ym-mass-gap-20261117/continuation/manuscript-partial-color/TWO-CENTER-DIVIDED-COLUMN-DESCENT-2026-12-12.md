# Exact physical double-star ranks from the divided-column degree bound

2026-12-12 UTC · Track B Paper II additive proof · exact base dde9d7284287cacf33900ac4c187b38d25b74c81. Frozen manuscript untouched; no external referee or priority assertion.

**Theorem.** For six equal SU(2) carriers \(V_n\) in characteristic zero, put \(q=\lfloor K/2\rfloor\) for the inclusive pair highest-weight cutoff, \(s=q+1,\ m=n-q\). For the eight pairs from centers \(X,Y\) to four leaves, their actual physical invariant span has rank \(8R_2-12J_2\) whenever \(n\ge5q+4\). Adding \(XY\) gives \(9R_2-12J_2\) in the same range. For \(q\ge1\), adding also one leaf chord \(ab\) gives \(10R_2-17J_2+2D_q\) whenever \(n\ge6q+3\). At \(q=0\) the prior established ten-cut range \(n\ge4\) is unchanged. Here
\[
 R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2,\quad
 J_2=(q+1)^2+q(q+1)(2q+1)/3,\quad
 D_q=((q+1)^3+q+1)/2 .
\]
The nine-cut theorem now reaches every fixed limiting \(K/n<2/5\); the ten-cut theorem closes the \(n=6q+3\) physical boundary, not just its generic chord projection.

## 1. Divide by the actual column factor before projecting the other center

Use the exact polynomial realization and independent Clebsch–Gordan counts of [the preceding ten-cut proof](TWO-CENTER-TEN-PAIR-PHYSICAL-DESCENT-2026-12-11.md). In particular an original soft pair is exactly the invariant subspace divisible by its bracket to power \(m\). At leaf \(i\) write \(t=u_i\), keep the other three leaves as independent field coefficients for the moment, and use
\[
 B_j^X=[Xu_j]^m\,\operatorname{Sym}^q(X),\qquad
 E_u = u_0\partial_{X_0}+u_1\partial_{X_1}.
\]
These are vector spaces over the fraction field when doing generic projections. In binary degree \(n\), \(B_u^X=\ker E_u^s\). For fixed \(u\ne0\), use coordinates along \(u\) and a complement: \(s\) directional derivatives kill precisely the degrees \(\le q\) in the first coordinate, equivalently the specified bracket factor. For distinct points the fixed-family sums are direct when the sum of multiplicities does not exceed \(n+1\), by ordinary dual apolar multiplication. Keep the original *polynomial* multidegree of actual rows and columns separately.

**Divided-column lemma.** Suppose \(C_i\) is an actual polynomial \(Y_i\) column of original degrees \(n\) per slot, divisible by \([Yt]^m\), and generically lies in \(\sum_{j=1}^4 B_j^X\) in the other center, with polynomial coefficients in \(Y\). Then its \(B_i^X\) component is zero once \(n\ge5q+4\).

Indeed, evaluate the **polynomial quotient** \(P_i=C_i/[Yt]^m\); it has degree exactly \(q\) in \(t\) and \(n\) in \(X\), with the remaining slots as coefficient parameters. Apply the operator
\[
             {\cal L}=\prod_{j\ne i} E_{u_j}^s
\]
in \(X\). Its coefficients are independent of the moving leaf \(t\), so \(R={\cal L}P_i\) remains polynomial of \(t\)-degree \(q\) and has \(X\)-degree \(N=n-3s\). The operator is surjective by dual injective multiplication of three fixed nonzero linear powers; its full kernel is the sum of the three fixed families, as each is killed and their independent dimensions add to \(3s\). As \(P_i\) lies generically in the four-family sum, \(R\) is the image of the \(i\)-family only. All directional derivatives act in \(X\), so they commute, even though the coefficients of \(E_t\) depend on \(t\). It follows that \(E_t^sR=0\).

For generic \(t\), this last kernel has factor \([Xt]^{N-q}\) in \(X\). Because \([Xt]\) is primitive in the polynomial coefficient ring in \(t\), Gauss's lemma lifts this to actual polynomial divisibility. But \(N-q=n-4q-3\ge q+1\), which exceeds the entire \(t\)-degree of \(R\). Hence \(R=0\). The only kernel of \({\cal L}\) is the sum of the fixed families, and all four families are generically independent (\(4s\le n+1\)). Thus the \(i\)-family cannot appear. The same argument applies to an original \(X_i\) row with centers exchanged.

This proof does not postulate that **meromorphic** coefficients have bounded moving-leaf degree, or divide by a collision determinant in the polynomial step. It uses the factor of a *genuine* physical column before applying the three fixed annihilators. In particular the nonzero local formal numerators found by the earlier moving-diagonal argument at \(n=6q+3\) do not violate it: satisfying the weaker jets is not membership in an actual divided column.

The arithmetic criterion also works one-sided with unequal degrees: let \(C_i\) have true leaf degree \(d_i\) and actual power \(m^Y_i\) removed; let the other center have degree \(d_X\), with osculating lengths \(s^X_j\). When the corresponding four families are independent, the diagonal disappears if \(N=d_X-\sum_{j\ne i}s^X_j\) has \(N-s^X_i+1>d_i-m^Y_i\) and \(N\ge s^X_i\). This is only an individual diagonal criterion, not an unequal-cut global rank theorem.

## 2. Descend the real eight-spoke intersection and central cut

Take \(F\) in the intersection of the original X-star and Y-star polynomial sums. Over the leaf field, the \(Y_i\) component of \(F\) lies in the full X-star: extracting it acts in the \(Y\) coordinate space and commutes with the X scope at fixed leaf coefficients. It is also its true original polynomial \(Y_i\) column, by independence of the Y families. Apply the divided-column lemma to each \(i\). All physical same-leaf diagonals are zero, not just zero after passage to a generic quotient.

The existing [height-one merged-cluster proof](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md#2-all-possible-poles-and-their-exact-top-jets) now finishes without another degree estimate. A field cell \(F_{ij}\) can have a pole at a collision only when both its projections are affected. For \(i\ne j\) the sole such divisor is \([u_i u_j]\). In the genuine \(X_i\) row the merged \(Y_i,Y_j\) projection is integral there; the \(Y_i\) component is zero by the new lemma, so the remaining term \(F_{ij}\) is integral also at that divisor. At other primes choose unaffected projections when extracting the component. Factoriality, primitivity of the two bracket factors, and equivariance give the true invariant polynomial in both disjoint cut ranges. Conversely each such range is in the intersection, and the twelve cells are independent over the leaf field and hence in the original polynomial space. Their dimensions are \(J_2\), so the eight-pair rank is \(8R_2-12J_2\).

The [central-cut apolar injection](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md#3-the-ninth-pair-is-direct-with-a-sharp-localized-rank-test) already works at \(n\ge5q+4\). Its binomial minor uses true dual test rows at two repeated coordinate points; it does not require the eight-pair rank proof to occur first. Therefore the central range adds exactly \(R_2\) in the new range.

## 3. Finish the actual tenth pair on the critical boundary

For \(q\ge2,\ n=6q+3\), the [proved simultaneous endpoint theorem](TWO-CENTER-CRITICAL-ENDPOINT-2026-12-12.md) eliminates the external chord endpoints \(a,b\) generically for each \(F\in S\cap U_{ab}\), with \(S\) the eight-spoke polynomial sum. It establishes that \(F\) lies generically in the four **remaining** spokes involving \(c,d\); it expressly did not claim physical polynomial descent. The only new issue in reusing the descent is the external same-leaf pole, now resolved by the divided-column lemma because \(n\ge5q+4\).

Here are the precise scopes for the reused pieces. In any original polynomial row/column decomposition of \(F\), an external \(Y_i\) column (\(i=a,b\)) lies generically in the full X-star: apply the external \(Y_i\) projector to \(F\) in its reduced four-family representation. It kills \(Y_c,Y_d\), leaving an X-supported part, and subtracting the projected original row sums remains inside the X-star. The analogous X rows are in the Y-star. Thus the same-leaf external cells vanish by Section 1 even though \(F\) initially was in a **sum**, not an intersection.

At a mixed exterior/interior collision, this diagonal vanishing leaves the remaining projected row as an integral merged-cluster component. At the different \(cd\) collision, use the [established corner lift and unaffected projection](TWO-CENTER-TEN-PAIR-PHYSICAL-DESCENT-2026-12-11.md#4-the-opposing-corners-and-an-unaffected-projection). Its splitting of the strip uses only \(n>3q\) by the weight inequality: placing both center exponents in the same extreme interval would force the total outside \([n-j,n+j]\) for \(j\le q\). Its polar transverses are \(<j\le q\) in both centers, hence killed by the unaffected external projection independently of the new grade. Primitivity then reassigns all the mixed terms to \(c,d\) spokes in the true polynomial space. External-only terms cancel componentwise. This repeats the earlier height-one reassignment with its threshold checked, not the earlier sequential endpoint argument at an invalid lower degree. The four-family ideal uses neither \(a\) nor \(b\), so division by \([ab]^m\) there is injective on its coefficient quotient, as before.

It follows that the actual chord intersection with \(S\) is the sum of the four disjoint-spoke intersections using \(c,d\). The two possible opposite intersections each have dimension \(D_q\); the only surviving two-leaf diagonal numerator has degree \(4q+1-n<0\). Thus this overlap is exactly \(4J_2-2D_q\). The [central injection on the true chord divisor](TWO-CENTER-MOVING-DIAGONAL-AND-CHORD-2026-12-11.md#3-a-true-leaf-chord-does-not-hide-a-new-central-pair-intersection) needs \(n\ge5q+4\) and adds \(R_2-J_2\). These pieces give \(10R_2-17J_2+2D_q\). For \(q=1,n=9\) the former generic elimination fails on four local isotypes; use the separately exact physical rank 278 from the [integer/modular lower and physical upper proof](TWO-CENTER-CRITICAL-ENDPOINT-2026-12-12.md), not an invalid continuation of the \(q\ge2\) lemma. Higher grades were already covered, so the stated ten-cut range is complete.

## Scope and falsification

At \(n=5q+3\) the projected degree is \(N=2q\), and the last directional derivative has genuine bidegree-\((q,2q)\) kernel \([Xt]^q\operatorname{Sym}^q(X)\). This is a sharp limit of the *divided-column degree test*, not a proof of a physical rank defect. The result does not compute all 25 mixed cuts, bound their angles uniformly, or say anything about low energies of surviving gauge singlets. It does not imply the trace inverse moment or a mass gap.

This is a specific application of classical apolarity (compare [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10)) and the previously established invariant-ring/collision geometry. The new point is the **true physical bracket division before the fixed-center quotient**, not novelty of the directional derivative lemma or the classical invariant ring. Scientific priority and separate referee verification remain unresolved; original readiness B unchanged.

[Verification](verify-two-center-divided-column-descent.mjs): 45 direct modular raising matrices totaling 7,440 monomial columns, including 15 genuine borderline kernel checks; four independently constructed noncrossing physical charts including new \(n=14,q=2\) nine-cut rank \(879\). The all-grade upper and lower are established by the analytic argument, not extrapolation or numerical rank.
