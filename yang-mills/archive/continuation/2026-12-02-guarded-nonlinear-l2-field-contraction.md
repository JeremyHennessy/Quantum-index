# A nonlinear quiet-chart step contracts unnormalized link error in counting L²

2026-12-02 UTC. This replaces the multiplying maximum-error bound by a genuine **relative nonlinear** field norm bound. It can be iterated on explicitly compatible quiet charts, not on the unrestricted Wilson ensemble or in the physically normalized norm.

Use the common quiet-route assumptions and margins of the [centered relative predictor comparison](2026-12-02-nonflat-best-branch-relative-influence.md) for two fine configurations U and V. Write \(d_e=|U_e-V_e|\) for link chord distance in their common gauge. For a path with at most \(CH\) links, bi-invariant telescoping and Cauchy–Schwarz give
\[
 |T_U-T_V|^2\le CH\sum_{e\in\gamma}d_e^2 .
\]
Averaging over uniform ordered patch endpoints and route orders, the [edge congestion bound](2026-12-02-exact-sparse-link-predictor-stability.md) bounds the mean by \(CH^{-2}\sum_{\rm patch}d_e^2\). The quiet-chart Hessian controls unweighted frame \(L^2\) distance by the square root of this; Cauchy–Schwarz and the actual bounded weight density ratio \(CJ^2\) then give weighted mean frame chord distance
\[
 \sum_z w(z)|F_x^U(z)-F_x^V(z)|
 \le C J H^{-1} \Big(\sum_{\rm patch} d_e^2\Big)^{1/2}.
\]
For the length-L connector, the analogous weighted edge crossing probability \(C/(L^3J^2)\) yields squared weighted mean distance at most \(C(L^2J^2)^{-1}\sum d_e^2\). Normalizing the quaternion bond mean near identity is Lipschitz. Since \(H\asymp LJ\), in the two chosen centered vertex gauges this proves
\[
 (d'_b)^2\le C L^{-2}\sum_{e\in{\cal B}(b)}d_e^2
\]
for each predicted coarse link b of either orientation, with \({\cal B}(b)\) the patch/connector footprint. Gauges at a vertex are chosen once for all bonds using that vertex. It also holds **after full-strength output noise**: draw a common fresh central array in the chosen output gauges, which gives the original conditional law of each field and makes the left-noise multiplication an isometry. It would be incorrect to insist that an original fixed noise remains the same after two different conjugations.

Each fine edge lies in at most \(C(J+5)^4\) footprints of these coarse links: their centers are at the L-grid and the footprint side is \(O(L(J+5))\). Summing over any set of coarse links and its padded fine domain yields
\[
 \|d'\|_{\ell^2(\text{coarse set})}
   \le C(J+5)^2 L^{-1}\|d\|_{\ell^2(\text{padded fine set})}.
\]
No factorization of the interacting fields, coefficient expansion, or pointwise bound on the newly added noise is required at this one step.

## Conditional multilevel consequence and physical limitation

If the pair at **every** retained stage admits the necessary quiet common chart, with compatible representatives on the whole padded domain, apply the bound to the required nested sets. In particular a simultaneous gauge change of the two already compared representatives preserves their chord differences; independent re-gauging does not, and is not a free additional step in this conclusion. Fresh shared central noises may be coupled adaptively after the chart choices of each prior configuration with the correct conditional marginals.

With \(D_{m,N}=\prod_{j=m}^{N-1}L_j\), the [actual length cost](2026-12-02-actual-clock-flat-predictor-control.md) \(\log L_j\gtrsim J(j+1)^2\) and \(J(j+1)\to\infty\) imply that for any \(\epsilon>0\) the product of the displayed gains is at most \(C_{m,\epsilon}D_{m,N}^{-1+\epsilon}\). Thus bounded-amplitude differences supported in at most \(D_{m,N}^{2-\eta}\) fine links, for fixed \(\eta>0\), would give vanishing unnormalized error at fixed output under these chart assumptions. The estimate says nothing about the typical occurrence of those differences or simultaneous charts. If dense rare events instead contribute an \(\ell^2\) norm of order \(D_{m,N}^2\) times a weak tail factor, even this improvement may be insufficient.

Also, a physically scaled one-form in four dimensions uses counting factor \(a^2\) per link in the squared norm, so its norm is \(a\|d\|_{\ell^2}\). The ratio of coarse to fine factors cancels the principal \(D_{m,N}^{-1}\) gain. Coherent transported curvature and physical source normalization must be handled rather than erased by taking the unnormalized metric. The chart escape obstruction and [paired one-layer pricing](2026-12-02-paired-route-exception-pricing.md) remain binding for simultaneous actual laws. A similar count can hold in massless models; it cannot suppress neutral transmission, change perimeter clipping accuracy, or exclude hidden low-energy states. This is a specific nonlinear propagation estimate to use if chart crossings can be controlled by weighted source influence, not that control itself. Independent internal review checked the exponents, coupling and physical normalization.
