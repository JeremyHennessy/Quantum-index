# Equal antipodal Wilson slabs pay the projected norm exactly; unequal slabs need more than reflection

2026-12-02 UTC. This obtains an actual finite-norm projection for the complete balanced planar geometry of the pinned trace, and gives a positive-transfer counterexample to moving that norm to a local/unbalanced collar solely by reflection. It supplies neither support separation nor long-distance decay.

## Actual exact equality for the equal two-plane collar

In a native periodic page, take a spatial lattice axis as propagation axis and place two complete transverse site cuts half a period apart. The cut variables include all transverse links on both cut planes. Normal and interior links are integrated; split within-plane action weights equally into the adjacent kernels, as in the [actual bare spatial transfer construction](2026-12-02-spatial-trace-transfer-commutator.md). The source keeps its physically normalized signed smearing and has positive physical distance from both cuts. Adjacent kernels use the same full cut Haar reference density. Write K(a,b)>0 for the real vacuum kernel of the first half and N_F(a,b) for the same kernel with the actual source inserted. The opposite vacuum half is its reflected transpose, so its factor at the matched pair of cut values is K(a,b). The joint cut marginal has density K(a,b)^2/calZ, and the exact projected source is N_F(a,b)/K(a,b).

Hence its squared ordinary cutoff norm is exactly
$$
 E\left[\left|N_F(a,b)/K(a,b)\right|^2\right]
     = \frac{1}{\mathrm{calZ}}\int |N_F(a,b)|^2\,dH(a)dH(b).
$$
Reflection with complex conjugation if necessary makes the inserted opposite half the adjoint of the first, so the right side is the genuine finite periodic planar **reflected separated** pairing. Centering or exact signed translation differences preserve the identity. This is cancellation of the whole two-cut denominator, not a lower bound on an individual vacuum kernel.

At a fixed physical near plane, place its antipode far enough away that the original compact smearing and its nearby spatial mirror remain fixed, separated, nonwrapping physical tests. Grid align cuts and translates as in the [positive spatial cut norm](2026-12-02-positive-spatial-bare-cut-trace-moment.md); the pinned torus periods are even. For a lattice approximating a fixed physical near plane the translated test is qualified by the same matched finite spatial normalization. Then in the prescribed order (mesh at selected fixed page, then increasing page), the already available separated pairing controls each **individual balanced planar projection norm**. The far cut recedes but is not the one reflecting the fixed packet nearby. No upper on ||F_proj G_proj||₂ or coincident bare moment follows.

Complementary equal half-slabs with F and G on opposite sides preserve their full covariance by the [bare cavity identity](2026-12-02-bare-local-collar-source-projection.md), but **both projections now depend on the same two complete plane variables**. This does not produce disjoint source supports in the positive activation graph. Two distinct half-period slabs on a circle cannot have both disjoint interiors and disjoint cuts. This is the concrete tradeoff: the same geometry which cancels the norm denominator cannot be inserted into the disjoint local endpoint argument.

## Unequal width is a genuine relative kernel problem

For an inner slab of length R and complementary length S the ordinary projection norm contains
$$
 \frac{1}{\mathrm{calZ}}\int |N_F(a,b)|^2
                 \frac{K_S(b,a)}{K_R(a,b)}\,dH(a)dH(b).
$$
There is no equality to the Hilbert–Schmidt norm from positivity alone, nor is the ratio uniform just because both physical widths are bounded and positive.

Here is a reflection-compatible abstract transfer falsifier, not a Wilson system. Take the continuous-time symmetric graph walk on the path of n+1 states {0,...,n}, rate one on each available edge, and use its positive self-adjoint semigroup K_t=exp(−tH). The Laplacian norm is at most four. Uniformize at total rate two: the n shortest successive jumps give K_S(0,n)≥exp(−2S) S^n/n!, whereas the Poisson tail for at least n potential steps gives K_R(0,n)≤(2R)^n/n!. Thus the ratio at this pair grows exponentially for any fixed S>2R, compatible with a fixed positive total period.

Use a source on a central fixed physical time section of width 2s which selects its endpoints (0,n) or (n,0), divided by K_(2s)(0,n); its transfer insertion is exactly B=|0><n|+|n><0| with Hilbert–Schmidt norm √2. Take a centered signed combination of translations within the inner slab: average shifts by +h and −h, then subtract the centered placement. Its numerator is
$$
 N=\tfrac12(K_{m+h} B K_{m-h}+K_{m-h} B K_{m+h})-K_m B K_m
$$
with R=2m+2s and 0<h<m chosen small and fixed, so both physical buffers are positive. The sign and reflection symmetry are exact. Every qualified planar separated two-point of this signed packet stays bounded: the semigroup contractions surround fixed-rank B, each Hilbert–Schmidt term has size at most √2, and the periodic partition is at least one. This works for fixed physical times and fixed outer pages; no unnormalized point measurement scaling is used for the transferred insertion.

At (0,n) the main contribution to N is K_(m+h)(0,0) K_(m-h)(0,0)−K_m(0,0)^2 by path-reflection symmetry; the additional endpoint-crossing products are superfactorially small. At t=0 the second derivative of log K_t(0,0) equals the endpoint spectral variance of H and is one. Because ||H||≤4, this second derivative is ≥1/2 on one uniform small fixed time interval. Thus the main difference is at least a positive constant times h² independent of n. As the periodic partition is at most n+1, the unequal projected squared norm has lower bound c exp(−2S)(S/(2R))^n/(n+1), diverging. If desired, let n grow no faster than sqrt(log(1/a)) in a nominal mesh a; the raw insertion's amplitude scales at most exp(O(n log n)), subpower in 1/a. This source is an abstract slab endpoint reading, **not** the pinned local stress or a field obeying the Wilson normalization data. The counterexample only rejects a transfer-positivity-plus-planar-bound inference.

Therefore the buffered local source plan has one exactly controlled, but support-overlapping, geometry. To find a usable norm with separated support needs a Wilson-specific cut-kernel comparison or a representation-stable signed influence method that does not need a local ordinary product norm. No new long-distance response, additional inverse trace moment or mass-gap conclusion. Independent internal checks confirmed both equal and unequal cases; eight uniformized path walk calculations checked the ratio and signed matrix entry numerically.
