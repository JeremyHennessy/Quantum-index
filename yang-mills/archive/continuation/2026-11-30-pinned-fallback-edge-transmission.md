# Signed edge transmission, rather than fallback connectivity alone

**2026-11-30. Exact two-replica bound within the actual pinned tag posterior at fixed finer input and coarse observation. No estimate on the fluctuating-input term.**

The [product comparison for active sites](2026-11-30-pinned-fallback-product-lower-comparison.md) can neither establish nor rule out long active clusters for the selected parameters. Even a large active cluster need not transmit a response. The [native conditional tag model](2026-11-30-pinned-fallback-tag-component-factorization.md) admits a second, edge-weighted connectivity test that can be strictly smaller than the active-site graph, and does not require that graph to be subcritical. The method is a form of disagreement percolation; see [van den Berg and Maes](https://ir.cwi.nl/pub/1472/1472D.pdf) for the general comparison context.

Fix U at level \(m+1\) and all observed V at level m. Sum bond tags but retain site tags. For the two independent replicas of their exact posterior, condition on unordered site-tag pairs with the correct multiplicities. If a pair consists of two different tags, choose an arbitrary reference ordering; \(s_x=\pm1\) chooses its assignment to the two replicas. Sites with repeated pairs need no sign, and any edge with such an endpoint gives a constant replicated weight. At a genuinely two-ended edge, the weight is either
\[
 a_e=K_e(t_x,t_y)K_e(t_x',t_y'),\qquad
 b_e=K_e(t_x,t_y')K_e(t_x',t_y),
\]
where \(K_e\) is the positive actual one-edge likelihood factor obtained from [the pinned kernel](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L72) at this U,V. Dependence of \(K_e\) on the fixed output at e is suppressed. Its larger entry favors either \(s_xs_y=+1\) or \(-1\); keep that sign.

Write the edge factor as \(\min(a_e,b_e)+|a_e-b_e|1_{\{\text{favored sign}\}}\). Introduce an open edge for the second summand. Conditional on tag pairs and signs, openings are independent and each has probability at most
\[
  p_e=1-\frac{\min(a_e,b_e)}{\max(a_e,b_e)}
     =1-e^{-|\log(a_e/b_e)|}.
\]
Use \(p_e=0\) for ties, repeated pairs, and any edge at which a branch makes the frame independent of one endpoint tag. An active edge with multiplicatively separable \(K_e\) also has \(p_e=0\) exactly. Given pair data and the open graph, the signs are uniform over the assignments satisfying its signed constraints. Inconsistent cycles have zero weight, and consistent components have independent fair overall signs. In particular absolute edge weights do not permit replacing negative constraints by positive ones.

For bounded real tag functions \(f,g\) with site supports A,B, use \(2\operatorname{Cov}(f,g)=E[(f_1-f_2)(g_1-g_2)]\). On the event that no open component meets both A and B, simultaneously reversing all open components that meet A reverses \(f_1-f_2\) and leaves \(g_1-g_2\) fixed. This kills the conditional product exactly. The remaining bounded product gives
\[
 |\operatorname{Cov}(f,g\mid U,V)|
 \le \tfrac12\operatorname{osc}(f)\operatorname{osc}(g)\,
       E\!\left[ \Pr_{\mathrm{Bernoulli}(p_e)}(A\leftrightarrow B)\mid U,V\right].
\]
The expectation is over the true unordered pair posterior. The connection probability inside is for independent inhomogeneous edges **at fixed unordered pairs**, by coupling independent uniforms after the signs have been drawn. A deterministic upper substitute at fixed U,V takes the largest cross ratio over allowed pairs. The generic SU(2) range gives \(|\log(a_e/b_e)|\le4c\) with \(c=\beta_{m+1}\,\mathrm{penalty}\); this crude bound does not certify subcriticality at the selected parameters. Actual averaged cross ratios may be much smaller, but no such estimate has been assumed. This formula differs from simply bounding a path by the probability that all its sites are active.

For two distinct coarse output bonds e,f, their conditional likelihood log-Hessian at fixed U is the conditional covariance of the two local likelihood scores on the endpoint tags. The bound applies to that term. After U fluctuates the second, separate posterior-input covariance in the [exact log-Hessian decomposition](2026-11-30-pinned-fallback-tag-component-factorization.md) survives. A fine stress trace is not itself a final site-tag function at fixed U. No bound on this second term, on the normalized trace, or on its long-distance rate is obtained here.

An exact frustrated three-edge fixture with favored weights 9, other weights 1, partition sum 488, and one negative edge gave a signed endpoint numerator \(-160\) and open-connection weight 416; the all-open inconsistent triangle had weight zero. This checks signed cancellation and the comparison's direction. It is not a Wilson ensemble measurement.
