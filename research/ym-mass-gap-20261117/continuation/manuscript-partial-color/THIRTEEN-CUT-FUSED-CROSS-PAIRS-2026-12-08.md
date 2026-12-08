# Both first-vertex crossing pairs join the eleven-cut quotient

December 8, 2026 UTC · Track B additive · characteristic zero. The [eleven-range estimate](ELEVEN-CUT-TWO-DIAGONAL-QUOTIENT-2026-12-08.md) excluded all six pairs in I, pair 23 and the four triples in I from the full shifted image F. The [first crossing-cut estimate](CROSS-PAIR-TRIPLE-DIAGONAL-QUOTIENT-2026-12-08.md) paid 02 jointly with the high-23 kernel and 45, but did not combine it with the other I pairs. Here one joint argument includes **both** 02 and 03 in addition to all eleven earlier cuts. This is not the sum of separate rank certificates. It still cannot include 12 along with 02: by construction F is contained in \(\mathcal P_{02}+\mathcal P_{12}\).

## 1. Both crossing cuts have the same actual high-23 cap

Use \(m=20q,\ h=q/10,\ n=32m,\ p=28m,\ R_0=2m+q+2h,\ L_0=19m+q-h,\ I=\{0,1,4,5\}\) and \(J=\{2,3\}\), on the stated \(q\) progression. The \(\mathcal P_{ij}\) denote the actual powers \([ij]^p\) in the six-carrier degree-n invariant Hilbert space; these are character-cut ranges, not sums of operators. For the high-23 projection retain types \(s=2n-2r,\ 0\le r\le R_0\), as before.

The actual r-coordinate of the uniform J projection is the r-th transvectant of the spinors 2 and 3 followed by diagonal evaluation at \(u\), up to a nonzero scalar. Indeed \(\partial_{2,0}\partial_{3,1}-\partial_{2,1}\partial_{3,0}\) is equivariant; its r-th power followed by evaluation is nonzero on \(z_{20}^n z_{30}^{n-r}z_{31}^r\), and \(V_{2n-2r}\) has multiplicity one in \(V_n\otimes V_n\). Each term differentiates at most r times with respect to slot 2 and at most r times with respect to slot 3, so any \([02]^p\) or \([03]^p\) factor leaves \([0u]^{p-r}\) in the resulting fused coordinate. No entrywise sign, operator norm estimate or semiclassical truncation is used.

Fix \(u\) at infinity and use the characteristic-zero highest-weight chart on the four I spinors, with ternary variables \(A=t_0-t_5,\ B=t_1-t_5,\ C=t_4-t_5\), homogeneous degree \(d=(4n-s)/2=n+r\). A fused form divisible by \([0u]^{p-r}\) has
\[
\deg_A\le K_r=n-p+r,
\]
because the other homogeneous factor of spinor 0 is used to at least that bracket order. Conversely that degree cap gives exactly that divisibility on the fused homogeneous covariant: at \(u=\infty\) the bracket is the missing homogeneous spinor-0 coordinate, so the statement follows term by term; simultaneous equivariance transports it to every nonzero \(u\), hence to the full polynomial. Affine translation \(t_0\mapsto A+t_5\) leaves its degree unchanged. Call the enlarged capped space \(Q_r\). Both actual crossing images are **contained** in \(Q_r\); equality with either image is neither assumed nor necessary.

## 2. Joint dual jet separation modulo the cap

Suppose \(F\) has a representation in the proposed sum of 13 ranges. Subtract its actual \(\mathcal P_{45}\) summand and write \(F'\) for the difference. Because 45 and 23 are disjoint, each high r component of \(F'\) still has factor \(C^{L_0}\) (the original common factor of F and the stronger \([45]^p\) factor of the subtracted summand are both preserved by projection). The four I triples and \(\mathcal P_{23}\) vanish in the high projection: a soft triple and the remaining I carrier couple only up to \(n+K<s\), and the soft 23 band is below the high one. Each of the other five I pair ranges lies in its enlarged ternary bracket-power space \(\ell_i^p S_{d-p}\). Thus the high component belongs to
\[
W_r\cap \left(Q_r+\sum_{i=1}^{5}\ell_i^p S_{d-p}\right),
\qquad W_r=C^{L_0}S_{d-L_0}.
\]
Here \(K=8m\) is the original soft cutoff, distinct from \(K_r\).

In the differential pairing the annihilator of \(Q_r\) consists exactly of dual polynomials divisible by \(a^{K_r+1}\), where \((a,b,c)\) is dual to \((A,B,C)\). The five dual pair points lie on the same two 014 and 015 triangle lines avoiding the dual point of C, as in the eleven-cut proof. Set \(\rho=d-p+1\). The product \(G\) of those two line equations each to exponent \(\rho\) is a unit at \(C\), and any multiple is orthogonal to all five enlarged powers, by their vanishing-jet criterion. For any desired Taylor jet at \(C\) divisible by \(a^{K_r+1}\) to order \(d-L_0\), use \(a^{K_r+1}G\) times a homogeneous interpolant. In the chart \(c=1\), invert the unit \(G\) through total degree \(d-L_0-(K_r+1)\); homogenization requires degree at least this, and
\[
d-(K_r+1)-2\rho\ \ge\ d-L_0-(K_r+1),
\quad
L_0\ge 2\rho .
\]
The last bound holds throughout the retained band; if the required jet degree is negative, \(W_r\) already satisfies the cap. These annihilators realize every coefficient test on \(W_r\) with \(A\)-degree above \(K_r\). Therefore the displayed intersection lies in \(Q_r\). This step separates the joint **five I ranges and both cross images** without presuming the outside spans disjoint.

