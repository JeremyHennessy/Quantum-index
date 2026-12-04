# Well-separated local Wilson optimizers can still carry a coherent source

December 4, 2026 UTC. Track A, C/D1. This is a prescribed exterior for the actual compact Wilson action; no ambient probability or covariance claim follows. It tests the potential inference from the [centered angular small-ball bound](2026-12-04-wilson-centered-connector-gap-small-ball.md) together with the [earlier coherent source comparison](2026-12-04-wilson-checkerboard-coherent-source.md), whose identity connectors had zero local frame gap.

## Genuine noncommuting endpoint arrays

Use the finite periodic isotropic SU(2) Wilson geometry with even perpendicular sizes at least four. Choose one μ-layer of longitudinal links, with its endpoint perpendicular slices at coordinates 0 and 1. In three perpendicular directions i=1,2,3 set the respective positive connector links independently of perpendicular vertex:
```
U_i = exp(θ e_i),     V_i = exp((θ+ε_i)e_i),
θ = β^(-1/4),        ε_i = a² b_i ,
```
where e_i are the three quaternion units, a→0, β→∞ at logarithmic running, and b_i are fixed bounded real numbers. This is an ordinary periodic link assignment with no boundary twist or special boundary weight. Other μ-slices may take U_i; in the chosen array set all retained white μ links equal to 1. In each perpendicular square the endpoint holonomies are the group commutators of the corresponding connector pair.

Writing A for the three U-endpoint holonomies, Im A_ij=2θ²(e_i×e_j)+O(θ³). These are genuinely noncommuting and their plaquette action deficits are of thermal order β⁻¹, not flat. Let D₀x be (A_jx−xA_j)_j for identical endpoints, and Dₑx be (A_jx−xB_j)_j for the stated perturbed endpoints. D₀ kills the scalar exactly and H₀=D₀ᵀD₀ is 32θ⁴ I+O(θ⁵) on the imaginary space, using ||[A_j,x]||²=4|Im A_j×Im x|². The difference in commutators is O(θ|ε|), with |ε|=max_i|ε_i|: the commutator is constant in one angle when the other is zero, hence either first derivative is bounded by a constant times the other angle near the origin. Therefore ||Dₑ−D₀||≤Cθ|ε| and ||Hₑ−H₀||=O(θ³|ε|+θ²|ε|²). Since |ε|/θ→0, every packet in the whole periodic array has
```
β(λ₂(Hₑ)−λ₁(Hₑ)) → 32.
```
The lowest unit vector x*, up to sign, has ||Im x*||≤C |ε|/θ: indeed ||Dₑx*||≤||Dₑ1||≤||Dₑ−D₀||, then use the lower bound on D₀ on the imaginary space. The same projector P occurs in these homogeneous frames at every root.

Across a perpendicular edge the transport is x↦U_i x V_i⁻¹ (or its inverse). For x=x* the motion is O(θ||Im x*||+|ε|)=O(|ε|), by adding and subtracting U_i x* U_i⁻¹. Composing isometries over any route of at most C/a steps gives motion at most C′a, including routes of fixed physical length. Thus the projective overlap tends to one, even though there are no locally ambiguous sites at a fixed small thermal threshold. This specifically falsifies a configurationwise contraction criterion based only on local optimizer uniqueness and a sizable centered gap.

## The original mixed-face signal after exact integration

Use the same exact independent black-link Haar integration as in the previous [checkerboard calculation](2026-12-04-wilson-checkerboard-coherent-source.md); the classical one-link multihit operation is described in [Trottier–Woloshyn, p. 5](https://arxiv.org/pdf/hep-lat/9303008#page=5). At each black link the opposing transported white neighbors in direction i are exp(±ε_i e_i), since the two links along that direction commute with each other, although directions do not commute across the lattice. Their sum is scalar R=2Σ_i cos ε_i. With L the axial log-partition derivative, the conditional mean of either incident original mixed deficit in direction i is exactly 1−L(βR)cos ε_i.

Subtract the aligned flat-reference value 1−L(6β), which is not claimed to be the true mean. In 2a⁻⁴ times this excess, the angular term tends to b_i². The radial term tends to zero: 6−R=O(a⁴), and βL′(βR)=O(β⁻¹) near six by the axial second moment. More directly, for coefficients c_i of sum zero the conditional signed contrast of one face per direction has exact cancellation of all common radial constants and satisfies
```
2a⁻⁴ Σ_i c_i E[h_i | exterior]
 = 2a⁻⁴ L(βR) Σ_i c_i(1−cos ε_i) → Σ_i c_i b_i².
```
For b=(1,0,0), c=(1,−1,0) this limit is one. The same contrast survives at every star on the region in question. It is a physically scaled **particular bare mixed-face contrast**, not identification with the complete native stress trace and not a connected covariance lower bound.

## Decision

Good local spectra and exact one-color Haar integration are insufficient for configurationwise contraction or cancellation. The remaining question is how actual exterior-law weight, joint rotations, and the true signed source change this coherent contribution. We make no assertion of typicality or even a volume-uniform probability for these specific exteriors. This does not exclude a Wilson-specific dynamical mechanism or resolve the D1 inverse moment. Pivot away from proving additional local cost/gap certificates alone; a next estimate must use actual retained-field dynamics or an independently justified signed-source cancellation.

Independent internal review verified the noncommuting expansion, actual transport geometry and exact star source. [Finite fixture](verify-wilson-good-connector-lines.mjs) checked 84 numerical parameter configurations; the analytic bounds establish the limit.
