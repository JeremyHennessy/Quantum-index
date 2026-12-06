# A rational grid certificate improves the 25-cut survivor upper bound to 80.09%

December 6, 2026 UTC • Track B • base `641356bbc6e4077e80450469ad071be371e9d4cd`.

For six equal SU(2) carriers and inclusive cutoff K=floor(n/4), the fully mixed family of 25 pair/triple cuts has

**limsup dim(ker_all)/D_n ≤ 6561/8192 = 0.8009033203125.**

Here D_n=((n+1)³+(n+1))/2. This improves the [earlier 311/384 certificate](MIXED-LEADING-OPEN-REGIONS-2026-12-06.md), replacing its two-region contribution rather than adding to it. It does not assert existence of the limiting fraction. Compare the lower bound in the existing [matching audit](FULL-MATCHING-RELATION-CANDIDATE-2026-12-03.md). The result concerns invariant dimensions, not Wilson energies.

## Affine representation of the exact feasibility tests

The [classical bracket noncrossing basis](https://arxiv.org/abs/math/0505096) and the project's [cyclic analysis](NONCROSSING-UPPER-2026-12-03.md) establish the starting cyclic rank: six adjacent pairs and three contiguous triples 012, 123, 234 give removed dimension R_cyc with asymptotic fraction 11/64. Each is spanned by its soft noncrossing columns, so their union has distinct stack-leading openings. With fixed monomial order, leading exponents are the ordered opening counts o, also for products with crossings. Any products with distinct openings outside that union add directly to the lower rank certificate.

Work at rational grid scale D=64, taking coordinates o=(D,x,2D−x−z−w,z,w,0). For slot j let c_j=D−o_j and S_j=Σ_(i<j)o_i−Σ_(i≤j)c_i. Bounds 0≤o_i≤D and S_j≥0 characterize forward bracket opening feasibility (after integral dilation): each vertex takes its closing demand from the previous supply; all earlier slots can send to it; total supply then equals demand. A reservation of k=7D/8 brackets on pair (l,u), l<u, is feasible iff o_l≥k and c_u≥k and S_j≥k for l<j<u, in addition to ordinary feasibility. Indeed subtract k from supply at l and demand at u; only the strictly intervening prefix constraints are reduced by k. These inequalities are necessary and sufficient, with integer greedy construction on every integral scaled opening. At grade n=DL the reserved internal brackets give an invariant factor [lu]^(7n/8), leaving at most n/4 units of combined degree on the pair. Its diagonal representation then has no highest weight greater than n/4, so the whole invariant product belongs to that pair's soft range.

To exclude the old cyclic columns, use the following affine tests on the stack graph for these openings:

- The adjacent nonwrap pair (i,i+1) has min(o_i,c_(i+1)) internal brackets, because the stack closes the most recently opened strands first. Either bound less than k excludes it.
- The wrap pair (0,5) has min(S₁,S₂,S₃,S₄) internal brackets. The o₀ strands sit at the bottom and survive exactly to the minimum post-closing depth through the intermediate vertices; vertex 5 closes the remainder. One S_j<k excludes it.
- For each interval triple [a,a+2], define net N_a=Σ_(a≤i≤a+2)(2o_i−D). Its incoming exterior count equals the maximum over j in that interval of c_j−Σ_(a≤i<j)(2o_i−D). This is the largest cumulative deficit before opening at a site, found by running the last-in/first-out stack inside the interval with zero initial internal strands. The exterior outgoing count is incoming plus N_a. Thus any one affine witness N_a+2[c_j−Σ_(a≤i<j)(2o_i−D)]>D/4 rules out that triple's soft range.

All witnesses are sufficient uniformly on a closed rational cube if valid on all its vertices. Choosing one fixed witness per excluded cut is important: checking pointwise disjunctions at vertices would not suffice to certify an entire cube.

## Reproducible rational count and the bound

For every integer grid cube in [0,64]³, check its eight vertices. Require ordinary forward feasibility, all nine cyclic exclusions (one consistent affine witness per cut), and one fixed reserved pair feasible throughout. The [exact certificate](verify-mixed-leading-rational-cubes.mjs) checks all 64³ cubes using integer comparisons. It obtains 3,568 eligible open cubes. The first eligible witness in the stated pair order is (0,3) for 2,000 and (2,4) for 1,568. A further check takes the interior midpoint at grade n=128, constructs both the noncrossing stack graph and a graph with the required reservation, and measures crossings of the actual nine cyclic cuts and the certified pair. All 3,568 midpoint checks pass. The certificate does not count any additional boundary points or use a numerical rank tolerance. A separate internal reviewer independently implemented the eight-corner selection and reproduced the cube count.

On grade n=64L each cube interior contains exactly (L−1)³ integral openings and interiors are disjoint. Each opening contributes one independent new leading term outside the cyclic union. Thus
```text
rank(sum all 25 soft ranges) ≥ R_cyc + 3568 (L−1)^3
limsup survivor fraction ≤ 1 − 11/64 − 2·3568/64³ = 6561/8192.
```
The [rank-stability theorem](NEIGHBORING-MIXED-RANK-STABILITY-2026-12-05.md) transfers the bound from multiples of 64 to all equal grades and nearby unequal even-total labels and quarter thresholds, since the perturbations contribute o(n³). No claim of rank equality, preciseness of this conservative grid volume, or independence of directions with repeated leading openings is made. The grid method uses established invariant geometry; originality of the quantitative full-family certificate remains unresolved. The frozen manuscript is unchanged and remains at readiness B. This is not a result about the physical spectrum.
