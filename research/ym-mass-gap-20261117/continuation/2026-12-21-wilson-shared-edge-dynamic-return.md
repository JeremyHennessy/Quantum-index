# The shared-edge neutral return survives every fixed Euclidean time at leading order

December 21 UTC · Track A, C/D1 · Actual compact Wilson Hamiltonian vacuum, fixed finite spatial torus. This is a dynamical falsification of independent-face replacement, not a weak-bare or continuum bound.

## Statement

Use the [previous shared-edge calculation](2026-12-21-wilson-shared-edge-neutral-cross.md) on the same ordinary cubic L≥5 torus, for the [Wilson canonical Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). Write H_t=K−t S, S=ΣP_h, G_t=H_t−E_t, t=κ/a. On the physical Hilbert space let F_f=(P_f−⟨P_f⟩_t)Ω_t and similarly F_g for distinct faces sharing an edge. At each fixed z>0,
```
⟨F_f,(G_t+z)^−1 F_g⟩ = t² C(z)+O_{L,z}(t³),
C(z) = 1/[44928(z+12)]
     + 1/[192(z+12)²(z+26)]
     + 1/[32(z+12)²(z+26)(z+18)].
```
The same coefficient, interpreted with the reduced resolvent, is analytic at z=0. Its inverse Laplace transform is strictly positive at every fixed Euclidean time τ≥0. The exact leading cross coefficient for G_t^−5 on the positive spectrum is 12033743/12931584702087168, strictly positive. The complete unchanged vacuum scalar uses the magnetic representative (2κ/√V)ΣF_f, so each ordered cross term is multiplied by 4κ²/V, and an inverse fifth in physical H units adds a^−5. These are cross contributions, not a lower or upper bound on the complete scalar at physical refinement.

## Calculation keeping the vacuum and both endpoint corrections

Set r=1/(z+12), N=(1/64,3/64), λ=(18,26), J(z)=Σ_j N_j/(z+λ_j). The shared-edge product P_f P_g decomposes into the two orthogonal Gauss-invariant harmonics of the previous report; both paths remain fundamental on their six private edges. Linkwise Haar sign flips and the absence of a ≤4 distinct-face closed surface imply only the two assignments of intervening plaquettes (f,g) can contribute. All terms outside these assignments vanish without freezing any other link. In the square-versus-square assignment only the shared Haar constant can connect: averaging either squared plaquette over its independent private edges gives 1/4 for every shared quaternion. Its nonconstant square terms therefore cannot pair. This holds with K-resolvents since K preserves the private-link constant subspaces. Scalar E_2 acts on the zeroth-order orthogonal endpoints and drops out of the cross term.

Expand the centered vectors to second order and use the bounded magnetic perturbation in the resolvent (the vacuum is simple and isolated at this fixed regulator). The second-order source-vector endpoints give
```
r [J(0)/3 − 1/576].
```
Indeed Ω₁=S/12 and the nonconstant Ω₂=K^−1 Q S²/12, giving 2⟨P_f P_g,Ω₂⟩=J(0)/3. The two first-centered-mean times Ω₁ terms give −1/576. In the first-order centered vector the old Haar vacuum coefficient is −1/48, not zero; its mixed term combines with the second-order insertion’s vacuum intermediate. The shared product channels then give (r+1/12)² J(z), and the old vacuum terms give
```
(1/48 − r/4)²/z = z r²/2304.
```
Dropping the latter would corrupt both the finite-frequency transform and its derivative at zero. The apparent vacuum pole cancels because the exact endpoints remain orthogonal to the perturbed vacuum. Analyticity of the isolated spectral projection and the reduced inverse gives the expansion across z=0 on a common fixed small complex disk.

Substituting the single independent-face value J_ind(z)=1/[16(z+24)] makes the **whole** coefficient identically zero; this value is also the actual result when the two faces share no edge. In the shared case
```
Δ(z) = J(z)−J_ind(z) = 3/[4(z+18)(z+24)(z+26)],
C(z) = rΔ(0)/3 + (r+1/12)² Δ(z).
```
Use (z+24)/(z+18)=1+6/(z+18) to obtain the stated factorization. For large z this gives c₀=1/44928 and m₁=12c₀=1/3744, agreeing with the independently known static and Dirichlet answers.

## Dynamical and infrared interpretation

The time coefficient is the sum of e^(−12τ)/44928, the convolution of τe^(−12τ) with e^(−26τ) divided by 192, and its additional convolution with e^(−18τ) divided by 32. Each is nonnegative and the first is strictly positive. The inverse Laplace assertion follows either by bounded-perturbation Duhamel expansion at fixed time or by uniqueness of Laplace transform applied to that coefficient for z sufficiently large. It asserts positivity of the Taylor coefficient, not a common t-neighborhood uniformly for τ→∞. Its fourth z derivative at zero divided by 4! gives the inverse fifth. The triple-channel rational replay is independently performed by the reduced basis recurrence and verified at 4,096 exact rational z; also tests the first three direct power moments and the positive coefficients for inverse powers through order 65. The [fixture](verify-wilson-shared-edge-dynamic-return-2026-12-21.mjs) passed 12,356 checks. This is internal verification, not an originality audit or external review.

The false exact independent-face cancellation fails for every fixed Euclidean time and every fixed inverse power in this regime, not just the zeroth and first positive moments. This is not a spectral sign theorem: the cross measure is signed and the expansion is not uniform in τ, L, or the opposite weak-bare limit. No high-common thermal pair has been discarded in a thermal estimate: **no thermal estimate is claimed**. The result does not defeat free transverse Maxwell, logarithmic soft weight, or hidden neutral states. No cutoff is removed and no interacting tail at fixed physical separation is paid. Stop extending this local expansion as a gap strategy; the next decisive test needs an actual signed long-distance neutral estimate in the unchanged weak-bare source, with both retained covariances and original period accounted for.
