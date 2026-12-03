# Longer global-mask pilot at matched spatial cutoff, twice the Euclidean period

**December 1.** Actual stationary-target finite periodic Wilson sampler, fixing L=4, β=2.5, orientation, action, lattice lag and the [global alternating-link estimator](2026-12-01-wilson-global-heatbath-variance-audit.md). This is not a qualified thermal limit, matched continuum sequence, or a spectral fit. Each column uses separate seeded chains.

Before the result compare lag two at T=12 and T=24 as a reproducibility check. T=12 uses seed 20261206, 12 hot/identity alternating chains, 220 warmup sweeps and 360 sampled consecutive configurations per chain. T=24 uses seed 20261207, 10 hot/identity alternating chains, 180 warmup sweeps and 300 sampled consecutive configurations per chain. Both use cross-chain centering and the same implementation from commit 230f0b3c23623504df5d30d6484091439ccaa843. Raw output and exact configs are [retained](2026-12-01-wilson-global-mask-time-period-repeat.json).

| Lag | T=12 projected covariance ± chain diagnostic, 10⁻⁶ | T=24 projected covariance ± chain diagnostic, 10⁻⁶ |
|---:|---:|---:|
| 1 | 61.70 ± 3.62 | 59.64 ± 2.55 |
| 2 | 13.32 ± 3.34 | 3.21 ± 3.23 |
| 3 | 5.53 ± 2.77 | −2.86 ± 1.52 |
| 4 | −2.63 ± 3.91 | −3.27 ± 3.20 |

Lag one is reproducible. At lag two the shorter period resolves a signal relative to its chain jackknife, but the longer period does not. The change is about 2.2 combined displayed errors, a caution rather than a certified thermal effect. The negative longer-lag sample estimates cannot contradict exact thermal reflection positivity. Potential causes are finite-time effects, slow outer-chain mixing or sampling noise; the numerical comparison cannot distinguish them. The maximum staple-versus-full-action residuals were 5.8×10⁻¹⁴ and 1.6×10⁻¹³. The conditioned statistics, raw statistics, errors, and per-chain moments have been kept.

**Decision:** keep lag two unresolved. Do not add more changes to the same local masking strategy. Next attempt should explicitly control the periodic seam using a double-cut source-conditioned readout, with a predeclared inner/outer cost and autocorrelation check, or provide a source-specific vacuum bound. No continuum lower anchor is established.
