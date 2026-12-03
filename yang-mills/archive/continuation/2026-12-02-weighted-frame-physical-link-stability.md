# Weighted frame centering removes the leading physical link-norm loss

2026-12-02 UTC. A sharper real, full-strength stability inequality on the guarded quiet branch of the actual Wilson predictor. It gets the leading scale factor **one in physical units**, not merely an unnormalized counting contraction. It does not establish the required actual chart probabilities or a strict mass-generating contraction.

## Cancellation in the actual nonlinear bond mean

Take two fine inputs in a common quiet gauge: every relevant ordinary route and connector is within chord \(\delta\) of identity, with \(\delta\) below fixed positive native margins. The [weighted relative frame estimate](2026-12-02-nonlinear-quiet-weighted-edge-influence.md) gives deterministic weighted route congestion bounds for the two minimizing frames after their unweighted normalizations. Now recenter each of those frames by the inverse of its **normalized weighted** quaternion mean, which is just one new vertex gauge. This costs at most a constant times the existing weighted mean relative error since normalization is Lipschitz near 1. All resulting frames are still \(O(\delta)\) from identity and their weighted quaternion means are positive real. In particular for the frame difference \(D_z=\widetilde F^U(z)-\widetilde F^V(z)\),
\[
 \left|\sum_z w(z)D_z\right|\le C\delta\sum_z w(z)|D_z|.
\]
The imaginary part on the left is exactly zero, and on this chart the real part of a unit quaternion is \(\sqrt{1-|u|^2}\), with derivative \(O(\delta)\) as a function of its imaginary coordinate. The same holds for inverse frames.

Compare the two raw connector means by telescoping their two frames and the direct connector. In either frame-difference term the other factors are \(1+O(\delta)\). Replacing them by 1 uses the preceding suppressed average, and their error is \(O(\delta)\) times the weighted mean frame difference. The direct connector retained in the difference is multiplied by unit endpoint frames; its norm costs exactly their isometry. If \(d_e=|U_e-V_e|\), write A for the direct weighted straight-path incidence kernel at positive coarse links and C for the sum of the nonnegative route congestion kernels bounding the two frame differences. Then before final normalization the linkwise mean difference is bounded by
\[
 (A d)_b+C_1\delta(Cd)_b .
\]
Both means are within \(O(\delta)\) of identity, and unit-quaternion normalization has operator derivative norm \(1/|q|\). Along the real segment between them its Lipschitz factor is at most \(1+C_2\delta\). The new gauges are consistent at vertices, and common fresh **full-strength** output noise drawn in these chosen gauges preserves each law and the link distance exactly.

## Stride-L residue counting, rather than crude overlap

The direct kernel A has row sum exactly L and column sum exactly \(L^{-3}\) on a full compatible periodic grid, and at most \(L^{-3}\) on a retained subset. To see the column identity, sum over the coarse centers \(Lx\), equivalently over edge positions in the residue class of a fixed fine edge modulo L in the translated origin row. A uniform roll is uniform in residues on each axis, and convolution with further rolls preserves this exactly and independently over axes. The three transverse offset coordinates therefore cost \(L^{-3}\); the length-L segment has exactly one edge of each longitudinal residue. Direct transport does not mix edge orientations. Schur's bound gives \(\|A\|_{\ell^2\to\ell^2}\le1/L\).

For each route congestion kernel C, the row sum is at most \(CH\) as before. Its sum over positions of every given residue class is at most \(CH/L^4\), not the product of the worst individual edge weight and crude overlap. Indeed the axes before the route's traversed direction use a coordinate of the terminal point and those after use its initial point. Each of the three transverse residues then costs at most \(C/L\), both for the actual weighted endpoint and for a uniform endpoint on the padded box. Their independence follows from the Cartesian laws. The number of longitudinal positions in a specified residue is at most \(CH/L\) along each route, uniformly even after conditioning on the other coordinates. Sum the finitely many directions, endpoint patches and route orders involved in C. Therefore its column sum is at most \(CH/L^4\) and \(\|C\|_{\ell^2\to\ell^2}\le CH/L^2\le C(J+5)/L\). This counts deterministic route weights, not the physical correlation of the inputs.

Combining these facts gives a one-step counting norm bound
\[
 \|d'\|_{\ell^2}\le
     \frac{1+C\delta(J+5)}{L}\|d\|_{\ell^2}.
\]
This applies to matched nested coarse sets and padded fine domains. The physical link one-form norm at mesh a is \(a\|d\|_{\ell^2}\) in four dimensions, so \(a_{\rm coarse}=La_{\rm fine}\) cancels exactly the leading L. If all stages have compatible quiet charts in a coupled realization, the physical gain at depth N is at most \(\exp[C\sum_{j=m}^{N-1}\delta_j(J(j+1)+5)]\), uniformly bounded when this sum is bounded. This explicitly improves the previous \(O(J^2)\) physical loss per step on the same type of guarded domain. No assertion is made that the actual hierarchy supplies summable margins, shared gauges, or branch-crossing weights. A translation-invariant small Abelian parallel holonomy on a compatible torus illustrates why strict gain below one cannot follow from this mechanism: the coarse link angle scales by exactly L in a common color circle, and the leading physical norm matches the fine one. Such a mode is not evidence about local physical stress decay.

The remaining requirement is a joint source-weighted control of actual chart failures and accumulation (or another mechanism beyond coherent leading-order scaling). The bound does not settle the masked/forced native trace, neutral transmission, perimeter attenuation, relative rare errors or hidden soft states. Massless comparators also exhibit the leading scale balance. Independent internal review checked weighted frame cancellation, exact/upper residue sums, normalization constants and physical scaling.

The [roll-residue fixture](2026-12-02-physical-frame-stride-residue-fixture.mjs) verifies 153 exact offset residue and longitudinal route bounds over nine geometries. It does not sample actual Wilson quiet-chart probabilities.
