# Thermal-scale non-Abelian curvature and a neutral dynamical signal in the original Wilson law

December 18 UTC · Track A/A3. An equal-time energy argument improves the exterior-pinned transverse scale from the fully endpoint-conditioned κ^−1 bridge estimate to the **ordinary κ^−1/2 thermal scale on a positive fraction of actual fields**. It then gives an original physical Hamiltonian sum-rule lower bound for a gauge-invariant composite of two plaquettes. Neither result bounds low-frequency **stress** from above.

## 1. A quadratic energy cost for concentrating normal to a Cartan direction

On S³ let C_0 be the great circle of a two-plane, and T_r the tube |w|≤r in the orthogonal coordinates of the prior [bridge note](2026-12-18-wilson-transverse-quantum-bridge-floor.md). For every H¹ function ψ (possibly complex) and 0<r≤1/4, the following holds uniformly in the plane:
```
∫_(T_r)|ψ|² dm ≤ C r ||ψ||₂ (||∇ψ||₂+||ψ||₂).
```
Indeed the coordinates q=(√(1−|w|²)cosθ,√(1−|w|²)sinθ,w) have exact Haar dθ dw up to its normalizing constant. For each θ take a fixed cutoff equal to one on |w|≤1/4 and zero beyond |w|=1/2. The metric is uniformly comparable in these coordinates on that patch. Cauchy–Schwarz on the radius-r disk bounds its L² mass by π^1/2 r times the squared L⁴ norm of the cut-off function. On R² the latter is ≤C ||u||₂||∇u||₂: for smooth compactly supported u apply the fundamental theorem to |u|² on each horizontal and vertical line separately, multiply the two bounds and integrate, then apply Cauchy–Schwarz. Integration in θ and another Cauchy–Schwarz give the result; density handles H¹. The orthogonal coordinate change is an isometry and may depend measurably on the other links as no transverse-to-the-active-link derivatives are taken.

For the actual stationary physical vacuum or Gibbs state σ at finite box define D_e=Tr σ(−Δ_e). Conditioning the above proof on **all other links** and summing over the actual diagonal density of the state now gives
```
Pr_σ(T_r(C_0(exterior))) ≤ C r sqrt(1 + D_e).
```
Here the H¹ estimate is applied to each physical eigenfunction; the exterior and thermal mixture are integrated with Cauchy–Schwarz, so no conditional pointwise bound on D_e is needed. Isometric left/right/inverse transforms of the omitted link, determined by the exterior, preserve the same inequality. The estimate also applies to a single-link plaquette and an arbitrary fixed circle even if used only as a superset for a gauge-invariant event. This is averaged over endpoints, unlike the κ^−1 bridge estimate; neither implies the other at the larger scale.

## 2. A genuine thermal-size commutator in the noncommuting neutral sector

Use H=−aΔ+κW, a=1/(2κ), and the [known cold volume-uniform Wilson energy bound](2026-12-17-wilson-rest-dynamic-lower.md) in the vacuum or at lattice Gibbs period B≥b log(2+κ). For fixed b>0, by lattice symmetry and positiveness of each energy term,
```
D_e ≤ C_b κ,        E_σ[w_p] ≤ C_b/κ
```
at every link and plaquette on a cubic periodic box. Constants can also be based directly on uniform local energy bounds if symmetry is not available. Choose two distinct nearby edge-disjoint plaquettes P and Q; parallel transport Q to the base of P over a path using no target edge e of P. Use adjacent parallel squares and their one-link vertical connector, for example. Write U,V for the resulting based holonomies, g=|Proj_(Im V perpendicular) Im U|² on V noncentral and C=|UV−VU|²=4|Im V|²g. C is a smooth gauge-invariant multiplication function on the original compact configuration space, even through central V. Its neutral character can also be read from 2−2 Re(UVU^-1V^-1). The conditional circle estimate shows that with r=ε/√κ, the probability of g≤r² and V noncentral is at most C_b ε; define a harmless arbitrary axis when V is central when applying that estimate. The event |Im V|≤r is contained in the tube about any fixed circle of its group coordinate, whose probability also costs at most C_b ε by the estimate on a Q link (transport does not change |Im V|). Finally g≤|Im U|²≤2 w_P, so Pr(g>1/2)≤4 E w_P≤C_b/κ. Choose ε>0 small depending only on b, then κ sufficiently large. Without assuming independence, at least half the actual vacuum/Gibbs weight has
```
|Im V|² ≥ ε²/κ,       ε²/κ ≤ g ≤ 1/2.
```
In particular C≥c_b κ^−2 there. This is not a pointwise fieldwise assumption and an Abelian comparator with commuting plaquettes identically fails this test. No order-one absolute angle is asserted.

## 3. Genuine positive-frequency weight of this neutral composite

On the target link e, the other factor V is fixed and U is isometric to the link variable. For a rank-two orthogonal projection on S³, |∇g|²=4g(1−g) by projecting the Euclidean derivative onto the tangent. Thus |∇_e C|²=64 |Im V|⁴ g(1−g), including zero by continuity when V is central. The positive probability event gives E_σ|∇_e C|²≥c_b κ^−3. Pack m≥cV translated copies of these bounded patches with disjoint link sets on the cubic box (take length-two cell blocks in each direction without wrapping; for sides at least three a fixed density remains). For each copy keep the full actual Wilson interactions; the packing only ensures derivative contributions of different *marks* are disjoint. Define F=κ²/√V Σ_i (C_i−E_σ C_i). Its original physical vacuum or Gibbs positive-frequency measure μ_F uses the differences E_j−E_i>0 with weights (σ_i−σ_j)|F_ji|². The actual Wilson kinetic sum rule yields
```
∫ ω μ_F(dω) = (1/2) E_σ[F,[H,F]]
            = a E_σ|∇F|²
            ≥ c_b a κ^4 m κ^−3/V ≥ c′_b.
```
This moment is in lattice Hamiltonian units. Smooth functions on the compact configuration space preserve the physical smooth core; elliptic eigenfunction bounds and the finite-box heat trace justify the thermal sum. There is no rank factor, omitted color or cutoff on common thermal energies. The result is specifically for this transverse two-plaquette mark on a positive-density packing, not the complete homogeneous original stress or all translates with overlapping links. The proof controls only a lower first moment; it could be carried wholly by high frequencies. Gauge invariance and a genuinely nonzero non-Abelian signal do not show its mixing into the target normalized stress. Thus neither a gap nor finite inverse fifth follows. A decisive next test is the actual mixed complete stress/composite response on the same physical low band, retaining the sign and both terms of the exterior decomposition.

[Exact gradient and packing checks](verify-wilson-thermal-scale-neutral-commutator-2026-12-18.mjs) (2,543,079 assertions) and [theorem-level attribution](manuscript-partial-color/PAPER-I-NEUTRAL-COMMUTATOR-PRIORITY-2026-12-18.md).
