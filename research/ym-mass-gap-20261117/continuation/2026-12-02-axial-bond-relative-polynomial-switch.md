# Actual bond-best selector: a relative one-link shell in the axial branch

2026-12-02 UTC. This bounds bond mode switches for the prescribed forced axial frames, not for nonlinear minimizing frames and not after conditioning on eligibility. The crucial cancellation is at the level of the **margin measured in its own size**, so an exterior that makes a link almost silent does not force an inverse small-coefficient loss.

## Degree comes from the exact connector

In the pinned [connector](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L34-L45), fix both endpoint axial tags in advance on an embedded nonwrapping bond footprint. The actual fallback frame uses the raw axial path multiplied on the left by the inverse axial center. The resulting two center factors on the connector are independent of the offset. They can depend on the trial link and still multiply the entire mean on the left and right by units; its norm is unchanged. For the purpose of the selector, use the raw connector word: root-to-offset axial tree transport, straight fine segment of the coarse bond, and reversed far root-to-offset axial tree transport.

Given every fine link except one x, each of these three paths uses the selected edge at most once, including opposite orientations. Thus every quaternion coordinate of every raw connector is polynomial of degree at most three in the four real coordinates of x (inverse is linear conjugation on S³). Fixed native offset weights are nonnegative and sum to one. For the [actual cost/cut](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L157-L175) in SU(2), min cost is 1−|m| with m=Σ wY. For a verified interior predictor cutoff 0<c<1 the strict best rule is the strict positivity of
$$
g(x)=|m(x)|^2-(1-c)^2 .
$$
The restricted polynomial has degree ≤6. Threshold and constant cases are not excluded by assertion. If g is constant, including identically zero, changing this link does not change eligibility. This may include nearly all of the apparent path dependence when an entire common link factor cancels out of the norm.

## The relative shell has no absolute nondegeneracy requirement

For any restricted polynomial g of degree ≤6, C¹ norm and sup norm are equivalent on this fixed-dimensional space. In spherical chord distance this gives |g(x)−g(y)|≤C ||g||∞ |x−y| (geodesic length is at most π/2 times chord). If g is nonconstant and clipping at distance δ changes the branch, |g(x)|≤C δ ||g||∞ for the old x. This is a relative shell, not a bound with a denominator depending on the exterior curvature.

Cover S³ by two closed stereographic unit balls. Clearing (1+|z|²)^6 gives a polynomial numerator of degree ≤12. Each chart norm is bounded from below by a fixed multiple of ||g||∞: restriction to an open chart is injective on this real-analytic finite-dimensional space, hence its sup defines an equivalent norm; clearing the positive bounded denominator preserves this comparability. Apply [multivariate Remez](https://www.mathnet.ru/eng/im2251) separately on the two chart balls, with Haar density bounded. The Haar probability of |g(x)|≤C δ ||g||∞ is ≤min(1,C' δ^(1/12)) (zero-degree numerator is treated by its positive constant or by enlarging C'). Uniformity is in the whole exterior, patch geometry and the verified interior cutoff. It is not the probability of a fixed absolute shell for an almost constant bond.

For a single fresh SU(2) noise draw conditional on any earlier predictor, replace the multiplier by identity when its chord exceeds u. Its old link is a Haar isometry of that draw. On the dyadic band r∈(2^j u,2^(j+1)u] the proper density restriction relative to Haar is bounded by C(1+λ)^(3/2) exp(−λ4^j u²/2). The event may use this same multiplier; do not treat it as independent of the shell. Multiply by the Haar relative shell with δ=2^(j+1)u and sum. For λu²≥1 the conditional one-link switch probability at the marked clip step is at most
$$
\min\{p_{\rm clip},,C(1+λ)^{3/2} u^{1/12} e^{-λu^2/2}\},
$$
or zero if g is constant. Here p_clip is the exact one-link marginal clip probability. The full tail exponent is preserved, not an asymptotically smaller-than-clip prefactor at fixed u.

A deterministic sequential clipping can treat every relevant link using its **still raw** draw at the moment of its replacement. Given the other old draws and earlier input, any already clipped links are fixed, even if their unconditional law is atomic. Summing the one-step indicators bounds the total switch; a constant conditional bond polynomial contributes zero at its step. Precisely as for the protected axial witness, a genuine measured influence can multiply the conditional bound when exterior measurable, or use conditional Hölder otherwise, with a required independent control on its conditional norm. For the fundamental conditional mean, the mode jump on the same connector family is at most c, so the switch term can be charged at c per indicator; the continuous variation of m has to be bounded separately.

## Where this applies in the native hierarchy

This is the calculation on a prescribed tag pair, forcing axial formulas on all raw draws for the proof. If both native arms actually use the same axial tags, one may restrict to that event **after** the bound, or average a sum over predetermined tags with proved density bounds. Do not condition on the fact that selected tags were eligible and then reuse the unconditioned link density. A coupled tag-law comparison, mode changes involving a minimizing frame, chosen cutoff compatibility, relative source response, accumulated coherent error and arbitrary-depth physical limits all remain distinct requirements. The result comes from compact local selector structure, not distance decay; it cannot discard a neutral singlet or defeat Maxwell and the hidden low-energy/perimeter/rare-relative-error controls.

Independent internal review confirmed the actual source geometry, gauge invariance, constant-case treatment and uniform relative shell. Arithmetic cross-checks sampled 8,820 quaternion words along 180 circles with maximum gauge-invariance discrepancy 1.34e−15 and no resolved harmonics above degree six (maximum residual 1.15e−15). No formal verification or literature-priority claim.
