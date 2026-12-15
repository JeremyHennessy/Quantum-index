# Internal referee: cancel the mixed divisor in the actual powered four-spoke ideal

December 15, 2026 UTC · Paper II · base 0f9f498266908b117e366d92c38ca78d4e469bb9. Independently reconstructs the **last cancellation step** of Appendix A.2 of the [eleven-cut manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md). This is a proof of degree-specific ideal contraction in the original polynomial ring, not a claim that a localization, radical, or quotient by monomial leading terms computes the original rank. Earlier parts of A.2 and powered central onset are separate proof obligations. No external review or priority claim.

## 1. Original graded cancellation theorem

Use a characteristic-zero field, binary slots \(X,Y,b,c,d\), and arbitrary polynomial spectators in independent slots. Both center degrees are \(n\). Put
\[
 J=([Xc]^m,[Yc]^m,[Xd]^p,[Yd]^p),\qquad
 s=n-m+1,\quad B=n-p+1,\quad \Delta=[bd].
\]
Assume \(1\le m,p\le n\), \(s+B\le n+1\), \(m>B\), \(p>s\). Let \(H\) be separately homogeneous, with \(\Delta H\) of \(c,b,d\) degrees \(h_c,u,v\) respectively. Suppose
\[
 h_c<2m-B,\qquad h_d:=u+v<2p-s.
\]
Then \(\Delta H\in J\) implies \(H\in J\), at its actual unshifted multigrade. The statement is before taking invariants. If \(H\) is invariant over \(\mathbb C\), repayment can be made invariant by averaging the homogeneous coefficients over compact SU(2), because all four factors are invariant. The same argument iterates for a power of \(\Delta\) when the displayed bounds hold at the highest shift: each lower shift removes one \(b\) and one \(d\) degree.

## 2. The specialized relation has only opposite cells

First identify \(b=d\) in a representation of \(\Delta H\), keeping the other slots as polynomial spectators. The result has zero on the left and four genuine terms \(R_c,R_d,C_c,C_d\) with their indicated \(Xc,Xd,Yc,Yd\) powers and with merged leaf degree \(h_d\). No pole or degree is discarded in this specialization.

Work momentarily over the field of the leaves. The \(Zc\) and \(Zd\) binary jet spaces in center degree \(n\) are the kernels of \(E_{c,Z}^{s}\) and \(E_{d,Z}^{B}\), respectively, where \(E_{u,Z}=u_0\partial_{Z_0}+u_1\partial_{Z_1}\). The divisibility descriptions follow in coordinates with \(u\) one axis. For independent \(c,d\), the two jets are direct: normalize them as the two coordinate axes and their monomial blocks are disjoint by \(s+B\le n+1\). Because \(R_c+R_d=-(C_c+C_d)\), projecting in the \(X\) center first shows that each row belongs to the sum of the two \(Y\) jets. The projection here is purely algebraic over the field and is not used for lifting any coefficients.

In \(R_c=[Xc]^m S_c\), apply \(E_{d,Y}^{B}\). It kills the \(Yd\) jet and sends the \(Yc\) jet to the same \(c\)-direction kernel in center degree \(n-B\): the two derivatives commute. This resulting binary kernel forces the factor \([Yc]^{m-B}\). The same equation directly holds after dividing out \([Xc]^m\), which commutes with the \(Y\) derivatives. The derivative of \(S_c\) is polynomial; primitivity of \([Yc]\) in the \(Y\) variables transfers the literal factor out of the leaf field back to the original polynomial ring. But its \(c\)-degree is \(h_c-m<m-B\), so the derivative of \(S_c\) vanishes. Thus the genuine **row itself** is in the single \(Yd\) jet and lies in the product ideal \(([Xc]^m[Yd]^p)\) by primitivity and coprimality. Similarly the \(d\)-row has \(h_d-p<p-s\) and lies in \(([Xd]^p[Yc]^m)\). The column splitting is unique over the field, so \(C_d=-R_c,C_c=-R_d\) as polynomial identities. This argument avoids assigning leaf degrees to projected rational coefficients and requires no integral merged projector at \([cd]=0\).

## 3. Lift both identities before dividing by the bracket

