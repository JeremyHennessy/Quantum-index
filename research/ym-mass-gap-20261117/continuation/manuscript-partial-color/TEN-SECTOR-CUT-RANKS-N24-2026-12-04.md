# Ten exact finite symmetry-sector ranks, with a partial certificate for the final sector at n=24, K=6

December 4, 2026 UTC. Track B. Initial base `1f58d5ac8eb4c7a9d2555af4ca2b052f63a7c053`; reconciled with concurrent physics checkpoints `a4398effbb73ffd8e001f5fd2387fbba07413d33` and `52b3878204a8edb9a42fcc50f97f8d077b918f9a`. The [seven-sector result](TWO-GROUP-CONJUGATE-CUT-RANKS-N24-2026-12-04.md) left [3,3], [2,2,2], [3,1,1,1] and [3,2,1] unresolved. Three more isotypes are now exactly counted. Two attempts on the final sector timed out; their last completed modular rank is a lower bound only. No originality, growing-cutoff, physical energy or mass-gap claim. Separate independent mathematical review of this additive result is pending.

## 1. Three further subgroup rank certificates

Let V=Sym^24(C²), H=Inv(V^⊗6), and S the complete 25-cut sum map with inclusive highest-weight cutoff K=6. Keep the known direct matching kernel M and the separately certified unmatched S6-sign relation. The prior matching theorem applies (n>=6 floor(K/2)+2). Restrict the map to the indicated one-dimensional subgroup character by averaging. The image of the restriction is exactly that character's component of the full image, by averaging any preimage.

For S3×S3, unsigned induction decomposes into [6]+[5,1]+[4,2]+[3,3]. Inducing the restricted sign character twists this decomposition by the full sign: [1^6]+[2,1,1,1,1]+[2,2,1,1]+[2,2,2]. For S4×S2, sign on the first group and trivial on the second twists the earlier oriented two-subset induction by full sign, giving [2,1,1,1,1]+[3,1,1,1]. These decompositions follow from the Pieri rule and conjugation of partitions under sign twist. Subtract only previously established EXACT multiplicity ranks. The [trivial and standard ranks](TRIVIAL-AND-STANDARD-CUT-RANKS-N24-2026-12-04.md), [alternating ranks](FINITE-ALTERNATING-SECTOR-RANKS-2026-12-04.md), [conjugate-standard ranks](CONJUGATE-STANDARD-CUT-RANK-N24-2026-12-04.md), and [two-marked ranks](TWO-MARKED-CUT-RANKS-N24-2026-12-04.md) supply other required exact values.

| Subgroup character | Ambient | Pair domain | Triple domain | Matching | Pair rank | Full rank |
|---|---:|---:|---:|---:|---:|---:|
| S3×S3 trivial×trivial |253|145|23|33|112|135|
| S3×S3 sign×sign |200|167|29|45|122|150|
| S4×S2 sign×trivial |173|140|23|35|105|128|

Pair ceiling is pair-domain dimension minus known matching dimension, capped at ambient dimension. Combined ceiling is pair plus triple domain minus matching, capped at ambient; for the both-sign subgroup subtract one additional relation from the known S6-sign sector. Completed modular ranks reach all ceilings.

| Isotype (multiplicities) | Ambient | Pair domain | Triple domain | Matching | Pair rank | Full rank | Survivors |
|---|---:|---:|---:|---:|---:|---:|---:|
| [3,3] |31|19|2|7|12|14|17|
| [2,2,2] |83|58|11|10|48|59|24|
| [3,1,1,1] |120|91|14|22|69|83|37|

Representation dimensions are 5,5,10 respectively. Their ordinary ambient/removed/surviving dimensions are 155/70/85, 415/295/120, 1200/830/370. In each sector all relations come from M and triple contributions add independently of pair image. Finite results at n=24 only.

## 2. Executed certificate

