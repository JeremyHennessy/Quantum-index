# Exact opening-volume bound for all 25 soft SU(2) cuts

December 6, 2026 UTC · Track B · base `4d8665d23f64f6f96d7ae2f1f2b6e39037cebead`.

At the inclusive quarter cutoff K=floor(n/4), the six equal SU(2) carrier simultaneous survivor fraction satisfies

**limsup dim(ker_all)/D_n ≤ 101/128 = 78.90625%.**

The previous [rational cube bound](MIXED-LEADING-RATIONAL-CUBES-2026-12-06.md) gave 80.0903%. This new bound uses the exact volume of all leading openings for which one can exhibit a **single bracket monomial** with at most K crossing edges for an individual cut. It does not compute the full span's rank or assert that the survivor fraction has a limit. Linear combinations can introduce additional leading directions. This dimension result has no physical-energy implication.

## 1. Opening variables and the exact certification problem

Use the [noncrossing invariant bracket basis](https://arxiv.org/abs/math/0505096), six ordered vertices 0,…,5, forward brackets [ij] for i<j, and the leading order from the prior notes. The opening count at i is o_i, the X exponent, and a compatible incoming count is d_i=n−o_i. For the rational model put n=8 in the affine expressions and write
```text
o=(8,x,16−x−z−w,z,w,0),   d=8−o;
S_j=Σ_(i<j)o_i − Σ_(i≤j)d_i .
```
The ambient three-dimensional polytope has 0≤o_i≤8 and S_j≥0. These conditions exactly characterize forward integer graphs after dilation with integer demands, by scanning demands in ascending order. They also ensure rational flow feasibility in the real polytope. The identified ambient volume in (x,z,w) coordinates is 256, consistent with D_n~n³/2. For a cut J, any forward bracket graph with at most n/4 crossing brackets produces a soft vector in the corresponding SU(2) diagonal action: all brackets internal to J are invariants, and the highest weight of what crosses cannot exceed the crossing count. The leading opening of that product is the selected o, independently of edge crossings. Products chosen at distinct openings therefore give linearly independent elements of the removed span.

For a pair (l,u), l<u, the crossing criterion is equivalent to reserving at least 7 internal brackets at the rational scale. At both endpoints require o_l≥7 and d_u≥7, and for l<j<u require S_j≥7. This is equivalent by subtracting the reservation from the two endpoints; all other forward prefix tests are unchanged. For contiguous triple intervals and the six cyclic pairs the noncrossing graph itself minimizes the number of crossings, as in the [cyclic analysis](NONCROSSING-UPPER-2026-12-03.md); the same interval stack formulas also follow from closing private strands before exterior strands. The cyclic family uses five adjacent nonwrap pairs, the wrap pair 05, and triples 012, 123, 234. These tests are affine conjunctions; their exact union has volume 44, the established fraction 11/64.

## 2. Exact triple certificate from transportation duality

For each remaining triple J, minimize crossings among all actual forward graphs. There are five supply slots i=0,…,4, five demand slots j=1,…,5, and 15 possible edges i<j. The transportation cost w_ij is 1 if exactly one endpoint lies in J and 0 otherwise. The primal minimizes Σ w_ij g_ij with g_ij≥0 and the prescribed supplies/demands. At integer openings a minimizer can be taken integral: a vertex of this bounded feasible polytope has acyclic positive support (else alternating cycle perturbations preserve all balances), and leaf elimination on a forest gives integral values. Thus the real optimum is the minimum for actual bracket graphs.

By linear programming duality the optimum is the maximum of Σ_i u_i o_i−Σ_j v_j d_j subject to u_i−v_j≤w_ij. Normalize v_5=0. The remaining dual polyhedron is pointed because the underlying bipartite graph is connected: a line direction would give equal endpoint values on every edge and vanish at vertex 5 on the demand side. The objective optimum is attained at an extreme vertex (primal feasible and finite; dual feasible). At such a vertex the tight-edge graph must contain a spanning tree, since a component not connected to the normalized slot can be shifted slightly both ways while preserving every inequality. Conversely tight tree equalities determine a unique normalized potential; retain it only if it satisfies every dual edge inequality. Thus enumerate all 576 spanning trees of the 15-edge forward graph, propagate the exact integer potentials on each, and test them. For every feasible dual candidate require its objective ≤2 at scale 8. The resulting finite affine conjunction is exactly the desired projection of the crossing-cost constraint, not a sufficient-grid approximation. Enumerating all ten triple representatives containing 0 accounts for complements without duplicating cuts. The three cyclic representatives are 012, 015, 045.

## 3. Exact rational partition and lattice asymptotics

The [BigInt certificate](verify-mixed-leading-exact-volume.mjs) represents vertices by primitive integer homogeneous coordinates. For each convex target with ordered halfspaces, it partitions a remaining convex cell into the all-pass cell and disjoint interiors indexed by first failed halfspace. Each split computes rational edge-plane intersections exactly; its new planar face is sorted by an exact angular comparison after an injective coordinate projection of that face. Triangulate every polygonal face by a fan, cone to one vertex, and sum absolute rational determinants divided by six. Zero-volume boundaries do not enter the volume. Convexity makes the interiors of these tetrahedra disjoint away from their faces. Remove successive targets from the unclaimed cells, so volumes are not lost or counted twice. The fixture checks the following exact partition, and verifies 820 dual optimum values via a separate integral primal shortest augmenting path method.

| Stage (first new certificate in this ordering) | Further certified volume |
|---|---:|
| Nine cyclic family cuts | 44 |
| Other pairs, 03 and 24 | 14/3 each |
| Other triples, 013 and 024 | 1/3 each |
| Other pair and triple tests in this order | 0 |
| Uncertified by this method | 202 |
| Ambient | 256 |

Adding target regions certifies volume 54. Since every region is a finite rational polyhedral union, its number of feasible opening lattice points on dilation n/8 is its volume times (n/8)³ plus O(n²). This follows directly by comparing lattice unit cubes off the finitely many boundary faces (only O(n²) cubes meet them). The integral crossing witness is then available at each such opening on grades divisible by 8. Compared with D_n, the removed rank fraction has liminf at least 54/256. The [neighboring rank-stability theorem](NEIGHBORING-MIXED-RANK-STABILITY-2026-12-05.md) transfers the survivor limsup bound 202/256 to all equal grades and nearby unequal even-total labels with nearby quarter cutoffs. For this proof there is no need to count boundary lattice points exactly or infer a leading term for the actual rank from numerical extrapolation.

The new result closes the volume optimization for this single-product leading certificate only. It does not show that the noncertified openings survive in the actual common kernel. Classical noncrossing basis and transportation methods are prior; scientific originality of the bound and strategy remains to be checked against the relevant literature. The frozen paper is unchanged and readiness remains B. Separate internal review reproduced all 576 spanning trees and corroborated the volume decomposition by independent sampling, not by a second exact rational integration. The exact volume is certified by the supplied arithmetic.
