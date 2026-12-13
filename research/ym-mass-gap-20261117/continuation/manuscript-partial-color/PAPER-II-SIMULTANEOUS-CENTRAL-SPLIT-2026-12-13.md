# Paper II: physical two-center SU(2) ranks, and a simultaneous two-chord central split

December 13, 2026 UTC · internal standalone core with dependency ledger · exact base 8f5f8a8edf4cc0c2bf77cff86fdeace082d9a559. Frozen combined manuscript bytes untouched. Not external peer review or a scientific priority claim.

**Contribution.** The established eight-, nine- and ten-cut formulas are actual dimensions of invariant polynomial subspaces, not generic chart ranks. The central edge can now be separated even after adding **both disjoint leaf chords at once**. The exact additional rank of the central edge is \(R_2-2J_2+D_q\) in the equal-label range \(n\ge5q+4\). The proof works directly on the simultaneous collision locus and on the *powers* of its two ideal generators; separate height-one tests would not imply it. It gives a corresponding asymmetric theorem, but no general exact total rank for the eleven-edge graph. Two finite eleven-edge grades are certified below.

## 1. The object and exact old core

Let \(V_e=\operatorname{Sym}^e\mathbb C^2\), and give spinor slots \(X,Y,a,b,c,d\) degrees \(d_Z\). The physical space is \(\mathcal I=\operatorname{Inv}\bigotimes_Z V_{d_Z}\); the polynomial realization uses the simultaneous SL₂ action. The total degree must be even for a nonzero invariant. Write \([uv]=u_0v_1-u_1v_0\). The inclusive highest-weight cut \(K_{ij}\) equals the subspace of original invariants divisible by \([ij]^{m_{ij}}\), with \(m_{ij}=\max(0,\lceil(d_i+d_j-K_{ij})/2\rceil)\), and range zero if \(m_{ij}>\min(d_i,d_j)\). To verify it, the equivariant injective map of multiplication by the bracket moves the residual two-carrier decomposition up by exactly that vanishing power and leaves exactly the highest weights at or below the cutoff; multiplicity-free Clebsch–Gordan then identifies the range. There is no assertion that different cut projectors commute. The survivor is the orthogonal complement of the sum of the ranges.

For equal \(d_Z=n\), put \(q=\lfloor K/2\rfloor\), \(s=q+1\), \(m=n-q\) in the declared nontrivial ranges. Pair into three disjoint pairs; the three highest weights are \(2x,2y,2z\), and each triple of integers satisfying the triangle inequalities contributes one invariant. Counting in the cube \([0,n]^3\) gives
\[
 D_n=(n+1)^3-3\binom{n+2}{3}=\frac{(n+1)^3+n+1}{2}.
\]
The three strict triangle failures are disjoint and each counts one tetrahedron. For \(n\ge2q\), one specified cut, two disjoint cuts, and three disjoint cuts have dimensions
\[
 R_2=(n+1)(q+1)^2-\frac{q(q+1)(q+2)}2,\qquad
 J_2=(q+1)^2+\frac{q(q+1)(2q+1)}3,\qquad
 D_q=\frac{(q+1)^3+q+1}{2}.
\]
Indeed at \(x≤q\) count \(|y-z|≤x\) and subtract \(y+z<x\); at \(x,y≤q\) the third weight has \(2\min(x,y)+1\) possibilities. For the 8 spokes \(Xi,Yi\), \(i=a,b,c,d\), adding \(XY\) and then a single chord \(ab\) gives the established exact ranks
\[
 8R_2-12J_2,\qquad 9R_2-12J_2,\qquad 10R_2-17J_2+2D_q.
\]
The first two hold for \(n\ge5q+4\); the third holds for \(q\ge1,n\ge6q+3\), and separately \(q=0,n\ge4\). The [growing boundary extension](PAPER-II-GROWING-CHORD-STRIP-2026-12-13.md) gives more grades but is not a premise of the result below. Chorded matching decompositions and signed survivor characters retain only [their individually proved scope](PAPER-II-SUBFAMILY-COORDINATE-DECOMPOSITION-2026-12-12.md), including the separate [edge and bracket signs](PAPER-II-EXACT-SURVIVOR-CHARACTERS-REFEREE-2026-12-12.md); rank inclusion–exclusion alone would not prove a hereditary decomposition.

