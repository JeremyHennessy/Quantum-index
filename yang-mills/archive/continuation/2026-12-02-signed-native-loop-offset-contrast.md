# Exact signed one-layer loop transport with no first-order offset mismatch

2026-12-02 UTC. For actual compact SU(2) predictions, this identifies the remainder of replacing independent bond-offset choices by one common translated fine loop. It remains a finite-layer statement about simple Wilson loops, not a trace-packet estimate or a multiscale bound.

Condition on the actual fine field U and all selected site tags of one [native block](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L72). Take a simple oriented coarse loop C of n distinct unoriented edges, and let X_i(x) be its i-th directed connector at patch offset x; reverse traversal uses the inverse. Let μ_i=E_w X_i(x) be the quaternion mean under the actual common weight and v_i=1−|μ_i|². A reversed link causes no change to v_i and sends its mean to its quaternion conjugate. Conditioned as above, actual bond predictions are independent, with directed quaternion means m_i=μ_i in fallback, m_i=μ_i/|μ_i| in the admitted unique-best branch. In the latter case μ_i≠0 and |m_i−μ_i|=1−|μ_i|. Both statements follow from the [actual selector and weight](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L157-L185).

Let r>0 be the fundamental [central mean](2026-12-02-physical-perimeter-clipping-relative-obstruction.md) at the positive selected penalty parameter. Write T_C=r^(−n) Re V_C. Independent central noises cancel from its conditional expectation exactly. Consequently

    E[T_C | U, site tags] = Re (∏ m_i) = L_C(U) + R_C(U, site tags),
    L_C(U) = E_w Re (∏ X_i(x)).                                                (1)

When the same offset x is used throughout, frames cancel between consecutive edges, including reversals, and the residual conjugation at the base cancels in the trace. Thus L_C really is the average of translated fine lifts along the actual straight connectors, and does not depend on the site tags. Ordered quaternion products are used throughout.

## The exact cancellation and what is left

For F_i(x)=X_i(x)−μ_i, telescope from left to right and use E_w F_i=0 to get

    E_w ∏ X_i − ∏ μ_i =
      ∑_i E_w [(∏_{j<i} μ_j) F_i(x) (∏_{j>i} X_j(x) − ∏_{j>i} μ_j)].

A product telescoping at the right now bounds the suffix difference by ∑_{j>i}|F_j(x)|, since all intervening unit factors and means have norm at most one. As E_w |F_i|²=v_i, Cauchy–Schwarz and the bound for replacing μ_i by a best branch unit factor give

    |R_C| ≤ ∑_{i<j} √(v_i v_j) + ∑_{i in best}(1−|μ_i|).                       (2)

There is no term linear in √v_i **alone**. The right side is a pointwise bound for the actual conditioned fields, not a sign bound and not an assertion of independence of the common-offset connector values. It differs from the earlier [squared first moment endpoint](2026-12-02-weighted-block-predictor-joint-endpoint.md): (1)–(2) compare the **signed** conditional prediction to an actual common-offset Wilson loop, with the surviving pair terms made explicit.

For an integrable fine-measurable signed source F (allowed also to depend on the site tags), the exact mixed residual is E[F(T_C−L_C)]=E[F R_C]. Its absolute upper is

    ∑_{i<j} √( E[|F|v_i] E[|F|v_j] ) + ∑_{i in best} E[|F|(1−|μ_i|)],

where for the last sum a random best-branch indicator is understood inside each edge expectation. This uses actual source-weighted dispersion, not the supremum of F or a uniform absolute clip probability. It does **not** establish uniform bounds on any of these weighted prices in physical units. For two edge-disjoint loops C,D the remaining bond tags and noises are independent given U and all site tags. Hence their exact covariance is Cov(T_C,T_D)=Cov(L_C+R_C,L_D+R_D) under the law of U and the actual site tags. This includes the conditional-mean covariance, not just the covariance at fixed U. No relation is asserted for loops that repeat or share an edge.

## A signed obstruction rather than a positive transfer law

As an algebraic test of (2), take two consecutive connectors equal to exp(±iθ) at equiprobable offsets, the other factors fixed, and admit both best branches (θ small). Taking the two signs in phase gives an average loop cosine cos(2θ); taking opposite signs gives 1. Both have the same individual connector dispersions v=sin²θ and the same unit predictions. A fixed central −1 on a remaining edge flips the contrast without changing any dispersion. The actual pair correction can have either sign in this general connector comparison, or vanish, and a general o(v) bound from the dispersions alone fails. These are connector-array tests, **not** claimed as separately realized by native gauge configurations. The exact native calculation above is for arbitrary actual nonflat U and site tags.

Neither the offset identity nor the pair bound defeats raw perimeter attenuation: deattenuation gives a conditional signed projection but can sharply increase the norm of the individual output observable. With many edges the pair sum can build up coherently. The cancellation algebra holds in an Abelian comparator as well, so it cannot exclude massless Maxwell, log-improved gaplessness, hidden small spectral weight or neutral propagation. Rare relative amplification remains possible because no lower bound on the physical signal or upper bound on the actual source-weighted dispersions has been proved. The next quantitative target from this route is a scale-summable bound for the **signed joint connector defect under a genuinely normalized source**, not another unsigned one-loop upper. The pinned stress trace includes repeated-link structure and is not identified with this deattenuated simple loop.

Internal independent review checked the branch means, signs, common-offset geometry and conditional covariance. The [quaternion fixture](2026-12-02-signed-native-loop-offset-fixture.mjs) checks 512 mixed connector arrays and 128 two-sign controls. It is not a Wilson simulation. No priority, physical mass, or large-distance conclusion is claimed.
