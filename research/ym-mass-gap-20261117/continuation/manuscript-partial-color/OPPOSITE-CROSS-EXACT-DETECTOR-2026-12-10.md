# Independent check of the opposite-cross count, with exact rank of its high-total test

December 10 UTC · Track B · internal proof reconstruction, not external refereeing. The two opposite-cross staircase increments pass. The stronger conclusion here is an **exact** rank for the entire high-total-degree detector on the opposite soft pair, not only the specified witness columns. A projective change on the truncated rectangle separates all coefficient rows into independent binomial blocks. Thus more witness columns cannot improve this particular high-total test. The actual hard-spin quotient can be stronger; this is not the exact fourteen- or twenty-five-cut rank.

## 1. Reconstruct the carrier, parity and lower-bound baseline

In the equal-weight complex \(SU(2)\) spinor model with six copies of \(V_n\), the matched pairs \(01,23,45\) have integer spins \(i,j,k=0,\ldots,n\), each once. In a matched triple sector the invariant multiplicity is exactly one if the three spin triangle inequalities hold, zero otherwise. Two positive triangle failures cannot coexist; for the failure \(k>i+j\), the number of \((i,j)\) at fixed \(k\) is \(\binom{k+1}{2}\). Thus the dimension is exactly
\[
 D_n=(n+1)^3-3\binom{n+2}{3}
     =\big((n+1)^3+(n+1)\big)/2 .
\]
Use inclusive highest-weight cutoff \(0\le K\le n\), \(q=\lfloor K/2\rfloor\), \(k=K-((K-n)\bmod2)\) with residue in \(\{0,1\}\). In this paragraph the matched-triple coordinate named \(k\) above is no longer used. If \(k=-1\), the soft three-carrier range is empty. For a fixed pair spin \(j\le q\) the other two spins run through an exact band \(|r-s|\le j\) minus the smaller triangle \(r+s<j\); this gives \((n+1)(2j+1)-3j(j+1)/2\) matched rows. Hence one soft pair has rank
\[
 R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2 .
\]
For a triple highest weight \(\ell\le k\), of parity \(n\), the intermediate highest weight \(2j\) lies in \([n-\ell,n+\ell]\), giving precisely \(\ell+1\) copies on each side. The triple rank is therefore \(\sum_{\ell\equiv n}(1+\ell)^2=\binom{k+3}{3}\) with the empty convention, by the telescoping difference of successive step-two binomials. Complementary triples are the **same** cut on the invariant space; there are 15 pairs and 10 complementary triple cuts. For arbitrary orthogonal projectors their simultaneous kernel is the orthogonal complement of the **sum of ranges**, not the kernel of a product of noncommuting projectors. The plain union-of-ranks estimate therefore gives a survivor liminf at least
\[
 1-15(\alpha^2/2-\alpha^3/8)-10\alpha^3/3,\qquad \alpha=\lim K/n.
\]
At \(1/4\) this is \(781/1536\), about \(50.846\%\). It independently reproduces the elementary lower baseline, not a replacement of the sharper established \(871/1536\) lower bound or any proof of an exact survivor fraction.

## 2. The exact coefficient detector, before interpreting any physical projection

Use the [staircase scope](OPPOSITE-CROSS-STAIRCASE-2026-12-10.md): \(n\ge29\) and either \(K\le\lfloor9n/29\rfloor\) or \(n-3K\ge4\). Put \(U=(n+k)/2\), \(R=n-U-1\) and \(m=n-q\). Here \(U\ge q\), \(R\ge q\), \(R\le m\) and \(m>U\); the much weaker \(K\le n/3\) and \(n\ge29\) suffice for these inequalities. Keep an ordinary spectator grade \(J\) on \(45\), \(q+1\le J\le n-q-1\), and put \(d=n+q-J\), so \(2q+1\le d\le n-1\).

Identify the singlet multiplicity at \(J\) with the actual highest weight \(2J\) multiplicity of the four other carriers. Use affine variables \(v=t_0-t_1,\ w=t_2-t_3,\ D=t_3-t_1\). A soft 02 vector has the bracket factor represented by \((D+w-v)^m\), multiplied by a translation-invariant homogeneous polynomial of total degree \(d\) with separate degrees at most \(q\) at sites \(0,2\). In \(v,w,D\), those separate caps are exactly \(v\)- and \(w\)-degree at most \(q\). Conversely **all** \((q+1)^2\) monomials \(v^a w^b D^{d-a-b}\), \(0\le a,b\le q\), are genuine vectors: at the other two sites the degrees are at most \(d-b,d-a\le n\), and the exponent of \(D\) is positive. Thus, localizing just to test the affine identity, with \(x=v/D,\ y=w/D\), the full opposite soft range is represented by
\[
 (1+y-x)^m G(x,y),\qquad G\in\mathcal R_q=\operatorname{span}\{x^a y^b:a,b\le q\}.
\]
These are exact multidegrees, not a formal jet enlargement.

