# A finite-range resampling test for actual physical low-energy vectors

The [local innovation bound](2026-12-01-isotropic-local-innovation-coercivity.md) constrained each independent color separately. A positive operator built from these updates gives a simultaneous test over many auxiliary updates, without assuming spatial mixing or replacing physical time by update count.

Use the stationary Hilbert space of one physical slice X and its two actual adjacent Gaussian banks. Write \(I:L^2(\pi_X)\to L^2(X,G_-,G_+)\) for the isometric lifting that ignores banks. For each of the six independent spatial colors C, let \(\Pi_C\) be conditional expectation given both banks and the exterior \(X_{C^c}\). It is an orthogonal projection and is an explicit simultaneous heat-bath update of that color in the exact bridge. Set \(R=\frac16\sum_C\Pi_C\). Then \(R\) is a positive self-adjoint Markov contraction on the augmented space, keeps both banks fixed, and its conditional slices are the genuine Wilson bridges.

For every physical f,
\[
\langle If,(1-R)If\rangle=\tfrac16\sum_C\mathbb E\operatorname{Var}(f\mid G_-,G_+,X_{C^c})
    \le\langle f,(1-P)f\rangle .
\]
The inequality is just total variance against the one-bank factorization, uses actual signs of the transfer, and has no volume, small-field, or conditional regularity cost.

## Quantitative low-energy stability and its dual

Let \(E_a(E)=\mathbf1_{[e^{-aE},1]}(P)\) be the physical spectral projection. For \(f\) in its range and any integer \(n\ge1\),
\[
\|(1-R^n)If\|_2^2
    \le n \langle If,(1-R)If\rangle
    \le n(1-e^{-aE})\|f\|_2^2.
\]
The first estimate is the scalar inequality \((1-\lambda^n)^2\le 1-\lambda^n\le n(1-\lambda)\) on the spectrum of R. It also gives an actual resampling-path statement: start the augmented chain from its stationary joint law and do n random color updates with banks fixed. Then \(\mathbb E[(f(X^{(n)})-f(X^{(0)}))^2]\le2n(1-e^{-aE})\|f\|_2^2\). This is an auxiliary spatial heat bath, **not** evolution for \(na\) units of physical time.

By duality, for any augmented mark B,
\[
\|E_a(E)I^*(1-R^n)B\|_2
 \le\sqrt{n(1-e^{-aE})}\,\|B\|_2.
\]
Hence a genuine low-energy test can replace a fixed localized mark by the result of finitely many exact resampling steps with an explicit low-energy error, even though the full mark's ordinary variance might not be close. At \(n=O(\log(1/a))\) and bounded norms the low-energy error is \(O(\sqrt{a\log(1/a)})\). Conversely, if a lifted centered f has \(\|R^n If\|\le q\|f\|\) for \(q<1\), it must have physical Rayleigh quotient at least \((1-q)^2/n\) by this same inequality. That hypothesis is not supplied by pure locality.

## Spatial dependency radius

For any fixed color, if B depends only on physical links S and some bank coordinates, \(\Pi_C B\) needs the physical links already in S and the spatial plaquettes touching \(S\cap C\), with banks only on active links integrated by the probe. Each such dependency adds at most one step in the shared-plaquette graph for the physical-link support. This holds also for the simultaneous update of a whole color: the active distributions are independent once exterior and banks are frozen, so integrating active links not used by the probe introduces no new dependence. Taking a uniform mixture over colors and iterating, \(R^n B\) has radius of support extended by at most n in that graph, apart from bank coordinates B already used. Thus the replacement remains localized in a shrinking physical neighborhood when \(n=o(1/a)\). The subsequent \(I^*\) projection back to the physical slice generally need **not** be spatially local; the locality assertion is on the explicit augmented mark.

The scalar filter inequality was checked independently at 12,928 finite pairs of eigenvalue and iteration count (no violations). The geometric support statement follows from the exact color product law, not from a simulated cutoff dynamics.

**What remains:** R fixes every bank-only function. The replacement therefore cannot erase a neutral mark entirely merely by pushing n large; decay or suppression of its conditional bridge mean still needs a separate bank-chain estimate. The goal of the next step is a quantitative finite-sweep comparison for localized neutral probes, splitting the fast innovations from their surviving bank response without assuming an all-good macroscopic chart. No uniform physical mass gap, or independence of distinct banks, follows.
