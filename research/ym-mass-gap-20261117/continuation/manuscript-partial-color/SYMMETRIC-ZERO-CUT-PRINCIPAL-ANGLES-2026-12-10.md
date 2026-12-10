# Exact principal angles for the symmetric zero-cut SU(2) singlets

December 10 UTC · Track B additive theorem · base 2670b1f09a0d91cd4d6255152b5cba2fe180e500.

**Result.** For equal highest weights \(n>0\), \(n\equiv0\pmod4\), and zero soft cutoff, the ten actual \(3|3\) zero-color directions are linearly direct against the *union* of all fifteen zero-pair ranges. More than a rank count, the squared cosines of the principal angles between the two spaces have exact formulas: one value on \([6]\) and one on \([4,2]\), in terms of \(d=n+1\) and a single equilateral Wigner \(6j\) value. At \(n=4\) the exact values are \(4/147\) and \(3/14\), respectively. The previous [full-cut paper](FULL-CUT-GROWING-LOW-COLOR-RANK-2026-12-10.md#3-sharp-full-rank-for-the-special-cutoff-k0) already gives the ranks using inequalities and exact finite fixtures; no novelty is claimed for the rank numbers. The analytic angle calculation complements the [alternating hook case](ZERO-CUT-HOOK-DOUBLE-FORM-2026-12-10.md).

## 1. Two actual subspaces

Use the compact real form of \(V=V_n\), its invariant metric and real Hilbert norm, and complexify the result. Set \(H=(V^{\otimes6})^{SU(2)}\). Let \(P\) be the union span of all fifteen zero-pair ranges, and let \(T\) be the span of the ten triple vectors. A normalized real cubic invariant \(t\in(V^{\otimes3})^{SU(2)}\) is symmetric, because the sole intermediate \(V_n\) in the two-coupled channel has exchange sign \((-1)^{n/2}=+1\). Contracting any two indices of \(t\) gives zero, since the result would have to be invariant in nontrivial \(V\). Each one-leg reduced matrix of \(t\) is \(I/d\) by Schur and the unit norm.

Choose the unit triple split vector \(X=t_{123}\otimes t_{456}\). The ten split labels form the complement-even subspace of the permutation module on 3-subsets. The \(j\)-subset inclusion filtration of that module gives the Specht types \([6-j,j]\) for \(0\le j\le3\) by ordinary Pieri induction. Complement acts as \((-1)^j\): one can test the nonzero type using the product of \(j\) differences of membership indicators of disjoint ordered pairs, orthogonal to lower inclusion degree by summation. So the orbit domain has \([6]\oplus[4,2]\). Distinct split vectors have inner product \(1/d\) by swapping the one differing carrier between the halves, whose marginals are \(I/d\); there is no sign for symmetric \(t\). Thus there are ten independent vectors. Denote the \([6]\) and \([4,2]\) components of \(X\) by \(X_0\) and \(X_2\) (subscript 2 here labels the Specht component, not physical spin). Their masses are
\[
 w_0=\|X_0\|^2=(d+9)/(10d),\qquad
 w_2=\|X_2\|^2=9(d-1)/(10d).
\]
In particular \(X_0\) is the arithmetic mean of the ten original splits. Put \(c_\lambda=\|\Pi_P X_\lambda\|^2/w_\lambda\). Since \(\Pi_T\Pi_P|_T\) is \(S_6\)-equivariant on two multiplicity-one components, \(c_0,c_2\) are the squared cosines of the full principal angles, of multiplicities 1 and 9.

## 2. Exact pair frame on the metric and harmonic pieces

Let \(m_i\) be fifteen normalized metric matching vectors, \(B\) their synthesis map onto \(M\). Given a pair \(e\), the invariant four-leg residual space is the orthogonal sum of the three metric matchings and their harmonic complement \(U\). Each cup insertion \(F_e U\) is orthogonal to \(M\); contracting disjoint inserted cups gives zero on \(U\). It has dimension \(d-3\). With \(C_k\) the central sum of transpositions on \(k\) labels, the synthesis Gram on all the one-cup harmonics is \(I+(C_6-I-C_4)/d\) by the shared-slot contraction in the [alternating companion, §1](ZERO-CUT-HOOK-DOUBLE-FORM-2026-12-10.md#1-the-pair-modes-an-exact-central-element-gram-comparison). The two-box Pieri content bound there is \(\ge1-4/d>0\). Thus \(P=M\oplus \operatorname{im}F\) orthogonally, and the harmonic synthesis is injective.

On the four-leg invariant space every double transposition acts as identity: in the \((12)|(34)\) coupling both halves carry the same intermediate label and have the same exchange sign. This holds for all three conjugates. The only possible \(S_4\) types are therefore \([4],[2,2],[1^4]\), factored through \(S_4/V_4\simeq S_3\). The sign type cannot induce into \([6]\) or \([4,2]\) by a horizontal two-strip. Write \(S^+\) for the sum over \(e\) of the orthogonal projections onto the one-cup pair ranges with residual four-leg symmetry \([4]\), and \(S^{22}\) for the analogous \([2,2]\) sum. The harmonic-supported contributions in the desired two types have the scalars
\[
 \begin{array}{c|cc}
 & [6] & [4,2] \\ \hline
 S^+\text{ on the }[4]\text{ harmonic branch} & 1+8/d & 1-2/d\\
 S^{22}\text{ on the }[2,2]\text{ harmonic branch} & \text{absent} & 1+4/d .
 \end{array}
\]
Indeed \(c([6])=15,c([4,2])=5,c([4])=6,c([2,2])=0\) for the content scalars in the Gram. Harmonic images from different \(S_4\) types are orthogonal because that Gram preserves the types. A branch with multiplicity zero contributes zero, and does not require a separate case in the formulas below.

For completeness let \(J\) be the all-ones matrix on 15 matchings and \(A_{ij}\) the adjacency for sharing a cup (no diagonal). Contraction gives
\[
 G=B^*B=(1-d^{-2})I+(d^{-1}-d^{-2})A+d^{-2}J.
\]
Let \(D\) be the \(15\times15\) incidence matrix from matchings to their three edges. Then \(D^*D=3I+A\), while \(DD^*=3I+\mathrm{Disj}\) on edges, where disjoint distinct edges complete a unique matching. On constants \(\mathrm{Disj}=6\); on edge functions \(a_i+a_j\) with \(\sum_i a_i=0\) it acts by \(-3\); on edge functions whose row sums all vanish it acts by \(+1\), from total sum zero and subtracting the incident edges. These spaces are the \([6],[5,1],[4,2]\) components by the 2-subset inclusion filtration. Therefore on matching \([6]\) and \([4,2]\), \(D^*D\) has eigenvalues 9 and 4, and \(G\) has eigenvalues
\[
 g_0=(d+2)(d+4)/d^2,\qquad g_2=(d-1)(d+2)/d^2.
\]
The remaining matching component has \(D^*D=0\), hence \(G=(d-1)(d-2)/d^2>0\). This also checks independence of all fifteen actual matchings. For each fixed edge the three matchings have local Gram with diagonal 1 and off-diagonal \(1/d\). Inverting this \(3\times3\) Gram and summing the local projections gives on \(M\)
\[
 S_{\rm pair}|_M=B\frac{d}{d-1}\left(3I-\frac{D^*D}{d+2}\right)B^* .
\]
For the local symmetric part take just the normalized sum of each triple of matchings through the edge; this gives
\[
 S^+|_M=\frac{B D^*D B^*}{3(1+2/d)}.
\]
The remaining local \([2,2]\) part is their difference. Thus the matching eigenvalues on \([6]\) and \([4,2]\) for \(S_{\rm pair}\) are \(s_0=3(d+4)/d,\ s_2=3+2/d\); for \(S^+\) they are \(s_0,\ s_2^+=4(d-1)/(3d)\); for \(S^{22}\) they are \(0,\ s_2^{22}=5(d+2)/(3d)\).

## 3. Exact source geometry and angles

Set \(Z_{ab,cd}=\sum_i t_{iab}t_{icd}\) in a real orthonormal basis, and \(\kappa=\langle Z_{ab,cd},Z_{ac,bd}\rangle\). All three pairings of these four slots have squared norm \(1/d\) by the one-leg marginal, and mutual inner product \(\kappa\). The latter is the familiar tetrahedral contraction of four unit trivalent tensors. In the standard \(3j\) orientation it is the equilateral \(6j\) of \(j=n/2\): [DLMF (34.4.1)](https://dlmf.nist.gov/34.4.E1) gives the four-vertex contraction, with the invariant \((-1)^{j-m}\) metric on the edges. Here \(j\) is even, so reordering a vertex introduces no sign. The formulas below may instead use the intrinsic contraction definition and are independent of phase conventions for the \(3j\) symbol.

Let \(Z_\Sigma\) sum the three pairings of \(Z\). Its norm squared is \(3/d+6\kappa\). Contract a selected edge with the normalized cup in \(X\): six internal edges give zero; the nine crossing edges give one \(Z/\sqrt d\) each, with the slot permutation from the edge. Its four-symmetric part is \(Z_\Sigma/(3\sqrt d)\). In the ten-split average \(X_0\), any fixed edge crosses six splits, two for each four-slot pairing. Its contraction is therefore \(Z_\Sigma/(5\sqrt d)\) on each edge, entirely symmetric. For \(X_2=X-X_0\), the four-symmetric contraction coefficients are \(2/15\) on nine edges and \(-1/5\) on six, times \(Z_\Sigma/\sqrt d\). It follows that the frame expectations are exactly
\[
 a=\langle X_0,S^+ X_0\rangle=9/(5d^2)+18\kappa/(5d),\quad
 \langle X_2,S^+X_2\rangle=2a/3,\quad
 \langle X_2,S^{22}X_2\rangle=9/d^2-5a/3.
\]
The last subtraction uses orthogonality under the central \(S_6\)-equivariant full frame and \(\langle X,S_{\rm pair}X\rangle=9/d^2\).

Six complete matchings cross the chosen split in every edge and give overlap \(d^{-3/2}\) each; all other complete matchings produce an internal trace and give zero. Every matching crosses four of ten splits. Hence \(\|B^* X_0\|^2=12/(5d^3)\) and \(\|B^* X_2\|^2=18/(5d^3)\). Dividing by \(g_0,g_2\), the matching projection weights are
\[
 m_0=\frac{12}{5d(d+2)(d+4)},\qquad
 m_2=\frac{18}{5d(d-1)(d+2)}.
\]
Subtract the matching contribution separately in each frame, and divide what is left by the corresponding harmonic eigenvalue. This gives the claimed explicit answer:
\[
 \begin{aligned}
 w_0 c_0 &= m_0+\frac{a-s_0m_0}{1+8/d},\\
 w_2 c_2 &= m_2+\frac{2a/3-s_2^+m_2}{1-2/d}
                +\frac{9/d^2-5a/3-s_2^{22}m_2}{1+4/d}.
 \end{aligned}
\]
This is the orthogonal projection onto all pair tests at once; it is not the sum of squared overlaps with separate tests. To prove strict separation uniformly without an asymptotic \(6j\) hypothesis, \(S_{\rm pair}\) is at least \(1+8/d\) on \(P\)'s trivial part and \(1-2/d\) on its \([4,2]\) part by the explicit spectrum above. The numerator available for either component is at most \(9/d^2\). Therefore
\[
 c_0\le\frac{90}{(d+8)(d+9)}<1,\qquad
 c_2\le\frac{10}{(d-2)(d-1)}<1\quad(d\ge5).
\]
Both angles are also nonzero overlap (\(c_\lambda>0\)) by the positive matching weights. Thus \(P\cap T=0\) and \(\dim(P+T)=15(d-3)+15+10=15n-5\). The common-kernel dimension is \((d^3+d)/2-(15n-5)\), e.g. 10 at \(n=4\) and 254 at \(n=8\). The proof does not continue to \(n=0\), the alternating class \(n\equiv2\pmod4\), unequal labels or positive cutoffs. The contrary hook overlap at \(n=6\) stays intact.

## Verification and priority

The [exact fixture](verify-symmetric-zero-cut-principal-angles.mjs) reconstructs the \(SU(2)\) invariants as multihomogeneous spinor bracket polynomials, uses the exact positive weight-basis inner product at \(n=4,8\), and obtains the actual pair projection by a fraction-free Schur complement of all pair columns, without assuming the reported matching or one-cup spectrum. It also verifies the contracted tetrahedron independently by the [Racah factorial sum](https://dlmf.nist.gov/34.4.E2) through \(n=16\). 493,904 exact assertions passed. At \(n=8\), \(c_0=58/3003,\ c_2=29429/364364\) by direct full projection. At \(n=12,16\) the fixture checks the contracted input and predicted formula, not another full Gram solve. This is an internal reproducible check, not an independent referee or an external originality determination.

- **Classical:** [Lehrer–Zhang, Theorem 4.8(1)–(2), p. 21](https://arxiv.org/pdf/1207.5889#page=21) gives orthogonal Brauer fullness and the stable injective range; it resolves metric pairing relations, not the restriction of the \(\mathrm{SU}(2)\)-invariant one-cup span to the two cubic split Specht types. [Collins–Matsumoto, Theorem 3.1, p. 7](https://arxiv.org/pdf/0903.5143#page=7) diagonalizes/inverts the complete metric-matching Gram by zonal data for orthogonal Haar integration. Its three-cup specialization gives the matching Gram scalars above, but the actual \(P\) also contains one-cup \(SU(2)\) harmonics not in that orthogonal invariant space. The tetrahedral \(6j\) and prior zero-cut rank are credited without novelty.
- **Nontrivial extension of these comparisons, originality not settled:** the two actual principal-angle scalars after both the metric and non-metric one-cup ranges are removed, and the representation-resolved proof reducing them to one known tetrahedral invariant. The \(6j\) number supplies a contraction input; neither its table alone nor the orthogonal Gram theorem yields the two residual \(SU(2)\) projections without the frame argument. A more directly overlapping angular-momentum recoupling source may exist.
- **Boundary:** no conclusion about Wilson energy, original-source weight, linear-cutoff rank, mass generation or manuscript publication. Frozen manuscript and readiness B remain unchanged.
