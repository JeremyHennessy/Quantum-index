# Shared plaquettes do not rescue blocking by long paths with private links

**December 1. Exact conditional result for the actual isotropic four-dimensional SU(2) Wilson law; negative control for physical-scale obligations B/C.** This tests the proposed adjacent-ribbon pivot after [the separated-path and localized free Maxwell tests](2026-12-01-fixed-delay-packet-negative-controls.md). The adjacent ribbon has genuine Wilson interactions between routes. Independence of the full marked path family is neither assumed nor generally true.

## Weighted independent-link extraction in the true law

On a finite ordinary nondegenerate periodic lattice, take an ordered finite family of path words W_i, i=1,…,N. A word may traverse a link or its inverse. Choose a set S of private fine links: each link of S appears **exactly once across the entire family** (allowing reversed orientation). Assume at least m members of S per word. All other fine links make up the conditioning exterior E. Links outside S may be shared or traversed repeatedly. For meaningful gauge-invariant averages the paths can have common endpoints, using fixed connectors; not needed for the conditional density estimate.

Put an edge between any two links in S that lie in one plaquette. A link lies on six plaquettes with at most three other links in each, so degree ≤18 and a deterministic proper coloring has at most 19 colors. If all S links are parallel, only their opposite parallel plaquette sides matter: degree ≤6 and seven colors suffice. Use C for the chosen number bound.

For the product irrep with spin labels j_i≥0 (dimension j_i+1) assign a link in W_i weight j_i. At least one color class has weight ≥Σ_i m j_i/C. Choose one such class using only the spin labels and deterministic geometry. Conditional on all links outside this class, the selected heat baths are independent, because none shares a plaquette with another in the class. The true staple tilt has λ≤6β, even on a rough exterior. Its averaged spin matrix, for either orientation, has operator norm ≤exp[−j_i/(1+6β)]. This uses the [exact SU(2) Bessel heat-bath bounds](2026-12-01-true-wilson-isolated-angular-cycle.md); one-link Monte Carlo background is [Creutz](https://doi.org/10.1103/PhysRevD.21.2308).

In the tensor representation a chosen variable appears in just one factor of just one word. Conditional Fubini replaces each such matrix by its heat-bath mean **in the original order**; the intervening fixed matrices are unitary. The resulting operator norm is bounded by the product of one-link bounds and thus by t^(Σ_i j_i), where t=exp[−m/(C(1+6β))]. Averaging the remaining selected links by the conditional tower property preserves the same operator-norm bound relative to E. Different colors can be strongly coupled; different spins may use different colors. Neither fact alters the bound.

With μ=Haar^N, Peter–Weyl inverts the Fourier coefficients absolutely and gives the joint conditional law of the completed words density 1+d_E satisfying

    ||d_E||∞ ≤ ε = [Σ_(j≥0) (j+1)² t^j]^N − 1
                  = [(1+t)/(1−t)^3]^N − 1.

Indeed the inversion contribution of each multi-irrep is at most the square of its dimension times the Fourier norm. The same result holds for any Wilson infinite-volume stationary law with these finite-set local conditional specifications. No probability estimate for an exceptional exterior is needed.

## Physical-width consequence

For ε<1 the earlier [density-to-maximal-correlation argument](2026-12-01-fixed-delay-packet-negative-controls.md) applies unchanged. Any square-integrable, fully standardized deterministic statistic of the completed words alone has exterior maximal correlation at most ε/√(1−ε). The words' joint Haar proxy is not asserted to be the joint law of associated fine plaquettes. A processor receiving E as an additional input is not covered; conditioning on some further links can still apply with the smaller private witness set if enough private links remain in each path.

In the adjacent two-route ribbon, choose all interior parallel horizontal links and put the transverse rungs and end connectors in E. The two routes really share active plaquettes; taking all those links as one conditionally independent set would fail. The weighted coloring proves the bound despite those interactions (two colors suffice for this particular pair). The same argument allows all nearby parallel tracks, including traversals across periodic seams when the private single-use predicate is met. At logarithmic tuning, for m≥c/a and polynomially many words, ε decays faster than any power of a. Thus adding neighboring paths alone does not preserve exterior response when each path retains a long stretch of private single-use links. The result does not bound path systems with extensive overlap of the chosen links, elementary curvature measurements on the ribbon, or general non-path blocking.

## Reproduction, independent check, and decision

[Exact combinatorial fixture](2026-12-01-coupled-path-private-link-fixtures.mjs): 6 periodic geometries, 13,320 faces, 384 weighted-color checks, 2,565 faces with two active parallel links, maximum full conflict degree 18. This fixture checks geometry and weighted selection, not the Wilson measure by simulation. A separate internal referee verified the conditioning, tensor-product order, Fourier inversion, and private-link scope. No outside or formal review is implied.

**Decision:** abandon the adjacent long-path averaging proposal under the private-link hypothesis instead of enlarging the ribbon. The next positive candidate is a local gauge-invariant plaquette/curvature statistic built in the full continuous collar, with a nonzero cutoff-stable source norm and an interacting transport estimate; no reduction to bare long paths is justified. Retain the localized vacuum-centered transverse Maxwell comparison, which still exhibits t⁻⁸ covariance and late fixed-delay norm retention tending to one. No physical mass gap or positive Wilson decay bound has been established.
