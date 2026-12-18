# More of the actual Wilson spectrum: two extreme six-loop groups and all cross-slope transitions

December 18, 2026 UTC · Track A/C–D1 · fixed periodic compact SU(2) Hamiltonian in the strong-electric regime. The [first plaquette band bound](2026-12-18-wilson-first-band-dissipative-inverse-fifth.md) is not limited to that one cluster. At the true continuation of kinetic energy 9, all inter-slope transitions and **all transitions touching either extreme slope subgroup** have bounded original dissipative inverse fifth, uniformly in coupling down to zero and in the original thermal period for each fixed box. This is not a bound on the entire six-loop cluster or on the physical weak-coupling measure.

## 1. Full second kinetic cluster and its periodic first-order slope groups

Use \(K=-\frac12\sum_e\Delta_e\), \(W=\sum_p\operatorname{ReTr}U_p/2\), \(T(u)=K-uW\) and \(H=T(u)+3Vu\) as in the first-band proof, with \(L\ge8\) and \(V=L^3\). Work on the full physical Gauss space. On positive rest transitions the original signed mark is \(2uW/\sqrt V\), up to overall sign. The constant energy shift does not change the original period.

The **entire** physical energy-9 eigenspace of \(K\) consists of normalized fundamental characters on six-link simple loops. To check that there are no omitted spin configurations, work in \(2K\) units (budget 18). Every nonempty spin graph contains a cycle by the no-leaf Gauss rule and hence at least four edges. Four or more occupied edges with any highest weight at least 3 cost at least \(15+3+3+3=24\); one or more weight-2 edges alone would require solving \(8b+3a=18\), which has no solution with \(b>0\). Therefore there are six fundamental edges. Every fundamental vertex degree is even by the center action; a nonsimple support would contain at least two edge-disjoint simple cycles, which would cost at least eight edges. There are no length-six winding loops because \(L\ge8\). The six simple loops thus lift locally without wrap and are either planar rectangles or confined to a unique cube.

The [open-box slope graph](2026-11-30-full-six-loop-first-order-spectrum.md) extends to this periodic kinetic derivative by local lift: parity allows only a two-adjacent-edge corner flip, its normalized Haar coefficient in \(P_9(0)WP_9(0)\) is \(1/4\), and a rectangle has no such flip. Indeed one flip plus its loop lies within a bounded cube or planar two-face stencil, so winding/periodic identification cannot add an edge to the graph. The planar rectangles number \(6V\). Each unit cube contains the independent 16-loop block, with four antipodal omissions and twelve adjacent omissions. The squared \(4\times12\) incidence matrix is \(4I+2{\bf1}{\bf1}^{\mathsf T}\). Thus the normalized slope groups of \(-P_9(0)WP_9(0)\) are
\[
 0:14V,\qquad s=\pm1/2:3V\ {\rm each},\qquad s=\pm\sqrt3/2:V\ {\rm each}.
\]
In particular either extreme group is the regular representation of translation with one local eigenvector per cube. This is an exact statement about the kinetic derivative in the periodic Hamiltonian. It does not assume the earlier discrete transfer growing-box approximation for the present period.

## 2. Actual cross-slope spacing and exact no-transition extreme subgroups

Apply the [same analytic parallel transport](2026-12-18-wilson-first-band-dissipative-inverse-fifth.md) to the true Riesz continuation of \(K=9\), using the spectral grid and the norm bound \(\|W\|\le3V\) on a disk of radius \(c/V\); see [Kato, VII](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=429). As before \(F(u)-9I\) is bounded analytic, \(F'(u)=-J^* WJ\) on the transported cluster for real \(u\), and both transport and spectral projectors intertwine spatial translations. Write \(F(u)=9I+uF_1+O(u^2V^2)\). Then the effective slope operator \((F-9I)/u\) extends analytically to \(u=0\) with the preceding slope matrix \(F_1\). At \(0<u\le c_2/V^2\) with \(c_2\) small, its five clusters are separated uniformly; in actual energies this gives cross-slope Bohr separation at least \(c_3 u\). This is a separation of the exact interacting eigenvalues divided by the actual coupling and with no auxiliary generator substituted.

Each continued extreme slope projector has rank one on **every** translation character: spectral continuation within the character is valid because it commutes with translations, and the rank cannot change through the separated slope window. Exact homogeneity forbids rest-source entries between distinct characters. Within one such group on a given character there is only one state. Thus strict positive rest transitions **inside either extreme slope group** vanish exactly at all these couplings, without a spacing estimate for its actual internal dispersion. There is no such multiplicity-one argument for the middle three groups.

## 3. Exact signed subtraction and thermal debit

On the complete \(K=9\) continuation, subtract the exact function \(F-9I\) of that generator from \(uF'\) before testing strict positive frequency:
\[
 \|uF'-(F-9I)\|\le C u^2 V^2 .
\]
This follows directly from analyticity and the order-one cancellation, without the even-cluster assumption from the first plaquette band. The corresponding original signed rest residual, including the factor \(2/\sqrt V\), has squared operator norm at most \(C u^4 V^3\). For transitions inside the band but between distinct slopes, use the actual full Gibbs probabilities \(p_i\) and \(1-e^{-B\omega}\le B\omega\). Their original dissipative inverse-fifth contribution is at most
\[
 C (c_3u)^{-4} u^4 V^3\, B \rho_B(P_9(u))
 \le C V^3[1+\log(22V)] .
\]
For the last bound the entire rank-\(22V\) cluster lies at least 4 above the exact vacuum at these couplings, so \(\rho_B(P_9(u))\le\min(1,22V e^{-4B})\) with the full partition unchanged. This only cools the specified excited cluster; it does not assume the extensive full heat trace is small. Transitions between the band and any other cluster have absolute nonzero separation and have contribution at most \(C u^2 V\) by the bounded magnetic representative and normalized thermal weights. Taken with the exact internal extreme exclusions, this pays **every** transition touching either extreme cluster. It also pays cross-slope transitions involving the other groups, while not paying transitions internal to one of those other groups. Dissipative, not forward.

## 4. Why this does not give a generic same-slope estimate

Take an analytic two-level comparison at common positive energy, \(F=9I+u^2\,\mathrm{diag}(1,-1)+u^3\begin{pmatrix}0&1\\1&0\end{pmatrix}\). Its first-order slopes coincide. The exact eigenbasis gives \(\omega=2u^2\sqrt{1+u^2}\) and \(|(uF')_{+-}|=u^3/\sqrt{1+u^2}\). At fixed original \(B>0\) and a fixed vacuum spectator, the dissipative inverse-fifth term is of order \(u^{-2}\). Parity of the full eigenvalues does not fix the problem; here the higher coefficient does not commute with the low-order spectral geometry. This finite comparison is not an actual Wilson lower bound. It shows why applying the cross-slope norm estimate to the middle same-slope clusters without a new selection or signed cancellation would be invalid. First-order constants here do not furnish any statement along the continuum weak-coupling path, and the explicit \(V^3\) debit prevents an infinite-volume conclusion.

[Independent arithmetic fixture](verify-wilson-six-loop-extreme-rest-moment-2026-12-18.mjs) performed 61,998 exact periodic-cycle and slope-rank checks on \(L=8,10\). The analytic proof propagates the exact rank, source and Bohr spacing to the true Hamiltonian; the fixture does not diagonalize it. No continuum/source calibration, frozen-manuscript change, full inverse moment or mass-gap proof.
