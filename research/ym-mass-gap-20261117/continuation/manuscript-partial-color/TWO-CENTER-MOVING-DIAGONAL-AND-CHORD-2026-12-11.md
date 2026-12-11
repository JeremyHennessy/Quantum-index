# Moving-diagonal descent widens the exact double-star range and pays the central cut after a leaf chord

December 11, 2026 UTC · Track B additive companion · base 6ce1bbeee327665e2da6760ceb400c125978f17e. Frozen manuscript and readiness B unchanged.

**Results.** For the genuine nine pair cuts on six equal SU(2) labels (two centers, eight leaf spokes and the central pair), the [earlier exact rank](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md)
\[
9R_2-12J_2
\]
holds throughout \(n\ge6q+4\), with common inclusive cutoff \(K\), \(q=\lfloor K/2\rfloor\). This reaches every fixed limiting \(K/n<1/3\) and the usual third cutoff on grades \(n\equiv4,5\pmod6\); the former sufficient window stopped at \(K/n<3/11\). It covers the ordinary quarter cutoff for all \(n\ge10\). At the first unattained boundary \(n=6q+3\) the local diagonal numerator constraints have an exact finite model, not yet an actual physical relation. For a tenth cut joining two leaves, we prove its entire overlap with the *central* cut separately: the central cut added after the eight spokes and that chord contributes exactly \(R_2-J_2\), already for \(n\ge5q+4\). What remains is the chord's overlap with the **sum of eight spokes**, not with the central range. Neither result gives a uniform frame or all-cut rank.

Here \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2\) and \(J_2=(q+1)^2+q(q+1)(2q+1)/3\) are the ordinary one-pair and disjoint-two-pair dimensions. We only use the respective statements in their displayed regimes. An SU(2) pair range consists of the invariant polynomials at the original multidegree divisible by the pair bracket to power \(m=n-q\), by multiplicity-free Clebsch–Gordan.

## 1. Both moving diagonals force cancellation of rational components

Retain the original height-one decomposition in the eight-spoke problem from [sections 1–2 of the preceding proof](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md). With centers \(X,Y\) and leaves \(u_1,\ldots,u_4\), write the diagonal fraction-field components as
\[
 F_{ii}=[Xu_i]^m[Yu_i]^m C_i,\qquad
 N_i=C_i\prod_{j\ne i}[u_i u_j]^{2q+1}.
\]
We recall why the required hypotheses apply. The four \(s=q+1\) jet families in each center are direct by binary apolarity if \(4s\le n+1\), and the earlier local Vandermonde chart has pole order at most \(2q+1-a\) in transverse exponent \(a\) of a moving family at a simple collision. Both conditions concern the center interpolation and do not use the sharper old inequality \(3n>22q+9\). Supplied with the original polynomial Y-column (after removing \([Yu_i]^m\)), this gives the X residual pole bound; supplied with the polynomial X-row (after removing \([Xu_i]^m\)), it gives the Y bound separately. Consequently \(N_i\) is polynomial by the same height-one argument and has degrees \(q,q\) in \(X,Y\) and \(r=8q+3-n\) in \(u_i\). Away from simple collision divisors no pole exists.

If \(r<0\) it is zero. Otherwise freeze the three other leaves generically and dehomogenize all moving coordinates in one affine chart, using \(t,x,y\) for \(u_i,X,Y\) and three distinct nodes \(t_j\). The ordinary degree bounds of \(N(t,x,y)\) are \((r,q,q)\) separately. At \(t=t_j\) the coefficient of \((x-t_j)^{q-a}\) in the X basis vanishes to order at least \(a\) in \(t-t_j\). In that fixed-node basis the bound follows from the moving-basis estimate: converting into a larger transverse exponent inserts at least the difference in powers of the local collision parameter. The identical Y assertion uses the other orthogonal bookkeeping direction of the decomposition; it does **not** assume a sum of X and Y jet orders. Thus
\[
 N\in I_{X,j}^{q}\cap I_{Y,j}^{q},\qquad
 I_{X,j}=(t-t_j,x-t_j),\quad I_{Y,j}=(t-t_j,y-t_j).
\]

