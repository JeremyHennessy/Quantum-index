# Genuine inherited noise puts a floor under blanket selector replacement

December 2, 2026 UTC. This tests the [new forward entropy budget](2026-12-02-native-selector-forward-entropy-through-depth.md) against the actual incoming noise, not a prescribed connector array. A gauge-invariant angular certificate uses two fine lifts of a native coarse square. For arbitrary conditional earlier predictor fields the certificate forces either fallback or order-one conditional path cost. Even on the earlier-flat benchmark, the true expected one-layer path cost of substituting all best bonds is extensive in the number of marked squares. This is an obstruction to a blanket small-entropy method, not a lower bound on the final stopped observable's error.

## A bounded test detects thermal-scale center dispersion

On a best bond let q be the true selected normalized mean and M=E_w P_Y be the proposed offset mixture, with q,Y unit quaternions and the true output noise at rate λ. In Haar convention Z(t)=∫exp(t v·q)dv and r(t)=(log Z)′(t). For f(v)=exp[−λ(1−v·q)], f∈[0,1], exact spherical integration gives

    E_{P_q} f − E_M f =
      [e^(−λ) Z(2λ)/Z(λ)] E_w[1−Z(λ sqrt(4−|Y−q|²))/Z(2λ)].

For λ≥1 the prefactor is bounded below by a positive constant, from the radial compact Laplace bounds. The function r is increasing (tilted variance) and positive at 1. The interval from λsqrt(4−d²) to 2λ has length at least λd²/4. Its top portion of length min(1,λd²/4) lies above or at 1. Integrating r on that portion gives a uniform lower on the deficit by c min(1,λd²). Thus the conditional entropy in the actual orientation obeys

    D(P_q||M) ≥ c [E_w min(λ |Y−q|²,1)]².                     (1)

Pinsker and the bounded test justify this from below. No far-offset moment, self-normalization, or alternative-law expectation is needed.

## Actual fine loops force a gauge-invariant thermal variation

Choose an embedded coarse square of side L raw fine links and agree on one offset z at all four connectors. The adjacent frame factors cancel in its product up to base conjugation as in the [exact common-offset formula](2026-12-02-signed-native-loop-offset-contrast.md). Therefore A_z=d_geo(1, common-offset product), the SU(2) angle in [0,π], is the angle of the true actual fine Wilson loop, regardless of current site tags. The metric is bi-invariant.

For z,z′ independently drawn from the pinned common-offset w, their loops have disjoint fine edges whenever one unused coordinate differs. By the [native roll weights](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L59-L96), each offset coordinate is a convolution of uniforms on L lattice coordinates. Its maximum atom is ≤1/L by convolution with probability. The probability of agreement in one such coordinate is ≤1/L, so the disjoint probability is bounded below for L≥2. Both shifted fine loops are inside the nonwrapping footprint.

For each disjoint pair, condition on arbitrary earlier predictors/tags and on every incoming independent noise except a single fine edge on the first loop. Then A_z′ is fixed. Because the private edge occurs once, the first loop's conditional SU(2) element has law proportional to exp(κ v·u) for some unit u, with the true incoming rate κ; central noise is also inversion invariant. Uniformly over u its angle θ to the identity has density at most C sqrt(κ) when κ≥1. To see this write u=(u_0,u_perp), s=sinθ, c_θ=cosθ, v=|u_perp|. Its angle density is bounded by

    C κ^(3/2) s² exp[κ(u_0 c_θ + v s−1)]/(1+κ v s)

using the S² fiber integral and the compact normalizer. For v≥s/2 the denominator pays the factor κs². For v<s/2 the two unit vectors (u_0,v) and (c_θ,s) differ by at least s/2, so the exponential is at most exp(−κs²/8), which pays the same factor. This includes the poles and noncommuting centers. Thus for some universal small h>0 the conditional probability of |A_z−A_z′|≥h/sqrt(κ) is bounded below on each disjoint pair. Let W be the w⊗w mass of such separated disjoint pairs **for the realized fine field**. Then E[W|earlier predictors,tags]≥c and P(W≥c′|earlier predictors,tags)≥c′ because 0≤W≤1. No independence across offset pairs is claimed. For disjoint padded square footprints these certificates themselves use disjoint incoming noises and are conditionally independent before reading the current site frames.

## From the fine certificate to native forward path entropy

On any realization with all four bonds best, let q_b be their four actual normalized means in their corresponding traversal orientation. The same q_b is used for both offsets. By the triangle inequality for angle and product distance, every separated pair in W forces at least one of the eight connector distances d_geo(Y_b(z),q_b), d_geo(Y_b(z′),q_b) ≥ h/(8 sqrt(κ)). Group chord and angle are uniformly comparable. The native schedule has λ/κ bounded below uniformly in the deep range: λ=bβ(N,p,m+1), κ=bβ(N,p,m+2), the [actual coupling band](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L213-L227) is within fixed factors of the corresponding hatted couplings, and consecutive hatted values differ by slope·log L on a clock where L≤log(hatβ). Integrating over z,z′ gives

    Σ_b E_w min(λ |Y_b−q_b|²,1) ≥ c W.

This holds for every actual current site tag realizing the all-best condition. Inversion preserves chord distances for reversed bonds. By (1) and the elementary square-sum bound, the total conditional KL is at least c W² if **all four** best bonds of this square are marked for substitution. In general the conclusion on W≥c′ is a dichotomy: some bond falls back, or the actual all-best substitution pays at least a fixed constant. A fallback has zero *edit* cost; do not count it as a lower-bound contribution.

On the earlier-flat conditional benchmark (not claimed to be an almost sure Wilson event), all four are best with probability tending to one over incoming noises by the [actual growing quiet-patch bound](2026-12-02-actual-clock-flat-predictor-control.md). This uses the real λ≫any fixed power of patch width there, not a new clock. Then E of the true sum of conditional best-edit entropies is at least a positive constant per packed square. For any finite family of squares with disjoint chosen bonds and padded footprints, conditional entropy of the augmented one-layer record (incoming links, site tags, new bonds) equals the sum of these expectation costs by the chain rule and product conditional laws. Hence it is at least c times the number of marked squares when the conditional flat hypothesis covers them. In particular the previous upper budget cannot be made small in this benchmark by better treatment of large outliers alone: genuine thermal variation overwhelms the blanket comparison in this topology.

This lower bound is on an *augmented path entropy*. It does not imply a lower bound for TV, for the marginal without site tags, or for actual final fixed-output observables. It does not rule out a sparse influence-weighted edit strategy, cancellations under a properly normalized physical source, or a comparison with matched thermal variance rather than pure independent offsets. For arbitrary nonflat prior only the cost-or-fallback dichotomy is proved, not an all-best frequency. The witness is true compact inherited noise, distinct from a bare plaquette amplitude floor. Massless comparators, coherent curvature and neutral propagation remain valid falsifiers for physical claims; neither long-distance decay nor mass generation follows.

Independent internal review checked the angular density including poles, distinct offset geometry, comparability of rates and correct KL scope. The [fixture](2026-12-02-verify-native-forward-selector-thermal-floor.mjs) checks the exact radial test and the offset geometry. No Wilson simulation or external proof review.
