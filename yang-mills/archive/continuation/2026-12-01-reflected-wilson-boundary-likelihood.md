# Boundary likelihood, not whole-history overlap, measures the reflected Wilson response

**December 1.** Exact identities for the actual stationary reversible positive Wilson transfer at fixed spatial regulator first. Use them to obtain a separated anchor without requiring the full configuration laws to overlap under a dense tilt. The calculation does not yet furnish a uniform lower anchor.

## The cut and the normalized response

Let B be the complete gluing time slice of the ordinary stationary transfer. Past and future are conditionally independent given B. For gauge-invariant sources one can work on the complete physical gauge quotient, or its compatible raw slice lift. A partial slice, or a periodic thermal trace for which the wrap has not been separated, does not justify this construction. If temporal links are used in F, regard F as a true augmented half-history observable entirely above the cut, with no unassigned stochastic link straddling the cut. A spatial plaquette packet at positive time is a direct case. Write θF for reflection, and take F bounded at each finite regulator.

Define m_t(B)=E[e^(tF)|B], Z_t=E[e^(tF)], and A_t(B)=m_t(B)/Z_t. A_t is the density of the tilted **boundary** marginal relative to its unperturbed law π. Conditional independence and reversibility give

    R(t,s)=E[e^(tF+sθF)]/(Z_t Z_s)−1
          =⟨A_t−1,A_s−1⟩_(L²(π)).

In particular R(t,t)≥0 is the χ² divergence of the boundary marginal, not that of the full tilted Gibbs law. At zero,

    ∂_t∂_s R(0,0)=||E[F|B]−EF||²_(L²(π))=Cov(F,θF).

Thus it is the separated physical norm for a positive-time source, at twice the time delay for a single time-slice packet. Unlike coincident variance, it can vanish even as the full-law likelihood sensitivity diverges. The identity uses the ordinary vacuum transfer structure ([Lüscher](https://bib-pubdb1.desy.de/record/396349)), not a Gaussian approximation.

## A finite-tilt error controlled on the boundary

Use P_t for the one-sided tilted law and π_t for its boundary marginal. Let S_t(B)=E_t[F|B]−E_tF, I_t=E_(π_t)S_t², V_t(B)=Var_t(F|B), and take all derivatives with respect to t. Exact differentiation and the law of total variance give

    A_t' = A_t S_t,
    A_t'' = A_t [S_t²−I_t+V_t(B)−E_(π_t)V_t(B)],
    ||∂_t sqrt(A_t)||_(L²(π)) = (1/2) sqrt(I_t).

The square-root boundary distance is bounded by the integral of this last speed. Also

    |sqrt(R(t,t))/|t|−sqrt(Cov(F,θF))|
       ≤ (|t|/2) sup_(u between 0 and t) ||A_u''||_(L²(π)).

This follows by the integral Taylor remainder and the reverse triangle inequality. The second derivative needs fluctuations of the conditional variance, not its large constant contact contribution. This gives a reproducible way to audit a near-zero reflected pressure measurement, if the displayed boundary error can be paid in physical units.

For a balanced star packet F within the positive half and away from B, take its full complement E of all selected star links, so B⊂E. At zero tilt put M=E[F|E]. Conditional variance decomposition gives V_0(B)=Var(M|B)+E[Σ w_e² V(βr_e)|B]. By [radial mixed-cumulant compensation](2026-12-01-wilson-star-mixed-cumulant-compensation.md), the last term after centering equals −(48β²)⁻¹ times the centered boundary regression of Σ w_e² M_e, up to O(β⁻³ Σw_e²) in L². Conditional projection contracts that error. The leading constant Gamma variance is exactly absent from A_0''. This does not bound the surviving Var(M|B), the nonlinear terms at nonzero tilt, or any uniform source normalization. It also does not infer that π_t and π are close from independence of the microscopic innovations; the boundary can still move.

[Conditional fixture](2026-12-01-reflected-boundary-likelihood-fixtures.mjs) verifies finite differences, square-root Fisher speed, and short-tilt anchor extraction on synthetic probabilities. Separate internal review checked the cut, reflection and Fisher identities. **Next measurable target:** bound or obtain the actual projected reflected pressure with controlled source units along a refining, genuinely 3D spatial sequence. This is compatible with the [whole-law tilt no-go](2026-12-01-wilson-source-tilt-overlap-obstruction.md) and the Maxwell control still has a positive boundary anchor but no gap. No Wilson physical decay or lower anchor is supplied.
