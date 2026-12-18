# Two-link Wilson conditioning excludes staple cancellations in the actual Gibbs law

December 18, 2026 UTC · Track A/C–D1 · original compact SU(2) Wilson magnetic action and its ordered Hamiltonian-time Gibbs law. The deterministic result is nonlinear and needs no small plaquette or stationarity assumption. The Gibbs conclusion is about bounded local readouts, not the mass gap.

## 1. A neighboring face supplies an unavoidable mixed direction

Use the unit quaternion convention of the [exact exterior staple split](2026-12-18-wilson-staple-exterior-stress-split.md): \(W_e=\sum_{p\ni e}w_p\), \(z_e=4-W_e=u_e\cdot S_e\) and \(r_e=|S_e|\), with \(S_e\) the central-link exterior sum of its four staples. Standard quaternion/staple conventions also appear in [Kiskis, Narayanan and Neuberger, §II](https://arxiv.org/pdf/hep-lat/0308033#page=3); the new assertion is about the coupled patch, not one-link heat-bath alignment.

Choose any two perpendicular outgoing links \(e,f\) from the same vertex on the nondegenerate periodic cubic spatial graph. They lie together in exactly one oriented plaquette and the union touches seven faces. With the other links fixed, the common face has the trace of \(g_e P g_f^{-1}\) under independent left rotations of the outgoing links, for the original plaquette quaternion \(P\). Pick a unit imaginary \(Y\) perpendicular to \(\operatorname{Im}P\), and \(X=P Y\), which is unit imaginary. If \(P=\pm1\), any unit imaginary \(Y\) works. The mixed coefficient of \(1-\operatorname{Re}(g_e P g_f^{-1})\) along \(e^{sX},e^{tY}\) is \(\operatorname{Re}(X P Y)=-1\). Every other face has zero mixed coefficient. The pure second derivative in the link-\(e\) unit geodesic direction is exactly \(z_e\), independent of \(X\), and for \(f\) it is \(z_f\le4\). This is a compact product-coordinate calculation, not the log-vacuum Hessian or a perturbation of a presumed Cartan configuration.

Let \(F(t)\) be the actual seven-face varying action along \(g_e=e^{tX},\,g_f=e^{tY/4}\). Then
\[
 F''(0)=z_e-\tfrac12+z_f/16\le z_e-\tfrac14 .
\]
By the Leibniz rule each fourth derivative of a common face along this path is bounded by \((1+1/4)^4\), and the other six have no larger bound. Thus \(\sup_t|F^{(4)}(t)|\le32\) is safe. Let \(d=(1/4-z_e)_+\). If \(d>0\), use \(t^2=6d/32\); the mean of \(F(t)\) and \(F(-t)\) is at most \(F(0)-\tfrac12 d t^2 +(32/24)t^4=F(0)-(3/64)d^2\). Odd terms cancel, so no vanishing magnetic force is required. In particular if \(D_{\{e,f\}}\) is the **actual** two-link conditional excess,
\[
 D_{\{e,f\}}\ge \tfrac3{64}(1/4-z_e)_+^2.
\]
The same estimate holds with \(f\) as the distinguished link. As an exact check, at a joint minimizer the two-link mixed direction also forces \(z_e,z_f\ge0\) and \(z_ez_f\ge1\) from the positive semidefinite two-by-two Hessian, hence each is at least \(1/4\). The quantitative result does not assume a minimizer.

## 2. Transfer this mechanical implication to the unchanged law

As \(z_e\le r_e\), both \(r_e\le1/8\) and the more inclusive event \(z_e\le1/8\) imply \(D_{\{e,f\}}\ge3/4096\). This implication holds for **every** compatible fixed exterior, regardless of whether the single-link excess \(r_e-z_e\) vanishes. In particular an exactly cancelled staple is invisible to one-link updating on that slice but visible to this two-link test.

Apply the [short-slab actual original-period Gibbs bound](2026-12-18-wilson-short-slab-thermal-excess.md), with \(k=2\) and fixed cutoff \(3/4096\). For a collection of \(m\) specified ordered pairs with no plaquette meeting two active sets,
\[
 {\rm Tr}\!\left(\rho_{\mathcal B}\prod_{i=1}^m 1_{\{z_{e_i}\le1/8\}}\right)
 \le e^{-c\kappa m}
\]
uniformly in ambient volume and all \(\mathcal B\ge\mathcal B_0>0\) for sufficiently large \(\kappa\); constants depend on the same fixed thresholds. The smaller transverse-cancellation event \(r_{e_i}\le1/8\) satisfies the same upper bound. A single specified link uses any of its fixed perpendicular partners. Period variation and several prescribed time cuts can instead use the explicit same-period slab lengths from the cited theorem. This is **actual quantum compact law**, not a classical link-update equilibrium heuristic. It extends to the original finite-volume vacuum by the same cold limit, with no infinite-volume interchange needed.

There is a concrete source consequence: any bounded local function of \(u_e\) and \(S_e/r_e\) that has a smooth continuation away from \(r_e=0\) can use a smooth gauge-covariant bounded replacement \(S_e\zeta(r_e^2)\) for the direction, where \(\zeta(s)=s^{-1/2}\) at \(s\ge (1/8)^2\) and is smoothly bounded near zero. The replacement need not be a unit link on the clipped set. For a bounded version of the local readout, the error is supported in the exponentially rare set above. Its thermal positive Bohr-shell weight is bounded by its squared norm times that probability, including all common energies. When the original and replacement errors are smooth fixed-stencil cutoffs with controlled derivatives, the [homogeneous rare aggregation](2026-12-18-wilson-rare-rest-aggregation.md) also applies. This does **not** bound unbounded singular inverse moments of \(r_e\), and a displacement at \(r_e=0\) is not generally a smooth function of \(S_e\) before regularization.

## 3. What changes and what does not

The previous rare estimate required a large conditional excess. It could not see genuinely cancelled staples merely by considering one link. The mixed two-link mode supplies a nonperturbative path that changes this conclusion, allowing stable local staple directions on the unchanged, retained law. The actual exterior mismatch still exists on the good set, including coherent near-minimizers. The [wavelength crossover falsification](2026-12-18-maxwell-relative-cube-exterior-crossover.md), massless and logarithmic spectral alternatives, rare relative amplification and hidden neutral transmission all survive this new control. The result neither suppresses the ordinary normalized stress nor closes the missing inverse fifth. No native isotropic finite-step extension or uniform rescaled-source bound is asserted. Next use the now-regular local staple chart only if one can bound **connected propagation of its exterior component**, rather than infer that removing singularities proves clustering.

[Independent finite fixture](verify-wilson-two-link-staple-instability-2026-12-18.mjs): 104,890 quaternion/curvature/reduction checks, including 12,357 strictly decreasing-direction instances, 11,480 uniform-threshold instances and exact-axis degeneracies. The analytic geodesic identity and uniform fourth-derivative bound establish the result, not those samples. Internal research only.
