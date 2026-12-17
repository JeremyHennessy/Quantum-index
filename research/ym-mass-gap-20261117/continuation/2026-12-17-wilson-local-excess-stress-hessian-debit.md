# Exact local excess control for the vacuum Wilson stress Hessian

December 17 UTC · Track A C/D1 · original compact periodic SU(2) spatial Wilson Hamiltonian, continuous time, fixed lattice normalization. The previous [global source-curvature debit](2026-12-17-wilson-stress-current-negative-curvature-debit.md) used W≥5V. We now bound the actual ground-law Hessian on an exceptional **specified patch**, with no assumption on the total action or the state of the exterior. This does not prove spatial decay between currents.

## 1. Keep the interacting exterior floor, even for two arbitrarily distant derivative ports

Use upstairs H=−aΔ+κW, a=(2κ)⁻¹, W the literal sum of compact plaquette defects. Let ψ>0 be the normalized vacuum, E₀ its exact eigenvalue. Positivity and invariance identify this with the physical vacuum. For any finite nonempty set S of links of fixed maximum cardinality k, let
`D_S(U)=W(U)−min_{q_S}W(q_S,U_{S^c})`.
This is the actual conditional difference in the magnetic action, not a conditional probability or a physical energy. Only plaquettes meeting S survive in the difference. Both the Lipschitz norm and scalar bound on D_S are bounded in terms of k and fixed valence, because only a bounded number of local stencils enter and a compact minimum of a uniformly Lipschitz family is uniformly Lipschitz. Gauge invariance is exact.

Adjoin to S any two links e,f, allowing repetitions and any separation. Write A=S∪{e,f}; enlarging the minimizing set gives D_A≥D_S pointwise, without disjointness or independence. The exact form split is
`H=H_{env,A}−aΔ_A+κD_A,quad H_{env,A}=−aΔ_{A^c}+κ min_{q_A}W`.
Let E_A be the bottom of the **full exterior** operator. It is not a bottom in a charge-restricted exterior space. The true E₀−E_A≥0 and is at most C_k κ^(1/3) log(2+κ)^(2/3). To see the upper bound, repeat the normalized lift of the [six-link proof](2026-12-17-wilson-six-link-coherent-flux-screen.md) on the entire at-most-(k+2)-link fibre, without requiring that its sites be close or that its minima be unique. Use g∝exp(−γw_A/2) for w_A the sum of all touched plaquette defects. Its exterior-centered scores and its selected gradients have squared norms bounded by C_k γ², with finite stencil support; the cross term with the actual exterior ground eigenfunction integrates to zero by fibre normalization. A small radius 1/γ Haar ball about a minimizer gives a uniform lower bound c_k γ^(−3|A|) for the tilted normalizer after subtracting the minimum, hence mean excess ≤C_k log(2+γ)/γ. Minimizing the two costs with γ=κ^(2/3)log(2+κ)^(1/3) gives the bound. There is no diagonalization of retained exterior variables and no full-volume energy debit.

For fixed τ>0 set T=||1_{D_S≥τ/4}ψ||₂ in product Haar. The event is empty if τ exceeds the maximum permissible excess; otherwise the established weighted heat argument above E_A gives T≤exp(−c_{k,τ}κ) for κ large enough, uniformly in volume and derivative-port separation. For specificity take the multiplier κ(D_S−τ/8)_+. It is at most κD_A, and on its differentiating set D_A≥τ/8, so a times its squared gradient is at most C_{k,τ}κD_A. Use the same positive Riccati heat weight as in the earlier bound, retaining the genuine exterior form on the weighted vector. At fixed positive time the event has weight at least κτ/8, while the ground eigenvalue debit E₀−E_A is o(κ). This establishes the asserted exponential. Using a full exterior bottom allows all weighted tests below without assuming that a fixed color derivative is Gauss invariant.

## 2. Partial derivative Caccioppoli on the original vacuum

