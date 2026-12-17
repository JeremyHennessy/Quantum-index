# Global four-spoke characters in the actual one-sided degree margin

December 17 UTC · Track B · additive Paper II B.2 companion. This evaluates **all three full equivariant characters** in the [global Segre reduction](PAPER-II-B2-MIDDLE-CHORD-SEGRE-2026-12-17.md) in the one-sided margin used by the manuscript's shifted-divisor step. It generalizes the earlier [equal-center, equal-pair-power obstruction](PAPER-II-B2-SHARP-MIXED-DIVISOR-2026-12-17.md) to unequal center degrees and four independently chosen powers. It is an additional analytic check of one manuscript interface, not a new proof of the global eleven-cut theorem.

## 1. Character formula and its exact scope

Use the four binary slots \((X,Y,c,d)\) at degrees \(\mathbf D=(a,b,h,j)\). Let \(F_1=[Xc]^m,F_2=[Yc]^n,F_3=[Xd]^p,F_4=[Yd]^q\), all with strictly positive powers, with \(m,p\le a,\ n,q\le b\). Let \(P_0=a-p+1,\ Q_0=b-q+1\). Assume
\[
 a\le m+p-1,\qquad b\le n+q-1,\qquad
 h<m+n-\max(P_0,Q_0).
\]
No condition on \(j\) is needed for the character formula. Denote by \(\mathbf f_i\) the multidegree of \(F_i\). Write \(L_{\mathbf z}=\bigotimes_{i=1}^4 V_{z_i}\) (zero for any negative entry), where \(V_k\) is the binary homogeneous degree-\(k\) representation. For the actual powered quotient \(C_{\mathbf D}=(R/(F_1,F_2,F_3,F_4))_{\mathbf D}\) there is a full equivariant formula
\[
 \operatorname{ch} C_{\mathbf D}
 =\operatorname{ch} L_{\mathbf D}
 -\sum_{i=1}^4\operatorname{ch} L_{\mathbf D-\mathbf f_i}
 +\sum_{(i,k)\in\{(1,4),(2,3),(3,4)\}}
       \operatorname{ch} L_{\mathbf D-\mathbf f_i-\mathbf f_k}.
\]
This is a finite slice formula, not an assertion that the four powers form a regular sequence or that the entire ideal has the same resolution outside the margin. The equal-power specialization with \(a=b=h=N,\ m=n=N-\lfloor N/8\rfloor,\ p=q=m+\varepsilon\) satisfies these hypotheses for \(N\ge8,\ 0\le\varepsilon\le\lfloor N/8\rfloor\) by \(2m-Q_0>N\). The formula uses the full polynomial ring, including nonreduced and zero-center contributions. There is no replacement by the Hilbert series of the reduced locus.

## 2. Proof of the three actual polynomial syzygies

Let \(\sum_i F_i A_i=0\) be a genuine relation in the fixed homogeneous degree. Work temporarily over the fraction field in \(c,d\). The two \(X\)-jets intersect trivially in degree \(a\) because a form divisible by both distinct linear forms to powers \(m,p\) would have degree at least \(m+p\). The \(Y\)-jets are likewise disjoint in degree \(b\). Quotient by the sum of both \(Y\)-jets and use the directness of the \(X\)-jets: the \(F_1\) and \(F_3\) rows separately map to zero. In particular, after division by \(F_1\), \(A_1\) lies in the sum of the two \(Y\)-jets over this field.

Apply \((d\cdot\partial_Y)^{Q_0}\) to \(A_1\). It kills the \(Yd\) jet (since the operator is tangent to its bracket and the remaining Y-degree is \(Q_0-1\)). On the \(Yc\) term the derivative is divisible by \([Yc]^{n-Q_0}\), possibly the zeroth power, since \(Q_0\le n\). Over the polynomial ring it is still divisible by that power: \([Yc]\) is primitive in \(Y\) over the \(c,d,X\) coefficient ring, so Gauss's lemma clears denominators, not the relation. The \(c\)-degree of the derivative is \(h-m<n-Q_0\); if \(A_1\) is absent there is nothing to prove. Otherwise it is zero. Over generic \(c,d\), the exact directional derivative kernel in degree \(b\) is the \(Yd\) jet (the surviving degree in the coordinate along \(d\) is at most \(Q_0-1\)). Primitivity gives literal \([Yd]^q\mid A_1\) globally. The center-exchanged proof uses \(P_0\le m\) and \(h-n<m-P_0\) to obtain \([Xd]^p\mid A_2\). Derivative and factor arguments are valid for torus weight characters in characteristic zero or characteristic greater than \(\max(a,b)\), since the relevant falling factorials in each center degree are units in the latter case. The invariant multiplicity conclusion below is characteristic zero only.

