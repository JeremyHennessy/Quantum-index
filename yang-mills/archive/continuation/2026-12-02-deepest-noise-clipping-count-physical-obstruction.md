# Deepest-layer clipping is not sparse enough for the guarded counting contraction

2026-12-02 UTC. An exact actual-rate test of the [subquadratic sparsity premise](2026-12-02-guarded-nonlinear-l2-field-contraction.md), at fixed output level and growing terminal depth. It rules out counting changed raw edges as the missing nonlinear argument, not cancellation or decay of the actual output.

Fix one coarse output link at level m, and use the deepest inherited noise at \(i=N-1\). Let \(D_i=a_m/a_i=\prod_{j=m}^{i-1}L_j\). The [mixed-radix support proof](2026-12-02-global-noise-cap-fails-weighted-germ-clipping.md) gives \(D_i^4\) distinct parallel edges with positive coefficient in the coherent centered straight link dependence. Work with embedded support. At this layer the actual independent central-noise parameter is exactly \(\lambda_i=b_{\rm kernel}\beta(N,p,N)\), from the bare input coupling of the actual transition, not one of the intermediate shooting couplings.

For fixed chord cut \(0<u<2\), set \(x_0=u^2/2\). The SU(2) Haar density in price x is a positive constant times \(\sqrt{x(2-x)}\) on [0,2]. Laplace at the endpoint \(x_0\) gives
\[
 \Pr_\lambda(\mathrm{chord}(W)>u)
 =
 \frac{\int_{x_0}^{2}e^{-\lambda x}\sqrt{x(2-x)}\,dx}
      {\int_0^{2}e^{-\lambda x}\sqrt{x(2-x)}\,dx}
 \sim \frac{\sqrt{x_0(2-x_0)}}{\sqrt2\,\Gamma(3/2)}
           \lambda^{1/2}e^{-\lambda x_0}.
\]
For the numerator, put \(y=\lambda(x-x_0)\) and use dominated convergence at the interior endpoint; for the denominator use \(y=\lambda x\) and the square-root endpoint. Constants are fixed by the cut and do not depend on the prediction.

In the pinned [public running witness](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/HierarchyBridge.lean#L16-L25), \(\beta(N,p,N)/\log(1/a_N)\to s>0\) uniformly in p. The [actual clock](2026-12-02-actual-clock-flat-predictor-control.md) gives \(\log L_i=o(\log D_i)\) at fixed m. Thus \(\log(1/a_N)=\log D_i+\log(1/a_m)+\log L_i\) and for this deepest layer
\[
 \Pr(\mathrm{clip})=D_i^{-\gamma+o(1)},\qquad
 \gamma=b_{\rm kernel}s u^2/2 .
\]
No assertion of this exact exponent is made for all intermediate shooting couplings.

Let C be the number of actually clipped variables among the identified \(D_i^4\) links only. At fixed N,p they are independent Bernoulli variables with a common deterministic rate. If \(\gamma<4\), the mean tends to infinity and \(\mathrm{Var}(C)\le EC\); hence
\[
 C=D_i^{4-\gamma+o(1)}\quad\text{in probability}.
\]
Each changed noise chord is between u and 2, so the counting \(L^2\) link difference on this subset is likewise \(D_i^{2-\gamma/2+o(1)}\) in probability. For the sufficiently small fixed cap relevant to the quiet comparison one has \(\gamma<2\). The necessary input premise of at most \(D_i^{2-\eta}\) changes for the conditional sparse convergence is then false even on this one genuine subset. In order for that count route alone to work one would need a cap exponent strictly exceeding 2, before attempting chart probability or a physical normalization. This is a statement about the link count or norm of the **raw canonical noise-coordinate changes**, not a lower bound after gauge alignment or under aggregated conditional responses.

The paired comparison remains valid locally. Deeper use must estimate weighted fluctuation/cancellation or a gauge-invariant source norm, not feed typical clipped samples into the unweighted sparse argument. This conclusion is uniform in the bare prediction for the independent noise count, but does not by itself establish what the nonlinear map actually does with those changes. No physical-loop or stress relative bound, interacting correlation rate, neutral-channel suppression, or gap follows. Independent internal review checked the Laplace constant, actual deepest-rate identification, and count scope.

The [endpoint Laplace fixture](2026-12-02-deepest-clipping-laplace-fixture.mjs) checked five distinct fixed caps against the asymptotic prefactor; it is quadrature, not a simulated Wilson configuration.
