# Critical third-cutoff boundary: remove the generic chord obstruction and certify two physical ranks

2026-12-12 UTC · Track B additive companion · base df5d1bf59b040f0fe06caf0971bf2610240a19c5. Original manuscript and readiness B unchanged.

**Results.** At \(n=6q+3\), the first omitted equal-label boundary for the ten-pair graph, the **simultaneous two-endpoint elimination over the leaf field is injective for every \(q\ge2\)**. This is a generic localization result, not physical descent. At \(q=1\) the local two-endpoint kernel really reappears in four isotypes, but the original invariant spaces still have the conjectured ranks. Exact physical ranks at \(n=9,15\) are respectively \(261,960\) for nine cuts and \(278,1027\) for ten cuts. At general \(q\ge3\), the crucial common same-leaf residues and physical descent remain open.

## Scope and localization

Use six equal highest weights \(n\), inclusive cutoff \(K\), \(q=\lfloor K/2\rfloor\ge1\), \(s=q+1\), \(m=n-q\), centers \(X,Y\), and leaves \(a,b,c,d\). Let \(S\) be the sum of the eight center–leaf cut ranges, \(U_e\) the range of one pair. By multiplicity-free Clebsch–Gordan, \(U_{ij}\) is precisely determinant divisibility by \([ij]^m\) in the genuine invariant polynomial multidegree. Keep the fixed leaf chord \(ab\); the ninth cut is \(XY\), the tenth \(ab\).

For \(F\in S\cap U_{ab}\), divide exactly by \([ab]^m\), then use the [previous simultaneous derivative projection](TWO-CENTER-JOINT-ENDPOINT-BOUNDARY-2026-12-11.md) by \(E_c^sE_d^s\) on each center. At the new \(n\) the resulting section \(Q\) has degrees \((q,q,M,M)\) in \(a,b,X,Y\) with **\(M=4q+1\)**. The two \(c,d\) families are the full kernel on each center, by dual multiplication, not an arbitrary numerical substitution for them. The generic remaining four-family condition on \(Q\) is the vanishing of the product of the \(a,b\) derivatives in both centers.

Decompose as before under diagonal \(\mathrm{SL}_2\) using an auxiliary highest-weight \(2j\) slot, \(0\le j\le M+q\), without specializing \(a,b\) until computing the frame coefficients. In the complementary frame \(a=e_0,b=e_1\), those coefficients form an array \(c_{xy}\) supported in
\[
 {\cal S}_j=\{0\le x,y\le M:\ |x+y-M|\le j,\ 
                    \min(x,y)\le q\ \text{or}\ \max(x,y)\ge M-q\}.
\]
The fiber support comes from the four ordinary osculating families, while the strip is the exact auxiliary weight balance. Reconstruct with \(([Lb],[aL])\) at each of \(L=X,Y,z\), with denominator \([ab]^{M+j-q}\). This is the same balanced-frame determinant computation as in the predecessor, including the extra auxiliary character. Polynomiality requires all ordinary \((x,y)\)-moments through degree
\[
                    D=M+j-q-1=3q+j
\tag{1}
\]
to vanish. Conversely those moments also kill the terms involving the auxiliary coordinate, since \(\binom{M+j-x-y}{w}\) has degree \(w\). They are sufficient for clearing the single denominator in the reconstruction: checking \(a=e_0, b=(1,t)\) at \(t=0\) covers a generic point on the irreducible divisor by simultaneous frame changes and homogeneous rescaling. There are no other denominators; hence the chart arrays with these moments exactly parameterize the **local** equivariant kernels, not the original six-slot image.

## Characteristic-zero elimination for all \(q\ge2\)

When \(j\le q-1\), each allowed antidiagonal \(x+y=k\) has at most \(2(q+1)\) support points. Multiply a separating Lagrange polynomial on it by the other \(2j\) antidiagonal factors. The degree is at most \(2j+2q+1\le3q+j=D\), so (1) kills each coefficient.

