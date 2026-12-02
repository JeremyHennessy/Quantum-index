# Averaging over the next cells suppresses direct coherent leakage

2026-12-02 UTC. This sharpens only the direct, near-identity transport part of the [nonlinear high-pass comparison](2026-12-02-guarded-physical-high-pass-contraction.md). It does not suppress coherent leakage from genuine frame curvature or control the probability of the common chart.

Let \(P_L\) project fine edge vectors to aligned cells of side L, and \(P_M\) project coarse edge vectors to aligned next cells of side M (treat each orientation separately). On an embedded nested grid consider the straight incidence A from the previous physical estimate. Its row kernel is a product of the L-long longitudinal indicator convolved with \(a=u_L^{*J}\), and \(a\) in the other coordinates. Applying \(P_M\) averages shifts by \(0,L,\ldots,(M-1)L\) independently in each coordinate. An extracted uniform first roll combines with that stride distribution to give a uniform length-LM interval, by the exact two-radix decomposition. Therefore one row of \(P_M A\) has the same form with
\[
 a_{\rm eff}=u_{LM}*u_L^{*(J-1)}.
\]
It is repeated on the \(M^4\) links of a coarse cell and translated on fine stride \(LM\) between cells. Its mass is 1, its residue masses mod LM are \(1/(LM)\), and its total variation is at most \(C/[L\max(M,\sqrt{J})]\) by unimodality and the convolution supremum bound. The longitudinal analogue has mass L, residue mass \(1/M\), and variation at most \(C/\max(M,\sqrt J)\).

Subtract the fine cell average as in the previous variation argument. Since the averaging cell has length L, summing deviations along any fixed stride-LM residue still costs at most total variation in one dimension. The fine cell-averaged row masses on these residues are the same: along stride LM, taking its L-cell average only averages the original equal residue masses. Telescope over the four tensor factors. The row absolute sum for \(P_M A(I-P_L)\) is at most \(CL/\max(M,\sqrt J)\). For the column, the stride variation times the three other residue masses gives \(C/[L^3 M^3\max(M,\sqrt J)]\) before multiplying by the \(M^4\) repetitions, hence \(CM/[L^3\max(M,\sqrt J)]\). Schur and the original high-pass bound give
\[
 \|P_M A(I-P_L)\|\le
 \frac C L\min\{J^{-1/2},\sqrt M/\max(M,\sqrt J)\}.
\]

For actual quiet predictors, use the raw-mean calculation and then normalization near 1. The derivative of normalization at 1 is the fixed projection onto imaginary quaternions, with operator variation \(O(\delta)\) near 1. Hence the normalized predictor difference is the imaginary projection of \(A\Delta\) plus a counting error of operator size at most \(C\delta(J+5)/L\); the imaginary projection commutes with position averaging. For \(P_L\Delta=0\), the next coarse mean in physical units is therefore bounded by the displayed Schur gain after multiplication by L, plus \(C\delta(J+5)\), times the physical input norm. In the actual adjacent lengths \(M=L_{j-1}\) and \(J=J(j+1)\), length cost and unit growth of J make \(M\gg J\) deep in the schedule, so the direct gain is \(O(M^{-1/2})\). The [independent central projection identity](2026-12-02-coherent-projection-budget-central-pairs.md) separately controls the fixed-gauge fresh-noise leakage after this projected predictor.

This does not improve the nonlinear chart correction, control random subsequent gauge adaptation, or make actual incoming differences satisfy the mean-zero condition after every stage. The point is that the geometrically direct component has an additional next-cell factor; the hard part is the interacting/chart effect on the actual normalized source rather than straight transport. No spatial trace rate or gap follows.

Independent internal review checked the mixed-radix extraction, column repetition factors and normalization scope.
