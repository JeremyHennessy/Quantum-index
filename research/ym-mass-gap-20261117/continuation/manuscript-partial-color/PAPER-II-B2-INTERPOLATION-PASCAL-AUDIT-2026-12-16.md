# Paper II B.2: the powered-center interpolation, checked by Pascal inversion

Internal adversarial pass on [B.2 Appendix A.3](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md), reviewed base d2034d5e8c5bab3a603a13d112c20a06471c7dbc, exact manuscript blob 7d5d4033812a219807605436cb27b62b3f436a25. This provides a second analytic closure of the middle \(P_0\) step, not a replacement for finite certificates outside its row budget and not a publication or originality verdict.

## 1. Undo the actual output factorials before interpolation

Use the manuscript's symmetric derivative specialization \(B=s=q+1\) at \(d=b\), and all its original powers. In middle grade \(w\), write \(b_*=w+2A-p+1\), \(\ell=w+2A-r'_a\), and let \(x,y\) be the postderivative second exponents. They obey \(x+y=m-2s-2A+\ell\) with \(0\le x,y\le k_0=n-4s+\delta\). Put \(Z=x+s+A\), \(Y_*=m+\ell-Z\). For input \(i,j\) and deficits \(g,h\) with \(i+j+g+h=\ell\), the term has prederivative exponents \(U=Z-g,V=Y_*-h\), and binomial index \(k=U-i\), with \(m-k=V-j\). The center derivative coefficient, after multiplying by the output factorials, is
\[
 (-1)^k\binom m k U!\,(n-U)!\,V!\,(n-V)!.
\]
Dividing by the common nonzero row factor \((-1)^Z m!(n-Z)!(n-Y_*)!\) gives exactly \((-1)^{i+g}(U)_{\underline i}(V)_{\underline j}(n-Z+1)^{\overline g}(n-Y_*+1)^{\overline h}\). The two binomial moving factors are unchanged. At the admitted rows \(U,V\ge s>q\) and \(U,V\le n\); the normalizing factorials are legal across the whole interval, not just at generic \(Z\). Counting the actual integer \(x\)-interval gives \(\min(\ell+n-5q-3+2\delta,n-3q-3-\ell)\). Its first branch is never smaller than \(\ell+1\) under admission; the second gives exactly the existing threshold \(n\ge7q+2b_*+4\) at the top grade. At the one-row earlier threshold the known antisymmetric degree saving applies, and is not being asserted in the symmetric sector.

## 2. Replace the final sparse-root implication by an explicit invertible matrix

For \(u=i+j\) and fixed \(g,h\), put the \(i\)-dependent part in monic form \(Q_i\). Consecutive monic factors give \(Q_{i+1}/Q_i=(Z-g-i)/(Z-m-g-i-1)\). Induction by differences gives
\[
 \Delta^t Q_i=(m+1)^{\overline t}Q_i/(Z-m-g-i-1)_{\underline t}.
\]
When used at \(i=0\) in Newton's expansion through \(i\le u\), the expressions are the actual polynomial differences, so this rational identity makes no assumption of an invertible physical output node. Its leading term has degree \(u-t\). If all lower binomial moments vanish weight by weight, the coefficient of \(Z^{\ell-t}\) in \(F_\ell\) is therefore \((m+1)^{\overline t}[z^\ell](1+z)^{2A}S_t(z)\), with \(S_t(z)=\sum_{i,j}(-1)^{i+j}\binom{i}{t}c_{ij}z^{i+j}\). Absent \(\ell<t\) coefficients are automatically zero. The common sign \((-1)^u\) comes from converting the second-center factor to monic form and the first-center \((-1)^i\).

Set \(D=2A\), \(L=2q+1\), \(b=b_*\). Instead of using a count of possible residual monomials, invert the exact \(L\times L\) coefficient matrix \(C_{ij}=\binom D{b+i-j}\), \(0\le i,j<L\). It has determinant
\[
 \prod_{j=0}^{L-1}\frac{(D+j)!\,j!}{(b+j)!\,(D-b+j)!}>0\qquad(0\le b\le D).
\]
For an independent algebraic proof, contiguous Desnanot–Jacobi gives \(C_L(b)C_{L-2}(b)=C_{L-1}(b)^2-C_{L-1}(b-1)C_{L-1}(b+1)\) for these determinants. The ratio of the two shifted products to the square at size \(r=L-1\) is \(b(D-b)/[(b+r)(D-b+r)]\), by telescoping. The proposed ratio \(C_L(b)C_{L-2}(b)/C_{L-1}(b)^2\) is \((D+r)r/[(b+r)(D-b+r)]\) as required. Boundary matrices at \(b=0,D\) are triangular with unit diagonal, and the zero- and one-size cases initialize the identity. This determinant technology is classical (compare [Krattenthaler](https://www.mat.univie.ac.at/~slc/s/s42kratt.pdf)); the use here is to verify the precise physical coefficient window. The forced zero coefficients \(b,\ldots,b+2q\) now imply \(S_t=0\) with no sparse-root premise. Induct on \(t\). At each fixed \(u\), binomial moments separate the \(c_{ij}\) since the polynomials \(\binom i t\) span polynomials of degree through \(q\) on the consecutive \(i\)-interval. This does not create the necessary interpolation rows when they are absent.

## 3. Exhaust the tight boundary grades

Write \(n=8q+\zeta\). The analytic margins and failure of the full row condition require \(1\le b\le5-\zeta-4\delta\), \(q+\zeta\ge6-2\delta\), and \(q+\zeta<2b+4\). If \(\delta=0\), then \(\zeta=0,\ldots,4\); the possible \(q\)-interval is \([6-\zeta,2b+3-\zeta]\). The other analytic margin is automatic in this interval. Counts summed over \(b\) at each \(\zeta\) are \(20,12,6,2,0\). If \(\delta=1\), only \(\zeta=0,b=1,q=4,5\) occur. No larger \(\delta\) contributes. Thus the finite list is precisely 42 blocks. The output rows and all true input columns are counted separately below; no absent grade is silently extrapolated into the analytic range. Existing finite characteristic-zero lower-bound certificates still pay those blocks and the separate weighted onset cases.

[Exact replay](verify-paper-ii-b2-interpolation-pascal-2026-12-16.mjs) checked 415,284 assertions, including 197,638 literal term normalizations at sampled boundary center rows, independent Pascal determinant products and all 42 exceptional block grades (2,993 columns and 20,402 rows). It does not rerun all finite eliminations. This pass found no defect in the stated powered \(P_0\) interpolation; whole-proof adjudication and originality still remain open. Readiness B; no implication for spectral energies or the mass gap.
