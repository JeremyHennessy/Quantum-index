# Exact conditional estimation of true Wilson plaquette correlations at lag two or more

**December 1.** Actual periodic, isotropic, compact SU(2) Wilson law. This is an exact local conditioning identity and an executed finite-cutoff variance diagnostic, not extraction of the vacuum, continuum or a mass gap.

## Condition a common union, not two unrelated exteriors

Let W_t be the average of 1−Re U_p over spatial 12 faces at Euclidean slice t. Take even spatial side lengths. At each chosen slice select all direction-1 links with transverse coordinates y+z even. Every 12 face touches exactly one such link; a spatial 13 face touches exactly one direction-1 link if it is connected to the mask and cannot touch two. No other spatial face has two chosen links. A time-direction face connects only adjacent slices, so for two slices t,u at cyclic distance at least two, no spacetime face includes two selected links in their union. The actual conditional law of these selected links therefore factorizes given the joint exterior. The local heat-bath staples of either slice do not involve selected variables on the other slice.

Write W*_t for the conditional mean over the mask on t alone. It is calculated by summing the two selected 12-staple contributions per selected link. For normalized one-link vector S/|S|, replace X with E[X|exterior]=(I₂(β|S|)/I₁(β|S|)) S/|S|, zero if |S|=0. Conditional on the **common** union exterior, exactly

    E[(W_t−μ)(W_u−μ)|outside union] = (W*_t−μ)(W*_u−μ)

for the true mean μ. In particular this is the same covariance, with weakly smaller single-pair variance by conditional expectation. The identity does not extend to lag zero or one by using the two projections independently. It does not guarantee smaller Monte Carlo errors for a translation-average formed from many terms conditioned on different exteriors or for an estimated μ. This is an application of established variance-reduction ideas ([Parisi–Petronzio–Rapuano](https://doi.org/10.1016/0370-2693(83)90930-9), [Lüscher–Weisz](https://arxiv.org/abs/hep-lat/0108014)); no general speed or novelty claim.

Separate internal review checked the geometry, including even periodic transverse seams, and the conditional factorization. Six short fixtures at L=4,6 and β=0,2.5,3 replaced every selected link on slices 0 and 2; their projected statistics stayed bit-for-bit identical. At β=0 the projected W* is identically one. The Bessel ratio is evaluated by its positive-term recurrence, not stochastic inner sampling.

## Executed comparison on the same configurations

L=4, T=12, β=2.5; seed 20261203, 8 hot/identity chains, 140 warmup sweeps, 240 adjacent sampled sweeps per chain. Cross-chain estimated-mean correction was used separately for the raw and projected statistics, and the recorded errors are delete-one-chain jackknife diagnostics. See the [retained per-chain output](2026-12-01-wilson-paired-local-heatbath-data.json).

| Lag | Raw covariance ± chain SE | Projected covariance ± chain SE |
|---:|---:|---:|
| 2 | 1.916×10⁻⁵ ± 1.065×10⁻⁵ | 1.281×10⁻⁵ ± 6.361×10⁻⁶ |
| 3 | −1.426×10⁻⁵ ± 6.342×10⁻⁶ | −3.054×10⁻⁶ ± 3.540×10⁻⁶ |
| 4 | −5.973×10⁻⁶ ± 4.176×10⁻⁶ | −4.569×10⁻⁷ ± 5.731×10⁻⁶ |

The projected error fell by about 40% at lag two and 44% at lag three, but increased at lag four; the numerical tail is not resolved. Lag two is only about two reported chain standard errors on this run, with no confirmation across independent projected runs. Raw one-step covariance in this repeat was 7.70×10⁻⁵ ± 6.99×10⁻⁶, noticeably above the earlier same-T pilot (4.98×10⁻⁵ ± 5.40×10⁻⁶ with pooled centering). This spread and the different run lengths reinforce that these small-chain errors are not certified and no asymptotic estimate is justified. Thermal and autocorrelation effects remain. The sampler's maximum single-link action residual was 3.9×10⁻¹⁴. Reproduce via `node 2026-12-01-wilson-paired-local-heatbath-pilot.mjs`.

**Next:** either compare noise at fixed pairs (so the mathematical variance guarantee applies directly), or go to a true two-slab multilevel estimator fixing both cut surfaces on a torus. Merely increasing the branches of the pointwise mask does not resolve vacuum projection. No fixed physical-scale signal or lower anchor is claimed.
