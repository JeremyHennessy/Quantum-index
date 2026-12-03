# Replace the exponential local cost of a true Wilson plaquette anchor with a polynomial

**December 1. Actual isotropic compact SU(2) vacuum at finite ordinary spatial regulators first.** This strengthens the [volume-uniform positive Gram estimate](2026-12-01-volume-uniform-local-vacuum-plaquette-anchor.md), replacing its exp(−68β) penalty at one lattice step by (1+β)⁻¹⁰. It still does not give a cutoff-stable signal at a fixed positive physical delay.

## Ground equation provides a one-sided curvature inequality

Keep the four marked face links x, and integrate the remaining spatial links with the same positive Gaussian feature of the outside kinetic kernel. For fixed auxiliary bank ξ denote the resulting positive function of x by z_ξ(x). The actual ground equation of the previous note, (MΩ=M²K(MΩ)/Lambda), represents z_ξ as a positive mixture of exponentials in x. Each exponent contains the full spatial action βΣ Re U_p at fixed outside links and one temporal term β x_e·Y_e for each marked link. The remaining factors, integration weights, and outside features are positive and independent of the varied x.

Along a product of quaternion geodesics, a spatial face trace has second derivative in absolute value at most (Σ_(e∈p)|V_e|)²≤4Σ_(e∈p)|V_e|². A spatial link belongs to at most four spatial faces; its temporal linear term costs at most β|V_e|². Thus each exponent has second derivative ≥−17β||V||² along such a geodesic. A log positive mixture preserves this lower bound: the second logarithmic derivative adds a nonnegative variance of first derivatives to the mean of the second derivatives. This uses finite graph differentiability in the marked variables and all actual spatial terms.

Put (r=c_0/sqrt{1+eta}) with c₀ sufficiently small and fixed. A geodesic ball of radius r about a maximizer of z_ξ then has density at least (c_1sup z_ξ) throughout, since the initial gradient vanishes. In the product (S³)⁴ its Haar mass is ≥c₂ r¹². Consequently

    (∫z_ξ)² / ∫z_ξ² ≥ (∫z_ξ)/sup z_ξ ≥ c₃ r¹².

No comparison to an extensive or worst-case field amplitude is used.

## Local character variation even at a critical plaquette

On a single marked-link fiber at fixed other three, F is twice a quaternion-linear function with unit coefficient. At any fiber point x choose the tangent hemisphere whose directions have nonnegative derivative of log z_ξ. Its geodesic image out to radius r has density ≥c₄ z_ξ(x) by the same lower log-curvature bound. If the gradient vanishes take any hemisphere. For tangent u in that unit half-ball, and any real constant a, write the expansion

    F(exp_x(r u))−a
      = (2A−a)+2r B·u−r² A|u|²+O(r³ |B| + r⁴ |A|),
    A²+|B|²=1.

The polynomial Gram for {1,u₁,u₂,u₃,|u|²} on a unit half-ball is strictly positive definite, uniformly by rotations. Haar in these coordinates has a uniformly comparable Jacobian for small r. Thus the squared integral normalized by the full ball volume is at least c₅ r⁴ on the hemisphere, after absorbing the error at small c₀. This includes A≈±1, where the first derivative of F alone would give no bound.

Integrate this one-fiber estimate over all base points with density z_ξ(x), using z_ξ(y)≥c₄ z_ξ(x) on the selected half of the ball. Although the selected hemisphere may vary with x, the **full** ball kernel is symmetric and probability-normalized, so the resulting double integral is bounded above by the one-fiber integral of z_ξ(y)(F(y)−a)² (up to the common constant). Integrate the other three marked links. This gives

    ∫(F−a)² z_ξ ≥ c₆ r⁴ ∫z_ξ

for every constant a. In particular use the z_ξ-weighted mean a_ξ, so the vacuum-centered source tested against F−a_ξ has precisely this overlap.

## New lower bound and scale

Insert the new overlap into the same two-mode positive kinetic witness from the previous note, then square and use the norm ratio above. The factors r⁸ and r¹² give

    C_vac(1) ≥ c r₁(β)⁴ (1+β)⁻¹⁰,

uniformly in spatial volume and β>0, with an absolute positive constant, where r₁=I₂/I₁. The estimate also transfers to the same symmetric open one-step source; in the b=0 case the input weight is just M² and has the simpler spatial log-curvature bound. This is not an estimate of the difference between stationary and open sources.

Using spectral Jensen as before, a lower bound survives for any n. If β is logarithmic in 1/a and n grows strictly slower than log(1/a)/log log(1/a), the explicit lower bound loses only exp[−o(log(1/a))]. This is a growing number of **microscopic** steps, not fixed physical time (n a). At fixed physical delay the Jensen iteration is still much too costly. It also says nothing about a physical spacetime smeared normalization or upper decay.

The [exact rational hemisphere fixture](2026-12-01-polynomial-local-anchor-hemisphere-fixtures.mjs) checks the relevant Gram block and spatial incidence constant; separate internal review verified the geodesic comparison, hemisphere Fubini, source centering and exponents. **Next:** use source-specific propagating features or a genuinely physical-time window rather than iterating a one-lattice-step Jensen lower bound. No continuum mass gap.