### Physical descent used by the old core

For a fixed leaf \(u_i\) in center degree \(D\), the binary family \(B_i=[Zu_i]^{D+1-s_i}\operatorname{Sym}^{s_i-1}(Z)\) is annihilated by \((u_i\cdot\partial_Z)^{s_i}\). Ordinary dual multiplication of the distinct linear powers proves independence when their lengths fit. In equal labels take a **genuine** column \(C_i\) in the opposite star, divide by its actual other-center bracket \([Yu_i]^m\), then apply the three fixed directional powers in \(X\). It leaves \(u_i\)-degree q and \(X\)-degree \(N=n-3s\). A surviving same-leaf component is annihilated by \((u_i\cdot\partial_X)^s\), hence contains the primitive polynomial \([Xu_i]^{N-q}\), which exceeds its entire leaf degree if \(n\ge5q+4\). This kills genuine diagonals, not arbitrary meromorphic arrays. The analytic obstruction to the same degree test at \(n=5q+3\) is the nonzero local kernel \([Xu_i]^q \operatorname{Sym}^q(X)\), not a rank defect of the physical span.

At a leaf collision, the two equal families merge into a split integral summand by normalizing the consecutive binomial rows of the two moving sets; unaffected projections stay integral. The only potentially singular prime for an off-diagonal cell is the collision of its two leaves, where the full merged component is integral and the same-leaf component is already zero. Thus the off-diagonal cells descend across all height-one primes, giving precisely twelve disjoint physical double intersections, of dimension \(J_2\) each. This is the [original merged-column proof and divided-column lemma](TWO-CENTER-DIVIDED-COLUMN-DESCENT-2026-12-12.md); the proof uses factoriality, not regularity of separate projected families at a collision.

