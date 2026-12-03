# Exact six-carrier pair rank at fixed positive soft cutoff

December 3, 2026. On H_n=Inv(V_n^⊗6), consider the **15 pair cuts only**, all with inclusive highest-weight cutoff K<n. Let d=n+1, q=floor(K/2), and D=(q+1)², the two-carrier dimension of its entire low pair sector before taking six-carrier invariants. Let R₂,J₂,J₃ be the exact ranks of one soft pair, two disjoint soft pairs, and the three pairs in a matching from [Theorem 1](MANUSCRIPT.md). If d>80 D, then
```
rank(span of the 15 soft pair ranges) = 15R₂ − 45J₂ + 15J₃.
```
This applies to every fixed K at sufficiently large n, and in particular to K=o(√n), not to K/n→1/4. In particular the common kernel of **all** proper cuts then has dimension at least max(0,D_n−15R₂+45J₂−15J₃−10R₃), using only the rank sum for the ten triple cuts. We do not claim the triple subtraction is exact. At K=0 the pair formula agrees with the established harmonic-tensor rank in its much better stable range. The nonzero-cutoff statement is a candidate for originality, not an external priority claim.

## Weak overlap for pairs sharing a vertex

Work first before restriction to H_n. The low pair orthogonal projector P on V_n⊗V_n has trace D; both partial traces equal (D/d)I by SU(2) diagonal equivariance and Schur irreducibility. For overlapping e=(1,2), f=(1,3), in fixed one-leg bases and low-pair orthonormal bases α,β, factor the overlap over the common index i as a column then a row of tensor maps. Put A_i:C^d→C^D with entries conjugate α_(i,j), and B_i:C^D→C^d with entries β_(i,k). After reordering tensor slots the cross map is Σ_i A_i⊗B_i. Factor it by x↦((A_i⊗I)x)_i followed by (y_i)↦Σ_i(I⊗B_i)y_i. The two squared operator norms are ||Σ_i A_i* A_i|| and ||Σ_i B_i B_i*||, both exactly D/d by the respective partial traces, with harmless conjugations. Therefore
```
||P_e P_f|| ≤ μ := D/d.
```
Any other tensor factors are identity; restriction to global invariants can only decrease this norm. This is a small overlap, not commutation. For disjoint pairs their projectors do commute exactly.

## Decomposition of the sum through the matching subspaces

For each perfect matching m of the six vertices, let W_m be the sum of its three double intersections U_e∩U_f, with U_e=Ran P_e in H_n. Inside this matching the three commuting projections split W_m orthogonally into the states satisfying exactly two or all three tests. Hence dim W_m=3J₂−2J₃, and it has at most four orthogonal constituent spaces each contained in an appropriate double intersection.

For distinct m,m′, any chosen two pairs of m and any chosen two of m′ contain a cross-overlap (two pairs sharing precisely one vertex). Otherwise every pair of the second choice would be identical to one of the first choices or would use only the two vertices outside their support; that would put both choices in the same perfect matching, a contradiction. Thus by the preceding operator-norm estimate and the at-most-four components per W_m, ||P_(W_m)P_(W_m′)||≤4μ (a four-by-four orthogonal block matrix with each block at most μ in norm). In particular the W_m are direct by a block Gram row estimate under the displayed d threshold.

For each pair e, let Z_e⊂U_e be the sum of its double intersections with disjoint pairs. Each belongs to exactly one perfect matching containing e. The three perfect matchings through e each contribute two such double intersections whose intersection is the triple range; since the W_m are direct, dim Z_e=3(2J₂−J₃). Define C_e=U_e⊖Z_e. If e,f are disjoint, C_e is orthogonal to U_f: P_f restricted to U_e is its projection onto their common range, already in Z_e. If they overlap, use μ. If m contains e, the commuting P_e maps W_m into Z_e (its third double intersection maps into the triple range), so C_e⊥W_m. If m does not contain e, at most one pair in m is disjoint from e. Each constituent double therefore includes a pair overlapping e, giving ||P_(C_e)P_(W_m)||≤2μ by the same orthogonal block estimate.

The 15 W_m and 15 C_e thus form a direct sum: a W_m row has sum at most 14·4μ+12·2μ=80μ, and a C_e row has sum at most 8μ+12·2μ=32μ. Thus the synthesis squared norm is at least (1−80μ) times the sum of component squared norms. No orthogonality between different matchings was assumed. Their span equals the sum of all U_e, since the Z_e are contained in it and W_m are made out of double intersections. Adding dimensions gives
```
15(3J₂−2J₃) + 15[R₂−3(2J₂−J₃)] = 15R₂−45J₂+15J₃.
```
The bound is conservative and gives no indication of the actual minimal n at any K.

## Larger exact finite checks with a different route

The [independent compact-chart computation](verify-larger-all-cut-ranks.mjs) evaluates both pair-only and all-cut ranks. Fix three projective spinors to (1,0),(1,1),(0,1) and write the others as (1,t_i). In fixed multidegree restriction is injective on invariants: a generic projective triple can be moved to the fixed one with an SL₂ lift, and individual rescalings contribute nonzero factors; vanishing on this chart implies polynomial vanishing on a dense locus. For pair cuts use residual multidegree noncrossing bases after factoring the determinant power. For triple cuts use noncrossing covariant bases with a dummy degree j and contract the two dummy spinors by the exact alternating polarized coefficients; if monomial exponents are k,j−k the unnormalized pairing is (−1)^k k!(j−k)!. Integer fraction-free elimination is done on the compact chart coefficients. This independent enumeration uses the stack basis rather than the earlier tableau basis but agrees on the larger cases:

|  n  | K | D_n | pair rank | all-cut rank | all-cut survivors |
|---:|---:|---:|---:|---:|---:|
| 8 | 2 | 369 | 295 | 335 | 34 |
| 10 | 2 | 671 | 420 | 515 | 156 |
| 12 | 3 | 1105 | 540 | 635 | 470 |
| 14 | 3 | 1695 | 660 | 760 | 935 |

For these even labels the K=2 and K=3 cutoffs admit the same weights. The first row's pair rank is below the stable formula, whereas the other three already attain it, well below the sufficient analytic threshold. These arithmetic results do not determine either a sharp threshold or asymptotics at quarter cutoff. The fixed-cut analytic rank was internally challenged and checked independently. The overlap argument concerns representation geometry, not magnetic transitions, source overlap or physical band energies. No external review.
