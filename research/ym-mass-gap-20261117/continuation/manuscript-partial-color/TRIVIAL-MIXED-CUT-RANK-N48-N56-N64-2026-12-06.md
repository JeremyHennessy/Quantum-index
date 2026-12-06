# Larger fixed-sector ranks for the six-carrier partial-color problem

December 6, 2026 UTC · Track B · base `8119b0689bf0cf7c22847b407e6cd7b4a800fbb8`. This is an additive finite-size certificate for the full fifteen-pair and ten-complementary-triple family in the **permutation-invariant sector**, not an estimate of any physical energy. The frozen manuscript is unchanged.

## Characteristic-zero bounds and exact results

Let (U^G) be the (S_6)-fixed part of the actual removed span (U). Over characteristic zero the invariants functor is exact by finite-group averaging, so the fixed quotient has dimension (h-dim U^G), where (h=dim R_n^{S_6}). The [fixed-domain and matching count](TRIVIAL-MIXED-CUT-RANK-N40-2026-12-06.md) gives pair upper bound (p-m), mixed upper bound (p+t-m), with (p,t) the fixed pair and triple cut-domain dimensions and (m) the matching-relation fixed dimension. Use (K = floor(n/4)) inclusive and count complementary triples once. At these even grades all Clebsch–Gordan highest weights tested have even parity. The integers below are fixed-sector ranks, not full Gauss-singlet ranks.

| n | K | h | p | t | m | Pair rank | Mixed rank | Surviving fixed dimension |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 48 | 12 | 141 | 80 | 13 | 13 | 67 | 80 | 61 |
| 56 | 14 | 207 | 93 | 16 | 13 | 80 | 96 | 111 |
| 64 | 16 | 291 | 157 | 22 | 27 | 130 | 152 | 139 |

## Distinct exact certificates

The [48/56 transvectant fixture](verify-trivial-mixed-cut-rank-n48-n56.mjs) is the earlier degree-4 balanced construction evaluated over a second prime, 65519. Multiplicity is computed by exact differences of successive weight dimensions. The raising recurrence for a highest vector coupling carriers of weights (a,b) at order (r) is

`c_(i+1)=-c_i(r-i)(b-r+i+1)/((i+1)(a-i)).`

The denominators are units at the chosen prime; the integers fit exactly in the implemented arithmetic. Ladder application, summing symmetric products and modular column operations therefore lift over the local ring. The coordinates keeping a zero-index carrier are a projection; a nonzero modular minor on this projection remains a lower certificate on the full characteristic-zero image. It suffices to meet the separately proved upper bound, and no assertion of projection injectivity is required. The highest-weight annihilation checks and exact multiplicity counts are retained.

The [64 evaluation fixture](verify-trivial-mixed-cut-rank-n64-bracket-evaluation.mjs) uses explicit oriented bracket graphs. With (n) incidences at each vertex, form (B_g=prod_{i<j}[ij]^{g_{ij}}). If ([01]) occurs at least (n-K/2) times it leaves at most (K) defining spinors transforming on that pair; all internal brackets are invariant. For a triple it is enough to have at most (K) crossing edges, by the same tensor-product highest-weight bound. The integral Reynolds sum over (S_6) is in the **actual** fixed cut image, because all permuted cuts occur. This is a sum of oriented determinants, not absolute values; evaluation at six affine spinors modulo 65519 is a linear map on these integral polynomials. Thus every independent evaluated column lifts to an independent characteristic-zero witness. Pair columns are certified before admitting triples. The deterministic sampled family need not span; a failed saturation is not a rank upper bound. A first sampling run at modulus 65521 found ranks 129 and 151 at grade 64. Enumerating residual noncrossing graphs and testing their pair projections produced the missing pair direction; the successful graph has edge multiplicities (60,0,0,0,4,4,0,0,0,34,0,26,30,0,34) in lexicographic edge order and only eight edges crossing 01. The frozen witness set explicitly checks membership for each of 130 pair witnesses and 22 more triple witnesses. Over modulus 65519, 160 deterministic evaluation points give nonzero pivots at every prefix, saturating both independently counted ceilings. The first sampling shortfall was a limitation of the witness selection, not an additional relation.

The graph formalism, orientation relations, and noncrossing basis are classical: [Howard–Millson–Snowden–Vakil, §§1.2, 2.3–2.4](https://arxiv.org/html/0909.3230v1). Their invariant-ring generators and relations justify the language and independent candidate generation; the finite cut-image rank requires the specified moving cutoff, the matching ceiling, and the certified evaluated image, which are separate from generation of the full ring. No originality or priority conclusion follows from the finite extensions.

## Verification and next step

Independent internal review checked both partial-weight bounds, unnormalized Reynolds averaging, legality of an evaluation-rank lower certificate and independently reproduced the grade-64 ceiling (pair 130/mixed 152). This is not external peer review. No finite set of checks proves growing-grade matching-kernel exhaustion, a limit, or physical low-energy behavior. Continue toward a characteristic-zero leading-rank or genuine relation theorem; one more finite grid alone will not answer that question.
