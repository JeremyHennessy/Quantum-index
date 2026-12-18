# Actual vacuum-relative floor for the Wilson stress's charged intermediate sector

December 18 UTC · Track A/C–D1. Continuous-time compact spatial SU(2) Wilson Hamiltonian at the original coupling and finite regulator, with periodic spatial cubic boxes of side at least three. A genuine fixed-coupling bound excludes small *absolute vacuum-relative energies* of the intermediate charged states appearing in the **exact original stress identity**. It does not exclude light neutral states, bound the original stress from above in the infrared, or resolve high-common-energy thermal differences.

## 1. Use the true ground state, not a bare electric energy

Let H=aK+κW, K=−Σ_e Δ_e, a=1/(2κ), W=Σ_p(1−Re U_p), and use round unit-quaternion link normalization as in the [original rest mark](2026-12-17-wilson-rest-dynamic-lower.md). Work for this calculation on the full product-Haar Hilbert space; its positive unique vacuum Ω lies in the physical Gauss sector (gauge transformations commute with H and preserve positivity). Let G=H−E0. For any smooth f,
```
  ⟨Ω f,G Ω f⟩= a Σ_e ∫ |∇_e f|² Ω² dHaar .
```
This is the ground-state transform (see [Lenz, Stollmann and Veselić, Theorem 2.3](https://ems.press/journals/dm/articles/8965200)); here it follows directly by integration by parts and HΩ=E0Ω. Strict positivity on a finite compact manifold lets multiplication/division by Ω transport the smooth core and the form. Gauge invariance means Ω does not affect local charge labels. Consequently this pays *relative to the true interacting vacuum*, unlike a lower bound on the bare electric operator.

For a vertex v let X_v^α generate its gauge rotation along unit imaginary quaternions, with α=1,2,3. Each differentiates the six incident links, by left multiplication at a tail and opposite right multiplication at a head. At every configuration Cauchy–Schwarz and the fact that each such frame is orthonormal give
```
 Σ_α |X_v^α f|² ≤ 6 Σ_{e incident to v} |∇_e f|² .
```
If highest-weight n_v at v is fixed, the left-hand side integrated against Ω² is n_v(n_v+2)||Ω f||². This uses skew adjointness for the invariant weight and the SU(2) Casimir of the unit S³ metric, not an unproved estimate for a gauge slice. In particular a nontrivial charge at just the designated vertex costs at least a n_v(n_v+2)/6 in true vacuum-relative spectrum, uniformly in spatial volume. If other representations are specified as well, any real nonnegative coefficients s_v give
```
 G ≥ [a Σ_v s_v n_v(n_v+2)] / [6 max_{e=(v,w)}(s_v+s_w)]
```
on that prescribed sector, unless every s_v is zero. This follows by summing the local inequalities with nonnegative weights and counting each incident edge only at its two endpoints. In particular a set of vertices with disjoint incident stars gives the additive single-vertex costs. The spatial proof involves no pointwise small-field or independence assumption. Some charge specifications may give an empty sector; the bound does not assert existence.

## 2. It is the same charged channel used by the original stress

Orient each link and use D_e^α f as differentiation along U_e→exp(t q_α)U_e, a unit invariant frame at its tail. If ψ is physical, its triple (D_e^α ψ)_α transforms as a local adjoint only at that tail and is invisible to the other vertex rotations. This follows by conjugating the left multiplication by the tail gauge transformation; right multiplication at the head commutes with it. In an orthonormal imaginary basis, the adjoint generators act by 2 q_α×, hence the adjoint Casimir is 8. The charged spectral projector P_ad,v therefore satisfies G P_ad,v≥γ P_ad,v, γ=8a/6; D_e^α ψ takes values in that isotypic sector. This is a projection in the original full Hamiltonian, not a stochastic update or an approximate electric level.

The D's commute with the link kinetic Casimir. As a multiplication identity [D,[H,D]]=−κ D²W. Summing over all D, one has ΔW=12(3N−W), because each plaquette trace is linear in one quaternion coordinate on four distinct links and the coordinate eigenvalue is −3. On the finite-volume smooth spectral core,
```
 κ ΔW = 2 Σ_(e,α) D_e^{α*} G D_e^α − {G,K}.
```
Thus for distinct orthogonal physical eigenstates ψ_i,ψ_j of energies E_i,E_j measured from E0,
```
 −κ [12+(E_i+E_j)/a] ⟨ψ_i,W ψ_j⟩
   = 2 Σ_(e,α) ⟨D_e^α ψ_i, [G−(E_i+E_j)/2] D_e^α ψ_j⟩ .
```
Use K=(G+E0−κW)/a for its offdiagonal element. For i,j in the band up to Λ<γ the intermediate metric is strictly positive on the **actual charged sectors**, with lower bound γ−Λ. The original signed stress agrees on these matrix elements with 2κW/√N, not with a different marked observable. Its vacuum constant is not part of this offdiagonal identity.

An explicitly inserted charged propagation has ||exp(−tG)P_ad,v||≤exp(−tγ); any charged resolvent expansion below |z|≤γ/2 has an operator-norm Taylor bound controlled by γ, with no summation over fictitious soft charged states. For instance after powers 0 through k of z, the exact operator remainder of (G−z)^−1 is bounded by 2|z|^(k+1)/γ^(k+2) on this sector. Distinct charged vertex sectors are orthogonal, so no single such charged leg conveys its color into a *different* charged vertex sector of the same G. The exact stress bilinear nevertheless uses same-tail annihilation back to physical neutral states. Its positive intermediate operator does not bound the offdiagonal overlaps between those neutral states. Concentration of their overlap is the unpaid estimate, not the charged energy denominator.

## 3. Controls and provenance

The floor is O(1/κ) **in lattice Hamiltonian units**. If physical energies are G/ℓ and κ grows logarithmically with 1/ℓ, the charged relative floor becomes large in those units; this is a conditional conversion, not a proof for the isotropic finite-step transfer. At nonzero temperature the absolute floor cannot exclude an arbitrarily small difference between two high common energies. The theorem has no premise controlling that part.

The neutral obstruction is real as a matter of inference: tensor any charged compact rotor system with the gapless transverse Maxwell comparator from [the recent mixed-band control](2026-12-18-wilson-neutral-mixed-gaussian.md), with the gauge rotations of the charged factor acting trivially on the added Maxwell degrees of freedom. The original charged lower floor is unchanged by the nonnegative added Hamiltonian; the total neutral space still has an exact η⁵ critical stress shell from the Maxwell factor. This is only a structural countertest, not a new realization of the Wilson source identity. A spectral floor in a charged leg is not a positive threshold on the neutral spectrum.

Credit [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395) for the Hamiltonian/Gauss generators and classical ground-state transformation for the method. No originality claim is made. [Independent exact fixture](verify-wilson-charged-intermediate-floor-2026-12-18.mjs): 80,250 checks of the adjoint convention, incidence bound and the offdiagonal two-commutator sign. Next exploit or falsify a genuinely interacting bound on the overlap of actual neutral low states after eliminating these charged legs; do not rebrand the new charged floor as a mass gap.
