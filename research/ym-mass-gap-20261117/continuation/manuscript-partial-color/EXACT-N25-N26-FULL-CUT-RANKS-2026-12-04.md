# Exact full 25-cut ranks at the first two sizes beyond the n=24 exception

December 4, 2026 UTC · Track B · computation started at `3afc9086d2a358453b5d5354c215233b96bce9b2`, reconciled with concurrent head `28b24054b9c9d77fadee1c175fbac843c7ba5541`. This bounded detour tests the full growing-cutoff relation conjecture immediately beyond the last [character-forced exception](ALL-SIZE-QUARTER-CUTOFF-CHARACTER-OBSTRUCTION-2026-12-04.md). Reproduce the [complete n=24 rank](COMPLETE-N24-CUT-RANK-CERTIFICATE-2026-12-04.md) as a negative control. No extrapolation, external referee, priority claim or mass-gap claim.

## Exact ranks conditional on the earlier matching theorem

Six equal highest weights n in V_n=Sym^n(C²), invariant ambient H, inclusive K=floor(n/4), all fifteen pair and ten unordered triple ranges (complements counted once). Set q=floor(K/2), k=K-((K-n) mod 2). The [constructive bracket basis and cut counts](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md) give D=(n+1)(n²+2n+2)/2, R2=(n+1)(q+1)²-q(q+1)(q+2)/2, R3=binom(k+3,3). The [reviewed matching theorem](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) embeds a relation module of dimension M=45J2-15J3 in the pair-slot kernel when n>=6q+2, where J2=(q+1)(2q²+4q+3)/3 and J3=(q+1)³-q(q+1)(q+2)/2. Independent characteristic-zero ceilings U2=15R2-M and U=15R2+10R3-M, capped by D. All three sizes below have q=3,J2=44,J3=34,M=1470 and n>=20.

| n | K | k | D | R2 | R3 | Pair rank | Full rank | Survivors | Extra relations beyond M |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|24 (prior exact control)|6|6|7825|370|84|4080|4919|2906|1|
|25 (new)|6|5|8801|386|56|4320|4880|3921|0|
|26 (new)|6|6|9855|402|84|4560|5400|4455|0|

Both new pair and full ranks reach both ceilings on both primes. Pair/full domain dimensions 5790/6350 at n=25, 6030/6870 at n=26; subtract image ranks to get kernel dimensions 1470 each. Thus matching exhausts the mixed kernel in these two fixtures, and triples add all 560 and 840 dimensions respectively. Survivor fractions 3921/8801=44.55175548% and 4455/9855=33/73=45.20547945%. Finite invariant counts only, not physical populations.

## Exact lower certificate and accelerated elimination

Use the earlier noncrossing bracket basis. For each cut, order its side first and retain paths with intermediate crossing count <=K; these span the admitted highest-weight range by the crossing-strand bound, independence from distinct leading monomials, and exact count. Permute back disregarding overall signs; deduplicate identical bracket products; verify all 25 per-cut counts. Evaluate the true integer polynomials at seeded integer affine spinor samples (1,t_i), reducing modulo p. A nonzero modular minor proves an independent characteristic-zero family without requiring injectivity of evaluation. Different seeds/primes corroborate the lower certificate; only the independent theorem supplies its upper bound.

The blocked modular elimination selects nonzero pivots, tracks row swaps and lower factors L, reconstructs eliminated pivot rows U of trailing columns by triangular recurrence, and updates the lower Schur complement X-LU. Discarding a processed panel is valid for the independent selected columns. Stopping at the independent pair ceiling and omitting remaining pair columns cannot manufacture independence in the triple phase. If the ceiling is not reached, the solver reports only a modular lower bound. The n=24 control does not reach the matching-only full ceiling 4920.

NumPy float64 BLAS accelerates bounded integer arithmetic, not tolerance-based numerical rank. Multiplicands are exact integers in [0,p-1]; products and nonnegative partial dot sums are bounded by B(p-1)² for panel width B. Subtraction adds at most p-1 in magnitude. Largest executed bound 64*10006²+10007=6407692311, below 2^53. IEEE binary64 products/sums (including fused multiply-add) are exactly representable irrespective of summation order. Reduction x-floor(x/p)*p is exact with correctly rounded binary64 division: integral quotients are representable; otherwise distance from an integer is >=1/p, far larger than rounding error at these magnitudes. Modular inverses use integer pow. This reasoning is scoped to the executed parameters and ordinary binary64 operations, not arbitrary reduced-precision BLAS or growing primes. Pivot zeros are asserted. Fifty direct int64 integer-elimination control matrices include duplicate rows/columns, zero columns and two-phase splits. These same controls repeat per invocation, not new independent cases.

## Actual execution and reproduction

[Executed fixture](../verify-full-cut-rank-n25.py) Git blob `42cf1c01d76759a72f49d1f7d1eef4b694ea3704`, SHA256 `d029830a8f293c9a681e3dd2db8113f2a0a0cb5da0b9802b4e1fe9fe8ed50c59`. Python 3.13.5, NumPy 2.3.5, OpenBLAS 0.3.30, four BLAS threads. All six bounded ordinary invocations completed; a rejected streaming invocation never started computation.

| n | prime | point seed | panel | rows | pair/full columns | computed pair/full ranks | elimination seconds |
|---:|---:|---:|---:|---:|---:|---:|---:|
|4|1009|20261204|8|55|59 / 69|45 / 55|0.00|
|24|1009|20261204|96|4920|5381 / 6221|4080 / 4919|10.70|
|25|1009|20261204|96|4880|5621 / 6181|4320 / 4880|10.40|
|25|10007|20261205|64|4880|5621 / 6181|4320 / 4880|13.54|
|26|1009|20261204|96|5400|5861 / 6701|4560 / 5400|13.13|
|26|10007|20261205|64|5400|5861 / 6701|4560 / 5400|17.60|

Run OPENBLAS_NUM_THREADS=4 python -u verify-full-cut-rank-n25.py --n N --prime P --seed S --block B with row values. Times exclude generation and controls. n=4 matches the earlier exact rational benchmark; n=24 matches the earlier exact one-extra-relation result, which is not established by this modular lower bound alone. Each new equality relies on the matching upper and a lower certificate. The argument and implementation await independent review.

## Disposition

Two exact full-family results beyond the final character-forced exception, including both parities, support but do not prove eventual matching exhaustion. Overlap cycles, a uniform structural argument, and originality remain unresolved. Preserve the frozen manuscript, readiness B, [concurrent character audit](ALL-SIZE-CHARACTER-INDEPENDENT-REFEREE-2026-12-04.md) and [Ward-rate obstruction](../2026-12-04-ward-resolution-no-uniform-modulus.md), prior receipt and main. Track A remains primary; no new interacting infrared bound, D1 closure, mass gap, deployment, external outreach or publication.
