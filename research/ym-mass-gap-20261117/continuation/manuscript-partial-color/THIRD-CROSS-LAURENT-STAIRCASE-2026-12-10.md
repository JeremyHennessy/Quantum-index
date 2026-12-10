# A third cross cut pays a new mixed-rank increment in the actual SU(2) hard quotient

2026-12-10 UTC · Track B · equal highest weights, characteristic zero, additive research only. The [verified two-cut calculation](OPPOSITE-CROSS-FULL-HARD-RANK-INTERNAL-REVIEW-2026-12-10.md) leaves a genuine hard deficit at certain spectator grades. A third soft cross cut fills part of that deficit by producing new negative powers in the same quotient. The lift to two spectator families survives one joint elimination, and gives a **sixteen-cut lower rank**, not an exact sixteen- or all-cut rank. At the quarter cutoff the certified survivor limsup drops from \(393/512\) to \(775/1024\). The frozen manuscript is unchanged.

## 1. Keep the same actual hard projection

Use the existing notation and scope: six equal highest weights n≥29; inclusive K≥0 satisfying either \(K\le\lfloor9n/29\rfloor\) or \(n-3K\ge4\); \(q=\lfloor K/2\rfloor\), \(k=K-((K-n)\bmod2)\), \(U=(n+k)/2\), \(R=n-U-1\), \(m=n-q\). Fix spin \(J\in[q+1,n-q-1]\) on spectator 45 and \(d=n+q-J\). Use the actual hard projection on \(j_{01}\ge U+1,\ j_{23}\ge n-q\). Its chart is \(\mathbb C[x,y]/(x^{R+1},y^{q+1})\) with \(x=(t_0-t_1)/(t_3-t_1)\), \(y=(t_2-t_3)/(t_3-t_1)\). The prior Cartan leading coefficient proof makes the jet kernel exactly the actual discarded matched sum; triangles still constrain the image, which need not fill this formal rectangle. We do not replace the physical projection by a bigger Hilbert space.

