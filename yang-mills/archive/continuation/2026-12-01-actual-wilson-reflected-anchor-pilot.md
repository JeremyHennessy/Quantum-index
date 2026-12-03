# A direct finite-temperature test of the actual 3+1D Wilson plaquette packet

**December 1.** Executed periodic finite-volume isotropic compact SU(2) Wilson pilot. This is a numerical observation, not a certified expectation or a vacuum or continuum result. It measures the elementary curvature channel directly before justifying a full reflected-boundary estimate.

## Observable and algorithm

On a periodic L³×T lattice with one Wilson coupling β for all six face orientations, let W_t be the average of (1−Re U_p) over all spatial 12 plaquettes at time t. This is an unrenormalized zero-spatial-momentum finite-period source, not a fixed compact spatial smear on an infinite lattice. Report the translationally averaged connected covariance at delay d using the pooled moment E[W_t W_(t+d)] minus the square of the pooled mean. Equal effort per chain and alternating identity/Haar starts. The displayed errors are delete-one-chain jackknife diagnostics, not confidence certificates; we have not proven equilibration, reliable tail error or controlled thermal effects. Squared estimated mean causes finite-sample bias. The script retains per-chain means for a future cross-chain centering check.

Each sequential one-link update is the exact spherical conditional Gibbs law modulo the reproducible pseudorandom generator and floating-point arithmetic. Select the six incident staples, sum their quaternion conjugates, and rotate an axial draw onto the resulting tilt vector. At κ>1 its deficit y=1−x is accepted from a Gamma(3/2, rate κ) proposal with exact factor sqrt(1−y/2) on [0,2]; at lower κ sample Haar with the exp(κ(x−1)) envelope. The tangent orientation is uniform on S². The full sweep need not be reversible; each subupdate preserves the Gibbs law. The independent internal review checked the staple direction and normalized Haar/Gamma conditional law. Relevant prior [Wilson](https://doi.org/10.1103/PhysRevD.10.2445) and [Creutz](https://doi.org/10.1103/PhysRevD.21.2308) sources; no novelty claim on the algorithm.

## Executed checks

At β=0 one has exact E W_t=1, C(0)=1/(4L³), and C(d)=0 at nonzero d modulo T: a distinct same-orientation plaquette pair has a private Haar link and different time slices have disjoint spatial links. The strengthened control (L=4, T=8, 16 chains, 200 samples, one sweep between, seed 20261221) gave mean .99975476 ± .00043494, C(0)=.00387658 ± .00003211 versus exact .00390625. All four nonzero-lag estimates were within one displayed jackknife standard error of zero. An earlier four-chain smoke run had off-zero scatter, including a deviation of about 3.4 of its rough chain errors at d=1; it was not used as the benchmark assurance. Twelve single-link changes matched the independently recomputed full-action difference to 2.7×10⁻¹⁴ in the strengthened control and to 6.0×10⁻¹⁴ in the interacting pilot.

## First interacting observation

L=4, T=12, β=2.5; eight chains, 200 burn-in sweeps and 320 sampled configurations per chain with two sweeps between, seed 20261201. Mean plaquette defect .34565444 ± .00024088. Connected covariance (raw units):

| Lattice delay | Estimate | Chain jackknife SE |
|---:|---:|---:|
| 0 | .001272075 | .000010485 |
| 1 | .000049806 | .000005398 |
| 2 | .000002649 | .000005296 |
| 3 | .000013126 | .000004843 |
| 4 | .000002070 | .000004792 |

The one-step signal is well above these within-pilot error diagnostics. Delay two and subsequent lags do not trace a stable resolved curve. In particular the nonmonotone sample output is not a physical spectrum. It may include noise and finite periodic time contributions, including a thermal diagonal plateau even after connected centering. No rate fit was made. Changing β or L without a verified physical scale match does not convert this into a retained anchor across refinements.

Reproduce with `node 2026-12-01-actual-wilson-heatbath-pilot.mjs`. A larger thermal pilot and repeat seeds are separate diagnostics; nothing here treats them as already accepted. **Next:** repeat with constant spatial regulator and independently longer T, report centered paired uncertainty and isolate a source-specific thermal versus vacuum error before attempting a scale-matched sequence. Prefer a fixed physical-support packet in that sequence. This is an actual measurement method and one finite-cutoff signal, not a proof that the separated signal survives refinement. The [boundary identity](2026-12-01-reflected-wilson-boundary-likelihood.md) remains the exact target.