[Completed fixture](../verify-three-remaining-cut-ranks-n24.py), Python 3.13.5, local Git blob `9d92a8b8a093ec7938ed40587f38321a248be396` verified after upload. Group sizes G and H=6-G, flags A,B choose Sym^d V (0) or wedge^d V (1). Count highest multiplicities by weight-k minus weight-(k+2) monomial counts. Independently average ambient, cut-domain and matching characters. Each fixed cut contributes the product of its two weight-multiplicity traces, or exchange phase (-1)^k times the trace of the square on one side of a swappable triple. Matching character uses established three-slot singlet sign and augmentation trace: at least two active spins <=3 force all three <=6 by triangle inequalities. Exact ambient and cut averages agree with monomial and orbit counts.

For each unordered pair/triple orbit use the number of each group on one side and complementary counts on the other. Lift a stabilizer-character vector by normalized signed or unsigned orbit averaging and pass to symmetric/exterior quotient. The image is the ordinary product in each group with exterior inversion signs where required. A swappable cut requires identical group counts on each side. On that split use multiplicity symmetry (-1)^(A*d+B*s+k), including diagonal pairs only for +1. With n=24 all admitted k are even.

Construct pure highest vectors via modular raising elimination, verifying full row rank in every used nonnegative weight. Characteristic-zero raising is onto; a unit pivot minor over integers localized at the prime ensures every computed highest vector reduces a genuine rational highest vector. Use E v_j=j v_(j-1), F v_j=(24-j)v_(j+1). For coupling weights L,R to k, put r=(L+R-k)/2, c_0=1 and c_(i+1)=-c_i(r-i)(R-r+i+1)/[(i+1)(L-i)] on F^i u tensor F^(r-i) v. Denominators are prime units. Adjacent E contributions cancel; script checks this, multiplicity counts, ladder recurrences and terminal lowering. Contract equal weight-k vectors by sum_l (-1)^l F^l u tensor F^(k-l)v. Equivariant multiplication produces the invariant image. Coefficients on 512 predetermined weight-zero rows are computed exactly. Repeated polynomial splits count once per distinct split, exterior splits carry inversion sign. Nonzero modular minors of rational lifts give characteristic-zero lower bounds; reaching independent upper ceilings proves equality. Second prime corroborates but does not replace lift and upper bound.

Six completed executions, all exited zero (arguments P,G,A,B):

    RESULT 65521 3 0 0 253 {'pair': 145, 'triple': 23} 33 pairrank 112 fullrank 135 columns 168 rows 512 ambientrows 181445
    RESULT 65521 3 1 1 200 {'pair': 167, 'triple': 29} 45 pairrank 122 fullrank 150 columns 196 rows 512 ambientrows 121592
    RESULT 65521 4 1 0 173 {'pair': 140, 'triple': 23} 35 pairrank 105 fullrank 128 columns 163 rows 512 ambientrows 93822
    RESULT 1009 3 0 0 253 {'pair': 145, 'triple': 23} 33 pairrank 112 fullrank 135 columns 168 rows 512 ambientrows 181445
    RESULT 1009 3 1 1 200 {'pair': 167, 'triple': 29} 45 pairrank 122 fullrank 150 columns 196 rows 512 ambientrows 121592
    RESULT 1009 4 1 0 173 {'pair': 140, 'triple': 23} 35 pairrank 105 fullrank 128 columns 163 rows 512 ambientrows 93822

Both primes checked by trial division. Initial unsupported streaming invocation produced no result. No floating-point rank or physics simulation.

## 3. Final sector: partial computation only

The subgroup S3×S2×S1 with trivial characters induces [6]+2[5,1]+2[4,2]+[3,3]+[4,1,1]+[3,2,1]. Pieri on [3] times [2] gives [5]+[4,1]+[3,2]; adding a singleton gives the sum. Its exact ambient/pair/triple/matching dimensions are 711/443/67/110 by subgroup character and product weight counts. Pair/full ceilings are 333/400. The known five other isotypes have total pair rank 244 and full rank 293 in this subgroup. Thus [3,2,1] has ambient 171, pair domain 123, triple domain 18, matching 34, pair rank <=89, full rank <=107, in multiplicities.

