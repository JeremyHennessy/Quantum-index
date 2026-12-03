# Actual common-output activation is paid in noise-scale predictor displacement

2026-12-02 UTC. This gives a weighted quantitative estimate on the positive transition factors at the last step into a **shared fixed stopped output**, after averaging under its true law. It bypasses worst-case density ratios in the integrated test. No smallness of all hybrid predictions or connected components is inferred.

Use the [strictly positive permutation representation](2026-12-02-positive-posterior-without-hard-tag-factors.md) of the actual native transition. At an output bond e in the step into V, write its factor as L(v)=E_z rho_lambda(v q(z)^(-1)) with the actual fixed offset weights w_z and q(z) the prescribed prediction. In the best branch use the same offset weights as dummy ones, which is exact because the predictor ignores z. This allows comparison across best/fallback changes without changing the offset law. For two independent histories conditioned on the **same actual output V**, orientations of other raw variables can be switched as in [positive activation](2026-12-02-positive-posterior-activation-and-raw-gauge-obstruction.md); V itself is fixed in all such switches here. The baseline positive paired weight is W_0=L_1(v)L_2(v), v=V_e, and W_tau is the corresponding weight after an arbitrary hybrid assignment tau on the factor support.

For this baseline pair **reconstruct** two independent offsets conditional on the histories and V with the posterior weights w_z rho_lambda(v q_i(z)^(-1))/L_i(v) separately for the two arms. Use these same offset labels when evaluating all proposed hybrid predictions p_{i,tau}. Let s_0=q_1+q_2 and s_tau=p_{1,tau}+p_{2,tau} as quaternions in R⁴, and set Delta=max over these orientations and arms of |q_i−p_{i,tau}| for the reconstructed offsets. Since the ordinary SU(2) price is one minus the real quaternion scalar,
$$
 \frac{W_\tau}{W_0}
  = E_{\rm offsets}\exp[\lambda\, v\cdot(s_\tau-s_0)] .
$$
The offset reweight is exactly where conditioning on the output enters. The minimum over orientations is a minimum of these true weighted factors, not a comparison of unweighted tag frequencies. Jensen and max-of-expectation ≤ expectation-of-max give the baseline activation probability p_e=1−min W_tau/W_0 at most
$$
 \min\{1,\lambda E_{\rm offsets}
    [\Delta^2+(|q_1-q_2|+2|v-q_1|)\Delta]\}.
$$
Indeed q_1 dot (s_0−s_tau) is bounded by Delta²+|q_1−q_2| Delta: write each self-aligned term q_i dot (q_i−p_i) as half the squared chord and handle the remaining cross term by Cauchy–Schwarz. The residual v−q_1 interacts only with a sum difference of size at most 2 Delta. Thus aligned-output losses are quadratic plus an actual noise-weighted term. No independence among the hybrid fields is required.

Average under the true stopped law and the two conditioned histories, with the reconstructed offsets. Each arm's single-copy forward marginal is recovered **exactly**, including the offset (the extra posterior was precisely its disintegration). Consequently E|v−q_i|² is the actual central noise moment O((1+lambda)^(-1)) and E|q_1−q_2|² has the same bound by the shared v and the triangle inequality, with no assertion of independence of the arms. Cauchy–Schwarz gives
$$
 E p_e\le
 \min\{1,C[\lambda E\Delta^2+
        \lambda(1+\lambda)^{-1/2}(E\Delta^2)^{1/2}]\}.
$$
An exterior/source weight can be kept inside the expectation before using Cauchy–Schwarz or Hölder. Then the actual joint noise moments with that weight must be paid; the unweighted noise moment cannot be factored out as if independent. This is a one-factor normalized activation estimate on the actual shared-output distribution, not a bound at every v and not an unproved comparison with a separate two-copy volume normalization.

## Product estimate on a genuine uniform hybrid event

For any finite set of bonds B in this last layer, let Good assert for each e in B that the corresponding hybrid movement is at most a deterministic d_e **for all offset labels**, in both arms and all local orientations. Thus Good is measurable in the two baseline histories and V, before the posterior offset reconstruction. Given those data the original activations are independent across positive factors; the optional reconstructed offsets can also be independent across bonds. Pointwise on Good bound each p_e by the posterior expectation of lambda d_e²+C lambda d_e(r_{1,e}+r_{2,e}), r_{i,e}=|V_e−q_{i,e}|, using the shared-output triangle for |q_1−q_2|. Take products and only then drop the Good indicator after replacing movement by deterministic d_e. Expand the product. Each monomial has at most one residual r_{i,e} per e. Split its residual product between the two arms and apply Cauchy–Schwarz. Each arm's genuine single forward marginal has **independent raw noise magnitudes across bonds**, so the squared product in that arm is a product of second moments. This holds even if positive factors overlap in their finer supports. It follows without assuming cross-arm independence that
$$
 \Pr(\text{all e in B active and Good})\le
 \prod_{e\in B}\min\{1,C[\lambda d_e^2+
             \lambda(1+\lambda)^{-1/2} d_e]\}.
$$
To insert the individual minima, omit the bonds whose untruncated bound is ≥1 from the required activation event and retain the same Good restriction. This is an annealed product bound for marked factors on a verified deterministic hybrid condition. It neither estimates the complement of Good nor by itself covers paths that use other layers or bare corner loops. In particular it does not assume that all ancestral noises are small. For earlier layers where the two output links may be different and themselves swapped, the displayed common-v algebra cannot simply be reused.

This removes the global min/max density ratio from one genuine transition step for both branch choices, including cell overlap. The unsolved input is a source-appropriate simultaneous estimate on the movement of native hybrid predictors, and an actual connected-geometry argument with the stopped term included. Maxwell, neutral/hidden soft propagation, coherent loop accumulation and relative rare-event amplification remain negative controls; no Ward excess or mass-gap inference. Independent internal checks approved both comparisons; 960 numerical mixture fixtures (474 nontrivial subunit upper bounds) verified the pointwise activation inequality.
