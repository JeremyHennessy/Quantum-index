# Paper II: an exact growing ninth-cut rank from mixed leaf-collision torsion

December 13, 2026 UTC · Track B B2 · exact base 2bf81ce39542c6628493c39c4d389f28b58af234 · additive proof; no manuscript replacement or priority claim.

**Theorem.** On the six original equal \(SU(2)\) carriers, let \(q=\lfloor K/2\rfloor\ge1\). The center–center cut is disjoint from the original sum of all eight center–leaf cuts whenever
\[
 4n>17q+12 .
\]
In particular the **nine-cut rank is exactly \(9R_2-12J_2\)** throughout \(n\ge\lceil(14q+10)/3\rceil\), and also on the complete lines \(n=5q+1,\ q\ge2\), and \(n=5q,\ q\ge3\). The two extra small grades are handled below without asymptotic extrapolation. This is a statement about the original invariant subspaces, not only generic leaf fibers. In particular it turns the previously unresolved direct central test at \(n=16,q=3\) into an exact rank \(1650\).

The decisive new information is at **two simultaneous leaf collisions**. The surviving local module includes mixed tensor factors annihilated by a power of each collision coordinate. They disappear if one localizes at either single divisor, so the previous exact height-one analysis cannot substitute for this computation. Their original double collision conditions, followed by a reduction in the allowed center label when the leaf degrees shrink, prove the growing result.

## 1. Original central relation and local four-arm quotient

Put \(s=q+1,\ m=n-q\). Label the centers \(X,Y\) and the four leaves \(a,b,c,d\). Use the [pair-cut bracket-power identification](TWO-CENTER-CUT-COLLISION-DESCENT-2026-12-11.md): the actual soft pair is the invariant subspace divisible by its determinant to order \(m\). Let \(F\) lie in the intersection of the central cut and the sum of the eight arms. Write \(F=[XY]^m P\) with \(P\) invariant of multidegree \((q,q,n,n,n,n)\). Brackets are determinants in the indicated variables. Over the chart \(a=(1,0), b=(1,z), c=(0,1), d=(w,1)\), use the full ring \(R=\mathbb C[[z,w]]\), *not* the fraction field or a quotient by both variables. At a fixed center write \(V=\operatorname{Sym}^n R^2\) and \(A=\sum_{u=a,b,c,d}[Zu]^m\operatorname{Sym}^q R^2\). Every actual relation necessarily maps to zero in \((V/A)\otimes_R(V/A)\). This uses right exactness or the explicit universal quotient \(V^{\otimes2}/(A\otimes V+V\otimes A)\); it does not assume the converse for original gauge invariants.

Assume \(n\ge4q+3=4s-1\). Quotient by the fixed \(a,c\) arms, which removes \(Z_1\) exponents \(n-s+1,\ldots,n\) and \(0,\ldots,s-1\). The middle exponents are \(i=s,\ldots,n-s\). In these middle rows, index the \(b\) block by the power \(r_0=n-i=s+k\) of \(Z_0\), and the columns by \(h=s-1-j\), \(0\le j<s\). They come from \((Z_1-zZ_0)^{n-h}Z_0^h\), an invertible change of generators of \((Z_1-zZ_0)^m\operatorname{Sym}^q R^2\). The literal matrix is
\[
 M_{kj}=(-z)^{k+j+1}B_{kj},\qquad
 B_{kj}={n-s+1+j\choose k+j+1}.
\]
All leading square minors of \(B\) are nonzero: on the first \(l\) rows and columns, remove the row and column factorial factors to get \(r_0^{\underline h}\), then factor \(r_0^{\underline{s-l}}\) from the rows. The remaining columns are polynomials of consecutive degrees \(l-1,\ldots,0\) on distinct nodes. Hence \(B=L U\) by ordinary elimination without row swaps, \(L\) unit lower trapezoidal and \(U\) upper invertible. With \(x=-z\), the exact polynomial matrix factorization is
\[
 M=\widetilde L(x)\operatorname{diag}(x^{2j+1})\widetilde U(x),\qquad
 \widetilde L_{kj}=x^{k-j}L_{kj},\qquad
 \widetilde U_{jh}=x^{h-j}U_{jh}
\]
on their respective triangular supports; their other entries are zero. The right matrix is unimodular over \(R\). The normalized primitive columns \(\widetilde L_j\) reduce individually at \(z=0\) to the monomial row with exponent \(i=n-s-j\) of \(Z_1\). The \(d\) block is the reflection with \(w\), now near the **low** end \(i=s+j\). This high-versus-low orientation is essential for the stronger estimate.

