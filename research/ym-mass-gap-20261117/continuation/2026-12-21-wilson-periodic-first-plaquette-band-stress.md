# The original periodic Wilson first-plaquette band: exact splitting and scalar suppression

December 21 UTC · Track A A2/C/D1 · actual compact SU(2) on an even spatial cubic torus of side \(L\ge6\), continuous time, unit electric coefficient. All spatial faces and all physical spin networks are retained. In the first excited bare electric cluster, the leading interacting magnetic correction is an explicit matrix on elementary face loops. Its zero-momentum component splits at order \(g^2\), yet the complete signed homogeneous stress is **exactly dark between those split levels**. At other momenta an even-coupling symmetry gives a fourth-order source bound between distinct second-order slope groups. This concerns a fixed finite torus in the electric-dominated regime, not the isotropic continuum limit.

## 1. Full first kinetic cluster and genuine compact intermediates

Set \(H(g)=K+gV_m\), \(K=\sum_e(-\Delta_e)\) with Casimir \(n(n+2)\), and \(V_m=\sum_p X_p\) for \(X_p=\operatorname{tr}_{V_1}U_p\), the unnormalized fundamental trace. The common Wilson magnetic perturbation corresponds to \(g<0\) plus a stationary constant. Denote the spatial site count by \(v=L^3\). The original complete signed stress is \((K-gV_m)/\sqrt v\); at nonzero energy differences its exact matrix elements are those of \(-2gV_m/\sqrt v\), not a source with its electric term removed by convention.

At bare energy 12 the full Gauss space is spanned by the unit elementary fundamental face loops \(X_p\). A nonconstant support has no degree-one vertex; its minimum positive link label costs 3. Energy 12 therefore needs four spin-half links on a single four-cycle, since a spin-one link costs 8 and cannot combine to energy 12. There is no four-edge winding at the stated sizes, and the four-cycle is a plaquette with unique singlet at each vertex. Distinct face functions are orthogonal by a link parity flip; each has norm one under Haar. Denote this exact finite-rank projection by \(P\).

The analytic spectral compression has second coefficient
\[
 C=PV_m(1-P)(12-K)^{-1}(1-P)V_mP .
\]
In the \(X_p\) basis it is
\[
 C=\left(-\frac v4-\frac{11}{420}\right)I-\frac1{84}\,\mathcal A,
\]
where \(\mathcal A\) is elementary face adjacency by sharing an edge. Here are the complete contributions.

* A two-step transition between different \(p,q\) has only the ordered choices of perturbing faces \(p,q\). By the original link center parities the symmetric difference of those two perturbing face boundaries must equal \(\partial p+\partial q\). A distinct pair would give a nonzero closed mod-2 face chain of at most four faces. Each edge-connected component can be lifted to the cubic lattice (a face-adjacency circuit of length at most four cannot wind for \(L\ge6\)). A finite nonzero closed cubical two-chain there bounds a finite three-chain; a nonempty collection of cubes has at least the six boundary faces attained at coordinate extrema. Thus no such alternative pair occurs.
* Applying first the same face \(p\) and then \(q\) contributes \(1/12\) through the vacuum. The other term \(\chi_2(U_p)\) is orthogonal to \(\chi_2(U_q)\), by integrating a link unique to \(p\). In the other order the genuine intermediate vector is \(X_pX_q\). It has unit norm (each face has a link unique to it and successive Haar integration gives the two independent character norms). For edge-disjoint faces its bare energy is 24, giving \(-1/12\), which cancels. For faces sharing an edge its shared-link label is either 0 or 2. The projection onto 0 is \(\pm\frac12\) times the exterior six-edge trace by the fundamental Schur integral, hence has squared norm \(1/4\), and the label-2 complement has squared norm \(3/4\). Their energies are 18 and 26. The second order cross coefficient is \(1/12-(1/4)/6-(3/4)/14=-1/84\).
* On the diagonal, two perturbing faces must be the same by link parities. Acting by the marked face itself contributes \(1/12-1/20=1/30\) from \(X_p^2=1+\chi_2(U_p)\) and the n=2 loop energy 32. There are exactly twelve different adjacent faces contributing \(-2/21\) each, and \(3v-13\) disjoint faces contributing \(-1/12\) each. This gives the displayed diagonal, including the common extensive vacuum shift \(-v/4\). The second-order vacuum coefficient is also \(-v/4\).