**Moving-diagonal lemma.** For three distinct nodes and these degree bounds, the common jet space is zero if \(r<2q\). Restrict \(x=t\). The resulting polynomial in \(t\), over the coefficient ring in \(y\), has degree at most \(r+q<3q\) and a zero of order \(q\) at each \(t_j\); it must vanish. Hence \(x-t\) divides \(N\). Restricting \(y=t\) separately proves divisibility by \(y-t\). Those distinct primes are coprime in the UFD, so \(Q=(x-t)(y-t)\) divides \(N\). At \(I_{X,j}\) the factor \(Q\) has order one, because the class of \(y-t\) in the residue polynomial domain is \(y-t_j\ne0\) and the class of \(x-t\) in degree one is nonzero. The associated graded is a polynomial domain, so orders add. Interchange X and Y for the other node ideal. Dividing by \(Q\) therefore leaves the same problem with \((r,q)\mapsto(r-2,q-1)\). Unequal degree bounds are not pooled: ordinary degree in each variable drops by that factor's degree in that variable. The strict inequality is preserved; induction until \(q=0\), where \(r<0\), forces zero. This proof does not infer additivity of transverse exponents pointwise.

The opening condition \(r<2q\) is exactly \(n>6q+3\). Therefore all actual diagonals vanish in that range. The only possible off-diagonal pole of \(F_{ij}\) is \([u_i u_j]\); the corresponding polynomial row has no other candidate pole now that \(F_{ii}=0\). Thus each component descends into its actual disjoint-cut intersection, with its physical degrees and invariance. These twelve intersections are direct by the unique two-center fiber decomposition. This gives \(8R_2-12J_2\) for the spokes. The central projection of the earlier proof needs only \(n\ge5q+4\), satisfied here, and adds \(R_2\).

## 2. Exact critical residue space, without claiming physical loss

At \(r=2q\) the same restrictions show
\[
 N(t,t,y)=D(t)^q C(y),\quad
 N(t,x,t)=D(t)^q C(x),\qquad D(t)=\prod_j(t-t_j).
\]
Indeed each restriction has t-degree at most \(3q\) and contains \(D^q\); setting \(x=y=t\) forces the two degree-at-most-q polynomials \(C\) to agree. The kernel of this restriction map is \(Q\) times the problem at \((2q-2,q-1)\), by the same order-additivity proof, with no division outside the polynomial ring. The rank of the map is at most \(q+1\).

To see that the local map is onto, write \(D(t)=t^3+d_2t^2+d_1t+d_0\). For \(q=1\) lift \(C(v)=c_0+c_1v\) to \(G_C=Axy+B(x+y)+E\), where
\[
 A=c_1 t^2+(c_1d_2-c_0)t,\quad
 B=c_0t^2+c_1d_1t+c_1d_0,\quad
 E=(c_0d_2-c_1d_1)t^2+(c_0d_1-c_1d_0)t+c_0d_0.
\]
Substitution gives \(G_C(t,t,y)=D(t)C(y)\); symmetry gives the other restriction. It vanishes at both relevant ideals for q=1. Write \(G_0\) and \(G_1\) for the respective lifts of \(C(v)=1\) and \(C(v)=v\). Products \(G_0^{q-j}G_1^j\) lift \(1,v,\ldots,v^q\), still satisfying the required \(q\)-th powers of both ideals. Therefore the critical **local** dimension is exactly \((q+1)(q+2)/2\), with basis
\[
 Q^k G_0^{q-k-j}G_1^j,\qquad 0\le k\le q,\quad 0\le j\le q-k.
\]
The dimension follows by the exact kernel recursion starting at constants. These frozen-node forms need not assemble into original six-carrier multihomogeneous invariant relations, so this calculation does not assert failure at \(n=6q+3\) or sharp physical cutoff.

## 3. A true leaf chord does not hide a new central-pair intersection

Let \(S\) be the actual sum of the eight spokes, \(C\) the actual central pair range, and \(U_e\) the actual range for the chord \(e=\{u_a,u_b\}\) of two leaves. Let \(\Delta=[u_a u_b]\). If \(n\ge5q+4\), the map on the central range into the double apolar quotient that annihilates \(S\) is defined over the leaf polynomial coefficient ring and has a **unit maximal minor also at the height-one prime \((\Delta)\)**. Here is the new specialization check.