Let χ=h(D_S) be a Lipschitz cutoff supported in D_S≥τ/4 and identically one on D_S≥τ/2. Let ζ be supported in D_S≥τ/2 and identically one on D_S≥τ; both cutoffs have bounded gradient depending only on k,τ. For any v with (H−E₀)v=g, the local weighted form identity is
`<ζv,(H−E₀)ζv> = Re<ζ²v,g> + a ||v∇ζ||₂²`.
The same identity holds with χ, and follows by the usual product rule for Lipschitz multiplication (compare [Helffer's weighted eigenfunction identity, §5](https://www.imo.universite-paris-saclay.fr/~bernard.helffer/GLorsay2_03_2006.pdf#page=43)). On either cutoff support, κD_A≥κτ/4≥E₀−E_A at sufficiently large κ. The left side therefore retains the entire **A-coordinate** gradient energy a||∇_A(ζv)||². Exterior gradients are not presumed small; they were used to pay the exterior floor.

Taking v=ψ, g=0 with χ shows
`||1_{D_S≥τ/2}∇_A ψ||₂ ≤ C_{k,τ} T`.
Now let X be a unit left-invariant generator on either derivative port. It commutes exactly with the bi-invariant link Laplacian and all other link kinetic terms. Thus v=Xψ solves
`(H−E₀)v=−κ(XW)ψ`.
Here |XW|≤4, since only the four incident plaquettes are differentiated (a different fixed normalization merely changes the constant). This is the original interacting equation, not the equation of a frozen-exterior link. Insert ζ v into the identity. The right side is bounded by C_{k,τ}(κ+a)T² using the first derivative estimate on the support. Therefore
`||1_{D_S≥τ}∇_A(Xψ)||₂ ≤ C_{k,τ} κ T`.
No smoothness of the minimizing map is invoked. If the two derivatives hit the same link, the Levi-Civita connection term in an invariant orthonormal frame is a fixed bounded linear combination of its first derivatives; on distinct links it vanishes. The estimates consequently give for any two specified unit link-frame components eα,fβ,
`∫_{D_S≥τ} ψ² |Hess logψ(eα,fβ)| dHaar
  ≤ C_{k,τ} κ T² ≤ C_{k,τ} κ exp(−c_{k,τ}κ).`
The first inequality uses ψ² Hess logψ=ψ Hessψ−dψ⊗dψ and ordinary Cauchy–Schwarz. All constants are independent of ambient volume and of the distance between the two specified ports. This is an entrywise local derivative estimate, not a global Hilbert–Schmidt bound inferred from entrywise control.

## 3. Actual localized source and scope

For two fixed-cardinality plaquette packets P,Q use M_P=(2κ/√V)Σ_{p∈P}w_p and M_Q likewise, with the original homogeneous normalization. Their product-space gradients are horizontal where a regular quotient is used and are supported on only the finitely many literal links of the packets. Each component is O(κ/√V). Summing the preceding bound over those explicit ports shows
`∫_{D_S≥τ} ψ² |2 Hess logψ(∇M_P,∇M_Q)| dHaar ≤ C κ³ V⁻¹ exp(−cκ)`
for constants also depending on packet cardinalities. On the regular quotient the horizontal Hessian of the invariant logψ agrees with this product Hessian; no orbit-volume term is being bounded. The estimate includes fixed-size strong saddle-like patches in otherwise ordinary volume when the existing local comparison certifies D_S≥τ. A local all-negative plaquette pattern around a single link gives D_S=8, irrespective of the rest of the field; a six-link block detects the earlier aligned strong-flux example. The bound can be summed over O(V) **specified** bounded-support packet pairs, not indiscriminately over all V² pairs.

The controlled tensor is the ground-law contribution, not the full Bochner term or the connected covariance. Small residual excess, a coherent conditional optimum with large magnetic action, arbitrary thermal common energies, and summation across separated ordinary field packets remain unpaid. No low-energy denominator is paid by an exponential in κ alone. The Maxwell/log-soft, hidden-state, perimeter and rare relative-amplitude controls are still essential. The decisive next step is to use an actual connected cancellation or spatially summable ordinary-field current estimate; improving the suppression exponent on one exceptional patch is insufficient.

[Exact fixture](verify-wilson-local-excess-stress-hessian-debit-2026-12-17.mjs): 29,692 checks of the differentiated equation and weighted form identity in an independent Laurent computation, and conditional-minimum monotonicity with overlapping nonconvex toy potentials. These check algebra and directions; the Wilson analytical proof uses the true compact link metric, not the toy laws.