Subtract the opposite two-generator relations \((1,4)\) and \((2,3)\). The remaining relation is in the distinct two irreducible \(d\)-brackets, hence is exactly the product syzygy \((3,4)\) by coprimality. The three syzygy coordinates are independent: their \((1)\) and \((2)\) entries first annihilate the opposite coefficients, then the remaining \((3,4)\) coefficient must vanish. The literal multiplication maps are homogeneous and equivariant; alternating characters yields the statement. The \(d\)-degree was not used. The equal-center one-sided row cancellation is antecedent in our own prior note; the new outputs are the full character, asymmetric margins, and direct arithmetic cross-check. The primary [Herzog–Hibi–Hreinsdóttir–Kahle–Rauh reduced edge-ideal theorem](https://arxiv.org/pdf/0909.4717#page=9) does not give this powered-slice resolution. Priority is unconfirmed.

## 3. Character computation of the actual chord and evidence boundary

Adjoin the \(b'\) chord variable of degree \(u\) (not the center degree \(b\)), and take \(u\ge1,\ v\ge\max(p,q)\) in degree \(d\). The global exact Segre sequence gives output kernel character
\( \operatorname{ch}(V_{u-1}\otimes C_{h,v-1})-\operatorname{ch}(V_u\otimes C_{h,v})+\operatorname{ch}C_{h,u+v}\)
at the same center degrees. Substitute the formula. Each term whose \(d\)-shift is \(0,p,q\) cancels by the binary Clebsch–Gordan endpoint identity, including residual degree zero. The sole higher shift is \(p+q\) from \((3,4)\). It also cancels for \(v\ge p+q\). Otherwise the global kernel character is exactly that of
\[
 V_{a-p}\otimes V_{b-q}\otimes V_h\otimes V_{u+v-p-q},
 \qquad \max(p,q)\le v<p+q .
\]
In particular missing or exhausted degrees are zero, **and the ambient kernel may contain no singlets**. Take invariant dimension by the zero-weight dimension minus weight-two dimension, with any additional spectators tensored in before that difference. Asymmetric formula agrees with the earlier symmetric sharpened obstruction by an independent character route, without changing the admitted B.2 rank. As controls with \(a=b=h=8,p=q=7,v=7\), at \(u=13\) the residual \(V_1^{\otimes2}\otimes V_8\otimes V_6\) has one invariant; at \(u=15\) the analogous \(V_8\) final slot gives two. These are outside the admitted small shifted chord margin, not defects in the proof.

Outside the one-sided hypothesis the character itself can fail even *before* taking invariants. For degrees \((2,2,3,3)\) and all powers two, exact integer elimination gives weight-zero/two dimensions \((9,8)\) instead of the naive \((8,7)\). In \((2,3,5,2)\) it gives \((6,6)\) instead of \((2,3)\), so even the would-be invariant formula would be negative. Do not extrapolate the positive result or assume only the three syzygies there. The check reconstructs all four sets of raw original bracket multiples, rather than relying on local chart Smith factors. It verifies 13,207 raw weight ranks across 1,986 finite grades (1,812 asymmetric), two characteristic-zero boundary controls by fraction-free integer elimination, and 5,330 manifold-free Clebsch–Gordan character cancellations in the symmetric manuscript family. Total 18,546 assertions. The proof, not the modular checks, establishes the formula.

Readiness stays B: this resolves the global characters in the applicable one-sided degree margin, not arbitrary nonreduced grade, whole-proof referee review, or scientific originality. Frozen Paper I and the assembled B.2 text remain unchanged; no physical mass-gap conclusion.
