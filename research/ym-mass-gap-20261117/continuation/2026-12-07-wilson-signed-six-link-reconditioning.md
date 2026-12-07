# Joint six-link reconditioning of a signed Wilson score

December 7 UTC · Track A C/D1 · actual isotropic four-dimensional SU(2) measure. No change of coupling, treatment of exterior fields as independent samples, proxy physical Hamiltonian, or mass-gap inference. This separates an exactly local part of the retained mean from a new explicit second exterior mean.

## Geometry and exact reconditioning

Take a central fine link X with six incident plaquette marks H_i=β(1−X·B_i) in the usual oriented unit-quaternion staple notation. Let C_i=E[H_i | all links except X], and C_w=Σ_i w_i C_i for any deterministic real signed w, including differing spatial and temporal weights. Work on compatible periodic pages as in the [actual marked-moment assumptions](2026-12-07-wilson-paired-retained-commutator-expansion.md), with transverse side lengths at least five.

For each i choose the parallel opposite edge Y_i of the corresponding plaquette. It occurs only in B_i among the six staples. On the spatial-temporal torus, pairwise differences of the Y_i origins are either two units in one transverse direction or two nonzero transverse directions. Therefore no plaquette contains two of these parallel links. Condition on G retaining every link except the six Y_i; in particular G contains X. The six Y_i then have **exact independent actual** single-link densities, with six unit staples each, all determined by G. In the chart based on the retained X, x_i=√β Im(B_i X⁻¹), let μ_i be the same scaled imaginary coordinate of the rotated conditional heat-bath axis for Y_i in its B_i chart (isometries may reverse group orientation; the Haar law is unchanged). This does not identify the law of the six Y_i with the original law of the B_i conditioned on X alone.

Let P=I−11ᵀ/6 on the six-index space, and S_w=Σ_i w_i. The compact one-link calculation, now expressed in the X-chart rather than the bath-axis chart, gives in actual L²
```
C_w = S_w/4 + (1/2) Σ_i w_i |(Px)_i|² + O(β⁻¹)||w||₂ .
```
To check the chart change, the six B_i are close to the actual X on the original-law good event. The direction of Σ B_i has transverse coordinate mean(x)/√β plus O(β^(-3/2) times a fixed polynomial of the six thermal deficits); its scalar component is positive. Expand the squared chord from that direction to B_i. The rest is the exact mean r(β|Σ B_i|) and the originally proved moment charge. Compactness and the marked-action tail cover the complementary event.

## Full retained thermal rank and the new remaining exterior

On a G-measurable event of probability 1−O(β^(−M)) for any fixed M, all six Y_i bath lengths h_i satisfy h_i=6+O(logβ/β) and their chart axes have distance O(√(logβ/β)) from X. To establish this, bound every actual incident plaquette chord of the Y_i (a bounded set), including X–B_i, by C_M√(logβ/β). Each fixed Y_i target in the transformed B_i chart is then close to X by a triangle comparison through the observed B_i. Define the good event by the fixed targets, not by the Y_i draws. Thus there is no conditioning censor on a draw later used in the bath.

The original one-link tilted S³ density gives conditional polynomial moments of x_i equal to those of μ_i+Z_i, with independent Z_i~N(0,I₃/6), up to o(1) errors through degree four even after multiplication by any fixed power of √logβ. For detail, on the rotated positive-real cap |√β Im U|≤β^(1/20), compare the exact tilted log density and Haar factor with exp(−h_i |z|²/2), with uniform errors O(β^(-4/5)); the rest is exponentially small by the chord deficit. Rotating back to the retained X-chart gives deterministic μ_i and centered coordinates differing from z by O(√(logβ/β)|z|+(√logβ/β)|z|²); replacing h_i by six costs O(logβ/β) at each fixed moment. This argument uses exact conditional independence and the original law to pay bad G, not an independent Gaussian approximation for the ambient exterior.

Averaging the expansion in G now gives the **actual second retained mean**:
```
E[C_w|G] = (11/24) S_w + (1/2) Σ_i w_i |(Pμ)_i|² + o_L²(1)||w||₂.
```
The shift 5S_w/24 is the independent thermal fluctuation contribution: E |(PZ)_i|²=(3/6)(5/6). Exceptional configurations are charged by taking M sufficiently large against compact polynomial amplitudes. In particular even a signed total-weight-zero source leaves the quadratic in the actual, correlated bath axes.

The conditional variance also has a uniform thermal floor. Write A=(1/2)P diag(w)P. In the Gaussian comparison the centered quadratic component is orthogonal to the possibly large linear component from μ. Summing three colors gives variance of the quadratic part (1/6)||A||_F². The exact algebra is
```
(1/6)||A||_F² = ||w||₂²/36 + S_w²/864.
```
Uniform moment errors and the L² expansion therefore imply
```
E Var(C_w | G) ≥ ||w||₂²/36 + S_w²/864 − o(1)||w||₂² .
```
One can pass the original L² error to the conditional fluctuation using its contractive orthogonal projection and compare squares; the L² norms are uniformly bounded by the original marked moments. This proves the entire signed six-source Gram lower bound, rather than the earlier [single or summed-side innovation check](2026-12-04-actual-wilson-retained-score-variance-floor.md). In particular spatial-versus-temporal signs do not annihilate all local retained fluctuations.

## Separated implication and exact remaining obstacle

For a distant original-law partner F independent of the coordinates Y_i as an observation (G-measurable, not statistically independent), the innovation C_w−E[C_w|G] has exactly zero pairing with F. Its nonzero variance is **not** evidence of remote propagation. The displayed quadratic in jointly correlated μ is what remains for that pairing, with the stated absolute error. This identifies an actual source-specific second exterior layer without replacing the full interacting measure by the bath product. The absolute o(1) thermal error still does not pay continuum stress normalization. Do not repeat the same one-star innovations to infer a gap. The next useful test is whether those correlated axis deviations admit an even/odd or signed **joint** cancellation between separated regions, with source amplification charged. No four-dimensional spatial decay, missing inverse moment, scientific priority, or mass-gap claim.

The verifier passed 17,140 exact geometry, Gram and moment checks, including an independent tensor moment sum. The asymptotic estimate is analytic and not a fit to Monte Carlo.
