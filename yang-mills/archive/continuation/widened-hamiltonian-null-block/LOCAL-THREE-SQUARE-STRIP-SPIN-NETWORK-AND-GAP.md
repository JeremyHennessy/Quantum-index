# Three adjacent Wilson squares: exact free gap and finite nonzero-coupling bound

Take the open \(1\times3\) straight strip in the cubic lattice, with its eight vertices and ten fine links, and ordinary \(SU(2)\) Wilson electric and magnetic terms on this exact graph. In unit-quaternion dimensionless electric units,
\[
 H(t)=K-t(x_1+x_2+x_3),\qquad K=\sum_e(-\Delta_e),\qquad
 x_j=\tfrac12\operatorname{Re}\operatorname{Tr}U_{\partial p_j}.
\]
Restrict to the physical gauge-invariant subspace of Haar \(L^2\). The unconditioned finite graph has free gap exactly \(12\); at nonzero coupling the proof below gives
\[
 E_1-E_0\ \ge\frac{158}{25}=6.32\quad(|t|\le4),
 \qquad E_1-E_0>9.47\quad(t=3),\qquad E_1-E_0>7.24\quad(t=4).
\]
Here \(E_0\) is the positive-vacuum eigenvalue and \(E_1\) the next physical level. The bounds are not assertions that the gap shrinks with \(t\), and are neither graph-size-uniform nor continuum estimates.

## Exact free physical shell argument

In the product Peter--Weyl decomposition an edge label \(n_e\in\{0,1,\ldots\}\) contributes the electric Casimir \(n_e(n_e+2)\), hence 3 for a fundamental edge. Imposing vertex gauges pairs the incident representations into singlets. A vertex of the nonzero-label support cannot have degree one, because a single nontrivial representation has no singlet. Every nonempty support therefore contains a cycle, and the simple bipartite strip graph has girth four. Thus any nonconstant physical configuration has kinetic energy at least \(4\cdot3=12\). Equality requires a single 4-cycle of all fundamental edges, necessarily one of the three squares. At each of its support vertices the two fundamental factors have one singlet, so each such spin network is one dimensional, with vector proportional to the corresponding trace. Thus the exact kinetic eigenspace at 12 is three dimensional, spanned by \(2x_1,2x_2,2x_3\). The zero shell is only the constant.

There is no support of exactly five edges: a 4-cycle already exhausts the only possible simple edges between its four vertices (the graph is bipartite and simple); a fifth edge outside it would leave a support degree one. On a four-edge loop the degree-two singlets require all labels equal, so a nonfundamental label raises the total kinetic energy to at least 32. The next kinetic level is consequently at least 18, attained by the fundamental perimeter of two adjacent squares.

For finer bounds, multiply each of the three bottom horizontal links by the central element \(-I\), while leaving all other links fixed. This is a unitary involution \(C\) preserving the physical subspace and \(K\); its parity on a spin network is the sum of the three bottom highest weights modulo two. It flips all three square traces. The free constant is even and all the energy-12 traces are odd. Outside these four modes the **exact** kinetic even/odd floors are 18 and 24 respectively. To see the odd floor, all possible additional energies below 24 have support six or seven. For six edges the only label patterns below 24 are all fundamental (energy 18) or one \(n=2\) with the others fundamental (energy 23). The latter has five odd-labelled edges, which is forbidden: the local gauge center requires even odd-edge degree at every vertex, and any Eulerian subgraph on a finite bipartite graph has an even count of edges (sum its degrees on one part). The same reasoning excludes seven fundamental edges at energy 21. Six fundamental edges form a single simple length-six cycle, since an Eulerian edge set decomposes into cycles and this graph has girth four. Such a cycle in a \(1\times3\) ladder has exactly two rungs: four rungs would require at least four horizontal links (two rung steps cannot be consecutive on a simple cycle). Its four horizontal steps then run between rungs two columns apart, using exactly two bottom edges, so it is center **even**. The 8-edge fundamental outer perimeter (three bottom edges) attains 24 in the odd sector.

