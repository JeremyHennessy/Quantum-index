# Quadratic staple transport for cut information, and a collective TV obstruction

December 3, 2026. For the **actual uninterrupted compact periodic Wilson transfer**, the new two-slice heat bound can be paid by a quadratic transport cost between **true conditional staple posteriors**. This is a separate usable estimate, not an assumption that a coupling of small cost exists. A positive Gaussian transfer control explains why an absolute sum of linkwise total variations is too strong a target for testing collective modes.

## True Wilson posterior coupling, in the same local frame

Use the setup of the [two-slice information bound](2026-12-03-wilson-cut-information-heat-bound.md). Condition on a rooted cotree prefix Y_<i on the target slice. Compare its next-link conditional law with and without the opposite cut X. These two laws p_i and q_i are **exact mixtures** of the SU(2) exponential staple family
```
ν_k(dU) = exp[k·U−L(|k|)] dHaar(U),    k=β S,    |S|≤6,
L(r)=log∫ exp(r Re U) dHaar(U).
```
Indeed conditional on the complement of the target link, this is the actual Wilson heat bath, and a rooted tree gauge uses other links in evaluating its rotations. No matching of unrelated gauges, Gaussian chart, or altered noise model is used. The two latent posterior parameter laws are conditioned on actual data in the original periodic geometry. For any conditional coupling γ_i of those laws, joint convexity of relative entropy (or data processing after retaining a common coupled latent pair) gives
```
D(p_i||q_i) ≤ ∫ D(ν_k||ν_l) γ_i(dk,dl).
```
In particular averaging over the true histories and summing gives a bound on the original mutual information I(X;Y), and therefore an upper bound on log Z_N. The coupling is allowed to depend measurably on the prefix and X.

The standard [exponential-family KL rule](https://www.jmlr.org/papers/volume6/banerjee05b/banerjee05b.pdf) takes a useful exact form for k=r u and l=s v, with unit quaternion directions (arbitrary when their radius vanishes):
```
D(ν_(r u)||ν_(s v))
 = [L(s)−L(r)−L'(r)(s−r)] + s L'(r)(1−u·v).
```
The two terms are nonnegative and separate radial from angular changes even when an interpolating straight line through parameter space crosses zero. For r≥1, (L''(r)) is the variance of Re U. Put y=1−Re U. Its density is proportional to (sqrt(y(2−y))e^{-r y}) on [0,2]; the denominator is at least c r^(−3/2) from y≤1/r, and its y² numerator is at most C r^(−7/2). For small r the support bound suffices. Thus (L''(r)≤C/(1+r)^2). Symmetry and bounded tilt give 0≤L'(r)≤min(r,1). Consequently
```
D(ν_(r u)||ν_(s v))
 ≤ C (s−r)²/(1+min(r,s))² + s min(r,1)(1−u·v).
```
Globally it is also at most (2|k-l|≤24β) by the Lipschitz log-partition function and bounded mean; the global Hessian gives the alternative (D≤|k-l|²/2). Use whichever bound is smaller on exceptional parameter pairs.

If both staple radii are at least κβ for fixed κ>0, this charges only
```
C_κ [ (|S|−|S'|)² + β |u−v|² ] .
```
The resulting sufficient heat budget is obtained by adding the true expected squared costs over cotree variables; on small-radius pairs keep the explicit bound. For example at fixed physical volume an average good angular squared discrepancy of order a³/β, average squared radial discrepancy of order a³, and average bad probability of order a³/β would suffice for bounded heat information using the crude bad-pair cost. None is presumed; it is the actual coupled conditional posterior which needs estimation. Agreement of its first moments does not by itself give such a coupling.

The comparison can quotient only **genuine residual gauge symmetry of the conditioned data**. The common stabilizer H of the rooted Y-prefix acts by quaternion conjugation; both staple posterior laws are H-invariant because the gauge action at the Y root is independent of X. For any orbit coupling one can choose relative representatives that maximize u·(h v h⁻¹), and then rotate both by a common Haar element of H; the resulting conditional marginals are the invariant orbit laws. Thus the angular cost may use the minimum over the common stabilizer. At an empty prefix this removes the orientation of the imaginary parts, but a generic noncommuting prefix has only the center stabilizer and gives no angular saving. This does not independently align unrelated conditioned laws or discard a physical collective mode.

## A collective model in which the linkwise TV test fails at bounded heat

Let X,Y∈R^m each have standard normal marginal, with cross-covariance ρ vvᵀ, v=(1,…,1)/sqrt(m), and fixed 0<ρ<1. This is one collective channel spread over all coordinates; all other cross modes vanish. For the natural real-space coordinate order, q_i is the standard univariate Gaussian. Given X and previous Y, the actual p_i is N(μ_i,1−b_i), where
```
b_i = ρ² / [m(1−ρ²(i−1)/m)],     μ_i ∼ N(0,b_i)
```
under true prefixes. To see this, regress on the signal v·X; its conditional variance given Y_<i is 1−ρ²(i−1)/m and its residual covariance with Y_i is ρ/sqrt(m). The mean μ_i has the stated variance by total variance. The expected one-coordinate KL is exactly −log(1−b_i)/2, and its sum telescopes to −log(1−ρ²)/2 independent of m.

In contrast, conditional total variation against the standard marginal is at least the difference of probabilities of the half-line [0,∞), namely |Φ(μ_i/sqrt(1−b_i))−1/2|. At fixed ρ its mean is bounded below by c_ρ sqrt(b_i), by the Gaussian density on bounded arguments. Pinsker and the exact expected KL give the matching upper bound. Hence the true-prefix hybrid sum of TV distances grows like sqrt(m), although the quadratic information is bounded. The small-total-TV sufficient condition is valid but too strong for this collective example in this coordinate basis.

This is realized by a positive Gaussian transfer, not just a pair of random vectors. On the collective mode use a reversible Ornstein–Uhlenbeck/Mehler arc kernel of parameter t∈(0,1), with base variance (1−t²)/(1+t²), and rank-one equilibrium transfer on the remaining modes. The [Mehler kernel](https://dlmf.nist.gov/18.18.E28) has eigenvalues t^j on that arc. Squaring its symmetric position kernel with its two equal arcs gives unit cut variance in the collective variable and correlation ρ=2t/(1+t²); the transverse factors are independent. The normalized heat trace on the equal-arc full period is 1/(1−t²), independent of m. The mechanism is Gaussian collective information, not the interacting Wilson spectrum, and not evidence for mass generation.

## Consequence for the next test

Use actual squared posterior-staple movement or a sharper quadratic entropy estimate, not a sum of absolute one-link differences. A small microscopic covariance may coexist with a collective dependence which accumulates in the full coordinates. Finding a true Wilson coupling with bounded summed quadratic cost, including correlated exterior means and exceptional fields, could pay the high-common-energy heat criterion. This note does not construct that coupling or establish the low-absolute-energy stress weight, the missing inverse moment or the Yang–Mills mass gap. Independent internal review checked the Wilson posterior conditioning, radial/angular geometry, and the separate Gaussian transfer/control. [1,161 finite checks](verify-wilson-staple-transport-cut-information.mjs) exercise the two calculations.
