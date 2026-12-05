# Four nearby odd-size exact mixed ranks, with matching relations exhausted

December 5, 2026 UTC · Track B · base 132d021c7d9b922274203b9d3d12961a8d7a08a7.

The [n=11 certificate](CRITICAL-N11-EXACT-MIXED-RANK-2026-12-05.md) had two distinct conclusions: detection at the critical jet depth, and saturation of the characteristic-zero matching-relation rank ceiling. This batch tests the latter, not the jet theorem, at the nearby odd grades \(n=7,9,13,15\). All four saturate. In particular, none of the triple ranges introduces a relation with other triples or with the pair sum at these finite grades. Two even grades serve as previously established controls, not new counts.

## Exact arithmetic and upper certificates

Use the six equal highest weights n and inclusive quarter cutoff \(K=\lfloor n/4\rfloor\). The previous [actual finite cut basis](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md) uses each distinct pair and complementary triple once. In an order putting the selected subset first, the bracket paths of admitted prefix weight are an actual basis of that soft range by Clebsch–Gordan dimension and crossing count, with independent leading terms. After restoring the common carrier order, identical bracket columns can be removed. The affine chart with carriers 5 and 6 fixed and the other four affine is injective on this homogeneous invariant space, as in the n=11 certificate. Total chart degree is \(2n\); a base-64 key on the first three exponents identifies each monomial without carry (the fourth exponent is determined). This uses classical bracket invariant theory, not novelty for the underlying basis; see [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230).

For \(q=\lfloor K/2\rfloor\), use the prior matching relation bound when \(n\ge6q+2\), holding for every row here, and the exact single-cut and disjoint-pair coupling formulas:
\[
 \operatorname{rank}_{\mathbb Q}U\le H=15R_2-45J_2+15J_3+10R_3 .
\]
Here \(R_2=(n+1)(q+1)^2-q(q+1)(q+2)/2\); \(R_3=\binom{k+3}{3}\) with k the largest weight at most K of the parity of n; and \(J_2=(q+1)(2q^2+4q+3)/3,\ J_3=(q+1)^3-q(q+1)(q+2)/2\). The matching relations in the pair slots have proven independent total dimension \(45J_2-15J_3\). The [fixture](verify-nearby-quarter-mixed-cut-ranks.mjs) verifies the exact individual cut sizes as it generates columns, then uses independent prime reductions modulo 1009 and 1013. Modular ranks alone give only lower bounds in characteristic zero. In every new row they equal H and hence give exact ranks.

| n | K | Ambient \(D_n\) | Unique input columns | H | Rank at both primes | Exact survivors | Scope |
|---:|---:|---:|---:|---:|---:|---:|---|
| 7 | 1 | 260 | 144 | 130 | 130 | 130 | new |
| 9 | 2 | 505 | 543 | 400 | 400 | 105 | new |
| 10 | 2 | 671 | 663 | 520 | 515 | 156 | previously exact |
| 13 | 3 | 1,379 | 943 | 800 | 800 | 579 | new |
| 14 | 3 | 1,695 | 903 | 760 | 760 | 935 | previously exact |
| 15 | 3 | 2,056 | 1,063 | 920 | 920 | 1,136 | new |

The characteristic-zero rank at n=10 comes from the earlier [exact rational elimination](FIXED-CUTOFF-PAIR-RANK-2026-12-03.md#larger-exact-finite-checks-with-a-different-route), not this modular agreement below H. At n=14 the present computation corroborates the known exact rank.

## What saturation means, and what it does not

Let the sum map have domain the direct sum of all 25 cut spaces, before identifying coincident directions. On the four new grades, the actual kernel dimension is \(45J_2-15J_3\) by rank saturation. Since the entire known independent submodule of that dimension sits in the pair slots, it exhausts the kernel. Thus the pair spans have dimensions \(90,360,600,720\), respectively, and the direct sum of the ten triple ranges maps **injectively** into \(R_n\) modulo the pair span at these grades. This conclusion uses a kernel statement, not a juxtaposition of arbitrary modular residues. It is distinct from saying any of the states has a small transfer energy.

All sampled odd sizes 7 through 15 (including the known n=11) now saturate, but this does not establish eventual odd-size saturation: both sparse finite exceptions and cases with higher k require an independent argument. The known n=5 and n=10 defects guard against extrapolating from a run of exact cases. Originality of a growing-grade statement remains unresolved; no change to the frozen manuscript or readiness B. Separate internal review checked the table and characteristic-zero inference; twelve modular cases were executed here, not externally peer reviewed.