For \(j\ge q\) use the exact full-grid annihilator from [the previous proof](TWO-CENTER-JOINT-ENDPOINT-BOUNDARY-2026-12-11.md#3-two-elementary-interpolation-regimes-all-qge1). With the nonzero barycentric weights \(\omega_x\omega_y\), it consists of \(c_{xy}=\omega_x\omega_y\,h(x,y)\) with \(\deg_x,\deg_y\le M\), total degree \(\le H=M+q-j=A+q\), \(A=M-j\). This follows by tensor Vandermonde reduction and reflection of exponent pairs \((i,k)\mapsto(M-i,M-k)\); it does not assume an arbitrary complement has expected interpolation rank. In particular \(H\le M\) and \(h\) vanishes on the exact complement of \({\cal S}_j\).

Visit the parallel lines \(x-y=0,-1,1,-2,2,\ldots\). Put \(t_k=\max(0,\lceil(A-k)/2\rceil)\). The complement count on each sign line of magnitude \(k\) is
\[
 C_k =
 \begin{cases}
  M-k+1-2(s-t_k)_+,& k\le M-2s=2q-1,\\
  2t_k,&k>2q-1 .
 \end{cases}
\]
This is obtained by taking both tails outside the antidiagonal strip plus the central-square interval, without overlap. At \(k=0\), if the tails meet the central square then \(C_0=M+1>H\); otherwise \(C_0=M+1-2s+2t_0\ge A+2q>H\). At first visit to \(k\ge1\) the degree of the remainder is at most \(H-(2k-1)=A+s-2k\). Where \(t_k\ge s\) within the central-interval case the excess is \(j-s+k+1>0\). Where \(t_k<s\) in that case the excess is at least \(M+1-3s=q-1>0\). Outside it the excess is at least \(k-s\ge q-1>0\). The second sign is tested at smaller degree. After each polynomial linear division the previous factors are nonzero constants on subsequent parallel lines, so all retained zeros still constrain the quotient. Thus \(H+1\) factors force \(h=0\), and \(Q=0\).

Consequently for \(q\ge2\) **every physical chord intersection does lie generically in the reduced four families using \(c,d\)** at \(n=6q+3\). It still need not descend there as a polynomial: at this boundary the diagonal numerator degree is \(8q+3-n=2q\). The critical moving-diagonal jet space is nonzero and the earlier negative-degree descent does not apply. After generic elimination, a genuine rank proof must control the simultaneous pole relations of the four original same-leaf numerators including their numerator degrees in the other moving leaves; it cannot use the field-level result twice or infer vanishing from the test below.

## The \(q=1\) local defect is real, but not a physical rank loss

Here \(M=5\) and all seven isotypes are small. The complementary polynomial dimensions at \(j=0,\ldots,6\) are respectively \(0,1,1,1,1,0,0\). For the upper bounds use nonvanishing minors over the prime 65521 from the integer complement-evaluation matrices in the reproduction. In order \(j=0,\ldots,6\) the ranks are \(26,20,14,9,5,3,1\), in columns of degrees \(\deg\le6-j,\deg_x,\deg_y\le5\). Modular rank is a rigorous lower bound on the characteristic-zero rank without bounding a real singular value. Four genuine lower nullities follow from the explicit integer sections in the reproduction. For example at \(j=3\), \(h=(x-y)((x-y)^2-1)\) vanishes on all complements, which lie on exactly those three diagonals. At \(j=1\) the remaining eight complement points after those three lines lie on the quadratic \(x^2+y^2-5(x+y)+6=0\); its product with the three factors gives the witness. The supported dual arrays are nonzero, so these cannot be removed by imposing the moment condition also on the auxiliary coordinate. No claim is made that any of these sections is in the image of a genuine original chord member.

## Rigorous finite physical ranks at the critical \(n=9,15\)

There is an independent exact upper in the original invariant space for **every** \(q\ge1\) at this boundary:
\[
 \dim S\le8R_2-12J_2,\quad
 \dim(S+U_{XY})\le9R_2-12J_2,\quad
 \dim(S+U_{XY}+U_{ab})\le10R_2-17J_2+2D_q .
\]
The quantities \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2,\ J_2=(q+1)^2+q(q+1)(2q+1)/3,\ D_q=((q+1)^3+q+1)/2\) have their prior Clebsch–Gordan meanings. The first upper uses the twelve direct, physically disjoint-pair intersections distinguished by their distinct field cells, which are present irrespective of any same-leaf loss; both individual four-armed stars are direct since \(n+1\ge4s\). For the ten-cut upper, first add the chord to \(S\). Its four disjoint-spoke intersections using \(c,d\) span a known \(4J_2-2D_q\) inside the actual overlap: after dividing by the chord there are only two active leaves, and the sole possible same-leaf numerator degree \(4q+1-n<0\) excludes residual diagonals at their collision. Opposite intersections are the two perfect matchings, each dimension \(D_q\). Finally at least \(J_2\) is already shared by the disjoint central and chord cuts; for this **upper** no claim of exact remaining addition is needed. All arguments concern physical dimensions; no spectra or positivity are inferred.

For the lower proof the verifier builds actual invariant polynomials via noncrossing bracket products in the original degrees with the pair determinant factor restored. It evaluates them as integer coefficient columns after fixing three spinors to \(0,1,\infty\) in the affine projective chart, then exhibits independent pivots modulo 65521. Any actual integer minor nonzero mod the prime proves characteristic-zero independence; degeneracy from using a chart could only **reduce** this lower rank. The original disjoint-intersection upper matches each lower:
\[
\begin{array}{c|r|r|r}
(n,q)&\text{eight}&\text{nine}&\text{ten}\\\hline
(9,1)&224&261&278\\
(15,2)&828&960&1027
\end{array}
\]
This proves those cases, including genuine \(q=1\) local-kernel failure but no physical rank loss. It does not extrapolate to larger \(q\), the full 25 cuts, unequal labels, a uniform frame or any physical gap.

**Priority.** Ordinary power-ideal apolarity is classical [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10), and the grid pairing is ordinary interpolation (compare [Alon, Theorems 1.1–1.2](https://www.tau.ac.il/~nogaa/PDFS/null2.pdf)). The invariant ring and its generator relations are not claimed new (see [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230)). The specific extension is the changed boundary count, the four actual simultaneous endpoint exceptions and their non-implication for the first physical case. Independent referee/scientific priority remains unresolved; manuscript readiness stays B.

[Reproduction](verify-two-center-critical-endpoint.mjs): exact integer/modular checks of 4,738,699 parallel-line inequalities, 7,259 antidiagonal degree checks, all seven \(q=1\) dimensions with exact integer witnesses, and both finite physical ranks. The all-\(q\) statement is proved by the factor argument; arithmetic corroborates its range but does not replace it.
