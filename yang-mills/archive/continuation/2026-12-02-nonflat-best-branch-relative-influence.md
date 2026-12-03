# The actual best-branch compact predictor has a nonflat relative influence bound

2026-12-02 UTC. This advances B beyond perturbations of exactly flat input. It is nonperturbative on a fixed-margin common quiet-route chart, but no typicality or branch-crossing estimate is supplied.

## Common gauge and anchored minima modulo rotations

Let two actual fine inputs U and V on the padded one-face footprint obey, in one common fine gauge,
\[
 \max_{x,y,\ell}\mathrm{chord}(T_U(x,y;\ell)),
 \quad
 \max_{x,y,\ell}\mathrm{chord}(T_V(x,y;\ell))\le\delta
\]
on every endpoint patch, where the maxima concern actual ordinary coordinate routes. Include the straight connectors in the same quiet chart (in the standard padded geometry they are patch routes). Choose a fixed sufficiently small \(\delta>0\), depending only on the positive frame and bond cuts and universal constants. Then the three-route criterion admits both minimum-frame branches. The [actual anchored frame alignment](2026-12-02-actual-block-predictor-fine-witness.md) gives pointwise distance \(C\delta\) to the common identity gauge. In the score, a common left multiplication of every frame value acts by conjugation on transformed transports and leaves the score unchanged. Thus an anchored global minimizer is also a minimum on the unanchored product, since any unanchored competitor can itself be anchored without changing score.

Rotate each frame by the inverse of its normalized **unweighted** quaternion mean. Its averaged imaginary part is then zero and it stays within \(C'\delta\) of identity. This chooses the same chart convention for both U and V. Write its coordinates as \(h_x=(s(u_x),u_x)\), \(s(u)=\sqrt{1-|u|^2}\), with \(\bar u=0\) and \(\|u\|_\infty\le C'\delta\). The segment between the two minimizers lies in this convex chart. All averages over patch vertices below are probability averages, not sums.

## Uniform relative convexity in the centered chart

For T=1 the score is \(1-|E_x h_x|^2=1-(E_x s(u_x))^2\) on the mean-zero chart. Along v with \(\bar v=0\), its exact second derivative is
\[
 2(E s) E\!\left(|v|^2/s+(u\cdot v)^2/s^3\right)
    -2\big(E(u\cdot v)/s\big)^2
 \ge c E|v|^2
\]
for small fixed chart radius. For a quiet route family T, the actual score is \(1-E_{x,y,\ell}\langle h_x T_{xy,\ell},h_y\rangle\), with real quaternion inner product. Right multiplication by \(T-1\) has norm at most \(\delta\); first and second derivatives of the scalar chart are bounded by constants times \(|v_x|\) and \(|v_x|^2\), respectively. The second derivative perturbation is therefore at most \(C\delta E|v|^2\), using \(2|v_x||v_y|\le|v_x|^2+|v_y|^2\). This yields strong convexity with constant independent of patch cardinality and excludes the spurious common-rotation soft direction.

For the two inputs, differentiate the score difference on the same chart and apply Cauchy–Schwarz to get
\[
 |\mathrm{d}(S_U-S_V)(u)[v]|
 \le C\left(E_{x,y,\ell}|T_U-T_V|^2\right)^{1/2}
        (E_x|v_x|^2)^{1/2}.
\]
Both minimizers are interior stationary on the slice. Integrate the strong Hessian bound on the segment between them and use this first-derivative difference to obtain
\[
 \|h^U-h^V\|_{L^2(x)}
 \le C\left(E_{x,y,\ell}|T_U-T_V|^2\right)^{1/2}.
\]
Constants use the chosen margin, not unproved regularity of a selected minimizer at a branch threshold.

## Relative one-block influence with the real weights

Write \(D_1=\sum_e|U_e-V_e|\) over positive fine links of the footprint in the common gauge. By the [coordinate route count](2026-12-02-exact-sparse-link-predictor-stability.md), any edge is crossed in at most \(CH^{-3}\) of endpoint pairs for each route order. Telescoping products through differences on those links and then Minkowski bound the right side by \(CH^{-3/2}D_1\). The weight-to-uniform density ratio is at most \(CJ^2\), so actual weighted \(L^1\) frame difference is at most \(C D_1/(L^{3/2}\sqrt J)\). For the straight connector, the actual weighted crossing count instead bounds the difference by \(C D_1/(L^3J^2)\).

In the centered output vertex gauges, every raw connector of either U or V is \(O(\delta)\) from identity, and both positive bond cuts admit the unique normalized weight mean. Normalizing is uniformly Lipschitz there. Thus the two coarse predictions, in their respective centered output vertex gauges, differ on the four bonds by at most \(C D_1/(L^{3/2}\sqrt J)\) per bond. The same bounds the difference of their plaquette chords or normalized fundamental traces because these gauge-invariant scalars are Lipschitz and common-tangent endpoint gauges cancel around a plaquette. One can also couple the fresh **full-strength** output noises in the two centered gauges by the same independent central arrays. Conditional on either input, this preserves its true one-block law by conjugation invariance. Left multiplying by the common noise preserves link distance, so the same pathwise difference bound holds for the two noisy plaquette traces and chords in that coupling. No small-output-noise assumption is needed.

This is a relative nonlinear statement with two curved inputs, not an expansion about identity. The price is a common quiet-coordinate gauge and a verified margin on both branches, and it gives no probability of that margin under the actual nonflat Wilson ensemble. A sparse change can cross a frame cutoff even if its weighted route discrepancy is small; the proof stops there. It does not iterate the one-gauge input norm automatically, and cannot bound the signed forced ratio or physically normalized stress. The same sort of stability can hold for massless comparators, cannot erase coherent curvature or neutral singlets, and cannot convert small absolute clipping error into relative long-loop accuracy or exclude hidden low energies. Independent internal review checked the centered Hessian, route-weight scale and scope.

The [centered score fixture](2026-12-02-centered-frame-hessian-fixture.mjs) passed 200 Hessian checks over five patch cardinalities. It checks the base chart Hessian, not typicality or the curved source law.
