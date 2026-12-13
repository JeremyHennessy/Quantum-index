# Paper II: the tenth cut is exact on the critical two-endpoint line

December 13, 2026 UTC · Track B B2 · exact base 4eb25b624f5d1719e83f1c9e02c5e6cff760e54c · additive mathematical proof; frozen manuscript and readiness unchanged.

**Theorem.** For the actual six equal \(SU(2)\) carriers, let \(q=\lfloor K/2\rfloor\ge1\) at the common inclusive cutoff. Take the eight center–leaf cuts, the center–center cut, and one specified cut joining two leaves. Their rank is exactly
\[
 10R_2-17J_2+2D_q
 \quad\text{throughout }n\ge6q+4,
\]
where \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2\), \(J_2=(q+1)^2+q(q+1)(2q+1)/3\), and \(D_q=((q+1)^3+q+1)/2\). The analytic new line is \(n=6q+4\); the [unequal endpoint theorem](UNEQUAL-TWO-CENTER-LEAF-CHORD-2026-12-12.md) with its [reviewed integral descent](UNEQUAL-LEAF-CHORD-MERGED-POLE-REFEREE-2026-12-12.md) already covers the equal sets at \(n\ge6q+5\). The small \(q=0,n=4\) endpoint is separately certified by an original-polynomial rank calculation, not by the new joint operator.

The old one-endpoint map has a \(q+1\)-dimensional local kernel on the new line. The decisive change is **not** to declare that kernel zero or to check additional grades: use the second moving endpoint *before* discarding its image constraint. A transvectant on that second endpoint forces a bracket of degree exceeding the remaining center degree. This is an injectivity statement on the actual polynomial chart, followed by the already qualified return to the original invariant spaces.

## 1. From an original chord relation to the simultaneous raising equation

Use characteristic zero, two center spinors \(X,Y\), leaves \(a,b,c,d\), \(s=q+1\), \(m=n-q\). By multiplicity-free Clebsch–Gordan the actual \(ij\) soft cut is the original multihomogeneous invariant subspace divisible by \([ij]^m\); no localized rank is its definition. Suppose \(F\in S\cap L\), where \(S\) is the sum of the eight original spokes and \(L=U_{ab}\). Divide in the **polynomial** ring:
\[
 P=F/[ab]^m,\qquad \deg P=(n,n,q,q,n,n).
\]
For this intermediate statement only, one may work over the field of the leaf coordinates: the scalar factor \([ab]^m\ne0\) generically, so \(P\) is in the generic eight-spoke sum. This is not yet the desired polynomial decomposition or permission to invert \([ab]\) at the original chord divisor.

For \(Z=X,Y\) and a spinor \(u\), write \(E_{uZ}=u_0\partial_{Z_0}+u_1\partial_{Z_1}\). Its \(s\)-th power annihilates the order-\(s\) original osculating arm at \(u\) on binary degree \(n\). Set
\[
 Q=E_{cX}^sE_{dX}^sE_{cY}^sE_{dY}^sP,\qquad N=n-2s.
\]
The displayed derivative product contains neither \(a\) nor \(b\). Work over the characteristic-zero field of \(c,d\) for this equation. \(Q\) has degrees \((q,q,N,N)\) in \(a,b,X,Y\), with full polynomial coefficients in these four slots. All four remaining raises commute: their derivatives act only in \(X,Y\), their multipliers only in \(a,b\). Applying the complete four-leaf apolar annihilator in both centers, or just observing directly that each original arm is killed by one factor, gives
\[
 E_{aY}^s E_{aX}^s E_{bY}^s E_{bX}^s Q=0 .         \tag{1}
\]
A generic calculation suffices for this polynomial zero identity. Conversely, if \(Q=0\), the original divided form belongs generically to the sum of the **four** \(c,d\) spokes: at distinct \(c,d\), an individual binary kernel of the displayed fixed derivative product is the sum of their actual osculating arms by apolarity and the dimension \(2s\), and the kernel of the tensor product of the two maps is the sum of the two separate kernels. This direction concerns only the generic sum until the final descent.

## 2. The joint map is injective on the critical line

