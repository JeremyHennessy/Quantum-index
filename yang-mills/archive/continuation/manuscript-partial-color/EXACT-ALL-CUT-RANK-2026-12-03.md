# Exact finite all-cut rank from powered bracket ideals

December 3, 2026. This supplies finite-size combined rank checks beyond separately bounding the ranks in the [six-carrier theorem](NONCROSSING-UPPER-2026-12-03.md). The single-cut ideal identity is classical. These are internal exact computations, not a closed asymptotic formula, physical-energy estimate, or originality announcement.

## Cut filtration and quotient

Let R be the polynomial ring in the binary spinors and fix multidegree n. For a proper nonempty subset S let d_S=Σ_(i∈S)n_i, J_S=([ij]: i,j∈S), and a_S=max(0,ceil((d_S−K)/2)). On its invariant space the soft cut range is exactly the degree-n invariant part of J_S^(a_S). Equivalently it is spanned by degree-n bracket monomials with at most K cross edges in that cut, counted with multiplicity. Factoring a_S internal brackets leaves at most K units of degree on S, proving membership. Conversely a cut multiplicity tensor at weight j is an invariant on one side with a dummy binary spinor of degree j. The bracket spanning theorem writes it as a sum of bracket monomials with exactly j factors incident to the dummy spinor. Sewing the two dummy Sym^j slots by the invariant pairing joins those factors in all pairings, each yielding exactly j cross brackets. Thus the bracket monomials span the full low range, without any orthogonality assumption.

The ideal identity also follows from classical Cauchy/De Concini–Eisenbud–Procesi theory: in two rows the a-th power of the maximal-minor ideal imposes λ₂≥a, while the row SL₂ highest weight in degree d is d−2λ₂. See the [primary-source comparison](LITERATURE.md). Those same-column-group formulas do not directly compute the sum of powered ideals on overlapping proper column sets.

For I=Σ_S J_S^(a_S), compact averaging in each finite multidegree is exact, so the invariant part of I_n is the sum of the invariant parts, and invariant extraction commutes with taking R/I. The full common kernel is perpendicular to the sum of soft ranges, so its dimension equals dim((R/I)_n)^SL2. Equivalently compute the quotient's multidegree-n torus weight-zero dimension minus weight-two dimension: weight zero and two occur equally often in each positive even-spin irrep, and only weight zero occurs in the trivial irrep. This is a dimension identity, not an isometry or joint orthogonal diagonalization.

## Reproduced finite ranks

The [fixture](verify-exact-all-cut-rank.mjs) enumerates all loopless six-vertex multigraphs of fixed degrees (including crossing graphs), retains a graph whenever any relevant cut has ≤K crosses, expands the products of brackets with integer coefficients, then computes rank by exact fraction-free BigInt row elimination. It uses all 15 pairs and ten triples up to complement in the regime min n_i>K; otherwise a soft singleton has the whole invariant space as range, giving a zero common kernel immediately. A separate internal calculation sets x_i=1 and expands in y_i alone (this specialization is injective in fixed multidegree); its separate integer elimination reproduced the six equal-label cases and the first mixed-label case below. Dimensions are established by independent Clebsch–Gordan counts.

| Carriers | K | Invariant dimension | Excluded rank | Exact common kernel |
|---|---:|---:|---:|---:|
| six at n=1 | 0 | 5 | 5 | 0 |
| six at n=2 | 0 | 15 | 15 | 0 |
| six at n=3 | 0 | 34 | 29 | 5 |
| six at n=4 | 1 | 65 | 55 | 10 |
| six at n=5 | 1 | 111 | 91 | 20 |
| six at n=6 | 1 | 175 | 80 | 95 |
| (3,3,4,4,5,5) | 1 | 56 | 56 | 0 |
| (2,3,3,4,4,4) | 1 | 36 | 36 | 0 |

For n=4 the strengthened matching-relation lower of ten is attained. The n=5 to n=6 jump is not an asymptotic trend: inclusive K=1 admits weight 1 for odd triple sums and only weight 0 for even ones. Finite projected ranks neither identify actual physical states nor give large-label sharpness. The naive enumeration deliberately stays small. The quotient identity may support a future multigraded algorithm for overlapping powered ideals; no such asymptotic result or external review is claimed.

A separate [compact-chart calculation](FIXED-CUTOFF-PAIR-RANK-2026-12-03.md#larger-exact-finite-checks-with-a-different-route) now gives independently reproduced all-cut rows at n=8,10,12,14 and also their pair-only ranks. It gives no exact all-cut asymptotic statement.
