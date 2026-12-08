# A per-stencil guard can overlap the full native Wilson source

December 8, 2026 UTC · Track A C/D1 · actual compact isotropic Wilson law. The [antipodal guard bound](2026-12-08-native-antipodal-guard-forward-bohr-bound.md) uses a separate reflecting plane between the source and guard; it cannot cut through the source. For connected large-action clusters of logarithmically growing microscopic size, a different argument permits each intervention to **overlap the stencil it edits**. It controls the complete signed source in the original forward window, with the correct physical normalization and no union over all source sites. It does not pay the typical neutral block or the uncut infrared moment.

## Exact scale and allowable local edits

On a compatible original even Wilson torus take the real, full grade-four scalar packet given by a fixed smooth signed smearing, within one time half and at fixed positive time clearance from both site planes. Use the mesh a, unchanged normalized transfer A=T/||T||, Z=Tr A^N and the original Wilson law. The classical positivity and gluing refer to [Osterwalder–Seiler](https://www.sciencedirect.com/science/article/pii/0003491678900398) and [Lüscher](https://bib-pubdb1.desy.de/record/396349), not a changed or conditioned action. Write the exact [native scalar cylinder](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) as Θ_a(x)=α_a+Φ_a(x), Φ_a(x)=a^(-4)b_a Ψ_x with its true running scalar factor and fixed bounded stencil Ψ_x. The known subpower envelope on the matched pages means sup|Φ_a|≤C_ε a^(-4−ε) for every ε>0 on its ordered tails. The deterministic quadrature weights w_a(x)=a^4 f(ax) have bounded ℓ¹ mass S_f (the same proof works for any qualified weights with the displayed mass explicit).

For each x pick at most r_0 root cubes meeting its fixed microscopic stencil; r_0 does not grow with the number of x. Call a cube bad when any face has βh_p≥K, h_p=1−Re U_p. Let E_x(ℓ) mean that one of those roots belongs to a connected bad component of at least ℓ cubes in the **full** periodic lattice. Any such component contains a connected ℓ-cube witness containing the root, thus at graph distance at most ℓ−1 from that root. Conversely the witness implies the event. It suffices to read the ball of that radius in the full cube graph, including the link clearance to evaluate its faces. This is not truncating a genuinely nonlocal condition at an arbitrary endpoint. For ℓ=O(log(1/a)) and a fixed-degree local cube adjacency, both the event and the modified stencil stay on their source half for all small a. Supports can overlap entirely within that half.

Allow any real gauge-invariant local correction d_x satisfying |d_x|≤C_ε a^(-4−ε)1_{E_x(ℓ)} and supported on the same local neighborhood (or any fixed enlargement still inside the chosen half with the same physical guard). Deleting Φ_a(x) only there is one example; replacing it by another bounded normalized value only there also qualifies. Keep α_a exactly untouched. Multiplying the entire Θ_a by a veto would turn the identity coefficient into a random mark and is not what is proved. Define D=Σ_x w_a(x)d_x and F_keep=F−D. This is one approximation to the complete native source under the same law, not a new reference token or a balance split whose separately amplified terms must be estimated.

## Joined reflected witnesses, then the signed mark

Use the [original-period joint Wilson face moment](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md), with its factor 1+log(2+β)/N bounded on the pages considered. Write C_* for the resulting per-distinct-face cost and δ>0 for an admitted fixed tilt. A joint witness for E_x(ℓ) and θE_y(ℓ) has at most r_0²[D_b^(2(ℓ−1))24^ℓ]^2 choices, where D_b is the graph-degree bound. Assign one bad face per witnessed cube. The number of distinct faces per witness is at least ℓ/4 (a face is incident to at most four cubes). Since the witnesses lie strictly in opposite halves, the two face sets are disjoint even if the projections parallel to the plane coincide. Applying the joint moment to their union gives
```
P(E_x(ℓ) ∩ θE_y(ℓ)) ≤ r_0² exp(−2cℓ),
c = δ(K−C_*)/4 − log(24 D_b²) > 0
```
for K chosen sufficiently large. No conditional independence of the Gibbs events and no arbitrary exterior law is used.

Let H_D be the whole half insertion with D, including exactly the same half action and original end planes. Reflection gives Z^(-1)||H_D||_HS²=E[D θD]≥0 for this real signed insertion, including when the operator is not time symmetric. Expand the signed smearing and take absolute values of the individual *pair weights*, not of the original source as a new operator. The preceding two-witness estimate gives
```
||H_D||_HS/√Z ≤ S_f C_ε r_0 a^(-4−ε) exp(−cℓ).
```
This keeps the full rare exponent after the square root. In contrast, vetoing the entire signed packet whenever any constituent stencil has an alarm uses a root set growing like the four-volume in lattice units and can charge an extra factor O(a^(-4)) in this norm. Applying the local edit inside the linear source smearing is the point that avoids that root count. No relative estimate for a raw attenuated Wilson loop is implied.

## Transfer to the original frequency comparison

Use the same short-pad-calibrated positive forward window as the [antipodal comparison](2026-12-08-native-antipodal-guard-forward-bohr-bound.md): if ω=a^(-1)log(λ_j/λ_i)>0, the half-insertion square is weighted by f_win(ω) exp(ah ω)/Z, where h is twice the short blank length from that construction. Keep the initial placement and the fixed physical short pad; the expanding microscopic support of the edit need only fit the original half, not fit the original local block. This is a common calibrated comparison of operators on the same half, not an identification of the edited mark with a new fixed local clock. For a nonnegative filter supported on 0<ω≤Ω, the reverse triangle inequality gives
```
|sqrt(W_fwin(H_keep))−sqrt(W_fwin(H))|
   ≤ ||f_win||∞^(1/2) exp(ahΩ/2) S_f C_ε r_0 a^(-4−ε) exp(−cℓ).
```
This includes all common thermal energies. With ℓ=ceil(κ log(1/a)) it is O(a^(cκ−4−ε−qγ/2)) for a filter bounded by ω^(−q) on a^γ≤ω≤Ω, with fixed Ω,q,γ, bounded physical short pad, and fixed source. Moreover, on tails where the actual unedited separated reflected source norm is bounded, the **difference of the squared weights** is O(a^(cκ−4−ε−qγ)) when κ is large enough: bound the sum of the square roots using the unedited norm plus the displayed difference. A nonzero independently qualified separated anchor similarly permits division by that fixed source norm, not by an arbitrarily small individual band. This neither removes the cutoff at finite a nor equates this Bohr filter with the missing invariant-mass measure.

## Assessment and next actual test

The new scope is an overlap-capable near-source cleanup with an O(a log(1/a)) physical neighborhood and no extra source-volume prefactor. It does not remove ordinary small connected bad clusters, nor justify conditioning the Wilson law on all remaining faces being good. It does not verify nonflat typical transported curvature, exterior neutral propagation, or the missing stress inverse moment. A massless hidden transverse mode independent of these rare events is unaffected; the Maxwell, logarithmically improved gapless, perimeter and rare-relative counterexamples remain consistent. The next decisive step is an actual interacting estimate for the **retained** complete local mark in typical nonflat fields, using the admissible cleanup only where needed. Do not keep shrinking the rare-budget exponent in place of that test.

[Fixture](verify-native-overlapping-log-stencil-guard.mjs): 10,500 exact cube/face incidences, 9,600 independent induced-ball versus whole-component comparisons, 7,000 reflection-clearance checks, 40 exact reflected signed Gram identities, 40 signed pair bounds and 4,455 integer filter margins. The finite signed transfer fixture corroborates the operator gluing algebra; it is not a gauge-field simulation. Separate referee pending. No manuscript, production, threshold or originality claim.