At \(n=6q+4\), \(N=4q+2\). Put
\[
 G=E_{aX}^s E_{bY}^s E_{bX}^s Q.
\]
The four degrees of \(G\) in \((a,b,X,Y)\) are \((2q+1,\,3q+2,\,2q,\,3q+1)\). We use the usual pairwise \(SL_2\) of the spinor coordinates and the independent **slot-raising** operator. On bidegree \((p,r)\) in recipient and donor, the latter is the raising operator for their ordinary slot \(\mathfrak{sl}_2\). Its \(s\)-fold raise is injective if \(r-p\ge s\). More explicitly its kernel is the set of summands whose pair determinant index exceeds the new donor degree \(r-s\); its image has no determinant indices greater than the smaller of the source degrees. These statements follow by the Clebsch–Gordan brackets (or weight strings): multiplication by the bracket commutes with slot raises, and each multiplicity-one remaining string has a nonzero \(s\)-step coefficient exactly when the target weight exists.

By (1) \(E_{aY}^sG=0\). On \((a,Y)\) the source degrees are \(2q+1,3q+1\) and the new donor degree is \(2q\). The only killed pair summand has determinant index \(2q+1\), so
\[
 G=[aY]^{2q+1}H(X,Y,b),\qquad
 \deg_{X,Y,b}H=(2q,q,3q+2).                       \tag{2}
\]
Crucially \(H\) is independent of \(a\). The image of \(E_{aX}^s\), with \(a\)-source degree \(q\), has no \((a,X)\) determinant index \(q+1\). Thus its order-\((q+1)\) transvectant is zero. For generic \(Y\), choose coordinates with \(Y=(0,1)\), so \([aY]=a_0\). In the transvectant of (2) only the term differentiating \(a_0\) survives. Equating the spinors in the transvectant gives a nonzero scalar times \(X_0^q\partial_{X_1}^{q+1} H\), hence \(\partial_{X_1}^{q+1}H=0\). Since the \(X\)-degree is \(2q\), \(H\) has the factor \([XY]^q\). The generic frames cover the prime, so this is actual primitive-determinant divisibility in the polynomial ring, not a factor over an \(X\)-dependent field. Consequently
\[
  G=[aY]^{2q+1}[XY]^q\,R(X,b),\qquad
       \deg_{X,b}R=(q,3q+2).                     \tag{3}
\]
Equation (3) is exactly the old local exceptional family allowed after fixing \(b\); it is not enough by itself.

Now use the **other** image constraint. Commute \(E_{bY}^s\) to the last position in the construction of \(G\). Immediately before that arrow, \(b\) has degree \(q+s=2q+1\) (from \(E_{bX}^s\)), and \(Y\) still has degree \(N\). Its image therefore has no \((b,Y)\) determinant index \(2q+2\), which exists in the target degrees for \(q\ge1\). Its order-\((2q+2)\) transvectant vanishes identically as a polynomial with \(a,X\) retained. Specialize \(a=X\); this substitution commutes with the transvectant in the **disjoint** slots \(b,Y\). Equation (3) becomes \([XY]^{3q+1}R(X,b)\). In coordinates \(X=(1,0)\), the single surviving transvectant term gives a nonzero coefficient times
\[
 b_1^{q-1}\,\partial_{b_0}^{2q+2}R(X,b)=0 .
\]
Therefore the \(b_0\)-degree of \(R\) is at most \(2q+1\). Its \(b\)-degree is \(3q+2\), so \(R\) is divisible by \([Xb]^{q+1}\) over the generic \(X\) frame, and by primitivity at the actual determinant prime. That exceeds the **entire \(X\)-degree \(q\)**. Hence \(R=0\), \(G=0\), and the local exceptional family cannot arise from the two-endpoint source.

Finally peel off the injective first maps. After the \(b\)-raises the \(a\)-degree is still \(q\) and the \(X\)-degree is \(3q+1\); \(E_{aX}^s\) is injective there. Before the second \(b\)-raise, its recipient degree is \(2q+1\), and the remaining donor degree is \(N=4q+2\) (the first \(b\)-raise was in the other center). Both \(b\)-raises are injective there on the actual sequential bidegrees. Thus \(G=0\) forces \(Q=0\) in (1). We have proved the needed joint injectivity without assuming the individual double raise in the first endpoint is injective.

## 3. Integral descent and exact original rank

