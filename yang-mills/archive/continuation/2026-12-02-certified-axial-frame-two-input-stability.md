# Two admitted axial frame arrays have a uniform quantitative comparison

2026-12-02 UTC. This identifies a finite-width explicit SU(2) certificate for comparing the two minimizing frames, including when their separately constructed axial gauges differ. It does not show that every selected native cutoff lies in this certificate or bound crossing into the axial fallback law.

## A numerical certificate, without an extra vanishing margin

Take two reciprocal ordered-route quaternion arrays \(T^U_{xy,\ell},T^V_{xy,\ell}\), both with chord at most \(\delta\le1/4\) from identity, and with diagonal routes equal to identity. These can be the native [center-axial arrays](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Uniform.lean#L18-L55) for two separate fields; their quaternions are compared in the same group coordinate at their common root. Minimize the actual ordered-pair score. By common left rotation choose each solution h with centroid \(S=E_x h_x>0\) real. The identity trial bounds its score by \(\delta^2/2\); the \(L^2\) triangle comparing \(h_x h_y^{-1}\) and \(h_x T_{xy,\ell}h_y^{-1}\) then gives \(E_{xy}|h_x-h_y|^2\le4\delta^2\). Thus both centroids are at least \(s_*=\sqrt{1-2\delta^2}\).

Let \(E_{xy,\ell}=T_{xy,\ell}^{-1}-1\). The centered stationarity equation is
\[
 h_x=\operatorname{norm}\!\left(1+
                     S^{-1}E_{y,\ell}[h_y E_{xy,\ell}]\right).
\]
It follows by optimizing one quaternion of an unanchored minimizing orbit; adding the diagonal feedback only adds a positive multiple of \(h_x\). This agrees with the [native feedback structure](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Synchronize.lean). Let \(\Delta_x=|h^U_x-h^V_x|\), \(\bar\Delta=E_x\Delta_x\), and \(D_x=E_{y,\ell}|T^U_{xy,\ell}-T^V_{xy,\ell}|\). The difference of the two arguments of norm is at most
\[
  (\delta/s_*+\delta/s_*^2)\bar\Delta+D_x/s_*.
\]
The first term splits the difference of \(h_yE_{xy,\ell}\) and the scalar denominator; \(|S_U-S_V|\le\bar\Delta\). Both arguments lie within \(\delta/s_*\) of 1, so normalization is Lipschitz there by \((1-\delta/s_*)^{-1}\). For \(\delta\le1/4\), the resulting coefficient on \(\bar\Delta\) is less than 0.8, and the coefficient on \(D_x\) is at most 2. Averaging over x absorbs the first term, giving
\[
 \sum_x w_x\Delta_x
 \le C\left(\sum_x w_xD_x+E_xD_x\right).
\]
All constants are independent of patch size. This compares the two actual minimizing solutions in the certified arrays; no differentiability of a selector at its boundary is used.

## What the native cutoff witness does and does not supply

The constructive proof of [native alignment](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Synchronize.lean#L231-L264) uses a matrix tube \(\min(\delta_*/4,1/4)\), and [frame_unique](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Uniform.lean#L18-L55) divides that tube by the color scale. For fundamental SU(2) Frobenius matrix distance is \(\sqrt2\) times quaternion chord, so the constructive tube is inside the explicit certificate above. The [existence of viable choices](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Branch/Pick.lean#L135-L144) obtains the frame and bond cutoffs independently. We do not infer an exact numerical inequality about the finally selected kernel just from an existential uniqueness specification. The comparison requires direct verification that the two arrays meet the certificate, or a separately established bound on the actual chosen cut. Likewise a frame cut does not imply a relation to the bond cut.

The two arrays can be verified in their own center-axial gauges; no common extra-small fine gauge is necessary for the **frame-array** estimate. Returning from those two preprocessed arrays to coarse connectors incurs the changes of the center-rooted axial path transports. Such paths do not have the diffuse two-endpoint weights of the [uniform route comparison](2026-12-02-nonlinear-quiet-weighted-edge-influence.md). For instance the first positive edge at the root in the first coordinate leg lies on the route to every endpoint having positive displacement in that coordinate, irrespective of the other transverse coordinates. Its weighted occurrence need not shrink with patch size. A gauge-invariant cancellation of this concentrated piece or an actual small paired path estimate is still required. The result does not control a native selector crossing or coherent physical source through further blocking. Independent internal review checked the pinned witness path and algebraic domain; no decay or gap follows.

The [finite numerical fixture](2026-12-02-axial-frame-feedback-tube-fixture.mjs) checks 2,050 feedback coefficient bounds; the proof uses the uniform analytic bound.
