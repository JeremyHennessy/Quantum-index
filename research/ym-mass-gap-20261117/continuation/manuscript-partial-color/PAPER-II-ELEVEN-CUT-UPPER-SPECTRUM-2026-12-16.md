# Exact asymptotic spectral edge for the eleven-cut SU(2) operator

December 16, 2026 UTC · additive Track B result · base 613035bc92e60606a09ec12f250fa728cafe8630. Readiness B; no external review or priority claim.

**Theorem.** In the equal-label literal-quarter case of the [eleven-cut manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md), let \(\mathsf B_n=\sum_{e\in E}P_e\) on the genuine six-carrier singlet, with physical spin cutoff \(q=\lfloor n/8\rfloor\) (highest weight \(2q\)). Then
\[
  \big|\|\mathsf B_n\|-8\big|\le C(n+1)^2 e^{-c n}
\]
with absolute constants. More precisely for all sufficiently large \(n\), exponentially narrow disjoint intervals around \(6,7,8\) contain at least the following numbers of eigenvalues, counting multiplicity, in the actual \((X\,Y),(b\,c)\) symmetry sectors:
\[
\begin{array}{c|rrrr}
 &++&-+&+-&--\\\hline
 6&2&1&1&1\\
 7&2&1&1&0\\
 8&1&0&0&0
\end{array}
\]
The result is not determined by the hereditary exact rank decomposition: the largest simultaneous intersection size from matchings is three, whereas the norm tends to eight. It does not control the **smallest positive** eigenvalue or any Wilson transfer energy.

## 1. The upper bound resolves the complete operator

For each unit Bloch direction \(u\) take the normalized spin coherent vector \(v_u^{\otimes n}\). Irreducibility and trace give the identity resolution with measure \(d\mu_n(u)=(n+1)d\Omega/(4\pi)\). For a pair \(e\), define \(Q_e\) on its two slots by integrating the product coherent rank-one projector over the mask \(\angle(u,-v)\le\theta=\pi/6\), with these measures. Lift to six slots by identities. The mask is invariant under simultaneous rotations, so \(Q_e\) commutes with \(P_e\) (each spin occurs once in the two-slot decomposition). Positivity and the identity resolution imply \(0\le Q_e\le I\).

Outside the mask, measuring pair spin along \((u+v)/|u+v|\) gives a sum of \(2n\) bounded independent spinor measurements, with mean \(n \sin(\angle(u,-v)/2)\ge n\sin(\pi/12)\). The exact spin-at-most-\(q\) projector is dominated by the projection-at-most-\(q\) spectral projector on this axis. The probability on the product vector is at most \(e^{-c_0n}\), \(c_0=(\sin(\pi/12)-1/8)^2>0\), by the bounded Bernoulli lower-tail bound. Thus
\[
 \|P_e(I-Q_e)P_e\|\le \operatorname{Tr}(P_e(I-Q_e)P_e)
 \le (n+1)^2 e^{-c_0 n}.
\]
Since the two commute, \(P_e\le Q_e+(n+1)^2 e^{-c_0n}I\) on the **whole pair**, not just on product vectors. This step is what enables an operator upper bound for arbitrary entangled singlets.

For any assignment of six Bloch directions, the masked subgraph is bipartite. Indeed, a simple odd cycle has length \(3\) or \(5\); alternating the signs of its successive directions gives a chain from a unit vector to its antipode, consisting of at most five angular steps \(\le\pi/6\). That contradicts the triangle inequality on the sphere. The graph \(E=\{Xi,Yi:i=a,b,c,d\}\cup\{ab,ac,XY\}\) has maximum cut eight. If hubs \(X,Y\) differ, their edge and the four leaf contributions give five, with at most two extras. If hubs agree, let \(r\) leaves be opposite. For \(r=4\) the count is eight; for \(r\le3\) it is at most \(2r+2\le8\). Consequently the mask sum is pointwise at most eight. The six-slot identity resolution gives \(\sum_e Q_e\le8I\), hence \(\sum_e P_e\le[8+11(n+1)^2 e^{-c_0n}]I\). This argument does not assume a semiclassical converse, a product ansatz for eigenvectors, or a resolution restricted to approximate singlets.

## 2. Sharpness and the actual symmetry multiplicities

