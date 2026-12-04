# A dense compact-spin obstruction to single-path swap-bond screening

December 4, 2026 UTC. Track A, C/D1. This independently checks the scope boundary of the [actual Wilson growing-forest argument](2026-12-04-wilson-growing-forest-swap-bond-screening.md). The exact swap cancellation and annealed fixed-path cost have compatible proofs there. They do not imply dense-graph screening. The counterexample here has the same compact pair energy form, exact swap law and even a deterministic marked-action budget, yet persistent boundary influence. **It does not have the original Wilson single-link Haar prior.**

## Compact realization with uniformly controlled action

Let I be a growing square site box and B its immediate exterior boundary sites, keeping nearest-neighbour pair edges that meet I. Fix K=4 and any β≥2K. Use the two unit quaternions
\[
 X_\sigma=\big(\sqrt{1-K/\beta},\sqrt{K/\beta}\,\sigma,0,0\big),
 \qquad \sigma\in\{-1,+1\}.
\]
Give both states equal reference weight. Take every pair rotation to be the identity, and allow any axial one-body field along the real coordinate since it is constant on these states. The same compact edge energy \(\beta X_\sigma\cdot X_\tau\) is exactly \(\beta-K+K\sigma\tau\). Use a prescribed boundary law assigning probability 1/2 to each constant boundary sign; conditional interior law is exactly the usual Ising law at K with that boundary. This is allowed in a comparator because the abstract swap argument imposed no restrictions on the boundary marginal. With reference target identity, each scaled action is \(K/(1+\sqrt{1-K/\beta})\le K\), uniformly and deterministically in both copies. In particular every marked exponential sum is bounded by an exponential in the number of marks with constants independent of box and β.

Given the ordered pair of replicas, the activation probability is \(1-e^{-\beta\Delta_e}\) if \(\Delta_e>0\), zero otherwise, where \(\Delta_e=(X_v-Y_v)\cdot(X_w-Y_w)\). Always \(\Delta_e\le4K/\beta\). With the exact conditional bond independence, the probability that any *fixed* n-edge path is open is consequently at most \((1-e^{-4K})^n\). This bound even holds after conditioning on all quaternions; no marked-action estimate or good event is needed. It is a strictly positive uniform length exponent for all β and all box sizes.

## Boundary influence and open connectivity do not vanish

Use the ferromagnetic [Peierls contour flip](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/on-isings-model-of-ferromagnetism/C0584C5711BC3D25830B63A4C2F09609) with + boundary. If the origin is minus, the even dual disagreement graph contains a simple closed cycle around it (decompose into cycles and use parity of crossing along a generic path to infinity). Every edge on the cycle straddles opposite signs. Flipping all spins inside a specified cycle preserves the reference law and raises the exponent by 2K per crossing edge; hence the cycle probability is at most \(e^{-2Kn}\). It lies within the dual enclosure of I, so no prescribed boundary spin is flipped. There are at most \(100(n+1)^2 3^n\) possible enclosing n-edge circuits: a starting vertex can be sought in a radius-n square since the polygon encloses the origin; choose first direction in four ways and each later step in at most three. This deliberately loose bound suffices. Summing over n≥4 at K=4 gives
\[
 {\mathbb P}_+(\sigma_0=-1)
 \le \sum_{n\ge4}100(n+1)^2(3e^{-8})^n < 3\cdot10^{-9}.
\]
Indeed \(3e^{-8}<1/990\) and the geometric ratio for the bounding series is ≤\((6/5)^2/990\). In particular \(m=E_+\sigma_0>0.99\). Spin reversal gives \(E_-\sigma_0=-m\), and the mixed boundary conditional mean hence has variance \(m^2>0.98\), uniformly in distance to B.

For independent replicas of the full conditional experiment, the exact same swap identity as in the forest proof gives
\[
 \operatorname{Var}(E[\sigma_0\mid B])\le2\,\Pr(0\leftrightarrow B).
\]
The hypotheses hold: each site reference factor and each product one-body factor stays unchanged under swapping, and the boundary normalizers stay fixed. Thus the connection probability exceeds 0.49 despite exponential discount on every specified path. The conclusion uses independently resampled boundaries, not an experiment that freezes the same boundary for both copies. With opposite fixed boundaries the order-one difference of means itself gives connection probability ≥m by the same disconnected-cluster swap.

## The obstruction is not caused by using atoms

As a separate, still **modified-prior** comparator, take K=8 and β≥4K and use Haar restricted to the two chart regions
\[
 X=(\sqrt{1-|u|^2/\beta},u/\sqrt\beta),\qquad
 |u\mp\sqrt K\,e_1|\le\sqrt K/4 .
\]
Choose the boundary values to be the two chart centres, globally uniform by sign. The restricted Haar reference is invariant under changing the sign of x₁; the allowed axial potentials are also invariant. The sign variable is the sign of x₁. On any sign-disagreement contour, reflection \(x_1\mapsto-x_1\) on all spins inside preserves every inside-inside energy and raises the exponent on every crossing edge by at least \(2K(3/4)^2=9\). The same measure-preserving contour argument and counting prove \(m>0.99\). Meanwhile \(\beta h(X)\le |u|^2\le25K/16=:C_0\) deterministically. Every two-copy chord difference has squared norm at most \(8C_0/\beta\); hence every specified path is open with probability at most \((1-e^{-8C_0})^n\). Both variants satisfy the inequalities used by the sparse-path step. Only the prior and boundary choice distinguish them from the actual Haar Wilson problem; the continuous variant does not rely on point masses.

## Decision and verification

The forest estimate uses uniqueness of internal paths and remains valid as a restricted result. Its cluster cancellation, path estimate and reflected comparison depend on the exact retained fields and original marked moment assumptions. The dense extension is not a count improvement obtainable solely from those individual-path budgets, even if the local action is uniformly bounded. It needs additional information specific to actual Haar Wilson exteriors, for example a source-weighted sign/cancellation estimate or truly subcritical connected-block criterion. The comparator does not show an actual Wilson path percolates, contradict any actual Wilson bound, or identify the complete stress trace. No long-distance or spectral claim.

Separate internal referee independently derived the compact two-state realization, contour bound, exact swap discount and variance obstruction; the continuous variant uses the same flip on the reflection-invariant restricted Haar reference. [Exact fixture](verify-compact-swap-dense-obstruction.mjs) enumerates four finite boxes at \(e^{2K}=4096\) and checks the conservative geometric series bound by integer arithmetic; the analytic contour estimate supplies uniformity, not the fixtures.
