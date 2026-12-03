# Stable singlet bounds for asymptotically equal, mixed-parity carriers

December 3, 2026. Extend the sharpest [equal-label results](NONCROSSING-UPPER-2026-12-03.md), not just the older five-matching bound. Let n_i≥0 be six integer highest weights, total even, h=max_i|n_i−n|=o(n) for integer n→∞, and K/n→1/4. The bound in this limit is still
```
871/1536 ≤ liminf relative common-kernel dimension
         ≤ limsup relative common-kernel dimension ≤ 53/64.
```
The finite lower and upper numerators in this proof differ from the corresponding equal-label formulas at the same n,K by O((h+1)n²), on a fixed sufficiently small relative neighborhood of n_i=n and K/n=1/4. Elsewhere use the finite tests below. Odd total has no invariant space and no fraction is defined. No physical energy assumption is imposed or inferred.

## Finite labels, brackets and Hermite independence

For e={i,j}, put a_e=ceil((n_i+n_j−K)/2) and assume 0≤a_e≤min(n_i,n_j) for the following finite lower argument. The possible pair labels run from |n_i−n_j| to n_i+n_j by two; divisibility of the invariant bracket polynomial by [ij]^(a_e) characterizes exactly the soft range. Indeed multiplication by this determinant realizes the tensor product of degrees n_i−a_e,n_j−a_e as the sum of the low irreps, preserving the lower endpoint and decreasing the upper endpoint to the largest allowed label of correct parity. If the cutoff admits no label, the corresponding range is zero. In the asymptotic regime all a_e satisfy the stated admissibility eventually, and a_e=(n−K/2)+O(h+1).

Let R_e be rank of U_e, R_S the rank of a 3+3 soft cut, and J_m the dimension of the triple pair intersection F_m for a perfect matching m. By distinct prime determinants, factor the three matching powers simultaneously; the remaining degree at a vertex i is n_i−a_(matched pair). Thus J_m is an ordinary invariant dimension with those degrees (their sum remains even). For each pair slot e and each choice of remaining vertex v, the three matchings through e produce three generic distinct partner linear forms L_(vp). After fixing the other spinors generically the three subspaces in the v-variable have the form L_(vp)^(a_vp) Sym^(n_v−a_vp), in degree n_v. They are direct if
```
n_v+1 ≥ Σ_(three partners p) [n_v−a_vp+1].
```
This is exactly the Hermite/CRT proof with possibly unequal jet lengths: the three prescribed jet orders are n_v−a_vp; their total number of independent conditions fits into homogeneous degree n_v. In the near-quarter range each jet length is K/2+O(h+1), so the test holds for large n. For each fixed slot it suffices to choose one admissible v. Hence by the same slotwise argument all 15 perfect-matching relation families remain independent, now with individual dimensions 2J_m rather than assuming common dimension. Singletons and complementary five-leg tests vanish if min n_i>K. A finite lower bound is
```
max(0, D − Σ_all 15 pairs R_e + 2 Σ_all 15 matchings J_m − Σ_ten triple cuts R_S).
```
There is no inferred degeneracy, parity equality between distinct carriers, or pairwise orthogonality of noncommuting cuts.

## Exact cyclic subfamily for the upper

The same noncrossing stack basis works in differing degrees n_i, using the degree of each actual vertex in its Clebsch–Gordan step. At each cyclic interval the crossing height filters exactly the low range by membership plus the prefix/suffix multiplicity count. The boundary pair union remains exact inclusion–exclusion over the six edges, nine disjoint edge pairs, and two perfect matchings **with their own ranks**. Two overlapping boundary pairs cannot coexist if min n_i>2K: for two such soft cuts S,T sharing vertex i, every edge incident at i crosses at least one of S,T. The same inequality at the single vertex of S∖T excludes simultaneous soft contiguous triples after rotation or complement whenever min n_i>2K. Each boundary pair crossing a triple needs at least a_e>K crossing factors, eventually automatic near quarter cutoff. A wholly internal soft pair leaves total residual degree n_i+n_j−2a_e≤K on those two vertices, so the third vertex contributes at least n_k−K>K crossings; complements handle the outside case. Thus the three distinct contiguous triple low supports are disjoint from each other and from the boundary pair union. Add their exact ranks. Subtract that computed union rank from D for the upper. For finite inputs use both min n_i>2K and min_e a_e>K for this formula.

## Quantitative count comparison, including mixed parity

For fixed matching m, the invariant count is a count of three labels j_1,j_2,j_3 in their three actual pair intervals, satisfying triangle inequalities and total even parity. Since each j inherits the parity of its pair weight sum, their total parity is automatic. Put j_s=2z_s+p_s, p_s∈{0,1}; the z lattice is identical for the equal-label comparison. Rank of one pair (choose any matching containing it), rank of two disjoint pairs and J_m are this count with the indicated subset j_s≤K. For either half of a triple cut choose one coupled pair label on each side and the one shared triple label k≤K; their three parities are fixed by actual weights and match on the two triples because the total is even. Their admissibility is again finitely many two-step Clebsch–Gordan inequalities in three integer variables. Writing the three variables with their respective affine parity offsets uses the same integer lattice as the equal-label comparison.

For each count the variables lie in a box of side O(n). All right sides of the finitely many fixed-normal affine inequalities change by O(h+1); their normals do not change. Membership can change only in finitely many O(h+1)-thick boundary slabs. Choose a nonzero coordinate of each normal and fix the other two; there are O(h+1) possible integer values of that coordinate, and O(n²) choices of the others. This proves the O((h+1)n²) estimate for D and all individual terms. Consequently D~n³/2 and the stronger equal-label limiting fractions persist. This is a finite-dimensional boundary count, not any claim of thermal typicality.

[Exact arithmetic fixture](verify-unequal-carriers.mjs): at n=192, weights (189,190,191,193,194,195), K=48, the invariant dimension is 3,591,951; the old five-matching lower 1,853,317 is reproduced. The new lower is 1,963,165 and the cyclic upper 2,947,057. These are integer certificates for the displayed bounds, not the exact full common-kernel rank. The classical bracket and polygon constructions are in the [literature register](LITERATURE.md); the quantitative robustness claim is candidate research pending priority audit. No external review or mass-gap claim.

An independent full character convolution check at weights (8,8,9,9,10,10), K=2, gave D=486, ΣR_e=350, ΣR_S=64, ΣJ_m=25, and selected cyclic rank 165; finite bounds are 122 and 321. The separate referee checked the unequal jet lengths and even-total parity argument. Neither computational check claims an exact all-cut rank.
