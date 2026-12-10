# The complete even-label zero-cut overlap: alternating angles and the Jacobi test

December 10 UTC · Track B additive theorem · base 8dd4f9a515cd66be940875d9df726209d6f012e7.

**Result.** Let the six \(\mathrm{SU}(2)\) carriers have equal even highest weight \(n\), let \(P\) be the union span of all fifteen zero-pair ranges and \(T\) the span of all zero-color complementary triples. In the alternating class \(n\equiv2\pmod4,\ n\ge6\), the two squared principal-angle cosines, each with multiplicity five, are
\[
\begin{aligned}
c_H&=\frac{6(1-2d\kappa)}{(d-4)(d-3)},\\
c_R&=\frac{12}{(d+3)(d-2)}+\frac{12d\kappa}{(d+3)(d-4)},\qquad d=n+1 .
\end{aligned}
\]
Here \(H=[2,1^4]\), \(R=[2,2,2]\) label permutation types, and \(\kappa=\{\begin{smallmatrix}j&j&j\\j&j&j\end{smallmatrix}\}\) for \(j=n/2\) with the intrinsic orientation below. At \(n=6\) the values are \(1,1/25\); at \(n=10\) they are \(45/728,463/3822\). For all alternating \(n\ge10\) both lie strictly between zero and one. The [symmetric formulas](SYMMETRIC-ZERO-CUT-PRINCIPAL-ANGLES-2026-12-10.md) plus the elementary \(n=0,2\) cases give all equal even labels at \(K=0\). This resolves the overlap geometry, not physical energy or the positive-cutoff problem.

## 1. Retain the full pair union and both triple types