The exact integer companion enumerates all admissible labelings up to kinetic energy 24. Strip valency is at most three, so at each vertex the triangle inequality and even sum are necessary and sufficient for a single singlet. The census by (energy, center parity) is \((0,0):1,(12,1):3,(18,0):2,(24,0):1,(24,1):1\); this independently checks the floor assertions and the equality multiplicities.

## Orthogonal block comparison at real nonzero coupling

The three based square products are independent Haar under the fine Haar pushforward: choose all top horizontal links and all four rungs as a spanning tree, leaving the three bottom horizontal links each in its sole square. Conditional on the tree variables, multiplication by its fixed transports (with a possible inverse) maps the three independent remaining Haar variables to independent square products. This gives the elementary moment identities for \(x_i\) and the orthonormality of \(u_i=2x_i\).

On the codimension-one complement of the constant, use the orthogonal splitting \(P\oplus Q_{\rm e}\oplus Q_{\rm o}\), where \(P=\operatorname{span}(u_1,u_2,u_3)\) and \(Q_{\rm e},Q_{\rm o}\) are the remaining center-even/odd sectors. Here center parity is a decomposition of the **free** operator only: the potential flips it. Thus the magnetic perturbation has no diagonal blocks, and it does not connect \(P\) with \(Q_{\rm o}\). Its \(Q_{\rm e}\leftrightarrow Q_{\rm o}\) norm is at most \(3|t|\) by the pointwise Wilson trace bound. The \(P\to Q_{\rm e}\) norm squared is exactly \(5t^2/4\). Indeed with \(W=\sum_i x_i\),
\[
 Q_{\rm e}W u_i=2\left(x_i^2-\tfrac14+\sum_{j\ne i}x_i x_j\right).
\]
Independence and \(\mathbb E x_i^2=1/4,\ \mathbb E x_i^4=1/8\) show that these three vectors have Gram diagonal \(3/4\) and off-diagonal \(1/4\), largest eigenvalue \(5/4\). The missing constant component was removed by the codimension-one compression, not by neglecting its coupling on the full graph.

To certify the compressed spectrum above \(s<12\), first complete the quadratic form square in \(Q_{\rm o}\), whose kinetic floor is 24. The resulting effective \(Q_{\rm e}\) form is bounded below by \(b_s I\) where
\[
 b_s=18-s-\frac{9t^2}{24-s}.
\]
If \(b_s>0\), completing the \(Q_{\rm e}\) square yields positivity on the complete constants complement whenever
\[
 (12-s)b_s\ge 5t^2/4 .
 \tag{1}
\]
These are form inequalities for the actual full upper sectors, not a spectral truncation. Min--max taking the constant as the excluded one-dimensional space gives \(E_1\ge s\). For \(t=3,s=447/50\), the positive signed margin in (1) is \(2421/156875\). For \(t=4,s=158/25\) it is \(11044/138125\); for this same \(s\) both criteria improve monotonically as \(|t|\) decreases, giving the uniform bound on this coupling interval on this one graph.

For the vacuum, restrict the trial form to the span of the constant and \(u=(u_1+u_2+u_3)/\sqrt3\). The diagonal is \((0,12)\), and the off-diagonal is \(-t\sqrt3/2\) by the Haar moments. Thus \(E_0\le(12-\sqrt{144+3t^2})/2\le0\). Combining with the separately certified \(E_1\) gives the stated strict rational gap floors at 3 and 4. Conversely, compressing the full operator to the vacuum and all three traces yields Ritz \(E_1\le12\) for all real \(t\) on this graph. These conclusions use the same electric units as the two-square work (free square excitation 12); the seven-link two-square geometry and its narrower numeric enclosures are not used as estimates on this ten-link strip.

Replay the companion verify_three_square_strip_gap.py with Python 3. All label enumeration, margins, and final strict comparisons are exact integer/rational arithmetic. No graph-size-uniform bound is implied: the rough \(\|W\|_\infty\le3\) estimate explicitly used the number of plaquettes, and the relevant physical continuum limit was not estimated.
