# The fixed-color unstable direction does not survive site-gauge averaging

**Scope:** a true-law directional diagnostic, not the probability of a field-adapted negative curvature direction. Follows the [small-angle horizontal counterexample](./2026-12-01-low-momentum-quotient-instability.md) and the [exact quotient Hessian](./2026-12-01-actual-quotient-effective-hessian.md).

Use product SO(3) geodesics Q_e exp(t v_e), with deterministic Lie-algebra vectors v_e, and normalize Σ_e |v_e|²=1. At each head vertex assume that the nonzero vectors of its incoming edges are pairwise orthogonal. This includes the two colors i,j used in the horizontal example, with arbitrary deterministic spatial amplitudes in each direction. Write H_v(Q)=Hess K(Q)[v,v] for the log-density Hessian and Hbar_v(Q)=E_g[H_v(g·Q)] for independent uniform site gauges g. Work first with this averaged quantity, which is gauge-invariant.

Right-coordinate directions at an edge transform by the adjoint rotation at its **head** under site gauge change. In the Hessian pairing, cross terms between distinct heads vanish under the independent rotations. Between two different edges with the same head the averaged matrix is a scalar times the dot product, so the assumed color orthogonality kills those terms. Indeed averaging any bilinear matrix under a common adjoint rotation leaves only its trace divided by three. This is equivariance of the Hessian under the site isometries, not a condition of independence of Wilson links.

## Actual local decomposition and prevalence

For a single link and unit direction, second differentiation of its linear quaternion trace gives ∂_e² t_p=−t_p on the six incident faces. The direct term in the exact quotient Hessian is therefore −βΣ_{p∋e} E[w_p|Q], for physical trace w_p. The remaining term is β² times the conditional variance of the trace score at that link. Subtract its deterministic value with all incident physical trace signs positive. Each resulting term has absolute value at most 2I_p, so the conditional score variance is bounded by 24Σ_{p∋e} E[I_p|Q], independent of the direction. Thus exactly

    Hbar_v(Q) = −6β + R_v(Q),
    0 ≤ R_v(Q) ≤
       β Σ_e |v_e|² Σ_{p∋e} E[1−w_p|Q]
       + 24β² Σ_e |v_e|² Σ_{p∋e} E[I_p|Q].

Nonnegativity uses w_p≤1 and the positive conditional variance. By the actual plaquette energy bound and the fixed-threshold one-cube estimate, E R_v≤C log(2+β)+Cβ²q_β, where q_β≤Cβ⁶ exp(−cβ) for large β. Hence uniformly in volume,

    P(Hbar_v≥0) ≤ C log(2+β)/β + C β q_β.

This is a statement about the prevalence of a sign of the **orbit average**, not the prevalence of an unstable direction at a random field. It does not compare max_v H_v before and after the gauge average.

## Gauge-invariant source weighting

For any real gauge-invariant F in L⁴, the expectation of F²H_v equals that of F²Hbar_v, by site-gauge invariance. The same decomposition, conditional expectation contraction and Cauchy–Schwarz give

    E[F² H_v] ≤ −6β ||F||₂²
          + C[log(2+β)+β² sqrt(q_β)] ||F||₄².

Here the L² plaquette defect bound follows by integrating [the dyadic periodic Wilson one-cube bound](https://hexagonmath.org/pdf/2610.00341v6#page=77), and ||E[I_p|Q]||₂≤sqrt(P(I_p=1)). At fixed normalized L⁴/L² ratio, the expectation is negative of order β at large β, even though earlier tailored smooth backgrounds admit positive log-density Hessian. Fixed generators at the chosen smooth background were horizontal, but they need not stay horizontal or follow the same curvature directions over typical gauge orbits. If v=v(Q) is chosen adaptively and transformed with Q, the same averaging no longer removes mixed terms, and this argument gives no control. A gauge-fixed test may also fail the assumption on F.

Independent arithmetic checked all 576 entries from averaging 64 real matrices over the 24 proper signed axis permutations against (trace/3)I; this verifies the rotation cancellation on a finite exact subgroup. Analytic equivariance and actual marginal moments provide the stated bounds.

**Decision:** a fixed laboratory-color prevalence test cannot measure the physical severity of the instability. The next test needs a covariantly chosen direction, or should move directly to a gauge-invariant blocked observable. The local averaged size calculation is not a spectral estimate, and nothing here controls separated quotient correlations.