Work over the DVR at \((\Delta)\). Use the dual bases made by multiplying degree-\((n-4s)\) binary monomials by the product of all four dual leaf factors to power \(s\): no inverse leaf bracket is used. The products remain nonzero after reduction, when the \(a,b\) factors become proportional, and test the sum of the collapsed lengths exactly as in the classical [star-plus-chord collision](EXACT-STAR-PLUS-LEAF-RANK-2026-12-04.md). The double testing map kills every spoke term, integrally. To test its rank on \([XY]^m\operatorname{Sym}^{q,q}\) modulo \(\Delta\), set the already collided leaves to one coordinate point and specialize the other two to the opposite point. This is specialization of polynomial test rows, not of the primal rank. On that point of the divisor, pair against the rectangle \([2s,n-2s]^2\) in the original degree-\(n\) coefficients (the apolar index reversal leaves the interval unchanged). A shift \(2s\le t_0\le m-2s\) exists since \(m\ge4s\). The same shifted binomial square blocks as in earlier section 3 have positive determinant after row/column unit/sign removals, by [Gessel–Viennot](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2). Thus the chosen compound minor is nonzero as a polynomial modulo the prime, hence a unit in the DVR. This is the missing comparison on the **chord divisor**, not the generic fraction-field rank that inverts \(\Delta\).

If \(F\) belongs to \(U_e\cap(S+C)\), decompose uniquely \(F=S_0+C_0\) in the original spaces (the ordinary central injection already gives \(S\cap C=0\)). The testing values of F are divisible by \(\Delta^m\). The unit minor forces each residual coefficient of \(C_0/[XY]^m\) to be divisible by \(\Delta^m\) in the DVR; polynomial primal coefficients then give global divisibility of \(C_0\). Therefore \(C_0\in U_e\) and so is \(S_0=F-C_0\). Equivalently,
\[
 U_e\cap(S+C)=(U_e\cap S)\oplus(U_e\cap C),\qquad
 C\cap(S+U_e)=C\cap U_e.
\]
The two cuts of \(C\cap U_e\) are disjoint and give the familiar dimension \(J_2\). The exact central addition after including the chord is \(R_2-J_2\), so no more *central* relation can account for an uncomputed part of the ten-cut rank. The remaining intersection \(U_e\cap S\) is still open here, including any relation involving the collided spoke families simultaneously. In particular do not add the chord's full rank, assume only its disjoint intersections survive, or combine this result with independent lower-rank certificates for other diagrams.

## 4. Verification, precedent and interpretation

Classical [Emsalem–Iarrobino inverse systems, Theorem I](https://staff.math.su.se/shapiro/ProblemSolving/IarrobinoI.pdf#page=9) supply the binary apolar annihilator; [Bernal Guillén–Maclagan, Theorem 1.1](https://arxiv.org/pdf/1712.08193#page=2) supplies presentations of the underlying invariant geometry, not this evaluated moving multidegree. The earlier internal [star-plus-one-leaf](EXACT-STAR-PLUS-LEAF-RANK-2026-12-04.md) and [two disjoint leaf edges](EXACT-STAR-PLUS-TWO-DISJOINT-LEAVES-2026-12-04.md) already establish collision results for **one** center and are explicitly credited; the new arguments enforce both central diagonal restrictions together, and test the extra central block on a true chord divisor. The closest quantum simulation search result, [Draper–Gupta](https://arxiv.org/abs/2610.23681), concerns basis truncation and approximation, not the invariant polynomial synthesis rank claimed here. This is a nontrivial extension of the checked prior inputs, not evidence of external priority.

[Exact verification fixtures](verify-two-center-moving-diagonal.mjs) separately enforce ideal jets as finite-field derivative constraints and build physical noncrossing bracket columns near the new threshold with and without the chord: 45 jet-rank cases, 369 explicit lift evaluations, seven physical configurations each checked with both graphs. At the new-margin case (n,q)=(22,3), the nine-cut rank is 2514 and the central addition after the chord is 294; the latter is not an assumption of a general ten-cut rank. Modular rank corroborates nonvanishing, does not replace the characteristic-zero upper proof and is not an independent external referee. No stronger all-family survivor ceiling, Wilson gap, uniform frame or manuscript readiness claim follows.
