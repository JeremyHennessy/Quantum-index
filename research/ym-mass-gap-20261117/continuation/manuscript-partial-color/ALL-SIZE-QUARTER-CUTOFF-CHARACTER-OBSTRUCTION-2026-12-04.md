# All-size character obstruction at the equal-label quarter cutoff

December 4, 2026 UTC. Track B. Initial base `b6db4262f143d1abea642342a28815727f2d34f9`. This is a bounded analytical and exact-arithmetic continuation of the [finite S6 character obstruction](COMPLETE-CUT-SYMMETRY-OBSTRUCTION-2026-12-04.md) and the [complete n=24 rank](COMPLETE-N24-CUT-RANK-CERTIFICATE-2026-12-04.md). It determines exactly which integer n>=4 at K=floor(n/4) have a negative virtual survivor multiplicity after accounting for the known matching-relation module. It does NOT determine the actual kernel for every n or prove eventual matching-relation exhaustion. No independent mathematical referee or originality claim for this extension.

## 1. Statement

Let V_n=Sym^n(C²), H=Inv(V_n^tensor6), C the direct sum of the 15 admitted pair slots and 10 unordered admitted triple slots, K=floor(n/4), q=floor(K/2). The established [matching theorem](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) gives a genuine S6 module M in the kernel of the sum map. Its applicability condition n>=6q+2 holds for n>=4: for q=0 this is immediate, and for q>=1 use n>=8q. As before, with W the common survivor space and U=ker(sum)/M,

    [W]-[U]=[H]-[C]+[M].

Negative multiplicities of the virtual character on the right force extra relation multiplicities in U. Exact negative multiplicities occur at the following and ONLY the following n>=4:

| n | Negative multiplicities (partition: multiplicity) | Forced ordinary relation dimensions |
|---:|---|---:|
|5|[2,2,1,1]: -1|9|
|6|[2,1,1,1,1]: -1|5|
|8|[3,2,1]: -1; [3,1,1,1]: -2; [2,2,2]: -1; [2,2,1,1]: -1; [2,1,1,1,1]: -3|65|
|10|[2,1,1,1,1]: -1|5|
|12|[2,1,1,1,1]: -1|5|
|24|[1^6]: -1|1|

For all n>=25 the virtual character has nonnegative multiplicities. This is necessary, not sufficient, for U=0. In fact for every n>=69 even [H]-[C] has strictly positive multiplicities, without using M in that tail. Earlier work already gave asymptotic isotypic estimates with O(n²) errors; the new result is an explicit infinite-range certificate and complete exception list, not the discovery of eventual positivity in principle.

## 2. Exact polynomial tail, not interpolation conjecture

For a permutation with cycle lengths c=(c_1,...,c_r), let s=sum c_i and define

    F_(n,c)(z)=prod_i (1-z^(c_i(n+1)))/(1-z^c_i).
    h(n,c,k)=[z^((sn-k)/2)]F_(n,c) - [z^((sn-k)/2-1)]F_(n,c),

interpreted as zero for incompatible parity, with negative coefficient indices zero. This is the trace on the highest-weight-k multiplicity space: a permutation commutes with SU(2), and consecutive weight characters differ by the appropriate highest-weight character. For H take s=6,k=0. For C sum over preserved pair and triple slots the products of the two side multiplicity traces over admitted k. For a triple exchanged with its complement take the trace of the squared permutation on one side times (-1)^k, by the singlet exchange symmetry. A permutation which does not preserve the unordered cut contributes zero on that slot. These are the same character formulas as the previous obstruction report.

Write P_c(u)=[z^u]prod_i(1-z^c_i)^(-1). Let L=lcm(c_i). Then

    prod_i(1-z^c_i)^(-1)
      = B_c(z)/(1-z^L)^r,
    B_c(z)=prod_i(1+z^c_i+...+z^(L-c_i)).

The polynomial B_c has degree rL-s<rL. On any fixed residue of nonnegative u modulo L, P_c(u) is a polynomial of degree at most r-1: sum, over monomials z^v of B_c with v congruent to u, their integer coefficients times the binomial polynomial binom((u-v)/L+r-1,r-1). When u<v the negative integer (u-v)/L is at least -(r-1), and that binomial polynomial vanishes; thus no initial exceptions for u>=0. For u<0 the coefficient is zero separately.

The numerator in F_(n,c) expands in powers z^(j(n+1)) with integer coefficients and 0<=j<=s. For n>=69 and K=floor(n/4), the sign of each coefficient index in h is uniform throughout the required ranges: for H, indices 3n and 3n-1 shifted by j(n+1) are nonnegative exactly for j<=2. For side size 2 and k=2i (0<=i<=floor(n/8)), the unshifted indices n-i and n-i-1 are nonnegative and every j>=1 gives negative indices. For size 4 use 2n-i and 2n-i-1, with nonnegative indices exactly for j<=1. For size 3 write p=n mod2, k=p+2i<=K, use (3n-p)/2-i and the index one lower, with nonnegative indices exactly for j<=1. The latter cases include the squared permutation trace for exchanged triples. These elementary inequalities use only n>=69, not asymptotics or a numerical fit.

