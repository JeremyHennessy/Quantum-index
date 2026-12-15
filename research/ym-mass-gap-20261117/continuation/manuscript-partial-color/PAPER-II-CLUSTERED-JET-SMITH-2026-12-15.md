# Generic common-scale clustered jets: the exact integral collision factors in Paper II

December 15, 2026 UTC · Track B2, additive mathematical referee note · base 0a7220fe71eb03365846041007af0c15dc543e2b. The [eleven-cut manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md) and original frozen paper are unchanged. This supplies an independent exact divisibility diagnostic in genuine spinor charts, not a new eleven-cut rank range or a completion of the originality audit.

## 1. The one-center statement

Work over the DVR \(O=k(u_1,\ldots,u_b)[[t]]\), \(k\) of characteristic zero, with independent residual slopes \(u_i\), including in the singular limit. One may equivalently use a generic point of the common-scale one-parameter collision chart. Fix \(d+1\ge r_0+\cdots+r_b\) and \(r_0\ge r_i\ge1\). In the binary coefficient module \(O[X_0,X_1]_d\) consider the true length-\(r_i\) jets of the spinor directions \((1,0),(1,tu_1),\ldots,(1,tu_b)\): the \(i\)-th is the image of multiplication by \((X_1-tu_iX_0)^{d+1-r_i}\), with \(u_0=0\). Form the map of their direct sum onto the ordinary integral jet sum. There are \(r_0\) unit elementary factors. List the \(k_i=0,\ldots,r_i-1\) for \(i>0\) in nonincreasing order \(\kappa_1\ge\cdots\ge\kappa_M\), \(M=\sum_{i>0}r_i\). The remaining exponents of the true map are
\[
 e_j=r_0+j-1-\kappa_j,\quad 1\le j\le M.
\]
The free rank of the quotient is \(d+1-r_0-M\). In particular, although the merged directions give the saturated image, they do **not** describe integral membership in the original separated-image sum. The worst inverse factor is of order \(r_0+M-1\), because \(\kappa_M=0\); at least one split jet coefficient needs that order on some saturated input, by the Smith form. No identity between the ordinary original-image lattice and its reduction is used.

## 2. Independent determinantal proof

Divide out the fixed jet of \((1,0)\), whose columns are exactly the monomials with first index below \(r_0\). Use the remaining rows \(j=r_0,\ldots,d\). In block \(i>0\) the columns with index \(k=0,\ldots,r_i-1\) are represented by
\[
 X_0^k(X_1-tu_iX_0)^{d-k}.
\]
They are an integral basis of the jet: their degree-\((r_i-1)\) residual factors change triangularly from the standard monomials by an integral unipotent matrix. The remaining entries are
\[
 B_{j,(i,k)}=(-1)^{j-k}\binom{d-k}{j-k}u_i^{j-k}t^{j-k}.
\]
Every minor on fixed rows and columns has a *single* possible \(t\)-degree (sum of rows minus sum of column indices), independent of permutation. Thus the order of every \(h\)-minor is at least
\[
 v_h=hr_0+\tfrac12h(h-1)-\sum_{j=1}^h\kappa_j .
\]
Use the first \(h\) rows and choose the \(h\) largest derivative indices with ties broken by block, so selected columns in each block are a consecutive top suffix. Regard the coefficient of \(t^{v_h}\) as a polynomial in independent \(u_i\). Laplace expansion by the moving blocks assigns a subset of rows to each block. Choose the lexicographically largest exponent vector of \((u_1,\ldots,u_b)\): the first nonempty block must take the largest available consecutive set of rows of its size, uniquely, because its exponent is the row sum minus its fixed sum of selected indices. Repeat for the other blocks. Hence the coefficient of this monomial cannot cancel against a different assignment. Each square block uses consecutive rows and consecutive derivative indices \(k_*,\ldots,k_*+l-1\). After nonzero factorials and signs are removed, its scalar determinant is that of \(j^{\underline k}\). Factor \(j^{\underline{k_*}}\) from each row (nonzero since \(j\ge r_0>k\)); the rest is evaluation of monic polynomials of consecutive degrees on distinct rows. It is an ordinary nonzero Vandermonde. This proves the indicated leading coefficient is nonzero over the generic slope field. Determinantal divisors of a DVR then give the exponents \(v_h-v_{h-1}\). The argument does not rely on equality of the lengths or on a numerical precision threshold.

