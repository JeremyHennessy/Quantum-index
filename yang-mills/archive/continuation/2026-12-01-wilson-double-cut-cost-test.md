# Double-cut lag-two estimator on the actual finite Wilson torus

**December 1.** Executed comparison at L=4, T=12, β=2.5, with exact thermal conditioning and no claimed vacuum extraction. The [longer global-mask restart](2026-12-01-wilson-global-mask-time-period-repeat.md) did not reproduce the lag-two result across time periods. This test asks whether a simple nested measurement is worth its extra cost, not whether a mass gap exists.

Freeze all spatial links at time slices c and c+T/2. Each electric plaquette has both temporal links originating in one cyclic half; each unfrozen spatial face is in one half. Given both complete cuts, the true half Gibbs laws factorize. For targets at c±k, k=1,2, compute the usual [global checkerboard plaquette conditional mean](2026-12-01-wilson-global-heatbath-variance-audit.md) in each half. Each such mean is a function of that half's links and the two cuts even when the support is adjacent to a cut. No half mean can see the other unfrozen half.

Start both half streams from the saved configuration, use separate update streams, and average each projected measurement between its initial configuration and one invariant half sweep. If the outer configuration is exactly stationary, each starting half is conditionally stationary and the two simulated averages are independent given the cuts. Their product therefore preserves the expectation of the original reflected pair. Squaring one noisy inner estimate would not. Conditional on cuts, if half-mean variances are v₁,v₂ and their means are m₁,m₂, the product variance is v₁v₂+v₁m₂²+v₂m₁². Within-half records need not be independent and the argument does not repair an unequilibrated outer chain. Related primary method: [Lüscher–Weisz](https://arxiv.org/abs/hep-lat/0108014).

Restore all links and the outer PRNG state including its Gaussian spare after each nested measurement. Six short comparisons preserved the frozen links and opposite-half projected mark; a short baseline replay gave exactly the same raw outer statistics with and without nesting. An exact combinatorial check counted 178,176 action faces across all cuts of three periods; none crossed the unfrozen halves. Internal review checked factorization and unbiasedness conditional on outer stationarity. Center the two ends by distinct-chain cross-products of their estimated means, not a shared noisy squared mean.

## Paired cost screen

Seed 20261208, eight outer chains alternating identity/Haar starts, 170 warmup sweeps, 280 consecutive sampled sweeps per chain, deterministic rotating cut c. All three estimators use the same outer configurations and fixed reflected pairs (rather than the whole translation average). Chain-delete standard errors below are descriptive. During the run all 16 frozen/opposite-half checks passed and the full-action staple consistency residual was at most 3.2×10⁻¹⁴.

| Lag | Raw ± SE, 10⁻⁶ | Analytic mask ± SE, 10⁻⁶ | One inner sweep per half + mask ± SE, 10⁻⁶ |
|---:|---:|---:|---:|
| 2 | 34.86 ± 27.37 | 16.83 ± 10.64 | 13.29 ± 9.93 |
| 4 | 6.23 ± 18.06 | −24.90 ± 17.74 | −12.69 ± 8.45 |

The per-sample extra subupdates are V(4T−6) versus 4VT per ordinary outer sweep, an 87.5% increase at T=12 before measurement/copy overhead. At lag two the added estimator reduced the displayed error by about 7%, not enough to justify extra work as a first cost screen. Multiplying the SE ratio by sqrt(1.875) gives about 1.28, worse on this update-count proxy alone. This is **not** a measured equal-wall-time comparison. Lag four reduced its estimated error more but remained unresolved (the negative estimate is not a physical result). Keeping both cuts is essential for correctness, but still gives a thermal conditional measure, not vacuum selection.

Retained [source](2026-12-01-wilson-double-cut-pilot.mjs) and [run data](2026-12-01-wilson-double-cut-data.json). **Decision:** do not add more inner sweeps using this exact fixed-pair design. Prefer the global analytic translation-average estimator for ordinary precision, then investigate a genuinely source-specific vacuum correction or a different geometry before treating lag two as established. No fixed physical separation or continuum claim.
