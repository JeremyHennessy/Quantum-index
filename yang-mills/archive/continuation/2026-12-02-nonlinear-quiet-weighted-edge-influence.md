# The actual quiet predictor admits a fluctuation-weighted edge bound

2026-12-02 UTC. This obtains relative, nonlinear individual-edge weights and an actual conditional fluctuation estimate for one block. It does not propagate the complete physically normalized source through arbitrary depth.

## A weighted bound from the centered score map

Work with two fine fields in a common fixed quiet gauge with the positive margins of the [relative best-branch comparison](2026-12-02-nonflat-best-branch-relative-influence.md). Use the [centered stationarity map](2026-12-02-quiet-analytic-predictor-growing-moment-match.md) separately for their frame minima. At one endpoint patch let \(\Delta_x\) be the distance between the two centered frames at offset x, and
\[
 D_x=E_{y,\ell}\,|T_U(x,y;\ell)-T_V(x,y;\ell)|
\]
with uniform y and route order. Bars in this paragraph are uniform on x. Dividing by the scalar centered quaternion mean, the stationarity map has u-dependence only through the route deviation, bounded by the chosen small margin \(\delta\). More specifically, the difference of the row means before normalization is bounded by \(C\delta\overline\Delta+CD_x\): split \(h^U_y E^U_{xy}-h^V_yE^V_{xy}\) into input-frame and route differences and use the bounded scalar means. Normalization near 1 costs a fixed Lipschitz factor. Common recentering costs at most the average of these row differences, including \(\overline D\). Since the two frames are fixed points, this yields
\[
 \Delta_x\le C\bigl(\delta\overline\Delta+D_x+\overline D\bigr).
\]
Averaging and absorbing \(C\delta\overline\Delta\) gives \(\overline\Delta\le C\overline D\). Consequently the actual weighted frame error is bounded by \(C(E_{x\sim w}D_x+\overline D)\). This estimate keeps the weights on starting offsets and uses the two **actual** centered minimizing frames, not an averaged substitute.

Each route difference telescopes through the individual fine edge chords \(d_e=|U_e-V_e|\). For \(x\sim w=a^{\otimes4}\) and y uniform on a patch of side \(H\asymp L(J+3)\), crossing one fixed edge requires three particular transverse endpoint coordinates. For each axis before the edge's direction in the prescribed order it fixes a coordinate of y, and for each axis after it fixes a coordinate of x. All these marginals are independent, with mass at most \(1/H\) or \(C/(L\sqrt J)\), respectively. Ignoring the remaining longitudinal condition bounds crossing probability by \(C/(L^3J^{3/2})\), uniformly over orders. With both endpoints uniform the bound is \(CH^{-3}\). The total crossing weight summed over edges is at most the maximum route length \(CH\). The straight connector's actual offset weight instead bounds its individual crossing probability by \(C/(L^3J^2)\) and total by L. The bounded Lipschitz normalization of the bond mean and the product chord inequality for the four coarse edges therefore yield nonnegative deterministic weights \((c_e)\) on the footprint, independent of the two fields, such that
\[
 |f(U)-f(V)|\le C\sum_e c_e d_e,\qquad
 \max_e c_e\le C/(L^3J^{3/2}),\quad \sum_e c_e\le CH,\quad
 \sum_e c_e^2\le C/(L^2\sqrt J).
\]
Here f is the normalized trace, or chord, of that predicted compact plaquette. Vertex gauges are used consistently on incident bonds and do not alter those scalars. This sharper estimate replaces treating all local edge errors by one absolute sum times a common loose coefficient.

## Conditional variance and overlap budgeting

Fix an earlier curved predictor Q with quiet routes at half the comparison margin in a gauge chosen before drawing inherited noises. The actual inherited input is \(U=WQ\) with independent full-strength central \(W_e\) at fixed rate \(\lambda\). Let \(f(U)\) be the normalized trace averaged over actual site and bond tags, so the scalar is bounded everywhere and is the previous f on the quiet chart. Extend its restriction on that chart to all noises by a McShane real extension in the weighted chord metric, clamped to the same bounded range. Call the extension \(\widetilde f\). It is Lipschitz in each individual noise with constant \(C c_e\), since right multiplication by Q is isometric. If a weight is zero, use the quotient pseudometric; the original bound makes the extension well-defined. This extension is an analytical comparison, not a change to the actual transition.

Replace one noise by an independent copy. Its mean squared chord difference is \(O(\lambda^{-1})\) by the [actual central tail](2026-12-02-stopped-wilson-noise-and-flag-density.md). The product Efron–Stein inequality gives
\[
 \operatorname{Var}(\widetilde f\mid Q)\le C/(\lambda L^2\sqrt J).
\]
The actual difference from the extension is bounded and supported on chart escape. Using the [true route concentration](2026-12-02-exact-quiet-predictor-noise-route-clipping.md), for large \(\lambda/H\) with fixed margin,
\[
 \operatorname{Var}(f(U)\mid Q)
 \le \frac{C}{\lambda L^2\sqrt J}
       + C H^8 e^{-c\lambda/H}.
\]
This is inherited variance **of the conditional readout**. Direct final-layer noise has its own local variance and is not included; conditional mean multiplication by its fixed fourth character scalar only decreases the shown bound.

For two such weighted extensions in the same underlying independent arrays, product-space martingale differences give
\[
 |\operatorname{Cov}(\widetilde f_p,\widetilde f_q\mid Q)|
 \le C\lambda^{-1}\sum_e c_{p,e}c_{q,e}.
\]
For each coordinate, the two martingale difference norms are bounded by the square root of the corresponding independent-copy change second moments. Sum only the matched coordinate increments. This retains the actual overlap instead of paying every fine edge twice and yields zero when the footprints are disjoint. To compare the extensions to the actual conditional outputs one must add chart escape errors (or exploit paired cancellation); it does not decorrelate the random earlier field Q.

The result supplies a conditional fluctuation estimate and positive edge-overlap accounting at full nonlinear strength on a specified quiet curved prior. The actual bounded-depth law provides that chart only in its established range. It does not yield concentration for typical unrestricted Q, a relative physical source estimate, nor propagation of the weights through subsequent branch changes. A massless comparator can share this local variance suppression; coherent curvature, long-loop relative effects, neutral transmission and hidden low states remain. Independent internal review checked the rowwise influence and conditional variance scope.

The [fixture](2026-12-02-boundary-force-and-route-weights-fixture.mjs) checks exact product route weights, maximal crossing mass and squared-weight summation across nine roll geometries. Together with the conditional quotient tests it passed 132 checks.
