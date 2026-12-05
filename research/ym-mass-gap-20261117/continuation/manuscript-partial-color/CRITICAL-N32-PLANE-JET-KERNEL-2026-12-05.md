# The first critical mixed plane-jet kernel is zero

December 5, 2026 UTC · Track B · base 77d9812c5505f1b060e522e82c9ec20f3a155de5. The [all-cut node reduction](FULL-MIXED-PLANE-JETS-AND-NODE-DEFECT-2026-12-05.md) leaves a possible zero, one, nine or ten dimensional invisible space at the critical sequence \(n=32L,r=6L,K=8L\). This certificate determines the first member \(L=1\): neither component occurs. The computation is an exact finite proof, not a claim about the remaining sequence or the rank of the full mixed sum.

## Coefficient tests isolating the possible kernel

Let U be the actual sum of all fifteen pair and ten unordered triple soft ranges, at n=32 and inclusive cutoff K=8. The common plane-jet kernel in the ambient invariant space is \(E^6R_2\) by the [common divisor criterion](COMMON-PLANE-JET-KERNEL-2026-12-05.md). With carrier 6 fixed at \((0,1)\) and the others \((1,z_i)\), this is \(\Delta^6 R_2\) up to normalization. The chart restriction is injective: homogeneity extends vanishing to the open set where the first coordinates are nonzero in the fixed slice, and determinant-one gauge transport of the sixth nonzero spinor then proves vanishing on a dense set of configurations.

Use exponent vectors \(\alpha\) of total degree 64 with \(\alpha_i>4\) for every i and \(20<\alpha_i+\alpha_j<28\) for every pair of leaves. In this region every coefficient of any element of U vanishes. These strict inequalities exclude respectively all five star pairs (one \(\alpha_i\le4\)), all ten triples (one \(\alpha_i+\alpha_j\le20\)), and the ten non-star pairs (one \(\alpha_i+\alpha_j\ge28\)). The boundaries themselves are not used. It is enough to show that these coefficient functionals have rank 15 on \(\Delta^6R_2\), since \(\dim R_2=15\).

## Exact finite certificate

Use as columns the 120 unordered quadratic products with repetition of the 15 bracket perfect matchings. These are actual integral invariant sections. They span \(R_2\) by degree-one generation in the classical [Segre cubic presentation](https://arxiv.org/pdf/0909.3230#page=3), but the rank proof needs only that they belong to the 15-dimensional space. The matching through anchor 6 gives a unit bracket; each other bracket is \(z_j-z_i\) with i<j. Expand
\[
 [z^\alpha]\,\Delta^6 M_i M_j
 =
 \sum_\gamma [z^\gamma](M_i M_j)
              [z^{\alpha-\gamma}]\prod_{a<b}(z_b-z_a)^6 .
\]
The independent exponent encoding keeps the first four digits in base 67, since the fifth is determined by the fixed homogeneous degree at each factor. There is no carry or alias: every candidate combined exponent and every target exponent is less than 67; the key differences in a meet-in-the-middle lookup are tested by the equality of the combined and target keys. Every sixth-power factor has exact coefficients \((-1)^k\binom6k\) at \(z_a^kz_b^{6-k}\). Two different five-factor partitions, with independent prime reductions 1009 and 1013, give rank 15 each.

The [standalone certificate](verify-critical-n32-plane-jet-kernel.mjs) enumerates 55 allowed coefficient rows using a bounded subregion, tests 252 distinct Vandermonde coefficients in each run, and reproduces the successful pivots. In the output order the zero-based pivot columns are 0,1,4,15,43,42,17,3,7,84,18,46,54,21,57, with each row's ordered exponent vector printed. A nonzero minor mod either prime proves a nonzero integer minor. Therefore \(\Delta^6 G\in U\) forces \(G=0\), and \(U\cap E^6R_2=0\) at \(n=32\).

Independent internal review verified the strict support, the homogeneous chart, and the characteristic-zero inference; both arithmetic runs were executed. The certificate does not classify relations among the 25 cut slots, compute their joint rank, or cover \(L\ge2\). Classical invariant geometry is attributed; scientific originality of this restricted result remains unassessed. No frozen manuscript changes or physical-energy conclusions.
