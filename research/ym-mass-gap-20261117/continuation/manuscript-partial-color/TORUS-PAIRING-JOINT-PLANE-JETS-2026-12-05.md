# A positive torus pairing certifies joint plane jets on mixed soft ranges

December 5, 2026 UTC · Track B. The [previous plane-jet result](COMMON-PLANE-JET-KERNEL-2026-12-05.md) controls each cut separately and shows that separate injectivity is not enough. This note gives a **joint** sufficient depth for the sum of the five pair ranges incident to one chosen carrier and any subset of the ten triple ranges, allowing overlap. This is injectivity on the actual subspace already spanned by the cuts, not a count of its rank or directness of its summands.

## Pull back the quintic

Use the degree-n invariant ring of six labelled binary spinors, or the Segre cubic described by [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3). The classical section E of degree five cuts out the fifteen planes, each once; see the [common kernel proof and its primary references](COMMON-PLANE-JET-KERNEL-2026-12-05.md). Its pullback is a nonzero scalar times the product of all fifteen brackets. Indeed on the six-point stable locus the generic plane pullback is the corresponding pair diagonal of order one by the [collision chart](SEGRE-COLLISION-IDEAL-IDENTIFICATION-2026-12-03.md). The complement upstairs has codimension at least two (some three points coincide), so there are no additional divisors of these two sections of the same multidegree. The ratio is constant on the smooth complete product.

Fix carrier 6 at (0,1) and write v_i=(1,z_i) for i≤5. This chart is injective on invariants by equivariance and multihomogeneity. Up to scalar E becomes the five-variable Vandermonde Δ, taken as ∏_(i<j≤5)(z_j−z_i). With Z=∏z_i, one has conjugate Δ=Δ/Z⁴ on the unit torus (ten pair sign changes). Thus Δ/Z² is real there.

## Joint detection theorem

Let U be the sum of any selected star pair ranges and any selected triple ranges at common equal label n and inclusive cutoff K<n; write q=floor(K/2), and let k be the largest integer ≤K of parity n. Omit the triple ranges if k<0. Write s=(n+k)/2. By Clebsch–Gordan bracket divisibility, a star pair range through i is supported on monomials with exponent α_i≤q, exactly as in the [common derivative argument](EXACT-STAR-PLUS-TWO-TRIPLE-RANK-2026-12-04.md). Parameterize each triple by its size-two outside leaf pair B, i.e. the side containing 6 is B∪{6}. A monomial there satisfies ∑_(i∈B)α_i≤s by the same total weight calculation. Hence the sum U has support in the union S of these selected low-exponent or low-degree regions; no claim that all polynomials on that support come from cuts.

For plane-jet depth r≥0, a vector P in ker J_r∩U has the form Δ^r G after applying this chart, with G in grade n−5r. Put e=2 floor(r/2) and use the test polynomial
\[
 U_G=\Delta^{r-e}Z^{2e}G.
\]
On the five-dimensional unit torus with normalized Haar, its coefficient pairing with P is
\[
 \int P\,\overline{U_G}=\int |\Delta|^{2r-e}|G|^2.
\]
This is positive for G nonzero since a nonzero polynomial has positive torus L² norm and Δ has zero set of measure zero. Equivalently the right side is the squared coefficient norm of Δ^(r−e/2)G by Parseval. Every exponent of U_G is at least 2e and every B-degree at least 4e, because Δ^(r−e) and G have only nonnegative exponents prior to the shift. If 2e>q whenever star ranges are present, and 4e>s whenever triple ranges are present, U_G has no support in S at all. Pairing with P would give zero, a contradiction. Thus ker J_r∩U=0. This proves joint detection even with noncommuting projectors and arbitrary overlaps in the selected subfamily.

**Residual reduction at any depth.** Let S_r be the same union with star threshold q−2e and triple threshold s−4e, dropping any region with negative cutoff. If the projection of G to monomials in S_r is zero, multiplying by Δ^(r−e), which cannot lower any individual exponent or B-degree, and shifting by Z^(2e) puts U_G entirely outside S. The same contradiction proves that projection to S_r is injective on the actual residual subspace of G's with Δ^rG in U. This does not identify that residual subspace or establish equality with the sum of separate residual cut ranges.

At the quarter cutoff one may take the even depths 2 ceil((q+1)/4) for stars alone and max of this and 2 ceil((s+1)/8) when triples are included. These ratios tend to 1/16 and 5/32, respectively, both below n/5 in the large-n regime. They are sufficient depths, not minimal ones or estimates of the remaining dimensions. For example (n,K)=(24,6) permits depth two for all five stars and depth four for the five stars together with all ten triples. Depth one is already individually injective in that example, which is not itself a joint guarantee.

## Unequal-label version and limitations

For fixed labels n_i replace the star threshold by q_i=(n_i−n_6+k_i)/2, where k_i is the greatest actual admissible pair highest weight at or below its cutoff. The bracket order is (n_i+n_6−k_i)/2, and after (1,z_i) the largest possible exponent is n_i minus this order. For each triple B∪{6}, put s_B=(∑_(i∈B)n_i−n_6+k_B)/2, with k_B its greatest common admissible label. The fixed sixth spinor supplies only its degree-n_6 second-coordinate term, and a weight minus k_B term on the three-spinor side has total second-coordinate degree at most (n_6+∑_(i∈B)n_i+k_B)/2. Subtract n_6 to obtain s_B. Omit empty ranges. The same coefficient argument works whenever a polynomial in the chart is a multiple of Δ^r; the pre-chart common pullback divisor is the fifteen-bracket product and division drops all six grades by 5r. If any residual grade is negative, no such nonzero section exists. This algebraic extension does not identify unequal-weight quotient plane jets without a separate geometric argument.

The other ten (non-star) pair cuts do not have a low-coordinate support in this chart, and are not covered. The theorem does not prove global mixed saturation, a better all-cut survival fraction, a Wilson energy estimate, or scientific priority. The quintic, bracket formalism and Vandermonde pairing ingredients are classical. The specific joint support certificate has been internally reviewed but not independently assessed for literature priority.

The [exact arithmetic fixture](verify-torus-pairing-joint-plane-jets.mjs) passed 150 positive Gram identities, 43,670 monomial shift/support tests, and 3,997 quarter-cutoff rounding tests. It corroborates, but does not replace, the pairing proof.
