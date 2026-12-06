# Exact actual trivial-sector mixed rank at the first critical grade

2026-12-06 UTC · Track B · base `29f76109480bf69fbeecae14ddcdd26343980128`. At \(n=32,K=8\) the full actual 25-cut sum has **rank 34 inside the S6-trivial sector of dimension 54**. Exactly 20 trivial dimensions survive, and all relations in this sector come from the known matching kernel. This is the first grade of the critical \(n=32L\) progression; the previously recorded [n=32 plane-jet certificate](CRITICAL-N32-PLANE-JET-KERNEL-2026-12-05.md) proves injectivity of a different observation map and does not give this rank. The [previous trivial and standard rank calculation](TRIVIAL-AND-STANDARD-CUT-RANKS-N24-2026-12-04.md) treats a different grade.

| Quantity at n=32, K=8 | Trivial dimension |
|---|---:|
| Ambient | 54 |
| Pair domain | 33 |
| Triple domain | 6 |
| Known matching relation module | 5 |
| Pair rank | 28 |
| Mixed rank | 34 |
| Simultaneous survivors | 20 |

## Independent ceilings and exact arithmetic

Fixed spaces are exact in characteristic zero by Reynolds averaging. Use the same pair stabilizer \(S_2\times S_4\) and unordered triple stabilizer \(S_3\wr S_2\) as in the n=24 certificate. If \(m_d(k)\) counts highest weight k in \(\operatorname{Sym}^d V_n\), the fixed pair and triple domains have dimensions \(\sum_{k\le K}m_2(k)m_4(k)\) and \(\sum_{k\le K}m_3(k)(m_3(k)+1)/2\) respectively for even n: k even implies the two-side exchange sign is positive. Multiset weight counts give \(m_d(k)=[x^s]h_d(1,x,\ldots,x^n)-[x^{s-1}]h_d(1,x,\ldots,x^n)\) with \(s=(dn-k)/2\). Independent integer dynamic programming gives 33 and 6. The known matching kernel applies since \(32\ge 6\lfloor K/2\rfloor+2\). In the fixed sector internal pair exchange requires even pair spin label j=k/2; the 3-pair singlet then has positive permutation phases. Sum over sorted even j labels satisfying the triangle inequalities; a block contributes its number of distinct active j values minus one, bounded below by zero. Independent enumeration gives five. Thus characteristic-zero rank ceilings are 28 and 34.

The exact modular lowering-ladder fixture at p=65,521 reaches both ceilings. The ascending weight matrices checked in the computation have full target row rank modulo p; the same pivot minors lift to units over \(\mathbb Z_{(p)}\), and the modular highest columns are reductions of actual rational highest vectors. The unnormalized lowering cups use alternating coefficients as in the n=24 certificate; both raising and lowering annihilation are tested. The full S6 fixed image is the commutative product of the two fixed factor spaces, with orbit lift provided by averaging. Nonzero image minors give characteristic-zero lower bounds, not simply ranks assumed invariant under field change. They match the independent ceilings. Triple rank increases by all six domain dimensions: there is no triple-only or mixed additional relation in this one sector and grade.

## Classical ambient cross-check and the remaining step

Multiplying six linear factors pulls coefficient polynomials of degree n on binary sextics back to symmetric multihomogeneous polynomials of degree n in each factor. Every complex sextic factors, so pullback is injective; both full representation spaces have dimension \(\binom{n+6}{6}\), making it bijective and equivariant, before taking singlets. [Cléry, Faber and van der Geer, §3, p. 1652](https://pure.mpg.de/pubman/item/item_3118277_2/component/file_3118278/Clery_Covariants_2017.pdf#page=4) give the classical invariant degrees 2, 4, 6, 10, 15 and the quadratic relation of the odd invariant over the even ring. Counting monomials in the four even generators gives 54 at n=32, independently of the weight computation. The classical ring gives the **ambient** size, not the product-image rank for two moving spectral cutoffs; no claim of originality is made for it or for using fixed-space exactness.

This anchors the [asymptotic S6-trivial reduction](ACTUAL-MIXED-RANK-ISOTYPE-EQUIDISTRIBUTION-2026-12-06.md) at one genuine grade. One grade cannot establish the leading constant, and this rank says nothing about nontrivial isotypes at n=32. The next decisive task is to bound the excess kernel by \(o(n^3)\) or exhibit a growing family of relations. Complete finite checks at additional critical grades may help distinguish the two, but cannot replace that proof. [Reproducible fixture](verify-trivial-mixed-cut-rank-n32.mjs). Separate internal referee verified the exact independent domain counts and the localization criterion. The frozen manuscript and readiness B are unchanged. No peer review, originality certification or transfer-energy claim.
