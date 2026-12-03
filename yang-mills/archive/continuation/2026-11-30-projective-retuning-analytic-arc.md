# The public tuned arc controls the projective bulk response at fixed geometry

**2026-11-30. A verified conditional option for the uniform-coupling leg, not a moving-period comparison.**

The [embedded-cube comparison](2026-11-30-embedded-cube-wilson-period-comparison.md) leaves a bulk retuning term in addition to the seam response. Another option is to take its uniform-coupling variant at the final geometry, with the exterior initially at the old coupling. In that variant the pinned public analytic estimates can pay the bulk step in **renormalized** parameter units, if the incoming bare coupling lies on the appropriate local real arc.

## What the source actually supplies

For each fixed period p and cutoff N, the [public tuning interface](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Program.lean#L131-L149) and its [real b units](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Program.lean#L198-L214) supply a bare-coupling function \(\beta_{N,p}(b)\) near the common target \(b_0\). This is a real arc through the actual Wilson family at \(b_0\). The cloud of mark-amplitude estimates is a **smaller local disk**. Its real values really use the tuned Wilson laws and source maps, not an auxiliary history, by [Travel.milestones, flight, price and lenses](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Program.lean#L81-L99). For fixed compact separated supports they control convergent derivatives of the mesh smear amplitudes uniformly inside strict subdisks, by [TargetSpace and Spending](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Atlas.lean#L55-L91).

This arc is strictly monotone as a real function on its open interval. If two allowed targets gave the same bare β at fixed p,N, [lookup](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Program.lean#L170-L179) identifies their initial representation. The actual histories have all stages priced in the bands and the successor relations by [Competes](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Shoot/Reach.lean); [query](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Program.lean#L181-L196) then uniquely takes each step to the next coarser level. The two level-zero targets must coincide. This is injectivity and strict real monotonicity, not a lower bound on \(|\beta_{N,p}'|\): a strictly monotone analytic function can have a flat derivative at a point. It also does not identify image overlap between two distinct periods.

## Exact derivative with the scalar source normalization removed

Choose the same fixed nonzero spatial difference and a fixed positive separated calibration. The spatial shift can be taken compatible with the mesh; the smear supports are compact and separated. At a fixed sufficiently large allowed period, assume the limiting calibration on the actual UV-first arc center is positive, as holds on sufficiently late period tails for the earlier trace calibration. Let \(A_{S,N}(b)\) and \(A_{0,N}(b)\) be the physical tuned two-packet expectations at fixed lags S and the calibration lag. Apply the source to the finite collection of separated summands making up these differences. Their holomorphic limits exist uniformly on a common smaller disk. The limiting baseline is bounded away from zero on a still smaller disk around \(b_0\), so the mesh baselines are too for large N. Thus
\[
 R_N(b)=A_{S,N}(b)/A_{0,N}(b)
\]
converges there together with its derivatives, and \(|R_N'(b)|\le L_{p,S}\) on a closed real subinterval around \(b_0\), for a constant independent of N on the tail. This uses separated normalization, not a coincident marked variance.

For real b, the [scalar plane relation](2026-11-30-pinned-scalar-terminal-projective-test.md) applies to the calibrated maps along the actual arc: a spatial difference cancels the unit, and the same nonzero scalar multiplies both packets. Therefore \(R_N(b)=\mathbb E_{\beta(b)}X_S/\mathbb E_{\beta(b)}X_0\) with raw fixed-link section products \(X_S,X_0\) independent of b. Differentiating this identity on the ordinary torus gives
\[
 R_N'(b)=\frac{\beta_{N,p}'(b)}{\mathbb E_{\beta(b)}X_0}\,
    \mathrm{Cov}_{\beta(b)}\!\left(
      X_S-R_N(b)X_0,\ \sum_{f\ {\rm all\ plaquettes}}\mathrm{tr}_{\rm norm}U_f
    \right).
\]
In particular the **product** on the right stays bounded and converges at fixed p,S as the mesh refines. No derivative of the terminal mark scalar remains. This does not imply that the normalized covariance alone stays bounded, and applies neither to the free-boundary complement nor to the localized heterogeneous β defect. It uses the alternative uniform retune only.

If at the destination period \(p'\) the incoming \(\beta_{N,p}(b_0)\) matches \(\beta_{N,p'}(b_m)\) on the paid subarc, the destination uniform β step is bounded by \(L_{p',S}|b_m-b_0|\), with exact endpoint identification and no term proportional to box volume in this bound. The seam term at the old common β is still required. What remains unproved is the existence of such matching for large distinct periods and ultraviolet meshes, its quantitative period modulus in b, and a derivative bound when the comparison lag S grows with the original period. The verified [period restriction on Program's estimates](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/FullVolume/Finale/Program.lean#L22-L43) prevents reading those conclusions from this fixed-period calculation. Analytic injective scalar arcs can for example have bounded separated centers and vanishingly small real image intervals, so overlap is not a consequence of leading logarithmic similarity plus abstract monotonicity. That example makes no claim about the actual pinned arcs.

This identifies a path to estimate the bulk response without demanding uniform control of an extensive bare insertion. It does not pay the period-scale transfer or give any new gap bound.
