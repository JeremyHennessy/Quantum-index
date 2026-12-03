# Exact shell gauge reduction, and a Wilson test against retaining only individual cycle magnitudes

**Scope:** an exact sufficient gauge reduction of the separator for invariant marks, and a compact finite-box counterexample to a further pointwise simplification. Not a prevalence or mixing theorem for the actual continuous quotient.

## What can be dropped from the thick quotient shell for free

In the [averaged block-TV result](./2026-12-01-quotient-shell-approximate-markov.md), let F and G be gauge-invariant marks supported on the inner side plus the shell, and the exterior side plus the shell, respectively. The conditional individual and joint laws given Q_S are invariant under site-gauge transformations of Q_S. Indeed acting on all links by any prescribed shell vertex gauge, extending it arbitrarily to other sites, preserves the full Wilson measure and F,G. These conditional laws can be represented by orbit-invariant versions (average a kernel over the compact site gauge group). Thus conditioning on the shell orbit yields the same conditional laws for such marks, and the earlier TV error carries over by data processing.

In each connected shell graph choose a spanning tree and gauge its links to identity, leaving one common vertex gauge. The complete exact statistic is the tuple of rooted fundamental cycle SO(3) holonomies modulo simultaneous conjugacy, one tuple per connected component. Its raw number of cycle slots is E−V+c with c graph components; this is not a bounded-dimensional state for a growing shell. Gauge transport along tree links is therefore removable, but replacing the joint tuple by conjugacy classes of the individual holonomies is a further restriction.

## A finite true compact test: losing axes changes a conditional scalar

Take the six-plaquette star in four dimensions around one active directed link X, with free center signs outside X in this finite patch. The six exterior return paths B_i, from start to end, have three links each and are edge-/internally vertex-disjoint. A boundary spanning tree using one whole reference path and two links on each other path makes B_i B_ref⁻¹ the five fundamental cycles. Choose lifts with four B_i=I including B_ref, and two B_i=exp(θ u_i) for unit imaginary generators. The magnitudes or SO(3) conjugacy classes of **all five individual cycle holonomies** are unchanged when u₁,u₂ go from parallel to orthogonal.

Condition only on the quotient links of the boundary paths, not their SU(2) lifts. The Haar prior of their six path signs is independent fair (each contains a distinct link), and X still integrates over SU(2). The exact conditional partition is proportional to

    Σ_{δ∈{±1}⁶} Z(β|Σ δ_i B_i|),

where Z(κ) is the unit-quaternion spherical integral of exp(κx), x an axis coordinate. The conditional expected six-face action at scale β is then the weighted average over those sign choices of 6β−κm(κ), m=(log Z)′. This follows directly by conditioning and integrating the actual Wilson factors of the patch. This is not a torus subbox with pinned outer lifts.

For θ=c/√β (fixed c>0), the all-plus/all-minus sums have norm r→6. Any other signed sum has norm at most 4+O(θ), by comparison with identity and the integer sign sum. Their total weight relative to the aligned sums is O(poly(β) exp(−c₀β)) for a fixed c₀>0, using the spherical polar integral (or its elementary Laplace lower bound). The factor from each action mark is at most 12β. For the aligned sums the two experiments have

    r_parallel²   = (4+2cosθ)²+4sin²θ,
    r_orthogonal² = (4+2cosθ)²+2sin²θ.

Thus β(r_parallel−r_orthogonal)→c²/6. Also κ(1−m(κ))→3/2 in either experiment. The difference of the two **actual conditional quotient** scalar expectations tends to −c²/6, not zero. All boundary loop angles used here tend to zero. A single pair-cycle observable such as the relative rotation of B₁B₂⁻¹ distinguishes the two cases; the independent magnitudes do not. This is a counterexample to a uniform conditional sufficiency shortcut for this statistic in a legitimate Wilson patch, not a lower bound on an averaged error in the actual periodic continuum trajectory.

## Verification and next task

Summed all 64 sign choices and integrated 2,048 midpoints on the spherical polar angle separately for β=8,32,128,512 at c=1. The parallel-minus-orthogonal mean was −.162334, −.165582, −.166395, −.166599, respectively, against the analytic limit −1/6. No Wilson torus sample or probability was estimated.

The separator retains genuine continuous relative orientation, rather than merely the per-loop curvature magnitudes. A next estimate must either preserve appropriate joint loop products or show their actual conditional influence is small after averaging, rather than assume independent trace magnitudes suffice. Exact forest gauge reduction alone supplies neither scale contraction nor a spectral conclusion.