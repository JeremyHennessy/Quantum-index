# Original Wilson suppression of coherent tubes defined only by plaquette angles

December 8 UTC · Track A C/D1. The [nonflat negative band](2026-12-08-compact-wilson-nonflat-negative-band.md) is a statement about field configurations, not probabilities. This note charges a gauge-invariant, unfitted common-curvature-angle tube around **all** constant link tuples at once in the actual compact law. Unlike the [transported recurrence bound](2026-12-05-wilson-coherent-recurrence-source-tubes.md), neither connector-by-connector recurrence nor a small group-valued target ball is required: the axes of every tested plaquette may vary arbitrarily. The tube still constrains thermal fluctuations of the angles, and is not the entire unstable sector.

## Uniform small-width shell probability at every angle

The full four-dimensional periodic SU(2) Wilson law has `exp(−β Σ_p(1−Re U_p))`, N≥3, β≥1. Fix a positive direction-1 link, condition on all others, and form the actual 12 plaquette at this link's basepoint. Given the complement this plaquette is a Haar isometry of the free link. Its density relative to Haar is therefore proportional to exp(κ a·u) on S³ for some a∈S³, 0≤κ≤6β, by the six-staple formula (the underlying heat bath is classical; [Kennedy and Pendleton](https://doi.org/10.1016/0370-2693(85)91632-6)).

Let r=arccos Re u, A=arccos Re a, and write the imaginary directions on S². After integrating over the imaginary direction, the **exact** r-density relative to dr is
```
sin²r × exp[−κ(1−cos(r−A))] × (1−exp(−2b))/(2b) / Zκ,
b=κ sin r sin A,
Zκ=∫₀^π sin²v exp[−κ(1−cos v)]dv.
```
The factor at b=0 is one. This follows from the uniform cosine between a fixed axis and a uniform direction on S², which is uniform on [−1,1], and is independent of the unused class angles. Integrating over v≤1/√(1+κ) gives Zκ≥c(1+κ)^(-3/2). For κ≥1, when sin A≥(sin r)/2, the numerator is at most 1/κ by the bound (1−exp(−2b))/(2b)≤min(1,1/(2b)). Otherwise sin r≤2|r−A| by Lipschitz continuity, and the numerator is at most 4|r−A|² exp(−2κ(r−A)²/π²)≤C/κ. For κ≤1 the numerator is at most one. Therefore the angle density is bounded everywhere by C√(1+κ)≤C′√β, including near both central elements, independently of the conditioned exterior or shell center. An interval of length h/√β has probability at most C′h.

## All amplitudes and axes at once

Take direction-1 target links at arbitrary x₁, with x₂,x₃,x₄ all in {0,2,…,2floor(N/2)−2}. No plaquette contains two of these links, including across periodic seams. There are M=N floor(N/2)^3≥N^4/27 targets. After conditioning on all other links, all target variables are independent in exactly the full Wilson measure and the corresponding marked plaquette angles depend individually on their target. Partition the chosen targets into B nonempty predetermined blocks. Consider the event E that within each block **some** common angle fits all marked angles to within δ/√β, with unknown center allowed to change between blocks. In each block reveal one target angle, choosing its index beforehand. If E occurs, each remaining angle is within 2δ/√β of its revealed anchor. The same uniform interval bound and conditional product law yield, for all exterior configurations for which the conditional law is defined,
```
Pβ(E | outside target links) ≤ p^(M−B),  p=min(1,4C′δ).
```
No union bound over the unknown angles or choice of gauge is necessary. For a single block, the event includes every field whose 12 class angle stays within δ/√β of the constant-tuple angle, even if the imaginary axes are entirely different at every site. Every product-bi-invariant link tube around *any gauge transform* of *any constant tuple* of radius δ/(4√β) lies inside this event by the four-edge triangle inequality and conjugacy invariance. It also permits patchwise fitted angles with predetermined blocks, paying one anchor per block. A separately fitted block partition is not covered without accounting for its complexity.

For full-regulator signed factors F,G (already in the intended physical normalization), Hölder gives
```
|Eβ[F G 1_E]| ≤ ||F||₄ ||G||₄ p^((M−B)/2).
```
In particular polynomial normalization of bounded lattice factors is paid beyond all mesh powers for N comparable to inverse mesh and M−B≥cN⁴. For centered factors use the corresponding centered norms. This is an **absolute bound on the source-weighted integral**, not a relative error against a source signal whose magnitude is unknown. It is not a derivation of renormalized uniform norms for an unbounded continuum trace. It also does not replace an exterior covariance estimate outside E.

## Decision and limits

This is stronger than fixed-frame smooth suppression for the named negative-band backgrounds because it recognizes a broader gauge-invariant tube at thermal angular scale and is uniform even when the common plaquette angle is nonzero. It does not use the negative eigenvalue to claim that the configuration is improbable; the estimate instead charges the suppression of thermal spread. This phenomenon can occur in free systems too and does not imply a gap. In particular, an unstable *collective* component superposed with ordinary thermal roughness may evade every such matching-event bound. The missing step is to bound the source-weighted Hessian defect in the **rough exterior**, without conditioning on its disappearance; a larger prefactor or tighter count of tube centers will not pay this.

Verification: positive one-dimensional angular formula and analytic density envelope, explicit periodic incidence plus 4,284 incidence checks and 133,128 independent angular-density quadratures/grid evaluations (not proof of the envelope). No change in manuscript readiness, native inverse trace moment, or physical threshold.
