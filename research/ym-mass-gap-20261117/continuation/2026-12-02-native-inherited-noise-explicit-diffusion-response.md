# Exact straight attenuation and a local diffusion term isolate the stochastic curvature response

December 2, 2026 UTC. This is a statement about **genuine** incoming independent native noises followed by the actual nonlinear selector/mean map at the next block. It applies to arbitrary admissible noncommuting conditional centers, not only the previously tested Landau field. After an explicit quadratic-noise subtraction, the guarded remainder is summable in physical units. The test does not pay the leading diffusion term or prove that the full composed physical observable has a limit.

## Exact straight response at every compact input

Fix the native one-plaquette output at scale a_m and ratio L=a_m/a_f, with padding H comparable to (J+3)L. Let F(U) be the real **predicted** unit plaquette trace averaged over the actual site and bond tags after input U. It is bounded by one, gauge invariant on all charts and fallback, and has the [actual uniform analytic form](2026-12-02-quiet-analytic-predictor-growing-moment-match.md) in the small route/connector ball. Let S(U) be the real common-offset L×L straight face trace averaged over the true roll law; write R=F−S. R is bounded by two and has the same analyticity on the chart. No product of separately averaged observables is substituted for F.

Let G(Q)=E F(W Q), with independent true central native vMF W at the incoming fine penalty lambda, conditioned on the genuine earlier predictable center array Q. Earlier tags and coordinates are fixed for this expectation, and no subsequent noise/cutoff law is changed. Each oriented straight face contains exactly 4L distinct unoriented links in the embedded footprint. Centrality gives E W=r_lambda I and E W^(-1)=r_lambda I. Integrating every marked edge separately therefore gives

    G(Q) = r_lambda^(4L) S(Q) + E R(W Q)

**on all input fields**, not just the quiet ones. Fresh *output* noise, if included in the measured real trace, gives a separate exact real mean factor r_out^4. It is not a pathwise identity for either layer. In unit imaginary quaternion directions the sum of horizontal (single-link left multiplication) second derivatives, denoted Delta, acts on S as Delta S=−12L S: each used fundamental link or inverse has three second derivatives equal to its negative, once. The full known straight attenuation can be kept exact instead of truncated to its diffusion coefficient.

## Actual noise expansion of the nonlinear offset term

Use a common local rooted gauge on the padded box. Take a center Q0 whose raw edge chords are at most c/H for a sufficiently small fixed c, and relative tangent directions xi_e with A=H max|xi_e| small. Work on Q_t,e=exp(t xi_e) Q0,e. The center may be nonflat and have microscopic curvature much larger than a_f²; only the fixed quiet route margin is required. On the complex disk |t|<=c0/A, all prescribed center route/connector arrays stay inside the smaller analytic ball. The disk is taken with fixed slack so it contains the real segment [-1,1]. For A=0 the response differences below vanish exactly.

Let eta_e be the principal log of W_e and M=max_e |eta_e|. The native law is central and inversion symmetric. Write v_lambda=E eta_(e,a)^2 for any one tangent coordinate. It is the *actual* single-draw variance, of order 1/lambda, not a Gaussian substitution. Use a smooth central symmetric product cutoff chi(W)=prod_e chi0(H² price(W_e)), equal to one on a small fixed inner cap M<=c1/H and zero outside a slightly larger cap M<=c2/H. This cutoff only splits the analysis; no noise draws are removed from G. For W in its support, the scalar z map

    R((exp(z eta_e) Q_t,e)_e)

is uniformly holomorphic and bounded on a disk of radius c3/(H M)>=2 by the route telescoping and quiet analytic map, keeping the same slack for complex t. Cauchy gives a Taylor remainder after degree three at z=1 bounded by C H^4 M^4. The linear and cubic integrals vanish exactly by inversion of the independent isotropic log arrays and the even product cutoff. In the second degree all cross-slot and cross-coordinate log products have zero integral. The only remaining coefficient is (v_lambda/2) Delta R(Q_t), up to the cutoff changes to this variance and mass. Here

    Delta R(Q)=sum_(e,a) d²/ds² R(U^(e,a,s))|_(s=0),
    U^(e,a,s)_e = exp(s e_a) Q_e,

where e_a is a fixed orthonormal imaginary quaternion basis and all other links remain Q. This is independent of that basis. Off the cutoff the true log is bounded by pi, the number of slots is O(H^4), and the derivatives of the quiet coefficient are bounded by a fixed power of H. The [actual native cap and moments](2026-12-02-actual-clock-flat-predictor-control.md) therefore bound the error in replacing cutoff mass/variance by the full ones by C H^K exp(−c lambda/H²) for a fixed power K. They also give E M^4 <= C log²(2+H)/lambda². Thus after the two subtraction terms the good **holomorphic** integral is at most C epsilon, with

    epsilon = H^4 log²(2+H)/lambda²
                  + C(1+lambda²) H^K exp(−c lambda/H²).

