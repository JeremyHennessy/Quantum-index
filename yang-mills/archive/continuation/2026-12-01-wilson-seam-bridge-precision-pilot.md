# Gauge-preserving Wilson seam bridge: measured cost screen for one factor

**December 1.** Actual 3+1D finite isotropic compact SU(2) one-step reweighting experiment. This is not a measurement of the whole seam ratio, purity, or vacuum leakage. It tests whether the [source-weighted ppm-scale route](2026-12-01-source-weighted-open-wilson-correction.md) makes the [earlier partition proposal](2026-12-01-purity-open-overlap-precision-screen.md) numerically realistic.

## A bridge can preserve gauge invariance throughout

To join histories with two temporal seams, remove their old temporal plaquette factors one by one, rewire the destination incidences only after all those factors are removed, then add the new factors one by one. Every active factor is then a closed loop in the current graph. At the middle no removed seam temporal links appear in the weight, so their normalized Haar integrals stay one and rewiring induces no partition jump. With V sites per spatial slice there are 3V temporal plaquettes per seam, hence 6V removals and 6V additions. This avoids blending old and new plaquettes with the same temporal variables assigned incompatible endpoint gauges. Intermediate equilibria and ratio precision have not been established.

## The first step can be conditionally integrated exactly

For one factor, the deletion ratio is r=E_old exp(−β w_p), w_p=Re U_p. Choose a temporal link X on the marked face and orient the unit staple B so w_p=X·B. Conditional on all other links the old density is proportional to exp(s·X), s=βΣ B_i. If Z(s)=∫exp(s·x)dHaar(x), then

    E[exp(−β w_p) | ext] = Z(s−βB)/Z(s),
    E[exp(−2β w_p) | ext] = Z(s−2βB)/Z(s).

Weights in the first identity remain in [e⁻ᵝ,eᵝ]. Their means are strictly positive, with the second giving the exact local conditional noise removed. Here Z(s)=2I₁(||s||)/||s|| with normalized Haar and continuous value one at the origin. No other link is updated by the reweighting statistic. The fixture at β=0 returned ratio one exactly. Internal review verified the stage count, gauge invariance, and ratio normalization.

## Executed one-factor screen and decision

Periodic L=4, T=12, β=2.5, one fixed temporal plaquette at the nominal seam, seed 20261211, eight alternating hot/identity chains, 140 warmup sweeps and 225 adjacent samples per chain. Evaluated raw and conditional estimates on the identical configurations. The stored staple projection matched its marked face within 4.5×10⁻¹⁶ and complete-action check error was 6.4×10⁻¹⁴.

- Raw ratio .27235, log-ratio chain SE .02287.
- Conditional ratio .26357, log-ratio chain SE .02043.
- Same-snapshot paired mean difference .00877 with chain SE .00496, a finite sampling diagnostic, not a claimed bias in the exact identity.
- Exact conditional formula estimates local snapshot variance removed .07798 on these draws, compared with empirical .10344. The within-run conditional integration did lower estimated single-snapshot variance but only modestly reduced the logged chain diagnostic.

A crude **illustration**, not a lower bound or runtime prediction: if all 768 steps at V=64 were independent with this same per-draw effective log-ratio variance, equal effort would require on the order of 4.4×10¹⁷ total observations for log-error 10⁻⁶, using inverse-square scaling from the observed chain SE. That assumptions-heavy extrapolation cannot price better coupling or control variates, or certify even this first equilibrium. It shows that simply reproducing this estimator at every step is not a credible precision plan. Related statistical prior: [Bennett acceptance ratios](https://www.sciencedirect.com/science/article/pii/0021999176900784).

[Program](2026-12-01-wilson-seam-bridge-pilot.mjs) and [per-chain data](2026-12-01-wilson-seam-bridge-data.json); reproduce with `node 2026-12-01-wilson-seam-bridge-pilot.mjs`. **Do not launch the full staged bridge** on this evidence. A successful method would need an analytic source-specific cancellation, correlated ratio estimator with demonstrated gains, or unrelated independent boundary qualification. At this point purity and ε_b remain unmeasured; no physical-scale rate established.