Fix n_0 in {69,...,548}, n=n_0+480t for integer t>=0. Ambient coefficient arguments have constant residues because the relevant L divides lcm(1,2,3,4,5,6)=60. For cut sides L divides 12. Split the summation index i into its twelve residue classes. Their coefficient arguments have constant residues for each class because the n increments, even the half increments 240, are multiples of 12. Both admitted i ranges start at zero and their upper limits increase by 60 each time n increases by 480; within an i-residue class modulo 12 the number of terms increases by five. Therefore every product of side multiplicity traces is a polynomial in t and the residue-class summation index, and its sum is a polynomial in t (ordinary finite sums of integer powers). The degree before cancellation is at most five: at most four from the product of two side coefficient polynomials, plus one from summation; the ambient coefficient has degree at most five. Thus each virtual multiplicity of H-C is a polynomial on these 480 progressions. Moreover its absolute value is bounded by dim H+dim C=O(n³) by the exact dimension formulas and K<=n/4. Consequently each such polynomial has degree at most three. This analytical degree bound is essential: finite differencing alone would not establish a tail theorem.

## 3. Executed infinite-range certificate

For each of the 480 starting values n_0, compute exact multiplicities f_lambda(t) of H-C at t=0,1,2,3,4 using the finite geometric coefficients, preserved-cut traces and the S6 irreducible character table. The table is generated by the Frobenius alternant coefficient formula and checked for character orthogonality and sum of squared dimensions 720. The fourth forward difference is zero in all 5,280 cases, consistent with the proven cubic degree. For every one of the 480 times 11 cubic polynomials, use Newton's exact identity

    f_lambda(t)=f_lambda(0)+Delta f_lambda(0) binom(t,1)
                   +Delta² f_lambda(0) binom(t,2)
                   +Delta³ f_lambda(0) binom(t,3).

The minima of the four coefficient arrays across all progressions and partitions are respectively

    49, 54031, 261305, 234300.

Every coefficient is positive. For integer t>=0 every binomial on the right is nonnegative, proving f_lambda(t)>=49 on the whole tail. Since M is a genuine representation its multiplicities are nonnegative and the conclusion also holds for H-C+M. No empirical extension of a finite rank computation is involved. The 480 progressions cover all integers n>=69.

For the remaining n=4,...,68, calculate H-C+M by exact integer character projection. For each preserved matching the established augmentation trace is the fixed active slot count minus one, with the internal-pair orientation and three-slot singlet phases. At least two active spins <=q and triangle admissibility force every spin <=2q; the enumeration is exhaustive within the true cap n. The identity character of M is checked against 45J2-15J3 and that of H-C against the closed dimension formulas. The resulting negative multiplicities give precisely the six exceptions in section 1. The finite and tail calculations are independent of the previously computed image rank at n=24.

## 4. Reproduction and checks

[Executed all-size script](../character_tail.py), Python 3.13.5; local Git blob 4c808cd2928b5fd05979cfa98d16934b21357ca6. It uses Python integer arithmetic for every character, coefficient and finite difference. The first attempted streaming invocation was rejected by the execution environment before any file was created; a subsequent attempt to open the absent file failed. The ordinary bounded invocation then completed with zero exit and the following output (long small-exception line summarized by the exact table above):

    residues checked 120 minima [49, 54031, 261305, 234300]
    residues checked 240 minima [49, 54031, 261305, 234300]
    residues checked 360 minima [49, 54031, 261305, 234300]
    residues checked 480 minima [49, 54031, 261305, 234300]
    Newton minima [49, 54031, 261305, 234300]
    witnesses [(72, (1,1,1,1,1,1)), (72, (1,1,1,1,1,1)), (72, (1,1,1,1,1,1)), (69, (6,))]
    negative [] 0
    PASS: no character-forced extra relation for any n>=69; finite exceptions exhaust n>=4 in the character test.

[Executed crosscheck](../crosscheck_character_tail.py), blob 364629d21a191f630c2dfd6928365348a63e83d9, uses a different direct bounded finite-geometric recurrence instead of the unbounded restricted partition plus numerator inclusion-exclusion. It imports shared character metadata and compares selected weight differences; it also enumerates symmetric and exterior weight indices directly for twelve small ambient examples. Actual zero-exit output:

    direct bounded recurrence comparisons 36581
    direct symmetric and exterior ambient comparisons 24

The second implementation checks weight coefficients and selected ambient dimensions, not the entire proof independently. The 5,280 cubic cases have 21,120 exact Newton coefficient signs and 5,280 fourth-difference comparisons. These are repeated arithmetic assertions, not independent statistical samples. Both scripts were fetched back with Git blobs matching the local files. No new independent mathematical referee.

## Disposition

This completes the *character obstruction* test for the equal-label quarter-cutoff family for all n>=4. The established lower survivor bounds and the frozen manuscript are unchanged. The complete n=24 rank already shows that symmetry can detect its unique unmatched relation, but no theorem says all unmatched relations must give negative virtual multiplicities. Next structural counting work should bound the actual mixed cut relations or provide a geometric/syzygy argument, not infer matching exhaustion from positive character values. Track A remains primary: the normalized even endpoint predictor, both-excited original-period response, qualified spectral limits, critical inverse moment and dense-family physical threshold remain open. No mass-gap proof, priority certification, external review, Phase 15, outreach or publication. Preserve the approved app, frozen manuscript, main and Calvin's existing receipt.
