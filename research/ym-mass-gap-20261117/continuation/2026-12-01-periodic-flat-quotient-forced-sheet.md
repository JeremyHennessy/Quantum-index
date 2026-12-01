# A flat quotient can force a mobile center sheet on a periodic Wilson torus

**Purpose:** test where the [smooth free-box conditional clustering](./2026-12-01-smooth-quotient-center-clustering.md) first fails under global constraints. The [periodic center constraint](https://arxiv.org/abs/hep-lat/0009010) is standard. The calculations below concern an explicit frozen quotient and then the actual Wilson probability of a restricted global sector. They do not treat the continuous quotient covariance.

## Actual compact flat exterior, nontrivial sign class

Take a rectangular periodic four-dimensional lattice with all side lengths at least two. In one SU(2) lift assign the quaternion i to forward 0-edges on the last 0-slice, j to forward 1-edges on the last 1-slice, and identity everywhere else. Every quotient plaquette is identity, since the images of i and j commute in SO(3). In the lift, the only negative faces are the 01 faces with starting coordinates x₀=L₀−1, x₁=L₁−1; their commutator is i j i⁻¹ j⁻¹=−1. Thus a perfectly smooth quotient can give only physical sign patterns z in the affine class η+d C¹, with nontrivial flux across every 01 coordinate torus. Here r_p=1 everywhere. The conditional Gibbs law on this finite fiber is unambiguous as the exact center-lift kernel, even though a particular quotient field has measure zero.

Each 01 plane at fixed (x₂,x₃) contains an odd number of negative 01 faces. Therefore every compatible sign pattern costs at least A=L₂L₃ negative faces. At equality there is exactly one negative 01 face per transverse site and no negative faces of other orientations. The cube closures in directions 012 and 013 force the chosen coordinates (x₀,x₁) to coincide across neighboring transverse sites. Conversely each constant choice is a translated sheet in the same class, since translation preserves the six cohomology fluxes. These are exactly L₀L₁ minimizers. As β→∞ with the torus fixed, the conditional sign law converges to their uniform distribution.

For two distinct 01 faces with the same coordinates (x₀,x₁) but arbitrary transverse displacement,

    lim_{β→∞} Cov(I_p,I_q | flat twisted quotient)
       = (1/(L₀L₁)) (1−1/(L₀L₁)) > 0.

There is also an all-β occupancy lower bound E I_p≥1/(L₀L₁), by translation symmetry of the conditional sign law and the plane parity. Neither statement contradicts the free open-box theorem. At fixed finite β and lengths the covariance is continuous under sufficiently small perturbations of the quotient in this lift chart: the sign class stays fixed and the finite weights are continuous in each r_p. Thus a strict failure of the free-box bound at high enough β is not an isolated choice of a probability-zero conditioning value. This is not a claim about β and lengths growing together. The independent 2×2×2×2 ground-state stencil check enumerated 256 one-face-per-transverse-site choices, finding exactly four satisfying cube closure.

## Restricted actual-law rarity of the smooth global obstruction

There is a way to charge such a **globally smooth** twisted quotient in the true Wilson measure without deleting its sheet. Suppose the regulator is a dyadic isotropic four-torus, and all quotient plaquettes are inside the positive-lift angle bound ρ<π/6. Then physical z is a cocycle by the cube argument. If its cohomology class is nonzero, at least one shared-cube connected negative component has nonzero class; each component is closed and their classes add. Nonzero flux in a pair of directions forces at least one negative face in every orthogonal transverse slice, so the component has size m≥L². For every specified connected candidate of size m, mark the lower-corner unit cube for each of its different oriented plaquettes. There are at least m/6 distinct marked cubes. If all those faces are physically negative, these cubes are bad at a fixed small chord threshold; this uses the actual plaquette holonomy, not its quotient representative.

By [Bhattacharjee et al., Theorem 140 v6](https://hexagonmath.org/pdf/2610.00341v6), let q_β≤min(1,Cβ⁶exp(−cβ)) be the joint bad-cube base at that threshold, so k prescribed distinct bad cubes cost at most q_β^k. Summing over a root choice and connected supports of each size, the actual probability of the globally smooth nontrivial-class event is bounded by

    6 L⁴ Σ_{m≥L²} 400^(m−1) q_β^(m/6).

For large β this has the form C L⁴ exp(−c′β L²). This is an unconditional bound on a joint event, **not** a ratio conditional on global smoothness. It covers the forced twisted sheet in the smooth case without improperly transferring pointwise free-box covariance. It does not handle nonsmooth quotients: there cubes may carry center parity sources, and negative components need not be closed.

## Decision

Retain the conditional smooth clustering and the explicit global counterexample; do not claim a pointwise extension through topology. For the actual measure the next smallest obstruction is the response of sign sheets forced by **local** parity sources when some quotient plaquettes are rough, or a continuous quotient estimate that avoids the sign chart. Even if those sheets can be controlled, exponential separation of the continuous quotient still requires a new argument. No continuum statement follows.