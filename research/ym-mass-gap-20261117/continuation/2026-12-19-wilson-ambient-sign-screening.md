# Ambient screening of the Wilson center-sign conditional stress covariance

December 19 UTC · Track A C/D1. Original isotropic compact SU(2) Wilson law at its original periodic time and volume. Each side is a multiple of eight. No conditioning of the actual measure on a good-background event; cube defects, weak plaquettes and all winding sectors are included. The result bounds **the averaged conditional covariance**, not the covariance of the retained means.

## 1. Negative plaquettes are sparse under the original law

Write \(Y_p=\beta\,\operatorname{tr}(U_p)/2\) and \(d_p=1_{\{Y_p<0\}}\), at \(\beta\ge1\). Tile with side-four blocks, bounded by integer-coordinate reflection planes; define the block event that at least one plaquette with every vertex strictly inside the block has \(d_p=1\). The event is reflection invariant within the block and does not use a boundary link.

For any integer-coordinate reflection, the two half tori meet along the two fixed planes. No plaquette has vertices strictly on both sides, since plaquette width is at most one. Given links lying in the fixed planes, the two reflected half measures factorize with identical conditional densities; Haar is invariant under reversal of an oriented link and the real plaquette trace is unchanged. Common boundary action is a positive measure factor. This proves the requisite site-reflection Cauchy–Schwarz directly for the Wilson link variables.

