# Structural separation of shifted coupled-quartet families

December 7, 2026 UTC · Track B · additive custodian derivation. Reviewed base: `43cecdcaa7344082da63b6b796a2801f3eb4aac4`. Not a Calvin cycle receipt. This extends the [reviewed jet sumset argument](COUPLED-JET-SUMSET-REFEREE-AND-ENVELOPE-2026-12-07.md) from one coupled family to many by exhibiting disjoint leading-opening intervals. It uses the [exact opposing-triangle filtration](EXACT-OPPOSING-TRIANGLE-JET-RANKS-2026-12-07.md) for the stronger coefficient; a slightly weaker conclusion needs only the earlier reviewed elementary jet-dimension bound. Separate internal mathematical review of the new separation argument is pending.

## 1. Preserve admission while shifting the coupled family

Use the notation of the [original two-tail cubic construction](COUPLED-QUARTETS-POSITIVE-VOLUME-2026-12-07.md): q a positive multiple of ten, m=20q, s=q/10, n=32m=640q, K=8m, T=28m, L=q+s+1. The integer shift delta is in [-m,m]. Replace a=17m+q and c=8m by

    a_delta=17m+q−delta, c_delta=8m+delta.

In its residual factor Q_(t,j), increase the exponent of [34] by delta and decrease that of [45] by delta. Keep every other exponent unchanged, including b=3m. These changes balance the degree lost at vertex 3 and gained at vertex 5 by changing a,c; the degree at vertex 4 is unchanged. All exponents are nonnegative for 0≤t,j≤s and |delta|≤m. The sum a_delta+b+c_delta=T+q is constant.

The low tail u,v≥0, u+v≤q and its reflection through (a_delta/2,c_delta/2) are disjoint; each has (q+1)(q+2)/2 points. The same pair reserves on [02] and [12] as in the original construction admit every graph in the respective tails. Both a_delta and c_delta exceed q+2, as required for the exact opposing-triangle theorem.

The two bracket ratios after taking the top vertex-0 term remain X=(1−t2*x)/(1−t3*x) and Y=(1−t2*x)/(1−t5*x), with x=1/t1. Neither their initial independent linear forms nor their leading lexicographic rule changes. For jet order r and a leading homogeneous exponent e, the exact opening becomes

    o=(n, T+q+s−r, m−q−t+e,
       15m−q−j+r−e+delta, 20m+q−s+t+j−delta, 0).

Here e ranges over the attained leading jet exponents E_(delta,r), with 0≤e≤r. There is no assertion that every such e occurs. The earlier jet cap r≤2q+1 applies for every shifted triangle support, either by the elementary interpolation proof or the new exact filtration. Only r≥L is counted below.

## 2. Exclude all 25 direct regions uniformly in the shift

In the displayed opening, only vertex 0 supplies at least T; vertex 1 has demand less than T, and its intermediate reserve margin for any later destination is o1<T. Every other supply is <T: for example o2≤m+q+1, o3≤16m+q+1, o4≤21m+q+s. Thus no direct pair reservation exists.

For triple cuts compare to the previously certified quadratic-family opening

    (n,T−1,m+1,15m+delta,20m−delta,0).

This is exactly in the [quadratic-family rectangle](COUPLED-QUARTETS-QUADRATIC-FAMILY-2026-12-07.md), z=m and w=15m+delta in [14m,16m]. Its chosen two-color prefix deficits for each triple sum to at least 15m. The difference of the new opening from the shifted reference center (n,T,m,15m+delta,20m−delta,0) has L1 norm at most 8q+2+4s, by the same bound as in the original cubic construction. The center is at distance two from the certified opening. Each deficit sum has coefficient magnitudes at most two, so its new value is at least 15m−2(8q+4+4s)>8m=K. This excludes every triple. The proof is uniform in delta, including the two rectangle endpoints; the finite fixture does not establish the all-grade assertion.

## 3. Separate distinct support families, not just individual residual translations

