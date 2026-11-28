# Nonlinear active-boundary trace control at its linear scale, for small action

Use the included Wilson action S of the side-b open 4D cell (b≥2); pure-boundary plaquettes are omitted. Write D_A,2(h) for the infimum of the chordal counting L² norm of the prescribed active links under a common gauge on the active vertices. There is a universal finite C, independent of b and of all boundary data, such that for every completion U with S(U)≤b^(-3),
```text
D_A,2(h)² ≤ C b S(U).
```
The order b, in this small-action regime, cannot be lowered for this norm. The threshold on total included action is a hypothesis, not an event shown to be typical along continuum scaling. This is not an arbitrary-action O(b) estimate, a Hessian bound at an arbitrary background, or a continuum limit.

## Logarithms and comparison with the linear trace norm

Choose the averaged rooted gauge of the [nonlinear L² note](LOCAL-OPEN-CELL-AVERAGED-L2-GAUGE.md). The same gauge has the prior root-uniform maximum bound, so the visible distances obey `max_e d(U_e,I)≤C_0 sqrt(b S)` and `||d(U,I)||_2≤C_0 b sqrt(S)`. All logarithms A_e are therefore defined in the principal geodesic chart under our action hypothesis: more explicitly the pointwise chordal estimate is at most sqrt(6bS)≤sqrt(6)/b<2. In the unit-quaternion norm `|A_e|≤(π/2)d(U_e,I)`, preserving these two types of bounds. Use signed A_e on a reverse edge.

The additive curl of A is controlled by the true noncommutative Wilson action. Indeed, for one plaquette let its ordered signed logarithms be A_j, j=1,…,4. Taylor expansion at s=0 of the product exp(s A_1)…exp(s A_4) and its uniform second derivative bound yield
```text
|(dA)_p| ≤ d(U_p,I) + (1/2) (Σ_j |A_j|)² .
```
All undifferentiated factors are unitary, and the normalized Hilbert–Schmidt chordal norm and operator norm agree on unit quaternion linear combinations used here. Bound the remainder by `2||A||_∞ Σ_j |A_j|`. The square-sum norm of those last four-term sums is at most sqrt(24)||A||_2, since each visible link is in at most six faces. Hence
```text
||dA||_2 ≤ sqrt(2 S) + C_1 ||A||_∞ ||A||_2
         ≤ sqrt(2 S) + C_2 b^(3/2) S.
```

Now use the [identity linear active trace inequality](LOCAL-OPEN-CELL-STIFFNESS-LOWER.md), applied to each real Lie component of A. Its least positive quotient stiffness is at least 1/(16b), including b=2. The squared norm of the active restriction modulo gradients is thus at most `16b ||dA||_2²`: the actual A is a trial extension of its own trace. Let dφ be the orthogonal projection of A_active onto the active graph gradient space. Then
```text
||A_active−dφ||_2 ≤ 4 sqrt(b) ||dA||_2,
||dφ||_2 ≤ ||A_active||_2 ≤ C_3 b sqrt(S).
```
Fix φ=0 at one active vertex. We use a bound independent of the size of the active graph, rather than the bound from one shortest path. Inside the relative interior of a facet the active edges contain the Cartesian path grid on m^3 vertices, m=b−1. Its normalized product cosine eigenvectors have sup norm at most (2/m)^(3/2), and the nonzero Neumann eigenvalues indexed by k in {0,…,m−1}³ obey λ_k≥4|k|²/m² (use sin x≥2x/π for 0≤x≤π/2). Apply Cauchy–Schwarz to the eigenvector expansion of a potential difference. Its squared bound relative to the facet energy is at most
```text
Σ_(k≠0) |ψ_k(v)−ψ_k(w)|²/λ_k ≤ (8/m) Σ_(k≠0) 1/|k|² ≤ 56.
```
The last sum is bounded by 7(m−1) by grouping into max-coordinate shells, each with at most 7r² indices at radius r, and |k|²≥r². The same inequality holds for real Lie-algebra vector potentials componentwise. For m=1 the facet interior is a single vertex and no difference is needed. To compare arbitrary active vertices, take at most three facet interior traversals and at most six connecting edges: a junction is one step from each incident facet interior, and opposite facets can use a third normal axis. The triangle inequality gives ||φ||_∞≤C_7 ||dφ||_2 with a universal constant. Consequently ||φ||_∞≤C_8 b sqrt(S).

## Applying the gauge, not just subtracting a gradient

On an active edge v→w apply the gauge with vertex values exp(φ_v), using `U_e ↦ exp(φ_v) U_e exp(−φ_w)`. Its chordal distance from I equals the distance between exp(A_e) and exp(−φ_v)exp(φ_w). The exponential is norm-Lipschitz on anti-Hermitian matrices by the unitary Duhamel formula. For the second comparison, the product exp(−sφ_v)exp(sφ_w) has instantaneous left generator `Ad_(exp(−sφ_v))(φ_w−φ_v)`. Its difference from the fixed generator φ_w−φ_v has norm at most `2s|φ_v||φ_w−φ_v|`, by differentiating this conjugation. A second unitary Duhamel integration from 0 to 1 therefore gives
```text
d(exp(φ_v) exp(A_e) exp(−φ_w), I)
 ≤ |A_e−(dφ)_e| + ||φ||_∞ |(dφ)_e|.
```
Taking the active L² norm and using the two previous estimates bounds it by
```text
C_4 sqrt(bS) + C_5 b² S.
```
For S≤b^(-3), the extra term is bounded by a universal multiple of sqrt(bS). This yields the claimed fully group-valued trace bound.

## Sharp scale in the admitted action regime

For b≥4 put m=b−1 and θ=b^(-4). As in the visible counting-norm example, take only 1-links nonidentity, `U_1(x)=exp(θ(x_2−1)T)` for a unit generator, all other directions identity. Then `S=b²m²(1−cos θ)≤b^(-4)/2`. On the face x_3=0, in each slice x_4=1,…,m, take the nested disjoint (1,2) square perimeters wholly within coordinates 1,…,m as before. Every edge used is active. There are at least (m−1)/4 loops per slice, each of side L≥(m−1)/2 and holonomy distance at least 2θL²/π. In any gauge the sum of squared distances on its perimeter is therefore at least θ² L³/π². Summing disjoint loops gives a total at least `θ² m(m−1)^4/(32π²)`, and hence
```text
D_A,2(h)² / S ≥ (b−2)^4/(16π² b²(b−1)) ≥ b/(256π²).
```
This sharpness example has genuinely small total action. The action threshold, the boundary counting norm, and the omission of pure-boundary plaquettes are all essential to the scope of the result.
