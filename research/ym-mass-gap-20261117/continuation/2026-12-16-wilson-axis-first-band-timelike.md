# A genuine timelike interbranch Wilson line in the first electric band

December 16 UTC · Track A D1 · base 8342f169aae757d003924cf736aa76637ea74e1c · ordered time limit at fixed spatial spacing; along explicitly restricted strong-electric paths. Not a continuum stress theorem.

**Result.** In the true isolated \(K=6\)-continuation of homogeneous compact Wilson SU(2) on even \(L^3\) tori, take \(g=L^{-\gamma}\), \(0<\gamma<1/2\), \(\theta=2\pi/L\), \(k=\theta e_1\). There is an actual incoming trivial cubic state at momentum zero and outgoing transverse-even state on the *other* branch at momentum \(k\) with
\[
 \omega=E_b-E_a=(1/14+o(1))g^2,\qquad
 \big|\langle b,S(k)a\rangle\big|=(\sqrt2/6+o(1))\theta^2/\sqrt V .
\]
Here \(S\) is precisely the complete endpoint/corner-smeared signed Wilson cell, Fourier normalized by \(V^{-1/2}\). Thus \(\omega/|k|\to\infty\) in the declared cell units. At every fixed original \(B>0\) this is a strictly positive thermal contribution, with the genuine full Gibbs partition intact. The previous body-diagonal exclusion still holds there; it does not extend even to this elementary axis transfer. This example differs from the earlier spacelike **same-branch** calculation, which used \(g=L^{-8}\), and from timelike rest lines in higher bands.

## 1. Branches and direct coefficient

Use \(H=K-gW\) modulo the scalar in the positive Wilson action, as in the [ordered compact construction](2026-12-14-wilson-submagnetic-low-shells.md), in the [Kogut–Susskind Hamiltonian convention](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). Let \(P=P_6\) and write the Fourier basis of single plaquettes by face-center convention. The second-order actual Hamiltonian symbol on \(P\), modulo a scalar, is \(-\Gamma^*\Gamma/168\) by the [verified first-shell incidence calculation](2026-12-14-wilson-even-torus-rest-window.md). At \(\theta e_1\) the reflection swapping the two transverse axes gives a two-dimensional even block, the coordinate normal to \(e_1\) and the symmetric pair of transverse normal types. In that block
\[
 M_\theta=\Gamma^*\Gamma=
 \begin{pmatrix}8&4\sqrt2 c\\4\sqrt2 c&8+4c^2\end{pmatrix},
 \quad c=\cos(\theta/2).
\]
At zero its eigenvalues are 16 and 4 with unit eigenvectors \(u=(1,\sqrt2)/\sqrt3\), \(v=(\sqrt2,-1)/\sqrt3\). Choose the incoming branch near \(u\), and the smaller-\(M\) even outgoing branch near \(v\). The minus sign in the Hamiltonian makes the outgoing energy higher by \(12g^2/168+o(g^2)\).

The **literal** corner/endpoint electric matrix of \(\sqrt V S(k)\) on \(P\) at order \(g^0\) is \(F_\theta=6\operatorname{diag}(1,c)\), not an arbitrarily chosen identity. Each loop has kinetic weight \(3/2\) on each edge, and its four edge averages sum to four times its corner mean. The leading magnetic part is at positive order in \(g\), not discarded from the final comparison. Write \(x=\theta^2\) and orient the even outgoing branch continuously with \(v\) at \(x=0\). Then
\(v^\top M'_0 u=\sqrt2/6\), the derivative of the smaller-eigenvalue vector along \(u\) is \(-\sqrt2/72\), and \(v^\top F'_0 u=\sqrt2/4\); primes here are with respect to \(x\). Therefore
\[
 v(\theta)^\top F_\theta u
  =(\sqrt2/4-6\sqrt2/72)\theta^2+O(\theta^4)
  =(\sqrt2/6)\theta^2+O(\theta^4).
\]
This tests the sign of the eigenvector rotation and the phase convention separately. The absolute value is convention independent.

## 2. Why the coefficient survives with \(gV\) large

