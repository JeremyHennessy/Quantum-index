# December 31: exact characteristic-zero full fifteen-cut hereditary finite window

Owner-directed research continuation, December 31, 2026. Pinned input head `142fa7f97c6ba347a6bd59df9b52c261799a1804`. Latest genuine Calvin run receipt remains `9e356e59f874fc41dc09ce81c7a5cd56cd7c2f26` (December 30 14:26:16 UTC, 10:26 Atlantic); register `0cdba5e03e79a247d8697bd06624e2d8e8c1390d`. Separate daily Quantum Index Custodian independently completed December 31 20:21 UTC and reproduced 35/35 of yesterday's small selected-family ranks. Scheduled-task lookup exposed the daily custodian, not the original 15-minute research executor. Do not confuse the two, create a competing worker or claim the stale original worker was restarted. This is an additive owner research result, not a worker receipt or external referee report.

## 1. Result and scope

Use the actual Paper II labels D=(n,n,n+2δ,n,n,n+2ε), q=floor(n/8), 0≤δ,ε≤q, inclusive K=2q (or 2q+1, equivalent since all pair sums are even). For all 100 permitted ordered grades with n=9,...,23, plus the equal-label grade n=24,K=6, the entire family of FIFTEEN pair cuts possesses a simultaneous matching-piece decomposition. In particular, for every chosen pair subfamily J, all 2^15=32768 of them per grade,

dim common kernel = Σ_{M⊆J matching} (−1)^|M| Δ(D(M)),

where D(M) is the actual residual label vector after subtracting the prescribed bracket power from each endpoint of each matching edge and Δ is the invariant dimension.

This certifies 101 finite grades × 32768 = 3,309,568 grade/subfamily statements by deduction from full-graph rank and local-link certificates. It does NOT mean 3,309,568 separate matrices were run. There are 72 distinct directly tested ordered grades in n=9..23; the complete 100 follow using interchange of the two raised vertices (the full graph and every subfamily are transported by that permutation). n=24 adds exactly one directly tested grade, not an entire q=3 window. Older historical material covers equal n=9..15 and all455 twelve-cut graphs; reconcile those precedents before attributing first results. The new certified extended unequal-label window, explicit two-sided witness and n=24 result are additive internal evidence, not an all-degree theorem. No claim about the mixed pair/triple rank beyond the separately specified n=8 rational controls.

## 2. Rigorous two-sided rank witness

Let H be the invariant space at D; for edge e=(i,j) put p_e=(D_i+D_j−K)/2 (all even pair sums, K even). U_e=[ij]^p_e H(D−p_e(e_i+e_j)) is the actual low-channel range by two-carrier Clebsch–Gordan. Denote W=⊕_{e∈J} U_e and D_1=dim W, D_0=dim H. At the literal quarter, p_e+p_f>D_i for adjacent edges e,f sharing i, so those intersections are zero. For disjoint edges use the literal product of bracket powers to identify U_{ef} and U_{efg}, and let D_2,D_3 be their matching-indexed total dimensions.

Define A:W→H as the addition map. Define C:⊕_{e,f disjoint} U_{ef}→W as the signed two-slot inclusion (e:+, f:−). Exactly AC=0, over characteristic zero, since the same literal polynomial enters with opposite signs. Three-edge relation boundaries inject: every two-edge matching has at most one completion, so a nonzero component from a perfect matching cannot cancel in its pair slots against another perfect matching. Hence rank_Q C≤D_2−D_3.