Together the two divided column systems and the unchanged central middle monomials form a basis over \(R\): their specialization at \((0,0)\) is a permutation of the full middle monomial basis, so their determinant is a unit. The exact one-center quotient is therefore
\[
 V/A\simeq
 \bigoplus_{j=0}^{s-1} R/(w^{2j+1})\
 \oplus R^{n+1-4s}\
 \oplus\bigoplus_{j=0}^{s-1}R/(z^{2j+1}),
 \tag{1}
\]
where the exponent \(2j+1\) sits on row \(s+j\) or \(n-s-j\), respectively. In the tensor quotient each coordinate has ideal equal to the **sum** of its two row ideals, because \(R/I\otimes_R R/J=R/(I+J)\); a free row has ideal zero. Thus opposite torsion rows give the literal mixed-coordinate ideal \((z^{2j+1},w^{2l+1})\). These summands, including their constant coefficient after the relevant divisions, vanish upon localization at either height-one divisor; discarding them is not a valid gluing argument.

## 2. The double Taylor strip, retaining both torsion variables

Let \(\mathcal D=\prod_{u<v\text{ leaves}}[uv]\). Suppose we already know \(P\) is divisible by \(\mathcal D^a\), allowing \(a=0\) at the start. Write the residual leaf degree \(h=n-3a\). If \(h<0\) there is nothing left. More generally the residual invariant with centers \(q,q\) has an additional factor \([XY]^{q-g}\), where \(g=\min(q,2h)\). One justification is Clebsch–Gordan: the four leaves have maximum highest weight \(4h\), and the center-pair summands \(V_{2g},V_{2g-2},\ldots\) are precisely those divisible by this bracket power. Equivalently every bracket monomial uses at most \(4h\) center-to-leaf incidences out of \(2q\) total center incidences, forcing at least \(q-2h\) center brackets. Thus
\[
 F=\mathcal D^a [XY]^{n-g} Q,\qquad
 \deg Q=(g,g,h,h,h,h).
\]
This factor does not discard any physical label or replace the original arm exponent \(m\). It is forced by the degrees in the original invariant.

In the double chart \(\mathcal D^a=z^a w^a u(z,w)\) with \(u\) a unit, which can be removed from the necessary tensor equation. By the equal degrees of the four residual leaves, the diagonal \(SL_2\) action gives
\[
 Q_{r,t}=[z^r w^t]Q
 \ \text{supported on center exponents }i_X+i_Y=g-r+t.
 \tag{2}
\]
In particular it is zero for \(|r-t|>g\). Let \(M=n-2s-g\), put \(c_r=\min(s,\lceil(a+r)/2\rceil)\) and \(c_t=\min(s,\lceil(a+t)/2\rceil)\). At bidegree \((a+r,a+t)\) a row retaining nonzero coefficient constraints comes from
\[
 I=[s+c_t,\ n-s-c_r].
\]
Indeed a low-end \(w\)-row remains constrained when \(a+t<2j+1\), and a high-end \(z\)-row when \(a+r<2j+1\); the free rows are always constrained. For any pair \(i,H-i\in I\), \(H=n-r+t\), the coefficient of \(z^{a+r}w^{a+t}\) is forbidden by its tensor coordinate ideal (neither of the generating powers divides the monomial). If all smaller Taylor coefficients of \(Q\) with componentwise indices \((r',t')\le(r,t)\) vanish, the \(R\)-linear basis change in (1) contributes here only its constant term. Thus the forbidden coefficient gives a literal coefficient zero of \([XY]^{n-g}Q_{r,t}\) at \((i,H-i)\). No higher term of the change of basis, nor a negative Laurent order, enters.

The interval for these \(i\) has exactly
\[
 n-2s-2c_{\min(r,t)}+1-|r-t|
\]
positions whenever the right side is positive. To see this, if \(t\ge r\), then \(0\le c_t-c_r\le t-r\); the first and last positions are \(H-(n-s-c_r)\) and \(n-s-c_r\). If \(r\ge t\), exchange the ends. The first \(g+1-|r-t|\) positions form a square minor whenever \(2c_{\min(r,t)}\le M\). Its entries, up to row and column signs, are consecutive binomial coefficients
\[
 \left({n-g\choose s+c_{\min(r,t)}+i-j}\right)_{0\le i,j<g+1-|r-t|}.
\]
The starting index is between \(0\) and \(n-g\). This determinant is strictly positive by the nonintersecting-path argument (parallel paths give one family), or the positive consecutive binomial determinant formula. Thus the forbidden rows kill *all* of \(Q_{r,t}\).

When \(M\ge2s\), induct on total Taylor degree to kill every coefficient, giving \(F=0\). Otherwise put \(A_*=2\lfloor M/2\rfloor\). If \(a\le A_*\), the same proof kills the whole strip \(\min(r,t)\le A_*-a\). That strip is downwards closed in the indices required for the induction. Coefficients outside the torus support (2) are zero at the outset. This is not merely its intersection with a square of bounded \((r,t)\): the row count uses the **minimum**. Consequently all coefficients with small \(r\) vanish for every \(t\), and vice versa. Hence \(Q\) is divisible by \(z^{A_*-a+1}\) in the chart. The chart covers a dense open of the original simple divisor \([ab]=0\) after allowing generic distinct \(a,c\) and homogeneous scaling. Thus it gives the same order along the entire prime bracket. Repeating the pairing for each of the six distinct leaf determinants and using unique factorization proves
\[
  \mathcal D^{A_*+1}\ \text{divides}\ P .
 \tag{3}
\]
Localized separate-divisor data did not give this strip; the two-variable quotient supplied the missing rows.

