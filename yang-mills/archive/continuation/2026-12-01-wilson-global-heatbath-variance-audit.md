# Global Wilson checkerboard: the exact sampling variance removed from every nonzero lag

**December 1.** Actual periodic SU(2) Wilson Gibbs law; measurement scheme and finite-run diagnostics only, not a bound on the vacuum gap. Extends the [fixed-pair projection](2026-12-01-wilson-paired-local-heatbath-estimator.md) to a common exterior for the entire translation average.

On a spatial-and-time torus with even periods in y,z,t, select direction-1 links at y+z+t even. Every face incident to direction 1 has two parallel such links on opposite parity, including across seams. Thus no face contains two selected links and the heat baths are independent given the actual complement E. For each slice W_t, the spatial average of 12 plaquette defects, W_t*=E[W_t|E] replaces its unique selected link per plaquette by the axial mean. Different times use disjoint selected variables, so E[(W_t−μ)(W_u−μ)|E]=(W_t*−μ)(W_u*−μ) for t≠u, with the same exterior for all pairs. In particular the full translation average for every nonzero lag, including lag one, is replaced by its exact conditional expectation. Coincident lag zero is different.

## Quantify the removed one-snapshot variance directly

For any fixed scalar μ set a_t=W_t*−μ and ε_t=W_t−W_t*. Given E the ε_t are independent, centered, with variances v_t. With t cyclic, the raw translation average at nonzero lag d decomposes in its independent variables into the conditional mean plus

    T⁻¹ Σ_t ε_t(a_(t+d)+a_(t−d)) + T⁻¹ Σ_t ε_t ε_(t+d).

The two centered sums are conditionally orthogonal. Distinct unordered edges in the second sum contribute zero cross term, even when they share one vertex. Therefore the exact conditional variance is

    T⁻² [Σ_t v_t(a_(t+d)+a_(t−d))² + k_d Σ_t v_t v_(t+d)],

where k_d=2 if 2d=0 modulo T and k_d=1 otherwise. The half-period factor accounts for counting each unordered edge twice. By total variance, averaging this expression gives exactly the single-configuration variance removed by the projection. It does not bound the time-series integrated autocorrelation or Monte Carlo cost.

Compute v_t by adding one term per selected link (not per plaquette). Sum the two measured staple coefficient vectors first, then apply the link heat-bath covariance matrix to that sum and divide by the squared slice volume. For tilt strength κ and axial mean m=I₂(κ)/I₁(κ), the radial and transverse eigenvalues are 1−3m/κ−m² and m/κ, respectively; the limits at κ=0 are both 1/4. Integration by parts on the tilted S³ gives the second-moment relation. The retained program uses stable series at small κ.

A separate internal reviewer checked geometry, covariance and half-period multiplicity. A binary-rational fixture enumerated 64 independent-noise configurations at five lags, including the half period, and verified the formula exactly. A β=0 program control returned exactly one for every projected mean and separated product. This is conditional integration in the established [multi-hit](https://doi.org/10.1016/0370-2693(83)90930-9) / [multilevel](https://arxiv.org/abs/hep-lat/0108014) tradition; no novelty claim for that general idea.

## Held-out paired run

L=4, T=12, β=2.5, seed 20261205; eight alternating hot/identity starts, 180 warmup sweeps and 320 sampled adjacent sweeps per chain. Fixed μ=.346 in the variance audit, not claimed an exact mean. Cross-chain centering with each statistic's own means was applied to the covariance column. Maximum single-link action residual 2.6×10⁻¹⁴. All per-chain results and both variance estimates are [retained](2026-12-01-wilson-global-heatbath-data.json).

| Lattice lag | Raw covariance ± chain SE, 10⁻⁶ | Projected covariance ± chain SE, 10⁻⁶ | Predicted / observed snapshot-variance reduction, 10⁻⁸ |
|---:|---:|---:|---:|
| 1 | 69.76 ± 6.49 | 65.97 ± 4.28 | 9.55 / 9.02 |
| 2 | 5.96 ± 7.03 | 6.56 ± 2.90 | 9.42 / 8.93 |
| 3 | −6.26 ± 9.31 | .59 ± 4.76 | 9.52 / 9.71 |
| 4 | −9.55 ± 8.51 | −5.77 ± 3.47 | 9.41 / 9.46 |
| 5 | −2.71 ± 6.73 | .79 ± 3.77 | 9.53 / 9.01 |
| 6 | 9.83 ± 8.59 | 3.57 ± 5.99 | 18.94 / 18.22 |

The independent same-regulator run suggested by the earlier internal replay again reduced chain error diagnostics (about 30–59%), with empirical snapshot variance loss agreeing with the exact conditional calculation estimated on those configurations to within roughly 6%. This is not a certified statistical interval and does not establish an equal-CPU guarantee. The lag-two result is about 2.3 displayed errors from zero, whereas a separate preliminary mask replay with seed 20261204 found .10 ± 6.35 (in the same 10⁻⁶ units); do not claim lag two resolved. Lag one remains our only robust finite-regulator detection across these batches, and its size differs across seeds. No thermal limit is controlled. Reproduce the archived run with `node 2026-12-01-wilson-global-heatbath-pilot.mjs`.

The [completed larger exploratory run](2026-12-01-wilson-first-pilot-complete-chain-data.json) at L=6, T=16, β=3 is also archived, along with the per-chain rows from the older 4³×12 run and initial smaller Haar smoke. Its cross-chain centered lag-one covariance is (8.08 ± 1.92)×10⁻⁶ and lag two (0.05 ± 1.94)×10⁻⁶. Changing β, physical scale and volume simultaneously makes that exploration unsuitable to infer a continuum or physical correlation rate. These are raw unrenormalized spatial-average probes.

**Decision:** use the global analytic mask as the current local estimator, still with a pinned thermal interpretation; stop subdividing the same snapshots for a physical conclusion. A next experiment should increase independent outer samples and compare source-specific finite-T estimates at fixed regulator, or implement true half-slab conditional replication with both time cuts fixed. No physical lower anchor or mass gap was established.
