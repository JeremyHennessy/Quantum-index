# The continuous native SO(3) diffusion retains the trace in its slow neutral sector

December 2, 2026 UTC. On each actual native isotropic torus, the canonical reversible diffusion of the true continuous quotient admits a quantitative finite-range approximation of its **whole path law**, with the original equilibrium start. Its slow gauge-invariant auxiliary spectrum retains the complete separated normalized trace, even after paying the ultraviolet source norms. This verifies a limitation of a proposed continuous-field mixing route. The diffusion clock is an artificial update time, not the physical Wilson/OS transfer clock.

## Exact force and smooth finite-range surrogate

Let μ be the actual bare Wilson SO(3) link marginal, not a Gibbs substitute. On a smooth lift chart its density relative to Haar has log K with exp K proportional to the positive sum of exp(β Σ_p s_p t_p) over link-center lifts. Here t_p is the trace of the chosen lift and s_p the exact reference face sign. Measure derivatives in bi-invariant orthonormal link frames inherited from SU(2). Each drift component b_e=(∇K)_e is the conditional mean given Q of the local raw Wilson score. The score uses only the six incident faces, depends on the local quotient and their physical trace signs, and has norm at most Cβ. Center deck transformations preserve the invariant frame; this is not a claim that the score component is invariant under arbitrary vertex gauge.

For a translated cubical window W_e(R) containing the incident faces with an R-layer buffer, define b_e^R=E_μ[b_e|Q_W]. The [native local conditional-mean swap](2026-12-02-pinned-trace-local-so3-reduction-native-periods.md) applies to this score: fix shared quotient in the window, the score coefficients there match, and swap exact sign components that do not reach its boundary. The frame is unchanged by the supported center gauge relating local lifts. Averaging the actual two marginals, rather than estimating the difference between the raw force and its own mean, gives

    E_μ |b_e-b_e^R|² ≤ C β² exp(−c β R),
    D_R := E_μ Σ_e |b_e-b_e^R|² ≤ C |E| β² exp(−c β R).

Take R at least a fixed geometric constant and at most a small fraction of the side. The window marginal has positive smooth density by integrating on finite products of compact groups, so the local vector in invariant frames has a smooth version; it is equivariant since conditioning on a link window respects fixed vertex gauge changes. It need not be a gradient. For f in W_e(R), differentiating the marginal ratio for each scalar frame component gives

    D_f b_e^R = E[D_f b_e | W_e] + Cov(b_e, D_f K | W_e).

The score and the [exact effective Hessian](2026-12-01-actual-quotient-effective-hessian.md) identities give uniform bounds Cβ and C(β+β²), respectively: each pair of links has at most 36 contributing face pairs and each sign covariance has absolute value ≤1. These bounds do not need the old annealed dyadic Hessian tail. Gauge-frame connection terms, when written covariantly, cost O(β). Thus coordinate Lipschitz constants of b_e^R are O(1+β²) inside the window and zero outside. The estimates are on all native periods allowed by the newer switch, without weak-coupling uniform convexity.

## Whole-path comparison, not a new equilibrium law

