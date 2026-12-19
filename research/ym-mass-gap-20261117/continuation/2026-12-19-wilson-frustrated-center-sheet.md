# A flat SO(3) Wilson background with a balanced mobile center sheet

December 19 UTC · Track A C/D1 · exact conditional control at the original finite period · falsification, not an ambient spectral claim

The [previous center-switch bound](2026-12-19-wilson-center-switch-conditional-covariance.md) assumed an unfrustrated SO(3) background with sufficiently strong plaquettes. The strength assumption alone cannot replace unfrustratedness, even at maximal strength: a projectively flat background with \(|\frac12\operatorname{Tr}\widetilde U_p|=1\) on every plaquette forces a mobile signed sheet. Its longest-wavelength nonconstant magnetic packet has nondecaying conditional time covariance in the fixed-regulator cold-coupling limit. The complete *homogeneous* signed mark instead cancels this sheet-motion effect exactly in the minimum configurations. Both facts matter: this is an obstruction to an all-packet pointwise estimate, not to the desired original rest estimate.

## 1. A genuine fiber of ordinarily periodic links

Take even periodic lengths \(L_0,L_1,L_2,L_3\ge4\) with time axis 3. Give the positive-direction seam links in direction 0 at \(x_0=L_0-1\) lift \(i\), and the seam links in direction 1 at \(x_1=L_1-1\) lift \(j\), using unit quaternions. All other links are identity. There are no twisted boundary conditions on the original ensemble. The SO(3) images of \(i,j\) commute (\(\pi\) rotations about perpendicular axes), while the SU(2) lifts satisfy \(iji^{-1}j^{-1}=-1\). The lifted field is \(+1\) on every plaquette except for negative \((0,1)\)-plaquettes at the two seam coordinates, one for each \((x_2,x_3)\). All projected plaquettes are identity.

