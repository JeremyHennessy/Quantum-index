# Exact [4,2] and [2,2,1,1] cut ranks by symmetric and alternating two-group minors

December 4, 2026 UTC. Track B. Initial base `1e04eff0fd466028185c0f5f1548b4f1a6f403b3`; reconciled with concurrent `0a0ad2f167fc8be36e4b1a3141db55309cb92a7f`. This cycle did not obtain an interacting bound on the complete guarded halo response (Track A/D1), and so executes a bounded finite manuscript calculation. Use the exact prior [trivial and standard ranks](TRIVIAL-AND-STANDARD-CUT-RANKS-N24-2026-12-04.md), [sign rank](FINITE-ALTERNATING-SECTOR-RANKS-2026-12-04.md), and [conjugate-standard rank](CONJUGATE-STANDARD-CUT-RANK-N24-2026-12-04.md). Two selected-minor calculations, each repeated at two primes, resolve [4,2] and its conjugate partition [2,2,1,1]. The concurrent [two-marked calculation](TWO-MARKED-CUT-RANKS-N24-2026-12-04.md) separately reaches [4,2] and [4,1,1]. Count the overlapping [4,2] once; together seven of the eleven S6 isotypes are resolved at this fixed n=24 cutoff. No general moving-cutoff result or originality claim.

## 1. Rank certificate and exact interpretation

Use V=Sym^24(C²), H=Inv(V^⊗6), inclusive admitted highest weight K=6, pair cutoff q=3, and the sum map S from the direct sum of the 15 pair and 10 unordered triple ranges to H. Let M be the established direct matching-relation submodule of its kernel, applicable at n>=6q+2. Take G=S4×S2 acting on the first four and last two carriers.

The permutation representation on two-subsets of six labels is Ind_G^S6(1); the elementary Young/Pieri decomposition is [6]⊕[5,1]⊕[4,2]. The same decomposition tensored with the full sign representation gives Ind_G^S6(sign|_G)=[1^6]⊕[2,1,1,1,1]⊕[2,2,1,1]. Both target irreps have dimension nine (hook-length formula). Signed or unsigned subgroup averaging commutes with the sum map. Its image equals the corresponding subgroup isotypic space of the full image: apply the projector to a preimage. Hence exact subgroup ranks minus the previously exact ranks give the new multiplicities. Subtraction of modular lower bounds alone would be invalid.

| Sector | Ambient | Pair domain | Triple domain | Matching kernel | Pair rank | Full rank | Survivors |
|---|---:|---:|---:|---:|---:|---:|---:|
| G, both symmetric |222|126|21|26|100|121|101|
| G, both alternating |117|109|18|35|74|91|26|
| Previously exact S5 fixed |82|42|7|9|33|40|42|
| Previously exact S5 sign |55|53|10|15|38|47|8|
| [4,2], multiplicities |140|84|14|17|67|81|59|
| [2,2,1,1], multiplicities |62|56|8|20|36|44|18|
| [4,2], ordinary dimensions |1260|756|126|153|603|729|531|
| [2,2,1,1], ordinary dimensions |558|504|72|180|324|396|162|

There are no additional relation multiplicities beyond M in either of the newly computed irreps. In particular the respective triple images contribute their full multiplicities 14 and 8 independently of the pair images. The alternating G subgroup has exactly one additional relation dimension, already accounted for by the S6 sign sector. This is not a count of physical states below a physical energy threshold.

## 2. Characteristic-zero ceilings

For each group of carrier labels the quotient by its symmetric or alternating relations identifies its corresponding isotypic component with a symmetric or exterior power of V. In the symmetric case write W_d=Sym^d V; in the alternating case W_d=∧^d V. Use the empty power W_0=C. The G component of H is the singlet in W_4⊗W_2. Let m(d,s,k) be the weight-k multiplicity minus the weight-(k+2) multiplicity in W_d⊗W_s, where d and s count unmarked and marked carriers separately. Count the corresponding (weakly, or strictly, increasing) tuples of indices in [0,24] with prescribed sum; weight is 24(d+s) minus twice that sum. Thus the ambient component has dimension m(4,2,0). The two-group symmetric and alternating monomial counts are exact.

Each unordered cut orbit under G is specified by the number (d,s) of unmarked and marked labels on one side. Representatives for pairs are (0,2), (1,1), (2,0), and for triples (1,2), (2,1). The complement has (4-d,2-s). The last triple is the only swappable orbit. For nonswappable orbits the admitted k contribution is m(d,s,k)m(4-d,2-s,k). On the last orbit the two multiplicity factors are equal; the singlet exchange is (-1)^k. Only even k occur since n=24. The exchange of the three carriers on each side is odd; in the symmetric subgroup case take the symmetric square of the multiplicity space, and in the alternating subgroup case take the exterior square. This gives the dimensions in the first two rows. Signed normalized coset averaging lifts the representative slot into the chosen G component; passing to the product of the two polynomial or exterior quotient spaces gives the product of the representative's images. In the alternating case its sign under permutations is absorbed by the quotient. There is no extra relative factor between cut orbits.

