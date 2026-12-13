# Paper II internal referee: the two-chord collision test is sharper grade by grade

December 13, 2026 UTC · exact research base 5767d480a5bce17fa2d1b5f2a68996740f5408cf · additive independent internal reconstruction of [the simultaneous central split](PAPER-II-SIMULTANEOUS-CENTRAL-SPLIT-2026-12-13.md). This is not an external referee verdict.

**Pass with a stronger asymmetric range.** The previous proof's single shift works in its stated range. It is not required to use the same shift in all jointly conserved center grades. The two-cluster specialized central-column test has the exact four-inequality criterion below. This is sufficient for the actual physical polynomial descent through the two powered chord ideals, and is necessary for **this particular specialization**, not for the physical rank conclusion in every grade. A new infinite unequal-carrier family meets the improved bound with the **same global soft cutoff on all eleven cuts**; the exact central-rank increment is \( (2g+1)(95g^2+68g+12)/3\).

## 1. Reconstruct the actual polynomial and test

Use six spinor slots \(X,Y,a,b,c,d\) in the original diagonal SU(2) invariant multigrade. Let \(S\) be the sum of the eight center-to-leaf spoke ranges, \(C\) the central range divisible by \([XY]^p\), and \(U_{ab},U_{cd}\) the original ranges divisible by \(x^e=[ab]^e,y^f=[cd]^f\), with the two leaf chords disjoint. The spokes use their actual active lengths \(s_{Zi}=d_Z+1-m_{Zi}\) (center input degrees \(d_X,d_Y\)). Their polynomial coefficient test is the product of the eight corresponding directional derivatives, exactly as in the original theorem. The annihilation follows by taking a given derivative first on its own spoke: the bracket factor is invariant along its own direction and the residual center polynomial has degree at most \(s_{Zi}-1\). Other factors commute because they differentiate only center variables with leaf-dependent coefficients.

Put \(A_Z=s_{Za}+s_{Zb}\), \(B_Z=s_{Zc}+s_{Zd}\), \(u=d_X-p\), \(v=d_Y-p\), and take \(0\le p\le\min(d_X,d_Y)\). On the two point specialization \(a=b=(1,0),c=d=(0,1)\), the test differentiates both center coordinates separately. Up to nonzero output falling-factorial diagonals, its action on the central columns is multiplication by \((X_0Y_1-X_1Y_0)^p\) followed by retaining rows with \(X_1\)-exponent in \([B_X,d_X-A_X]\) and \(Y_1\)-exponent in \([B_Y,d_Y-A_Y]\). Grading by total input \(X_1+Y_1\) power \(w\), each grade goes to output power \(w+p\). The residual input \(X_1\) exponents form the integer interval
\[
 [l,h]=[\max(0,w-v),\,\min(u,w)],\quad 0\le w\le u+v,
\]
and the surviving output exponents form
\[
 [L_w,H_w]=[\max(B_X,w-v+A_Y),\,\min(p+u-A_X,w+p-B_Y)].
\]
Signs of binomial entries factor into row and column signs.

## 2. Exact specialized full-column criterion

The test has full column rank exactly when
\[
 p\ge\max\{B_X+B_Y,\,A_X+A_Y,\,
             A_X+B_X-(u-v)_+,\,A_Y+B_Y-(v-u)_+\}.                 \tag{*}
\]
To be full column rank, each output interval must have at least as many rows as the input. Pair the two lower and two upper constraints in \(H_w-L_w\ge h-l\). Over all w, the maximum width \(h-l\) is \(\min(u,v)\), the minimum \(w-(h-l)\) is zero, and the maximum \(w+(h-l)\) is \(u+v\). The four resulting conditions are exactly (*). Each threshold therefore represents an actual row shortage if violated, not an artifact of a choice of shift. The cross thresholds are realized at the bottom and top grades. The two width thresholds come from the plateau of maximal number of input columns.

Conversely, choose the shift \(t_w\in[\max(0,L_w-l),\,\min(p,H_w-h)]\), which is nonempty: capacity ensures \(L_w-l\le H_w-h\); the first two inequalities of (*) imply \(B_X,B_Y,A_X,A_Y\le p\), whence \(L_w-l\le p\) and \(H_w-h\ge0\). For each grade choose the consecutive row block \(l+t_w,\ldots,h+t_w\). The remaining matrix is \(\binom{p}{t_w+i-j}\), \(0\le i,j<k=h-l+1\).

For an independent check of the minor **without** assuming independence of rows or invocations of total positivity, put \(z=t_w+i\). Multiply row i by \(z!\,(p-z+k-1)!/p!\). Its entries become the polynomial evaluations \(z^{\underline j}(p+k-1-z)^{\underline{k-1-j}}\), including the zeros outside the binomial range. At \(z=0,\ldots,k-1\) this polynomial family has a triangular evaluation matrix with positive diagonal \(j!(p+k-1-j)!/p!\). Its determinant at \(z=t_w,\ldots,t_w+k-1\) is the same, since changing the common origin of k consecutive nodes preserves the Vandermonde determinant and all columns have degree at most \(k-1\). Dividing out the positive row factors gives the standard contiguous determinant
\[
 \prod_{i=0}^{k-1}\frac{i!(p+i)!}{(t_w+i)!(p-t_w+i)!}>0.
\]
Thus a different row shift in each grade still gives one polynomial maximal minor nonzero on the simultaneous divisor. This is valid even when no global shift exists. When \(u=v\) there is **no** improvement over the previous four-sum bound; the original equal-label result is neither weakened nor enlarged.