When the leaf chord is added, one must first remove its actual bracket from a physical member, then exclude both external endpoint families. The [two-endpoint polynomial test](TWO-CENTER-CRITICAL-ENDPOINT-2026-12-12.md) works at \(n=6q+3\) for \(q\ge2\); the [physical corner and pole reassignment](TWO-CENTER-TEN-PAIR-PHYSICAL-DESCENT-2026-12-11.md#4-the-opposing-corners-and-an-unaffected-projection) uses the diagonal vanishing above. The resulting actual overlap with the eight spokes is \(4J_2-2D_q\), due to the two possible matchings using the untouched leaves. At \(q=1,n=9\) the **generic endpoint test genuinely fails**; use the exact original-space certificate giving ranks 224, 261, 278, not the false generic extrapolation. For \(q=0,n=4\) the ten-cut rank is 35, again with a separate physical small-grade certificate. The higher parameter guards and alternate proofs remain as stated in their files. The central addition in the one-chord graph follows from the two-coordinate-point projection specialized on that chord divisor; the proof below reconstructs this step on two simultaneous collision conditions.

## 2. New exact simultaneous splitting theorem

Let \(S\) be the eight-spoke sum, \(C=U_{XY}\) the central range with bracket exponent \(p\), and \(L=U_{ab}+U_{cd}\), with the two **disjoint** leaf chord powers \(e,f>0\). For the active spokes put \(s_{Zi}=d_Z+1-m_{Zi}\), and define
\[
 A_Z=s_{Za}+s_{Zb},\qquad B_Z=s_{Zc}+s_{Zd}\quad(Z=X,Y).
\]
Assume \(0\le p\le\min(d_X,d_Y)\), the spoke powers are genuine nonzero active powers with their indicated lengths, and
\[
            p\ge \max(B_X,A_Y)+\max(A_X,B_Y).                     \tag{1}
\]
The two leaf chord ranges may be zero if their individual powers exceed their carriers; divisibility then gives the same formulas. The conclusion in the **original** invariant space is
\[
             C\cap(S+L)=(C\cap U_{ab})+(C\cap U_{cd}).             \tag{2}
\]
In particular the extra rank over \(S+L\) is
\[
 \dim C-\dim(C\cap U_{ab})-\dim(C\cap U_{cd})
                         +\dim(C\cap U_{ab}\cap U_{cd}).            \tag{3}
\]
For equal carriers the condition is exactly \(m\ge4s\), i.e. \(n\ge5q+4\), and (3) is \(R_2-2J_2+D_q\). The stated criterion is sufficient, not necessary. No general equality for the rank of \(S+L\) or all eleven cuts follows without an additional two-chord overlap proof.

### 2.1 Exact full-column test at the simultaneous collision

Let \(R=\mathbb C[a_0,a_1,b_0,b_1,c_0,c_1,d_0,d_1]\), \(x=[ab], y=[cd]\), \(P=(x,y)\). Form the polynomial coefficient test
\[
 {\cal A}=\prod_i (u_i\cdot\partial_X)^{s_{Xi}}\,
                 (u_i\cdot\partial_Y)^{s_{Yi}} .
\]
It annihilates \(S\) by commutativity of directional derivatives in the corresponding center; its coefficients have no denominators. To test its restriction to \([XY]^p\operatorname{Sym}^{d_X-p,d_Y-p}\), evaluate the **test rows** at \(a=b=(1,0), c=d=(0,1)\) on the simultaneous divisor. This is not evaluating the primal ranks at repeated leaves. Surviving rows have \(X_1\) exponent between \(B_X,d_X-A_X\) and \(Y_1\) exponent between \(B_Y,d_Y-A_Y\), up to nonzero falling-factorial row factors in characteristic zero.

Choose \(t\) with \(\max(B_X,A_Y)\le t\le p-\max(A_X,B_Y)\) using (1). For every residual input exponents \(i,j\), select row \(i+t,j+p-t\), within the surviving rectangle. Split by total \(i+j\). Within one total the possible \(i\)'s form an integer interval, even for unequal widths. Up to factorizable signs and nonzero diagonal row factors, each square block is \(\binom{p}{t+r-s}\), with \(r,s\) indexing that interval. Its determinant is positive by the [Gessel–Viennot binomial path determinant](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2): any nonidentity endpoint order crosses, and identical height increments give a nonintersecting identity family because \(0\le t\le p\). The chosen maximal minor therefore is not in \(P\). The two separate single-chord specialization results do not by themselves imply this simultaneous assertion.

### 2.2 Simultaneous powers descend, not just reduced point membership

The variables in \(x\) and \(y\) are disjoint. Each 2×2 determinant defines a geometrically integral hypersurface, so their product locus is integral over \(\mathbb C\) and \(P\) is prime. Put \(I=(x^e,y^f)\). Then
\[
                           I R_P\cap R=I.                         \tag{4}
\]
Here is a direct proof avoiding any assumption that a reduced assertion upgrades to a power. In \(\mathbb C[a,b]/(x^e)\) filter by the powers of x, \(0,\ldots,e\); the \(i\)-th successive layer is \(\mathbb C[a,b]/(x)\), by cancellation of nonzero x in a domain. Do the same for \(y^f\) in the disjoint ring. The quotient \(R/I\) is their tensor product over \(\mathbb C\), and the \(P\)-adic filtration is exactly the tensor filtration by total degree. Exactness of tensor over the field (equivalently choose vector-space complements to the layers) gives one layer copy of \(R/P\) for each \(i+j\) with \(0\le i<e,\,0\le j<f\). Every \(h\notin P\) acts on each copy by its nonzero image in the domain \(R/P\), so is injective there and on \(R/I\), by examining the first nonzero layer. This proves (4).

If \(F_C\in C\cap (S+L)\), its image under \({\cal A}\) belongs to \(I\), since the test differentiates only centers and kills \(S\). Express \(F_C=[XY]^p H\) with actual polynomial coefficients in R. The nonvanishing maximal minor in §2.1 gives a **left inverse over \(R_P\)**, so every coefficient of \(H\) belongs to \(IR_P\). Contract by (4). There are polynomials \(H_1,H_2\) with \(H=x^e H_1+y^f H_2\); retain the original multihomogeneous component of this equality. Average over the compact diagonal SU(2) to make both residual polynomials invariant, since all bracket factors already commute with the averaging. Multiplying through by the central bracket proves (2). Conversely both stated matching intersections certainly lie in \(C\cap(S+L)\). This descends all the way to the original physical invariant subspaces, not only the chart.

## 3. Two finite full eleven-cut cases, without extrapolating modular rank

Let \(J=U_{ab}\cap U_{cd}\). In the two small grades \((n,q)=(4,0),(9,1)\) the fixture builds actual standard-tableau polynomials with **both** powers restored. It gives lower ranks 29 and 230 for \(S+J\), respectively. The established ranks of S are 28 and 224, and \(\dim J=J_2=1,6\); hence these are exact and \(S\cap J=0\) in these two grades. The one-chord rank with the center removed is 31 and 247, by the known ten-cut result and the one-chord central marginal \(R_2-J_2\). The intersection of \(S+U_{ab}\) and \(S+U_{cd}\) contains \(S+J\), so their union span is at most \(2\cdot31-29=33\), respectively \(2\cdot247-230=264\). Independent modular lower pivots attain 33 and 264 in the original chart. The analytic central increments (3) are 4 and 30. This proves eleven-cut ranks **37** and **294**, with actual survivor dimensions 28 of 65 and 211 of 505. As an additional finite check the fixture exhibits 37 and 294 independent columns including the center. It does not infer a characteristic-zero rank difference by subtracting two modular lower bounds, nor extrapolate any eleven-cut formula.

## 4. Falsifications, finite checks, and nearest precedence

* **Do not reuse §2.2 for chords sharing a leaf.** Already for \(I'=([ab],[ac])\) there is a second component \(a=0\). The class of \([bc]\) is nonzero (evaluate at \(a=0\) with \(b,c\) independent), but \(a_0[bc]=b_0[ac]-c_0[ab]\) vanishes modulo \(I'\). Thus the local-to-global argument for disjoint determinants cannot be applied by matching notation, and nonzero two-point minors alone do not settle the adjacent-chord case.
* **Independent checks use original polynomials.** The [fixture](verify-paper-ii-simultaneous-central-split.mjs) enumerates two-row standard tableaux, returns the actual bracket powers, and verifies the finite small endpoints using a different prime and coefficient representation, not the previous noncrossing recursion. Its binomial test uses independently computed integer consecutive minors, including unequal residual rectangles and the tight split. These verify the stated finite lower ranks together with the established physical upper; they do not prove a characteristic-zero upper from modular arithmetic.
* **Exact prior scope.** [Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2 and graphical algebra](https://arxiv.org/pdf/0909.3230#page=3) identifies invariant-ring generators and relations; it does not compute the central-edge rank marginal for these specified powers in a fixed multidegree. Their straightening underlies the fixture and is credited. [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10) supplies classical power-ideal/apolar correspondence, not simultaneous descent through two selected powers in the different leaf variables. [Gessel–Viennot](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2) supplies the determinant mechanism, not the specialization target or ideal contraction. [Maszczyk, Theorem 1](https://arxiv.org/pdf/0811.3997#page=3) assumes distributivity to get an exact alternating resolution; an exact two-chord central marginal alone does not prove that hypothesis for the enlarged graph. The nearest internal predecessor is the [single chord unit-minor theorem](TWO-CENTER-MOVING-DIAGONAL-AND-CHORD-2026-12-11.md#3-a-true-leaf-chord-does-not-hide-a-new-central-pair-intersection); two separate localizations do not recover (4) for fixed powers. The genuinely new part is the simultaneous-height-two invariant descent and exact resulting marginal, a nontrivial extension in this comparison. Priority remains unresolved, and this is not a new general invariant-ring or interpolation theorem.

Gauge invariance here is a finite representation statement: at a cubic vertex the six incident carriers may be identified with incoming/outgoing highest weights using SU(2) self-duality and embedded in the Peter–Weyl Gauss invariant space by completing the other endpoints with compatible intertwiners as in the frozen manuscript. No order on eigenvalues, low physical energy, frame conditioning, all-25 rank, inverse moment, or mass gap follows from the dimensions. Readiness B; the enlarged graph beyond the two finite grades still needs the original two-chord overlap with the eight spokes and externally independent whole-paper review.