Independently compute the known matching module's G multiplicity by a character average over the 48 subgroup permutations. For each of the 15 geometric matchings retained by a permutation, write p for the induced three-slot permutation and record which internal pairs are reversed. Sum over spin triples j fixed by p satisfying the triangle inequalities and at least two active labels j_i<=3. These triples all have entries <=6, so enumerating [0,6]^3 is exact. The trace contribution of such a triple equals the fixed active slot count minus one, times the sign of each reversed pair (-1)^(24-j_i) and the three-slot singlet sign sign(p)^(sum_i j_i). This is the established matching-character formula used in the earlier full symmetry obstruction; it does not use the computed ranks. Average with weight 1 for symmetric G and sign(g) for alternating G. The resulting M dimensions are 26 and 35. The symmetric pair/full rank ceilings are therefore 100 and 121. The alternating pair ceiling is 109-35=74; the full ceiling is 109+18-35-1=91, since the already verified extra S6 sign relation is independent of M and remains present in the alternating G component. These are upper bounds over C before any modular calculation. The symmetric counts agree with Calvin's separately derived concurrent report.

## 3. Exact lower minors

Use the monomial convention v_j=x^(24-j)y^j, E v_j=j v_(j-1), F v_j=(24-j)v_(j+1). Extend by derivation on W_d. The script generates pure highest spaces by exact elimination modulo prime p, tracking a preimage with each pivot. The full row rank of E between nonnegative weight k and k+2 is checked at every used pure highest space; characteristic-zero surjectivity holds by SL(2) decomposition. A unit pivot minor gives rational lifts in the localization at p. For the tensor product W_d⊗W_s it uses explicit Clebsch–Gordan coupling of pure highest vectors of weights L,R. For desired weight k, set r=(L+R-k)/2 with 0<=r<=min(L,R), and use

    w = Σ_(i=0)^r c_i F^i u ⊗ F^(r-i) v,
    c_0=1,
    c_(i+1)=-c_i (r-i)(R-r+i+1)/[(i+1)(L-i)].

The adjacent raising terms cancel by the usual unnormalized ladder recurrence. Every denominator factor is at most 96 and is a unit for each used prime. Each constructed vector is checked to be killed by E, and the count agrees with the exact weight-difference multiplicity. For each used final vector the entire admitted ladder and its terminal lowering condition are checked. Contract the two equal weight k ladders with alternating coefficients (-1)^l at F^l u⊗F^(k-l)v, l=0,...,k. This is the singlet by the same ladder identity. Multiply the unmarked and marked factors separately in their symmetric or exterior algebra; the multiplication is equivariant. On the swappable split use i<=j for symmetric G and i<j for alternating G, since all admitted k are even. This precisely selects the required multiplicity symmetry.

The implementation evaluates 512 predetermined weight-zero coefficient rows in each subgroup chart, selected with Python Random(20261204). For ordinary polynomial multiplication a repeated monomial split is counted once per distinct pair of multisets. For exterior multiplication the inversion sign is included separately in each carrier group. The coefficient restriction can only LOWER rank. Exact nonzero modular minors of these genuine rational lifts prove characteristic-zero lower ranks. Since the resulting ranks equal the already established ceilings, the total subgroup ranks are exact. The selected row computation does not rely on randomness of the pivot set or a floating-point rank tolerance. Repeating at another prime corroborates the certificate, but is not a replacement for the rational lift and upper bound.

## 4. Executed results and custody

[Executed fixture](../verify-two-group-conjugate-cut-ranks-n24.py), Python 3.13.5, Git blob `7032dab0f5bf5496eb12bf1b33ebf76e120d9f70` (verified byte-for-byte). Run with argument pairs 65521 0, 65521 1, 1009 0, 1009 1; second argument 0 for both symmetric, 1 for both alternating. Both primes are checked by trial division. Four completed local runs gave:

    RESULT 65521 0 222 {'pair': 126, 'triple': 21} 26 pairrank 100 fullrank 121 columns 147 rows 512 ambientrows 140281
    RESULT 65521 1 117 {'pair': 109, 'triple': 18} 35 pairrank 74 fullrank 91 columns 127 rows 512 ambientrows 87864
    RESULT 1009 0 222 {'pair': 126, 'triple': 21} 26 pairrank 100 fullrank 121 columns 147 rows 512 ambientrows 140281
    RESULT 1009 1 117 {'pair': 109, 'triple': 18} 35 pairrank 74 fullrank 91 columns 127 rows 512 ambientrows 87864

The second-prime runs exited zero. The first attempted command used an unavailable streaming execution mode and was replaced by ordinary bounded container execution; no result from that failed invocation is counted. All four completed arithmetic runs reach the expected upper bounds. The prior separately reviewed symmetric computation using p=65537 supplies an additional comparison for [4,2]. Independent mathematical review of the new doubly alternating result is pending.

## Disposition

The initial cycle's new subgroup computations and Calvin's concurrent computation jointly resolve seven of eleven S6 isotypes at n=24,K=6: [6], [5,1], [4,2], [4,1,1], [2,2,1,1], [2,1,1,1,1], [1^6]. The first six named sectors have no extra relation beyond matching; [1^6] has the previously established one. The outstanding four are [3,3], [3,2,1], [3,1,1,1], [2,2,2]. This does not settle the full family or a growing-cutoff theorem. The fixed manuscript's bounds and readiness B remain unchanged. The primary Track A obstacle is still the quantitative upper bound on the complete original-action guarded halo response with actual normalized signed source and physical ordered limits; neither this finite algebra nor the positivity of the proxy pays it. Next test a genuine interacting upper estimate, or record that it remains blocked; on Track B the mixed subgroup sign twist could address [3,1,1,1]. No mass-gap proof, originality claim, publication, Phase 15 or protected main/application change. Preserve the concurrent Calvin receipt.
