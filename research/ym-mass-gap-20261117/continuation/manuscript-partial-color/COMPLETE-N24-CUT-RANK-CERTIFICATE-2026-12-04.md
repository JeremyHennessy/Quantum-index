# Complete n=24, K=6 soft-cut rank by projected bracket evaluation

December 4, 2026 UTC. Track B. Base `fd8495fa6aaefb3511c5225f112626ac5dade3e3`. The [ten-sector calculation](TEN-SECTOR-CUT-RANKS-N24-2026-12-04.md) left the final S6 isotype [3,2,1] unresolved after two timeouts. This cycle replaces its large recursive Clebsch–Gordan expansion with an exact finite-field evaluation of integer invariant polynomials projected to a small subgroup. Both completed primes reach the independent characteristic-zero ceilings. Conditional on the previous mathematical certificates, the full finite rank and survivor count at this single cutoff are now exact. This does not certify originality, a growing-cutoff theorem, physical low-energy weight, or the mass gap. No separate independent mathematical referee of the new final calculation yet.

## 1. Result

Let V=Sym^24(C²), H=Inv(V^⊗6), C the direct sum of the fifteen pair and ten unordered triple cut ranges at inclusive highest-weight cutoff K=6, and S:C→H the sum map. Let M be the known direct matching-relation module in the pair part of ker S. The [reviewed matching theorem](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) applies since 24≥6 floor(6/2)+2=20.

| S6 isotype | Irrep dimension | Ambient multiplicity | Pair rank multiplicity | Full rank multiplicity | Ordinary survivors |
|---|---:|---:|---:|---:|---:|
| [6] |1|29|12|15|14|
| [5,1] |5|53|21|25|140|
| [4,2] |9|140|67|81|531|
| [4,1,1] |10|94|44|52|420|
| [3,3] |5|31|12|14|85|
| [3,2,1] |16|171|89|107|1024|
| [3,1,1,1] |10|120|69|83|370|
| [2,2,2] |5|83|48|59|120|
| [2,2,1,1] |9|62|36|44|162|
| [2,1,1,1,1] |5|53|36|45|40|
| [1^6] |1|2|2|2|0|

Hence the whole space has ambient dimension 7825, pair rank 4080, complete rank 4919, and survivor dimension 2906. The pair domain has dimension 5550; the triple domain has dimension 840. Matching kernel dimension 1470 therefore equals the entire pair kernel. The complete kernel has dimension 1471: one more relation beyond M, exactly the previously exhibited [alternating relation](EXPLICIT-MIXED-ALTERNATING-RELATION-2026-12-04.md). In particular the triple domain adds 839 independent dimensions, not 840. The exact survivor fraction 2906/7825 is about 37.13738019 percent. It is a finite invariant count, not a physical energy population, progress percentage, or asymptotic lower bound.

## 2. Exact subgroup ceilings and deduction of the final rank

Use G=S3×S2×S1, permuting carriers 0,1,2 and 3,4 separately and fixing carrier 5. Induction of the trivial representation to S6 is the Young permutation module [6]+2[5,1]+2[4,2]+[3,3]+[4,1,1]+[3,2,1], by repeated Pieri. The subgroup averaging idempotent commutes with S, and the restricted image equals the subgroup-fixed part of the full image (average a preimage). The [ten-sector calculation](TEN-SECTOR-CUT-RANKS-N24-2026-12-04.md) gives the exact ambient/pair-domain/triple-domain/matching subgroup dimensions 711/443/67/110. The known five other isotypes contribute subgroup ambient/pair-rank/full-rank dimensions 540/244/293.

The newly executed [character and total-count check](../verify-complete-cut-final-sector-counts-n24.py) reproduces those numbers independently of the image evaluation: enumerate all 12 subgroup permutations, use the weight-zero minus weight-two character for H, sum the products of side highest-weight characters on preserved cut slots, or the exchange sign times the trace of the square on one side for swapped triples. For M enumerate preserved geometric matchings, induced slot permutations and reversed internal pairs with fixed spin triples satisfying triangle inequalities and at least two active spins ≤3. This forces every spin ≤6, so this enumeration is exhaustive. Use the previously reviewed augmentation-kernel and singlet phase formula; no rank data are used in obtaining these character ceilings. Thus pair rank≤443−110=333 and full rank≤443+67−110=400. The additional S6 sign relation is not G-fixed since G contains odd permutations, so it is not subtracted from these subgroup ceilings.

New exact lower minors reach 333 and 400. Subtract the previously established exact ranks (not modular lower bounds), obtaining [3,2,1] pair and full rank multiplicities 89 and 107. Its ambient multiplicity is 171, pair domain 123, triple domain 18, known matching multiplicity 34. The new calculation establishes that all its relations come from M and all 18 triple multiplicities add independently. Its ordinary surviving dimension is 16(171−107)=1024.

## 3. Faster lower-certificate method: original invariant bracket basis

