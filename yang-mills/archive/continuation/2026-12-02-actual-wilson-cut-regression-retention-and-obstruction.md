# Actual Wilson cut regression retains fixed raw detectors but not normalized cut energy in general

December 2, 2026 UTC. This tests the [remaining smoothing loss](2026-12-02-actual-cut-regression-loss-spectral-split.md) with actual lattice variables rather than an abstract transfer ratio. The failure below is for genuine normalized cut observables, not the propagated signed native trace.

Use the exact two complete antipodal bare cuts B, the full strict-left field L (which includes the inward normal connectors but excludes the tangential cut links), and Q=PP* from the [physical cut regression](2026-12-02-actual-cut-regression-square-root-gradient.md). For any real cut test g the smoothing cost is exactly

    D(g)=<g,(I-Q)g>=E Var(g(B)|L)=min_k E|g(B)-k(L)|².

Constants in g cancel. This is the actual bare gauge law at the same original period throughout.

## Lower and matching upper on a normalized microscopic face

Let p be a plaquette contained in a cut, e one of its tangential edges, and g_p=beta(1-w_p) centered by its actual mean, where w_p is the real part of its Wilson holonomy. The sigma of all bare links except e contains L. Total conditional variance therefore bounds D(g_p) below by the average conditional variance with all links except e fixed. The remaining link v obeys the actual SU(2) heat-bath law proportional to exp(kappa v·n), with kappa=beta times the length of the actual staple sum and 0<=kappa<=6 beta. The single marked price uses a unit incident staple q, so its varying part is -beta v·q. No independence of q and the other staples or lower bound on their sum is used.

Under this conditional law x=1-v·n has density proportional to exp(-kappa x) sqrt(x(2-x)) on [0,2]. Its normalizer is comparable to (1+kappa)^(-3/2). On two disjoint fixed, separated subintervals of [1/8,3/4] in the coordinate x(1+kappa), the probabilities are each bounded below uniformly. With two independent radial copies this gives Var(x)>=c/(1+kappa)^2. The three transverse directions have zero cross-covariances and variance E[x(2-x)]/3>=c/(1+kappa), from the same radial windows. These estimates include kappa=0 by choosing any axis. Thus in every unit direction q the conditional variance of v·q is at least c/(1+kappa)^2. For beta>=1 this proves the actual page-independent lower

    D(g_p) >= c beta²/(1+6 beta)² >= c' > 0.

The [actual bare joint scaled energy moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) bounds ||g_p||² above by C along the native pages. Hence a fixed fraction of the cut norm is lost in D; also ||g_p-Q^(1/2)g_p||²/||g_p||² is bounded below by a positive constant, since D(g_p)<=2||g_p|| ||(I-Q^(1/2))g_p||. This is not a mere rare-boundary construction: the conditional lower holds for every exterior specification of e.

A corresponding upper matches the unscaled order directly. Predict w_p by the real part of the inward plaquette one slice away, a function of L. Transport each inward edge to its original endpoints with the inward normal connectors. On the four edges the chord discrepancies are exactly the chords of the four side faces of the prism, and the product of transported edges is conjugate to the inward holonomy. Thus |U-V|<=sum of the four side chords for original and transported face holonomies U,V. Since both are unit quaternions,

    |Re U-Re V| <= |U-1| |U-V| + |U-V|²/2.

Every chord on the right has L^4 norm at most C beta^(-1/2) by the actual scaled second energy moment. Cauchy and Minkowski give an upper C beta^(-2) on the mean squared scalar prediction error, hence on D(w_p). The lower above gives matching Omega(beta^(-2)). The cutoff normalization beta is exactly strong enough to turn that vanishing raw error into a nonvanishing error.

## Several signs and a class retained without a transfer ratio

Choose any family of marked cut plaquettes p, with one active tangential edge e_p each, so no chosen edge occurs in another marked face and no ordinary Wilson face contains two chosen edges. This includes packings of fixed lattice separation on a cut. Conditional on all other links the active heat baths now factor, and each signed linear coefficient c_p multiplies only its assigned face. The same per-link lower and total variance imply

    D(sum_p c_p g_p) >= c sum_p c_p²

for arbitrary deterministic real signs and weights. No general upper on growing signed sums is claimed. As an explicit raw one-slice scaling test, packing order a^(-3) marked faces in a fixed transverse window and taking coefficients of order Z_a/(a beta) yields loss at least c Z_a²/(a^5 beta²), where Z_a is a chosen scalar normalization. This is only a bare slice trial, not the normalized separated source carried through the construction.

Conversely, suppose g is invariant under cut site gauge transformations and satisfies a weighted global chord Lipschitz bound |g(b)-g(b')|<=sum_e L_e |b_e-b'_e|. Move each cut one slice inward and use g of those two inner transverse fields as the predictor. Gauge invariance allows rewriting it with the respective normal connectors, which cancel at each inner vertex, while the actual inward fields are strict-left measurable. Every affected chord difference is again the side plaquette chord, so by the uniform ordinary first energy moment and Minkowski,

    D(g) <= C beta^(-1) (sum_e L_e)².

This retains bounded-size bounded-Lipschitz detectors in absolute norm without a comparison of unbalanced kernels. Relative retention additionally needs control of this norm against the actual size of the detector. It does not cover bare loops of fixed physical perimeter (their number of edges diverges) nor observables whose coefficients grow as the mesh shrinks. In particular the normalized microscopic energy gives a genuine counterexample to universal relative retention despite the downward movement being just one lattice slice.

## Scope and pivot

The proof removes the idea that ordinary small curvature or smoothness of the compact cut variables suffices for the complete physically normalized source. A source-specific separation estimate for h_r=E[F_r|B] is still open, as is the signed interacting remainder J. The local test is not evidence h_r loses a fixed fraction; h_r has positive physical insertion clearance and the test above sits on the cut. We do not equate these. After the same unbalanced/interacting obstruction in the smoothing approach, pivot away from trying to certify D1 by generic cut retention. Return to the nonlinear physical-scale source-weighted barrier or to a direct interacting long-distance bound, rather than optimizing microscopic detector scales. There is no new inverse moment, no physical rate and no exclusion of Maxwell, soft logarithmic, neutral or hidden-state controls. Independent internal review checked the radial/tangential lower, conditional product extension and compact prism upper. [2,048 compact-prism and radial checks](2026-12-02-verify-actual-wilson-cut-retention.mjs); no formal verification or novelty claim.
