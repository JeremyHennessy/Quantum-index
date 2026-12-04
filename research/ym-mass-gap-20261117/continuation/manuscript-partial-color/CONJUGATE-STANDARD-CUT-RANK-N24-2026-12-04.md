# Exact conjugate-standard cut rank at n=24, K=6

December 4, 2026 UTC. Track B, initial base `defd90d5df1f105261016fd6bda8c39ecc063d1e`, reconciled with concurrent `b77f7a27e2446478209c9fb9f28e8569beb815fc`. Following the [trivial and standard rank calculation](TRIVIAL-AND-STANDARD-CUT-RANKS-N24-2026-12-04.md) and the [alternating-sector ranks](FINITE-ALTERNATING-SECTOR-RANKS-2026-12-04.md), resolve the conjugate-standard carrier symmetry [2,1,1,1,1]. This is an exact finite characteristic-zero rank, certified by modular lower minors and an independent analytic upper bound using the previously reviewed matching theorem. No claim of novelty or separate independent mathematical referee of this new derivation.

## 1. Exact result and fixed-space reduction

Use V=Sym^24(C²), six equal carriers, inclusive soft cutoff K=6, and the previously defined complete 25-slot cut map S:C_pair⊕C_triple→H=Inv(V^⊗6). Its known pair matching relation module M lies in ker S; the direct matching theorem applies because n=24≥6 floor(K/2)+2=20. Let S5 act on the five unmarked carriers, fixing the sixth. Take its sign-isotypic subspace (a sum of sign copies, not necessarily the full S6 alternating sector).

Inducing sign of S5 to S6 is sign tensored with the six-carrier permutation representation. This splits exactly into the S6 sign and conjugate-standard representation of dimension five. Thus for each S6 module its S5-sign dimension equals its S6-sign multiplicity plus its conjugate-standard multiplicity. The image of S restricted to S5-sign is the S5-sign part of the image: the signed subgroup averaging idempotent commutes with S and projects any preimage to a preimage with the required symmetry. Use the exact sign-sector ranks already established, not a subtraction of two modular lower bounds.

| Sector (dimensions or multiplicities as specified) | Ambient | Pair domain | Triple domain | Matching kernel | Pair rank | Full rank | Additional relations | Survivors |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| S5 sign (marked carrier) |55|53|10|15|38|47|1|8|
| S6 sign |2|4|1|2|2|2|1|0|
| Conjugate-standard, multiplicities |53|49|9|13|36|45|0|8|
| Conjugate-standard, actual dimensions |265|245|45|65|180|225|0|40|

In particular all thirteen relation multiplicities in the conjugate-standard sector are explained by the known pair matching relations. The triple domain contributes its full nine multiplicities independently of the pair image. It is the fourth of eleven S6 isotypes now resolved at n=24. Seven others, the full-family rank, and the growing-cutoff question remain open.

## 2. Independent dimension and matching ceilings

The ambient marked sign space consists of the singlets in wedge^5 V⊗V. Within the unmarked slots antisymmetrize and keep the marked factor separate. The cut representatives under S5 are:

- pair containing the marked carrier: (V⊗V)⊗wedge^4 V;
- pair excluding it: wedge^2 V⊗(wedge^3 V⊗V);
- triple, with the side containing the marked carrier designated first: (wedge^2 V⊗V)⊗wedge^3 V.

Within each shape admit only the two matching highest weights k≤6. The triple-side swap is not in the marked-carrier stabilizer. The signed average over cut translates lifts the representative slot into the S5-sign domain; alternating the unmarked carriers by the normalized exterior-product identification then gives exactly the exterior product in the five unmarked variables, with the marked variable unchanged. Each translate contributes the same wedge image after its averaging sign, so there is no unknown relative scaling. The signed lift is an isomorphism onto the corresponding fixed-orbit domain.

If m(d,s,k) is the dimension of the weight-k subspace minus weight-(k+2) subspace in wedge^d V⊗V^s, s=0 or 1, standard SL(2) decomposition gives its highest multiplicity. Count increasing indices from 0 to 24, with one additional unrestricted marked index when s=1; the weight is (d+s)24−2 times their sum. The exact counts for the pair orbits are 15 and 38, and the triple orbit has dimension 10. The marked ambient dimension is 55. Independent elementary-generating-function DP over the available exterior indices agrees on all these dimensions and the unmarked sign dimensions 2,4,1. The DP used an array keyed by (number of exterior indices,sum), beginning at (0,0):1; for each new index j add the previous entry at (d,s) to (d+1,s+j). The marked index is then counted by summing over its 25 possible values.

