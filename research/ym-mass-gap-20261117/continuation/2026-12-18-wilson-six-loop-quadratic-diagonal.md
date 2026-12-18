# Exact vacuum-relative quadratic diagonal for all compact Wilson six-loop shapes

December 18, 2026 UTC · Track A/C–D1. On the actual even periodic SU(2) Wilson Hamiltonian at fixed \(L\ge8\), the full bare \(K=9\) quadratic matrix has three exact vacuum-relative diagonal entries in the normalized loop basis: \(-1/42\) for a planar rectangle, \(7/192\) for an adjacent-omission cube loop, and \(17/448\) for an antipodal-omission cube loop. The complete trace is \(25V/56\), after subtracting the true vacuum energy to quadratic order. These are matrix entries and a trace identity, **not** individual interacting eigenvalues or Bohr separations.

## 1. Why the calculation isolates a finite Haar problem

Use \(K=-\frac12\sum_e\Delta_e\), a fundamental link costs \(3/2\), a spin-1 link costs 4, and \(T(u)=K-uW\) with \(W=\sum_p \chi_p/2\), \(\chi_p=\operatorname{Tr}U_p\). The additive action constant cancels vacuum-relative. The [actual six-loop cluster](2026-12-18-wilson-six-loop-extreme-rest-moment.md) has projection \(P=P_9\) and orthonormal fundamental loop characters \(\chi_C\). The true quadratic coefficient in the Kato parallel frame is \(PWRWP\), with \(R=(1-P)(9-K)^{-1}(1-P)\) denoting the reduced resolvent (the operator in parentheses is inverted only on the complement). This follows by differentiating the Riesz projection, equivalently solving the first-order off-block equation; see [Kato, II §§2 and 4](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf). Parity on each independent link shows that \(\langle (\chi_p/2)\chi_C,R(\chi_q/2)\chi_C\rangle=0\) unless the two plaquettes have identical boundaries, hence \(p=q\). The reduced resolvent commutes with link-center flips. The analogous vacuum coefficient is exactly \(-3V/24\): each distinct plaquette gives an orthogonal norm-squared \(1/4\) in energy 6. Subtracting it adds \(1/24\) to every plaquette's diagonal debit.

## 2. Pay both representation channels

If a face and a six-loop have no common link, their product norm squared is \(1/4\), all ten occupied links are fundamental, and the contribution is \( (1/4)/(9-15)=-1/24\); it cancels the vacuum debit. Sharing vertices without sharing links is included here.

For a common connected edge path of \(m\in\{1,2,3\}\) links, the two complementary routes use mutually disjoint sets of independent Haar links, also independent of the common path. Regard their holonomies and the common path holonomy as three Haar variables. Integrating over the complementary routes yields squared product norm \(1/4\). The singlet projection on the common path contracts the two traces to one-half of the complementary closed trace, with a further one-half from the inserted plaquette. Its norm squared is \(1/16\). The remaining norm squared \(3/16\) carries spin 1 on **each** common link: decomposition in the two representations of the common path variable, followed by the matrix product along the path, has the same representation on every constituent link. There are no mixed-spin path terms. Remaining singly used links stay fundamental by the representation of each such edge, even at a crossing vertex.

The singlet energy is \(15-3m\) and the spin-1 energy is \(15+m\). The singlet term at \(m=2\) lies at \(K=9\) and must be removed by the exact reduced resolvent, not included as a formal pole. Thus the local bare and vacuum-relative entries, respectively, are
\[
\begin{array}{c|c|c|c}
m&\text{singlet debit}&\text{spin-1 debit}&\text{sum plus }1/24\\ \hline
1&-1/48&-3/112&-1/168\\
2&0\ \text{(removed)}&-3/128&7/384\\
3&1/48&-3/144&1/24.
\end{array}
\]
Dropping the spin-1 channel would change even the relative signs; its contribution exactly cancels the bare singlet term at a three-edge overlap.

## 3. Exhaustive geometry and what remains

A two-square planar rectangle overlaps each constituent square in three consecutive edges; remaining touched faces share a single edge. An adjacent-omission cube loop is the boundary of two perpendicular faces. Each constituent shares three edges, two other faces meet its boundary in adjacent pairs, and all other touched faces meet in one edge. For example take the union of \(x=0\) and \(y=0\) cube faces: the other two-edge intersections are on \(z=0\) and \(z=1\). For opposite omitted corners, each face has three of its vertices present, inducing one two-edge path; all six such paths make the hexagon. No exterior face supplies a disconnected intersection: a face outside a unit cube shares at most its one edge unless it is a cube face, and with the planar two-square rectangle only its constituent squares can share two links. Every six-cycle has 24 link-face incidences on the periodic cubic lattice. Consequently the multiplicities for \(m=1,2,3\) are \((18,0,2),(14,2,2),(12,6,0)\) respectively. This gives the three entries stated above. Their counts \(6V,12V,4V\) give the full trace \(25V/56\). The trace is over the entire bare \(K=9\) matrix, not the trace of the compressed zero-slope restriction; that restriction can involve off-diagonal coefficients even in its trace.

This fixes the diagonal of an actual interacting coefficient and a check on any later complete matrix. The \(\Gamma\) multiplicity eigenvalues still require off-diagonal two-face channels and the projection to the cube kernel. Even an invariant matrix with unequal loop-basis diagonal entries can be scalar on the relevant multiplicity subspace; no spacing claim follows. Likewise the exact \(m=3\) cancellation rules out using path shortening alone to infer a same-band floor. The even two-level and Maxwell controls still stand. No weak-coupling physical calibration, original full stress moment or mass gap is established.

[Exact periodic geometry fixture](verify-wilson-six-loop-quadratic-diagonal-2026-12-18.mjs) reproduces the three overlap profiles on both \(L=8\) and \(10\), independently of the representative-shape argument, and checks the rational values (616,909 checks). The Haar-channel integrals and exact reduced-resolvent identity are analytic, not a fit.