Let \(\mathcal A=\mathbb C[x,y]/(x^{R+1},y^{q+1})\) and let \(\mathcal L_d\) be its span of surviving monomials of total degree at most \(d\). The detector in question is the map from \(\mathcal R_q\) to \(\mathcal A/\mathcal L_d\) that multiplies by \((1+y-x)^m\). The entire soft 13 range already lands in \(\mathcal L_d\), since its corresponding factor is \(D^m\) before division. Use the following invertible **linear** transformation, not necessarily an algebra map because of its leading scalar factor:
\[
 T f(X,Y)=(1-Y)^d f\!\left(\frac{X}{1-Y},\frac{Y}{1-Y}\right).
\]
The substitution preserves both truncating powers, is invertible there, and \((1-Y)^d\) is a unit. It preserves \(\mathcal L_d\) because a monomial of degree \(a+b\le d\) becomes \(X^aY^b(1-Y)^{d-a-b}\), which has total degree at most \(d\). Thus \(T\) induces an isomorphism on the target quotient. On the opposite range,
\[
 T[(1+y-x)^m G] =
 (1-X)^m\,(1-Y)^{d-m}G\!\left(\frac{X}{1-Y},\frac{Y}{1-Y}\right).
\]
The second factor traverses the **whole** rectangle \(\mathcal R_q\) in the truncated ring: for each fixed \(X^a\), its \(Y\)-coefficient transformation is triangular with nonzero (in fact unit) diagonal, never altering \(a\). Negative powers here mean finite unit inverses in the truncated \(Y\) ring, not replacements of polynomial source vectors. Consequently the map on \(\mathcal A/\mathcal L_d\) becomes block diagonal in \(Y\)-degree.