The earlier analytic disk with radius \(O(V^{-1})\) is **not** sufficient here. Use the [finite linked normal form with graph-domain control](2026-12-14-wilson-submagnetic-low-shells.md#2-a-finite-linked-normal-form-with-its-actual-error-paid), with a fixed order \(r>1+8/\gamma\), increased if necessary to meet its separation hypothesis. All coefficients and generators are translation/cubic covariant since the induction uses only the covariant input, kinetic grade and linked commutators. Write the rotated exact Hamiltonian as \(H_d+R\), with \(H_d=K+\sum_{j=1}^r g^jD_j\) and \(\|R\|\le C_r g^{r+1}V=\epsilon\). Subtract the common vacuum scalars in \(H_d\). The remaining diagonal terms commute with \(K\) and have relative-form bound \(C_rgK\); the resulting \(H_d\) and \(K\) graph norms are uniformly equivalent. The entire first band is uniformly separated. On its fixed contour the resolvent identity in the \(K\)-graph norm gives \(\|P'-P\|+\|K(P'-P)\|\le C\epsilon\) for the rotated true band. Indeed \(K(z-H_d)^{-1}\) is bounded uniformly there, and the other exact resolvent is uniformly bounded. The canonical polar identification has the same graph error and all exact symmetries. The compressed Hamiltonian differs by \(O(\epsilon)\) in norm; this follows either by contour integrating \(z(z-H)^{-1}\) after common scalar removal or using the graph-norm projection estimate.

For the unnormalized mark \(T(k)=\sqrt V S(k)\) the unbounded part \(\mathcal K(k)\) obeys \(\|\mathcal K(k)w\|\le\|Kw\|\) because the commuting single-link kinetic operators are nonnegative and all coefficients have modulus at most one. The bounded magnetic part is \(O(gV)\). The finite conjugation expansion has a graph-norm remainder at most \(C_r g^{r+1}V(1+gV)\). Here are the support and domain details, since a bare unbounded source cannot simply be treated like \(W\):

* Start each commutator at one link kinetic operator (bounded relative to the graph norm of the corresponding local kinetic sum) or at one bounded plaquette. Each local generator and its commutator with the kinetic sum on its own support is bounded, by the linked grade construction. It is then bounded on the \(K_X\) graph norm of any union \(X\) containing that support, with a constant uniform over translations.
* For overlapping supports, the commutator is graph-bounded on the union: compose the graph-bounded generator with the relatively bounded insertion in one order, and the bounded generator with the graph-to-Hilbert insertion in the other. Disjoint such terms commute on the product domain. Iterate for finitely many brackets; anchored density is \(O_r(V)\), all support radii are finite at fixed order. The finite integral conjugation remainder is estimated from these graph bounds and \(\|K e^{s\mathcal A} w\|\le\|Kw\|+C_rgV\|w\|\) for \(|s|\le1\), which follows from bounded \([K,\mathcal A]\). The finite Taylor expansion is in the graph-to-Hilbert sense via the integral formula on the invariant domain; no raw high derivative in operator norm is assumed.
* Compress each finite coefficient to \(P\). After subtracting the local vacuum scalar, the compression is a finite-range translation stencil for a single plaquette, as in the [body-diagonal proof](2026-12-16-wilson-body-diagonal-first-band.md). Indeed a diagonal correction vanishes away from the plaquette, and an off-diagonal correction must meet all unmatched fundamental edges by link-center parity. Every anchored coefficient is bounded on this finite-energy shell. Fourier symbols are smooth with bounded derivatives of any fixed order, uniform in \(L\) for fixed normal-form order. At nonzero \(k\) the sum of the removed scalar is exactly zero; at \(k=0\) it changes no interbranch matrix.

In the transverse-even fiber the separated eigenvalues of the divided Hamiltonian symbol after subtracting its common leading constant approach those of \(-M_\theta/168\) in \(C^2\), with error \(O(g)\) on a fixed sufficiently small angle interval. The normalized eigenvectors can be chosen smooth with uniform \(C^2\) control and the same \(O(g)\) comparison using finite-dimensional Riesz projectors; the odd transverse fiber is separate by exact symmetry even if an eigenvalue coincides. At incoming momentum zero the trivial cubic branch is exact and at \(\theta=0\) the other branch is in the standard cubic summand. The approximating interbranch source vanishes at \(\theta=0\) at **every** order by cubic covariance, also after coherent summation of orders. Both the symbol and the chosen vectors are even under \(\theta\mapsto-\theta\): spatial inversion of the face-centered scalar plaquette basis introduces no phase, and the \(S(k)\) insertion transforms to \(S(-k)\). The centered symbol statements extend off the grid for the finite stencils by the inversion pairing of offsets. The \(C^2\) comparison of the finite source with its \(g=0\) limit, **together with** its exact vanishing value and first derivative at zero, implies an \(O(g\theta^2)\) coefficient error, not an \(O(g)\) error at the smallest grid transfer.

Finally, the polar graph error in the unnormalized compressed source is \(O(\epsilon(1+gV))\). Within the true even fibers the eigenvector errors relative to the finite symbols are \(O(\epsilon/g^2)\) by the order-\(g^2\) branch separation; the finite compression after scalar removal has bounded norm. Even the looser bound \(C_rg^{r-1}V^2\) controls these operator, graph and branch errors for \(g\le1,V\ge1\), and is \(o(\theta^2)\) by \(r>1+8/\gamma\). This establishes the original source coefficient and true energy statement, not just a finite effective-matrix calculation.

## 3. Original period, positivity and limits

The exact positive commutator line for this pair is
\[
 (2/36+o(1))\,\theta^4 V^{-1}
   \frac{e^{-B E'_a}}{Z_B^*}\,(1-e^{-B\omega}),
\]
where the prime and partition use the common harmless energy shift. No remaining states have been removed from \(Z_B^*\). The estimate of the matrix element is independent of \(B\); the Gibbs factor is not estimated uniformly along all thermal/cooling or volume paths. Positivity means other energy pairs do not undo this contribution. Removal of the exact zero-frequency block does not touch it. The result is a finite-regulator counterexample to extending a symmetry-line exclusion to all low momenta; the selected line's weight can still vanish as volume grows. It does not settle the full physically normalized scalar inverse moment or preclude a continuum gap. The [earlier two-to-two comparator](2026-12-16-timelike-two-pair-thermal-soft-floor.md) addressed a different thermal mechanism. The [cross-check](verify-wilson-axis-first-band-timelike-2026-12-16.mjs) uses independently normalized eigenvector and determinant evaluations, controlled small grid angles, and the distinct error-scale conditions (39 fixtures); it does not verify a continuum limit.

**Decision:** A second pure line-selection mechanism is insufficient. Pivot to estimating the interacting source weight (not just allowed kinematics) in genuine multiplicity-bearing thermal sectors. Preserve the earlier diagonal theorem and this axis counterexample together.
