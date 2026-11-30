# A finite-temperature diagnostic for bad-boundary mass of the trace response

30 November 2026. After the [local flow buffer test](LOCAL-SPATIAL-FLOW-RESIDENCE-BUFFER-20261130.md), return to the [reflection-matched trace](2026-11-26-matched-wilson-trace-reflection.md) and its temporal separator. This note tests a route to weighted bad-boundary control that never differentiates spatial flow. It reaches a concrete finite-volume comparison and finds its thermodynamic obstruction.

Use the gauge-invariant positive Wilson transfer operator T in a finite periodic spatial box (infinite temporal extent for the stationary state). The kernel is obtained by [the exact temporal gauge integration](TEMPORAL-SLAB-SOURCE-IDENTITY-20261130.md), with half of the spatial action assigned at each endpoint, and is positive pointwise and symmetric. The transfer-positivity input is the usual [Lüscher construction](https://doi.org/10.1007/BF01614090); only even-time square kernels are used in the inequality below. Write λ_0 for the top eigenvalue, ψ_0>0 for its Haar-L²-normalized eigenfunction, μ(dv)=ψ_0(v)² dHaar(v), and ℙ for the vacuum-ground-state transform of T/λ_0. The finite-volume kernel is continuous on a compact configuration space, hence Hilbert–Schmidt; all even powers at time ≥2 are trace class. Gauge projection gives the same formulas with the gauge-averaged kernel acting on that sector, equivalently extended by zero off the invariant sector.

Let f be the exact centered conditional boundary source from a finite slab containing the matched trace packet in the stationary chain. In particular it need not be a function of the bare spatial plaquette alone. Alternatively start the test at a positive split where the reflected norm of the diffused packet is already available. Each extra time slice of separation propagates that vector by ℙ, using the exact spatial marginal. Here we do not identify the periodic two-cut geometry with the vacuum one-cut geometry or assert uniform replacement in the prescribed limit.

For integer u≥1, any such f with mean zero under μ, and a measurable set B of bad spatial configurations, Cauchy–Schwarz against μ gives
```
∫_B |(ℙ^u f)(x)|² μ(dx)
 ≤ ||f||_2² ∫_B [p_(2u)(x,x)−1] μ(dx)
 = ||f||_2² [Z_(2u)^vac ν_(2u)(B) − μ(B)] .
```
Here p_u is the reversible Markov density relative to μ, and Z_(2u)^vac=Tr[(T/λ_0)^(2u)]. For fixed x, p_u(x,·)−1 pairs identically with f and has squared norm p_(2u)(x,x)−1 by reversibility, normalization and the semigroup law. The ground-state factors cancel on the diagonal:
```
p_(2u)(x,x) μ(dx) = (T/λ_0)^(2u)(x,x) dHaar(x).
```
After normalizing its integral, ν_(2u) is exactly the one-slice spatial marginal of the finite-temperature periodic Wilson cylinder of length 2u, not the vacuum marginal. The equality follows by closing the chain of the exact slab kernels at the specified slice. It uses no quotient by a one-point mean selected at a different normalization.

This is an explicit weighted estimate: a sufficient bound for the bad component is a bound on the *thermal* marked partition function above, measured relative to the already normalized ||f||². It does not follow from a small value of μ(B). Nor does smallness relative to ||f||² alone control the ratio to ||ℙ^u f||². Those are separate conditions if the intended aim is a per-step contraction of the remaining signal.

## Exact obstruction to treating the global diagonal as local

Consider a reversible two-state chain with fair invariant distribution and normalized eigenvalues 1,λ with 0<λ<1. Add N independent copies of it as extra coordinates, unaffected by B and by f on the original chain. The actual left-hand side is unchanged. The diagonal of ℙ^(2u) on the added factors multiplies by (1+λ^(2u))^N. This is exact because each fair-chain diagonal density equals 1+λ^(2u). Thus the diagonal bound diverges exponentially in the number of spectator coordinates, even with a positive common spectral gap and no change in the local observable or bad event. For a nonempty B of probability b the factorized right-hand bracket is b[(1+λ^(2u))^(N+1)−1]. Vacuum subtraction does not cure it. The original left-hand side for f taking values ±1 is exactly b λ^(2u), independent of N.

**Result:** source transport plus the finite-box thermal bound identify a precise alternative to a raw rarity estimate, but an unlocalized heat trace comparison fails to be volume-uniform even in the decoupled test. Next test the same inequality after projecting onto a spatially restricted effective source space *with a verified tail bound*. Spatial localization is required; using the global diagonal or bare rare-event probability is not sufficient. This is not a calculation of the interacting trace decay rate.
