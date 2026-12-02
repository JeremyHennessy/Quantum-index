# On the actual best branch one arm pays the marked activation in its own noise

2026-12-02 UTC. This obtains a source-weighted native last-layer product bound using only individual source L² norms on an explicit good event. It can therefore use the actual balanced cut norms without a coincident product moment. It does not make the good event typical or the complete cut supports disjoint.

Use two native histories conditioned on shared last output V, and average under its true stopped marginal, using the [positive permutation representation](2026-12-02-positive-posterior-without-hard-tag-factors.md). Fix a finite set of final-layer bonds B and a good event measured from the baseline histories/V. At every e in B require that both baseline predictors use the **best** branch, and that every hybrid predictor is within deterministic d_e of the corresponding baseline predictor, for all local orientations and all dummy offsets. A hybrid is allowed to be a fallback if this bound still holds. The baseline predictors do not depend on offsets because they are best. Swapping all variables in that factor's support takes predictor 1 to predictor 2 with the same local offsets and fixed output, so |q_1−q_2|≤d_e. This uses inclusion of the full swap in the local minimum, not any agreement in raw payload with V.

Let p_e denote the actual activation probability conditional on V and on the baseline oriented histories. In the [common-output Jensen estimate](2026-12-02-common-output-native-bond-activation-weight.md), take the radial alignment with either q_i. The bound for both choices of i is
$$
 p_e \le \min(1,2\lambda d_e^2+2\lambda d_e|V_e-q_i|).
$$
The quadratic part pays the squared movement and the difference of the two baseline predictors (both bounded by d_e). The residual is measured in the **same** arm as i. This is stronger than using an unrelated arm's posterior noise together with a squared source.

Consider a genuine prior (finer than the last output) source f in arm i. Directly multiply by f_i² and the conditional product of p_e on the good event. Reconstruct baseline offsets as usual; on this event they are dummy and do not change the inequality, so their posterior values can be restored when extending the one-arm marginal. Only after replacing the movement and both-best conditions by the deterministic product bound drop the good indicator. Under the resulting genuine one-arm forward marginal, the whole final penalty noise array is independent of the finer f_i and independent across bonds. This is true even if the two original conditional histories are correlated after averaging over their shared output. Thus
$$
 E[f_i^2\,1_{\rm Good}\,1_{\rm all\ B\ active}]
 \le ||f||_2^2 \prod_{e\in B}
       \min(1,C[\lambda d_e^2+\lambda(1+\lambda)^{-1/2}d_e]).
$$
The individual minimum can be implemented by omitting required activations with untruncated bound ≥1 while retaining Good. No volume factor, separate-arm independence, or source supremum is used. The underlying conditional activation product comes from the exact positive replica expansion.

Apply the [two-copy signed Cauchy bound](2026-12-02-balanced-cut-signed-source-weighting-and-gauge-forest.md) with W=1_Good 1_all B active. The marked expectation of |Delta f Delta g| is bounded by 4||f||₂||g||₂ times the same product, **not** by an ordinary ||fg||₂. Both sources can be the physically normalized balanced planar projections whose individual L² norms are controlled by the known separated norm. They are functions of the bare finer links, so the noise independence used above remains exact. The retained cut-support overlap, and the graph connections not using these marked final transitions, still obstruct an estimate of the whole covariance.

For a genuine baseline fallback, full swap controls only **same-offset** predictors. To charge arm i's noise without using the other arm, a uniform diameter h_e of the **opposite** baseline offset family suffices, yielding the additional lambda h_e d_e cost (use both diameters if using both arm inequalities). At an interior native cost cutoff c, a fallback family has |m|≤1−c and average squared distance of two independent offsets equal to 2(1−|m|²). Its diameter is therefore at least sqrt(2(2c−c²)); one cannot claim a vanishing offset-diameter bound for all native fallback fields. This does not rule out more refined weights or an actual small probability of relevant fallback.

The established advance is a finite physically normalized signed product upper in a genuine common-output chart, with no extra source moments, conditional on a specific relative hybrid condition and baseline best branches. Their joint actual probabilities, contribution of complement and support overlap through the full hierarchy are open. The estimate does not improve a trace inverse moment or imply a mass gap. Independent internal proof check and 3,200 two-arm mixture inequalities passed; no literature-priority claim.
