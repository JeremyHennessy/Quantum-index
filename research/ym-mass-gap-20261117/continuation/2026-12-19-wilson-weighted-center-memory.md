# Wilson-weighted center dynamics: a two-negative-face memory debit

December 19 UTC · Track A C/D1 · fixed finite spatial regulator and original isotropic compact SU(2) Wilson transfer. This is a bound on using the **true vacuum-weighted** projected transition for the complete two-step source. It does not yet control the size of the projected slow signal or justify an unrestricted physical limit.

## 1. The invisible endpoint freedom is exactly site gauge plus winding

On a periodic spatial box of sides divisible by 16, let \(Q\) project every spatial link to SO(3) on one slice. Let \(\Omega>0\) be the true normalized Wilson vacuum and \(\pi(dU)=\Omega(U)^2dU\). For \(U,U'\) sharing \(Q\), write \(U'=zU\) using the link-center 1-cochain \(z\). Their plaquette trace signs differ at precisely \(\delta z\), away from the Haar-null zero trace set. If no plaquette sign differs, \(z\) is a cocycle. Products of \(z\) around the three fundamental loops are its winding bits. After removing those bits with one representative plane flip in each direction, the remaining cocycle is a site coboundary: multiply bits along any lattice path from a base vertex to define the site sign, since elementary plaquettes and the three winding generators exhaust the path dependence. Therefore every function invariant under site gauge and under the three spatial plane flips has the same value on \(U,U'\) whenever their plaquette signs agree. This is a statement about the winding-neutral space, not the winding-odd sectors.

The actual vacuum Markov operator is \(P f=\lambda_0^{-1}\Omega^{-1}T(\Omega f)\) with \(T\) the gauge-projected positive transfer and \(\lambda_0\) its top eigenvalue. It is reversible under \(\pi\), preserves constants, contracts \(L^\infty\), and commutes with site gauge and winding symmetry. Let \(\Pi=\mathbb E_\pi[\cdot\mid Q]\) be the weighted orthogonal projection. Conditional expectation is equivariant under these actions (the spatial center acts trivially on \(Q\)); it preserves the neutral invariant class. The Markov one-step reduced operator \(R=\Pi P\Pi\) restricted to \(\Pi L^2(\pi)\) is not presumed to reproduce longer projected paths.

## 2. A disagreement needs at least two nearby negative faces in one true marginal

Draw \(U,U'\) independently under \(\pi\) given their common \(Q\), and let \(d_\beta=\mathbb P(\delta z\ne0)\). Both marginals are the actual Wilson vacuum law, without conditioning on any globally good event. In the spatial dual cubic graph the disagreement cochain is a set of edges with even vertex degree: \(\delta^2 z=0\). A nonempty component contains at least four edges because the graph has no loops, double edges or triangles. It consequently contains a connected four-edge set (choose a shortest connected growth from a root). There are at most \(3V_s10^6\) such sets: root at a dual edge, each edge has at most ten adjacent edges, and a depth-first walk of length six visits any fixed four-vertex spanning tree of the edge-adjacency graph. Each of those four primal faces is negative in exactly one replica. In particular at least two of them are negative in one and the same true marginal. Count the at most six witness pairs and both replicas. No unconditional independence between the two marginals is used.

Repeat the original periodic [site-reflection chessboard proof](2026-12-19-wilson-ambient-sign-screening.md) with side-eight blocks on the original four-dimensional torus. Every fixed connected quartet of spatial dual edges has a local lift with primal vertices spanning at most five in each spatial coordinate, and all witness vertices are on the same time slice. Shift the tiling, possibly across the periodic seam, so that the witness pair is strictly in one block. Block event \(B_2\): at least two negative plaquettes with all vertices strictly inside. This event has the same reflection covariance as the single-face event, and has positive all-block probability (two separated interior negatively forced faces per block). Replicating the event in every block forces at least \(2V_4/8^4\) distinct negative plaquettes. The deficit-convention Wilson density is at most \(e^{-2\beta V_4/8^4}\) there; the identical small-link-ball partition lower bound is \((c^4e^{-48}\beta^{-6})^{V_4}\). Chessboard and the \(8^4\)-th block size then give the bound below for a specified pair:
\[
 \pi(\hbox{both witness faces negative})\le
 u_{\beta,2}=\min(1,C\beta^{24576}e^{-2\beta}).
\]
First apply this at finite original periods divisible by 16 (so reflection halves are unions of blocks); then take those periods to infinity at the **fixed** spatial regulator. The actual diagonal trace states converge against bounded same-slice multiplication operators by the simple strictly positive dominant eigenfunction; there is no global-volume cooling claim. As \(\pi\) is the resulting marginal for either replica, the same witness bound holds for the coupled-pair disagreement:
\[
 d_\beta \le \delta_\beta:=\min(1,36\cdot 10^6\,V_s\,u_{\beta,2}).
\]
This improves the guaranteed exponential witness count from one negative to two in this route. The prefactor is not optimized. It does not bound a connected neutral correlation.

## 3. Source-weighted comparison at the original physical time

For any such invariant real bounded \(F,G\), the exact conditional covariance formula, the agreement on matching fibers and the trivial bound on a difference imply
\[
 \left|\langle F,(1-\Pi)G\rangle_\pi\right|
 \le 2\|F\|_\infty\|G\|_\infty\,d_\beta .
\]
The formula holds also for \(P^jF,P^kG\) and projected powers because the exact Markov operators preserve boundedness and the symmetry class. If \(A_j=\Pi P^j\Pi\) on the retained space, then for bounded retained inputs the signed form of \(A_{j+k}-A_j A_k\) is bounded by the same right-hand side, from \(\Pi P^j(1-\Pi)P^k\Pi\). Thus, telescoping \(A_n-R^n=\sum_{\ell=0}^{n-2}R^\ell(A_{n-\ell}-R A_{n-\ell-1})\), the form between \(F,G\) in that space is at most \(2(n-1)\|F\|_\infty\|G\|_\infty d_\beta\). No auxiliary time or spectral energy is assigned to a single removed sign.

For the complete signed two-step Wilson kernel \(J\), put \(s(U)=\lambda_0^{-2}(J\Omega)(U)/\Omega(U)\) and subtract its exact vacuum mean; let \(B\) bound the resulting \(L^\infty\) norm with the physical coefficients retained. The uncentered cap follows from \(|J|\le B_0 T^2\) for the original path insertion, and one can take \(B=2B_0\). The spatial plane symmetry holds for simultaneous flip of both boundaries and all intermediate spatial links, so \(s\) is site-gauge and winding invariant even when the marked kernel is temporal; no assumed linkwise sign symmetry is used. With \(\bar s=\Pi s\) and \(n\ge1\),
\[
 \left|\langle s,P^n s\rangle_\pi-
            \langle\bar s,R^n\bar s\rangle_\pi\right|
 \le 2(n+1) B^2\delta_\beta.
\]
Indeed the two source replacements, \(\langle (1-\Pi)s,P^n s\rangle\) and \(\langle P^n\bar s,(1-\Pi)s\rangle\), each use the conditional bound, rather than Cauchy–Schwarz with a square root loss. In the original transfer spectral coordinates, for \(E_b>0\), \(s_b=e^{-hE_b}M_{b0}\) with \(M\) the undamped two-step mark (divide \(J_{b0}\) by the two endpoint eigenvalues). The first term is thus the Laplace response with the actual \((n+2)h\) mark clock, \(\int e^{-(n+2)h\omega}\mu^+_{\rm vac}(d\omega)\). This is a comparison at native integer times, in the original vacuum and the exact scalar source normalization. It is not a pointwise comparison of positive spectral densities or a finite-temperature trace claim.

## 4. Limits and controls

The bound provides a sufficient approximation regime: \(B^2(n+1)V_s\beta^{24576}e^{-2\beta}\to0\). With fixed physical volume, \(L_i\asymp a^{-1}\), \(h\asymp a\), \(n\asymp a^{-1}\), and \(B\lesssim a^{-m}\), the crude estimate suffices for explicit \(\beta=c\log(1/a)\) with \(2c>4+2m\). No assertion is made that the physical Wilson path obeys this inequality. The vacuum-first order here is scoped. Neither changing the projected law nor dropping retained exterior means or conditional mixed response is allowed. Even an exact projected Markov law could retain all the transverse Maxwell, logarithmically softened or hidden-state spectral weight; the gapped extensive control also allows a nonzero memory defect. Coherent curvature, rare-event relative errors and the calibrated signed source can still dominate the projected response.

**Decision:** the weighted quotient is quantitatively distinct from the bare-Haar projection, but this estimate does not complete the physical bridge or prove the missing inverse-\(5/2\) moment. Next, target a *local* source-weighted disagreement estimate or directly an interacting projected-response estimate; do not iterate the global union bound as if it were physical decorrelation. The [exact verifier](verify-wilson-weighted-center-memory-2026-12-19.mjs) checks periodic closure and the minimum component size for explicit link flips, and separately checks signed two-source comparisons using exact rational Markov computations. It is not an external referee report or a Monte Carlo estimate of the Wilson law.
