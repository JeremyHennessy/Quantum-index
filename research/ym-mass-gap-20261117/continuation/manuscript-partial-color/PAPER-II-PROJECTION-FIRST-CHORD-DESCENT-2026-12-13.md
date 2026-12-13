# Paper II: polynomial chord descent without separated corner strips

December 13, 2026 UTC · Track B B2 · exact reviewed base 2953ea6388e722433da4d230d7df63206ca598db · additive internal reconstruction and extension. Frozen paper and readiness B unchanged.

**Result.** In the unequal six-carrier SU(2) two-center problem, the two strict inequalities separating equally oriented corner strips are **not needed** for the original-space leaf-chord theorem. The existing leafwise degree gates and the projected pole budget suffice once generic elimination has been paid. The proof assigns the monomials in a different order for each external projection, so no common disjoint split into opposite corners is required. This gives a new infinite unequal family: for each even \(D\ge14\), degrees \((D,D,D,D,8,D)\), identical center jet lengths \((1,1,D-5,1)\), and chord power \(D-1\), the eight-spoke rank is \((15D^2-6D-216)/4\), and the chord adds exactly **12**. Every member violates at least one former separation inequality. A separate first-residue calculation identifies the exact obstruction to paying an extra pole order monomial by monomial. No new central-cut assertion, all-25-cut rank, frame, physical energy or gap follows.

## 1. State the descent separately from the field test

Use six original degrees \(D_X,D_Y,d_a,d_b,d_c,d_d\) with even sum. Over \(\mathbb C\) realize the invariant \(I\subset\bigotimes V_d\) by multihomogeneous spinor polynomials \(V_d=\operatorname{Sym}^d\mathbb C^2\). A permitted pair cut \(U_e\) is the divisible subspace \([ij]^{m_{ij}}\mid F\), with the original bracket power and no optional localization in its definition. This follows by multiplicity-free two-slot fusion with indices at least \(m_{ij}\). For \(Z=X,Y\) set
\[
 s_{Zi}=D_Z+1-m_{Zi},\quad
 e_Z=D_Z+1-\sum_{i=a,b,c,d}s_{Zi},\quad
 S_Z=s_{Zc}+s_{Zd}.
\]
Let \(S\) be the sum of the eight spokes and \(L=U_{ab}\), chord power \(m=m_{ab}>0\). Write \(p_i=d_i-m\) for \(i=a,b\), \(k_*=p_a+p_b\), and \(\mathfrak h_*=(D_X+D_Y+k_*-d_c-d_d)/2\). Assume active powers, \(e_Z\ge0\), the original strict leafwise disjunction, and the same merged-pole bound:
\[
 \text{each }i:\quad e_X>d_i-m_{Yi}\quad\hbox{or}\quad e_Y>d_i-m_{Xi};
 \qquad \mathfrak h_*\le\min(S_X,S_Y).                         \tag{1}
\]
Let \(\mathbb K\) be the fraction field of the leaf coefficient ring. Put \(B_{Zi}=[Zi]^{m_{Zi}}\operatorname{Sym}^{s_{Zi}-1}(Z)\) over \(\mathbb K\), and let \(S_{\rm int}\) use only the four \(c,d\) spokes. For **any** \(F\in S\cap L\) for which \(K=F/[ab]^m\) lies generically in the internal sum, the conclusion is the actual polynomial \(F\in S_{\rm int}\cap L\). Thus, whenever the generic removal holds on all of \(S\cap L\),
\[
                 S\cap L=\sum_{Z=X,Y;\ i=c,d}(U_{Zi}\cap L).  \tag{2}
\]
\(S_{\rm int}\) on the left of the local implication uses genuine invariants; on the field premise it means the literal span in the full center binary coefficient spaces.

The old ordered endpoint tests remain sufficient for that premise: when eliminating active leaf \(i\), apply in both centers the derivatives \(E^s\) belonging to the other active leaves, leaving degree \(N_Z=D_Z-\sum_{j\ne i,\ {\rm active}}s_{Zj}\) in \(Z\) and \(p_i\) in the moving leaf. The fixed-products' kernel is the fixed-family sum by duality and coprimality. Then the two surviving moving actions must give zero when composed. The test in order \(X,Y\) is \(N_X-p_i\ge s_{Xi}\), \(N_Y-p_i-s_{Xi}\ge s_{Yi}\); every finite \(\mathfrak{sl}_2\) weight string through the source weight survives for that many raises. Reverse the centers if needed, and then eliminate the other endpoint. The previously proved joint equal-label tests can also supply the premise without these sufficient ordered tests. **No change to their hypotheses is being made.**

