# Whole-slice flow instabilities are negligible; local seeds require a trajectory estimate

30 November 2026. Follow-up to the [spatial-flow stationary center obstruction](TEMPORAL-SLAB-SOURCE-IDENTITY-20261130.md). This compares two different large-field events under the actual isotropic SU(2) Wilson measure, not under the flow-pushed measure. Use half-trace Wilson action in the probability weight, as in the previous notes, but the full-trace spatial gradient flow in v6.

## Whole-slice coherence can pay even an exponential derivative factor
Let L=2^m≥8 and fix a time slice t. Let E_t mean every spatial plaquette on that slice has angle ≥π/2. This includes the coherent stationary example and an angle-neighborhood of it, but is larger than either. Take all L³ forward closed unit spacetime cubes with time coordinate t at their base. Every such cube has a spatial bottom face from the slice; E_t forces a bad face in each cube at the threshold ρ=1 of [v6 Theorem 140](https://hexagonmath.org/pdf/2610.00341v6#page=77) (angle π/2 is well above that threshold). Chessboard at the actual coupling therefore gives
```
P(E_t) ≤ exp{−L³[β/16−6(logβ+C0)]}
```
when the bracket is positive. This is also valid with translations of the witness and a prefactor L for the union of all time slices. For large enough β the bracket is ≥β/32. Along fixed nonzero physical volume on this torus family (L comparable to a^−1) and β comparable to log(1/a), even multiplication by a^−M exp(C τ/a²) for any fixed M,C,τ cannot prevent the bound from tending to zero. Its dominant negative exponent is of order a^−3 log(1/a). Thus the explicit whole-slice center obstruction does not itself invalidate a probability-weighted physical-flow argument. This conclusion only uses the support and the proposed size of the multiplier; it does not assume or prove a weighted derivative estimate on its complement.

## Local unstable curvature has at least power-law probability
Pick one spatial edge e. A spatial slice has four spatial plaquettes incident to e. Let B_e require that their four angles θ_p are all ≥π−ε, for fixed 0<ε<π/2. Their union contains the selected link plus twelve other spatial links. Fix the selected link in a cap of angular radius δ about −I and the other twelve in caps of radius δ about I, with δ<ε/4. The four plaquette products then have distance at most 4δ to −I by the bi-invariant triangle inequality. This product of caps is a subset of the gauge-invariant B_e. Although the caps use a chosen gauge, they furnish a valid lower probability bound without gauge fixing.

Uniformly in the links outside those thirteen variables, the conditional Wilson density there is product Haar times exp(−β S_touch)/Z_cond. The action terms that depend on these variables are nonnegative, each ≤2, with at most six per variable, and Z_cond≤1 under normalized Haar. Thus
```
P(B_e | outside those 13 links) ≥ [Haar(cap_δ)]^13 exp(−156β).
```
A direct incidence enumeration on L=8 finds 58 touched faces (and 13 links), but the bound uses the simpler universally valid ceiling 78. The matching one-face chessboard bound for B_e is ≤exp(−cβ) at sufficiently large β. Hence along β comparable to log(1/a) this local negative-curvature event costs only powers of a (with very nonsharp exponents), not exp(−c/a²).

To check that this is truly a local instability, vary only e through a unit-speed geodesic U_e(s)=exp(sX)U_e for a unit imaginary quaternion X. Each incident plaquette trace has second derivative minus its initial trace (cyclic conjugations and reversed orientation cause no change). The second variation of the spatial full-trace energy equals 2 Σ_(p incident spatially) cos θ_p ≤−8 cos ε on B_e. With all other links held at their initial values *only for the tangent variation*, the derivative of the actual coupled gradient flow has initial squared-norm growth at least 16 cos ε on this tangent: for the evolving tangent v, d||v||²/ds=−2 Hess S_sp(v,v). This is not a single-link dynamics assumption. It says nothing about retaining this growth rate as the entire configuration follows the flow.

## What the probability comparison establishes
The static estimate is sufficient for a whole rough slice even against exp(C τ/a²), but it cannot justify multiplying such a worst-case factor by a *fixed local* negative-curvature indicator. Indeed its probability lower bound ensures the hypothetical product exp(C τ/a²) P(B_e) diverges on the running trajectory. This is not a lower bound on an actual flow derivative throughout physical time: long amplification requires persistence and propagation, not merely an initially negative Hessian.

**Next bounded test:** use a trajectory-dependent curvature bound for a specific perturbation and control its weighted time in unstable sites (or use an exact finite source comparison avoiding differentiating the full flow). The stationary whole-slice counterexample and instantaneous local seeds must not be conflated. These results do not settle the physically normalized stress-trace correlation or the mass gap.