## 3. Application to the actual shared-leaf geometry

In the eleven-cut grade write \(s=q+1,A=s-\delta,B=s-\varepsilon\). Along a generic common-scale collision of \(a,b,c\), set \(c=(1,0)\), \(b=(1,tu_1)\), \(a=(1,tu_2)\); keep \(d\) on a distinct residue line. For each center the colliding lengths are \(s,s,A\), and the unaffected \(d\) jet has length \(B\). This is a coordinate choice in the original invariant multigrade. The saturated merged jet and the \(d\) jet have a direct integral sum by the [split differential collision lemma](PAPER-II-INTEGRAL-COLLISION-RECONSTRUCTION-2026-12-14.md); the hypotheses hold since \(2s+A+B\le n+1\). Thus adjoining \(d\) changes the free rank and the unit-factor count but no positive elementary divisor above. Here the list is explicitly
\[
 e=(1,3,\ldots,2\delta-1)\
   \mathbin{\Vert}\ (2\delta+3j-2,\;2\delta+3j-1)_{j=1}^{A},
\]
with the first list absent at \(\delta=0\). For example in degree \(n=8\), \(q=1\), it is \((1,2,4,5)\) at \(\delta=0\) and \((1,3,4)\) at \(\delta=1\). These are congruences of the actual coefficient quotient, not generic dimensions of the pair-cut spaces.

Let \(f=n+1-(2s+A+B)\). Factoring the whole eight-spoke ideal in the two centers gives, exactly over this DVR, the tensor product of the two one-center cokernels by ordinary right exactness. Thus the free rank is \(f^2\), there are \(2f\) copies of each single-factor congruence \(t^{e_i}\), and for each ordered pair \(i,j\) one congruence \(t^{\min(e_i,e_j)}\). A separated-jet decomposition clearing a common factor \(t^\alpha\) must still pay every residual congruence of length \((e-\alpha)_+\) in this quotient. In particular the unqualified recipe “merge the three jets, test the special fiber and lift” misses actual independent quantities. The \(r_0=r_1\), two-direction case gives precisely the earlier odd exponents in the [central ninth-cut descent](PAPER-II-NINTH-COLLISION-DESCENT-2026-12-13.md), by an independent reconstruction of their common origin.

**Limit of this review.** The new chart describes a *generic common-scale collision*, not all special slope values, unequal valuation directions, or simultaneous membership on every powered associated-prime chart. In particular it does not equate nearby valuations with a contraction of \(([ab]^p,[ac]^p)\) in the physical polynomial ring. Those high-codimension conditions and the already audited literal onset chain remain distinct. The result is integral rank data in the unreplaced spinor coefficients, not a new singlet low-energy estimate. Classical [Klein–Spreij on confluent Vandermonde and Hermite evaluation](https://staff.science.uva.nl/p.j.c.spreij/KleinSpreijSiam%282003%29.pdf#page=3) supplies the general interpolation setting, and direct-sum/tensor Smith consequences are standard. The claimed addition here is the particular generic valuation law with unequal osculation lengths and its actual shared-leaf specialization. This comparison does not certify scholarly priority; readiness B is unchanged.

[Independent verification](verify-paper-ii-clustered-jet-smith-2026-12-15.mjs): compute ranks of the original truncated coefficient map modulo \(t^m\) over a large test prime without using minors or a Smith algorithm. Also verify the literal-quarter exponents and contrast the residue-only rank with the true factors. This is an arithmetic check of the characteristic-zero derivation, not a substitute for it.
