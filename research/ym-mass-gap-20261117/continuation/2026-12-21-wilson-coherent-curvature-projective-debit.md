# Coherent curvature defeats uniform pointwise projective contraction of the exact Wilson step

December 21 UTC · Track A C/D1 · Genuine isotropic compact SU(2) one-step kernel in the full Gauss and even winding center sector. A quantitative obstruction to worst-endpoint comparison, not to a source-weighted contraction or a physical gap.

The previous [flat even-winding affinity](2026-12-20-wilson-even-winding-flat-affinity.md) was an integrated fourth-order statement at a fixed lattice and β. Here actual small coherent curvature gives a nonperturbative cross-ratio lower bound that grows with spatial volume even when each link tends to identity. The connection form is the original one-step Wilson kernel, as in the [native transfer](manuscript-partial-color/MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), not an independently chosen rotor coupling.

## Actual gauge integral and inescapable plaquette debit

On the periodic spatial L³ lattice L≥3 let V=L³. Choose U_e=1, and choose the second endpoint W to be constant per direction with W_1=exp(iθ), W_2=exp(jθ), W_3=1 for orthogonal imaginary unit quaternions i,j. Let z_e∈{±1} be any flat center seam used by the even winding projection. The temporal angular weight in the off-diagonal U,W kernel is ∫∏dq_x exp(−β J), after pulling out exp(3βV) and link normalization, with
```
 J = (1/2) Σ_e |q_x z_e W_e − q_y|².
```
This follows from the real SU(2) scalar product; taking the other orientation replaces a product by its inverse or conjugate with no change of norm. For every 1–2 plaquette the absolute discrepancy of transported q around the boundary is |W_1 W_2 W_1^* W_2^*−1|=2 sin²θ. The seam signs cancel because they are flat. Telescoping is legitimate before integration: right multiplication by each quaternion preserves Euclidean norm, so the discrepancy is at most the sum of the four edge errors. Squaring and Cauchy–Schwarz give a lower bound sin⁴θ on the sum of four squared edge errors. Each 1–2 oriented spatial edge is in exactly two such plaquettes. Hence every q and every seam has
```
 J ≥ V sin⁴θ/4.
```
This retains genuine nonabelian curvature although the endpoint links are individually O(θ). In the commuting or Abelian comparator the plaquette discrepancy vanishes exactly: there is no positive bound of this form from the same argument.

## Entropy cost only extensive, not β¹·⁵ per site

Write D(U,W) for the full temporal integral averaged over flat center twists, with common exp(3βV) and the common temporal link normalization omitted. For finite β≥1 each integrand is positive. Split the penalty βJ into two halves. In the first use the preceding curvature rule, and in the second discard all edges outside a spanning tree. For each tree leaf and its assigned unit-quaternion rotation, probability Haar integration is independent of the parent configuration; it gives
```
 h(β/2)=∫_(S³) exp[−(β/2)(1−Re q)] dq ≤ C β^−3/2.
```
The upper bound follows directly from spherical density proportional to sin²t and 1−cos t≥2t²/π² on t∈[0,π]. Leaf removal leaves one ordinary Haar root independent of the seams. Thus D(U,W) ≤ exp(−β V sin⁴θ/8)(C β^−3/2)^(V−1).

For either diagonal, keep only the trivial seam, of weight 1/8, and take all q in the S³ chord ball of radius β^−1/2 at the identity. The diagonal edge discrepancy is |q_x W_e−W_e q_y| (or the same formula with U); it is ≤2β^−1/2 regardless of W_e, by inserting W_e. The total penalty βJ is then ≤6V, and the Haar cap is at least c β^−3/2. In particular each diagonal integral is ≥e^(−C'V) β^(−3V/2)/8. Dividing **after** integrating therefore proves, for absolute constants,
```
 A := K_even(U,W)/sqrt(K_even(U,U) K_even(W,W))
    ≤ 8 β^(3/2) exp(C'' V − β V sin⁴θ/8).
```
Both endpoint magnetic half factors cancel in this ratio, exactly. So do their counterparts in any positive left/right similarity, including the normalized original vacuum Doob transform. There is only one unmatched tree-root entropy term, (3/2)log β, not a per-vertex log β loss. An important distinction from deleting the entropy entirely is that β sin⁴θ must still exceed a fixed constant in this bound.

For θ=D β^−1/4 with fixed sufficiently large D and V/log β→∞, the bound is e^(−cV) along β→∞. Coupling-dependent θ can be taken below any fixed local chart radius eventually, while the endpoint 1–2 normalized plaquette action itself is only 2 sin⁴θ=O(β^−1). No ambient typicality is inferred from that last fact. The kernel is continuous and strictly positive, so at each regulator nearby open quotient neighborhoods witness the same projective lower bound up to arbitrary small error. Its projective diameter is at least −2log A by the two-by-two positive kernel cross ratio. By the standard [Bushell projective contraction identity](https://doi.org/10.1112/jlms/s2-6.2.256), the best Hilbert projective contraction coefficient on the invariant positive cone tends to one in this regime; one can obtain the cross ratio in that cone using positive approximations to orbit point masses since the projection-invariant kernel is continuous. This concerns projective contraction, not the actual spectral gap or an independently weighted mixing norm.

## Consequence for the unchanged stress

Exact center registration, small local links and keeping both diagonal kernels do not yield a uniform worst-endpoint contraction even at O(β^−1) per-plaquette coherent action. This is the actual Wilson transfer, but only on an explicit coherent two-endpoint family. We have not shown that these fields carry material equilibrium or normalized scalar stress weight, nor bounded the doubly retained source. A proposed multiscale bridge must quantify its source-weighted response with these fields included or with their influence proved negligible, rather than require a uniform pointwise bound. After the reduced-model clock tests, this gives a precise stop rule for the all-endpoint version of a compact-transfer comparison.

[Independent fixture](verify-wilson-coherent-curvature-projective-debit-2026-12-21.mjs): 43,960 quaternion and plaquette checks across five volumes, seven angles and eight flat seams. It is a floating-point algebra replay, not an integration or an external referee. Exact inequalities and scale choices are analytic.