[Incomplete fixture](../verify-last-cut-sector-n24-INCOMPLETE.py), local and committed blob `c27ccbeaeac063c8bce47c462f243764fc8dced7`, recursively uses the modular CG lift across three groups. It streams predetermined target coordinates. No swappable cut exists because not every group size is even. First command at P=65521 used 768 selected rows and exceeded 200-second execution budget. Last fully completed orbit/weight block had pair rank 299. Second attempt with 448 rows and skipping coefficient evaluations once rank ceiling is reached also exceeded 200 seconds at the same last completed block/rank. Its change was confined to the coefficient loop: evaluate and insert only if len(rank.piv)<(upper_pair if typ=='pair' else upper_full); still count every column. Its local script hash was `4b5ab3cbe35f2d4594155385e02cf43ec39de82a`. Neither invocation reached a RESULT line or triple blocks.

Last completed output of both:

    COUNTS 65521 711 {'pair': 443, 'triple': 67} 110 ceilings 333 400
    pair (0, 1, 1) 0 5 5
    pair (0, 1, 1) 2 12 17
    pair (0, 1, 1) 4 20 37
    pair (0, 1, 1) 6 27 64
    pair (0, 2, 0) 0 5 69
    pair (0, 2, 0) 4 20 89
    pair (1, 0, 1) 0 13 100
    pair (1, 0, 1) 2 12 111
    pair (1, 0, 1) 4 36 143
    pair (1, 0, 1) 6 34 175
    pair (1, 1, 0) 0 13 182
    pair (1, 1, 0) 2 36 203
    pair (1, 1, 0) 4 59 241
    pair (1, 1, 0) 6 79 292
    pair (2, 0, 0) 0 13 299

The completed modular subset establishes lower bound 299 on subgroup pair rank by the rational lift argument for generated columns. Deduct the EXACT known 244: final pair rank multiplicity >=55. Thus final full rank multiplicity >=55. Triple contribution and exact final kernel remain unresolved.

## 4. Total finite rank enclosure

Ten resolved isotypes: ordinary ambient 5089, pair rank 2656, full rank 3207, survivors 1882. Final irrep has dimension 16 and ambient multiplicity 171, so ordinary ambient dimension 2736. Whole ambient 7825. Full pair/triple domains 5550 and 840; matching kernel 1470. Known unmatched sign relation gives full rank <=4919. Therefore

    4087 = 3207+16*55 <= rank(full map) <= 3207+16*107 = 4919,
    2906 <= survivors <= 3738.

These are finite arithmetic bounds conditional on previous certificates, not exact full rank. Preliminary spoken upper count 3450 was a bookkeeping error; corrected upper count is 3738. No improvement to frozen asymptotic interval follows. Do not infer independence of final triple sector from the other ten.

## Disposition

Ten of eleven finite sectors exactly resolved, pending independent review of new and earlier unreviewed certificates. The sole outstanding isotype [3,2,1] requires completing the rank or improving its partial lower bound. Avoid full recursive marked-ladder expansion or retain smaller reusable exact pivot certificates across cut orbits. Both timed-out computations remain incomplete. This bounded Track B contribution followed failure to obtain a justified interacting upper bound on the original physical halo response. Concurrent [quadratic halo comparison](../2026-12-04-native-guarded-halo-square-root-budget.md) and [true-anchor substitution](../2026-12-04-native-dirichlet-halo-exact-kernel.md) refine approximation and exact source-kernel preservation, not interacting response size. Return to actual scalar suppression for Track A C/D1. No inverse moment, physical threshold, originality, Phase 15, publication or outreach. Frozen manuscript, readiness B, protected main and approved UI unchanged. Preserve Calvin's receipt and prior register.
