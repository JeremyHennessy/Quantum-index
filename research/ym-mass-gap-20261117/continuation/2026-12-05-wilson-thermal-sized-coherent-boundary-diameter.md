# Thermal-sized coherent histories defeat an endpoint-only Wilson strip bound

December 5, 2026 UTC. Track A C/D1. The [large-deficit cross ratio](2026-12-05-wilson-filled-time-boundary-diameter.md) used center flips with order-one action on every temporal face. The [actual temporal tail](2026-12-05-wilson-filled-strip-source-weighted-temporal-tails.md) charges those histories in the filled Wilson law. The present countertest still makes the boundary cross ratio grow, with **identical endpoint links** and with every temporal face deficit at an arbitrarily small fixed multiple of \(1/\beta\). This proves a failure of an endpoint-and-action-cap uniform strategy, not a typical-history or physical-gap result.

## An actual compact filled-time cell, at bounded thermal action

Use the same open-time, fully activated strip cell and drop no spatial plaquettes. Its two private horizontal paths are \(B_t,D_t\), all temporal and magnetic couplings are \(\beta\), and time is \(0,\ldots,T\) with invariant constant boundary functions. For \(u,v\) pure imaginary quaternions, prescribe vertical histories
\[
 X_t^u=\exp(s_tu/\sqrt\beta),\quad Y_t^v=\exp(s_tv/\sqrt\beta),
 \qquad s_t=(-1)^t-1 .
\]
With even \(T\), both **actual endpoint links** are \(I\), for every choice of \(u,v\). Each rung's scaled temporal face deficit is \(\beta[1-\cos(2|u|/\sqrt\beta)]\le2|u|^2\) or the corresponding bound for \(v\). In particular any fixed positive per-edge thermal cap admits these histories for a nonzero but small enough \(|u|,|v|\). The selected profiles are coherent and prescribed; their probability under the joint law is not estimated here. Let \(R_{uv}(\beta,T)\) be the original conditional cell integral over the two private paths, with its usual coupling-dependent factors unchanged in every entry.

## Weak-coupling limit at each fixed finite \(T\)

Put \(h=B_0\), and write \(B_t=e^{b_t/\sqrt\beta}h,\ D_t=e^{d_t/\sqrt\beta}h\), with \(b_0=0\). The unperturbed minimum at \(u=v=0\) is exactly both private paths constant and equal to the common \(h\). This flat direction has full probability Haar and cannot be fixed as an arbitrary preferred magnetic frame. The normalized ratios at fixed \(T\) have a compact Laplace limit as follows. The temporal deficits and the spatial deficit at \(t=0\) bound from below a positive finite-\(T\) constant times \(\sum_t\operatorname{dist}(B_t,h)^2+\operatorname{dist}(D_t,h)^2\) by the path triangle inequality and Cauchy–Schwarz. At \(t=0\) the vertical links are exactly \(I\). The rest of the spatial action is nonnegative. Outside a fixed chart some path distance is bounded below, so its contribution is exponentially small even after the common finite-dimensional rescaling. Inside, this bound supplies an integrable Gaussian envelope; Haar chart Jacobians are uniformly bounded and converge after the common rescaling. Expanding the actual products of quaternions gives at fixed rescaled coordinates the limiting action
\[
 \frac12\sum_{t=1}^T(|\Delta b_t|^2+|\Delta d_t|^2)
 +\frac12\sum_{t=0}^T |b_t-d_t+s_t(u-\operatorname{Ad}_h v)|^2 .
\]
The power from the transverse integration is the same in each ratio. This local Gaussian limiting method has standard Wilson weak-coupling background (e.g. [Chatterjee, §2](https://arxiv.org/abs/1602.01222)); no uniform chart theorem is imported for this prescribed-cell result.

Write \(z=b-d\) and integrate the common private increments. Their Jacobian and free Gaussian integral are independent of \(u,v,h\); the remaining kinetic action is \(\sum_t|\Delta z_t|^2/4\), with \(z_0\) free. Let \(L\) be the open-path Laplacian on \(T+1\) sites and \(A=I+L/2\). Completion of squares gives the exact limit
\[
 \lim_{\beta\to\infty}\frac{R_{uv}(\beta,T)}{R_{00}(\beta,T)}
   =\mathbb E_{h\sim{\rm Haar}}\exp[-c_T|u-\operatorname{Ad}_h v|^2],
 \quad
 c_T=\tfrac12 s^\mathsf{T}(I-A^{-1})s .
\]
The constant in \(s\) drops from \(I-A^{-1}\). For the pure alternating vector \(w_t=(-1)^t\), \(Aw=3w-e\), with \(e\) equal to the endpoint values of \(w\) and zero elsewhere. The inverse is entrywise nonnegative by the discrete maximum principle and row-stochastic because \(A1=1\); symmetry also gives column stochasticity. Thus \(|w^\mathsf{T}A^{-1}e|\le2\) and \(c_T=(T+1)/3+O(1)\), with absolute error at most \(1/3\).

## Exact iterated cross-ratio obstruction

Compare \(u,v\in\{0,a\}\) for any fixed \(a\ne0\) small enough for the chosen thermal cap. For a mismatched pair the limiting ratio to \(R_{00}\) is \(e^{-c_T|a|^2}\). For a matched pair with \(u=v=a\), the adjoint image of \(a\) under Haar is uniform on its sphere; its dot product with \(a/|a|\) divided by \(|a|\) is uniform on \([-1,1]\). Thus the exact iterated comparison has
\[
 \lim_{\beta\to\infty}
  \frac{R_{00}(\beta,T)R_{aa}(\beta,T)}
       {R_{0a}(\beta,T)R_{a0}(\beta,T)}
   =\frac{\sinh(2c_T|a|^2)}{2c_T|a|^2}.
\]
It grows exponentially as \(T\) then tends to infinity, apart from its explicit linear divisor. The remaining Haar optimization is essential: replacing it by one arbitrary orientation would miss the collective sector. By continuity and positive support, with appropriately balanced finite positive right messages one may approximate the two-column normalization that realizes the binary row contrast \((\sqrt{\mathrm{cross\ ratio}}-1)/(\sqrt{\mathrm{cross\ ratio}}+1)\). A single all-history, all-future contraction factor less than one cannot hold in this regime even after the endpoint and temporal-action restrictions above.

The order of limits matters. This proves the prescribed-history obstruction at each finite \(T\) followed by growing \(T\), or along a resulting diagonal with sufficiently fast \(\beta\). It **does not** prove a lower bound in the simultaneous log-coupling physical scaling or in probability under the actual exterior law. It does not undo the large-deficit exclusion, which controls different histories. It does show that ordinary thermal action bounds and true endpoint matching alone cannot replace information about temporal coherence. The next useful pivot is a source-weighted estimate of that coherence (or a genuinely different physical transfer strategy), not a larger worst-history cutoff. Neither the original complete stress response nor the inverse moment or mass gap is paid.

Separate internal referee checked chart domination, gauge orientations and Haar orbit, the open-path coefficient, endpoint anchoring and the limits. The [diagnostic fixture](verify-wilson-thermal-sized-coherent-boundary-diameter.mjs) passed 35 independent quadratic solve checks in the original and reduced variables, 210 angular integral comparisons and 840 action-cap checks. This is not external review or a simulation of typical Wilson paths.
