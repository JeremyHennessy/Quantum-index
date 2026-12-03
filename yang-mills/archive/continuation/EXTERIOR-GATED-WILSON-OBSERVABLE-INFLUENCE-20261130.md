# A stationary, exterior-gated comparison for Wilson-loop observables

30 November 2026. Continuation of [the full two-link failure bound](FULL-TWO-LINK-WILSON-REPAIR-TAIL-20261130.md). This is an observable comparison under the actual finite-volume Wilson measure, not an angular repair or a blocking theorem. Consider only exterior-measurable angular incompatibility F (no pair makes all incident angles at most r). The sampled roughness test and the action gate are different events.

## Exact stationary coupling and support-local weighted variance

Use the disjoint side-four tiles and reflected two-link stencils of the preceding note. Write I for the set of pairs and H for the sigma-field of all links except those pairs. No plaquette meets two pairs (a plaquette touching a pair belongs to its eleven-face set, and these sets are disjoint). Conditional on H, the pairs Q_i have independent exact Wilson laws, each with the usual positive density on the product of the two spheres. The event F_i for the exterior of pair i belongs to H, since determining it needs only the outside links of that pair's incident plaquettes, none of which are editable in another pair.

Sample U from the Wilson law and, conditional on H, draw independent duplicate pairs from the same conditional marginals at sites with F_i true. Keep other links unchanged to obtain U'. This gives a stationary reversible coupling (the pair of inputs is exchangeable for each active site conditional on H). Gauge covariance follows from that of conditional Haar-law resampling and F_i. This resampling does **not** eliminate angular-incompatible exteriors; it measures sensitivity to conditionally replacing microscopic links there. No claim about a deterministic repair or its pushforward law follows.

For a real observable W, write its orthogonal conditional product decomposition
```
W = Σ_(S⊂I) W_S,
W_S = [Π_(i∈S)(1−P_i) Π_(i∉S) P_i] W,
```
where P_i integrates pair i alone against its conditional marginal. Given the exterior the commuting P_i are orthogonal projections; the formula is the expansion of Π_i[P_i+(1−P_i)]. For the active set J={i:F_i}, the conditional cross moment of W(U') and W(U) is ||Π_(i∈J)P_i W||² in conditional L². Consequently
```
(1/2) E[(W(U')−W(U))² | H]
  = Σ_(S:S∩J≠∅) ||W_S||²_(2|H)
  ≤ Σ_i 1_(F_i) ||(1−P_i)W||²_(2|H).
```
The right side counts a component at most |S| times; it has no independent-site assumption for the random gates. A pair that the observable does not depend on contributes zero. A bilinear version replaces squared norms by inner products and can only contain sets S of pairs that **both** observables depend on. For disjoint such supports its conditional value is exactly zero. It concerns a cross-copy increment, not the original Wilson covariance: correlations mediated by H remain.

For W=(1/2)tr of an ordered closed Wilson loop, |W|≤1, so each conditional single-pair variance is ≤1. A fixed loop of n link traversals meets at most n pairs. With p=max_i P(F_i), this gives ||W(U')−W(U)||₂≤sqrt(2np), and the bound is capped by 2. In particular there is no cost for pairs strictly off the contour, before any multiscale map. More generally, for W=Σ_l w_l W_l a weighted real sum of normalized loop traces, its conditional single-pair variance is at most (Σ_(l: l meets i)|w_l|)² by conditional Minkowski. This gives the explicit influence bound
```
E[(W(U')−W(U))²] ≤ 2p Σ_i (Σ_(l: l meets i)|w_l|)².
```
This estimate is for a declared microscopic observable and intervention; it is not a bound on links of the actual nonlinear blocker at later scales.

## What it gains, and exactly where it stops

1. For averaging N primitive plaquette traces with uniform 1/N weights and no coincident plaquettes, a pair influences at most 11 traces. In the same units the bound is ≤22p/N: each nonnegative squared count is ≤11 times its count, and each plaquette belongs to at most one stencil. Hence fixed-support density averages and a physical contour have materially different incidence. In the isotropic running at β∼k log(1/a), k=11/(3π²), the angular-only bound p≤a^(k·2f(r)−o(1)) gives k·2f(r)≈0.03319. The resulting error upper bound for a raw bare plaquette density over N~a^−4 terms vanishes. If that same average is multiplied by a^−4, this *upper bound* is of order a^(−2+k f(r)−o(1)) in L² and does not prove convergence. A fixed physical Wilson contour alone has n~a^−1 and the displayed bound likewise does not suffice. These are losses in this argument, not lower bounds on the physical errors.
2. There can be no unqualified replacement of the weighted terms by p times the unweighted terms for general observables of all links. For any i, choose a gauge-invariant bounded local G with conditional variance on F_i, and take W=1_(F_i)(G−P_iG). E.g. use any single private-face half trace at that pair; the conditional law has full support so its variance is strictly positive (F_i has positive measure by a strict incompatible open stencil). The entire W is centered in pair i and zero off F_i. At fixed H it does not depend on any other editable pair because its incident face and conditional marginal depend only on Q_i and H. The inequality is then exact with the ratio of gated to ungated conditional variance in expectation equal to 1, not p. Thus to improve the normalized bound requires structural information about the *specific* physical observable, not a better use of unconditional p for arbitrary L².
3. Conditioning on H was used to choose a stationary active set. Giving sampled R or the action-gated failure the same treatment as exterior F, without an explicitly reversible update, would be invalid. Conversely annulling cross-copy noise for disjoint direct supports does not annihilate dependence on exterior H. Neither observation establishes locality of the blocked law.

Independent replay exhaustively summed the cross-copy joint expectation and the projection formula over a three-coordinate weighted binary product model for all eight gates, using the same nontrivial three-way polynomial in each case (maximum numeric discrepancy 2.67×10^−15). Geometry and probability assumptions are checked separately in the preceding note. Next test for the actual coarse observable: bound the weighted conditional variances or find a cancellation that survives the coarse map and the matched physical source normalization. No claim of novelty for the standard product projection identity, and no mass-gap inference.
