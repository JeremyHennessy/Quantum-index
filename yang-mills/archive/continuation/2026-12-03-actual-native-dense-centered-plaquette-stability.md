# A square-summed dense mark bound in the full Wilson law after conditional centering

December 3, 2026. The full original periodic Wilson transfer, not a deleted interface, admits a quadratic budget for dense plaquette perturbations **after centering each pivot mark by its true inactive conditional mean**. No sign symmetry of the ambient law is assumed. The centering is essential: the uncontrolled exterior means are not included in the bound.

## The compact conditional estimate

Use the nonaliasing compatible geometry of [actual packed middle-slice pivots](2026-12-03-actual-wilson-conditioned-slow-plaquette-gaussian.md). In each genuine two-step blank block use a declared conflict-free set of middle pivots; no original identifiable face includes two active pivots. Keep the endpoints, normals and inactive links fixed. The six incident prices at pivot j are h_l(U)=1−U·z_l, in its common quaternion chart. Write
```
S=Σ_l z_l,   R=6−|S|,   Z=Σ_l w_l z_l,   W=max_l |w_l|,
Y=β Σ_l w_l h_l(U),    μ=E[Y | inactive],    X=Y−μ.
```
Weights are arbitrary deterministic real numbers; they need not sum to zero. Conditional pivots are independent. Conditional centering is gauge invariant and retains the actual frozen geometry; it is not ordinary subtraction of an ambient expectation.

For real t with |t|W≤c, the tilted one-pivot law has field β(S−tZ). If R≤3, this field has norm b≥c'β. A compact sphere cap estimate gives Var(U_parallel)≤C/b² and E|U_perp|²≤C/b, uniformly for b≥c'β, β≥1. Indeed the k-th moment of 1−U_parallel is O(b^−k) for k=1,2 by the radial S³ integral with density proportional to sqrt(1−x²)exp(bx), after y=b(1−x). Rotational symmetry kills the cross covariance. Also |Z_perp(S)|≤C W sqrt(R) by Σ|z_l−S/|S||²=2R. The transverse bound persists under tilt because Z∧(S−tZ)=Z∧S and |S−tZ| is uniformly bounded below. Therefore
```
(d/dt)^2 log E exp(tX) = β² Var_t(U·Z) ≤ C W²(1+βR).
```
The log moment and first derivative vanish at zero, implying a quadratic bound after integration. On R>3 use |X|≤C W βR, with no concentration assumption. For complex z, the centered expansion and the elementary |exp(zx)−1−zx|≤exp(|z|x)+exp(−|z|x)−2 for real x imply that the complex error is bounded by the sum of the two real moment errors. Fix δ small enough for the native joint marked-action bound. The good estimate and the Taylor bound on the bad part together give, uniformly in the frozen geometry,
```
|E[exp(zX)|inactive]−1| ≤ C_δ |z|² W² exp(δ βR),       |z|W≤c_δ.
```
For the good region absorb (1+βR) and the small quadratic exponential into exp(δβR); on the bad region absorb (βR)² and a small linear exponential. There is no all-pivots-good event, no exceptional-field union loss, and no replacement of the original law by a Gaussian.

## Same-period operator allocation and full signed trace

Expand the product of the conditional moments on one blank block as a sum over subsets of pivots, with unchanged term T². Each subset J has error kernel dominated in absolute value by its true Wilson two-step kernel marked by exp(δ β Σ_(j∈J)R_j), times ∏_(j∈J) C_δ |z|² W_j². Every completion of the pivots obeys R_j = min_u Σ_l h_l(u) ≤ the sum of the six true face prices at that pivot. Faces are distinct by conflict-free packing; alternating even Schatten copies have distinct middle slices, with at most fixed reflection multiplicity in the admitted geometry. The [native fractional marked-action moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) on the **original period** N then bounds the relative S_(N/2) norm of this positive subset kernel by exp(C |J| [1+log(2+β)/N]). In particular the per-pivot factor is universal once N≥log(2+β), as on the qualified fixed-physical-cutoff tails. This uses even N/2 (require N divisible by four) and domination in the alternating (K*K) trace, not a general Schatten order principle. Summing all nonempty subsets gives
```
||K(z)−T²||_(S_(N/2)) / Z_N^(2/N)
     ≤ exp(C |z|² Σ_(j in block) W_j²)−1.
```
The unchanged term has normalized norm one. For multiple nonoverlapping compatible blank blocks telescope, allocating two true blank steps to every factor and leaving all original signed source windows and their pads intact. Write B=Σ_(all marked pivots over all blocks)W_j². Hölder on the original period gives a bound q_F q_G[exp(C|z|²B)−1] on the change in the complete signed numerator divided by the original Z_N, and [exp(C|z|²B)−1] on the relative partition change. These bound the corresponding normalized signed two-source difference by C q_F q_G |z|² B when |z|² B≤c; the complex denominator is nonzero there. No coincident norm or budgets in a modified ensemble are used. If connected centering across z is required, one-source estimates require their own compatible allocations.

Dense perturbations with max |z|W_j sufficiently small and |z|²B→0 are thus negligible for the complete signed pairing with uniformly bounded q_F,q_G. This is a genuine square rather than absolute sum budget on the initially full compact action; it extends beyond the special [deleted-interface parity comparison](2026-12-03-actual-wilson-interface-quadratic-mark-stability.md) in one direction while restricting perturbations differently. It is an additive error in the normalized signed observable, not an assertion of small relative error of a small physical correlator.

## What is still unproved

This compares the original law and a tilt by Σ(Y_j−μ_j), not by ΣY_j. The missing factor exp(zΣμ_j) is a function of the interacting exterior. It may contain coherent geometry even for zero-sum w, as the [exact exterior Gram/constant-action sign test](2026-12-03-actual-wilson-signed-pivot-gram.md) shows. No smallness or neutralization of that factor follows from the conditional norm bounds. In particular one cannot subtract μ_j and claim a deterministic full-action comparison, apply the bound to marks touching the source stencil, or infer any ambient covariance decay. The result is compatible with Gaussian massless comparators that have conditionally centred innovations. It does not close the first missing stress-trace moment or provide a physical threshold.

Internal independent review checked the wedge bound, complex centering, rare-shape pay and two-step signed allocation. The covariance-Hessian principle and radial cap estimate are classical; no priority claim.
