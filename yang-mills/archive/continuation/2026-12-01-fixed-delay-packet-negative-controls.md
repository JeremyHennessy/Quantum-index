# Fixed physical delay: localized Maxwell obstruction and separated-path Wilson no-go

These are two negative controls for obligations B/C. The first is actual compact four-dimensional Wilson law at finite cutoff (and stationary limits with the local conditional law). The second is continuum **free** Maxwell, not an interchange of the Wilson weak-coupling and continuum limits. The tests rule out two ways of declaring success, not genuine interacting decay.

## 1. All normalized exterior correlations vanish for the separated-path summary

Use an x-directed corridor of b bonds per path, with transverse y coordinates 2j, 0 ≤ j < N, and one common z and Euclidean time coordinate. Assume enough room (on a torus, y period at least 2N+2 and x period larger than b). Join the initial and final endpoints to those of path zero by y connectors in the planes x=0,b. Select the x links at lower coordinate 1,…,b−2 on every path; the exterior E is every other link, including all connectors and first/last x links. Each path holonomy now has the same endpoints; fixed connectors need not be disjoint. Two selected links cannot share a plaquette: they are all x-directed and their distinct transverse tracks are never one unit apart across a seam. Hence the Wilson action splits over selected links given the **same** E.

As in [the straight-product comparison](2026-12-01-straight-blocking-joint-haar-obstruction.md), each heat-bath has coupling at most 6β. The conditional density of each full path product, with respect to Haar, differs from one by at most M(q)=(1+q)/(1−q)^3−1, q=exp[−(b−2)/(1+6β)]. The exterior factors, including both possibly shared connectors, act by fixed left/right multiplication, preserving Haar and these bounds. With Y the vector of connected holonomies and μ product Haar, the conditional law has density 1+d_E with
\[
\|d_E\|_\infty\le\epsilon=(1+M(q))^N-1.
\]
In the regime ε<1 the lower product bound follows from 1−(1−M)^N≤(1+M)^N−1. The unconditional Y law also dominates (1−ε)μ.

For each real, centered exterior statistic G and real, centered path statistic J, with finite true L² norms, let J₀=J−∫J dμ. Then
\[
|\operatorname{Cov}(G(E),J(Y))|
=|\mathbb E[G(E)\textstyle\int J_0 d_E\,d\mu]|
\le \frac{\epsilon}{\sqrt{1-\epsilon}}\|G\|_2\|J\|_2.
\]
The equality uses mean zero of G; the inequality uses Cauchy–Schwarz and the marginal domination. This holds in particular in the gauge-invariant subalgebra. It bounds **maximal correlation**, not only expectations of bounded tests. It survives any measurable deterministic averaging or nonlinear postprocessing that receives Y alone, including multiplication by any cutoff-dependent scalar before standardization. No bound is implied for a processor that also reads E, or for how much of a source depending on the selected links is itself erased.

Take b≈ℓ/a at fixed ℓ>0, β=O(log(1/a)), and N at most polynomial in 1/a. Then ε decays faster than every power of a; there is no nonzero normalized response to an exterior partner in this architecture even though the individual path products can have nonzero variance. Thus simply adding many separated paths to a straight product does not build an informative coarse curvature statistic. This negative result does not cover routes with selected links sharing plaquettes, full collars, averaging that uses exterior data, or more general compressed fields. It also does not contradict perimeter renormalization for other joint observables or norms.

## 2. A compactly supported magnetic packet can still saturate late-time retention

Take real f smooth with compact spatial support in R³, ∫f≠0. In canonically normalized free Maxwell let B_f be F₁₂ smeared by f at a fixed time, and S_f=B_f²−E B_f². This is the square *after* spatial smearing, not the smeared coincident Wick square. The transverse projector gives magnetic covariance, with fhat(k)=∫e^(−ik·x) f(x) dx,

    G(t) = ∫ d³k/(2π)³ · exp(−t|k|) · (k₁²+k₂²)/(2|k|) · |fhat(k)|².

The longitudinal term vanishes because e₁k₂−e₂k₁ is orthogonal to k. Rescale k by 1/t; boundedness of fhat and radial exponential domination apply. The angular integral of n₁²+n₂² is 8π/3 and the radial integral is 6, so \(t^4G(t)\to |\widehat f(0)|^2/\pi^2\). Wick pairing gives C(t)=2G(t)², so C(t) decays as a positive constant times t⁻⁸. For the normalized propagated transfer vector, the exact norm quotient over a further fixed physical delay Δ>0 is

    || exp(−(t+Δ)H) S_f Ω || / || exp(−tH) S_f Ω ||
        = sqrt(C(2t+2Δ)/C(2t)) → 1 as t → ∞.

Thus localization and removing the vacuum and contact noise do not imply a per-block norm factor uniformly below one along the orbit. This is the fixed, spatially localized counterpart of the [lowest-Fourier-mode control](2026-12-01-contact-free-positive-time-spectral-test.md); no increasing-support source is needed. At a single finite delay, a strictly smaller ratio is possible and is not a distinction from interacting dynamics.

## Checks and next falsifiable target

The [fixture](2026-12-01-physical-packet-fixtures.mjs) checks 39,960 periodic faces across 12 corridor configurations and four exact finite density examples. Analytic conclusions are from the arguments, not sampled data. A separate internal referee checked the maximal-correlation inequality and the transverse coefficient and norm limit. Wilson transfer/positivity background: [Osterwalder–Seiler](https://doi.org/10.1016/0003-4916(78)90039-8). No external review, novelty or gap claim.

The remaining positive test is an actual Wilson block statistic using collective continuous curvature, with a cutoff-stable positive-time norm and without the uniformly independent selected-link factorization above. One tractable next discriminator is an adjacent two-path ribbon with active plaquettes sharing selected links: measure its source survival under the true conditional law, and reject any candidate whose only retention is explained by the localized Maxwell packet. A finite ribbon test is a discriminator, not an extrapolation to a fixed physical block.
