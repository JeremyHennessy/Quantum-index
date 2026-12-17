# Exact singular-center torsion at the first literal-quarter onset

December 17 UTC · Track B B.2. Research-only companion to the assembled manuscript, blob `7d5d4033812a219807605436cb27b62b3f436a25`. The [literal onset localization loss](PAPER-II-B2-LITERAL-ONSET-LOCALIZATION-LOSS-2026-12-17.md) proved at least 62 lost states at n=8. The exact answer is **90**, and none of them disappear on adding the eleventh, central cut. We give an exact first-onset certificate independent of B.2 exactness and a general analytic ceiling on clearing the center denominator.

## 1. What the singular term actually costs at n=8

Let R be the six-spinor polynomial ring, m=7, I₁₀ the ten literal generators (the eight spoke brackets and ab, ac, each taken to power m), D=[XY]. For each j≥0 let U_j be the invariant strand of R/I₁₀ with degree n+j at the two centers and n at the four leaves. All exponents in I₁₀ stay at seven as j varies; these are multiplication probes, not newly chosen cutoffs. For n=8:

| j | Rank of invariant I₁₀ in grade j | Rank after adding D^j times the original invariant ambient space | Rank of D^j: U₀ → U_j | Kernel dimension |
|---:|---:|---:|---:|---:|
| 0 | 230 | 369 | 139 | 0 |
| 1 | 300 | 405 | 105 | 34 |
| 2 | 355 | 433 | 78 | 61 |
| 3 | 393 | 454 | 61 | 78 |
| 4 | 417 | 469 | 52 | 87 |
| 5 | 430 | 479 | 49 | 90 |

The independent-center chart image of U₀ has exact dimension 49. Every multiplier kernel belongs to the localization kernel since D is invertible there; equality of kernel dimensions at j=5 establishes that D⁵ kills all torsion in this grade. Rank at j=4 proves that exponent five is necessary, with three additional dimensions first killed at the fifth step. These are filtration dimensions, not a Jordan-type claim for a square operator: multiplication moves center degrees.

The image C of the actual central generator D⁷ from residual center degrees (1,1) into U₀ has dimension 21 (rank grows from 230 to 251 in ambient dimension 369). Its image in the independent-center chart also has dimension 21. Hence C∩ker(U₀→U₀[D⁻¹])=0, with U₀[D⁻¹] here denoting the image in the localized graded ring rather than localization of a single vector space. All 90 original lost states inject into the **actual full eleven-cut quotient**, which has dimension 118. In this example 90/118 of its classes come from a subspace invisible to the earlier ten-cut chart. The quotient of that **ten-cut chart image** by the chart image of C has dimension 28; it is not the localization of the eleven-cut quotient, which is zero because it already imposes D⁷.

## 2. Independently reproducible finite-rank proof

In each residual degree the integer bracket products are the noncrossing basis of [Howard–Millson–Snowden–Vakil, Proposition 2.6](https://math.stanford.edu/~vakil/files/hmsv030708.pdf#page=6), with the slots in a selected cyclic order. Enumerate feasible open-arc counts and close most recently opened available arcs first. The fixture compares the basis size in every residual degree with a separate two-weight extraction. Multiply by the literal chosen generator; averaging proves that these columns span the invariant ideal strand; no all-subfamilies exactness is assumed. For C use the same construction in residual center degrees (1,1); the other degrees remain eight.

Evaluate centers at e₀,e₁ and leaves at (1,z_i). For the full unquotiented invariant ambient at each fixed multigrade this map is injective: the determinant-one frame transformation from the previous note covers [XY]≠0, and separate homogeneity supplies missing factors (including rescaling the leaves). The evaluation of D is 1; therefore the same literal original columns represent D^j from U₀. Outputs keep all leaf exponents, no numerical substitutions; each exponent is ≤8 so base-16 exponent packing is injective. Compute rank over Q using primitive integer elimination, exact signs and gcd divisions only. For the actual chart after quotienting by spoke monomials additionally project to leaf exponents 2 through 6. Their ideal rank there is 36 and adding the original U₀ representatives saturates the remaining 49. This verifies surjectivity onto that chart quotient at onset, not assumed by the previous dimension upper bound. A second independently enumerated cyclic arc order reproduced every rank in the table, the 21-dimensional visible central image, and the zero overlap. These are exact finite certificates, not agreement of approximate ranks or inferred ranks from modular deficiencies.

## 3. A general clearing exponent for chart-visible dependence

In the literal ten-cut family allow unequal leaves of the assembled form (n+2δ,n,n,n+2ε), equal centers n,n. Put M=2n+δ+ε, half the total leaf degree. If a class in this original invariant grade vanishes after D-inversion, then D^(M−n)=D^(n+δ+ε) already kills it in the literal quotient.

Proof: normalize to the independent-center chart X=e₀,Y=e₁, keeping all leaf homogeneous variables. The original polynomial is diagonal-torus invariant in the leaves, with first-coordinate exponent sum M and second-coordinate sum M. The specialized ideal is generated by one coordinate power for each spoke and a balanced leaf bracket power for each chord. If the chart class is zero, project an ideal expression to these actual separate degrees and total first/second exponents. Lift each monomial multiplier by replacing first leaf coordinates with −[Y i] and second coordinates with [X i]. For an X-spoke generator of power r the multiplier has first total M and second total M−r; reattaching the true bracket adds r to the X-center degree and brings both centers to M. The Y-spoke case is the converse, up to the harmless orientation sign. For a chord power r, the multiplier has both totals M−r. Restore its actual chord and multiply by D^r to reach both center degrees M. All these lifted terms are invariant, in the literal ideal, and specialize to the original ideal expression. The initial polynomial times D^(M−n) has those same degrees and chart image. Injectivity **before** quotienting identifies the two genuine polynomials. No general freeness of saturation or arbitrary cancellation of a common power is used.

At n=8 this analytic bound allows eight, whereas the finite certificate gives the sharp five. A uniform sharp exponent and central-image invisibility for raised weights or for all n are not claimed. This closes the first-onset central distinction and further narrows what a published separately powered resolution would have to match. It does not prove worldwide originality, change readiness B, alter the assembled manuscript, or supply an energy/spectral result.

[Exact verifier](verify-paper-ii-exact-literal-torsion-onset-2026-12-17.mjs): run with no argument for the first cyclic order or `alternate` for the second. Both are characteristic-zero integer certificates.
