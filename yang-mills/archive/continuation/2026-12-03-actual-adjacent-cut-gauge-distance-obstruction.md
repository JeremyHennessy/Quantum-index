# Adjacent rough Wilson slices are far apart even modulo gauge and center

December 3, 2026. This is a lower bound in the **actual joint isotropic periodic compact SU(2) Wilson law**, not a smooth prescribed-field test. It checks whether the [native small cut rotation bound](2026-12-03-actual-native-uncompensated-cut-motion.md) can directly compare genuine adjacent site slices after removing gauge differences. Under the ordinary law, even their folded local plaquette classes typically differ over a positive fraction of the cut.

## Uniform folded class-angle anti-concentration of one true Wilson link

Write SU(2) as the unit quaternions S³ and let r(q)=arccos Re(q) be its class angle in [0,π]. The folded angle b(q)=min(r(q),π−r(q)) is the distance to the identity in the bi-invariant quotient metric on SO(3) induced by the unit sphere (angles scaled accordingly). It is invariant under conjugation and multiplication by a center sign. At β≥1 every actual single-link bath, after left/right translates or inversion, is vMF with some center and concentration 0≤κ≤6β. Its density relative to Haar is ≤C(1+κ)^(3/2); a ball around its own center of radius R/√(1+κ), capped by π, has complement mass at most 1/4 for a fixed absolute R. Both statements follow from the radial Haar integral, the quadratic chord cost, and the cap volume; no exterior regularity is needed. See [Kent's high-concentration comparison](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/limiting-behaviour-of-the-von-misesfisher-distribution/25BA567C53FE52559B94937CD327D6C2) for the classical concentration context.

There is a uniform geometric improvement over using the global density bound alone. The S³ latitude r is an S² of Euclidean radius sin r in its imaginary-coordinate slice. Its intersection with a geodesic ball of radius R_b on S³ projects into a Euclidean ball of radius at most R_b. If the intersection is nonempty, move the projected center to one intersecting sphere point and double the radius. The spherical area is bounded by C R_b² (or the full sphere area if smaller). Integrate in r; geodesic distance to the pole has unit gradient off the two null poles. Thus the Haar volume of a shell of width w inside the center ball is ≤C R_b²w, uniformly even near r=0 or π. Folding the class angle produces at most two such intervals. With w=δ/√β, multiplying by the vMF density and adding the exterior-of-center-ball probability only once yields
```
sup_(κ≤6β, centers, q₀) Pr(|b(U_e)−q₀|≤δ/√β) ≤ 1/4 + C_R δ ≤ 1/2
```
for a fixed sufficiently small δ>0. Left/right multiplication of the bath by known Wilson links just changes its center; the same inequality holds for the corresponding loop product.

## Adjacent genuine site slices: no small global gauge rotation

Let U,V be two distinct adjacent complete spatial site slices of a periodic Wilson lattice with side L in the three cut directions. Choose m≍L³ positively oriented spatial plaquettes on V in separated patches; supports are pairwise edge-disjoint. Set one active pivot edge in each, with buffers so no ordinary Wilson face contains two active edges. Freeze all other links, including the entire U slice and temporal crossings. The conditional Wilson law of the pivots is exactly the product of their compact one-link baths. In each plaquette its three inactive edges are fixed; compare its folded angle with the corresponding (now fixed) U plaquette. The preceding estimate gives conditional probability at least 1/2 of a mismatch >δ/√β. The indicators are conditionally independent, so Chernoff pays failure exp(−cm) of at least m/4 such mismatches, uniformly over this full inactive exterior. After averaging, this is an ambient two-slice statement.

On compatible pages these mismatches occur on thermally ordinary faces as well. Use the existing joint marked Wilson action moment on the 2m fixed faces in the two slices. For fixed large K, the event that ≥m/8 of them have βh_p>K costs ≤2^(2m) exp[−(tK−C)m/8] by a union over deterministic marked subsets and the actual joint moment. Take K sufficiently large. Then at least m/8 pairs have both scaled action prices ≤K and a folded mismatch. This supplement is optional for the distance bound; it makes explicit that the comparison is not driven by rare large-action plaquettes.

For any site gauge g on V, and even with arbitrary independent link sign choices on either slice, the projected SO(3) class angle of every plaquette is unchanged. Product triangle in the bi-invariant quotient metric gives
```
|b(U_p)−b(V_p)| ≤ d_SO3(U_p,V^g_p) ≤ Σ_(e∈p) d_SO3(U_e,V^g_e).
```
Cauchy and disjointness give the following simultaneous lower for all periodic gauge choices:
```
inf_g Σ_cut edges d_SO3(U_e,V^g_e)^2 ≥ c L³/β
```
outside probability exp(−cL³). The same result then holds for SU(2) link distance even after independently optimizing link signs. No measurable gauge selector or gauge-fixing approximation was used.

A genuine path of rotations ending at this second slice has integrated Euclidean edge-speed norm at least the square root of this bound, by the product metric and Minkowski; even arbitrary intermediate gauge choices cannot erase the endpoint lower bound. At fixed positive physical volume L≍a⁻¹, the dimensionless quadratic rotation budget β times the squared distance is of order at least a⁻³ under the real adjacent-slice joint law. The small-flow comparison requires a budget tending to zero (and a logarithmic allowance for ordinary cut measure). It therefore cannot be applied to genuine adjacent **microscopic** slices as a black-box gauge alignment.

For the positive weight f(C)² of the [actual normalized cut source](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md), transfer this exponentially small failure only after averaging: the tilted probability is ≤||F||∞²/||f||² times the ordinary bound, with the true polynomial source envelope and a positive fixed reflected anchor. No claim is made about the conditional heat bath under this tilt, or about arbitrary couplings of equal one-slice marginals. A coupling of coarse variables or a source-specific cancellation may still work. The discrepancy isolates real short-scale noise rather than proving that the native scalar is sensitive to all of it, that a retained neutral mode is massive, or that stress correlations fail to decay. No inverse moment follows.

Independent internal review checked the shell geometry, actual conflict-free conditional product, and uniform gauge/center lower. [123,000 finite geometry checks](2026-12-03-verify-folded-plaquette-anticoncentration.mjs) verify the latitude area estimate and local sum inequality, not a Wilson simulation.
