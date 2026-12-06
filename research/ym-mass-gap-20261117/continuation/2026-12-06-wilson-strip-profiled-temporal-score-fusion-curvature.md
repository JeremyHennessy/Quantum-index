# The profiled temporal Wilson score sees fusion through a spatial second difference

2026-12-06 UTC · Track A C/D1 · base `d034957b30c1bd576c512acc9097c04b0e0c9a19`. The [actual uniform score](2026-12-06-wilson-strip-actual-coupling-score-fusion-cancellation.md) suppressed the leading bare fusion signal. A spatially varying, orientation-matched temporal coupling derivative on the same compact ladder exposes a more precise mechanism: the resonant transition sees the **second difference** of the source profile, not its value or slope. We compute its actual original-period weight in the complete two-loop band. This is a restricted anisotropic score result.

## Source and clock

Use the open SU(2) ladder with m faces, coordinate interval [0,m], horizontal edges on both sides of the strip and vertical rungs. The spatial coupling is ε=cβ⁻²>0, and now take m→∞ with m=o(β^(1/4)). Let g∈C²([0,1],R) and give every temporal plaquette associated to a spatial edge e the infinitesimal log-coupling rate w_e=g(midpoint_x(e)/m). Both orientations use the same profile evaluated at the geometric midpoint. Differentiate at the uniform temporal value β with the spatial ε held fixed. Write D=Σ_e w_e β∂_(β_e) K for the normalized kinetic derivative; deleting scalar raw normalizations changes only the plateau. Let H be β times the single exact derivative insertion BDB normalized on both sides by the square root of the actual two-loop cluster transfer, with direct transport to the kinetic cluster. This β is a stated score normalization for the thermal weak-anisotropy family, not the four-dimensional physical trace normalization. Use the same full transfer and original even N as in the [original-period Poisson calculation](2026-12-06-wilson-strip-poisson-thermal-bohr-band.md), mκ₁^(4N)→λ>0.

## Weighted projection estimate

The kinetic band at κ₁⁸ consists exactly of two nonadjacent fundamental face loops or one length-three fundamental perimeter. The [first-order resonance](2026-12-06-wilson-strip-resonant-two-loop-bohr-band.md) splits it into m−2 dimers and isolated pairs. After subtracting the kinetic cluster center and dividing log T by ε, the actual compressed operator differs in norm from the dimer matrix and isolated zeros by O(εβm²); its two separated ±1/8 spectral projections therefore differ from the kinetic dimer projections by O(εβm²) in norm. Dimensions are O(m²). These groups remain separated from each other and from the zero group.

For bounded w the global weighted derivative satisfies |D|≤C||w||∞(I−K) by the same one-link bound and exactly-one-failure inequality; the weight is carried on each summand rather than on the norm of their sum. For W=BUP and S=(I−P)W, energy-weighted leakage therefore gives ||S*DS||≤C_g ε²βm². The P/Q cross terms vanish because D is kinetic diagonal. On P the operator βD is diagonal: for each basis vector its value is κ₁⁸ times β²(∂_β log κ₁)Σ_occupied w_e. There are exactly eight occupied edges, and β²∂_β log κ₁=3/2+O(β⁻¹). Normalizing the two roots cancels κ₁⁸ up to O(ε), while PW−I=O(ε+ε²β²m²) from direct rotation and compressed V. Thus, for H₀ diagonal with entries (3/2)Σ_occupied w_e,
```
||H−H₀|| ≤ C_g (β^-1+ε+ε²β²m²).
```
This estimate uses the full normalized derivative, not the magnetic bare even mark. Both plus and minus projections have rank m−2, and a difference of two such projections has rank at most 2(m−2). Expand the cross-block error by changing one projection or the source at a time. In each term this rank bound pays the conversion from operator norm to Hilbert–Schmidt norm. The total error is O_g(√m(β⁻¹+εβm²))=O_g(m^(5/2)/β)=o(m^(-3/2)) under the stated m-growth assumption. No eigenvector matching inside a resonance group is needed.

## Exact contrast and the weighted limit

For the dimer from isolated faces i,i+2 to their enclosing rectangle, common edges cancel in the diagonal contrast. The separated pair has the two inner vertical rungs at i+1 and i+2; the rectangle instead has both horizontal edges of the central face, with midpoint i+3/2. Thus the contrast in H₀ is
```
(3/2)[g((i+1)/m)+g((i+2)/m)−2g((i+3/2)/m)] .
```
The off-diagonal element between the plus and minus eigenvectors is half this value, up to an immaterial sign. The uniform C² Taylor remainder gives 3g''((i+3/2)/m)/(16m²)+o(m⁻²). Summing the square over all dimers and taking the Riemann limit gives m³ times the squared leading cross-block norm → (9/256)∫₀¹[g''(x)]² dx. The Hilbert–Schmidt error estimate preserves this limit even when g''=0. In particular for affine g the leading contrast is exactly zero at every finite m, not just by averaging signs. A separate face-dependent *magnetic* score has leading matrix with each dimer weighted by its own middle-face rate, proportional to that dimer's swap matrix; it still commutes at leading order in this exact band, with no matching of the face rates required.

Let φ be bounded continuous nonnegative and supported in small disjoint neighborhoods of ±1/4 in the rescaled log-frequency difference. Only the opposite ± clusters can contribute for large β, and all their log-frequency differences converge uniformly to ±1/4 in the chosen orientation. The full-period half-period pair factors multiplied by m² converge uniformly to λ² exp(−λ). It follows that the actual restricted pair weight for H obeys
```
m^5 S_H(φ) → (9/256) λ² exp(−λ)
                · [φ(1/4)+φ(−1/4)] · ∫₀¹[g''(x)]² dx .
```
One nonnegative one-sided filter with φ(1/4)>0 yields a strictly positive coefficient for any non-affine g. The suppressed scale is not a consequence of an unwarranted average over all energies; it comes from the two replaced edges and the geometric placement of their source values.

This does not show any fixed-physical-scale or isotropic stress estimate: weak anisotropy, dilute clock, complete selected band only, additive bare action derivative, and matched orientation/profile all matter. Without midpoint matching a generic orientation-dependent profile can have an order-one dimer contrast rather than a second difference. Maxwell or other gapless theories can have derivative-suppressed probes; this source cancellation is not evidence of a mass threshold. Other common energies, exterior means, full signed stress and the missing inverse moment stay open.

[Exact arithmetic fixture](verify-wilson-strip-profiled-temporal-score-fusion-curvature.mjs): 23,138 checks of the midpoint finite differences, dimer contrast and commutation of face-weighted magnetic blocks.

Separate internal referee verified the midpoint coefficient, weighted transport and original-period restricted weight, including the rank-based conversion. Not external peer review.
