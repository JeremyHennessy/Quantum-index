# Exact finite-grade single-bracket opening count by greedy matching and Ehrhart theory

December 6, 2026 UTC · Track B · investigation started at `6524e7743c4486382ee7b6f5fa6850cba979f3b9`; reconciled at `e8ebf8e60a8eb49bb985d85628b2731c7b7040b3`. This independently corroborates the existing [exact opening-volume bound](MIXED-LEADING-EXACT-VOLUME-2026-12-06.md) by a different, purely integer counting method. It adds an all-positive-integer finite-grade formula on n=8k. The earlier 101/128 asymptotic ceiling is not newly improved. A bounded Track B verification detour is justified by the latest Track A [two-channel obstruction](../2026-12-06-wilson-localized-retuning-two-channel-obstruction.md); retain the new concurrent [single-vacuum spin-two obstruction](../2026-12-06-single-vacuum-spin-two-multiplicity-obstruction.md) and its receipt unchanged.

## Statement

Use six equal highest weights n=8k, k≥1 integral, inclusive cutoff K=n/4=2k. Consider all fifteen pair cuts and ten unordered complementary triple cuts. Let U_n be the true sum of their admitted invariant cut subspaces and D_n=(n+1)(n²+2n+2)/2 the ambient invariant dimension. Let C(k) count distinct forward-bracket leading openings for which **at least one individual bracket product** has at most K crossing factors for at least one cut. Then
```
C(k) = 54 k³ + 106 k² + 50 k − 2 = 2(k+1)²(27k−1),
dim U_(8k) ≥ C(k),
dim common survivor_(8k) ≤ 202 k³ − 10 k² − 34 k + 3.
```
In particular the asymptotic survivor ceiling on this progression is 202/256=101/128=78.90625%. The prior [nearby-rank stability theorem](NEIGHBORING-MIXED-RANK-STABILITY-2026-12-05.md) transfers that asymptotic ceiling to its stated neighboring equal and unequal regimes; the finite polynomial itself is asserted only at n=8k. The exact count C(k) is not the rank of U_n. Linear combinations can create extra initial directions. This distinction is essential in light of the prior [single-pencil obstruction](ONE-PLUCKER-PENCIL-OPENING-OBSTRUCTION-2026-12-06.md).

## 1. A direct greedy minimum-crossing proof

Use the same forward bracket convention as the previous report, with leading opening o_i at vertex i, i=0,…,5, and d_i=n−o_i incoming demands. Necessarily o_0=n,o_5=0, Σo_i=3n, and
```
o=(n,x,2n−x−z−w,z,w,0).
```
Forward graph feasibility is exactly 0≤o_i≤n and nonnegative prefix slack S_j=Σ_(i<j)o_i−Σ_(i≤j)d_i. Indeed scanning demands before adding openings allows all matches with earlier vertices, and these are the only constraints for that complete forward graph. This works over nonnegative real flows as well as integral bracket multiplicities. Mark each vertex by its membership color in the selected cut J.

Scan vertices in increasing order. At vertex i consume as much as possible of the available openings of **the same color** as i, then consume the required remainder from the opposite color, then add its o_i new openings of its own color. Maintain the two counts a_c of available openings and the total crossing cost. The algorithm is always feasible by total prefix slack. Its cost increases by max(0,d_i−a_c) at that vertex. It is optimal, not just an upper witness:

Given an optimal matching agreeing with all previous greedy color choices, if it uses an opposite-color earlier opening to close a demand of color c while a same-color earlier opening remains available, the latter is matched to a later demand (all openings are used in the final matching). Exchange these two targets. Both new edges are forward because both openings preceded the current demand. The old cost of the two edges is 1+1_(later color != c); the new cost is 0+1_(later color != 1−c). The new cost never exceeds the old. Reassign one unit, or the minimum of the two positive transported amounts for real flows. Continue until all feasible same-color demands at this vertex have been used. Choices among earlier openings of the same color are immaterial: they can be swapped without changing validity or cost. Induction on vertices constructs an optimum with the greedy choices. Equivalently in real flows one adjusts finitely many edge allocations at each vertex. For integer openings the greedy algorithm itself has integer assignments. Thus its cost is the exact real and integral forward minimum. No LP dual spanning-tree enumeration or rational volume clipping is used.

At the reference scale n=8, the ambient compact polytope consists of the above nonnegative opening/demand/slack inequalities. The greedy branch rule is piecewise affine: if u=a_c−d_i≥0, update a_c=u+o_i with no cost; if u≤0, update a_c=o_i, a_other+=u, and cost-=u. At u=0 both choices coincide. This also proves continuity. The real optimal cost as a function of the opening vector is convex on the ambient polytope by combining feasible transport graphs. Each affine formula on a full-dimensional feasible greedy cell is therefore a supporting affine minorant of the cost on the entire ambient polytope: take a small segment from a point in the interior of that cell toward any ambient point and use convexity. Conversely every ambient point is approached from interiors of the finitely many full-dimensional cells; continuity proves the maximum of these affine formulas is the exact cost even on their boundaries. Thus the soft set is the intersection of the corresponding affine halfspaces cost≤2, with no loss of boundary points.

## 2. Exact period certificate, including all intersections