The periodic Wilson conditional from the previous report is exactly the affine set of closed dual two-chains with the homology class of one coordinate \((2,3)\) sheet, with weight \(e^{-2\beta|d|}\) at equal plaquette couplings. Translations of the entire required sheet are allowed in the same class, without introducing any other winding class. The classical twisted-sector interpretation of an odd center-vortex sheet is described in [von Smekal and de Forcrand](https://cds.cern.ch/record/582419/files/0209149.pdf#page=1); here it arises by retaining this SO(3) background, not by altering the boundary conditions of the full Wilson integral.

Let \(A=L_2L_3\), \(N=L_0L_1\), and \(P=6NA\). The projection to the dual \((2,3)\) torus of every lifted occupancy has degree one mod two. Therefore at least \(A\) occupied faces are needed. If equality holds, every occupied face is parallel to \((2,3)\) and projects one-to-one onto its target grid of faces. Across each target edge, closure forces the two incident faces to have the same \((0,1)\) coordinates, as no other face is available to cancel the edge. Connectivity of the target then gives precisely a flat sheet. There are exactly \(N\) minima, one at every \((X,Y)\). Every cycle has even area on this even torus as shown previously, so all other configurations above the minimum have size at least \(A+2\). Hence, at each finite lattice, the conditional law approaches the uniform law on those \(N\) positions as \(\beta\to\infty\), with total variation at most
\[
 \tau=\min(1,2^P e^{-4\beta}/N).
\]
This deliberately weak finite-size bound does not justify \(\beta\sim\log L\) or fixed physical period under refinement.

## 2. Exactly where two-replica suppression fails

For two replicas whose disagreement contains a prescribed closed null-homologous union \(C\) and has exactly one occupied replica per plaquette of \(C\), toggle \(C\) in either replica independently; keep the exterior fixed. This four-state orbit consists of two disagreement and two agreement configurations. Set \(B_a=\sum_{p\in C : d_p=1}2\beta_p r_p\) and \(B_b\) with \(d'\) instead. Their four weights have common exterior factor and are proportional to \((e^{-B_a-B_b},e^{-B_a-B_b},e^{-2B_a},e^{-2B_b})\). The exact conditional orbit probability of disagreement on \(C\) is \(1/(1+\cosh(B_a-B_b))\). This handles a connected null component or a union of two homologous winding components, but neither nontrivial winding sheet can be toggled singly. A bound on \(\sum_{p\in C}\beta_pr_p\) alone gives no smallness: two distinct minimum sheets have equal areas, so this orbit probability is exactly \(1/2\) even at arbitrarily large \(\beta\). In the cold conditional ensemble as a whole, two independent sheet positions disagree with probability \(1-1/N\).

For two \((0,1)\)-plaquettes \(p,q\), write \(x_\perp(p)=(x_0(p),x_1(p))\). In the uniform minimum law, the exact occupation covariance kernel is
\[
 \operatorname{Cov}(d_p,d_q)
 =N^{-1}{\bf1}_{\{x_\perp(p)=x_\perp(q)\}}-N^{-2}.
\]
It does not decay with longitudinal displacement when both plaquettes are on the same possible sheet, and it contains an indispensable negative term across different sheets.

## 3. Centered rest cancellation versus an unchanged moving packet

Use the actual Wilson deficit \(1-\tfrac12\operatorname{Tr}U_p=2d_p\) on this fiber. Choose a real transverse weight \(\phi(x,y)=\sqrt2\cos(2\pi x/L_0)\), with mean zero and mean square one in the uniform \((X,Y)\) law. On each time slice define the packet from the original spatial plaquettes with this coefficient divided by \(\sqrt{NL_2}\). Temporal plaquette terms of either original sign vanish in the minimum configurations; temporal plaquettes all have trace \(+1\). Other spatial orientations vanish too. The packet at time \(t\) is exactly
\[
 F_t=2\beta\sqrt{L_2/N}\,\phi(X,Y),\qquad
 \operatorname{Cov}(F_t,F_s)=4\beta^2 L_2/N
\]
at every separation in the minimum ensemble. Equivalently, with \(\beta\) divided out the result is finite as \(\beta\to\infty\). The full-period sum of these time marks normalized by \(1/\sqrt{L_3}\) has variance \(4\beta^2 A/N\); on a cubic torus that is \(4\beta^2\). This is the same earliest nonzero transverse wave number on both ends, not a staggered ultraviolet test. At transverse wave number zero, replace \(\phi\) by one; the time-slice **complete homogeneous signed** mark is then a deterministic constant, whose connected covariance vanishes exactly on the minimum ensemble. Discarding the negative off-sheet covariance would miss this separation. Neither the moving covariance nor the homogeneous cancellation justifies replacing the ambient original rest signal by a magnetic proxy.

For any bounded normalized packet pair in this finite-dimensional space, the finite-\(\beta\) corrections from leaving the minimum ensemble have covariance norm at most \(6\tau\|F\|_\infty\|G\|_\infty\). Because no trace vanishes at the flat background, continuous lifts can be chosen in an open neighborhood, the sign coset is fixed there, and the finite conditional occupation law and observables are continuous in local link coordinates. If \(1-r_p\le\rho\), the difference of log weight from the flat value, up to the common normalization, lies in \([0,2\beta P\rho]\), giving an extra total variation bound \(e^{2\beta P\rho}-1\) for the sign law, with observables themselves approaching their flat values as \(\rho\to0\). Thus failure of a pointwise all-packet smallness inference is not merely a matter of how one defines a conditional distribution at a measure-zero point: arbitrarily small positive-measure neighborhoods at any fixed finite lattice and sufficiently cold coupling retain it. There is no lower estimate on their full Wilson weight in the physical limit.

## 4. Decision

A plaquette-magnitude test alone cannot admit all backgrounds to the sign-switch bound; balanced, topologically forced sheets must be priced by actual Wilson background weight or canceled for the **specific** target. Homogeneous cancellation handles their positions in this special minimum class only; it does not control rough sheets, the adjoint conditional means, generic frustrated backgrounds or winding-sector changes. No unconditional decay result, transfer-frequency bound, mass gap or changed physical limit follows. The next actual Wilson estimate should weight frustrated background defects by their influence on the homogeneous packet, not demand generic decay of every conditional moving packet.

[Exact finite fixture](verify-wilson-frustrated-center-sheet-2026-12-19.mjs) checks compact SU(2) quaternion commutators, the 16 translated sheets on the \(4^4\) torus, explicit link-sign coboundaries moving their positions, exact orientation-resolved packet and covariance sums and homogeneous cancellation. It passed 99,312 exact assertions. No external review.