The [C++ replay](verify-quarter-rank-certificate-2026-12-31.cpp) generates actual residual noncrossing bases using LIFO path enumeration; dimensions are independently checked by weight coefficient differences. Credit Howard–Millson–Snowden–Vakil, [The Projective Invariants of Ordered Points on the Line](https://www.math.umd.edu/~millson/papers/hmsvfinalversion.pdf#page=11), Theorem 2.5, for the noncrossing basis. Use prior [compact chart](FIXED-CUTOFF-PAIR-RANK-2026-12-03.md) fixing first three projective spinors at (1,0), (1,1), (0,1), other spinors (1,t_i). Restriction to this chart is injective over C on each actual multidegree: any generic independent first three projective points can be moved there, up to nonzero spinor rescalings and an SL2 lift. Monomial coefficients are integral. A is represented by chart polynomials [e]^p_e times the residual basis. For C use the direct-sum residual chart embedding, not the same codomain as A: a matching pair column has [f]^p_f times the double-residual basis in e slot and −[e]^p_e times it in f slot. Extra monomial coordinates in a chart embedding do not affect rank in characteristic zero. The implementation checks both polynomial products in every two-slot cancellation modulo the chosen prime; characteristic-zero cancellation itself is exact by the indicated algebraic identity. Prime 65521 or 65519, checked by trial division, and integer finite-field row reduction, no floating point.

If a=rank_{F_p}(A_chart), c=rank_{F_p}(C_slots), then maximal minors give rank_Q A≥a and rank_Q C≥c. Together with AC=0 this gives the certified interval

D_0 − D_1 + c ≤ dim H/Σ U_e ≤ D_0 − a.

When a+c=D_1 the two ends coincide, proving exactness and the rational rank without needing any assumption about generic primes or an all-degree proof. If gaps remain, report the interval, not exactness. For full15 grades, also check c=D_2−D_3, giving exactness at C2, with the independently injective triple boundary.

## 3. Heredity certificate (not inferred from a full Euler count alone)

For each fixed edge e in the full graph consider the six pair ranges U_{ef} in U_e, with f among edges on the other four vertices. They have three possible nonzero pairwise intersections, each a triple range U_{efg}; each f has a unique disjoint completion g. The corresponding three opposite-copy relation subspaces have disjoint supports in the six slots. Thus their sum rank is at most Σ_f dim U_{ef}−Σ_{f<g} dim U_{efg}. The C++ fixture separately computes the rank lower bound of this local sum in the residual chart by finite-field minors. At each certified grade and all 15 e, the lower bound equals that upper bound.

Now choose W_T=U_T for every perfect matching T and W_p any complement in U_p to the unique U_T for a two-edge matching p. For each e, the local rank equality makes its pair-link sum the direct sum of the W_p containing e and each W_T containing e once. Choose W_e as a complement of this local sum inside U_e. As in the existing Paper II B.2 §2, the nonempty pieces together span Σ U_e, their dimension sum is D_1−D_2+D_3, and full15 rank certifies equality. Therefore the pieces are globally direct. Add a complement W_empty in H. This proves H=⊕_{M matching} W_M and U_e=⊕_{M∋e} W_M. The proof applies to every selected subfamily without executing every subfamily matrix; it is not simultaneous orthogonal diagonalization. It provides the actual hereditary matching-complex exactness and not just the full-family alternating count.

## 4. Verified numerical evidence

| Labels | K | ambient D0 | adjacent13 | disjoint13 | all15 |
|---|---:|---:|---:|---:|---:|
| equal n=9 | 2 | 505 | 177 | 178 | 145 |
| equal n=16 | 4 | 2465 | 1124 | 1128 | 980 |
| (16,16,20,16,16,20) | 4 | 2917 | 1755 | 1758 | 1600 |
| (17,17,19,17,17,21) | 4 | 3316 | 1985 | 1989 | 1786 |
| equal n=24 | 6 | 7825 | 4161 (deduced) | 4171 (deduced) | 3745 |

In the n=24 row D1=5550, D2=1980, D3=510, rankA=4080 and rankC=1470. All 15 links exact. The full15 proof gives every thirteen-cut rank by the matching formula even though those specific matrices were not separately run.

The [recorded output](quarter-rank-certificate-2026-12-31.log) has 106 rank rows (including repeated positive controls and boundary cases), 100 coincident exact rank certificates, and six noncoincident interval control rows. The independent [integer dimension and coverage checker](verify-quarter-rank-log-2026-12-31.py) recalculates D0,D1,D2,D3 using the alternating binomial formula, not the C++ multiplicity convolution; checks exact lower/upper endpoints, prime-label coverage, and all required n=9..23 grades under raise permutations. It printed PASS, 72 directly tested grades, 100 permutation-closed, 3,276,800 hereditary subfamilies; equal n=24 adds 32768. The checker does not rerun the rank pivots; the C++ fixture does.

Boundary n=8: the full15 rank interval controls were noncoincident at three unordered raises (0,0),(0,1),(1,1). The earlier n=8 equal exact rational straightening gives common pair survivor 74. The [separate rational boundary driver](verify-n8-raised-boundary-2026-12-31.py) reuses the previous unchanged rational fixture for the other two raises; actual output is [here](verify-n8-raised-boundary-2026-12-31.log). All15 survivors 74,96,128 respectively, versus Euler 69,91,127. Thus the actual H1 corrections are 5,5,1, using the certified local and pair relation rank; the extra unequal raises do not remove every n=8 obstruction. The rational direct mixed all25 survivors are respectively 35 and 51 (equal control 34). Do not confuse modular interval ambiguity with an actual characteristic-zero defect; the latter follows from the separate exact rational calculations. These low-grade failures exclude a universal proof that silently starts n=8.

Reproduce (from this directory):
```sh
g++ -O3 -std=c++17 verify-quarter-rank-certificate-2026-12-31.cpp -o /tmp/quarter-rank
/tmp/quarter-rank 9 65521
/tmp/quarter-rank 16 65521
/tmp/quarter-rank 24 65521 0 0 full
# Full-only codes, with all ordered n=16 raises directly tested
for n in $(seq 8 23); do
  q=$((n/8))
  for a in $(seq 0 "$q"); do
    for b in $(seq "$a" "$q"); do
      /tmp/quarter-rank "$n" 65521 "$a" "$b" full
    done
  done
done
python3 verify-quarter-rank-log-2026-12-31.py quarter-rank-certificate-2026-12-31.log
python3 verify-n8-raised-boundary-2026-12-31.py
```
The archived log also contains separately run n=8/9/n=16 variant/17 variant six selected families and the n=16 reversed ordered grades. The short loop above reproduces canonical grades; use the checker on the archived full coverage log (its unique direct-grade assertion refers to that exact log).

## 5. Implications and next research priority

This substantially strengthens the **finite** all-pair frontier and puts the adjacent/disjoint 13-cut, 14/15-cut and all-family hereditary result in a contiguous verified n=9..23 window including permitted unequal labels. Yesterday's collided-power intersection (dual) presentation is equivalent to these same ranks, so the concrete results are benchmarks for a literal degree-N ideal-intersection implementation; this C++ chart/certificate is not a direct implementation of multiplication in the five-variable quotient. The next high-value Track B target is a uniform analytic proof across q≥3 moving residues (start equal and unequal n=24..31 only where necessary); use the actual finite certificates to prune conjectures and test exact reduced deep-anchor obstructions. Do not infer uniformity from even a complete finite window or spend the loop repeating already established small rank checks. Keep the disjoint global argument's earlier local-lift dependency explicit. The n=8 mixed defects are genuine negative controls, both full15 and selected subfamilies.

Credit classical graph invariant bases, Clebsch–Gordan, matching inclusion and elementary modular rank bounds; the actual moving hereditary rank problem remains the novelty-bearing target, not these established methods. This is internal numerical/analytic finite validation, not external priority or all-degree manuscript promotion.

Track A remains primary: an actual physically normalized earlier-delay L² and typical integrated source log/Orlicz moment or exact falsifier, including the original signed source, rare and exterior terms. The source-projected Hodge/Helffer–Sjöstrand identity from December 30 is an optional diagnostic only where the exact physical slice representation is justified; no quantitative physical estimate was paid in this owner continuation. Ultra-soft zero atom, inverse fifth, thermal common-energy, common positive threshold, continuum/all compact simple groups remain unpaid. Neither the number of new certified finite ranks nor the rank of local neutral sectors supplies mass-gap evidence. Readiness B for both frozen manuscripts; no production or Phase 15 change.
