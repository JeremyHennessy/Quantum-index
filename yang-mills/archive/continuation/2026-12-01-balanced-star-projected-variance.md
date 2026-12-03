# Balanced Wilson stars cancel angular noise but preserve projected scalar variance

**Scope:** actual isotropic SU(2) Wilson measure on periodic four-dimensional finite boxes, uniformly in side lengths sufficiently large to realize the stencils below. This is an annealed local variance obstruction, not a long-distance lower bound. It follows the [signed one-link Gram](./2026-12-01-wilson-signed-curvature-innovation.md).

## Exact radial projection and independent star innovations

Select e₀ links X_e with starts separated by at least five in periodic sup distance. Each face contains at most one selected link. Given their joint complement E, they have independent tilted S³ heatbaths. For the six-face scalar F_e=β Σ_i(1−X_e·B_ei), write A_e=Σ_i B_ei and r_e=|A_e|. With m(k)=E_k[x] for the axial tilt exp(kx) on S³, exactly

    M_e := E[F_e|E] = β[6−r_e m(βr_e)].
    Var(F_e|E) = β² r_e² m′(βr_e).

There is no angular term for this equal-weight star. Its radial variance tends uniformly to 3/2 whenever 3≤r_e≤6, by the radial moment asymptotics in the preceding note. Cross-innovations of distinct selected stars vanish given E, and accordingly Cov(F_e,F_f)=Cov(M_e,M_f) for e≠f. This identity preserves a separated scalar question; it does not answer it.

## Exterior projection does not shrink the scalar into an L² error

**Claim.** For all sufficiently large β, arbitrary finite separated sets as above, and deterministic real weights t_e,

    Var_Wilson(Σ_e t_e M_e) ≥ c Σ_e t_e²,

with c>0 independent of β, volume, selected set and weights. In particular, simple angular balancing does not turn the projected scalar mark into a small local correction in L².

**Proof.** For each X_e choose W_e, the e₀-parallel far edge on its +e₁ face. It enters exactly one of that star's six staples, no other selected star's staples, and no face meets two W_e. Condition now on all links other than the W_e, including all original X_e. Conditional independence holds again, under the genuine Wilson law, not a law with resampled exteriors. Write A_e=C_e+B_e(W_e), where C_e sums the unaffected five staples. The sole variable staple is an orthogonal image of W_e in R⁴ (left/right products and possibly conjugation), hence another spherical tilt with strength k≤6β. Its axis need not be aligned with C_e.

The least eigenvalue of the S³ tilted covariance is min(m′(k),E_k[1−x²]/3) ≥ c₀/(1+k)². Indeed both variances are strictly positive and continuous on compact k intervals (Haar gives 1/4 at zero); as k grows they are asymptotic to 3/(2k²) and 1/k. This proves a uniform lower bound for Var(T_e|rest), T_e=(C_e/|C_e|)·B_e(W_e), whenever |C_e|>0. On the event |C_e|≥4, the function r(T)=sqrt(|C_e|²+1+2|C_e|T) lies in [3,6] and has slope |C_e|/r≥2/3. The derivative of r m(βr) is m(βr)+βr m′(βr)≥1/2 there for large β, since m→1 and m′≥0. Thus T↦β[6−r(T)m(βr(T))] has differences of magnitude at least (β/3)|T−T′|. Using the independent-copy formula for variance, Var(M_e|rest)≥(β²/9)c₀/(1+6β)² on |C_e|≥4. No control of the angle between the two axes is required.

Finally |C_e|≥4 if each of the five unchanged face traces is ≥4/5: C_e·X_e is their sum. The required event has true marginal probability at least 1−O(logβ/β) uniformly in volume by the elementary Wilson energy argument below. It is measurable in the second conditioning. Summing the conditional variances for all W_e and averaging proves the claim by total variance. Simultaneous goodness of every star is not needed.

**Volume-uniform energy check.** Let V be the number of sites and S=Σ_p(1−w_p), with Haar product normalized to probability as in [Wilson's formulation](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.10.2445). Confining all 4V links to the geodesic identity ball of radius β⁻¹ᐟ² costs Haar probability at least (c β⁻³ᐟ²)^(4V), and on it every plaquette is within angle 4β⁻¹ᐟ² of identity, so βS≤48V. Therefore −log Z≤C V(1+logβ). Relative entropy of the tilted law against Haar is −β E[S]−log Z≥0. Each orientation and location has nonnegative expected defect; translation invariance bounds any individual mean by E[S]/V, even without coordinate permutation symmetry. Markov's inequality and a five-face union bound yield the asserted probability. The proof only needs fixed-threshold rarity, not a β⁻¹ᐟ²-radius goodness estimate.

## Reproducible coefficient check

Spherical quadrature with 8,192 midpoints in the polar angle, stabilized weight sin²α exp[−2k sin²(α/2)], independently evaluated (1+k)² times the least eigenvalue and the radial derivative m+k m′. For k=0,1,4,16,64,256,1024 the former was approximately .250, .887, 1.836, 1.635, 1.535, 1.509, 1.502; the latter 0, .462, .952, .9983, .9999, .99999, .9999996. These are diagnostics; the uniform bounds use positivity, compactness and the analytic asymptotics.

## Decision for the next test

An exact balanced projection preserves separated correlations and cancels a local angular component, but its conditional radial innovation and the exterior mean both still carry fluctuations at the original per-star scale. The variance floor can be entirely contact noise; it gives no lower bound for separated covariance and no contradiction to exponential clustering. Do not iterate this same one-link magnitude smoothing as if it supplied a scale contraction. A genuinely different test must link the *projected* magnitude to a physical-scale centered observable, or explicitly filter the remaining contact term without altering the separated time covariance.