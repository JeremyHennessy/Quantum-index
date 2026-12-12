# Internal hostile review: the unequal leaf chord survives a larger polar budget

December 12, 2026 UTC · Track B / Paper II · base 928e33359889f30c6b3fe6ad028bcf73af16e644. Additive theorem/referee packet, not external peer review or a scientific-priority verdict. The frozen paper stays unchanged.

**Result.** The original unequal leaf-chord proof's delicate return to actual invariant polynomials passes an independent reconstruction. In fact replace its polar requirement
\[
 h_*\le\min(s_{Xc},s_{Yc})\quad\hbox{or}\quad
 h_*\le\min(s_{Xd},s_{Yd})
\]
by the strictly weaker sufficient condition
\[
 \boxed{\ h_*\le \min\{s_{Xc}+s_{Xd},\,s_{Yc}+s_{Yd}\}\ }. \tag{P}
\]
All of the [original theorem's other assumptions](UNEQUAL-TWO-CENTER-LEAF-CHORD-2026-12-12.md#statement) remain. Both endpoint tests and both separated strips are untouched. The exact ninth and optional tenth increments are unchanged in the larger regime. The new input is a valuation bound for an **external projection** across the merged \(cd\) collision, not regularity of the individually lifted opposing corners.

## 1. Statement and dependency ledger

Use six labels \(D_X,D_Y,d_a,d_b,d_c,d_d\) with even total, real or complex characteristic zero, and actual invariant range \(U_{ij}\) given by divisibility by \([ij]^{m_{ij}}\). The inclusive label cutoff has \(m_{ij}=\max(0,\lceil(d_i+d_j-K_{ij})/2\rceil)\), with range zero above the smaller degree; only the original allowed active spoke and chord powers enter this statement. Let \(S\) be the sum of eight spokes, \(L=U_{ab}\), and \(p_a=d_a-m_{ab},p_b=d_b-m_{ab}\), \(k_*=p_a+p_b\). Put
\[
 T(k)=\tfrac12(D_X+D_Y+k+d_d-d_c),\qquad
 h(k)=\tfrac12(D_X+D_Y+k-d_c-d_d),\qquad h_*=h(k_*).
\]
Keep the original hypotheses: nonnegative star excess and the strict disjunctive moving-leaf degree margin at each leaf; at each ordered deletion step \(i\) one of \(N_X\ge p_i+s_{Xi}\) and \(N_Y\ge p_i+s_{Xi}+s_{Yi}\) together, or its center exchange; and \(s_{Xc}+s_{Yc}-2<T(k_*)-k_*\), \(m_{Xd}+m_{Yd}>T(k_*)\). Under (P) we have in the **original invariant multidegree**
\[
 S\cap L=\sum_{Z=X,Y;\ i=c,d}(U_{Zi}\cap L).
\]
The rank of the four terms is their dimension sum minus the two opposite triple-intersection dimensions, not an arbitrary inclusion–exclusion identity. Adding \(C=U_{XY}\) still uses the same [independently reviewed unit-minor split](TWO-CENTER-ASYMMETRIC-DESCENT-INTERNAL-REVIEW-2026-12-12.md#4-exact-central-cut-also-across-a-qualified-chord-divisor) keeping \(a,b\) together, and then adds \(\dim C-\dim(C\cap L)\).

| Obligation | Internal verdict |
|---|---|
| Ordered deletion with original slot degrees | Pass, using injectivity on the actual weight after the first full raise. |
| Opposing-corner separation before descent | Pass under both original strict inequalities; two different extremal quantities need \(k_*\). |
| Regularity at the internal prime \([cd]\) | Pass, with new condition (P), by a paid projected pole order. The individual opposite pieces need not descend. |
| Regularity at own and other external collision primes | Pass under original strict leaf disjunction and merged-minor hypotheses; true polynomial rows/columns, not coordinates obtained after division. |
| From apparent field span to actual invariant chord | Pass via height-one regularity, cancellation/reassignment, and non-torsion after division. |
| General rank outside the inequalities; uniform frame; external novelty; physical energies | Not established. |

## 2. The confluent block pays actual pole order

Work at the generic \([cd]\) prime of the leaf polynomial ring, a DVR with uniformizer \(\delta\), after a unit frame change taking \(c=e_0,d=(1,\delta)\). Use arbitrary center degree \(D\) and lengths \(s=s_c>0,t=s_d>0\), \(s+t\le D+1\). Write \(e_r=T^r L^{D-r}\) in center coordinates, with \(L=[cZ]\) and \(T=Z_0\) after the frame change. The fixed cluster of length \(s\) is spanned by \(e_0,\ldots,e_{s-1}\). The moving cluster of length \(t\) can be spanned by \(T^j(L+\delta T)^{D-j}\), \(0\le j<t\), with the sign of \(\delta\) absorbed in a unit. Subtracting the first \(s\) terms using the fixed cluster leaves coefficients
\[
 \binom{D-j}{r-j}\delta^{r-j},\qquad r\ge s.
\]
For \(s\le r<s+t\), the untwisted numerical block \(B_{rj}=\binom{D-j}{r-j}\) is invertible: multiply rows and columns by the nonzero factorial units to obtain \(r^{\underline{j}}\), evaluated at those \(t\) consecutive distinct integers. The zero cases \(r<j\) are respected by the falling factorial. For an index \(i\) between \(s\) and \(s+t-1\), combine these stripped columns with coefficients \(\delta^{j-i}(B^{-1})_{ji}\). Directly checking the coefficient in each row gives a **regular** merged vector
\[
 g_i=e_i+\sum_{r\ge s+t} b_{ri}\delta^{r-i}e_r .
\]
The apparently negative powers in the combination are harmless: every row that could have a negative power vanishes exactly, and every surviving tail power is positive. The other \(g_i=e_i\) for \(0\le i<s\). They span the saturated merger because their pivot block is the identity, their generic span is the two original clusters, and their quotient in the full module is free over the DVR.

The two disjoint outer families have unit minors with the merger by apolarity at the three distinct residual leaves and the old full star dimension inequality. Thus an unaffected outer projector \(E\) exists over that DVR and annihilates the actual saturated merger; extend it integrally on a complement by its unit minor. It follows **for each vector**, not just its reduced value at the prime, that
\[
 \operatorname{ord}_{\delta} E(e_r)\ \ge\ \max(s+t-r,0).
\tag{2}
\]
For \(r<s\) the value is in fact zero. Equation (2) is the useful stronger conclusion: the projected monomial \(e_r\) can gain several powers of the collision parameter, not only have its residue killed. An alternative extension of \(E\) off the star gives the same regularity assertion. This does not extend the pointwise pole bound of the unprojected corner.

## 3. Independent reconstruction of the two distinct descent steps

First divide a true invariant \(F\in S\cap L\) by \([ab]^{m_{ab}}\) in the polynomial ring. Over the field of leaf coefficients, the division is multiplication by a nonzero scalar, so sum membership initially survives there only. For \(i=a,b\) the fixed derivative product in each center is independent of \(u_i\), its kernel is the fixed-family sum by apolarity, and it leaves leaf degree \(p_i\). The remaining two directional raises annihilate the result by the original sum condition. The \(s\)th power of the ordinary slot-mixing raising operator is injective at weight \(p-N\) when \(N-p\ge s\) (on each finite-dimensional \(\mathfrak{sl}_2\) string). Correctly debit the raised leaf degree before the second map. The original ordered hypotheses make that product injective, so the remaining active \(i\) families are unnecessary. Repeat once for the second endpoint after dropping the first. This produces membership in the generic internal sum, not yet any integral equality.

Decompose the residual \(a,b\) slots into the genuine \(V_k\) summands, with integral parity \(k\equiv p_a+p_b\pmod2\), \(0\le k\le k_*\), using fixed equivariant polynomial projections. In the \(c=e_0,d=e_1\) chart the torus equation is \(x+y+w=T(k)\), \(0\le w\le k\). The two corner supports, \(Xc\) or \(Yd\) and \(Xd\) or \(Yc\), are disjoint: own-center pairs are disjoint by the star dimensions. The double-\(c\) corner would require \(x+y\le s_{Xc}+s_{Yc}-2<T(k)-k\), and double-\(d\) would require \(x+y\ge m_{Xd}+m_{Yd}>T(k)\). The first lower bound decreases and the second upper bound increases with \(k\), so both extremal inequalities at \(k_*\) suffice. Split the actual residual chart polynomial into its two opposite supported pieces. Its independently checked lift substitutes \(([Zd],[cZ])\) for each spinor, with factor \([cd]^{-h(k)}\): the determinant character of the invariant is \((D_X+D_Y+k+d_c+d_d)/2\) and there are \(D_X+D_Y+k\) inverse-frame coordinates. This gives the stated exponent with either sign and preserves each leaf's degree.

At the \([cd]\) prime, expand the lifted numerator in transverse exponents \(r_X,r_Y,r_z\). A term has the factor \(\delta^{r_X+r_Y+r_z-h(k)}\) before applying any projection, because \([Zd]=\delta Z_0-Z_1\) and \([cZ]=Z_1\) in that local frame. The unaffected external \(X\) projection increases the valuation by at least \(\max(s_{Xc}+s_{Xd}-r_X,0)\) by (2); its projected order is therefore at least \(s_{Xc}+s_{Xd}+r_Y+r_z-h(k)\ge0\) under (P). The \(Y\) bound is identical with centers exchanged. No assumption that each low transverse term belongs to a single unmerged family is necessary. This pays both projected corners separately in both external directions; it is **not** a pole cancellation between numerators of opposite sign. Fixed equivariant splitting/reassembly of the genuine residual \(a,b\) slots creates no \([cd]\) poles, and multiplication by \([ab]^{m_{ab}}\) is a unit at this separate prime.

For the final physical reassignment, start with genuine polynomial rows and columns of \(F=\sum_i R_i+\sum_j C_j\) in the eight original spokes. Over the field, an external \(X_i\) row takes values in the full opposite star: quotient by that full \(Y\)-star and use distinctness of the \(X\) families and the reduced internal span. Similarly for external \(Y_i\) columns. At equal external indices the two actual terms cancel, so the prior strict divided-column test applied **before** any rational extraction kills their common diagonal. For a mixed external-to-internal cell use the following explicit prime-by-prime choices.

1. At a collision of its own two indices, extract from the genuine row using the merged opposite projector, then use the killed diagonal.
2. At a collision of the internal index with the other external leaf, the external projection in the first center is unaffected. Applied to \(F\), it lands in only the two true internal families of the second center, distinct at this prime; project there and subtract the regular projected original internal column.
3. At \(cd\), apply the unaffected external projection to each of the two supported corners. The corner \(Xc+Yd\) then lies solely in \(Yd\), and the other solely in \(Yc\); both are regular by (2) and (P). This permits reading the required internal component **without** using a singular internal projector on arbitrary coefficients. Subtract the regular external projection of the actual original internal column. The mirror argument treats internal-to-external cells.
4. For two distinct external indices the row and negative column agree in their common cell, so choose the unaffected extraction unless their own indices collide; that case is covered by the merged projector and killed diagonal. No other height-one prime can have a pole, since the star matrices then have a unit minor.

The leaf ring is normal, so the field cells with these integral localizations are polynomial. Their brackets are primitive and retain the powers there; their prescribed homogeneous degrees and equivariance follow from unique field coordinates on each star. Move the mixed cells to their internal spokes; the external-only parts cancel. We now have actual membership in the polynomial ideal generated by the four internal brackets. That ideal is extended from the ring without \(a,b\), so its quotient is a free module over the \(a,b\) polynomial ring (take a vector-space basis of the quotient on the other variables), and multiplication by \([ab]^{m_{ab}}\) is injective there. Dividing \(F\) by that chord therefore preserves **polynomial** internal-ideal membership. Invariant averaging of each summand in the actual multidegree gives the claimed intersection. This last torsion step cannot be replaced by a generic rank test.

## 4. Evidence, a local sharpness control, and limits

[Independent arithmetic fixture](verify-unequal-leaf-chord-merged-pole-referee.mjs) enumerates the residual \(\mathrm{SL}_2\) standard bracket tableaux after subtracting each prescribed bracket power. Products have the original multidegree. It evaluates the actual polynomials at two independent finite-field point sets and combines the lower ranks with characteristic-zero upper dimension counts. The previous fixture used fusion coefficients rather than these bracket evaluations. Classical tableau straightening and leading-term independence, or an exact triangle count, supply the dimensions; the mod-prime evaluations alone are only lower bounds.

| Labels \((D_X,D_Y,d_a,d_b,d_c,d_d)\) | Old polar ceiling / \(h_*\) / new ceiling | Actual ranks: spokes / with chord / with center | Scope |
|---|---:|---:|---|
| \(11,10,10,12,11,12\) | 2 / 2 / 3 | 325 / 435 / 482 | Prior opposed-endpoint-order control reproduced |
| \(7,8,8,8,7,8\) | 1 / 2 / 3 | 107 / 151 / 162 | New strict extension |
| \(8,7,7,10,8,8\) | 1 / 2 / 2 | 126 / 182 / 193 | New inclusive equality boundary |
| \(7,9,9,10,8,7\) | 1 / 3 / 2 | 122 / 184 / 199 | Individual exact fixture outside the sufficient gate |

The fixture gives the actual eight lengths and the chord/center powers. For the last row the upper bound still follows from **inclusion** of the four disjoint-spoke intersections in \(S\cap L\) and their exact dimension by the existing two-leaf star argument on the reduced degrees. The center split still applies separately. The two modular lower counts meet this upper in that one grade, so it is a precise demonstration that (P) is sufficient and not necessary. It does not give an outside-gate extension in general.

At the local level there is a sharp obstruction to merely increasing the universal valuation in (2). With \(s=t=1,D\ge3\), the normalized \(g_1=((L+\delta T)^D-L^D)/(D\delta)\) has residual \(e_2\) coefficient \((D-1)\delta/2\). The class of \(e_1\) in the merger quotient has exactly order one. Multiplying by \(\delta^{1-3}\) then gives a pole of order one. This is a counterexample to an unconditional extra valuation power, **not** a physical counterexample to the entire intersection beyond the new gate. The fixture checked 446 confluent matrices and 15,392 pivot/remainder entries as arithmetic corroboration as well as this exact one-short family. The open possibility outside (P) is cancellation or geometric restriction of actual projected coefficients, not arbitrary additional generic valuation.

Credit classical apolarity ([Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10)) and standard invariant coordinates/relations ([Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3230#page=3)). [Speyer, Theorems 1.1–1.2](https://content.algebraicgeometry.nl/2014-1/2014-1-002.pdf#page=2) gives flat extensions and boundary Schubert fibers for osculating flags on stable rational curves, not this fixed original six-slot multidegree, coefficient-wise pole budget and invariant reassignment. The individual confluent determinant and jet saturation are prior methods. The internal nontrivial extension is the quantitative projected pole bound applied to the stated simultaneous chord range; scientific priority is unresolved. No new claim about physical low energies, stochastic screening or the Yang–Mills mass gap, and no manuscript-readiness promotion.