## 2. Exact evenness and the true fourth-order scalar estimate

In the periodic even cube choose link signs \(\xi_i(x)=(-1)^{\sum_{j<i}x_j}\). Their face curl is \(-1\) on **every** plaquette. The corresponding unitary \(Z\) consists of actual link center flips, preserves Gauss invariance, fixes \(K\), reverses \(V_m\), and equals \(-I\) on \(P\) because every elementary fundamental loop changes sign. This works at the full compact Hamiltonian, not just on the electric band matrix. With the genuine spectral projection \(P(g)\) continuing the complete 12 cluster, transport by the Kato parallel isometry \(U(g)\) (see [Kato, Ch. II §4](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=127)), restricted to \(P\). The bounded perturbation gives analyticity for sufficiently small \(g\) on any fixed torus. Uniqueness for the parallel transport equation yields \(U(-g)=Z U(g)Z|_P\). Thus
\[
 A(g)=U(g)^*H(g)U(g)=12I+g^2C+g^4D+O(g^6).
\]
The parallel gauge gives \(U^*U'=0\) within the transported band; since \(H(g)\) preserves it, the derivative identity is \(A'(g)=U^*V_m U\). These identities follow either by the Riesz formula and differentiating the finite compression or on the common elliptic domain with the bounded magnetic deformation.

Between two moving groups with **different** eigenvalues \(c<c'\) of \(C\), subtract the exact stationary operator \(4(A(g)-12I)\) from \(2gA'(g)\). The remaining component equals \(4g^4D+O(g^6)\), so the original stress has amplitude \(O(g^4)/\sqrt v\) on the physical interval \(\omega=(c'-c)g^2+O(g^4)\). If \(Q_c,Q_{c'}\) are the exact second-order slope projections, the original dissipative inverse-fifth contribution of that group pair at fixed \(B>0\) has finite limit
\[
 \frac{16B e^{-12 B}}{v\,Z(0)}\,
 \frac{\|Q_cD Q_{c'}\|_{\rm HS}^2}{(c'-c)^4}.
\]
This follows from \(p_i-p_j=B\,\omega e^{-12 B}/Z(0)\,[1+O(g^2)]\) and the analytic slope projections from the isolated effective \(C+g^2D+\ldots\). Thus this claim is only for different second-order groups, not a uniform all-frequency inverse moment; the forward norm without the population difference can diverge like \(g^{-2}\) if that matrix element is nonzero. The bound does not assume it is nonzero. The analytic radius and constants need not be uniform in \(v\).

## 3. Inside the actual translation-invariant plaquette band

At momentum exactly zero the three uniform orientation sums form the permutation representation of the three coordinate axes, hence one trivial line and one irreducible two-dimensional standard representation. The Wilson dynamics and the original signed rest observable preserve translations and coordinate permutations. The parallel isometry is equivariant because the projection and its differential equation are. The adjacency restricted to these three orientations has eigenvalue 12 on the uniform line and 0 on the standard doublet: the unsigned incidence between the three edge and three dual face orientations has zero diagonal and off-diagonal entries 2 at momentum zero; its Gram minus \(4I\) is the face adjacency. Consequently the genuine singlet and doublet split by \(g^2/7+O(g^4)\) relative to each other, but the original scalar has **zero** matrix elements across them for every \(g\) for which the band remains isolated, by Schur's lemma. It has no positive-frequency within-doublet component either. This is an exact symmetry cancellation of a specific scalar transition in the interacting compact theory. It is stronger than reading off an electric occupation, while much narrower than an upper bound on the total zero-transfer-momentum stress: that total observable also accepts equal nonzero state momenta, other bands, and repeated second-order groups, none of which were removed from the Gibbs state.

The earlier [bright open two-square resonance](2026-12-21-wilson-hamiltonian-two-square-bright-resonance.md) lies in a different bare cluster with first-order splitting and nonzero complete scalar weight; it is not invalidated. Maxwell/log-soft comparators and hidden-state controls still apply. The new mechanism is exact symmetry and analytic slope cancellation in a physical periodic band, not evidence that the native scalar is globally dark or that its continuum inverse moment is finite.

[Exact replay](verify-wilson-periodic-first-plaquette-band-stress-2026-12-21.mjs): 1,620,030 face-pair, torus parity, adjacency and rational coefficient checks. The Haar calculation and Kato argument are analytic, not inferred from the fixture.
