# The true Wilson vacuum and every low physical band exclude narrowly clustered coarse holonomies

December 21 UTC · Track A C/D1 · periodic compact SU(2) spatial Wilson Hamiltonian in continuous time. No trial vacuum, gaps, angular independence, or small ancestral fields. This targets a restricted coherent contribution: many coarse holonomy words falling in one narrow group ball of **unspecified center**, with arbitrary shared exterior and with one private designated link per word.

## 1. Dual local control in the actual vacuum

Use unit-round link metrics, H=−aΔ+κW, a=(2κ)⁻¹ on the weak ray, W=Σ_p(1−tr U_p/2), and assume every plaquette has four distinct links, at most four faces per link. Let Ω=e^u be the strictly positive smooth normalized compact ground function, G=H−E₀, μ=Ω² dm. Positivity improvement and gauge covariance identify Ω with the Gauss vacuum. All intermediate directions are upstairs on the link product.

For a fixed unit left-invariant single-link Killing derivative X, the vacuum log equation is a(Δu+|∇u|²)=κW−E₀. Its twice differentiated equation is
```
a(Δ+2∇u·∇)(X²u) = κX²W−2a|∇Xu|².
```
The isometric flow commutes with the product Laplacian and differentiates the squared gradient by the usual product rule. At a global minimum of X²u the left side is nonnegative. Along the X geodesic each incident fundamental trace obeys the round sinusoid equation, so X²W≤4. Since |∇Xu|≥|X²u|, this yields X²u≥−K with K=√(2κ/a). If the minimum is already nonnegative the claim is automatic. The result holds for every single-link tangent by bi-invariance. An earlier bound from a time-path argument was used in [local kinetic control](2026-12-20-wilson-vacuum-local-energy-and-quadratic-ward.md); no upper curvature or gradient sign follows here.

There are two consequences, both uniform in exterior and volume.

* **Vacuum conditional concentration ceiling.** On a fixed link fiber the mode of u has zero fiber gradient. Integrating its lower quadratic bound over the ball of radius (1+K)^(-1/2) at that mode gives maximum conditional Haar density ≤C(1+K)^(3/2). At any exterior-dependent center, any ball of radius ρ≤1 then has conditional probability at most p(ρ)=min(1,Cρ³(1+K)^(3/2)). This is independent of the position of the mode. The vacuum bound operates up to the natural small-link amplitude scale, not just the older heat ratio at κ⁻².
* **Local relative energy with coefficient one.** For any form-domain ψ and distinct target links A, the exact ground-state form and a single integration by parts on each fiber give
```
Σ_(e∈A) a ||∇_e ψ||² ≤ <ψ,Gψ> + 3aK |A| ||ψ||².
```
Indeed `||Ω∇_e(ψ/Ω)||² = ||∇_e ψ||² + ∫(Δ_e u+|∇_e u|²)|ψ|² dm`, and Δ_e u≥−3K. Sum selected energy-form pieces at most once, and pass from smooth functions by form closure. This sharpens the preceding Cauchy argument's coefficient four but does not give a lower edge for the whole spectrum.

## 2. A floating-center coherent cluster, including low spectral vectors

Let W_i, i=1,…,m, be group-valued transport or relative-holonomy words referred to one gauge frame, with distinct marked links e_i. Require that W_i contain e_i exactly once (either orientation), and that W_j for j≠i not depend on e_i. Lengths and remaining edges may be arbitrary, overlapping, rough, or wrapped. The possible centers are not fixed in advance. Write Q for multiplication by the indicator that at least k≥2 of the W_i are contained in one radius-ρ ball for 0<ρ≤1/2. A shared frame makes this conjugation-invariant when the words are covariant; our estimates work upstairs in any case.

