# Paper II B.2: five-cut exclusion has exponentially slow cyclic realization

December 22 UTC · internal Track B2. Same six-carrier SU(2) gauge-singlet Hilbert product, both admitted raises, and literal quarter cutoff of the [assembled B.2 theorem](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md). This is a limitation of a proposed implementation by consecutive hard deletions, not a Wilson transfer or source-energy bound.

**Result.** For the actual five-cut star at X, the positive penalty \(L=\sum_{e\ni X}P_e\) has at least
\[
 d_n=(\lfloor n/256\rfloor+1)(\lfloor n/2\rfloor-\lceil n/3\rceil+1)
\]
strictly positive eigenvalues at most \(C e^{-n/160}\) for sufficiently large n, uniformly in both raises. The same result holds for every subfamily of that star containing Xb and Xc. For an arbitrary sequence of m individual hard deletions \(I-P_e\) from that subfamily, the difference from the exact simultaneous surviving projector has at least \(d_n\) singular values at least \((1-C'\sqrt m\, e^{-n/320})_+\). In particular no polynomial number of sweeps gives label-uniform operator approximation, in any ordering, even though the common survivor has an exact algebraic description.

## Proof on the actual invariant Hilbert space

1. Write \(U_e=\operatorname{ran}(P_e)\) and \(S:\bigoplus_e U_e\to\mathcal I,\ (u_e)\mapsto\sum_e u_e\), where the domain is the **orthogonal external** direct sum. The star consists of Xa, Xb, Xc, Xd and XY. Every two distinct edges meet at X. There are no nontrivial size-two matchings on any star subfamily. The hereditary exactness theorem in assembled B.2 §1 therefore makes \(S\) injective. This uses the actual injectivity of the augmentation without its matching relations; pairwise zero intersection alone would not suffice.
2. Use only the input from the [December 14 extensive angle result](PAPER-II-EXTENSIVE-ANGLE-OBSTRUCTION-2026-12-14.md), §§2–3. It provides \(d_n\) orthonormal principal pairs \(u_i\in U_{Xb},v_i\in U_{Xc}\) with cross inner products \(\langle u_i,v_j\rangle=c_i\delta_{ij}\), \(1-c_i\le C e^{-n/160}\). The vectors \((u_i,-v_i)/\sqrt{2}\) are orthonormal in the domain of \(S\), and their images are orthogonal with squared norms \(1-c_i\). Thus min–max gives at least \(d_n\) small eigenvalues of \(S^*S\), with none of these equal to zero by step 1. The nonzero spectra of \(S^*S\) and \(SS^*=L\) agree with multiplicity. This pays the positive-eigenvalue claim for all eight eligible subfamilies (the three non-test spokes are optional; there is no bc edge).
3. Let \(K=\bigcap_e\ker P_e\), \(R\) its orthogonal projector, and \(W\subset K^\perp\) be a \(d_n\)-dimensional small spectral subspace of \(L\). For a unit \(w\in W\), every \(\|P_e w\|\le \sqrt{C}e^{-n/320}\) by the positive energy identity. Set \(x_0=w,\ x_j=(I-P_{e_j})x_{j-1}\). Orthogonality gives \(\sum_j\|P_{e_j}x_{j-1}\|^2=1-\|x_m\|^2\le1\), including arbitrary repeated visits. Taking the scalar product of \(w\) with \(\sum_j(x_{j-1}-x_j)\), then using Cauchy–Schwarz across visits, gives
\[
 |\langle w,w-x_m\rangle|\le
 \Big(\sum_j\|P_{e_j}w\|^2\Big)^{1/2}
 \Big(\sum_j\|P_{e_j}x_{j-1}\|^2\Big)^{1/2}
 \le\sqrt{mC}\,e^{-n/320}.
\]
Since \(Rw=0\), \(\|x_m-Rw\|\ge\operatorname{Re}\langle w,x_m\rangle\); the singular-value min–max principle gives the asserted lower bound. This also covers sequences that omit cuts, though it only challenges algorithms using the specified family to approximate that family's simultaneous survivor.

## Prior credit, falsification and scope

[Kayalar–Weinert, Theorems 1 and 2, pp. 47–48](https://www.academia.edu/62612942/Error_bounds_for_the_method_of_alternating_projections) already give the error-operator restriction and the exact two-subspace rate. Generic projection, contraction, and singular value principles used here are standard. [Livine–Speziale §3](https://arxiv.org/pdf/0705.0674#page=7) supplies prior coherent-intertwiner geometry; it is not a theorem about this literal hereditary family. The incremental comparison is transfer of a many-direction two-range obstruction to the **larger actual five-range** positive penalty and arbitrary deletion orders, via absence of augmentation relations. No claim of scientific priority or external review follows.

The same proof **does not** extend merely by adding the other six cuts. Those add genuine disjoint-matching relations to \(\ker S\), so min–max in the external sum could select exact zeros. For example in a plane take two distinct nearly coincident lines and add the whole plane as a third range. The sum of all three projections then has smallest eigenvalue \(2-c\ge1\) although the two lines have a principal cosine \(c\) near one; the three-subspace synthesis also acquires an exact kernel. This example rejects the inference from pair data without matching-kernel control. Neither our positive penalty nor the toy comparator is the physical Hamiltonian: small penalty eigenvalues do not imply physical light states, and no stress-trace estimate, inverse moment, readiness or mass-gap status changes.

[Exact fixture](verify-paper-ii-b2-five-cut-soft-penalty-2026-12-22.mjs) checks the named subfamilies, dimension inequality, and rational spectral counterexample. It complements, not replaces, the analytic proof and prior exact coherent-angle fixture.