In row \(Y^b,\ b=0,\ldots,q\), the columns have \(0\le a\le q\) and the rows \(d-b+1\le i\le R\). The block is the convolution by \((1-X)^m\), with rank exactly
\[
 h_b=\min(q+1,\max(0,R-d+b)).
\]
Indeed rank is at most that from the shape, and the first \(h_b\) columns and first \(h_b\) rows have a nonzero binomial minor. For clarity, for any of these positive \(h=h_b\) and start \(s=d-b+1\), the determinant without row/column signs is exactly
\[
 \det_{0\le r,c<h}\binom{m}{s+r-c}
 =\prod_{i=0}^{h-1}\frac{i!(m+i)!}{(s+i)!(m-s+i)!}>0 .                 \tag{1}
\]
Multiply each row \(x=s+r\) by \((m-x+1)^{\overline{h-1}}/\binom m x=(m-x+h-1)!x!/m!\). The columns become polynomials of degree at most \(h-1\) with columns indexed by falling factorial size \(c\). At points \(0,\ldots,h-1\) their matrix is triangular with diagonal \(c!(m+1)^{\overline{h-1-c}}\). The Vandermonde determinant at these points is identical to the one at \(s,\ldots,s+h-1\) because both have the same consecutive differences. Dividing back proves (1), with no factorial at a negative admitted row. This is classical binomial-minor mathematics; compare [Gessel and Viennot's path-minor treatment](https://sites.math.washington.edu/~billey/classes/561.fall.2021/past.articles/Gessel.Viennot.1985.pdf).

The result is the **exact** rank \(\sum_b h_b\) on this high-total detector and an explicit row-wise nullity \(q+1-h_b\). In the original coordinates the specific earlier staircase columns are independent: restrict to the first \(h_b\) rows of each \(Y^b\) grade in the original, untransformed variables. Terms with source \(y\)-degree greater than \(b\) do not enter; at its own degree the diagonal is precisely the same signed Toeplitz block. The lower triangular block relation then forces all selected coefficients to zero. Thus the earlier chosen witness family, not just some complement, attains the exact detector rank.

## 3. Why the fourteen-cut inference remains valid

The two hard matched projections on \(01,23\) commute. Their simultaneous kernel is a sum of the two genuine low-complement spaces. Clebsch–Gordan realizes the latter by visible bracket powers \([01]^{R+1}\), \([23]^{q+1}\): multiplying two degree-\(p\) carrier polynomials by the invariant bracket power \(n-p\) embeds exactly spins \(0,\ldots,p\). The operation on disjoint carriers cannot change the other's divisibility. Thus zero physical projection implies zero residue in \(\mathcal A\); **the converse is not needed**. Passing onward to \(\mathcal A/\mathcal L_d\) detects all the declared 02 witnesses. Once they are eliminated, injection of the remaining full 13 range into the smaller true hard rectangle follows independently by swapping both matched pairs' endpoints to shift exactly the two reduced-degree sites. Its bracket becomes a unit in \(\mathbb C(D)[x,y]/(x^{q+1},y^{q+1})\) and its reduced factor fits the rectangle, hence vanishes if the projection does. The smaller genuine rectangle has \((q+1)^2\) admissible matched rows for the ordinary \(J\), equal to the full soft 13 rank there. The old detector accordingly has **no** room to certify an extra opposite direction.

For the enlarged original family, the soft crossed spin \(r\le q\) and its companion \(s\) have \(J-r\le s\le\min(n,J+r)\) at each spectator \(J>q\). Thus an ordinary grade supplies \((q+1)^2\); the extra tail \(J=n-t,\ t=0,\ldots,q\), subtracts \(\sum_{r=0}^{q}(r-t)_+=\binom{q-t+1}{2}\) from \((q+1)^2\). Summing gives the previously claimed extra \((q+1)^3-\binom{q+2}{3}\). No inadmissible high triangle or multiplicity factor is used.

For simultaneous rank, use the one enlarged \(01\)-spectator family first. Its two ordinary hard slots make both ordinary \(45\)- and \(23\)-spectator families invisible. After eliminating it grade by grade, test the two remaining families with enlarged width on the common **already cleared** \(01\) slot and ordinary width on the opposite family's spectator \(23\) or \(45\). Thus those other-family vectors again vanish under the respective test. The nine-cut base remains invisible throughout: every matched spin in the test exceeds \(q\), and two exceed \(U\). Each one-split triple requires the two unsplit matched pairs to have spins \(\le U\), since an intact \(V_{2j}\) fused with its singleton \(V_n\) to a triple type \(\ell\le k\) must have \(|2j-n|\le\ell\). Therefore none of these tests counts a component already in the true nine-cut sum. The reviewed nine-cut rank is the stated dependency, not recomputed by the current detector.

The theorem that the combined physical fourteen-cut rank is **at least** the old reviewed sum plus two staircases follows. The new exactness is only about the high-total polynomial quotient of the single asymmetric detector. Its low-total subspace can contain directions outside the projected 13 range: it cannot be entirely discarded when chasing the next real increment. This is the useful strategic distinction, rather than adding incompatible lower ranks.

## 4. Closed form for the finite gain and an independent limiting calculation

Write \(T_3(x)=\binom{x+2}{3}\) if \(x>0\), zero otherwise. From the two opposite staircases,
\[
 I(n,K)=2\left[
     T_3(n-U-q-2)-2T_3(n-U-2q-3)+T_3(n-U-3q-4)\right].                 \tag{2}
\]
To verify, write the clipped summand at \(J,b\) as \((J+b-U-q-1)_+-(J+b-U-2q-2)_+\) and take its two discrete sums. \(T_3\) is the twice summed positive part; all the lower-end terms at \(J=q+1\) vanish since \(U\ge q\). Scale by \(D_n\sim n^3/2\). With \(K/n\to\alpha\), the limiting fraction is
\[
 {2\over3}\left[(1/2-\alpha)_+^3
       -2(1/2-3\alpha/2)_+^3+(1/2-2\alpha)_+^3\right].
\]
This checks the earlier integral without using the same integration argument. It gives \(1/128\) at quarter cutoff and \(1/324\) at one-third, hence the claimed selected-construction survivor ceilings \(1237/1536\) and \(431/648\), respectively, within the admitted finite margins. The previous stronger independent equal-label quarter ceiling is not displaced.

## 5. Verification and scope

The [independent script](verify-opposite-cross-exact-detector.mjs) uses direct triangle counting, finite double sums, direct untransformed coefficient extraction and modular row elimination, not the earlier four-spinor witness generator. It checks both actual and separated coefficient matrices at two primes and checks the closed Toeplitz determinant separately; finite modular agreement supports, but is not a substitute for, the above characteristic-zero proof. The physical embedding here is the actual six-carrier invariant multiplicity for the specified cuts. It does not say which vectors participate in a low physical spectral band of the actual magnetic transfer.

The invariant presentation of [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/math/0505096), Clebsch–Gordan and binomial minors are established ingredients. The specific constrained block separation and exact detector rank just proved are a nontrivial extension in this branch; the literature inspected here is not sufficient for a priority claim. This is an internal reconstruction with a new algebraic proof and new fixtures, not independent external review. No change to the frozen manuscript, readiness B or the Yang–Mills gap claim. Next search for actual low-total residual directions modulo the genuinely projected 13 range or the four all-split triple ranges, rather than extremizing more columns in a detector now known to be saturated.
