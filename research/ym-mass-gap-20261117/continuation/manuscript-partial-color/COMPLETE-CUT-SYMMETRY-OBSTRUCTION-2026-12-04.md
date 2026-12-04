# Full SU(2) soft-cut rank: a symmetry obstruction at n=24

December 4, 2026 UTC • Track B • base `ae50293df12cf4a5499c14ea8d659b9309c65e0f`. The [five complete-family finite ranks](EXACT-FULL-25-CUT-FINITE-RANKS-2026-12-04.md) found that all relations at n=16 and 20 come from the pair-matchings. This does **not** persist even at the next tested multiple of four. At equal highest weights n=24 with inclusive cutoff K=6 there is at least one additional relation of alternating S6 symmetry. The proof is a character calculation and an independent direct count, not a rank extrapolation or a numerical null vector.

## 1. General finite obstruction

Let H=Inv(V_n^⊗6). Let C be the direct sum with a separate slot for each of the 15 soft pair ranges and 10 soft triple ranges; take the sum map C→H. Let M⊂ker(C→H) be the sum of pair-matching kernels. For q=floor(K/2), n≥6q+2, the [reviewed matching theorem](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md) says this sum is direct, and the construction permutes its summands equivariantly. With U=ker(C→H)/M and W the survivor module (orthogonal complement of the image), the exact character relation is

    [W]−[U]=[H]−[C]+[M].

In each irreducible representation λ with negative coefficient −d in the right-hand virtual character, U contains at least d copies of λ. This is stronger than the total-dimension lower bound on W because positive coefficients cannot cancel the obstruction in other isotypes. It need not capture all relations: nonnegative coefficients do not prove U=0.

For a permutation of carrier labels, compute ambient trace by weight-zero minus weight-two trace. For a cut whose sides are fixed, compute the trace on each side's V_k multiplicity by the same weight-k minus weight-(k+2) difference, then multiply and sum over k≤K. For a triple cut fixed only as an unordered pair of sides, the group element acts by exchange of the two k-multiplicity factors. Because the SL(2) singlet in V_k⊗V_k picks up (−1)^k on exchanging its factors, the trace is (−1)^k times the trace of the square of the permutation on one k-multiplicity factor. To see the squared map, trace the swap-composite on a product basis; the trace is Tr(AB) for the two linear maps between sides. Other cuts do not contribute. In the cycle-count formula each length-ℓ cycle contributes Σⱼ₌₀ⁿ z^(ℓ j) to the weights in exponent coordinates. Classical ambient context: [Howard–Millson–Snowden–Vakil, §1](https://math.stanford.edu/~vakil/files/0906.2437v1.pdf), not an earlier determination of the simultaneous soft-cut kernel.

In a fixed matching, only triples of matched spins j_i fixed by the slot permutation contribute. The allowed triples satisfy the triangle inequalities. Their singlet is one-dimensional. An internal pair reversal has sign (−1)^(n−j_i), and the matched-slot permutation multiplies the singlet by its permutation sign raised to j₁+j₂+j₃. The latter follows directly from the three brackets with exponents j_i+j_j−j_k, all having parity j₁+j₂+j₃ (compare the classical [3j symmetry](https://dlmf.nist.gov/34.3#ii)). Multiply these signs by the trace on the augmentation kernel of the active slots, the count of fixed active slots minus 1 if at least one slot is active, otherwise zero. This gives the exact M-character. For the projection on each S6 irrep the fixture uses the Frobenius alternating coefficient of the product of power sums and the Vandermonde and verifies orthogonality of its full character table.

## 2. Short direct proof of the obstruction at n=24, K=6

Project to the sign representation without using the full table.

| Object | Sign multiplicity | Reason |
|---|---:|---|
| H | 2 | Singlets in wedge^6 V24; weight counts 4370 and 4368 |
| Pair portion of C | 4 | A sign vector must alternate within both parts of a 2+4 cut. The pair exchange sign leaves only j=1,3, i.e. k=2,6. These multiplicities in wedge^4 V24 are 0 and 4 |
| Triple portion of C | 1 | Each side uses wedge^3 V24 with k=0,2,4,6 multiplicities 0,1,0,2. The 3+3 exchange is odd as a permutation of carriers, whereas the k-even singlet exchange is even. Take the alternating square of each multiplicity space; only k=6 contributes |
| M | 2 | See the matched-spin count below |

The cut multiplicities can be calculated on one slot by Frobenius reciprocity: an equivariant sign vector in the full induced module is determined by its component in a fixed slot transforming by sign under its stabilizer. For M use one matching by the same principle. Its three internal swaps require all j_i odd. Permuting two matched blocks is even as a carrier permutation, while the unique spin singlet on any preserved all-odd triple picks up the sign of the slot permutation. Thus the required character on the active-slot augmentation kernel is alternating under the label stabilizer. Three distinct labels can contribute only with at least two active spins; these would have to be 1 and 3, and no distinct odd third label meets the triangle. Exactly two equal labels can contribute only if both repeated slots are active; then the antisymmetric difference is one-dimensional. The only spin multisets are (3,3,1) and (3,3,5). A fully equal triple does not contribute, since the three-slot augmentation kernel contains no alternating line. This proves the last row.

The sign multiplicity of [H]−[C]+[M] is therefore 2−5+2=−1. It forces at least one extra sign-type relation. The naive removed-rank ceiling 4920 thus improves to at most 4919; at least 2906 of 7825 dimensions survive. This alone is not an exact full-rank count.

## 3. Finite corroboration and limits

The [exact character fixture](../verify-complete-cut-symmetry-obstruction.mjs) checks all eleven irreducible characters and running integer checks over 4≤n≤68, K=floor(n/4). Its nonzero lower bounds for extra dimensions are: n=5:9; n=6:5; n=8:65; n=10:5; n=12:5; n=24:1. Among these, the prior complete rank computations at n=8 and 12 already measured those total deficits; the character computation now shows their forced isotypic content. The lack of a negative multiplicity at every other tested n is not evidence that the kernel there is exhausted. Integer arithmetic is exact for the stated range: product-coefficient counts and weighted character sums are bounded well below the binary64 exact-integer limit. A second method independently counted the exterior-power weights and audited the matched-slot signs. Internal review only.

This excludes any unconditional matching-kernel exhaustion claim for all n≥16 at quarter cutoff. It neither rules out a later threshold nor changes the known asymptotic survivor bounds. It is about representation dimensions, not physical transfer energies. A decisive next step is to construct the extra alternating relation or prove a growing-cutoff upper bound on relations that do not come from matchings. The frozen manuscript is unchanged; readiness B, originality unresolved.
