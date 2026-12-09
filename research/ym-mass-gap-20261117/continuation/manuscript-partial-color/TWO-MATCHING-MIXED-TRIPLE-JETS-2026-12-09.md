# Two mixed matchings cannot cancel into the high 45 opening band

December 9 UTC · Track B, characteristic zero. The [nineteen-cut theorem](NINETEEN-CUT-MIXED-TRIPLE-2026-12-09.md) pays one of two mixed matchings at a time with a dual line. Adding both dual lines costs too much degree. Here a different **primal** calculation pays the two enlarged mixed spans jointly against the high \(45\) opening itself. An exact two-center jet determinant explains why the two spans cannot cancel to high order along that diagonal. It does not yet control cancellations against the other cuts in the seventeen-cut sum.

## 1. A sharp two-center jet determinant

Let \(P\ge D+1\) be integers with \(D\ge0\). For scalars \(\alpha,\beta\) over a characteristic-zero field, form the square matrix of the lowest \(2D+2\) coefficients of the following polynomials in variable \(z\). List \(\alpha\)-columns before \(\beta\)-columns, with \(j=0,\dots,D\) in each block:
\[
 z^j(1-\alpha z)^P,\qquad z^j(1-\beta z)^P .
\]
Then its determinant is
\[
 \Delta_{P,D}(\alpha,\beta)
 =(\alpha-\beta)^{(D+1)^2}\,
 \det_{0\le i,j\le D}{P\choose D+1+i-j},
\]
and the displayed binomial determinant is a strictly positive integer.

**Proof of the parameter factor.** Multiplying by \((1-tz)^{P+D}\) after substituting \(z/(1-tz)\) defines a linear automorphism of the truncated jet ring as a vector space (it is not claimed to be a ring automorphism after the multiplication). Its matrix in ascending powers is unit triangular. It sends a column \(z^j(1-\alpha z)^P\) to
\[
 z^j(1-tz)^{D-j}(1-(\alpha+t)z)^P,
\]
and the \(z^j(1-tz)^{D-j}\) are a unit triangular basis of polynomials of degree at most D. Both changes have determinant one; so \(\Delta(\alpha+t,\beta+t)=\Delta(\alpha,\beta)\). The determinant is homogeneous of degree \(\sum_{k=0}^{2D+1}k-2\sum_{j=0}^Dj=(D+1)^2\), since the entry in row k from monomial j has parameter degree \(k-j\) or vanishes. This gives the exact difference power.

**Proof of the constant.** At \((\alpha,\beta)=(1,0)\) the right block is the first \(D+1\) coordinate columns. The sign from exchanging the two column blocks is \((-1)^{(D+1)^2}\), and it cancels the alternating parity sign after extracting row and column signs of the remaining binomial minor. To see strict positivity, use the [Gessel–Viennot binomial path determinant, pp. 300–302](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=1): paths from \((0,j)\) to \((P,D+1+i)\) increment time every step and increase height by either zero or one. Their count is that binomial entry. Sign-reversing exchange at the first intersection cancels intersecting families. The time slices have height change at most one, so disjoint paths preserve strict vertical order and have identity endpoint matching. Taking all paths to increase in the same first \(D+1\) time slots and stay flat thereafter is a disjoint identity family. Thus the determinant is positive even at \(P=D+1\).

It follows that when \(\alpha\ne\beta\), a nonzero combination of the two blocks has \(z\)-order at most \(2D+1\). More strongly, two polynomials \(U,V\) of degree at most D whose sum \((1-\alpha z)^PU+(1-\beta z)^PV\) vanishes through degree \(2D+1\) must both vanish. Distinct centers are essential: when \(\alpha=\beta\), equal and opposite coefficients are invisible. The input field matters: the sharp order \(2D+1\) can be attained by linear algebra over that field, not automatically by homogeneous cofactors with any extra spinor constraints.

