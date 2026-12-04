# Exact finite alternating-sector ranks for simultaneous SU(2) soft cuts

2026-12-04 UTC · Track B · base `a74ab614ff7d6de2df50a8a0cbc2458f2d70aa5c`. Internal mathematical checks only. No change to the frozen manuscript or its originality/readiness assessment.

## Result

For equal highest weights (n = 16 through 33) and inclusive cutoff `K=floor(n/4)`, the alternating part of the pair-only and full 25-cut sum maps attains its characteristic-zero rank ceiling (min(H,C-M)) in all 18 cases, using the appropriate cut domain in each test. Here (H) is ambient sign multiplicity, (C) the cut-domain sign multiplicity and (M) the known pair matching sign kernel. **Only (n=24,K=6) in this range has a further alternating relation.** At (n=24) the pair image already fills the ambient alternating sector and the nonzero triple image does not increase its rank. At (n=28) and (n=32) the triple image instead increases the rank by one. These are exact comparisons, not a monotonicity claim about finite defects.

| n | K | ambient sign | pair domain | triple domain | matching kernel | pair rank | combined rank | extra alternating relations |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|16|4|0|0|0|0|0|0|0|
|17|4|8|8|1|1|7|8|0|
|18|4|0|0|0|0|0|0|0|
|19|4|10|9|1|1|8|9|0|
|20|5|1|0|0|0|0|0|0|
|21|5|13|10|2|1|9|11|0|
|22|5|1|0|0|0|0|0|0|
|23|5|16|11|2|1|10|12|0|
|24|6|2|4|1|2|2|2|1|
|25|6|20|12|2|1|11|13|0|
|26|6|3|4|0|2|2|2|0|
|27|6|24|13|2|1|12|14|0|
|28|7|4|4|1|2|2|3|0|
|29|7|29|14|3|1|13|16|0|
|30|7|6|5|0|2|3|3|0|
|31|7|34|15|3|1|14|17|0|
|32|8|8|5|1|2|3|4|0|
|33|8|40|31|3|5|26|29|0|

## Reduction and proof of exactness

1. The projection to carrier sign identifies ambient invariants with the singlets in `wedge^6 V_n`. On a representative pair cut, use the singlets in `wedge^2 V_n ⊗ wedge^4 V_n`, restricted to highest weight (k≤ K) on each side. On a triple cut use two copies of `wedge^3 V_n`. Exchanging the 3+3 groups is odd; exchanging the two (V_k) factors in a singlet gives ((-1)^k). Thus take the antisymmetric square of the multiplicity space for even (k) and its **symmetric** square for odd (k), including diagonal entries in the latter. Normalized signed coset averaging into the unordered cut slots gives exterior multiplication on the image with no unknown inter-family scale. The sign-domain dimensions follow by the exact weight difference (m_d(k)=dim(∧^d V_n)_k-dim(∧^d V_n)_{k+2}).
2. The matching theorem applies since (n≥6⌊K/2⌋+2) in this range. Use one matching and sorted integral spins (a≤ b≤ c≤ a+b), each with (n-j) odd; distinct orbital stabilizers are thereby counted once. A slot is active when (j≤⌊K/2⌋). For all distinct spins the sign multiplicity is active count minus one (zero for an empty active set). If exactly two spins are equal, the transposition of their blocks is even on carriers and acts on the invariant coupling by ((-1)^{a+b+c}). For odd sum this selects the alternating augmentation line iff the repeated slots are active; for even sum it selects the invariant augmentation of the active orbits, of dimension active-orbit count minus one when nonempty. For three equal spins the nonzero augmentation is standard, with neither trivial nor alternating character. A separate enumeration agreed on all 18 matching counts.
3. The [fixture](../verify-finite-alternating-sector-ranks.mjs) computes admitted highest spaces by elimination mod the verified prime 65521. For every used space it checks full row rank of (E) from weight (k) to weight (k+2); characteristic-zero surjectivity follows because (k≥0) and each representation containing weight (k+2) also has weight (k) with a nonzero raising coefficient. A pivot minor that is a unit mod the prime lifts the chosen free-variable kernel basis over ℤ localized at the prime. Thus the modular bases used here are actual reductions of characteristic-zero highest bases. This detail is essential: an arbitrary larger modular kernel would not suffice. Apply exact integer lowering (F) and exterior multiplication, contracting (Σ_{l=0}^k(-1)^lF^lv∧ F^{k-l}w). The ladder normalization has no extra binomials; the parity of the contraction gives the correct symmetric/alternating multiplicity image. The script checks the images are killed by both (E) and (F); products of reduced residues and bitmask integers remain exact below the binary64 integer limit. Each nonzero modular image minor proves a **lower** rank over ℚ. The independently derived ambient/matching ceilings give the matching **upper** ranks, proving equality. Exiting a row calculation at its ceiling loses no rank information.
4. Separate adversarial internal review confirmed the matching stabilizers and pivot-minor lift, plus the normalization of the [explicit earlier integer relation](EXPLICIT-MIXED-ALTERNATING-RELATION-2026-12-04.md). Independent BigInt arithmetic verified its two-row minor and the three displayed relations on the two witness rows. Since the ambient image has dimension two and this minor is injective on it, the two-row check suffices for those relations. The direct prime-field reconstruction also detects a nonzero triple component at (n=24). This confirms rather than counts the earlier explicit integer relation as a new discovery.

## Boundaries and follow-up

This rules out additional **alternating** finite defects at the 17 other indicated checkpoints. It does not decide other isotypes, the total rank at (n=24), eventual matching-kernel exhaustion, the full quarter-scale asymptotic survivor fraction, originality, or anything about physical energies. Track B readiness remains B. Next manuscript test: use the first nontrivial isotypic component in which matching has not been verified, rather than expanding this finite sign sweep without a structural hypothesis. Track A's first missing physically normalized Wilson stress-trace moment is still open. The concurrent zero-momentum Maxwell result defeats kinematic cancellation alone, so return to the actual compact Wilson retained neutral interaction and source-weighted error.
