# Same-first-slope Wilson transmission at the energy-33 shell

December 14, 2026 UTC · Track A C/D1 · exact base 3fde1fa3d9545f76bb28ded0f491d59c0e7d163c. Actual homogeneous compact SU(2), fully filled even cubic spatial torus \(L\ge96\), fixed spatial spacing, ordered time limit first.

**Result.** The quadratic Wilson correction really does link different spatial boxes **within one common first magnetic slope**. This is stronger than an off-diagonal matrix entry or short scaled-time excursion without a resonance test. On a precisely specified first-order-invariant sector an exact reflected trace is **\(21/4>0\)**. It forces nonzero slope-preserving coupling across the shared plane. The exact dressed physical states then have a volume-uniform nonvanishing transition amplitude at a suitable \(t=\tau/g^2\) on the already qualified algebraic paths. The quadratic coefficient of the signed rest Bohr source still cancels. This is not fixed-physical-distance propagation or a stress spectral bound.

## 1. Exact invariant boxes and the trace test

Use \(K=-\frac12\sum_\ell\Delta_\ell\), \(F_p=-\frac12\chi_1(U_p)\), \(H'=K+gF\), and \(h(j)=j(j+2)/2\). Let \(\mathcal S\) be the sum of all Gauss-invariant label spaces with exactly 22 fundamental occupied edges (\(K=33\)), and exact containing box
\[
 [0,1]_x\times[0,8]_y\times[0,1]_z .
\]
The entire Gauss intertwiner spaces are retained. Let \(R\) be reflection in \(x=1\) and \(\mathcal T=R\mathcal S\), with exact box \([1,2]\times[0,8]\times[0,1]\). Reflection preserves \(K,F\) and the chosen normal form. \(\mathcal S,\mathcal T\) are orthogonal and separately invariant for \(D_{1,33}=P_{33}FP_{33}\). Indeed a one-plaquette move of this total energy starting with only fundamentals must lower two edges \(1\to0\) and add two \(0\to1\); with \(a,b,c\) the numbers of changes \(1\to0,1\to2,0\to1\), the doubled difference is \(12-6a+2b\), and equality permits only \((2,0,2)\). The face corners stay within the exact coordinate box in both directions, as in the [confinement proof](2026-12-14-wilson-first-order-confinement-at-33.md).

In the same [off-grade normal form](2026-12-14-wilson-cross-box-virtual-33.md), let \(C=P_{\mathcal S} R D_{2,33}P_{\mathcal S}\). It is Hermitian, since \(R,D_2\) commute. To test same-slope coupling one can compute its trace **without** diagonalizing \(D_1\). If \(P_s\) are the first-slope projectors on the entire \(K=33\), then
\[
 \sum_s \operatorname{Tr}_{\mathcal S}(P_s C P_s)
 = \operatorname{Tr}_{\mathcal S} C .
\]
Thus a positive trace produces a positive eigenvalue of one of the compressed blocks, and \(R\) carries that vector to the different box at the **same** slope \(s\). A nonzero off-slope block alone would make no contribution to this trace.

## 2. Exhaust the actual diagonal geometries

For a label in \(\mathcal S\), write \(N\) for its number of occupied edges not contained in the reflection plane. It takes \(2N\) odd flips to reach its mirror. A two-plaquette correction has at most eight, so \(N\le4\). If \(N=4\), the two contributing faces would have disjoint edge sets to generate eight odd flips. Their linked commutator vanishes even when they meet at a vertex: the terms and kinetic-grade denominators act on separate link Hilbert spaces and commute before Gauss restriction. There are no \(N=1,2\) possibilities: outside the plane the occupied degree is even, entering and leaving the plane requires two distinct transverse edges plus a path between their endpoints, and a closed loop has length at least four. \(N=0\) is excluded by exact \(x\)-span. Therefore \(N=3\) is the only possible contributor. It must be a single elementary three-edge detour from an in-plane edge \(e\); at internal vertices exactly two fundamental legs meet. Reflection gives the opposite detour, the six odd edges bound a \(1\times2\) rectangle, and its unique internal chord \(e\) fixes both ordered plaquette pairs. Everything else is supported on the planar eight-cell ladder.

The plane part has 19 occupied edges. Toggle the chord \(e\) to obtain an even planar subgraph \(G\). If \(e\) was vacant, \(G\) would have 20 edges, impossible: the ladder has 18 vertices of degree at most three, so every even subgraph has at most 18 occupied edges. Therefore \(e\) was fundamental and \(G\) has 18 edges; it has degree two at every vertex. In particular the two chord endpoints each have two spectator fundamental legs. Each pairing of the fused \((e,\mathrm{detour})\) source labels \(0,2\) at the left and right endpoints occurs exactly once, and no other vertex has an intertwiner multiplicity. This uses actual multiplicities, not the dimension of a single recoupling channel.

There are 21 admissible \(G\)'s: every even graph is the mod-two boundary of a unique subset of the eight ladder cells. If \(k\) are selected in \(r\) runs, its edge count is \(2(k+r)\). Equality \(k+r=9\) requires the two boundary cells selected and missing cells to be single interior gaps, never adjacent. There are 21 independent subsets of the path of six interior slots. Each \(G\) leaves seven unoccupied edges among the ladder's 25; any one can be \(e\). All vertices of the ladder are already present, so all these \(21\cdot7=147\) label templates meet the exact-box condition. No multiplicity from a whole-torus translation occurs in a fixed box.

## 3. Actual signed SU(2) recoupling for the four channels

Write independent normalized Haar quaternion coordinates \(A,B,U\) for the left detour, right detour and chord. They identify the bivalent routes without touching the other edges. The normalized coordinate basis of their common input factor is \(4A_i U_j\). The bare Wilson terms on the two faces are \(-A\cdot U\), \(-B\cdot U\). Treating spectators as fixed gives equivariant maps for the two chord endpoints. For the order starting by deleting the occupied detour, integration in \(A\) sends \(4 A_i U_j\) to \(-U_iU_j\). Write \(P_0\) and \(P_2\) for the resulting reflected product operators with the intermediate chord in its scalar or traceless quadratic space. Then \(P_0\) has scalar eigenvalue \(1/4\), zero elsewhere, and \(P_2\) has traceless symmetric eigenvalue \(1/12\), zero elsewhere, by the spherical fourth moments. The final reflection fixes all variables in this intermediate except the deleted detour, so these are the squared-stage products.

For the other order the scalar chord projection of \((-B\cdot U)\,4A_i U_j\) is \(-A_iB_j\). At the intermediate reflection swaps \(A,B\), giving \(Q_0=\mathrm{Flip}/16\), positive on symmetric and negative on skew tensors. The two character multipliers commute, and their unweighted reflected products have precisely the intermediate chord channels 0 and 2, with all intermediate Gauss fibers retained. Therefore \(Q_2=P_0+P_2-Q_0\). This identity does not permit replacing the weighted orders by the same denominator.

The deleting order has kinetic energies \(27,31\), the adding order \(36,40\). On shared shell 33 its reflected quadratic operator is consequently
\[
 P_0/6+P_2/2-Q_0/3-Q_2/7 .
\]
The endpoint \((0,0),(0,2),(2,0),(2,2)\) types are, respectively, the scalar, the two alternating three-dimensional factors, and the traceless symmetric factor of the quaternion tensor product. On those types the exact signed scalars are
\[
 -1/168,\quad 1/84,\quad 1/84,\quad 1/56.
\]
In particular the actual operator is **not** entrywise nonnegative or sign definite. Because each type occurs once in the ladder's actual Gauss fiber, the trace per template is \(1/28\), including the negative scalar. The sign and nonmembership tests retain both time orders and both real energy denominators:
\[
 \operatorname{Tr}_{\mathcal S} C=147/28=21/4 .
\]
The [exact fixture](verify-wilson-same-slope-reflection-33-2026-12-14.mjs) reconstructs the planar even subgraphs by both plaquette toggles and a parity-matched half-edge scan, and checks the four types with exact second and fourth moments of the 24 signed-axis and half-corner quaternion quadrature. Both methods retain the same 256 even ladder graphs and 21 saturated ones. This is exact moment quadrature for the calculation, not a finite-group replacement for the Wilson measure.

## 4. Physical band continuation and limits

For some slope \(s\) choose a unit vector \(u\in\mathcal S\cap\operatorname{ran}P_s\) with \(\langle Ru,\bar D_{2,33}u\rangle=b>0\). Such \(b\) is at least \((21/4)/\dim\mathcal S\) by the trace identity and is uniform in \(L\); \(\bar D_2\) differs by a scalar that cannot connect the boxes. The actual local matrix types and dimensions in this step do not change with \(L\).

Use the [previous volume-uniform graph-domain real normal form](2026-12-14-wilson-submagnetic-low-shells.md) at \(g^{r-2}V^2\le1\) and the fixed common-shell contour. After division by \(g\) in the true continued 33 band, the \(D_1\) slopes have fixed positive separation between distinct values by the previously verified first-order theorem. Its inner polar continuation is \(O_r(g)\) from the projection \(P_s\); compressing the Hamiltonian with it gives
\[
  (33+gs)I+g^2 P_s\bar D_{2,33}P_s+O_r(g^3)
\]
relative to the common vacuum scalar. To check the error, the parts outside \(P_s\) contribute \(O(g^2)\) to the compression of \(D_1-s\), since it kills \(P_s\) on both sides; the quadratic coefficient incurs an \(O(g)\) compression error. Multiplying by \(g\) and \(g^2\), respectively, gives the indicated \(O(g^3)\). Both polar maps preserve the exact physical subspaces. At time \(\tau/g^2\), the exact phase-demodulated matrix element from the dressed \(u\) to the dressed \(Ru\) is
\[
 -i\tau b+O_r(\tau^2+g\tau).
\]
It has magnitude at least \(\tau b/2\) for small fixed positive \(\tau\) and then small \(g\), uniformly in volume. No claim is made that this gives repeated transmission, motion on the continuum scale, or a momentum-dependent eigenvalue rather than a spatially off-diagonal same-slope block.

For unequal true energies the signed rest observable is represented by \(2(Z+D)/\sqrt V\) up to a scalar and a Hamiltonian multiple. Its \(g^2\) coefficient cancels exactly, even on this same-slope bridge. This establishes physical mixing for selected dressed states, **not** low-energy spectral weight of the normalized stress. The first surviving signed block, fixed-period hot weights, physical scaling, inverse-5/2 and the common threshold on a dense physical family remain open. A gapless theory can have a nonzero local same-slope hop; hidden neutral sectors and source-normalization controls remain necessary.

The quantitative resolvent step uses established [Schrieffer–Wolff inverse-commutator machinery](https://arxiv.org/pdf/1105.0675#page=16), and [Ciavarella–Bauer–Halimeh, supplemental (S11)–(S14)](https://escholarship.org/content/qt5bs6g1xk/qt5bs6g1xk.pdf#page=12) already use the signed second-order formula in lattice gauge theory. The trace test and actual fixed-shell Gauss witness distinguish the present finite-regulator conclusion; no external priority claim.

**Next decisive test:** evaluate the first uncancelled signed coefficient on this true common-slope sector (or pursue a genuinely different calibrated absolute stress inequality). Do not infer a physical spectral decay rate from an order-one transition at a coupling-dependent scaled time.
