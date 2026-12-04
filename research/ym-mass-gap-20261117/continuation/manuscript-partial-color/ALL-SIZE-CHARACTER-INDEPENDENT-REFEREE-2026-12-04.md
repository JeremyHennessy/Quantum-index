# Independent internal manuscript audit: all-size quarter-cutoff character obstruction

December 4, 2026 UTC. Track B; reviewed exact checkpoint 3afc9086d2a358453b5d5354c215233b96bce9b2, with audited theorem blob de8c3b693aa880192eab882d7e01d8ada1e33f61 and frozen manuscript blob e7f43f486474844b83e1dbc1599d4c965edf3e2d. This additive internal AI-assisted review is not human peer review, independent publication-priority certification, or a new physical theorem.

**Disposition: independent arithmetic reproduction passes; analytical tail argument passes within its stated character scope and the previously reviewed matching-module premise.** Suitable as a reviewed candidate addition to a future manuscript revision, subject to theorem-level originality comparison. Readiness B and the frozen paper remain unchanged.

## Adversarial analytical checks

- With the sum map from the direct sum of pair/triple cut slots into the invariant space, its kernel modulo the genuine matching module M gives the exact virtual relation [W]-[U]=[H]-[C]+[M]. Negative virtual multiplicities force additional relations. Nonnegative multiplicities do not prove U=0. The matching theorem is applicable for n>=4, K=floor(n/4), q=floor(n/8), because n>=6q+2 (including q=0). This review relies on that separately reviewed theorem.
- The weight difference is exactly the trace on the highest-weight multiplicity: subtract the weight-(k+2) coefficient from weight k. A preserved cut has the product trace on the two multiplicity spaces. A swapped triple cut has the trace of the squared map on one multiplicity space times (-1)^k, the singlet exchange sign. The matching stabilizer trace uses the internal pair reversal sign, permutation sign to the sum of integer spins, and the fixed active slots minus one; the triangle inequality restricts the third spin to at most 2q if two are active.
- For unrestricted partition coefficients, the finite numerator B_c over denominator (1-z^L)^r has degree rL-s<rL. For nonnegative u and v congruent to u with v>u, (u-v)/L lies between -(r-1) and -1, so the binomial polynomial vanishes. Hence the nonnegative-argument coefficients are genuinely polynomial on residue classes, not eventually fitted. Negative arguments separately vanish.
- Rechecked every sign range of the shifted indices for side sizes 2,3,4,6 and n>=69, with the admitted parity and k<=floor(n/4). The shift j(n+1) leaves j=0 for size 2, j<=1 for sizes 3 and 4, j<=2 for size 6. With n increasing by 480 the side-index progression length grows by 60, and by five in each residue mod 12. Cycle-length lcm divides 60 in the ambient and 12 on the sides. Polynomial summation therefore gives degree <=5 on each progression. The actual trace and multiplicity bound O(n^3), from dimensions of H and C, reduces this degree to <=3. Thus the four Newton coefficients suffice and the fourth difference is a redundant audit, not an inference of polynomiality.
- The 480 bases n=69,...,548 exhaust all n>=69. Positive Newton coefficients at integer t>=0 prove strict positivity of H-C there; adding M cannot decrease a multiplicity. The finite exception test exhausts n=4,...,68. No assertion of full simultaneous rank or eventual matching exhaustion follows.

## Independent exact computation

[Executed verification](../verify_all_size_character_induced.py), Python 3.13.5, NumPy 2.3.5, local Git blob 53c6574c849bf7c3d1ddf07daced346dc9895c56. The alternative implementation does not import the original scripts. It uses Murnaghan–Nakayama rim-hook recursion rather than the Frobenius alternant for the S6 character table; Frobenius reciprocity over one pair stabilizer (48 elements), one triple stabilizer (72 elements), and one matching stabilizer (48 elements) rather than the class-by-class fixed-cut enumeration; and direct bounded geometric convolution of (1-z)F rather than unrestricted partition coefficients and inclusion-exclusion. It shares the underlying mathematical trace identities, and hence is not a second derivation of every prerequisite. Character orthogonality, group orders, exact divisions and fourth differences are checked.

The signed 64-bit array operations implement modular addition/subtraction for the bounded convolution; the absolute value of each final weight-difference coefficient is at most 2(n+1)^5 (fix all but one of at most six summation indices). At the largest evaluated n=2468 this is below 2^63, so the signed representative is exact. Projection and character products use unbounded Python integers. No floating-point ranks or fitted numerical tolerance are used.

Executed output (finite exception list shown as n: forced dimension):
    5:9, 6:5, 8:65, 10:5, 12:5, 24:1
    residues 120 minima [49, 54031, 261305, 234300]
    residues 240 minima [49, 54031, 261305, 234300]
    residues 360 minima [49, 54031, 261305, 234300]
    residues 480 minima [49, 54031, 261305, 234300]
    PASS: 65 finite character cases; 5280 tail polynomials; 21120 Newton coefficients.

All individual negative isotypes printed in the finite run agree with the original table. An initial tool invocation was rejected for an unsupported argument, and the following streaming execution was unavailable; neither produced evidence. The ordinary bounded execution created the script, ran it to zero exit and reported the hash and complete result above. No external expert or new literature audit was performed in this batch.

## Manuscript integration decision

Preserve the December 3 frozen manuscript byte-for-byte. Prepare a later review candidate using the existing two scoped central theorems as its backbone. The previously internally reviewed full matching correction is a candidate strengthened counting lower bound (229/384 liminf, not a measured fraction); the frozen interval 871/1536 to 53/64 remains the current paper's claim. Add the all-size virtual-character classification only with its negative-multiplicity interpretation and exact reproducibility certificate. The complete n=24 rank and seven-to-nine-cut generalizations are additional candidate material, not promoted by this audit. Do not require a solution of the mass gap, or necessarily a complete growing 25-cut rank, just to prepare a standalone paper.

Before promoting readiness: review the n=24 full-rank dependencies and growing mixed-cut proofs; conduct focused theorem-level priority comparisons against the known invariant/Cox-ring boundary-power quotient and matching/recoupling literature and the original Wilson midpoint deletion/signed-period comparison; integrate explicit attribution and a self-contained abstract, proof dependencies, reproducibility appendix and bibliography. Decide whether the growing counting results are a separate mathematical paper or a section only after that comparison. No external outreach, submission, publication, production changes, or competing scheduler. The actual interacting physical low-frequency bound remains Track A's primary open obligation.

The current proof register and scheduled research receipt are intentionally left untouched to avoid overwriting ongoing work; this additive note records review evidence, not a change to an estimate, the scientific scope, or the approved manuscript.