For the matching module, fix the matched pair containing the marked carrier and call its spin a. The other two pairs have spins b≤c. Their internal reversals require b,c odd because n is even; the marked pair has no internal reversal in S5. Count a=0..24 and odd b,c in 1..23, subject to |a−b|≤c≤a+b. Active spins are ≤3. Let r be the number active, ignoring r<2. If b<c there is no stabilizer interchanging those pairs, and contribute r−1. If b=c, the block exchange is even on the unmarked carriers, with singlet phase (−1)^a. For a odd the sign-fixed augmentation contribution is 1 exactly if the two repeated slots are active, otherwise 0. For a even it is the number of active orbits minus one, i.e. 1_(a≤3)+1_(b≤3)−1. This counts each spin orbit once and gives matching dimension 15. The previously reviewed S6 sign matching dimension is 2. Hence pair rank ≤53−15=38. Full rank ≤53+10−15−1=47, using also the already established unmatched S6-sign relation at n=24, which remains an independent relation in the marked sign subspace.

## 3. Exact selected coefficient minors, and why they prove characteristic-zero rank

Use the monomial v_j=x^(24−j)y^j with E v_j=j v_(j−1), F v_j=(24−j)v_(j+1). Extend by derivation on the exterior powers and marked tensor factor. For all unmarked highest spaces used in the fixture, exact prime-field elimination checks full row rank of E between weight L and L+2. In characteristic zero this raising map is onto by SL(2) decomposition. Its pivot minor being a unit modulo p, the computed kernel vectors with distinguished free coordinates lift to characteristic-zero highest vectors with denominators prime to p.

The first direct expansion attempt and subsequent full marked-space elimination exceeded the execution budget and are not claimed as completed tests. The successful implementation instead couples the unmarked highest vectors to the marked V24 using Clebsch–Gordan ladders. For a highest vector v of weight L and desired weight k, put r=(L+24−k)/2. Only |L−24|≤k≤L+24 and integral 0≤r≤min(L,24) are used. Define

    w = Σ_(i=0)^r c_i F^i v ⊗ F^(r−i) v_0,
    c_0=1,
    c_(i+1)=−c_i (r−i)(24−r+i+1)/[(i+1)(L−i)].

The adjacent E contributions cancel, because E F^i v=i(L−i+1)F^(i−1)v and the corresponding identity holds on the marked carrier. The denominators here have factors at most 30 and are units at both tested primes. The script checks E w=0 and counts all expected marked highest multiplicities. Thus all marked vectors also lift to characteristic-zero highest vectors, without computing a huge marked nullspace. For the equal admitted weight k on the two sides, the singlet image is the wedge product of the five unmarked factors in Σ_(l=0)^k (−1)^l F^l u⊗F^(k−l)w, preserving the marked coordinate. The ordinary ladder identity shows this is killed by E and F before the wedge quotient; the quotient is equivariant. The program checks every used final ladder recurrence and terminal lowering condition.

Only 256 predetermined coefficient rows of the weight-zero wedge^5 V⊗V chart (31,474 rows) are needed for the rank lower certificate. Select these with Python Random(20261204) and sort the result, identically in the two prime tests. The exact wedge coefficient at each chosen row is computed by summing over partitions of its five distinct indices, including the permutation inversion sign, and the k+1 singlet ladder terms. No floating-point linear algebra or stochastic assertion about a typical minor is used. Restriction to a set of rows can only LOWER rank. A nonzero residue minor gives a nonzero rational minor of the actual characteristic-zero lifted images. The verified rank lower bounds reach the independent upper bounds from section 2, so no evaluation of the other rows is required to prove equality.

## 4. Executed reproducibility

[Executed Python fixture](../verify-conjugate-standard-cut-rank-n24.py), Python 3.13.5, exact local Git blob `bb01d3f5749002746642fed3f28a9bd86da6b6af` verified after upload. Run once with no argument (prime 65521) and once with argument 1009; both primes checked by trial division. The first two incomplete approaches were replaced by the smaller CG construction and coefficient restriction; no incomplete run is counted as a success.

Both completed runs produced the following identical rank progression:

| Contribution | k | New columns | Cumulative selected-row rank |
|---|---:|---:|---:|
| marked pair orbit |0|4|4|
| marked pair orbit |4|7|11|
| marked pair orbit |6|4|15|
| unmarked pair orbit |2|12|22|
| unmarked pair orbit |6|26|38|
| marked triple orbit |2|2|40|
| marked triple orbit |6|8|47|

Final output at both primes:

    RESULT 55 {'pair': 53, 'triple': 10} 15 pairrank 38 fullrank 47

Both runs completed all 63 generated column evaluations on the 256 chosen coordinates. The two primes are corroborating exact lower certificates, not a statistical rank estimate; the analytic upper bound is essential. Separate mathematical review of the new marked alternating lift and matching count is pending. This is not a full n=24 calculation or a growing-cutoff theorem.

## Disposition

This bounded Track B cycle was selected because no genuine interacting upper bound on the retained scalar response was obtained. Concurrent [guarded positive halo replacement](../2026-12-04-native-guarded-positive-four-frequency-halo.md) supplies a useful original-period replacement on qualified guarded pages but does not estimate its size. Return to the actual interacting full scalar response, not another conditional localization or spectral reconstruction alone. The frozen manuscript, its stated asymptotic bounds and readiness B are unchanged. No originality certification, inverse spectral moment, mass gap, continuum construction, Phase 15, publication or outreach.
