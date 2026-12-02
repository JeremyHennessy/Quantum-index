# Common near-identity Wilson reports improve the trace scale but not the normalized neutral remainder

December 2, 2026 UTC. This is a D1 estimate in the actual normalized marked last-layer calculation, not a bound for the unmarked trace or a mass-gap claim.

## Actual posterior tail

Use the [actual compact loop noise and two-arm scalar-report conditioning](2026-12-02-overlapping-actual-plaquette-posterior-source-tail.md). For each simple loop C, let U_i be its restored noisy holonomy in arm i, P_i its predictor holonomy, z=Re U_1=Re U_2 the common observed scalar, u=sqrt(2(1-z)), A_i=|U_i-P_i|, and v the sum of (1+lambda_e)^(-1) on the loop. There is no equality assumption on the two raw U_i. For a unit quaternion X, Re X=1-|X-1|²/2. Polarizing this square about U_i yields, without assuming either predictor is near identity,

    |Re U_i-Re P_i| <= u A_i + A_i²/2.

For d=|Re P_1-Re P_2| and L=d/(v+u sqrt(v)), this gives L<=1+(A_1²+A_2²)/v (use a<= (1+a²)/2 in units of sqrt(v)). The denominator is a measurable feature of the actual report. For deterministic loop packing weights w_C with sum at each input link at most one, the previous full-arm Cauchy and conditional fractional Hölder argument now yields

    E[absolute source weight * exp(c sum_C w_C L_C)] <= N K^(sum_C w_C).

Here N is the same source norm factor as in the prior result: for crossed terms the two individual L² norms, for same-arm terms the L² norm of the product; in the qualified separated opposite-half geometry these are the norms of the exact signed bare projections before taking absolute values. The mark and raw restoration variables must be behind those complete separators. To see the bound directly, extract exp(c sum w_C), split exp(c sum w_C (A_1²+A_2²)/v) into the two true forward marginals by Cauchy, condition each genuine arm on its actual upstream record and apply fractional Hölder with the prior uniform one-loop exponential moment. No independence across the posterior arms is asserted for the resulting A's. Off this signed projection geometry the same argument requires the corresponding unprojected L² inputs.

On any marked event with u_C<=B sqrt(v_C) and d_C>=t_C v_C in every marked loop, this bounds both actual replica contributions by their projected norm factors times exp[-sum w_C(c t_C/(1+B)-log K)], with the usual sum of factors for the mixed expression. Thus the disagreement scale improves from sqrt(v_C) to v_C, but the tail in scaled disagreement is exponential, not Gaussian. For touching elementary faces keep w=1/6; a mark selected after looking at data still needs a justified summation. There is no assertion that the observed mask covers all healthy fields or that it is typical for any physical ancestry.

The normalized SU(2) degree-n character (spin n/2) has exact Lipschitz constant n(n+2)/3 as a function of q=Re X: it is the mean of cos(m arccos q) for m=-n,-n+2,...,n. Each derivative has absolute value at most m², by |sin(m theta)|<=|m sin(theta)|, and the derivatives align at q=1. Consequently the estimate also gives small unnormalized smooth-character gaps at fixed degree, but with a definite cost for growing degrees.

## Sharp scale: one open Wilson face, one native-form noisy edge

This separate comparator is not the pinned upstream hierarchy. Use a single open SU(2) Wilson plaquette with its tree links fixed and chord Q having Haar law tilted by exp(b lambda Re Q), fixed b>0. Let V=WQ with independent central Haar tilt exp(lambda Re W). Observe only z=Re V. The conditional density of q=Re Q given z is proportional to

    sqrt(1-q²) exp(lambda (b+z) q) sinh(U)/U,
    U=lambda sqrt((1-z²)(1-q²)),

with the quotient continued at zero. Indeed the product dot exponent separates into zq and an angular dot product of two three-dimensional unit directions; the cosine is uniform on [-1,1]. This is an exact one-face Wilson prior with a single native-form observation, not a synthetic Gaussian replacement.

Set x=lambda(1-q), y=lambda(1-z). Dropping x-independent factors, the conditional density tends, uniformly for y in fixed compact intervals in [0,infinity) in L¹(dx) after normalization, to the density proportional to

    sqrt(x) exp(-(b+1)x) sinh(2 sqrt(xy))/(2 sqrt(xy)).

For domination use b+z>=c>0 on compact y for large lambda, U<=2 sqrt(xy), and rescaled radial weight at most C sqrt(x). Normalizers are bounded below uniformly, for example on x in [1,2]. The event of bounded y has probability bounded below by requiring both |Q-1| and |W-1| to be at most a fixed multiple of lambda^(-1/2), using their independent radial Haar densities and the compact product triangle inequality. Thus two posterior copies have a trace gap at least c/lambda with positive probability on a near-identity report: choose two fixed separated positive x intervals. A lambda-normalized trace is not small there. Moreover if n/sqrt(lambda)->k>0 the normalized character tends to sinc(k sqrt(2x)) on compact x, by its sine formula. Choose intervals with different sinc values: degree of order sqrt(lambda) can retain order-one disagreement.

## Consequence and stop rule

This removes a predictor-quietness assumption for the **local** improvement and identifies its sharp normalization limit. It may help if a derivation exhibits actual bounded-degree, unscaled scalar difference factors. It does not supply those factors, bound the probability of a prescribed large observed mask in the physical law, or eliminate shared neutral means. It cannot pay arbitrary high degrees or physically rescaled observables just by their unnormalized scalar gaps. Coherent nonabelian circulation and long-loop perimeter are not controlled (u is observed and v grows with the loop); signed separated projection is essential against rare-event amplification. The calculation is compatible with Maxwell and gapless logarithmic spectra, hidden low-energy weight, and gauge-neutral transmission. No improvement to the first missing inverse moment follows.

Independent internal mathematical check; [2,400 deterministic quaternion and character checks](2026-12-02-verify-report-conditioned-trace-scale.mjs); neither formal certification nor a novelty claim. With the topology and native-noise-only obstructions now explicit, pivot from gap-tail refinements to an interacting estimate for the complete low-energy neutral cut weight.
