# Full-period source-local normalization by pruning pendant Wilson pulses

December 5, 2026 UTC. Track A / C,D1. Base fd94fb47b7d923eb88ca9d79692c44ecdc051e53. The [bipartite pulse Gram](2026-12-05-wilson-bipartite-shared-crossing-gram.md) keeps shared-edge interactions but bounds its denominator by the entire pulse count. This note removes a class of spectator activations **in the already active background**, on the true period, without a global partition bound. The Haar step is ordinary leaf integration by invariance (compare the role of tree gauge fixing in [Creutz](https://doi.org/10.1103/PhysRevD.15.1128)); the [earlier stopped native posterior forest](2026-12-02-native-conditional-gauge-forest-neutral-activation.md) uses a different residual gauge law and is not a statement about these magnetic pulses.

## Source and background restriction

Use two full interacting internal Wilson histories, with crossing spatial tracks whose unactivated kinetic law is the [exact product of twisted Wilson rings conditional on the side histories](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md). Take any positive background crossing Boltzmann factors on a set of **retained** tracks. It can occupy the full temporal period and may itself be densely interacting. The retained observations may depend on all side histories and all retained tracks; they must not use a deleted track. There is no assumption of a mirror, graph bipartition or a gap in the background.

Add a finite family of pulses \(e^{g_e W_e(t_e)}\) (\(g_e\ge0\), including the full strength \(\beta\)). The pulse multigraph is indexed by crossing tracks, with an edge for each pulse occurrence. Assume these edges can be exhausted by successively peeling a currently degree-one nonretained track, without removing a retained track. Rooted pendant trees, rooted at a retained track or at an otherwise unmarked chosen track, are examples. Edges may be at different times; two pulses on one face at different times count as **two** edges. Let \(q\) be the number of peeled tracks, one per removed pulse.

## Relative comparison on the original period

Write \(\epsilon_N=(1+\xi^N)/(1-\xi^N)^3-1\) with \(\xi=(1+3/(2\beta))^{-1}\), as in the original tilted-ring result. For any side history and any chosen time slice, the one-time marginal in a normalized free crossing ring is a density relative to probability Haar between \(\rho^{-1}\) and \(\rho\), where \(\rho=(1+\epsilon_N)/(1-\epsilon_N)\) and \(\epsilon_N<1\). Indeed the unnormalized one-cut diagonal of the genuine \(N\)-step kernel equals \(K^N(x,\tau x)\) with \(\tau x=a x b^{-1}\) the two side twists (up to the choice of origin and orientation). The pointwise kernel and its normalizer lie between \(1-\epsilon_N\) and \(1+\epsilon_N\). Moving the cut rotates the side frames and leaves this bound intact. Keep the original side-dependent twisted-ring normalizer in the baseline law; it is **not** approximated by one for all tracks.

At a leaf's sole remaining pulse, conditional on both side histories and the neighbor's whole crossing path, the marked temporal variable is a Haar translate of that one group argument, possibly inverted. Under Haar the leaf integral is therefore exactly \(a_0(g_e)=\int e^{g_e\operatorname{Re}u}\,du\), independent of the side and neighbor histories. Under the actual free ring it is between \(\rho^{-1}a_0(g_e)\) and \(\rho a_0(g_e)\), because the integrand is positive. Recursively use these inequalities **pointwise**: a child can leave a small history-dependent factor, but it is sandwiched by constants before the next leaf is integrated. Never assume the child-weighted law of its parent remains a free kinetic law.

Thus, relative to the actual background marginal \(\mu\) before those added pulses, the added-pulse marginal has an unnormalized density between \(\rho^{-q}\prod_e a_0(g_e)\) and \(\rho^q\prod_e a_0(g_e)\). The same constants bracket its normalizer against the original background normalizer even for a dense core. Consequently the two normalized retained laws obey
\[
e^{-\eta}\le\frac{d\mu_{\rm added}}{d\mu}\le e^\eta,
\qquad \eta=2q\log\rho .
\]
Untwisted rings have exactly Haar marginals and give equality of the retained laws regardless of the pulse strengths; neither the \(a_0(g_e)\) factors nor a volume factor remain. No temporal kernel was opened in the background. No independent-side assumption is made.

## Signed error and the first obstruction

For any retained signed observable \(F\in L^1(\mu)\), write \(\delta=e^\eta-1\). The normalized error is at most \(\delta\,\mathbb E_\mu|F|\). For two such observables in \(L^2(\mu)\), center each by its **background** mean. Expanding the changed covariance gives the error bound
\[
(\delta+\delta^2)\,\|F-\mathbb E_\mu F\|_{L^2(\mu)}
                   \|G-\mathbb E_\mu G\|_{L^2(\mu)}.
\]
The center subtracted in the changed covariance gives the \(\delta^2\) term. The error is superpolynomially small on compatible pages \(N\asymp a^{-1}\), \(\beta=O(\log(1/a))\), polynomial \(q\), for probes with an independently established polynomial bound in the required source norm. This is an **absolute error proportional to a source budget**, not a relative bound against a signed correlation that can cancel. The complete physically normalized trace is not given this budget for free.

The pruning rules stop at every repeated two-track pair and cycle. This is a real obstruction: the [two full-strength seam pulses](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md) already yield a nonconstant neutral kernel, even in the limit where the periodic correction is negligible. The remaining dense core may contain all of the physical neutral correlation. This result removes pendant spectator factors but does not screen that core or pay the missing inverse moment.

Separate internal referee confirmed the twisted single-time density, preservation of ring normalizers, dependence after child integration and signed comparison. The [fixture](verify-wilson-pendant-pulse-relative-normalization.mjs) gives 5,328 exact checks of cancellation, relative comparison and signed error on synthetic compact trees with correlated paths and differing pulse times. It tests the algebra and is not a Wilson simulation.