For a balanced bisection \(S\) of the vertices put the highest spin coherent vector in slots in \(S\) and the lowest in its complement. Before projecting the two sign triples are in the maximal spin summands \(V_{3n}\). The normalized projected state \(\psi_S\) equals \(\sqrt{3n+1}\) times the SU(2) Haar projection of the raw product. Its normalization follows by coupling two maximal-spin triples to the normalized singlet, not by independent-pair probabilities.

A same-sign edge is entirely in highest weight \(2n\) before averaging and is killed exactly by \(P_e\), also after averaging. On every opposite-sign edge the [literal factorial tail](PAPER-II-LITERAL-QUARTER-ADJACENT-FRAME-2026-12-15.md) bounds the squared rejection before averaging by \(e^{-n/128}\). The projectors commute with Haar averaging. Therefore \(\|(\mathsf B_n-k(S))\psi_S\|\le11\sqrt{3n+1}\,e^{-n/256}\), where \(k(S)\) is the number of actual crossing edges. The balanced case with \(X,Y,a\) together has eight crossing edges, proving the matching lower bound.

Use ordered bit labels \(X,Y,a,b,c,d\), with \(X\) always in \(S\). For distinct bisections \(S,T\) represented this way let \(d=|S\setminus T|\). The exact normalized overlap is
\[
 \langle\psi_S,\psi_T\rangle=\frac{(-1)^{dn}}{\binom{3n}{dn}} .
\]
To see it, the Haar integral of the unnormalized overlap has \(dn\) factors of each of the two opposite offdiagonal entries and \((3-d)n\) factors of each diagonal entry. Writing \(x=|g_{11}|^2\) uniform on \([0,1]\) yields the signed beta integral \((-1)^{dn}\int_0^1 x^{(3-d)n}(1-x)^{dn}dx\). Normalize by \(3n+1\). For the representatives \(d=1,2\), so the Gram matrix tends to the identity. The actions of \(\sigma=(X\,Y)\) and \(\tau=(b\,c)\) permute the states up to \((-1)^n\) when using the complementary representative (rotate every spinor by the same spin flip to see that sign). Neither \(\sigma,\tau,\sigma\tau\) can send a bisection to its complement, since all fix \(a,d\). Thus the trace counts of their signed permutations are simply the fixed bisections:
\[
\begin{array}{c|l|rrrr}
 k&\text{bit masks}&1&\sigma&\tau&\sigma\tau\\\hline
 6&13,21,35,41,49&5&1&1&1\\
 7&11,19,25,37&4&2&2&0\\
 8&7&1&1&1&1
\end{array}
\]
For large \(n\) positive Gram lower bound makes these the actual representation traces on the test span. Diagonalize the two commuting involutions to get the table in the theorem. On each subspace of that span the residual operator is bounded by a fixed multiple of \( \sqrt{3n+1} e^{-n/256}\) times the vector norm, by Cauchy–Schwarz on coefficients and the Gram lower bound. By the spectral theorem the actual spectral projection onto an interval of twice that radius is injective on the subspace, separately in each character sector: otherwise the residual lower bound would contradict the upper bound. This gives eigencounts with multiplicity, not an assumption that the test span is invariant under the sum.

## 3. Evidence, priority and limitation

[Livine–Speziale, §§3.1–3.3](https://arxiv.org/pdf/0705.0674) construct and normalize Haar-projected spin coherent states, including degenerate collinear configurations; the coherent-state identity resolution and rotation average are established tools, not new results here. Their problem concerns coherent intertwiner geometry and spinfoam amplitudes, not the norm of a specified sum of noncommuting low pair-color projectors. The upper estimate here specifically uses diagonal covariance to promote a positive coherent mask bound to an operator inequality, and an exact maximum-cut obstruction for the literal eleven-edge graph. The symmetric lower counts use exact balanced overlap and group action. This is a nontrivial specific extension with priority still unresolved; it is not a broader uniqueness or novelty claim. See [independent graph/overlap fixture](verify-paper-ii-upper-spectrum-2026-12-16.mjs). Scope excludes raised labels for now, any claim of absence of more eigenvalues near these integers, and any inference to a low physical mass gap. Preserve the frozen manuscript.