## 3. Adversarial descent review

No change in the geometry of the two chord ideals is needed. In the original leaf polynomial ring \(R=\mathbb C[a,b,c,d]\), \(P=(x,y)\) is prime: the two 2-by-2 determinant cones are irreducible and reduced, on disjoint variables over \(\mathbb C\). For \(I=(x^e,y^f)\) the \(P\)-adic layers of \(R/I\) are direct sums of copies of \(R/P\). This follows by the tensor product of the two separate filtrations by powers, each of whose layers is a single copy of its reduced determinant quotient (multiplication by its power and cancellation in a polynomial domain). Thus every polynomial outside P acts injectively on \(R/I\), by looking at the first surviving layer. This is precisely the contraction \(IR_P\cap R=I\), for the actual **powers**, without primal evaluation at the collision or using reduced membership instead.

In the original project relation \(F_C=[XY]^p H\in C\cap(S+U_{ab}+U_{cd})\), apply the center test, which kills S and preserves leaf divisibility. The grade-wise minor is a unit in \(R_P\), so a left inverse makes every physical coefficient of H a member of \(IR_P\); then use contraction. Select the homogeneous pieces in \(H=x^e H_1+y^f H_2\) and average them over diagonal SU(2). Since all the bracket factors are already invariant, the two resulting terms lie in the actual invariant cut intersections. This preserves the original Hilbert-space embedding and yields the exact marginal
\[
 C\cap(S+U_{ab}+U_{cd})=(C\cap U_{ab})+(C\cap U_{cd})
\]
under (*). It does not compute \(S+U_{ab}+U_{cd}\) itself; no differences of rank estimates are used.

Shared-leaf chords still fail the contraction argument at the geometric step: \(([ab],[ac])\) has a second component \(a=0\); \(a_0[bc]=b_0[ac]-c_0[ab]\) is an explicit zero divisor relation modulo that ideal. A row shortage in this report is only a failure of the named collision test, not evidence of an actual relation in the physical invariant space.

## 4. Growing same-cutoff physical example

Use integer \(g\ge1\), \(d_X=10g+4,\ d_Y=8g+4,\ d_a=d_b=d_c=d_d=12g+4\), inclusive cutoff \(K=6g\) on all eleven cuts. The total carrier degree is even, all these cuts are active. The central bracket power is \(p=6g+4\), residuals \(u=4g,v=2g\), all X-spoke lengths \(2g+1\), all Y-spoke lengths \(g+1\), and both leaf chord powers \(9g+4>0\). Then \(A_X=B_X=4g+2\), \(A_Y=B_Y=2g+2\); criterion (*) is exactly saturated at \(p=6g+4\), whereas the prior single-shift bound of \(8g+4\) fails for every \(g\ge1\). The extremes force the grade shifts to differ. This is a growing common-cutoff enlargement, not just a fixed finite example with independently tuned spoke cutoffs.

Pair the three disjoint edges \(XY,ab,cd\) and use multiplicity-free Clebsch–Gordan and the triangle criterion. Calling the half-label of the central pair x' gives \(g\le x'\le3g\). After subtracting both intersections and restoring their triple overlap, both leaf-pair half-labels \(y',z'\) run through \(3g+1,\ldots,12g+4\); the sum triangle bound is automatic and the only condition is \(|y'-z'|\le x'\). Let \(L=9g+4\) be the length of this interval. The exact marginal is
\[
 \sum_{x'=g}^{3g}\{L(2x'+1)-x'(x'+1)\}
 =\frac{(2g+1)(95g^2+68g+12)}3 .
\]
For \(g=1\) this adds 175 physical invariant directions. This is an exact dimension of a quotient of invariant ranges, **not** a statement about the energy of the selected or surviving states. The full two-chord graph rank still needs its separate overlap.

## 5. Verification and priority

The [fixture](verify-paper-ii-gradewise-collision-referee.mjs) independently enumerates 82,944 sets of grade widths/endpoint tests, including 1,272 new parameter combinations beyond all single shifts, computes 6,470 exact selected determinants, and derives the same marginal from direct triple counts for 80 growing members. No computation replaces (*) or the descent argument. This supports a scoped internal pass for the stated full-column proof, original ideal contraction and exact marginal, not a complete external referee of the paper.

[Gessel–Viennot (1985), §1](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=2) already gives binomial-minor path determinants; the contiguous formula is standard. [Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3230#page=3) gives the graphical invariant-ring generators/relations, not this fixed-multidegree exact projection. [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10) supplies standard apolar power-ideal tools, not the analysis of additive center grades and simultaneous two-chord contraction. The new part in the checked comparison is the exact grade-capacity threshold and its original common-cutoff consequence; nontrivial extension with wider priority unresolved. Frozen manuscript and readiness B unchanged. No change to the physical stress moment or mass-gap status.