The normalized error is not obtained from discarding a bad region in absolute physical units. To control the actual bad integral, use fixed visible field coordinates U:

    B(t) = int (1−chi(U Q_t^(-1))) R(U)
                       prod_e p_lambda(U_e Q_t,e^(-1)) dHaar(U).

The true compact normalized density is explicitly differentiable. Derivatives strike only that density and the smooth cutoff, never the native selector/readout. Every term with 1−chi or its first two derivatives is supported where M>=c1/H under the shifted law. Each t derivative costs max|xi| times a fixed polynomial in H and lambda. Thus the true bad second derivative is at most C A²(1+lambda²)H^K exp(−c lambda/H²), after increasing fixed K. For the good term Cauchy in t, with disk radius comparable to 1/A, gives an additional factor A² on its second derivative. Uniformly on the real segment, the exact remainder

    T(t)=E R(W Q_t)−R(Q_t)−(v_lambda/2) Delta R(Q_t)

therefore satisfies |T''(t)|<=C A² epsilon.

## Two physically normalized consequences, and the actual guarded depth sum

For an arbitrary quiet possibly noncommuting Q0 use the symmetric contrast C_t f=f(Q_1)+f(Q_(-1))−2f(Q0). It cancels the linear term without assuming the field takes values in one Cartan circle or is close to flat in physical units. The previous estimate yields the actual normal form

    C_t G = r_lambda^(4L) C_t S + C_t R
                   + (v_lambda/2) C_t (Delta R) + O(A² epsilon).

For a physically curvature-capped **prescribed** field Q, choose Q0=1 and xi=log Q in an axial gauge. If its fine ordinary plaquette chord is at most K_0 a_f² throughout the padded patch, |xi|<=C H K_0 a_f² and A<=C H² K_0 a_f². Here one can use the one-sided difference G(Q)−G(1) with the same formula and error: simultaneous SU(2) conjugation makes the derivative at the flat point an invariant linear functional of the whole tangent array, and each tangent coordinate is in the nontrivial adjoint representation, so that functional is zero. This applies to the true averaged output by fixed-input density differentiation, and to the quiet deterministic and diffusion terms. In particular no oddness-by-Cartan assumption is made. After a_m^(-4) normalization the error is bounded by C K_0²(J+3)^4 epsilon.

For any genuine sequence of predictable centers on the actual stochastic histories, the **symmetric** statement can instead be used wherever the local quiet margin holds, with chosen relative velocities at most K_0 H a_f²; absolute physical curvature of the base centers need not obey that cap. There the local physically normalized remainder is pathwise bounded by the same coefficient. On the native clock lambda grows at least linearly with scale index and H,J are bounded by fixed powers of 1+log(1+lambda). Consequently the sum of these guarded local remainder bounds from k through any finite terminal depth has a finite tail tending to zero with k. The sum (not the complete multiscale error) also admits any normalized positive upstream source weight, since the coefficient bound is pointwise on each guarded term; it is not a claim about an output weight depending on the fresh noise of that term. In a genuinely separated signed bare geometry, integrate the relevant descendant seeds and use the separated four-point reflection bound on the guarded local sum, keeping all its dependency in the opposite half. No common quiet event or independent priors across stages is needed for this local **guarded** accumulation bound.

On a bad base chart, the true noisy mean still has an exact finite Hessian cost for its symmetric response: the input score along the chosen geodesics is conditionally centered with variance at most lambda sum |xi_e|², and the second log derivative has absolute value at most the same number. Since |F|<=1, differentiating only the full normalized visible density gives |d²_t G(Q_t)|<=2 lambda sum |xi_e|² for every base and all t. This gives an explicit price on the bad base probability in the true normalized source law, without asserting such probabilities are paid through arbitrary refinement. The deterministic and diffusion terms need not extend to that bad chart.

## Scope

This separates three obstacles: exact straight attenuation (paid), a genuine first noise-induced diffusion of the **nonlinear offset residual** (not paid), and the actual nonquiet base contribution (not paid at arbitrary depth). It removes accumulation of the higher noise remainder on guarded local responses in physical units, including non-Abelian rough-but-quiet centers. It neither identifies the real coherent movements with the chosen symmetric directions nor telescopes the guarded local responses into the full actual fixed-output observable. In particular no summability has been proved for the first diffusion term, for the signed selector complement under the true source, or for neutral long-distance carry. Maxwell, logarithmically improved gapless tails, hidden states, coherence, perimeter attenuation and rare relative errors remain compatible. No mass gap or new inverse moment. Independent internal review; [400 compact moment and bound checks](2026-12-02-verify-native-noise-diffusion-response.mjs), not formal certification or novelty evidence.