Let L=-(Δ+b·∇) be the nonnegative reversible generator in L²(μ). Let P_t=exp(−tL) and let P_t^R have generator Δ+b^R·∇. Start **both** at μ. Relative entropy of the true path law with respect to the local path law through time T is T D_R/4: the noise has coefficient √2, the stochastic term in the log likelihood has zero true mean, and the time integral uses true stationarity. See the standard [Girsanov path-entropy calculation, Appendix A.2](https://arxiv.org/abs/1508.00289); the compact product-group version uses a global invariant orthonormal frame. Bounded drifts at each finite cutoff suffice for the stochastic exponential. Pinsker controls all bounded path tests, not just one time. On each fixed physical page, |E|=O(a^(-4)) and β≍log(1/a). With R≍log(1/a), even T=exp(c' log²(1/a)) for sufficiently small c' retains error smaller than every cutoff power after multiplication by polynomial source envelopes. This comparison is neither pathwise identity nor stationary or reflection-positive status for P^R. Native reflection positivity remains exactly valid at the equilibrium spatial cut.

## Propagation estimate and integrated drift cost in the true measure

For the local dynamics drive two solutions by identical invariant Brownian increments on every link. Their noise-only flow is common right multiplication on each link, an isometry. Remove this common flow by a time-dependent isometry. Per-coordinate Dini distance then satisfies a componentwise differential upper by C(1+β²) times the sum of current distances over the drift window. This also follows from the triangle inequality using common right drift multiplication and paying the difference in the two drift vectors. With A the zero-one window adjacency, initial perturbation only at e affects f by at most the (f,e) entry of exp(C(1+β²)t A) times the initial distance. Row degree is O(R⁴) and a step advances at most C R in the raw link graph. If d is the raw separation of the actual supports, then for

    T = c_0 d/[(1+β²)R^5],

and small absolute c_0, each such entry between the supports is at most C exp(−c d/R) for all t≤T. Indeed the exponential series starts at order ⌈c d/R⌉, and its argument after summing path choices is at most a sufficiently small constant times that order. This gives a bound on each partial derivative of u_t=P_t^R G on the support of F by this tail times the sum of the link Lipschitz bounds of G.

The dangerous exponential worst-case time Lipschitz envelope is **not** used to pay the drift defect. Use integration by parts in the true measure and δ=b^R-b:

    d/dt ||u_t||_(2,μ)²
      = -2 E_μ|∇u_t|² + 2 E_μ[u_t δ·∇u_t]
      ≤ - E_μ|∇u_t|² + ||G||_∞² D_R.

Consequently the time-integrated gradient energy is at most ||G||_∞²(1+T D_R). For the derivative of ⟨F,u_t⟩ use -⟨∇F,∇u_t⟩ + E_μ[F δ·∇u_t]. Integrate the first term using the propagation bound and the second using Cauchy-Schwarz in time and μ. The second costs at most ||F||_∞||G||_∞ sqrt(T D_R (1+T D_R)). Replacing P_T^R by P_T via the whole-path estimate costs at most C ||F||_∞||G||_∞ sqrt(T D_R). Hence for genuinely separated, differentiable quotient marks,

    |⟨F,P_T G⟩_μ-⟨F,G⟩_μ|
    ≤ C T exp(−c d/R) (Σ_e ||∇_e F||_∞)(Σ_f ||∇_f G||_∞)
       + C ||F||_∞||G||_∞ sqrt(T D_R (1+T D_R)).

This is a dynamical bound for the surviving continuous channel, not a bound on the size of its static covariance.

## Consequence for the actual signed packet and mechanism choice

Use the localized quotient-mean version of the true normalized grade-four packet. The bare token belongs to a fixed finite-dimensional space of smooth stencil polynomials by [SectionData.evalC](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean) and [TransferData.initial](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean). The running coefficient only varies inside that space. Norm equivalence bounds each raw link derivative by a constant times the verified a^(-4-o(1)) sup envelope on deep nonwrapping pages. Differentiating the positive conditional-expectation ratio for the projected token adds a score covariance bounded by Cβ times that envelope, even at trace zeros using smooth local lifts. Sign conventions are not differentiated. The cutoff powers for the smeared gradient sums are consequently polynomial, with bounded absolute weights at fixed geometry. Centering is preserved. The projection windows can each grow logarithmically and still leave d≳a^(-1) at a fixed positive physical clearance.

For any desired power a^M in the last display, choose the **drift** radius R a sufficiently large fixed integer independent of a. Then the interaction tail beats the product of source sup norms and the a^(-4) volume and time factors; the propagation term is superpolynomial. For that R, at fixed physical clearance, T is of order 1/(a(1+β²)). Spectral calculus bounds the contribution above K_M log(1/a)/T to ⟨F,P_T G⟩ by ||F||_2||G||_2 a^(K_M). Thus, up to the chosen cutoff power, the complete separated trace response is the **low auxiliary spectral pairing with P_T still present**, at threshold O(a(1+β²)log(1/a)). The exact projection is in the actual quotient diffusion; all observables and exact dynamics preserve gauge invariance. This remains an ordered fixed-separation statement, not a simultaneous infinite-volume bound. On ordered tails with a verified nonzero separated physical anchor, a uniform positive gap of the **unrescaled auxiliary** generator on gauge-invariant centered functions would contradict this estimate. The result rules out that specific uniform-relaxation strategy, without excluding slower or source-specific estimates. It is compatible with physical mass generation and does not compare the auxiliary rate to a Wilson transfer eigenvalue.

Maxwell and logarithmically soft gapless spectra may have slow neutral propagation: the estimate does not imply decay of that part. There is no estimate here for arbitrary-depth nonlinear blocking, coherent curvature accumulation, relative errors of tiny Wilson loops, or common-spectrum coverage. Exceptional sign configurations were handled by their actual annealed probability and polynomial source envelope, not as a relative bound on small responses. The next viable dynamic route must bound the surviving slow neutral pairing in physical units, rather than attempting a uniform microscopic diffusion gap. Internal independent review checked frame equivariance, compact Girsanov, propagation, true-measure energy and spectral units. The [fixture](2026-12-02-verify-native-so3-diffusion-localization.mjs) checks finite-range propagation geometry, the energy inequality and the cutoff-power bookkeeping; it is not a Wilson simulation or a formal proof replay.
