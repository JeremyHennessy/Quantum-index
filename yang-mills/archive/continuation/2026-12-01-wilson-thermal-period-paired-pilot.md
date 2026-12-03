# Same-cutoff Wilson thermal-period pilot: T=12 and T=24

**December 1.** Follow-up to the [first actual 3+1D Wilson covariance run](2026-12-01-actual-wilson-reflected-anchor-pilot.md). This is an executed finite-regulator comparison, not a bound on vacuum contamination.

Held spatial 4³ box, isotropic β=2.5, spatial 12 plaquette mean observable, and lattice lag definitions fixed. Doubled time period T=12 to T=24; new seed 20261202, eight alternating hot/identity starts, 120 burn-in sweeps, 240 sampled sweeps per chain, one sweep between samples. The first pilot used different run lengths and independent seed. The maximum discrepancy between the six-staple action update and recomputing the full action was 1.04×10⁻¹³. Small seeded replay checked bit-for-bit equality of the expanded-scalar and array-spread norm implementations.

The primary T=24 covariance uses cross-chain mean centering: replace the square of the estimated mean by the average product of means from distinct chains. This avoids the direct squared-mean bias under independent stationary streams; it does not fix burn-in or guarantee mixing. On this run the difference from simple pooled centering is 3.87×10⁻⁸ at each lag, much smaller than its chain jackknife diagnostic. T=12 values retain the original pooled estimator. Raw T=24 per-chain data, both centering estimates and hot/cold split are [preserved](2026-12-01-wilson-thermal-period-t24-pilot.json).

| Delay | T=12 raw covariance | T=24 raw covariance |
|---:|---:|---:|
| 0 | .001272075 ± .000010485 | .001301429 ± .000010641 |
| 1 | .000049806 ± .000005398 | .000060370 ± .000004378 |
| 2 | .000002649 ± .000005296 | .000003943 ± .000005148 |
| 3 | .000013126 ± .000004843 | −.000008542 ± .000004906 |
| 4 | .000002070 ± .000004792 | .000012581 ± .000006039 |

The positive one-step signal is reproduced. The one-step estimates differ by 1.06×10⁻⁵, about 1.5 combined within-pilot standard errors, not a controlled T→∞ comparison. Delay two remains unresolved in both runs; later signs and values do not make a consistent spectral curve. The negative T=24 delay-three estimate is a numerical residual, not evidence of a negative exact reflected covariance. Mean defects by T=24 hot/cold starts were .345994/.346040; sampled first and second halves were .346496/.345538, a drift diagnostic requiring caution. Jackknife errors are not certified intervals.

Reproduce via `node 2026-12-01-actual-wilson-heatbath-pilot.mjs --long-time`. The auxiliary covariance-summary mean reducer was corrected and its replay checked against the original raw mean; covariance itself was unaffected. Stop interpreting short unpaired thermal runs as estimates of a vacuum tail. **Next** determine whether a within-regulator signal at two or more lags can be resolved with a variance-reduced estimator conditioned on the measured boundary, or certify a source-specific vacuum projection. No new physical scale was matched or continuum rate qualified.
