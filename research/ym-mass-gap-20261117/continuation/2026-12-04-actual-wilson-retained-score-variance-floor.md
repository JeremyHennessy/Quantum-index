# The retained Wilson score has a genuine thermal local innovation

December 4, 2026 UTC • Track A C/D1 • base `e04eb2958487710cc6d628f56071d7c68d12b32d`. The [actual transported quadratic closure](2026-12-04-actual-wilson-retained-score-gaussian-closure.md) does not show whether the retained mean is a nontrivial random statistic in the original ensemble, as opposed to variation on specially prescribed exteriors. This note proves a cutoff-uniform thermal-order lower bound for a *single-site exterior innovation* of that mean, both for one selected face and for all four side faces. The same single-link innovation drops out of any truly remote pairing by exact conditional centering; it does not establish long-range covariance.

## 1. Actual random exterior and its exact dependence on one retained link

Use the preceding homogeneous compact SU(2) Wilson tube geometry, its nonaliasing assumptions, and the original [one-face marked-action moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Fix one side face at the central time t as reference and mark that face. The retained mean is m(E)=E[β(1−W_t)|E], where E retains every link except the one active spatial trajectory. In the four-face version sum all four scaled marks at t.

Pick a different incident side face at t and resample its unique retained parallel spatial link Y. Take G to be the full original configuration except Y (thus G includes the actual active trajectory); no law of a conditioned reduced model is asserted. All chart references A_i, all temporal connectors and the other side targets are unchanged under the resampling. In particular Y occurs as one alternate target at t, not in any other chart force used by this tube. If Z=Z(Y) is that alternate target in the A_t frame, Y↔Z is a Haar bijective quaternion isometry, fixed once G is fixed. Put `a=√β Im Z`. In the [tube notation](2026-12-04-actual-wilson-retained-score-gaussian-closure.md) the free Gaussian precision K₀ is fixed and
```
    (μ₀)_t = v + γ a,
    γ I₃ = (K₀⁻¹)_(tt),      1/6 ≤ γ ≤ 1/4.
```
The diagonal is scalar by transport on an open chain. The upper bound follows from K₀≥4I; the lower follows by Schur complement since its t diagonal is at most 6 I. Thus for the single reference mark the exact proxy Q given G is a constant plus |v+γ a|²/2. The same proxy summed over all four faces, since one target is a itself, is a G-measurable constant plus
```
    1/2 Σ_(j fixed≠alternate)|v+γ a−a_j|²
      + 1/2 |v+(γ−1)a|² .
```
Its squared coefficient is τ=3γ²+(γ−1)²≥3/4. In the single-face case τ=γ²≥1/36. This is not small stencil overlap assumed from separate conditional variances; it is the exact dependence of the retained Gaussian score on one genuine exterior variable.

## 2. Typical single-link Wilson law in the same chart

Conditional on G the original Y, hence Z, has the actual one-link distribution proportional to exp(β Z·S) under probability Haar on S³, S the sum of the six oriented unit staples in this chart. This is all other original links fixed, not a fitted sampling law.

Uniformly in the volume and time period, there is a G-measurable event of probability 1−O(β^(−M)), for any fixed M, on which 5≤h=|S|≤6, the axis d=S/h satisfies |d−1|≤C_M sqrt(log β/β), and the other chart forcings entering v and the a_j are O(sqrt(log β)) (hence so is v). To see this, the original marked-action bounds give the corresponding size for any fixed set of actual incident plaquette chords, or for the O(log β) such chords in the tube by a union bound. For the six staples of Y in relative chart coordinates, the *actually drawn* Z is within those chords of all six fixed targets. Also Z is within the sum of the central reference and alternate side chords of 1. So those events imply that the **fixed** targets are all near 1. Define the good event by the fixed targets and forcing vectors, not the original random Y. The probability of its complement can then be estimated from the original observation without biasing the conditional law used to resample Y.

Rotate Z=d z. The rescaled imaginary coordinate x=√β Im z has, uniformly for 5≤h≤6, moments through any fixed order converging to the centered Gaussian with covariance I₃/h at a polynomial rate. Direct proof: on the positive-real chart cap |x|≤β^(1/20) the Haar factor is proportional to `(1−|x|²/β)^(-1/2)`, and the log tilt after removing the constant βh differs from −h|x|²/2 by O(β^(-1+4/20)). The partition is bounded below by the positive-chart ball |x|≤1; outside the cap the rescaled polynomial moments are exponentially small by the exact chord deficit, including the negative-real hemisphere. Compare both positive normalized densities on the cap and pay the tails. Also quaternion multiplication gives
```
   √β Im Z = √β Im d + x + remainder,
```
with remainder O((sqrt(log β)/√β)|x|+(sqrt(log β)/β)|x|²) on the good cap, and with the same vanishing fixed-moment error after the tail estimate. Therefore the first and second moments of either quadratic Q under the actual single-link law converge to those computed with a=√β Im d+X, X∼N(0,I₃/h), up to o(1) uniformly on good G when computing variance (logarithmic powers from the offsets are harmless). Constants in Q may be removed before comparing.

## 3. Thermal-order variance of the retained mean, and why it is local

In that Gaussian limit the centered score is a linear function of X plus τ/2 times (|X|²−3/h). Odd moments make those terms orthogonal. The variance is thus ≥3τ²/(2h²), uniformly positive on the good event. The actual Wilson conditional variance of Q has the same lower bound up to o(1). Integrating good G gives ||(I−E[·|G])Q||₂ bounded below. The preceding actual closure gives ||m−Q||₂=O(β⁻¹/³) with R=O(log β) and the original period; contraction of the orthogonal innovation yields, for all sufficiently large β,
```
   E Var(m(E)|G) ≥ c > 0
```
for either the single-face or four-face scaled score. It is also uniformly bounded above by the original face moments. For the unscaled trace conditional mean this is a β⁻² variance scale. The lower bound concerns **the actual ambient Wilson measure**, not a frozen-exterior counterexample. It rules out replacing the retained score by a constant with o(1) thermal L² error.

This does **not** give a surviving long-distance term: for any square-integrable G-measurable observable F (in particular a remote source not using Y), E[F(m−E[m|G])]=0 exactly. The part of the retained mean shared with such a source is now E[m|G], not the part with the proved variance floor. The proof pays no physical normalization, says nothing about the full native signed source, and cannot establish a gap. Together with the earlier angular and label tests this suggests a pivot from more local innovation bounds to actual joint ambient neutral dynamics or a signed-source comparison in physical transfer energy.

Independent internal referee checked the nonaliasing support, G-measurable good event, local covariance normalization, and transfer of the variance lower bound through the actual L² approximation. [Exact fixture](verify-actual-wilson-retained-score-variance-floor.mjs) verifies 5,199 Gaussian moment or precision-diagonal assertions; it does not simulate the Wilson law. No external review or manuscript changes.