## 2. The one-center integral estimate and its exact first obstruction

At the height-one prime \([cd]\) work in the DVR with a unit frame such that the two binary forms are \(L_0\) and \(L_0+\delta T_0\). Here \(L_0\) is a linear form, not the cut space \(L\). With binary degree \(D_Z\), jet lengths \(s=s_{Zc}\), \(t=s_{Zd}\), and \(S'=s+t\), let \(e_r=T_0^r L_0^{D_Z-r}\). The fixed family consists of \(e_0,\ldots,e_{s-1}\). Moving columns \(T_0^j(L_0+\delta T_0)^{D_Z-j}\) give coefficients \(\binom{D_Z-j}{r-j}\delta^{r-j}\); remove the first \(s\) rows by the fixed family. At rows \(s,\ldots,s+t-1\) the remaining numerical block is invertible because row and column scalings turn it into falling factorials of \(r\) (degree \(j\), distinct consecutive nodes). After rescaling by the corresponding powers of \(\delta\) this gives normalized integral merger vectors
\[
       g_i=e_i+\sum_{r\ge S'} b_{ri}\delta^{r-i}e_r
       \quad(s\le i<S'),\qquad g_i=e_i\quad (i<s).
\]
The negative powers in intermediate elimination vanish at the pivot rows exactly, and every surviving tail exponent is positive. The merger is saturated by its identity pivot, and reduces to the length-\(S'\) family at the coincident point. It is split with the two remaining distinct families by apolar independence and \(e_Z\ge0\). Any integral outer projector \(E_Z\) onto either external family exists by a unit minor and kills the saturated merger. This yields
\[
 \operatorname{ord}_\delta E_Z(e_r)\ge\max(S'-r,0).
 \tag{3}
\]
For \(r<s\) it is zero exactly. This is the known projected valuation from [the merged-pole review, §2](UNEQUAL-LEAF-CHORD-MERGED-POLE-REFEREE-2026-12-12.md#2-the-confluent-block-pays-actual-pole-order), rederived here with its required DVR scope.

There is an additional exact sanity test on the quotient by the saturated merger. If \(S'\le D_Z\), the \(e_{S'}\) coefficient of the unscaled lifted chart monomial \((L_0+\delta T_0)^iL_0^{D_Z-i}\), **after** quotient reduction, is exactly
\[
 \delta^{S'}\,\frac{1}{S'!}
 \prod_{\ell=0}^{s-1}(i-\ell)
 \prod_{\ell=D_Z-t+1}^{D_Z}(i-\ell).                           \tag{4}
\]
Indeed after cancelling the pivot rows, division of that coefficient by \(\delta^{S'}\) gives \(\binom{i}{S'}-\sum_{r=s}^{S'-1}b_{S'r}\binom{i}{r}\), degree \(S'\) with leading \(1/S'!\). Its zeros on the \(s\) low and \(t\) high indices are exact: the corresponding monomials lie in the fixed or moving family, respectively. The roots are distinct and exhaust its degree. Every middle monomial therefore gives exactly this leading order, not just a lower bound; the actual coordinate \([Zd]^i[cZ]^{D_Z-i}\) contributes an irrelevant sign and units. This is a quotient statement, not a claim that a specific external projector sees the leading vector, or that a lone Laurent chart monomial is an original polynomial. In particular an improvement past the pole budget must use correlations among allowed actual coefficients, not a universal extra monomial power.

## 3. New step: choose the order of chart assignment after choosing the projector

The internal field sum is defined with coefficients depending on \(c,d\) only. Its linear equations hold coefficientwise in the genuine remaining \(a,b\) variables. Split \(V_{p_a}\otimes V_{p_b}\) by fixed equivariant polynomial maps into the genuine \(V_k\) summands, \(k\equiv k_*\!\pmod2\), \(k\le k_*\). Keep the resulting spinor \(z\) until reconstruction. Over the distinct oriented frame \(c=(1,0),d=(0,1)\), a nonzero coefficient has \(X_0,Y_0,z_0\) powers \(i,j,w\) satisfying
\[
 i+j+w=\tfrac12(D_X+D_Y+k+d_d-d_c),\qquad 0\le w\le k .
\]
The internal span is monomial in this frame: every monomial belongs to at least one of the four internal strips. Within one center, its two strips (exponent \(\le s_{Zc}-1\), or \(\ge m_{Zd}\)) are disjoint, since \(s_{Zc}+s_{Zd}\le D_Z+1\). There can be intersections between strips in different centers. We do **not** prohibit these.

To bound an outer projection in \(X\), assign **every** monomial in either internal \(X\) strip to one \(X\)-part. Split only the remaining monomials by the two disjoint \(Y\) strips. This gives parts \(P_X,P_{Yc},P_{Yd}\) in the chart. Lift each part using \(([Zd],[cZ])\) for each spinor coordinate pair \(Z=X,Y,z\), with determinant factor \([cd]^{-\mathfrak h(k)}\), \(\mathfrak h(k)=(D_X+D_Y+k-d_c-d_d)/2\). For justification, the inverse frame uses one \([cd]^{-1}\) for each reconstructed coordinate, and the original invariant in this \(V_k\) component transforms under \(GL_2\) by determinant power \((D_X+D_Y+k+d_c+d_d)/2\). This yields the displayed factor and the correct leaf degrees. Fixed \(a,b\) equivariant reassembly is polynomial, introduces no pole in \([cd]\), and is done **before** applying the exterior projector, so no commuting of that projector with the \(a,b\) projections is needed.

The lifted \(X\)-part is in the generic internal X span and is annihilated outright by \(E_X\). Each lifted remaining part is in its named genuine \(Y\) strip over the field. At \([cd]\) the lifted coefficient with transverse indices \(r_X,r_Y,r_z\) has valuation at least \(r_X+r_Y+r_z-\mathfrak h(k)\) before projection: every transverse occurrence comes from a factor of the uniformizer in \([Zd]\). Applying (3) after reassembly gives valuation at least
\[
 S_X+r_Y+r_z-\mathfrak h(k)\ge0 .
\]
Consequently the true \(Yc\) and \(Yd\) components of \(E_X K\) are **individually regular**. They are the unique two components because the two generic \(Y\) strips are direct. For an outer projection in \(Y\), rerun the assignment with **Y first** and \(Xc,Xd\) last. There is no requirement that the decompositions used for \(X\) and \(Y\) coincide. Multiplication by the chord factor is a unit at \([cd]\), hence the same assertions hold for \(E_XF,E_YF\). This proves the projected regularity in the stronger scope and explains why the old strict corner disjointness was only an artifact of using one partition for both projections.

## 4. From local regularity to original invariants

Choose genuine polynomial rows and columns \(F=\sum_i R_i+\sum_j C_j\) for its membership in \(S\). Over the leaf field the exterior \(X_i\) row is in the full opposite \(Y\)-star after projecting \(F\) and subtracting the projected sum of actual \(Y\) columns; the \(Y_i\) column analog is identical. External same-index terms cancel in \(F\), since \(K\) has only internal field support. To kill their common diagonal, divide the actual opposite column by its own primitive bracket power **first**; its remaining moving-leaf degree is \(d_i-m_{Yi}\). Apply the other three fixed \(X\) derivatives. The resulting moving-family polynomial in X must contain \([Xi]^{e_X}\) because it remains killed by \(E_{iX}^{s_{Xi}}\). If the appropriate side of (1) holds this exceeds the entire moving-leaf degree, hence is zero. If the other side holds exchange \(X,Y\). This argument applies to the real original row/column, never to meromorphic coordinates.

For any external-to-internal cell \(R_{ij}\) with \(i=a,b\), \(j=c,d\), the field projection of the genuine \(X_i\) row onto \(Y_j\) has no pole away from collisions involving \(j\). At its own mixed divisor \([ij]\), use the integral merged \(Y_i,Y_j\) projector on this genuine row and the now-zero \(R_{ii}\). At the other mixed divisor involving \(j\), \(E_X\) onto \(X_i\) is unaffected. Its application to \(F\) has only the two distinct internal \(Y\)-families, individually extractable there by a unit minor; subtract its integral application to the genuine \(Y_j\) column. At the last divisor \([cd]\) use the two regular components from §3 and subtract that same integral original-column term. Mirror for internal-to-external cells. These are all height-one poles (a whole leaf vanishing is codimension two); the polynomial leaf ring is a UFD, and uniqueness and primitivity of the field components retain each original bracket factor, multidegree and invariance. Reassign these mixed components to their internal spokes. The remaining exterior-only terms cancel in their common field cells, so no regularity of the separate exterior-only cells is needed.

Finally the ideal of the four retained bracket powers is extended from the coefficient ring without \(a,b\). Its quotient is free over \(\mathbb C[a,b]\) by choosing a vector-space basis of the coefficient quotient; multiplication by the nonzero chord power is injective, even if that coefficient quotient has zero divisors. Dividing the original polynomial \(F\) by the chord retains membership in the **polynomial** four-generator ideal. Take the designated multidegrees and average over compact \(SU(2)\) to choose invariant components. This proves (2). The opposite two-spoke intersection in the divided degrees is given by the same leafwise degree argument with only \(c,d\) active: both corresponding center excesses weakly increase, so the strict disjunction still holds, and the diagonal vanishes before merging. Thus count the four disjoint intersections and subtract the two actual opposite triple intersections, not a general inclusion–exclusion identity.

## 5. An infinite family outside the old proof and exact ranks

Take even \(D\ge14\), \(D_X=D_Y=d_a=d_b=d_d=D,\ d_c=8\). Use jet lengths \(s_{Za},s_{Zb},s_{Zc},s_{Zd}=1,1,D-5,1\) in each center and chord power \(D-1\). Thus the c bracket power is six, the other six spokes force pair singlets, and \(p_a=p_b=1,\ e_X=e_Y=3\). For c the moving-leaf residual is \(8-6=2\), and for the other leaves it is zero, so (1) holds. At the first endpoint the smallest available donor center degree is 3, passing \(p+s=2\) and \(p+s+s=3\); the second has more slack. The polar budget holds since \(\mathfrak h_*=(D-6)/2\le D-4=S_X=S_Y\). But at \(k=2\) the original double-c inequality would require
\[
 2(D-6)< \tfrac32D-5.
\]
It fails with equality at \(D=14\) and strictly for larger even \(D\). The overlap between the corresponding strips actually occurs in admissible weight monomials; it is not just an empty margin. E.g. at \(D=14,k=2\), the coordinate powers \(i=j=8,w=2\) lie in both c strips. The no-common-split proof above intentionally covers these monomials. The old central-divisor test keeping \(a,b\) together is not met here, and the theorem only counts eight spokes plus the leaf chord.

For a c spoke the allowed pair highest weights are \(D-8,D-6,D-4\). If \(k\) is half of such a weight, the other two pairs of \(V_D,V_D\) contribute \((D+1)(2k+1)-3k(k+1)/2\) by counting the strip \(|u-v|\le k\) and discarding \(u+v<k\). Write \(T_D\) for the sum at \(k=(D-8)/2,(D-6)/2,(D-4)/2\). Each of the six full singlet spokes contributes nine, since \(V_D\otimes V_8\) has nine eligible types to match with \(V_D\otimes V_D\). There are six nonzero disjoint opposite overlaps, one c spoke against a singlet spoke, each of dimension three. Hence the eight-spoke rank is \(2T_D+36=(15D^2-6D-216)/4\). The chord restricts its pair types to \(0,2\); these couple to the two remaining pairs in respectively 9 and 27 ways. Its dimension is 36. The two intersections with c spokes contribute twelve each (three c types and respectively one or three ways for chord type \(0,2\)); those with d spokes and the two triple intersections vanish because \(D-8>2\). Thus the true intersection is 24 and the ninth increment is precisely 12.

The algebra inputs remain classical: [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10) formalizes apolarity, [Speyer, Theorems 1.1–1.2](https://content.algebraicgeometry.nl/2014-1/2014-1-002.pdf#page=2) establishes a different flat extension problem for osculating flags, and [Howard–Millson–Snowden–Vakil, Theorems 1.1–1.2](https://arxiv.org/pdf/0909.3230#page=3) supplies the ambient invariant presentation. None of the inspected statements calculates this marked multidegree intersection. **Classification:** nontrivial graph-specific extension with scientific priority and full separate referee unresolved. The exact local test (4) is a checkable refinement of the previous sufficient valuation, not a new general theory of confluent interpolation. No claim that these invariant subspaces constrain the physical low-energy Wilson spectrum. Preserve all equal-label and gapless controls and readiness B.

[Verification fixture](verify-paper-ii-projection-first-chord-descent.mjs) uses normalized confluent coefficients, a separate root-product comparison, matching fusion counts, and original bracket-polynomial evaluations on two independently seeded point sets. Modular nonzero minors certify lower ranks only; (2) supplies the characteristic-zero upper.

| Original degrees | Earlier strip margin(s) | Ambient | Eight-spoke rank | Rank with chord | Overlap |
|---|---|---:|---:|---:|---:|
| 14,14,14,14,6,14 | 0, 10 | 945 | 480 | 483 | 4 |
| 14,14,14,14,8,14 | 0, 10 | 1179 | 660 | 672 | 24 |
| 16,16,16,16,8,16 | -1, 11 | 1539 | 882 | 894 | 24 |

The exact residue fixture checked 2,729 confluent blocks, 73,721 root-product evaluations and 291,197 vanished pivot-row coefficients. The independent fusion audit checked 54 grades of the new family. Use the separate `--physical` replay for the six original-polynomial evaluation runs. The reported 672 and 894 count actual nine-cut spans, not generic ranks or central additions.