Here is the particular chessboard inequality used, including the application to blocks with geometric shared boundaries. Let \(M=V/4^4\), \(Z_B\) be the probability of the block event in all M blocks, and \(S\) a set of selected blocks. Then \(P(B\text{ in }S)\le Z_B^{|S|/M}\). To see this, maximize \(P(B\text{ in }S)/Z_B^{|S|/M}\) over patterns, with ties broken by the greatest number of agreeing nearest-neighbor block edges counted with periodic multiplicity. Reflection Cauchy–Schwarz bounds the square of this ratio by the product for patterns formed by copying either half across the reflection; the copied block counts sum to \(2|S|\). Both reflected patterns are therefore maximizers. Their combined agreement count is twice the initial count plus two for each mismatched edge crossing either cutting plane: within halves each original edge is counted twice, while at the planes reflected states agree. If the maximizing pattern were nonconstant, choose a cutting plane crossing a mismatch, contradicting the tie break. The two constant patterns give ratio 1. Here \(Z_B>0\) since one can enforce a negative interior plaquette in each block by independent assignments to disjoint sets of interior links, with open neighborhoods. This is the site-reflection version of the ordinary chessboard principle; compare [Biskup, Theorem 5.8](https://www.math.ucla.edu/~biskup/PDFs/papers/Biskup-Prague-notes.pdf#page=44).

In the deficit convention \(Z_{\rm W}=\int e^{-\beta\sum_p(1-\operatorname{tr}(U_p)/2)}\,dU\), all \(M\) bad blocks force deficit at least M with disjoint witness plaquettes. For a partition lower bound, require each link to lie within geodesic angle \(\beta^{-1/2}\) of identity. Its Haar probability is \(\ge c\beta^{-3/2}\); the product plaquette angle is at most \(4\beta^{-1/2}\), giving \(\beta(1-\cos\theta_p)\le8\). There are \(4V\) links and \(6V\) plaquettes. Hence \(Z_{\rm W}\ge(c^4 e^{-48}\beta^{-6})^V\). It follows that \(Z_B^{1/M}\le u_\beta=\min(1,C\beta^{1536}e^{-\beta})\), with a fixed \(C\). The prefactor is deliberately crude; all that follows uses \(u_\beta\to0\).

For any specified set of distinct plaquettes select their largest class according to their common anchor modulo four and one of six orientations. This retains at least \(\lceil m/K_0\rceil\) of m plaquettes, \(K_0=6\cdot4^4=1536\). Shift the tiling so the residue anchor is one lattice unit inside its associated block in each coordinate; all retained plaquettes now have strictly interior vertices, in distinct blocks. Thus their simultaneous negativity, and therefore negativity of all m specified faces, has probability at most \(u_\beta^{\lceil m/K_0\rceil}\). No stochastic independence of these plaquettes is claimed.

## 2. Conditional switching after integrating over the actual background

Keep **all** SO(3) link values \(Q\). Given \(Q\), draw Wilson lifts \(d,d'\) independently from the same actual affine sign distribution \(d=\eta+\delta z\), with weights \(\prod_{p:d_p=1} e^{-2\beta r_p}\), \(r_p=|\operatorname{tr}U_p|/2\). A reference on the periodic constraint is [Alexandru–Haymaker, §§2–3](https://arxiv.org/pdf/hep-lat/0009011#page=2). Although \(d,d'\) generally become dependent after \(Q\) is integrated out, **each** still has the original unconditioned Wilson law. This observation replaces a bound on the probability of good \(Q\).

In the conditional covariance identity for \(d_p,d_q\), the integrand is \((d_p-d'_p)(d_q-d'_q)/2\). The disagreement \(d\triangle d'\) is closed in the dual complex even if \(\eta\) is not closed. Every dual edge-connected component is separately closed. The component containing p, if null-homologous and not containing q, can be toggled in both replicas by a link coboundary, exchanging their signs there. All other signs and the product weight remain unchanged. This pairs the covariance contributions to zero, exactly as in the [earlier unfrustrated switch](2026-12-19-wilson-center-switch-conditional-covariance.md), but without restricting \(Q\). The two exceptional events are:
1. p and q belong to the same component of the union of negative plaquettes \(d\cup d'\);
2. the union component at p contains a closed disagreement component with nonzero homology. It then contains at least \(L_*^2\) faces, \(L_*=\min_i L_i\), by projection onto a coordinate two-torus with odd degree.

The \(\beta\)-weighted original trace satisfies \(Y_p=\beta r_p(1-2d_p)\). Pointwise in \(Q\), the absolute conditional covariance is at most \(2\beta^2\) times the conditional probability of the union of the two events. This retains the complete signed electric/magnetic insertion; no sign assumption on its a priori coefficients is imposed.

## 3. Two correlated replicas, distance and source bounds

For any specified set of m faces, cover the event that all are in the negative union by the \(2^m\) assignments to one replica at each face. Each assignment contains at least \(\lceil m/(2K_0)\rceil\) faces from one common replica, residue and orientation bin. Those faces pay the single-replica bound above after averaging \(Q\), regardless of anything the second replica does. The negative-union occupancy probability is at most \(2^m u_\beta^{\lceil m/(2K_0)\rceil}\).

The dual face graph has degree at most \(\Delta=20\) and at most \(\Delta^{2(m-1)}\) connected sets of m faces through any specified face (deterministic spanning-tree traversal). Use \(K=2K_0\), \(\lceil m/K\rceil\ge 1/2+m/(2K)\) for \(m\ge1\), and set \(\rho=2\Delta^2 u_\beta^{1/(2K)}\). For sufficiently large \(\beta\) such that \(\rho<1\), if \(\ell=\operatorname{dist}(p,q)\) in this graph,
\[
 {\mathbb E}_{Q}\big|\operatorname{Cov}(Y_p,Y_q\mid Q)\big|
 \le \frac{2\beta^2 u_\beta^{1/2}}{\Delta^2}
 \left(\frac{\rho^{\ell+1}}{1-\rho}
             +\frac{\rho^{L_*^2}}{1-\rho}\right).
\]
Indeed the first event has a connected set containing both of size at least \(\ell+1\); for the second, take a connected subset of the large component through p. This is an actual original-law estimate for all weak or defect-bearing lifts, including their genuine Wilson weights. It never deletes an open sheet terminating at a defect.

There is also a useful stronger row-count variant: in the first event a rooted animal of size m accounts for at most m possible q; sum over the animal in place of summing \(\rho^{\ell+1}\) over q. The absolute row sum is at most
\[
 \frac{2\beta^2 u_\beta^{1/2}}{\Delta^2}
 \left(\sum_{m\ge1} m\rho^m
             +6V\sum_{m\ge L_*^2}\rho^m\right).
\]
It is volume-uniform at fixed bounded aspect ratio for sufficiently large \(\beta\). Symmetry yields the same column bound. Arbitrary signed packets \(F=\sum_pa_p(\beta-Y_p)\), \(G=\sum_qb_q(\beta-Y_q)\) consequently have averaged absolute conditional covariance at most that row bound times \(\|a\|_2\|b\|_2\). For separated supports the pointwise estimate instead gives the stated exponential at their minimum graph distance times \(\|a\|_1\|b\|_1\). At strictly positive fixed physical separation on a refining bounded physical box this beats any polynomial normalization cost along \(\beta\to\infty\) with \(\log\beta=o(a^{-1})\) (in particular logarithmic \(\beta\)); \(L_*^2\) is the preserved winding debit. In this use the physical time and volume were never changed. These bounds include diagonal spatial cross terms and do not require conditional reflection positivity of the signed source.

## 4. What remains

The [exact fixture](verify-wilson-ambient-sign-screening-2026-12-19.mjs) executed 1,494,560 assertions on reflection-folding agreement counts, affine defective switch identities with nontrivial homology, and the union cost inequality. It first rejected an incorrect factor of two in the cut-edge fixture; the corrected fixture exhausts all binary \(4\times4\) patterns under both sets of mirror cuts. The proof above supplies the Wilson step, not a numerical Wilson or continuum simulation.

Total covariance still has the term
\[
 \operatorname{Cov}_{Q}(\mathbb E_{\rm W}[F\mid Q],\mathbb E_{\rm W}[G\mid Q]).
\]
It contains the ordinary adjoint magnitudes and the Q-dependent conditional sign means with all cross terms. This calculation does not bound it, assign a positive Bohr measure to the separated conditional piece, or establish the inverse-5/2 moment. The Maxwell test has no center restoration term; it can be entirely in the retained channel. Similarly hidden neutral states, coherent background curvature and log-soft spectral tails are not excluded. Unlike the previous strong-sector result, **there is no need to estimate how much probability is on the event that every plaquette is strong** to pay this conditional term. The decisive next estimate is for the complete retained signed mean, preserving its relative physical normalization.