[Python certificate](verify-mixed-leading-ehrhart.py) performs this six-step branching with integer affine forms in (x,z,w), and exact rational homogeneous coordinates for polytope vertices. For a candidate bounded branch cell, enumerate triples of linearly independent active bounding planes by the cross-product solution of their equations, retain points satisfying every inequality, and test the affine span of the vertices for dimension three. Empty and lower-dimensional branches can be discarded because the maximum description is justified by the continuity argument above. A nonempty bounded polytope has vertices; every vertex, even of a lower-dimensional intersection, is the intersection of three independent active planes in the ambient three-space. Otherwise a nonzero vector orthogonal to all active normals permits small perturbations in both directions, contradicting extremality. Constraints shown redundant by all exact vertices of the polytope with that constraint omitted are removed. The original ambient constraints are always retained.

The resulting union of all supporting-plane lists has exactly 26 distinct normalized oriented affine forms, including the ten ambient bounds. Enumerating all independent plane triples and restricting their intersections to the ambient polytope yields 183 distinct candidate vertices. Their reduced common coordinate denominators are exactly in {1,2,3}. These include all vertices of every nonempty intersection of any selected collection of soft cut polytopes, including lower-dimensional ones, not just vertices of the separate cuts. Hence each such intersection has denominator dividing 6. All of these calculations are exact integer arithmetic. This is a period **upper bound**, not a claim that the least period is six.

Use the classical [Ehrhart theorem for rational polytopes, Beck–Robins, Theorem 3.23](https://matthbeck.github.io/papers/ccdnew.pdf#page=96): the lattice count is a quasipolynomial of degree at most the dimension and period dividing the vertex denominator. Inclusion–exclusion over this finite family of closed cut polytopes (empty intersections contribute zero) proves that the union count has degree at most three and period dividing six, for positive integer dilations. All opening, slack and crossing constraints scale homogeneously in n, so at n=8k the cut set for K=2k is exactly k times its reference polytope. Integer openings, including boundary openings, are counted by this lattice formula. No half-open boundary convention or volume-to-integer extrapolation is required.

For each residue class modulo six, four exact positive dilation counts determine its polynomial. The 24 values at k=1,…,24 agree with the stated cubic, so the quasipolynomial equals that cubic on **every** residue, for all positive k. Six further values k=25,…,30 agree as additional controls. The negative constant term at k=0 does not extend the claim to n=0: the union/intersection inclusion–exclusion argument is for positive dilation. Nonzero leading bracket monomials at distinct openings are independent, and the crossing-degree bound places each in an actual cut range, as in the preceding noncrossing basis proof. Hence this exact union count supplies the stated finite survivor upper bound. D_(8k)=256k³+96k²+16k+1; subtracting C(k) gives the claimed cubic. This independently recovers the previous volume 54 without evaluating a single rational polytope volume.

## 3. Executed verification

[Independent C++ count](greedy_openings.cpp) scans all x,z,w integers in [0,n], checks every ambient prefix condition, and tests the 25 masks by the integer greedy rule, counting the first successful mask only. The Python program compiles this file and runs all 30 grades, with no floating-point arithmetic in either certificate. It also exhaustively enumerates every forward degree-n multigraph for n=1,…,5, comparing the actual minimum among those graphs to the greedy answer for each opening and cut. This test generated 16,303 graphs and 5,750 exact minimum-cost comparisons, and checks that all D_n openings occur. The derived halfspace membership agrees with direct greedy calculation on every feasible opening and every cut for n=8,16,24: 266,475 exact comparisons. These are checks of the finite combinatorial implementation, not independent mathematical peer review.

Representative recorded results:

| k | n | D_n | Certified openings C(k) | Survivor upper D_n−C(k) |
|---:|---:|---:|---:|---:|
|1|8|369|208|161|
|2|16|2465|954|1511|
|3|24|7825|2560|5265|
|4|32|17985|5350|12635|
|8|64|137345|34830|102515|
|12|96|456385|109174|347211|
|16|128|1073409|249118|824291|
|20|160|2086721|475398|1611323|
|24|192|3594625|808750|2785875|
|30|240|6998881|1554898|5443983|

Execution: Python 3.13.5, g++ 14.2.0, -O3 -std=c++17, all checks passed in a bounded local invocation. The count routine's integer ranges are safe for the executed n≤240; it is a finite interpolation certificate, not a recommendation to run the same cubic enumeration for arbitrary huge n. Local executed Git blobs: Python `98a0741199f99b185a061e4f053dc7015109f4d0`; C++ `fd537c5b311092e7c75dab224ebc5847914f9645`. The full stdout is reproducible by running python verify-mixed-leading-ehrhart.py from the same directory as greedy_openings.cpp. Observed terminal line: PASS: 30 exact counts; 24 determine all six cubic residues, six additional controls.

## Disposition

The finite-size counting formula is an additive research candidate and supplies a second, combinatorially different exact certificate of the already recorded 101/128 bound. The ingredients (greedy matching, bracket geometry and Ehrhart theory) are established mathematics; novelty of the combined bound and all-grade formula remains unassessed. No separate independent mathematical referee has reviewed this report. Neither the exact complete mixed rank nor the asymptotic limit of the actual survivor fraction follows. The physically normalized Wilson infrared moment, four-dimensional gap and complete construction remain open. Return to genuine original-period neutral magnetic dynamics on Track A rather than doing an indefinite sequence of additional opening counts. Preserve the frozen manuscript/readiness B, main, app and concurrent receipt.
