# Periodic Wilson center signs: pay the correction in the original measure

December 4, 2026 UTC. Track A, C/D1. Base `697bfdcfdcc109a5e96c71c4dd9fdbc797e13ec4`. This targets one **actual** collective contribution rather than further widening the [conditional slab](2026-12-04-wilson-coupled-slab-cap-screening.md). It does not identify all of that slab’s connectors with these signs. [Misumi, arXiv:2612.00849v1 §IV.2 Eqs. (35)–(36) and §V.3 Eq. (75)](https://arxiv.org/html/2612.00849v1#S4.SS2) treats exact sign integration on an open two-dimensional base with a twisted compact direction pair in a different construction. No twist, continuum conclusion, or asserted gap from that paper is imported here.

## Scope and result

Use the original untwisted homogeneous periodic four-dimensional SU(2) Wilson law on a product of a two-dimensional periodic base with a two-dimensional periodic transverse grid of M sites, on the compatible non-aliased pages with the period bound of the [original marked-action theorem](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Keep as S the exact quotient of every base-link block by its common center sign, together with every transverse link. Let F and G be gauge-invariant real probes with their **projected base-edge sign footprints** contained in proper contractible rectangular plaquette patches A and B, respectively. Include the fillings of all footprint cycles in those rectangles; they need not be disjoint for the estimate. Their other continuous dependencies are not removed. For beta sufficiently large on these pages, some uniform c>0 gives, for r>1 and q_r=(1−1/r)/2,
```
||F−E[F|S]||_2 ≤ sqrt(2) ||F||_(2r) [min(1,2|A| exp(−c beta M))]^q_r.
```
Therefore the difference between the original covariance of F,G and the covariance of their retained quotient means costs at most the **product** of the analogous right sides. This pays the inner sign part even on the original periodic torus. At fixed positive physical transverse area with M of order a^(-2) and logarithmic running beta, the allowance pays any prescribed mesh power for fixed r>1 if support counts and the two actual 2r norms grow at most polynomially. There is no assumption of typical small fields pointwise, small relative probability under a substitute measure, or a good global sign pattern. A complete native stress estimate would first need to verify membership and source budgets; this statement does not supply its remaining quotient covariance.

## Exact periodic law, including the nonzero coupling

Write each oriented block as U_e(y)=xi_e V_e(y) with xi_e=±1 shared over all y in the transverse torus. One can choose a measurable section by the sign of the sum of real parts on the block (ties form a Haar null set), or any measurable orbit section. Before the action, product Haar splits into the quotient law and independent uniform xi_e. Each genuine mixed plaquette contains the same base-edge sign twice; transverse plaquettes contain none. A pure base plaquette block p has Boltzmann sign factor exp(beta H_p eta_p), where H_p is the sum of the representative half-traces over the transverse block, eta_p is the product of xi_e around p, and the actual sum of half-traces is eta_p H_p.

The image of the base edge-to-plaquette sign map on the periodic base consists of all sign patterns with total parity +1. Inclusion follows from incidence. Conversely dual paths joining pairs of negative faces make any even set, and all fibers of this finite homomorphism have the same size. Thus the conditional plaquette sign law is the independent tilted law with t_p=tanh(beta H_p), conditioned on total even parity, not the open-base product law. Two winding variables also exist if probed; they are not being bounded here.

At fixed S the genuine vertex center gauge transformations constant in the transverse fiber preserve the representatives and act by coboundaries on xi. Consequently the Walsh expansion of a gauge-invariant observable in its sign variables uses only characters with even edge incidence at each vertex. A footprint in a proper contractible rectangular base patch lets each such cycle be filled by plaquettes in the patch. Therefore F at fixed S is a function of just the eta signs in A, and likewise for G in B. No deduction about winding or support wrapping around the torus is made.

As an exact check for disjoint A,B, write chi_A and chi_B for the sign products in them, and a,b,c_C for products of t_p on A,B, and their complement. Under the independent tilted law, conditioning on total parity induces the relative density (1+c_C chi_A chi_B)/(1+abc_C) on A and B. Algebra gives the original conditional covariance
```
Cov(F,G | S) =
    [c_C/(1+a*b*c_C)^2] Cov_0(F,chi_A) Cov_0(G,chi_B).
```
There is no sign assumption on c_C. The denominator is positive at each finite beta, but need not have a uniform lower bound, and the expression need not vanish at separated supports. For example at a fixed quotient configuration choose transverse links equal to the identity and make all base links constant across transverse sites so that the mixed plaquettes are trivial. An Abelian rotation exp(i theta sigma_3) on a contiguous segment of parallel base links creates an inverse pair of curvature endpoints and no other base plaquette defects. With cos(theta)=1/(beta M) in (0,1), each endpoint has beta H_p=1, all other beta H_p=beta M, and the normalized sign-dependent grouped plaquette marks at the endpoints are just their eta signs. If the complementary product c_C≥1/2, the conditional covariance is at least sech(1)^4/8 independent of distance. The event persists in sufficiently small neighborhoods at fixed regulators; their probabilities are not calculated. This is a control against a uniform pointwise estimate, not an ambient lower bound.

## Pay the term without dividing by parity probability

At each base plaquette define s_p=sgn(H_p), taking + on ties. If the actual eta_p differs from s_p then eta_p H_p≤0, so the M distinct **actual** plaquettes of that transverse block obey
```
sum_y h_{p,y}(U)=M−eta_p H_p≥M,   h(U)=1−Re U.
```
Apply the cited marked-action theorem directly to this deterministic set of M distinct original faces with unit weights. For fixed eligible t>0, its exponential moment is bounded by exp(C t M), with C uniform on the stated compatible pages. Markov at threshold beta M proves `Pr(eta_p≠s_p)≤exp(−t(beta−C)M)≤exp(−c beta M)` for beta≥2C. This uses the actual original compact measure, not the auxiliary independent tilted signs before parity conditioning. In particular it works even if the preferred s_p globally have odd parity.

Sample two replicas of the full links independently given S; after integrating out S both have exactly the original Wilson marginal. Their F values agree when both signs match s_p in A, because the same representatives, same transverse links and same A signs determine F. A union over these |A| signs in both replicas costs δ_A=min(1,2|A| exp(−c beta M)); it does not count the other base plaquettes. The exact conditional variance identity and Hölder then give
```
||F−E[F|S]||²_2 = (1/2) E|F(X)−F(Y)|²
  ≤ 2 ||F||_(2r)^2 δ_A^(1−1/r).
```
In particular there is no need to bound a reference evaluation at an unobserved signed configuration; only **actual** L^(2r) source norms enter. If a uniform bound is available the same proof uses r=∞. Orthogonality of conditional expectation gives the two-covariance difference as the L² pairing of residuals, so ordinary Cauchy–Schwarz proves the claimed product allowance.

## Decisive limitation and verification

The large transverse marked price removes a specific sign innovation at physical precision. It says nothing about long-range dependence of S, gauge-singlet sign-even fluctuations, or about open-to-periodic interchange for the full transfer. Indeed any already S-measurable probe has identically zero sign innovation at all distances; no bound on its entire covariance follows. The next question is whether the genuine representative quotient has a controlled source overlap on the surviving neutral modes, without deleting the untwisted zero mode or importing a twisted finite-torus gap. The method is compatible with massless sign-even comparators and does not pay the stress-trace inverse moment.

Separate internal referee checked the exact gauge/patch qualification, sign cancellation, marked cost and conditional projection. [Integer fixture](verify-periodic-wilson-sign-innovation.mjs) verifies 1,024 conditional covariance identities and the even-pattern image/fibers over all 4,096 assignments of a small periodic cellulation. Analytic marked estimates provide uniformity, not the fixtures. No priority, peer review, or continuum conclusion.