The two old cross pairs are 02 and 13. After the joint transformation
\[
 (x,y)=(X/(1-Y),Y/(1-Y)),\qquad \text{multiply by }(1-Y)^d,
\]
their full images at grade \(Y^b\) are \((1-X)^m P_q\) and \((1-X)^{d-b-q}P_q\), respectively, with \(P_q\) the degree-at-most-q polynomials in X. Here each image is the sum of its whole grade blocks. For the third soft pair 03 factor bracket power \([03]^m=(D-v)^m\) in the original affine differences \(v=t_0-t_1,\ w=t_2-t_3,\ D=t_3-t_1\), ignoring a fixed orientation sign. The complement difference \(D'=t_2-t_1=D+w\) avoids both low sites 0 and 3. In coordinates \(v,w,D'\) the degree caps at those sites are exactly the separate exponents \(a,b\le q\); every \(v^aw^b(D')^{d-a-b}\) also obeys the other two caps \(n\), since \(d-b,d-a\le n\). The exponent of \(D'\) is positive because \(d\ge2q+1\). Thus the *full* 03 jet image before this change is spanned by
\[
       (1-x)^m x^a y^b(1+y)^{d-a-b},\qquad 0\le a,b\le q.
\]
After the change, the factor is \((1-X-Y)^m\) times \(X^aY^b(1-Y)^{-m}\). The unit factor \((1-Y)^{-m}\) is triangular on the truncated Y-polynomials and leaves the span of the rectangular \(X^aY^b\) unchanged. Set \(u=1-X\) and divide all three images by the common unit \(u^m\) in the jet ring. The old two images at Y-grade b become \(P_q\) and \(u^{-h_b}P_q\), with \(h_b=J-q+b\); the third is
\[
        (1-Y/u)^m \operatorname{span}\{u^aY^b:0\le a,b\le q\}.
\]

## 2. A negative-power staircase which the two old cuts cannot absorb

Before truncating X, expansion of a 03 column \(u^aY^j(1-Y/u)^m\) preserves the Laurent total degree \(t=a+j\). For fixed integer \(0\le t<q\), take third-cut columns \(j=0,\ldots,t\) (so \(a=t-j\)). Every Y-grade \(b\le t\) has coefficient proportional to \(u^{t-b}\) and can be canceled by the genuine 02 range \(P_q\) at that grade. At negative-power grades \(b=t+1,\ldots,q\) the remaining coefficient has magnitude \(\binom m{b-j}\) times \(u^{t-b}\), with separate row/column signs.

Set \(k_t=\min(t+1,q-t)\). For the first \(k_t\) negative grades and the last \(k_t\) input columns, the selected matrix is, up to signs, \(\binom m{k_t+i-j'}\), \(0\le i,j'<k_t\). It has nonzero determinant in characteristic zero for \(m\ge k_t\), by the [binomial minor already proved in the two-cut calculation](OPPOSITE-CROSS-FULL-HARD-RANK-2026-12-10.md#3-the-two-complete-soft-ranges-in-a-single-coordinate-change), or the classical [Gessel–Viennot binomial determinant](https://sites.math.washington.edu/~billey/classes/561.fall.2019/past.articles/Gessel.Viennot.1985.pdf#page=8). Solve for any unit vector on those grades. This gives an actual 03-plus-02 combination with leading term precisely \(u^{t-b}Y^b\) for every \(t+1\le b\le \min(q,2t+1)\), and only higher Y terms afterwards. We do not assume those higher terms vanish.

At a fixed b the possible \(t\) range from \(\lceil (b-1)/2\rceil\) to \(b-1\); consequently the new leading exponents are
\[
              -1,-2,\ldots,-r_b,\qquad
              r_b=\lfloor(b+1)/2\rfloor .
\]
The old grade spans use exponents \([0,q]\) and \([-h_b,q-h_b]\); here \(h_b\ge b+1>r_b\). The number of new distinct exponents outside these old intervals is exactly \(\min(r_b,(h_b-q-1)_+)\). For any finite set of distinct integer exponents, their \(u^e=(1-X)^e\) truncated series have rank equal to the smaller of the number of exponents and \(R+1\): the first appropriate derivatives at X=0 give consecutive falling factorials in e, with nonzero Vandermonde determinant. This includes negative e and the exact integer endpoints. If \(h_b\le q+1\), the number of new exponents is zero. Otherwise the old two intervals are disjoint with total size \(2(q+1)\), so the additional available rank is exactly bounded below by
\[
      G_b=\min\!\left\{r_b,\ (J-2q+b-1)_+,\ (R-2q-1)_+\right\}.    \tag{1}
\]
This statement is a lower bound on the **full third-cut increment**. It is sharp for the displayed leading-exponent test only; we do not claim that all third-source columns are in that test. Select \(G_b\) of the new representatives whose leading grade is independent modulo the two old blocks. Modulo the sum of the old homogeneous Y-blocks, any relation among these representatives would first have a nonzero minimum-grade term. The selected independent vectors at that grade rule it out. This is a single simultaneous use of all the grade pivots without taking unrelated quotient ranks.

There is also an **exact three-cut rank in explicitly wide, high-spectator grades**. Before truncation in X, work in Laurent polynomials in u with \(Y^{q+1}=0\) and quotient the 03 image by 02. If the preserved total degree \(t\ge q\), every surviving \(u^{t-b}\) stays in \([0,q]\) (because \(b\ge j\), and \(t-j\le q\)). Such columns contribute nothing. If \(t<q\), the negative-power outputs at fixed t occupy at most \(q-t\) rows and there are only \(t+1\) input columns. Therefore the entire third family adds **at most** \(\sum_{t=0}^{q-1}\min(t+1,q-t)=\sum_{b=0}^q r_b\) before X truncation. Neither further truncation nor quotienting also by 13 can increase the increment. When \(R-2q-1\ge\lfloor(q+1)/2\rfloor\) and \(J\ge 2q+1\), (1) attains every \(r_b\), so the exact projected three-cut increment equals \(\sum_b r_b\). Outside that subregime the recorded \(G_b\) test is only a lower certificate.

## 3. Add both new crosses without reusing spectator directions

Use the verified elimination order for the former fourteen-cut bound. The enlarged spectator family 01 with its single soft cross 24 is eliminated first, using both original-width hard thresholds \(n-q\). The ordinary spectator J of each remaining family is strictly below \(n-q\), so all their new columns stay invisible there. Next in the two ordinary families 45 and 23 use the asymmetric hard pair thresholds, with the relaxed threshold \(U+1\) only on the already cleared 01 side. The other ordinary family is invisible on the untouched threshold \(n-q\) side. The original nine-cut space is invisible in every projection, exactly as previously proved.

For family 45 use 13, 02, and **03**. For family 23 relabel \((0,1,2,3)\mapsto(0,1,4,5)\) to use 15, 04, and **05**. These are two distinct additional cuts. Formula (1) counts a complement to the **full two-cut image in that same projection**, not a complement to each separately, so it can be added to the preceding fourteen-cut certificate. Thus the new lower addition is exactly the stated certificate value
\[
 \Delta R^{\rm cert}_{16\mid14}=
  2\sum_{J=q+1}^{n-q-1}\sum_{b=0}^{q}G_b
   =2\sum_{b=0}^{q}\left(t_b(n-3q+b-2)-\frac{t_b(t_b-1)}2\right),
 \quad t_b=\min(r_b,(R-2q-1)_+).
\]
For the finite sum, \(J-2q+b-1\) first becomes positive at a value of J in or above the bottom of the allowed range, and its maximum is \(n-3q+b-2\ge t_b\) because \(q\le n/6,\ n\ge29\). This explains both the positive ramp and the plateau without any ignored edge case. At \(n=40,K=10\) this adds **468** directions to the lower certificate; at \(n=29,K=9\) the addition is zero, as it must be on the saturated rectangle. Nothing here asserts that the physical surviving states have low transfer energies.

## 4. Leading survivor ceilings and scope

Let \(K/n\to\alpha\in(0,1/3]\) in the allowed finite regimes. Put \(z=\alpha/2\), \(D=(1-3\alpha)/2\), and \(t(x)=\min(x/2,D)\). Dividing by \(D_n=((n+1)^3+(n+1))/2\), the incremental rank fraction is
\[
   \Delta_{16}(\alpha)
     =4\int_0^z \left[t(x)(1-3z+x)-t(x)^2/2\right]dx .
\]
This is the Riemann limit of the exact finite sum, including both ordinary families. For \(\alpha\le 2/7\) the spare-row cap does not bind and the expression is \(z^2-\frac52 z^3\). At the quarter cutoff it equals \(11/1024\), giving the stronger equal-label all-cut **survivor limsup ceiling** \(393/512-11/1024=775/1024=75.68359375\%\). At the one-third cutoff the gain vanishes in the leading fraction and the previous \(43/72\) ceiling is not upgraded. No lower bound on the exact survivor fraction is changed. A following proof could test the other genuine cross pair 12 and its relabeling against this new simultaneous construction, not assume its addition.

The ambient bracket ring and full 9j recoupling precedents were explicitly reviewed in the [two-cut referee report](OPPOSITE-CROSS-FULL-HARD-RANK-INTERNAL-REVIEW-2026-12-10.md). Here the contribution relative to the recorded project is an inhomogeneous projected filtration using a *third* actual soft range and two compatible families; monomial powers, binomial minors and interpolation themselves are established. Priority remains unresolved and manuscript readiness B. Independent new proof review is still required. This is finite representation theory, not a physical energy estimate or Yang–Mills solution.

[Reproducible checks](verify-third-cross-laurent-staircase.mjs) contain 12 direct SU(2) coupling matrices in two prime fields with 65,160 entries, 714 hard-row orthogonality checks, 3,128 nonzero binomial pivots and 5,854,907 finite grade checks. In the wide/high case (40,10,22) the certified exact projection rises from 72 to 81 in a 90-dimensional physical hard space; in the narrow case (31,9,19) direct overlap shows 50 to 54, agreeing with the lower certificate there. No finite numerical agreement is used to infer exactness outside the proven wide/high subregime.
