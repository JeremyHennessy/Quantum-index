# Separate spatial and temporal quartic regressions do not jointly remove the Gaussian soft quadratic channel

December 4, 2026 UTC · Track A / C–D1 · base `0764d16617ea23629c2d986a7cb22e42c866bfa3`. The [spatial aligned subtraction](2026-12-04-wilson-spatial-quartic-regression-angular-residue.md) and [temporal kinetic subtraction](2026-12-04-wilson-quartic-exact-temporal-regression.md) use different reference laws. A genuine free lattice Maxwell comparator calculates the resulting combined **separated** signal. Their quadratic parts do not cancel, even at zero spatial momentum. This falsifies a Gaussian-level cancellation inference about that particular pair of comparison subtractions; it is not an approximation theorem for the isotropic Wilson ensemble or its actual native trace.

## 1. Distinguish the three variances at the original regulator

Use noncompact free 4D lattice Maxwell with probability on exact curls F, energy (1/2)Σ F_p² per color and d_c=3 independent colors. On the isotropic periodic L⁴ regulator remove zero curvature modes, and use the standard oriented-difference curl from links to plaquettes. The curl rank is three at each nonzero momentum (kernel span of its gradient symbol) and zero at zero. Thus the single-color covariance on exact curls is the orthogonal projection of trace 3(L⁴−1). Hypercubic translation/orientation symmetry implies σ²=(L⁴−1)/(2L⁴) per face. For the time-asymptotic test first take the thermodynamic/no-wrap Gaussian law, so σ²=1/2; fixed finite transverse volume does not have the large-time power derived below.

For a single spatial link, its elementary curl vector has six entries ±1. The Gaussian coordinate along that vector has variance 1/6 when expressed in link units, independently of the orthogonal complement. Its contribution to the incident face therefore has variance τ_s²=1/6. This is a gauge-independent way of describing the single-link conditional comparison (it does not require a probability law on an unfixed noncompact gauge orbit). Correspondingly the Wilson spatial rotation strength at a flat, fully aligned star is 6β. For the normalized *temporal kinetic factor* the aligned reference is instead the bare one-factor tilt of strength β, before surrounding magnetic and Gauss effects; its Gaussian coordinate variance is τ_t²=1. That is not the full conditional variance of a temporal plaquette under the actual isotropic law. The literal Gaussian analogue of each aligned one-factor subtraction, at thermal scale, is
```
R_τ(F_p) = |F_p|⁴ − 2(d_c+2)τ² |F_p|² + constant.
```
This follows exactly by Gaussian scalar regression under reference N(0,τ² I): Cov(|Z|⁴,|Z|²)/Var(|Z|²)=2(d_c+2)τ². Equivalently β² f→|F|⁴ when β(1−Re U)→|F|²/2 and the matched x coefficient uses the corresponding reference strength. Site-independent changes of constants disappear on centering.

Relative to the **true free lattice face variance σ²**, the centered comparator expands into fourth Wick chaos plus a_p times second Wick chaos of |F_p|², with a_p=2(d_c+2)(σ²−τ²). Hence a_s=10/3 for spatial orientations and a_t=−5 for temporal orientations in the infinite-volume free law. Rotating the plane alone cannot justify using a common aligned variance under these different regressions. The residual source tested here is the spatial sum plus the temporal sum with equal total orientation weights, using the true symmetric half-step temporal staggering of the quartic stencil (divide the previous 4-spatial and 2+2 temporal source counts by four). No compensating term beyond those defined two regressions is silently added.

## 2. Original free separated quadratic response

Write B for the three dualized spatial curvatures on a time slice, E for the three temporal curvatures on the half slice, both with the indicated lattice edge-center phases. Square each vector and Wick order. Let the time-centered electric mark average the squares on its two adjacent half slices (this is an average of squares, not a square of an average). For spatial momentum k in the Brillouin box define q_i=2sin(k_i/2), K=|q|, Ω=2 asinh(K/2), and lattice-time potential kernel
```
G_t(k)=exp(−Ω|t|)/(2 sinh Ω).
```
The standard Gaussian inverse of the difference Laplacian gives this kernel by the second-order recurrence. Gauge-dependent longitudinal pieces in a potential gauge drop from the curl covariance. For off-contact integer time differences, the centered phases may be absorbed by diagonal unitaries. Then the electric/electric curl covariance matrix is −K² P_trans G_t, by 2G_t−G_(t+1)−G_(t−1)=−K²G_t and the spatial derivative of A_0; the magnetic/magnetic matrix is +K² P_trans G_t by the curl identity. For the mixed covariance the spatial curl has Frobenius square 2K² and the first time difference has magnitude K G_(t±1/2), since 2 sinh(Ω/2)=K. Thus all three Frobenius squares agree at the corresponding **time-center distance** and equal 2K⁴ G_distance². The sign of EE and Fourier phases of EB do not introduce a negative mixed coefficient for squared observables: Wick gives real-space covariance squares and the spatial sum is Parseval for their modulus squares.

At integer separation t≥2 there are no contact pairings. Without the electric staggering, the common covariance factor is 4 d_c K⁴ G_t² per momentum by Wick. Averaging EE at shifts −1,0,0,1 gives the multiplier cosh²Ω; averaging EB at −1/2,+1/2 gives coshΩ. The resulting exact quadratic contribution to the spatially summed covariance of the specified combined residual is therefore
```
∫_(Brillouin box) 4 d_c K⁴ exp(−2Ω t)/(2 sinhΩ)²
                       · (a_s+a_t cosh Ω)² d³k/(2π)³.
```
This nonnegative push-forward has spectral variable ω=2Ω. Around k=0, K∼|k| and Ω∼K. The density is
```
ρ₂(ω) ~ [d_c (a_s+a_t)²/(64π²)] ω⁴ = [25/(192π²)] ω⁴ .
```
One direct derivation changes variables from k_i to q_i near zero (Jacobian tends to one) and then radial K to 2Ω (K∼ω/2, dK/dω→1/2). Consequently the quadratic covariance is asymptotic to 25/(8π²) t^(−5), by Γ(5)=24. The cosine-average coefficient tends to −5/3, not zero; only equal and opposite a_s,a_t would kill the leading soft term.

The fourth Wick chaos has zero mixed correlations with the quadratic part. Its separated spatial sum is O(t^(−13)): each elementary covariance has sup norm O(t^(−4)) by its small-K Fourier envelope and exponential decay away from k=0, and squared spatial ℓ² norm O(t^(−5)) by the same Parseval estimate; bound the sum of fourth powers by their product. Therefore the quadratic term cannot be offset by the fourth at long time. This Gaussian comparison is massless, and the positive ω⁴ quadratic density does not pay a zero-spatial-momentum inverse-seven integral. No equality with the interacting native invariant spectral measure is claimed.

## Decision

Separate aligned regressions do not amount to one global fourth-chaos subtraction even in the free tangent. The calculated mismatch motivates testing an actual matched *common* source against separated correlators, not importing Gaussian normal ordering or rescaling one orientation without physical authorization. The genuine interacting original-period low-frequency bound and the literal native coefficient identification remain open.

[Fixture](verify-maxwell-spatial-temporal-quartic-regression-mismatch.mjs) executed 2,720 exact rational Wick/half-step coefficient checks and five numerical lattice integrals. The first loose tolerance was too strict at t=8; the preserved script keeps that value and checks the large-time numerical range only for t≥16. The analytic scaling and convergence are independent of these diagnostics. A separate internal referee checked the variance conventions, covariance-square signs, and separated low-frequency coefficient; no external review, production change or frozen manuscript edit.