In a surviving opposite identity divide its actual product of powers in the merged polynomial ring. The quotient has merged \(d\)-degree \(u+v-p\) because each such product contains exactly one \(d\) factor of degree \(p\). Lift this quotient by substituting \(b,d\) of **separate** degrees \(u,v-p\): every merged monomial of exponent \(k\) in the first coordinate can be split with first exponent \(\min(k,u)\) in \(b\) and the remainder in \(d\). If \(v<p\), the originating \(d\)-terms are absent, hence both opposite identities are zero and need no lift. Including the unmerged bracket product yields a cancellation identity on the original one \(X\)-row/one \(Y\)-column pair with the prescribed caps. Subtract the two lifted relations from the four-term representation of \(\Delta H\).

Each remaining term vanishes under \(b=d\). In bidegree \((u,v)\), the evaluation map to the single merged degree \(u+v\) is surjective by the same monomial split, and its kernel has dimension \((u+1)(v+1)-(u+v+1)=uv\). The multiple of \(\Delta\) from the source \((u-1,v-1)\) is injective, lies in that kernel, and has exactly dimension \(uv\); boundaries \(u=0\) or \(v=0\) give kernel zero. This works coefficientwise in every spectator, \(c\), and center degree. Therefore each remaining term is divisible by \(\Delta\) in the original ring. Each of the four powered spokes is coprime to the primitive bracket \(\Delta\), so divide while retaining its full original power. Sum the four quotients to get \(H\in J\). This is explicit relation lifting in one degree, not global flatness. The usual regular-sequence implications for Koszul exactness [do not apply automatically](https://stacks.math.columbia.edu/tag/062D).

In Appendix A.2 one has \(m=n-q,\ p=n-q+\varepsilon\), \(s=q+1,\ B=q+1-\varepsilon\), with \(0\le\delta,\varepsilon\le q\) and \(n\ge8q\). At shift \(1\le j\le q-\varepsilon\) the top degrees are \(h_c=n,\ u=q-\delta+j,\ v=n+2\varepsilon+j\). The margins are exactly \(n-3q-1+\varepsilon>0\) and \(n-4q-1+\delta-2j\ge2q-1+\delta+2\varepsilon>0\). These inequalities are uniform over all literal-quarter residues, including the noncentral finite exceptions where Appendix A.2 uses this step. This pays the cancellation *after* its preceding shifted four-spoke reassignment: no assertion here that such a representation exists without the earlier descent.

## 4. Explicit failure of ungraded saturation

Let \(D=[XY],\,\alpha=[Xb],\,\beta=[Yb],\,L=[Xd],\,M=[Yd]\). The actual Plücker identity is \(D\Delta=\alpha M-\beta L\). Define the invariant
\[
 G=D\sum_{k=0}^{p-1}(\alpha M)^{p-1-k}(\beta L)^k .
\]
Then \(\Delta G=(\alpha M)^p-(\beta L)^p\in J\). Yet \(G\notin J\): set \(c=0,\ X=(1,0),Y=(0,1)\); \(D=1,\ L=d_1,\ M=-d_0\), while \(b\) is free. The residue in the quotient by \((d_0^p,d_1^p)\) is nonzero: its \(p\) distinct \(d\)-monomials all have both exponents below \(p\), with nonzero \(b\)-coefficients. \(G\) has center degrees \(p,p\) and bidegree \((p-1,p-1)\) in \(b,d\); the merged degree of \(\Delta G\) is \(2p\), outside the theorem. This is a failure of **literal powered ideal** saturation, not a claim that the degree margin is optimal or a new obstruction inside the manuscript's admitted grade. It also demonstrates why dropping the separate-degree hypotheses or inspecting only \([cd]\ne0\) is unsafe.

The [reduced binomial-edge ideal decomposition, Theorem 3.2](https://arxiv.org/pdf/0909.4717#page=9) identifies the reduced components of the unpowered graph; it does not establish a graded colon equality for \(([Xc]^m,[Yc]^m,[Xd]^p,[Yd]^p)\). Conversely this degree-specific equality gives no general graph decomposition. The [distributive lattice resolution, Theorem 1](https://arxiv.org/pdf/0811.3997#page=3) assumes a distributive subspace lattice and is not an ambient powered-divisibility criterion. The proof here uses elementary binary jets, explicit polynomial lifts and the actual caps; it is a separate verification of a dependency, not an originality verdict, new cutoff theorem or statement about physical energies. Next: independently reconstruct the preceding shifted four-spoke reassignment, then integrate only the genuinely verified scope. Readiness B remains.

[Exact algebra checks](verify-paper-ii-mixed-divisor-cancellation-2026-12-15.mjs): 100224 parameter grades, 1208768 shift margins, 35937 split-monomial cases and 256 nonzero truncated-ring obstructions. These fixtures check the arithmetic, not the general proof.