**Vacuum bound.** Pick any one anchor from the clustered k words. Its value is unaffected by the other designated links; the other k−1 selected words lie within 2ρ of it. In each corresponding fiber the word map is an isometry, so an iterated conditional bound pays p(2ρ) for each word while keeping the anchor and all already required constraints measurable. No conditional independence is assumed. Union over anchor choices and subsets gives
```
 ||QΩ||² ≤ min{1, m binom(m−1,k−1) p(2ρ)^(k−1)}.
```
For fixed positive cluster density and ρ below a sufficiently small multiple of (1+K)^(-1/2), this is exponentially small in m; for polynomially shrinking ρ along logarithmic coupling it is smaller still. It need not be small for a diffuse group cluster at fixed macroscopic angular width.

**Low-band operator bound.** For the pair event d(W_i,W_j)≤2ρ with i≠j, freeze the exterior of e_i. The target ball has Haar measure ≤Cρ³ since W_j is fixed. Hölder and the unit S³ Sobolev bound ||v||₆²≤||v||₂²+(4/3)||∇v||₂² (see [Beckner, Annals 138 (1993)](https://annals.math.princeton.edu/1993/138-1/p05)), then integration over the exterior, give
```
∫ 1_(pair i,j)|ψ|² dm ≤ Cρ² (||ψ||²+||∇_(e_i)ψ||²).
```
A cluster of k supplies at least k(k−1) ordered close pairs. Sum the inequalities, use the relative-energy bound, and put ψ in the actual spectral subspace P_η=1_[0,η](G), including its intersection with the physical invariant subspace. Then
```
 ||Q P_η||² = ||P_η Q P_η||
   ≤ b_η := min{1, Cρ² [m(m−1)/(k(k−1))] [1+3K+η/(am)]}.
```
There is no replacement of the unknown physical spectrum by one-link harmonic labels and no volume factor beyond the actual number of independent designated directions. The multiplicative estimate is for **every** low spectral vector, not the unprojected vacuum distribution reapplied to an eigenstate. The corresponding Dirichlet floor on Q-supported test vectors rearranges the same form estimate, but is not a global gap.

## 3. What was paid in the original signed source

Let Φ be the actual vacuum-centered homogeneous scalar source vector; off the vacuum its signed kinetic/magnetic version agrees with the magnetic representative `−(2κ/√V)(W−μW)Ω`, multiplied by the same physical calibration. For any P_B supported in (0,η], the inequalities apply in both orders:
```
 ||Q P_B Φ|| ≤ sqrt(b_η) ||P_B Φ||,
 ||P_B Q Φ|| ≤ sqrt(b_η) ||Q Φ||.
```
The second follows by adjointness and Q²=Q, and the last factor pays the true vacuum cluster probability with the actual uniform finite-regulator source envelope, at most C|Z|κ√V. Hence this specified coherent stratum cannot carry a finite fraction of the projected source in a joint regime with b_η→0, nor supply substantial absolute masked amplitude when its exponential rarity dominates the chosen calibration. On a fixed physical frequency window use η=ℓ E for physical H=G/ℓ. For example, parallel based winding words can use private links despite transverse shared transports that avoid those links. This estimate is not a perimeter attenuation of any individual Wilson expectation or a uniform rank claim.

The assumptions on private factor occurrence matter: for W_i=U_(e_i)^2, the preimage of a radius-ρ cap centered at −I is a thickness-ρ/2 slab around the equator, of Haar measure (ρ+sinρ)/π, not O(ρ³). General overlapping words which reuse the target link cannot be treated as independent isometries. This test does not control typical coarse neutral fluctuations, broad matched fields, or longitudinal cancellations. At fixed regulator the bound has a nonzero term as η↓0. It therefore neither pays the inverse-5/2 moment nor defeats Maxwell/log-soft/hidden-state controls, and does not establish interacting decay. Do not optimize thin angular strata further; the remaining target is the ordinary retained source.

[Fixture](verify-wilson-vacuum-coherent-fibre-cluster-2026-12-21.mjs) passed 133413 radial integration, cap-volume, pair-counting and form-rearrangement assertions. The vacuum and projection conclusions use the analytic identities above, not those arithmetic tests.