## 3. Close the growing central range and the two complete boundary lines

Start with \(a=0,g=q\), and \(a_0=2\lfloor(n-3s+1)/2\rfloor+1\) when the first step does not already saturate. In particular \(a_0\ge n-3s+1\). If \(4n>17s-5=17q+12\), then with \(a=a_0\) either \(h<0\) or
\[
 2h\le18s-4n-6<s-1=q .
\]
In the latter case \(g=2(n-3a)\) and \(M=6a-n-2s\). Until saturation, (3) updates the exponent by
\[
 a_{\mathrm{new}}=6a-n-2s+\mathbf1_{\{n\ {\rm even}\}} .
\]
It increases by at least one: \(5a-n-2s\ge4n-17s+5>0\) at the first update, and this only improves. At each additional update either the leaf degree turns negative, the \(M\ge2s\) argument closes the strip entirely, or the same strict improvement applies. An increasing integer \(a\) cannot remain \(\le n/3\) indefinitely. Thus \(P=0\) over the stated range. The explicit degree-and-parity recurrence is also valid below that sufficient inequality where it happens to terminate; where it sticks, no conclusion or actual counterexample is asserted.

From the [growing eight-cut theorem](PAPER-II-HIGHER-CENTER-JET-RANGE-2026-12-13.md), the eight arms have exact rank \(8R_2-12J_2\) at \(n\ge\lceil(14q+10)/3\rceil\); those \(n\) satisfy the central theorem's strict inequality. The central space has dimension \(R_2\) and intersects their sum trivially, giving the claimed rank, with
\[
 R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2,\qquad
 J_2=(q+1)^2+q(q+1)(2q+1)/3.
\]
On \(n=5q+1\), the inequality covers \(q\ge3\); the exact prior original \(n=11,q=2\) minor covers the endpoint. On \(n=5q\), it covers \(q\ge5\); for \(n=20,q=4\), already \(a_0=7>20/3\); for \(n=15,q=3\), \(a_0=5\) gives \(h=0\), \(g=0\), \(M=7\) and the next forced exponent is 7, also impossible. The eight-arm base on both lines is already independently recorded in the preceding theorem. This is a growing original nine-cut result, not extrapolation from the 26 finite grades. For example \(n=16,q=3\) first forces \(a_0=5\), then \(h=1,\ g=2,\ M=6\) pushes \(a\) to 7. The exact prior eight-arm rank \(1408\) plus \(R_2=242\) yields \(1650\).

## 4. Verification and limits

The [reproducible fixture](verify-paper-ii-growing-ninth-cut.mjs) checks literal moving bracket coefficients, both row orientations, regular two-variable basis specialization, independent monomial-ideal row enumeration, positive exact integer binomial minors, and the degree/parity recurrence including a below-scope parameter where the test remains stuck. At the newly settled \((16,3)\) grade a second finite check uses the six actual reduced noncrossing columns after the first discriminant power 5 and exact center factor. It evaluates both tensor coordinate changes through the first jets in each of \(z,w\), and obtains rank 6 on 36 literal forbidden Taylor rows modulo 65521. This independently checks the last exclusion within the rigorously reduced rational input; it is not an unrestricted numerical rank computation. These checks supplement, not replace, the proof. No original rank defect is claimed where the recurrence stops.

The [earlier ninth-cut calculation](PAPER-II-NINTH-COLLISION-DESCENT-2026-12-13.md) is fixed: it established the first common discriminant and the separate prime operations, and explicitly did not assume codimension-two gluing. [Howard–Millson–Snowden–Vakil's noncrossing basis, Theorem 2.5](https://millsonhomepage.math.umd.edu/preprints/hmsvfinalversion.pdf#page=11) and the [Gessel–Viennot path determinant](https://doi.org/10.1016/0001-8708(85)90121-5) supply established bracket and minor tools. The [Iarrobino's earlier work](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/310B3B09C05CD35FCC58D04D1FDBB110/S0010437X97099995a.pdf/inverse_system_of_a_symbolic_power_iii_thin_algebras_and_fat_points.pdf#page=1) relates powers and fat-point postulation over a field; its Theorem I deals with generic-position failure for a symbolic power, not this given two-divisor tensor coordinate or the original invariant nine-cut rank. These are scoped comparisons, not an exhaustive priority search or a claim of literature novelty.

The separate leaf–leaf chord and full all-cut problem remain open. The bound does not control physical energy, the Yang–Mills inverse moment or mass gap. It is an additive manuscript companion, pending independent mathematical referee and originality review, with the frozen manuscript and readiness B unchanged.