## 2. Apply to the actual four mixed cuts, without mixing separate quotient proofs

Use the same narrowed-shift progression \(m=20q,h=q/10,n=32m,p=28m\) and high \(23\) transvectant with \(0\le r\le R_*=m/2+q+2h\), and put \(d=n+r\), \(P=12m\), \(D=d-2P=8m+r\) and \(L_*=41m/2+q-h\). Work in the ternary affine-fused coordinates \(A=t_0-t_5,B=t_1-t_5,C=t_4-t_5\). The previously proved nested spin constraints on *both sides* of a complementary triple have these exact inclusions:
\[
\begin{array}{c|l}
024|135,\ 034|125 &(A-C)^P B^P\,S_D\\
025|134,\ 035|124 &A^P(B-C)^P\,S_D .
\end{array}
\]
The second inclusion uses the same argument as the first: in each soft triple the pair highest weight is at most \(n+K\), the complement has the same total triple label, and the two pair prime brackets survive the true \(23\) transvectant. The brackets are disjoint from the transvected spins. This uses no independence between actual ranges within one row of the table.

Extend scalars to the rational function field \(K=\mathbb Q(A,B)\) (or the analogous extension of the base field), using \(C\) as the jet variable. Divide both terms by the same nonzero \(A^PB^P\). Their factors become \((1-C/A)^P\) and \((1-C/B)^P\) respectively; the allowed cofactors have \(C\)-degree at most D. The distinct centers are \(1/A,1/B\) **as rational functions**, so no pointwise claim at the degenerate locus \(A=B\) is needed. The margins throughout the stated high band are strict:
\[
 P-D-1 \ge 7m/2-q-2h-1>0,\qquad
 L_*-(2D+1)\ge 7m/2-q-5h-1>0 .
\]
The positive determinant thus forces both cofactors to vanish whenever the sum belongs to \(C^{L_*}S_{d-L_*}\). The embedding of the polynomial ring into \(K[C]\) is injective, so vanishing returns to the original ternary module. In particular:

1. The two enlarged projected matching spans have zero intersection, even after quotienting by \(C^{L_*}S_{d-L_*}\). More precisely, the direct external sum of their coefficient spaces injects into that quotient; no individual projected triple cutoff is replaced by equality.
2. Since the actual \(45\) soft pair is divisible by \(C^{p}\) and \(p>L_*\), its intersection with the sum of the four actual mixed cuts has **zero contribution in every stated high \(23\) component**. The \(23\) transvectant need not be one-to-one across the whole invariant space; the statement is per genuine retained component.
3. The proof compares the two actual matchings at once and does not multiply their prior incompatible dual-line tests. It does not prove that either matching sum is disjoint from the other fifteen retained ranges, or that all four new triples can be added to \(B_{17}\). In a wider joint sum those other ranges could cancel low \(C\) coefficients. No additional simultaneous-cut count or final survivor asymptotic is claimed.

## 3. Review and scope

The binomial path minor is classical. The change-of-center factor has an elementary proof given above; no independent scientific priority is claimed for it. Its explicit application compares two exact **different** mixed-spin matching ranges in the growing \(23/45\) cut geometry. Read it as a useful exact local separation, not as a review of the entire prior 19-cut theorem or proof of originality. The decisive next test is to impose a quotient by the retained crossing-pair/all-I constraints **before** asking whether the two-center jet injectivity survives. If their jets cover the two centers' directions, this approach needs a different geometry rather than a longer dual product.

The [exact arithmetic fixture](verify-two-matching-mixed-triple-jets.mjs) uses fraction-free determinants, separately checks coincident centers and \(P\le D\) failures, and verifies all growing margins on its measured window (1,771 determinant factorizations, 66 low-degree null controls and 565,700 growing margins). It supplements the characteristic-zero proof and path argument, not separate mathematical peer review. Frozen manuscript/readiness B unchanged; no implications for the nonzero physical gap or primary scalar spectral moment.
