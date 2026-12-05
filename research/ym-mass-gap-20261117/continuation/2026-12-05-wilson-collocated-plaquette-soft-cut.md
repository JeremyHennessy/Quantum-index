# A collocated plaquette mark pays two soft-color factors at the actual Wilson midpoint

December 5, 2026 UTC. Research only. Base 84921b6e8b8bd43899afa5cfa1964b122d0896bc. This is a fixed-page interacting Wilson statement at the [positive kinetic midpoint](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), not a continuum or native stress-source assertion.

## Midpoint and exact selection rule

Use the original periodic SU(2) Wilson transfer \(T=R^*R\) and \(A=RR^*/\Lambda\) on the physical gauge-invariant support. Let \(Z=\operatorname{Tr}A^N\), \(h=Z^{1/N}\), and choose one admissible proper-subset test at each of \(m\) compatible, spatially separated stars, with integer highest-weight cutoffs \(J_i\ge0\). Their commuting product \(Q\) is the soft sector to be removed, and \(P=I-Q\). Let \(H\) multiply by a spatial elementary plaquette mark on the same midpoint variables, for example \(H=\beta(1-\operatorname{Re}\operatorname{tr}U_p/2)\) or that bounded real mark minus a scalar. The trace convention is the two-dimensional fundamental character. It is an observable of the exact auxiliary kinetic split, not a claim that evaluating at this split equals evaluating at an ordinary Wilson site.

At any marked star on the plaquette, orient both incident edges outwards. The loop trace is \(\operatorname{tr}(U_e W U_f^{-1})\). The proper-subset rotation is common left multiplication on the selected outward edges. It fixes this trace when neither is selected, and acts by conjugation when both are selected. If exactly one is selected, the trace as a function of the rotation is a fundamental matrix coefficient. In the pivot coordinate of the central projector the same holds, by the exact relative-coordinate chart. For highest weights n, the classical \(V_n\otimes V_1=V_{n+1}\oplus V_{n-1}\) (with no negative n) then changes the label by one in absolute value. The scalar part has degree zero. Shift the cutoff by one only at the active stars, obtaining the product \(Q^+\ge Q\); all other cutoffs stay fixed. For a plaquette there is at most one active star under the stipulated separation. Orthogonality of the representation types, both ways across the cutoff, gives
\[
QH=QH Q^+,\qquad HQ=Q^+HQ .
\]
These identities are first defined on the full link Hilbert space, and then restrict: H and the central cut projectors commute with the full gauge action. The unaveraged proper-subset rotation itself need not preserve gauge-invariant vectors. No rule for arbitrary overlapping noncommuting stars is implied.

## Exact one-step defect and the original period

At this geometric midpoint the actual marked site step is \(R^* H R/\Lambda\). The two-sided edited step is \(R^*P H P R/\Lambda\). Their difference is unitarily represented on the midpoint support by \(A^{1/2}(H-PHP)A^{1/2}\). Exactly,
\[
H-PHP=QH Q^++(Q^+-Q)H Q .
\]
Use \(r_K=Z^{-1/(2N)}\|K A^{1/2}\|_{2N}\) for each indicated projection K. Since \(Q^+-Q\le Q^+\), its Schatten half-norm is no larger. Thus
\[
\|A^{1/2}(H-PHP)A^{1/2}\|_N\le 2h\|H\|\,r_Qr_{Q^+}.
\]
If all stars are inactive for this plaquette, \(Q=Q^+\) and the second term vanishes. Assuming the enlarged cutoffs still satisfy the [actual marked half-step bound](manuscript-partial-color/BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md), e.g. \(\max J_i+2\le\gamma\sqrt\beta\) along with its genuine geometry, compatible period and \(\log(2+\beta)/N\) hypotheses, both factors are exponentially small in \(m\). This is quadratic in the two leakage factors even with **no blank step between the mark and the cut**. It uses no imaginary-time modular envelope. The untreated marked step has \(S_N\)-norm at most \(h\|H\|\); the same bound holds for the edited one by Hölder with \(P\) contractive. Several fully specified marked unit steps therefore telescope on the original period with the sum of their cut defects and the product of the other paid normalized step norms. A collocated step consumes its own whole time slot in this argument; a second edit cannot reuse it for free.

The norm still pays \(\|H\|\), at most \(2\beta\) for the uncentered thermal deficit. In particular this does not supply the normalization budget for the physically normalized complete signed field, nor identify it with an auxiliary midpoint plaquette. If one wants a fixed polynomial of bounded plaquette degree at that midpoint, the same algebra replaces one by the sum of degrees on each active star, only if the enlarged cuts remain qualified; this is not a result for a full magnetic exponential or arbitrary native source. The two-source counterexample from the prior cycle is not contradicted: the swap there has no corresponding enlargement with small leakage. Classical fundamental plaquette selection is prior art: see [Kan and Nam, lattice gauge simulation](https://doi.org/10.1103/PRXQuantum.5.040347) for the ordinary electric basis. The added argument is the proper-subset chart and matching source/cut allocation on the actual Wilson midpoint. No originality or D1 closure is asserted.

**Verification:** separate internal mathematical review of the local chart, exact band and positive-support transport; [27,456 exact fixture checks](verify-wilson-collocated-plaquette-soft-cut.mjs) for quaternion local covariance under common rotation, fundamental character multiplication, and the projected matrix identity. The character adjacency fixture exhibits a nonzero boundary entry, so keeping the original cutoff without enlargement is not a general algebraic identity. Fixtures are not a proof of Wilson source normalization or external review.