Work in the real orthogonal form of the spin module \(V=V_n\) and complexify at the end. Let \(t\) be the real unit alternating cubic invariant. The columns of \(T\) are the ten cosets of \(X=t_{123}t_{456}\), with their induced orientation signs. By the [previous alternating theorem, §2](ZERO-CUT-HOOK-DOUBLE-FORM-2026-12-10.md#2-what-the-triple-module-can-lose), the two multiplicity-one triple types occur with component norms
\[
w_H=\frac{d-3}{2d},\qquad w_R=\frac{d+3}{2d}.
\]
Here both are positive for \(d\ge7\). Because the pair projection commutes with the permutation action, \(\Pi_T\Pi_P|_T\) is scalar on each, with \(c_\lambda=\|\Pi_PX_\lambda\|^2/w_\lambda\). This last compression is a Hilbert-space overlap; it is not an evolving Wilson operator.

Write \(P=M\oplus P_{\mathrm{harm}}\). The matching space \(M\) has the fifteen independent full metric matchings; \(P_{\mathrm{harm}}\) is the synthesis of all fifteen insertions of the four-leg invariant subspace orthogonal to its three metric matchings. For a selected edge \(e\), its four-leg singlet space has only the \([4],[2,2],[1^4]\) types: each double transposition acts as identity, since in the two-pair coupling the two intermediate spins are equal and their exchange signs cancel. The nonoverlapping four-leg type branches stay orthogonal under the synthesis Gram \(I+(C_6-I-C_4)/d\) from the [alternating theorem, §1](ZERO-CUT-HOOK-DOUBLE-FORM-2026-12-10.md#1-the-pair-modes-an-exact-central-element-gram-comparison). Here \(C_k\) is the transposition sum. The positivity argument there applies for \(d\ge7\).

Pieri leaves only the \([1^4]\) residual type for \(H\) and only \([2,2]\) for \(R\). Their contents are \(c(H)=-9,\ c(R)=-3,\ c([1^4])=-6,\ c([2,2])=0\). Hence the total frame \(S=\sum_e\Pi_e\) on the harmonic parts of both types has the **same** eigenvalue \(g=(d-4)/d\). There is no \(H\) in \(M\). More explicitly, the metric-matching module is \([6]\oplus[4,2]\oplus[2,2,2]\): the sums of the three matchings through each edge are exactly the local \([4]\) contributions and span \(\operatorname{im} D^*\). This image consists of \([6]\) and \([4,2]\) by the edge-incidence eigenvalues in the symmetric companion (respectively 9 and 4; the \([5,1]\) eigenvalue is zero). The quotient is generated only by the local \([2,2]\) contributions. Ordinary horizontal two-strip induction from \([2,2]\) has possible shapes \([4,2],[3,2,1],[2,2,2]\), with dimensions 9, 16, and 5. The quotient has dimension five, so it must be \([2,2,2]\). Equivalently this is the six-label case of the even-row decomposition for the matching permutation module. In the matching incidence matrix \(D\) with \(\mathsf{D}_{e,m}=1\) when \(e\in m\), this last type is in \(\ker D\) since the edge module has no such type.

Let \(B\) insert the fifteen normalized matching columns. Contracting cups gives the normalized matching Gram, calculated also in the symmetric companion;
\[
 B^*B=(1-d^{-2})I+(d^{-1}-d^{-2})(D^*D-3I)+d^{-2}J.
\]
Thus it equals \((d-1)(d-2)/d^2\) on \(R\). For a local edge the three matching vectors have diagonal \(1\), off-diagonal \(1/d\). Invert their Gram and sum over the edges; on \(R\), \(D\) vanishes and \(S|_{M\cap R}=s_M=3(d-2)/d\). Only the six fully crossing matchings have nonzero overlap with \(X\), and in each case its absolute value is \(d^{-3/2}\). This follows directly from contracting two copies of \(t\), up to the permutation sign of one copy. It gives
\[
m=\|\Pi_M X_R\|^2=\frac{6}{d(d-1)(d-2)}.
\]

## 2. Resolve the two projections

In a real orthonormal basis form \(Z_{ab,cd}=\sum_i t_{iab}t_{icd}\), with \(\|Z\|^2=1/d\) by the one-leg marginal. Set \(\kappa=\langle Z_{ab,cd},Z_{ac,bd}\rangle\) intrinsically. This is the equilateral Wigner coefficient by the tetrahedral sum of four unit cubic tensors in [DLMF §34.4, (34.4.1)](https://dlmf.nist.gov/34.4.E1). For the vertex orders of that formula, assign the first cubic to \((a,b,i)\), the second to \((a,c,j')\), the third to \((e,b,j')\), and the fourth to \((e,c,i)\), where \(e\) is the fourth external index (called \(d\) in \(Z\), not the dimension). Matching the intrinsic orders reverses the third and fourth vertices; the two odd signs cancel. The invariant metric on contracted spin-basis indices has \((-1)^{j-m}\) pairing \(m\) with \(-m\), exactly as in the tetrahedral sum. This leads to the same sign for even and odd \(j\) with the stated definition; the formula may also be read using the intrinsic contraction alone.

Each internal edge of \(X\) contracts to zero. Each of its nine crossing edges yields \(Z/\sqrt d\), up to slot signs. The four-slot alternating component of \(Z\) is
\[
Z_{\rm alt}=\frac{Z_{ab,cd}-Z_{ac,bd}+Z_{ad,bc}}{3},
\qquad
\|Z_{\rm alt}\|^2=\frac{1/d-2\kappa}{3}.
\]
The signs follow from the two pair antisymmetries and symmetric interchange of the pairs; the three coset representatives can be chosen as the identity and the two indicated interchanges. Since this branch of the pair frame sees only \(H\) among the two triple types, its total expectation is \(a=9\|Z_{\rm alt}\|^2/d\). All pair projections together give \(9/d^2\). Consequently
\[
 w_H c_H=a/g,\qquad
 w_R c_R=m+\frac{9/d^2-a-s_Mm}{g}.
\]
Simplification gives the asserted coefficients, and \(1-w_Hc_H-w_Rc_R=(d-5)(d-3)(d+2)/[d(d-4)(d-2)]\), the earlier [double-form total](ZERO-CUT-HOOK-DOUBLE-FORM-2026-12-10.md#3-exact-perpendicular-weight-by-double-exterior-contraction). Agreement with the total alone would not certify the split into two scalars. Both unsigned squared overlaps are computed against the full pair union, not by summing overlaps with individual tests.

## 3. Strict angles, exceptional labels, and scaling

The one-leg identity gives \(|\kappa|\le1/d\); the explicit formulas then imply both values are strictly below \(1\) for \(d\ge11\): the upper bounds are \(18/[(d-4)(d-3)]\) and \(12/[(d+3)(d-2)]+12/[(d+3)(d-4)]\). The matching term gives \(c_R>0\). To show \(c_H>0\), define the nonzero skew bracket by \(\langle[x,y],z\rangle=t(x,y,z)\). The Jacobiator paired with a fourth vector is \(3Z_{\rm alt}\): expand into the three pairings using the alternating metric. If \(Z_{\rm alt}=0\), this gives a metric Lie algebra with zero center (the center is group invariant, and the irreducible bracket is nonzero). Every skew derivation is then inner: orthogonally subtract its projection onto \(\mathrm{ad}(V)\) in \(\mathfrak{so}(V)\). The remaining skew derivation \(D_0\) normalizes \(\mathrm{ad}(V)\) and is orthogonal to it, so invariance of the trace product makes \([D_0,\mathrm{ad}(V)]\) also orthogonal to it. Hence \(\mathrm{ad}_{D_0x}=0\) for all \(x\) and \(D_0=0\). The nontrivial \(\mathfrak{su}(2)\) action would therefore be realized by a three-dimensional invariant subspace of \(V\) (the inner lifts of its infinitesimal action, equivariant under the connected group). Irreducibility forces \(d=3\), contradicting \(d\ge7\).

The exception \(d=7\) with \(c_H=1\) agrees with the already established five-dimensional intersection; its other squared cosine \(1/25\) matches the prior \(24/25\) residual. At \(n=2\), the full matching span already equals the entire 15-dimensional six-leg invariant space, by matching independence and the known dimension formula. The signed triple Gram eigenvalues \(1-3/d,1+3/d\) then give five nonzero triple directions, all in \(P\). At \(n=0\) both spaces are the same single line. These exceptions are not obtained by continuing the displayed denominators.

For a regular Euclidean tetrahedron, [Roberts, Theorem 1, p. 23](https://msp.org/gt/1999/3-1/gt-v3-n1-p02-p.pdf#page=2) bounds the equilateral coefficient by \(O(d^{-3/2})\): choose six base labels \(2\), scale them by \(j\), and use \(d=2j+1\). In the alternating class this yields \(d^2c_H\to6,\ d^2c_R\to12\). Substitution into the existing symmetric formulas gives \(d^2c_{[6]}\to18\) and \(d^2c_{[4,2]}\to8\). This establishes an asymptotic cross-projection norm of order \(d^{-1}\) at zero cutoff, with the stated parity-resolved constants for its square. Unlike the low-label exceptions, it says nothing about a linear cutoff \(K\sim \alpha n\).

## 4. Independent-input checks, prior work, and limitations

- The [exact fixture](verify-alternating-zero-cut-principal-angles.mjs) works in the independent spinor-bracket realization, without the metric/harmonic frame diagonalization. It constructs all actual pair columns and both source components using the transposition action, then uses exact fraction-free elimination of the pair Gram to obtain the two full projections at \(n=6,10\). It checks the signed tetrahedral input against the separate [Racah factorial sum, (34.4.2)](https://dlmf.nist.gov/34.4.E2) through \(n=22\) in the alternating class. 969,755 exact assertions passed; the \(n=14,18,22\) fixtures check the contraction input, the formula, and the total, not another full Gram solution. These are internal checks, not a separate referee.
- [Lehrer–Zhang, Theorem 4.8](https://arxiv.org/pdf/1207.5889#page=21) and [Collins–Matsumoto, Theorem 3.1](https://arxiv.org/pdf/0903.5143#page=7) cover ordinary orthogonal matchings and their Gram spectrum. Those results give the metric contribution, not the \(SU(2)\)-invariant one-cup harmonic contribution. [Labbi, Corollary 3.6](https://arxiv.org/pdf/math/0404081#page=11) gives the orthogonal primitive split for double forms used earlier to obtain only the sum; it does not itself resolve the two actual permutation-angle scalars. DLMF and Roberts supply the classical tetrahedral value and asymptotic, not the full pair/triple projection. The substantive candidate here is the resolution of the entire overlap from these inputs, including the Jacobi obstruction to a zero hook overlap. It is a nontrivial extension of these comparisons, not confirmed scientific originality.
- No edit to the frozen manuscript. Readiness B is unchanged. The weighted normalized stress-trace obstruction, positive-cutoff full-family rank, physical spectral gaps and the Yang–Mills mass gap are unchanged.
