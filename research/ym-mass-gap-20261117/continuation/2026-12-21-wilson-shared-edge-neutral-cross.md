# The actual Wilson vacuum has a nonzero shared-edge neutral cross term

December 21 UTC · Track A / C–D1. Finite spatial torus, continuous Hamiltonian time, compact SU(2). This falsifies any coupling-independent exact cancellation or charged-star orthogonality claim for the original local magnetic representatives of the signed stress. It does not give a weak-bare or long-distance bound.

## Setup and exact connection to physical source

Use the standard [Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) in unit-round link conventions: H=aK+κW, K=−Δ, W=Σ_f(1−P_f), P_f=Re U_f. Let `t=κ/a`, drop the additive face constant, and put `H_t=K−tΣ P_f`, `G_t=H_t−E_t`. Use an ordinary cubic torus of side L≥5 (no wrapped length-four surface). For the unique positive normalized vacuum Ω_t, write ν_fg for the real cross spectral pairing of the centered vectors P_fΩ_t and P_gΩ_t with G_t. These are gauge invariant and lie in the true physical subspace. The complete unchanged signed rest source after removing the vacuum is exactly `(2κ/√V) Σ_f (P_f−⟨P_f⟩)Ω_t`: the total H term contributes only the vacuum. The cross contributions thus enter with the same prefactor `4κ²/V` to squared spectral weight and, for the first moment in H units, additionally a. No altered normalized source, projection to colored states or artificial interaction is used.

## Exact shared-edge reduction

Assume f and g are distinct faces sharing one edge. By quaternion conjugation/orientation, each trace can be expressed as `u·v` and `u·w`, with the same unit quaternion u on the edge. Under Haar, u,v,w are independent and uniform on S³ (the two other ordered paths use disjoint edges), even if the paths have one or more vertices in common. Put `A=P_f P_g=A_0+A_1`, where `A_0=(v·w)/4`, `A_1=A−A_0`. This is the shared-link constant versus traceless degree-two harmonic decomposition. Every exterior edge in the two paths remains fundamental. Hence `KA_0=18A_0`, `KA_1=26A_1`, `||A_0||²=1/64`, `||A_1||²=3/64`, with orthogonality. In particular the exact f-sum for any κ/a is
```
∫ E ν_fg(dE) = E_(Ω_t²)[∇P_f·∇P_g]
             = 3 E_(Ω_t²) A_0 − E_(Ω_t²) A_1.
```
The first equality is the ground-state Dirichlet identity (the vacuum subtraction makes no difference); the second is the S³ tangential gradient on the shared edge or the product rule `(24−K)A/2`. If the faces share **no edge**, this first moment is exactly zero, even though their finite-time cross spectral measure need not be zero.

## Actual small-t leading term and a denominator countertest

For fixed finite torus the normalized positive vacuum is analytic near zero by simple isolated-eigenvalue perturbation of the bounded potential. The nonconstant first and second coefficients are
```
 Ω_1 = (Σ P_h)/12,
 Q Ω_2 = (1/12) K^−1 Q(Σ P_h)^2,
```
with Q orthogonal to the Haar constant; the scalar normalization does not enter the shared-edge expectation. Independent sign flips of each link preserve the Haar amplitudes and K. The only ordered pairs of plaquettes whose mod-two boundary agrees with f⊕g are (f,g) and (g,f): any competitor would give a nonempty closed plaquette cycle of at most four faces. A connected closed local surface with at most four faces cannot exist: each square needs four distinct neighbors sharing its four edges (distinct squares share at most one edge); locality L≥5 excludes exceptional short periodic identifications. This also excludes lower orders. Therefore
```
 E_(Ω_t²) A_j = t² (1/72 + 1/(3 λ_j)) ||A_j||² + O_L(t³),
 λ_0=18, λ_1=26,
 E_(Ω_t²) P_f = t/24 + O_L(t²).
```
The `1/72` coefficient is from Ω₁²; the other from twice Ω₂. Substitution gives the two distinct signed pairings
```
 ∫ ν_fg(dE)   = t²/44928 + O_L(t³),
 ∫ E ν_fg(dE) = t²/3744  + O_L(t³).
```
Both are strictly positive for sufficiently small t>0 at each fixed L. If the two-edge-overlap channels are given the **independent-face** common denominator 24, both leading coefficients instead vanish, exactly: the zeroth cancels against the product of the means and the first has channel weights 3 and −1 with norm ratio 1:3. This identifies a specific connected Wilson effect lost by replacing the shared-edge spectral denominator. The cross measure is signed; neither positive moment asserts that any selected window is positive.

## Decision

Oppositely oriented one-leg charges can be exactly orthogonal without killing source interference: the physical returned source has a demonstrable cross term in the literal compact model, and the shared-link singlet and triplet denominators are decisive. This is a falsification of exact cancellation based only on star-charge selection, independent-cell denominators, or support overlap bookkeeping; not a claimed new strong-coupling method or a sign theorem at weak coupling. The expansion is at fixed L, t→0, opposite to the target refinement; it cannot distinguish a weak-coupling gap, Maxwell's critical shell, a logarithmically soft spectrum or hidden neutral states. It pays no infinite-distance covariance, same-period common high energies, inverse-5/2 moment or dense threshold. Do not tune the local coefficients further. The remaining test is a signed, fully interacting long-distance estimate that **keeps** the relative singlet/triplet propagation and the original scalar source.

The [fixture](verify-wilson-shared-edge-neutral-cross-2026-12-21.mjs) passed 22051 assertions. It checks Haar second moments by independent exact spherical coordinate averages, the shared-edge derivative decomposition, the boundary-pair uniqueness on several full tori, and all rational coefficients. This is internal verification, not external review.
