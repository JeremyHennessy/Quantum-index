# Same-offset likelihood comparison extends physical source weighting to the native fallback

2026-12-02 UTC. This removes the within-family offset diameter from the [same-arm source-weighted activation bound](2026-12-02-best-branch-source-weighted-activation-individual-norm.md). It holds for both native baseline branches on the genuine relative hybrid good event. The event's probability and the full connected covariance remain unbounded.

Use the actual two positive histories conditioned on the same last output V and averaged over its true stopped law. At any marked final bond, the normalized transition factor is the weighted mixture of central penalty kernels indexed by native offsets, as in the [actual common-output calculation](2026-12-02-common-output-native-bond-activation-weight.md). Use the same native base weights w_z also in best mode (where the dummy offset has no effect). Write q_i(z) for the baseline predictor in arm i and p_(i,τ)(z) for its hybrid with the same offset under local orientation τ. On Good, for a deterministic d≤2, each movement |q_i(z)−p_(i,τ)(z)|≤d uniformly over i,z,τ. In particular the full swap gives |q_1(z)−q_2(z)|≤d for each **matched** offset, even if the two predicted connector families each have large diameter. No agreement is assumed between their independently restored random offsets.

At v=V_e restore the exact baseline offset law π_i(z) proportional to w_z rho_lambda(v q_i(z)^(-1)) in each arm. Put r_i(z)=|v−q_i(z)|. For any local orientation the true transition factor ratio in arm i is the π_i expectation of exp(lambda v·(p_(i,τ)−q_i)). Jensen, together with q_i·(q_i−p_i)=|q_i−p_i|²/2 and Cauchy–Schwarz on v−q_i, gives the activation bound
$$
 p_e\le \min\{1,\lambda[d^2+d(E_{\pi_1}r_1+E_{\pi_2}r_2)]\}.
$$
Use the maximum over orientations after these uniform pointwise bounds. This radial calculation aligns to **each arm's own** predictor, not to a common direction for two different offset draws.

## The other arm's residual can be charged to the source's own arm

At the same z the component likelihood ratio obeys
$$
 e^{-\lambda d^2/2-\lambda d r_1}
 \le \rho_\lambda(vq_2^{-1})/\rho_\lambda(vq_1^{-1})
 \le e^{\lambda d r_1},
 \qquad r_2\le r_1+d .
$$
This follows by subtracting the two squared chords to v, and does not divide by an actual small selected/cavity weight. The posterior offset law in arm 2 reweights π_1 by this ratio. With u=lambda d, it follows that
$$
 E_{\pi_2}r_2
 \le e^{\lambda d^2/2}\,
       \frac{E_{\pi_1}[(r_1+d)e^{u r_1}]}{E_{\pi_1}[e^{-u r_1}]}
 \le e^{\lambda d^2/2} E_{\pi_1}[(r_1+d)e^{2u r_1}].
$$
For the second step use Cauchy to bound the reciprocal denominator by E exp(u r_1), then nonnegative covariance of two increasing functions of the **same** scalar r_1 to combine the expectations. This is a genuine posterior likelihood comparison; use of the unweighted offset reference after observing v would not yield it. The same bound with the arm roles reversed also holds. In particular for either i, p_e on Good is bounded by the π_i expectation of
$$
 \lambda d^2 + 2\lambda d e^{\lambda d^2/2}(r_i+d)e^{2\lambda d r_i}.
$$

If sqrt(1+lambda) d is bounded by a fixed constant, the **true one-copy forward** moment of (r+d)exp(2 lambda d r) is at most C/sqrt(1+lambda). Indeed under the independent native penalty noise the radial Haar density is proportional to r² sqrt(1−r²/4) exp(−lambda r²/2) on [0,2]. Use 2 lambda d r≤lambda r²/4+4 lambda d² and the usual radial normalization. For lambda≤1 the compact bound suffices for all d≤2. For lambda≥1 and larger d the desired bound can be truncated by one, since lambda d² is then bounded below by a fixed constant. No assumption on the observed v pointwise is made in paying this annealed moment.

## Signed source product with individual physical norms, now in both branches

For any set of marked final bonds in this layer, let Good impose these deterministic all-hybrid movement bounds at each of them. For either arm i multiply by f_i² of an actual earlier source and by the required activation indicators. Given both histories and V the activations factor; use only arm i's above residual comparison and restore its offsets independently across the bonds. Drop Good **after** this nonnegative comparison replaces the movements by deterministic values. Averaging restores that single arm's exact forward noise law, where all final penalty noise magnitudes are independent across bonds and independent of f_i. Consequently each tilted squared-source term is bounded by
$$
 ||f||_2^2\prod_b\min\{1,C[\lambda d_b^2+
                                  \lambda d_b/\sqrt{1+\lambda}]\}.
$$
Omit bonds with bound above one from the required activations if imposing the individual minima; the remaining event only increases. The [balanced marked source comparison](2026-12-02-balanced-cut-signed-source-weighting-and-gauge-forest.md) now yields 4||f||₂||g||₂ times the same product for the two-copy absolute signed difference with Good and the marked activations. Both individual norms can be the actual balanced physical projected norms, without an ordinary coincident product moment. This product holds even for overlapping marked factor scopes, and avoids the baseline fallback offset-diameter lower bound by charging **matched-label** likelihood differences instead.

This closes a specific finite source-weighted fallback step. It still depends on simultaneous relative movement in all hybrids and offsets, does not control exceptional configurations, other layers, or the overlapping complete cut geometry, and does not imply decay above Ward. Relative perimeter effects, coherent curvature, neutral/Maxwell and hidden low-energy controls remain. Independent internal derivation passed; 2,400 finite quaternion mixture inequalities (772 nontrivial subunit comparisons) were checked by stable log-sum-exp arithmetic. No formal verification or literature-priority claim.
