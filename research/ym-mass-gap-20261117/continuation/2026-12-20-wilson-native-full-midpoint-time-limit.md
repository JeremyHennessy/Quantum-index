# The full native vacuum midpoint stress survives time refinement

Track A D1 · December 20 UTC · actual compact SU(2), each fixed finite spatial torus. This removes the **energy cutoff** left in the [preceding native source limit](2026-12-20-wilson-native-midpoint-time-limit.md). The positive native midpoint measure converges with its total mass and, using the established small-magnetic vacuum gap, its full inverse fifth. The proof acts directly on the vector carrying the otherwise unbounded midpoint multiplier. It does not improve that vacuum gap or treat the spatial continuum.

## 1. Electric insertion through the inverse square root, all spin labels

Use β≥1, h=1/β, s=κ/β, W=exp(sV/2), T=W K W and H_(0,β)=β(I−K). The previous derivative proof gives βR'_ν≤1−R_ν and R'_ν≥0 for R_ν=I_(ν+1)(β)/I_ν(β), ν≥1. Also βR'_ν≤R_ν: the previous integration by parts identifies R_ν/β=E[1−t²]/(2ν+1) under the [Bessel weight](https://dlmf.nist.gov/10.32.E2). The |t| marginal has factor cosh(β|t|), whose log derivative u tanh(βu) increases with u. The covariance of that derivative with 1−u² is nonpositive by the independent-copy identity. So R_ν/β is nonincreasing.

For every product eigenvalue Q=∏_i R_i, including repeats, sum the logarithmic derivatives:
`βQ'/√Q ≤ √Q Σ_i min(1,(1−R_i)/R_i) ≤ 2√Q log(1/Q) ≤ 2(1−Q).`
The second inequality uses min(1,(1−R)/R)≤2(1−R)≤2log(1/R). The last is 2 sinh(u/2)≥u, u=log(1/Q). Thus K^(−1/2) β² K'=B̃_β H_(0,β) with 0≤B̃_β≤2; define B̃_β=1 on Q=1. The preceding fixed-label gamma moment calculation implies B̃_β→I strongly, by density and the uniform bound. This is stronger than applying a bounded operator to the already unweighted derivative vector.

## 2. Magnetic term: use the native eigen-equation before undoing smoothing

For each plaquette p, multiplying by χ₁(U_p) shifts each involved link label by ±1 per occurrence, by tensoring with the fundamental representation. Classify matrix blocks by shift δ on the affected links (at most four occurrences, also allowing repetitions on small tori). For each fixed δ, the incoming and outgoing block labels are pairwise orthogonal; the norm of this shift operator is bounded by the maximum norm of its blocks. The Gauss projection preserves the link label blocks, and the plaquette multiplier preserves Gauss invariance.

The [Bessel recurrence](https://dlmf.nist.gov/10.29.E1) gives 1/R_ν=2(ν+1)/β+R_(ν+1)≤1+2(ν+1)/β. On a block from label vector j to j+δ, the multiplier in K^(−1/2) χ₁(U_p) K is Q(j)/√Q(j+δ). A downshift costs at most one relative to √Q(j). Each upshift costs at most √(1+2(j_l+5)/β), using the recurrence for the at most four shifts. The free all-label bound q_j≤exp(−j/β) from the [Hamiltonian clock proof](2026-12-20-wilson-hamiltonian-time-refinement-stress.md) supplies, for affected links, the factor exp(−Σ_l j_l/(2β)). This dominates the fixed-degree polynomial in j_l/β uniformly for β≥1. Unaffected links supply only a factor ≤1. There are finitely many shifts per plaquette; consequently K^(−1/2) V K is bounded uniformly in β at each spatial volume. On the finite label core each block weight tends to one, so K^(−1/2) V K→V strongly. Extension from the core also establishes the inverse-square-root domain: K^(−1/2) is closed, VK is bounded, and both input and output converge in the graph when core vectors approximate a fixed vector.

The exact magnetic identity is crucial. With ψ=WΩ_β, the native eigen-equation says Ω_β=W K ψ/Λ_β. Since V commutes with W,
`Λ_β V Ω_β = W V K ψ.`
Estimating an inverse square root on VΩ_β without this remaining K loses precisely the smoothing that pays the ultraviolet tail.

## 3. True midpoint vector and moment

Let L_β denote the unitary extension of T^(−1/2) W K^(1/2), given by the left polar decomposition of W K^(1/2); both it and its adjoint have zero kernel since K is injective with dense range and W is invertible. T^(1/2)L_β=W K^(1/2). Its adjoint identity gives
`‖(L_β*−I)u‖ ≤ ‖(I−T^(1/2))u‖+‖(K^(1/2)W−I)u‖ →0.`
Unitarity then gives L_β→I strongly. The moving-vacuum identity from the prior cycle gives H_(0,β)ψ→H₀Ω in norm. With D=−β∂_β T−s∂_s T the exact decomposition, including domains by sections 1–2, is
`T^(−1/2) βD Ω_β = −L_β B̃_β H_(0,β) ψ − (κ/2)[L_β K^(−1/2) V K ψ + T^(1/2)V Ω_β].`
It tends in norm to −(H₀+κV)Ω. The actual midpoint vector is this vector times (vΛ_β)^(−1/2), with the vacuum projected out. Its norm limit is −2κ(V−⟨V⟩)Ω/√v, and squared spectral coefficients have exactly the original factor 1/(vΛ_β τ), not the cutoff measure. Total mass therefore converges. On finite windows use shifted norm-resolvent calculus, x=β(Λ_β−τ), E=−βlog(1−x/(βΛ_β)) and E≥x/Λ_β as before, now **without** the dangerous extra exponential. Compact tests plus convergence of total mass give weak convergence of the finite measures. In the established small-|κ| interval, all nonvacuum frequencies are at least g>0 uniformly in β and spatial size. A continuous function zero near the vacuum and equal to E^−5 on [g,∞) is bounded and decays at infinity; the whole inverse fifth converges with no upper energy cap. Its limit retains the prior volume-independent bound 4κ² Cg^−5.

The midpoint source transport only needs the specified fixed-torus ground-state convergence. Strong-electric massiveness is used separately for the inverse fifth, and the argument supplies no mass generation in a Maxwell or hidden-state comparator. There is no β rate uniform in spatial volume, no joint spatial or coupling refinement, and no control on small transitions between thermally occupied states. The strong-electric interval must not be extrapolated to the physical running path. No novelty priority is claimed for the Bessel identities or polar decomposition.

[Exact replay](verify-wilson-native-full-midpoint-time-limit-2026-12-20.mjs): 39994 exact arithmetic checks. The fixture is an arithmetic check, not a spectral simulation; the operator bounds above establish the result.
