# A shared long path can be removed from overlapping Wilson seam words

**2026-11-30. Exact channel reduction and bound on a family of overlapping words. It does not bound arbitrary nonfactorizing overlaps.**

The [repeated-word filter](2026-11-30-repeated-seam-words-singlet-subtraction.md) assumed that different inner words were edge-disjoint. A genuine overlap is treatable when several words share one simple directed segment P, each traverses it once, and the remainder of each word is a return path \(A_i\). Reverse the orientation of an entire word if necessary to orient the common path the same way; SU(2) normalized traces are real and invariant under inversion. Return paths may overlap each other, but not the chosen usable links on P. Those usable links are also absent from the marked inner observable Y and all other words in the term. Mundane backtracks can be removed first. No factorization of the underlying Wilson law is assumed.

## Common path spin is conserved under conditional integration

Let \(D\) be the defining SU(2) representation. The product of k overlapping normalized traces is
\[
 \prod_{i=1}^k w_1(PA_i)=2^{-k}\operatorname{Tr}
       \left[D(P)^{\otimes k}\bigotimes_{i=1}^k D(A_i)\right].
\]
Let \(\Pi_j\) be the orthogonal isotypic projector of spin j/2 in this tensor power. It commutes with every tensor-power matrix along P. On the singlet \(D(P)^{\otimes k}\) acts as the identity; the contribution
\[
 S_0(A_1,\ldots,A_k)=2^{-k}\operatorname{Tr}
                   \left[\Pi_0\bigotimes_i D(A_i)\right]
\]
is independent of P and depends only on the return network. Its absolute value is at most \(p_{k,0}=\operatorname{rank}(\Pi_0)/2^k\), zero for odd k. For \(k=2m\) this is \(\binom{2m}{m}/[(m+1)4^m]\) by the dimension recursion, hence is \(O(m^{-3/2})\) irrespective of the return paths.

In the true inner Wilson law, choose a conflict-independent set of h≥L/19 among L usable links on P. Conditional on all other fields these links have independent tilted SU(2) laws. Their normalized operator mean on spin j/2 is the coefficient \(r_j(z)\) multiplying a unitary matrix; on the multiplicity space the mean remains the identity. This applies to inverse orientations by taking adjoints. Within every spin-tail term one extracts all h coefficients. Every remaining multiplication and end contraction has operator norm at most one, so its trace is bounded by \(\operatorname{rank}\Pi_j\). Using the [actual heatbath coefficient bound](2026-11-30-exterior-wilson-perimeter-filter-for-seam-words.md) gives
\[
 \left|\mathbb E_I\!\left[
 Y\left(\prod_i w_1(PA_i)-S_0(A_1,\ldots,A_k)\right)G
 \right]\right|
 \le (1-p_{k,0})\,\mathbb E_I|Y|\,
       e^{-j_*L/[19(1+6\beta_I)]},
\]
where \(G\) is a product of any other normalized loop traces avoiding all selected links and \(j_*=1\) for odd k, 2 for positive even k. This estimate is uniform in the remaining return words at fixed k. Pure singlets, if present, have been routed to a gauge-invariant return network, not asserted to vanish. In particular the estimate handles **overlapping distinct** words in this geometry. It remains an absolute contribution bound prior to the calibrated ratio.

For two words the normalized singlet projector is the rank-one antisymmetric tensor. Its contraction is \(\langle\epsilon|D(A)\otimes D(B)|\epsilon\rangle=w_1(AB^{-1})\), so the entire common path is removed and the exact residual is
\[
 S_0(A,B)=\tfrac14 w_1(AB^{-1}).
\]
The triplet error then has prefactor \(3\,\mathbb E_I|Y|/4\) and the even exponent. If the two returns are identical the residual becomes 1/4, killed by the fixed starting subtraction when \(G=1\). If their product reduces to a long exposed simple loop, the earlier fundamental bound can pay that return as well. But if the returns differ only near their ends, \(AB^{-1}\) can be short even when P is arbitrarily long. The remaining short gauge-invariant loop may interact with the marked trace, and a long shared path alone does not suppress it. That obstruction is exact, with no appeal to a frozen geometry or toy spin limit.

A 24-pair quaternion calculation checked the normalized antisymmetric contraction by the exact degree-two Haar rule, and the Catalan rank formula agreed with the representation recursion at 30 even multiplicities. The full paired expansion can have interleaved or branching common paths with repeated uses inside a *single* return, for which the simple single-segment projector is not a general bound. Neither the resolution of these motifs nor the calibrated signed denominator needed for exponential period decay is proved.