The [earlier complete-cut benchmark](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md#1-a-complete-constructive-basis-with-the-actual-cut-spin) constructs an integer polynomial basis in six spinors using noncrossing bracket diagrams. In a fixed ordering choose r_i closing strands at vertex i, with 0≤r_i≤min(24,h_(i−1)), h_i=h_(i−1)+24−2r_i, h_0=h_6=0; close from a last-in-first-out stack and open the rest. The number of paths is the exact SU(2) singlet multiplicity. Distinct paths have distinct leading monomials after setting each spinor to (1,t_i): ordered bracket [ij]=t_j−t_i, i<j, has leading monomial −t_i in the declared lexicographic order. The leading exponents 24−r_i determine the path. Hence the diagrams are independent and span H. No priority claim for this classical basis.

For a given cut order its side first. Diagrams with h_|A|≤6 span the actual admitted range: exactly that many fundamental strands cross, so the A-side highest weights do not exceed h_|A|, and the count of these paths equals the full Clebsch–Gordan cut dimension. The code enumerates 7825 paths and asserts 370 admitted columns in each selected pair basis and 84 in each selected triple basis. Every subgroup cut orbit is represented by its three group counts; for triples identify a cut and complement. The five pair and three triple representatives suffice because G-averages of translates are identical to G-averages of their representatives.

For each integer bracket monomial P form the unnormalized subgroup projection Q=Σ_(g∈G) gP. It is 12 times the characteristic-zero projector, hence belongs to the exact desired fixed image. Reorient each permuted bracket to increasing labels with sign (-1)^exponent for each reversed bracket. The code accumulates equal diagrams with integer coefficients, dropping exact zero sums. Deduplicate by the least nonzero orbit monomial; a shared representative means the input diagrams are in the same subgroup orbit up to sign, so their projections are proportional (or zero). This omission cannot create a false lower rank; no reliance on exhausting all columns for an upper bound is needed.

Now evaluate Q at 512 predetermined integer points in six affine spinor coordinates (1,t_i) for each prime p. The exact residues are evaluations of true integer invariant polynomials. Precompute (t_j−t_i)^m mod p for all 15 edges and m=0..24; multiply factors and sum the signed orbit. Gaussian elimination modulo p supplies the rank of the resulting rectangular evaluation matrix. A nonzero minor modulo p implies the integer evaluation matrix has a nonzero minor over Q; consequently the original projected polynomial vectors are independent over Q. No injectivity or genericity of the evaluation map needs to be assumed. No claim that all nonzero polynomials are detected at these points is needed. The independent upper rank ceilings imply equality once reached. The program uses exact modular integer arithmetic (products promoted to 64 bits), not floating-point linear algebra or probabilistic rank estimates. The seeded selection of points affects only whether an adequate lower certificate is found.

## 4. Reproduction

[Executed C++17 fixture](../verify-complete-cut-final-sector-n24.cpp), git blob `e158b39c57951ce45c82652510e5206155290808` verified byte-for-byte against the working file. Compile with g++ 14.2.0, -O3 -std=c++17; the program checks primality by trial division and runs both primes 65521 and 1009. Both completed in the single actual bounded container execution, exited zero, and evaluated 1554 nonduplicate projected columns at 512 points each. It stops evaluating new columns once the relevant upper ceiling is reached. The previous two timeouts are not retroactively declared completed; their incomplete script and evidence remain preserved.

Observed output:

    ambient 7825 cut orbits 8
    65521 cut 2 01 evaluated 282 rank 72
    65521 cut 2 03 evaluated 350 rank 221
    65521 cut 2 34 evaluated 220 rank 238
    65521 cut 2 05 evaluated 340 rank 294
    65521 cut 2 35 evaluated 200 rank 333
    65521 cut 3 034 evaluated 66 rank 353
    65521 cut 3 035 evaluated 74 rank 393
    65521 cut 3 345 evaluated 22 rank 400
    RESULT 65521 pair 333 full 400 evaluated 1554 rows 512
    1009 cut 2 01 evaluated 282 rank 72
    1009 cut 2 03 evaluated 350 rank 221
    1009 cut 2 34 evaluated 220 rank 238
    1009 cut 2 05 evaluated 340 rank 294
    1009 cut 2 35 evaluated 200 rank 333
    1009 cut 3 034 evaluated 66 rank 353
    1009 cut 3 035 evaluated 74 rank 393
    1009 cut 3 345 evaluated 22 rank 400
    RESULT 1009 pair 333 full 400 evaluated 1554 rows 512

The separate Python 3.13.5 exact character/aggregate check (blob `ee1911d3e1835baa5ef62033429713b7f8cd6f5a`) exited zero:

    subgroup character counts (711, 443, 67, 110)
    known ten ambient/pair/full 5089 2656 3207
    last sector multiplicities (171, 89, 107)
    total ambient/pair/full/survivors 7825 4080 4919 2906
    surviving fraction 0.3713738019169329 unmatched kernel dimension 1

The two primes corroborate the lower-minor calculation; they are not two independent mathematical referees. The character check uses exact integer/Fraction arithmetic except for the displayed percentage. The full equality uses the existing matching theorem and previously certified ten sector ranks. Their pending independent review remains a dependency. No statement about the running continuum limit or new asymptotic survival fraction follows.

## Disposition

The earlier finite survivor enclosure [2906,3738] collapses to 2906 at n=24, K=6. All eleven isotypes are counted conditional on the earlier certificates. This is a substantive bounded Track B completion; the full growing-cutoff theorem and scientific originality remain open. The direct projected bracket evaluation offers a more economical finite-rank certificate for future cutoff falsification tests. Do not extrapolate the finite counts or treat the new exact rank as physical low-energy weight. The primary Track A blocker is still the quantitative interacting bound on the complete original-period normalized scalar/halo response, including exterior means, actual spectral correspondence and ordered limits. No further local approximation claim closes that problem. Preserve frozen manuscript, readiness B, earlier register, Calvin receipt, approved app and main. No Phase 15, publication or external outreach.