## 3. The fat triple ideal preserves the entire shifted image

The inverse of the r-th J coordinate, up to nonzero scalar, is multiplication by \([23]^r\) after symmetric polarization in the fused J variable into two degree \(n-r\) variables. One may take the coefficient of \(\lambda^{n-r}\mu^{n-r}\) in the fused form at \(\lambda z_2+\mu z_3\), divided by the binomial coefficient with upper index (2(n-r)) and lower index (n-r). Every allocation of the already proved factor \([0u]^{p-r}\) contributes \(p-r\) factors from the pair \([02],[03]\) by binomial expansion. Thus the reconstructed high component of \(F'\) belongs to the p-th power of the triple-diagonal ideal, since \([23]^r\) pays the remaining r factors. The low complement belongs to \([23]^{R_0+1}\). This does not identify \(Q_r\) with an actual cross range, and it does not demand that actual \(\mathcal P_{02}\) and \(\mathcal P_{03}\) commute.

Use the [same local chart](CROSS-PAIR-TRIPLE-DIAGONAL-QUOTIENT-2026-12-08.md): \(t_1=\infty,t_2=0,t_5=1,t_0=z,t_3=\xi,t_4=(1+\xi V)/(1+V)\). The triple ideal is \((z,\xi)\), and the disjoint 45 diagonal is \(V=0\) up to a unit. Adding back the original 45 summand, membership in the proposed 13-range sum forces
\[
F\in(\xi^{R_0+1},\ (z,\xi)^p,\ V^p).
\]
Extract the common \(V^{L_0}\) using the coordinate monomial colon identity. The lower tail still vanishes in the quotient since it is divisible by \(z^p\). The upper tail, after removing the unit \((z-1)^{7m-q}\), is \((z-\xi)^{16m}Q\) with the same polynomial \(Q\) obtained in the first cross-pair argument. Each \(Q\) term has total degree in \(z,\xi\) at most \(B_0+2h=5m+2q+2h\): the factor \(z^{B_0-i'-v'}(z-\xi)^{i'}(z-1)^{v'}\) has total degree \(B_0\) or less and the residual has \(\xi\) degree at most \(2h\). Thus the whole product has combined degree at most \(21m+2q+2h<p\). The fat triple quotient deletes no term of this product after taking the other two coordinate caps. Its \(\xi,V\) bounds before monic multiplication remain the earlier \(R_0,\ 2m+3h<p-L_0\). Multiplication by the monic \((z-\xi)^{16m}\) over the truncated coefficient ring stays injective. It follows that \(Q=0\) as a full polynomial, not just on the coincidence locus. The prior two-tail jet constraint then kills the lower rational contribution: after multiplying \((U+ZW)^{2h}\), its degree is at most \(q+2h\) and its order at the origin at least \(q+h+1+2h\). Thus \(F=0\).

## 4. A rank consequence for the next added pair

Write \(B_{13}\) for the thirteen-range span just paid. Since the actual 02 range is already in \(B_{13}\) and the graph construction gives \(F\subset\mathcal P_{02}+\mathcal P_{12}\), the quotient map embeds \(F\) into \((B_{13}+\mathcal P_{12})/B_{13}\). Thus adding pair 12 to this particular joint span contributes at least \(\dim F\) independent directions, even though 12 itself **cannot** be added to the zero-intersection theorem. The [shifted-family separation argument](SHIFTED-COUPLED-FAMILY-SEPARATION-2026-12-07.md) supplies at least \(\lfloor2m/(2h+1)\rfloor+1\) separated blocks, each with a conservative \(79q^3/1000\) admitted independent directions using the earlier reviewed within-family bound. Therefore the rank increment has a positive cubic lower bound on the stated progression. It is not a new complete 25-cut rank or a justification to add unrelated prior lower bounds.

The result is one true characteristic-zero intersection for all **13** actual ranges. It relies on the original high-band chart, monomial and differential pairing identities, and the exact spinor polarization, not a separate optimizer on each pair. The transvectant and polarization operations are classical; see [Olver, Classical Invariant Theory, Chapter 5, pp. 86 and 96](https://www.cambridge.org/core/books/abs/classical-invariant-theory/transvectants/F2AEF478F284CE3C389DF7AC2BC4BB14). The bracket-power pairing is the classical inverse-system theorem, [Harbourne–Schenck–Seceleanu, Theorem 2.1.1, p. 2](https://arxiv.org/pdf/1008.2377#page=2). Those results provide the operators and the inverse-system dictionary; they do not themselves assert this mixed capped quotient or its quantitative rank increment. A direct implication from the more specialized six-point literature has not been ruled out. Neither the remaining twelve ranges, the moving complete-rank limit, nor originality are established. In particular the known joint 02+12 span contains F, and dropping the original vanishing condition would admit a one-slot soft \([02]^p\) multiple. Both negative controls still apply. This work counts representations; it asserts nothing about physical transfer energies. Frozen manuscript and readiness B unchanged; separate mathematical referee pending.

[Exact fixture](verify-thirteen-cut-fused-cross-pairs.mjs) checks 1,200 growing margins, 1,638 nonzero transvectants and 4,284 low coefficients, 20,328 polarization terms, 6,370 dual jet budgets and 7,259 total-degree boundary cases.
