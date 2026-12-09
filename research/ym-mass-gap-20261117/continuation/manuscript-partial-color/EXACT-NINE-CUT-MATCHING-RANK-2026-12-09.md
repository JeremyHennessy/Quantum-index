# Exact nine-cut matching rank at the closed 9/29 cutoff

December 9 UTC · Track B, additive manuscript result. For six equal SU(2) highest weights n≥29 and the inclusive cutoff 0≤K≤floor(9n/29), the six triples which split exactly one member of a given perfect matching contribute their **full** combined dimension after imposing the three actual matching-pair cuts. The earlier three-triple-equivalent lower bound for this selection is replaced by an exact six-triple increment. This is not the full 25-cut problem, a lower bound on a Wilson energy, or an originality or release claim.

## Statement

Write q=floor(K/2), and let k be the largest integer ≤K congruent to n modulo 2 (k<0 makes every triple cut empty). Let M be the sum of the three soft spaces of a fixed matching. Let T_i be the sum of the two triple ranges splitting just pair i; the other two matched pairs lie intact on opposite sides of their triple partitions. With T denoting the sum over the three i, the statement is

    M + T = M direct-sum T_0 direct-sum T_1 direct-sum T_2,
    dim T_i = 2 binom(k+3,3),
    rank(M + T) = R_M + 6 binom(k+3,3).

The direct sums here need not be orthogonal. The three pairs alone can and do overlap; R_M is their union rank, the number of ordered integer matched spins 0≤j_0,j_1,j_2≤n satisfying the triangle inequalities and min(j_i)≤q. The six triple ranges are individually independent modulo M. Take zero binomial increment in the empty case.

## A genuinely private row region

The full matching simultaneously diagonalizes its three pair Casimirs, with one singlet per allowed spin triangle. In a group T_i the other pair spins a,b are fixed sectors, since the two whole pairs commute with each of that group's channels. By triangle and parity rules their **highest weights** 2a,2b are in [n−k,n+k]. Set L=(n−k)/2 and U=(n+k)/2 (both integers). Thus a=L+u and b=L+v with 0≤u,v≤k. On the remaining split pair the sorted allowed spin rows are

    |u−v| ≤ j ≤ H=min(n,n−k+u+v).

The crossing-spin columns of either triple are the first t=1+m allowed columns where m=min(u,k−u,v,k−v). This is exactly the block of the [matching increment](CLOSED-CUTOFF-MATCHING-SIX-TRIPLE-INCREMENT-2026-12-09.md). In particular a,b are hard since L>q.

Keep rows in this block with j>q and j outside [L,U]. Such a row is orthogonal to M: all three pairs are hard. It is also orthogonal to every other T group: that group would have to retain the i-th pair intact, which would require j in [L,U]. These subcollections of private rows do not overlap across groups. Unlike the earlier low-row rank argument, they are in the actual quotient by M and no other one-split group can cancel them, regardless of noncommutativity of the triple projectors.

## Both exchange parities are fully paid

The two crossing arm spaces on this block are V and D V, with V the first t Jacobi columns and D acting by sign (−1)^(n−j) in row j. By the already proved [arbitrary selected row formula](EXACT-RACAH-MATCHED-ROW-PROJECTION-2026-12-09.md), any set of at least t rows of each sign is injective on their sum: each parity image has dimension t, following strict first-prefix Racah minors. This uses [Crampé, Poulain d’Andecy and Vinet, Prop. 2.2, (27)–(28)](https://arxiv.org/pdf/1905.06346#page=6) for the irreducible tridiagonal matrix, and the established leading-prefix oscillation fact, e.g. [Gorbachev, Ivanov and Tikhonov, Thm. 1.11](https://arxiv.org/pdf/2501.02358#page=7). The ordering is the increasing crossing Casimir and includes the lowest column, not an arbitrary interior band.

All rows above U are private and the lower triangle bound cannot remove them: |u−v|≤k≤U and U>q. Since m≤k/2 and u+v≥2m, their contiguous count satisfies

    H−U ≥ n−k+2m−U = 2m+(n−3k)/2.

When n−3k≥4, at least 2(m+1)=2t such consecutive rows are present, hence at least t of each exchange sign. For n≥30 the cutoff gives n−3k≥2n/29>2, and the difference is an even integer. The only remaining case with n≥29 is n=29,k=9,K=9, L=10, U=19, q=4. If u+v>2m, H≥21+2m because 21+2m≤29, again enough. If u+v=2m, both u,v are m, so the lower triangle bound is zero and the additional hard private rows j=5,...,9 are all present. The H−U=2m+1 consecutive high rows leave at most one parity one short; the lower private interval supplies both signs. It is incorrect to use only high rows in this boundary case.

Now apply the private projection for group i to any relation x_M + x_0+x_1+x_2=0. Every term except x_i vanishes there, and the row check is injective in each fixed (a,b) sector of T_i, so x_i=0. Do this for every i, then x_M=0. The same parity calculation has rank 2t on each T_i block, which is the sum of the two original block dimensions; thus the two constituent arms are also direct. Summing the actual t over the exterior labels gives the usual binomial dimension of one triple, as in the preceding note. This argument does not need the independent ten-triple theorem for these six cuts.

## Exact examples, limits, and attribution

At n=29,K=9: R_M=1,880, full six-triple increment=1,320, rank=3,200. At n=32,K=9: R_M=2,105, increment=990, exact rank=3,095 (the old upper-cap method supplied only 2,600 as a lower bound). At n=58,K=18 the exact rank is 22,690. At fixed positive limit K/n→α≤9/29, the six-triple contribution divided by the full singlet dimension tends to 2α³; it is a contribution relative to this specified matching, not an improvement claimed for the entire cut family. The four all-split triples and twelve other pair cuts can occupy these private rows and are not controlled.

The published Jacobi structure and leading-prefix rank theorem are prior results. The new step here is actual hard-row separation across three moving physical recoupling groups, including the finite closed endpoint, giving the full mixed rank rather than a low projection or genericity assertion. A proof using only marginal low projection ranks would not suffice. Closest additional mixed-family prior art and a separate independent mathematical referee remain required. The [reproducible Racah check](verify-exact-nine-cut-matching-rank.mjs), reusing the earlier modular factorial kernel, checked 63,828 private minors over two primes across 15,957 exact blocks and control cases at the exceptional endpoint, plus independent integer state counts at the displayed grades. The proof is in characteristic zero; the finite arithmetic is corroboration only. No frozen manuscript, readiness, phase gate, or physical mass-gap status changed.
