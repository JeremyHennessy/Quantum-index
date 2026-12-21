# An exact covariant force derivative still returns a critical neutral Maxwell shell

December 21 UTC · Track A C/D1 · adversarial comparator, **not** the compact Wilson Hamiltonian. The [exact localized Wilson force identity](2026-12-21-wilson-exact-charged-force-localization.md) is preserved. Can its kinetic commutation, true charged gap and exact source commutator alone imply an outgoing infrared gain? This example satisfies those three structural identities with actual first-order derivatives, and returns the original transverse Maxwell signed stress to leading order. It improves the [earlier prescribed-insertion test](2026-12-18-wilson-charged-return-neutral-shell.md), which did not have F=D W and [K,D]=0 simultaneously.

## 1. Exact dynamics, gauge covariance, and derivative force

Work on a cubic periodic lattice with V sites. Let q be the real transverse link space with constant Fourier modes removed. Let C be the oriented elementary spatial curl; on the transverse space C* C has two polarizations with squared frequency ω₀(k)²=4Σ_j sin²(k_j/2). Add a neutral mass m≥0 as a regulator, so A_m=C*C+m² I and ω_m(k)=(ω₀(k)²+m²)^(1/2). One may take m=0 already in each finite box because the constant mode was removed. Include for each spatial face p a separate ordinary harmonic oscillator y_p∈R³ of frequency M>0. The local independent SU(2) at the face origin acts by the adjoint rotation on y_p, not on transverse q. This is a compact action on noncompact oscillator coordinates, not a Wilson link law.

On the product oscillator Hilbert space set
```
K = −(Δ_q + Σ_p Δ_(y_p))/2,
W = (q·A_m q + M²Σ_p |y_p|²)/2,       H=K+W.
```
The true positive vacuum is the oscillator product, with vacuum-relative Hamiltonian G. A nontrivial charge at any origin needs a y quantum and costs at least M; a single quantum is adjoint. The neutral low band [0,M/2] has only the y vacuum. No spectral hypothesis about q was used. Compare [Nachtergaele–Raz–Schlein–Sims](https://arxiv.org/abs/0712.3820) for harmonic lattice dynamics; no bounded-operator assumption on the polynomial forces is claimed.

Define d_p as the signed boundary-link vector of p divided by two. Its four nonzero link components have magnitude 1/2, its divergence is zero, it has zero overlap with constant modes, and it is unit. Put q_p=⟨d_p,q⟩, ∂_p=∂_(d_p). For α=1,2,3 define
```
D_(p,α) = q_p ∂_(y_(p,α)) − y_(p,α) ∂_p,
F_(p,α) = D_(p,α) W
        = y_(p,α) [M² q_p − ⟨d_p,A_m q⟩].
```
D is an actual skew first-order rotation of two orthonormal Euclidean coordinates and commutes exactly with K. It transforms as the local adjoint, as does F, and since d_p is transverse no longitudinal mode is introduced. Thus [G,D]=−F and [F,D]=−D²W on the polynomial oscillator core. The support of the displayed polynomials is a fixed lattice stencil in the link coordinates.

For the inverse-frequency filter of the Wilson construction on transitions across M/2, put Z by the same spectral multiplier on F. This can be done directly on finite-particle matrix elements, with no boundedness assumption on F: the linear-in-q and linear-in-y force changes finitely many occupation numbers in a finite torus. On physical states of energy ≤M/2, they force a charged y excitation as intermediate, so the portion of Z needed between that band and the adjoint sector is exactly −D. Hence
```
     P Σ_(p,α) [F_(p,α), Z_(p,α)] P
       = P Σ_(p,α) D_(p,α)²W P
       (P = 1_[0,M/2](G) in the physical sector).
```
This is the exact corrected structural commutator identity with an actual derivative of the potential, not a selected form factor. It has the separate limitation that compact Wilson's special identity Δ_links W=12(P_faces−W) is not present: the rotation sum here is not the compact link Laplacian.

## 2. The complete scalar return and its outgoing spectrum

Differentiate once more, without discarding y-terms:
```
D_(p,α)² W = q_p (M² q_p − ⟨d_p,A_m q⟩)
            − y_(p,α)² (M² − ⟨d_p,A_m d_p⟩).
```
The latter term becomes an exact scalar on the band, since P has the y vacuum. Its scalar is removed by ordinary vacuum subtraction; no contribution at positive frequency was dropped by hand. There is no cross-face or polarization truncation. Now Σ_p d_p d_p*=(C*C)/4. In a real orthonormal transverse normal-mode basis indexed by j, the positive-frequency vacuum vector of the homogeneous centered return B=V^(-1/2)Σ_(p,α)D_(p,α)² W has the same amplitudes as the centered
```
(3/(4√V)) Σ_j ω₀,j² (M²−ω_m,j²) q_j².
```
For one oscillator q_j²Ω has two-quantum amplitude √2/(2ω_m,j). The exact shell mass for 2η≤M/2 is therefore
```
ν_B([η,2η]) = [9/(32V)] Σ_(η≤2ω_m,j≤2η)
                  ω₀,j⁴ (M²−ω_m,j²)² / ω_m,j² .
```
At m=0 and η≪M, take the thermodynamic limit first. The Riemann sum has both transverse polarizations and tends, for small η, to the sharp asymptotic
```
 ν_B([η,2η]) ~ [279 M⁴/(5120 π²)] η⁵.
```
Indeed ω₀~|k| and the radial range is [η/2,η]; the integral is proportional to ∫ r⁴dr, with density 2/(2π)^3. A fixed positive m may equivalently be sent to zero after the volume limit on each fixed shell before taking η down. The scale therefore incurs a strictly positive cost per shell in the inverse fifth and diverges logarithmically when the cutoff is removed. At finite V this claim is the exact discrete mode formula, not divergence below the smallest momentum.

For clarity, this is not an accidental extra soft source unrelated to the intended Maxwell signal. At m=0 the genuine homogeneous signed Maxwell stress is off-diagonally −2W_q/√V with W_q=Σ_j ω₀,j² q_j²/2. The naturally normalized return −4B/(3M²) has exactly that vacuum-to-pair matrix element times **1−ω₀,j²/M²**. Its difference has shell mass O(η⁹/M⁴) (fixed overall Maxwell normalization), while the full signed stress remains at order η⁵. Letting the charged gap grow makes the return approach the original critical stress; it does not remove it.

## 3. Decision

The kinetic commutation and exact derivative-force identity, local adjoint floor, correct shifted pairing, cubic sum, both transverse polarizations, and a strictly finite-range quadratic neutral compression still permit the critical outgoing shell. This is sharper than testing the charged resolvent on arbitrarily assigned insertions. It does **not** give a counterexample for the compact Wilson model, its literal bounded multiplication force or its special compact Laplacian relation. The broad gauge-invariant sector in the actual Wilson vacuum remains the place to seek an interacting improvement or an actual cancellation beyond these algebraic tools. Do not spend additional cycles on inverse filters alone.

[Check script](verify-maxwell-exact-covariant-force-return-2026-12-21.mjs) passed 685 separate checks of derivative-force matrix elements, exact commutator coefficients, oscillator two-quantum weights and finite-grid annular behavior. The exponent and sharp coefficient use the analytic infinite-volume integral, not the finite-grid data.