It remains essential to return from the four-spoke field condition to an original intersection; polynomial elements passing that field condition can carry unpaid opposing collision moments. The [reviewed unequal leaf-chord descent](UNEQUAL-LEAF-CHORD-MERGED-POLE-REFEREE-2026-12-12.md#3-independent-reconstruction-of-the-two-distinct-descent-steps) uses the moving endpoint inequalities only to reach the generic four-spoke statement, which §2 has just established. Its subsequent hypotheses are all satisfied on the new line:
- Star excess \(e=n+1-4s=2q+1>q\), so the original divided-column test removes external diagonals, and the cross-component regrouping is available.
- With both residual chord degrees \(q\), the opposing-strip parameters are \(k_*=2q,T_*=n+q,h_*=q\). The separated same-end tests \(2q<n-q\) and \(2(n-q)>n+q\) hold, and the internal pole budget \(h_*\le s\) (in fact also \(\le2s\)) holds for each center. The \([cd]\) pole is paid on the projected genuine corner components, not by supposing their two bare pole sums are separately zero.
- The reviewed descent starts with the true polynomial spoke rows and columns of \(F\), checks the original collision primes, moves the regular mixed cells, and only then uses that the internal-spoke ideal is extended from the ring without \(a,b\). Its free quotient over the \(a,b\) variables makes multiplication by \([ab]^m\) injective there. Thus dividing is legitimate **after** integral reassignment. Equivariant averaging preserves the actual multidegrees.

It follows that \(S\cap L\) is exactly the sum of the four disjoint-spoke/chord intersections \(U_{Xc}\cap L,U_{Xd}\cap L,U_{Yc}\cap L,U_{Yd}\cap L\). Each has dimension \(J_2\). The same-center strips are direct and the only shared cells are the two opposite pairs of disjoint spokes, giving the two triple matching intersections \(D_q\). This is the [reviewed matching ledger](TWO-CENTER-CHORD-OPPOSING-JETS-2026-12-11.md#3-identify-the-physical-disjoint-part-and-the-remaining-certificate), not general inclusion–exclusion of noncommuting projections. Thus this chord adds \(R_2-(4J_2-2D_q)\) to the eight-spoke sum. The latter has exact rank \(8R_2-12J_2\) by the [growing eight-cut theorem](PAPER-II-HIGHER-CENTER-JET-RANGE-2026-12-13.md). The [central unit-minor split across the original chord divisor](TWO-CENTER-MOVING-DIAGONAL-AND-CHORD-2026-12-11.md#3-a-true-leaf-chord-does-not-hide-a-new-central-pair-intersection) applies since \(n\ge5q+4\), and adds \(R_2-J_2\). This yields the claimed ten-cut rank. No chord factor was inverted to conclude original-space membership.

## 4. Separate finite certificates and next boundary

The [fixture](verify-paper-ii-joint-leaf-chord.mjs) forms the literal four polynomial raising matrices in torus-weight blocks; at \(n=6q+4\) for \(q=1,2,3\) their respective ranks are \(196,1089,3600\), the full input dimensions. It separately assembles actual original invariant bracket columns and certifies the full matching upper rank for \(n=4,q=0\) (35, reproduced at two distinct evaluation grids) and \(n=10,q=1\) (318). The \(q=0\) joint map itself has an actual kernel (an antisymmetric tensor swapping the two quadratic center slots), so the endpoint uses the original rank certificate and not the \(q\ge1\) proof.

Two lower line instances \((n,q)=(15,2),(21,3)\) have full literal joint matrix ranks \(900,3136\) modulo 65521. A full minor of those integer matrices proves characteristic-zero injectivity at those two grades. All the other original descent and center-split inequalities still hold there, so their original ten-cut ranks are respectively \(1027,2540\) (from the stated invariant counts). At \((9,1)\) the local modular matrix loses rank, but the second original-polynomial computation meets the characteristic-zero matching upper 278. This is not evidence of an analytic outside-range vanishing theorem or a physical defect. Deficient modular ranks are never used as characteristic-zero upper proofs.

For the next general line \(n=6q+3\), the first target (2) is replaced by \(G=[aY]^{2q}H(a,X,Y,b)\) with one residual degree in \(a\) and degrees \(2q-1,q,3q+2\) in \(X,Y,b\). The same two image constraints survive, but the one residual \(a\) coefficient can no longer be removed by the preceding simple degree contradiction. This is a precise next coupled constraint, not a counted original relation. Do not extrapolate from the finite ranks.

Classical [binary transvectants](https://www.cambridge.org/core/books/abs/classical-invariant-theory/transvectants/F2AEF478F284CE3C389DF7AC2BC4BB14) and the [HMSV bracket basis](https://arxiv.org/abs/0909.3230) are established tools. The two-endpoint constraint is a nontrivial extension of the previously checked internal one-endpoint jets; no independent external referee or originality priority claim is made. This is for one added leaf chord only, not all fifteen pairs, simultaneous soft triples, a uniform frame, or the physical mass gap.