Choose shifts delta=-m+l(2s+1) for integers l≥0 with delta≤m. The number is

    B_q=floor(2m/(2s+1))+1.

For a given shift the fifth opening coordinate is in the integer interval

    [20m+q−s−delta, 20m+q+s−delta].

These intervals are pairwise disjoint. Consequently the independent leading directions counted by the reviewed within-family sumset lemma may be added across all selected shifts without a single duplicate. This is a simultaneous cross-family rank lower certificate; it makes no assumption that the full vector subspaces of all shifted families are disjoint, or that the direct region has a known Gröbner basis.

The within-family proof gives at least (2s+1) dim H_L distinct openings for each shift. The previous reviewed elementary bound gives dim H_L ≥79q²/200+27q/20+1, hence at least 79q³/1000 per block. Using the newly derived exact opposing-triangle filtration gives dim H_L=(q−s+1)(q−s+2)/2, hence at least 81q³/1000 per block. Neither bound requires identical echelon pivot sets for different shifts.

As q grows, B_q tends to 200 (and equals 200 for multiples of ten q≥1000). Thus the extra distinct leading openings beyond the direct region have asymptotic lower coefficient at least 200·79/1000 in q³ using the earlier reviewed jet bound, or 200·81/1000 using the exact filtration. Comparing with D_n~n³/2 and n=640q, then applying [bounded-gap actual-rank stability](NEIGHBORING-MIXED-RANK-STABILITY-2026-12-05.md) on the progression n=6400k, yields the two candidate upper bounds for the full survivor limsup:

    101/128 − 15800/131072000000   (earlier reviewed dimension input),
    101/128 − 16200/131072000000   (exact filtration input).

The second decrement equals 81/655360000. The significance is structural: controlled displacement allows 200 separated coupled-family blocks to contribute to a single rank certificate. The numerical tightening is still very small. This is not an exact mixed-rank answer, a limit-existence result, a proof that arbitrary cross-family overlap is controlled, or a physical result.

## 4. Executed verification

C++17 fixture [verify-coupled-family-separation.cpp](verify-coupled-family-separation.cpp), compiled with g++ -O3 -std=c++17 and executed locally:

| q | Shift blocks | Admitted graph fixtures | Exact cut rejections |
|---:|---:|---:|---:|
| 10 | 134 | 70,752 | 2,345,000 |
| 20 | 161 | 297,528 | 22,713,075 |
| 30 | 172 | 682,496 | 93,430,400 |
| Total | | 1,050,776 | 118,488,475 |

It verifies nonnegative graph exponents, all six degrees and pair admission at both support triangles and residual-grid corners, separation of all block intervals, and exact forward minimum-crossing rejection against all 25 cuts for a SUPERSET of possible jet openings (every e=0,...,r, not just attained pivots). It does not count that superset as independent directions. The rank proof uses the dimension and sumset arguments above.

A second executed fixture [verify-shifted-triangle-filtration.py](verify-shifted-triangle-filtration.py) evaluates ordinary monomials modulo 65521 for all degrees through 2q+1, on q=10,20 and shifts -m,0,m. All 192 cumulative ranks agree with the characteristic-zero formula, including high-jet dimensions 55 and 190. Modular agreement is corroboration only. The executed C++ and Python Git blobs are respectively `2bf45b8bd347b9a0104daee7de9ed098f2080a79` and `17e276f1e41e0caecbb4474900e2b980f1a04ebb`; read-back matches both.

## Disposition

Additive candidate awaiting separate mathematical referee. The earlier single-family result has a recorded internal PASS; Calvin's new exact filtration has an analytic derivation and finite corroboration, not external review. Classical interpolation, bracket relations, and the previous rank stability arguments remain attributed. Preserve the frozen manuscript and readiness B, Calvin's own receipt, and scientific-priority gate. Next seek structural control of overlaps outside this separated collection or a leading invariant-sector rank theorem; do not repeatedly tune this small constant. Track A remains primary: the actual signed physical source and Wilson-specific magnetic/exterior identity are unresolved. No mass-gap or originality claim.
