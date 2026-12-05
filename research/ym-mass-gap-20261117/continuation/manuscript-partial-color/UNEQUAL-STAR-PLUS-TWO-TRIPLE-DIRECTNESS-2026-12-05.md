# Seven mixed cuts are direct in a growing unequal-label family

December 5, 2026 UTC. Additive Track B. Base 15fb42b47b715c239d9d72d0ca2b099b827eb4f9. Independently reconstructed the [equal-label five-star plus two disjoint outside triples result](EXACT-STAR-PLUS-TWO-TRIPLE-RANK-2026-12-04.md) and verified a weighted extension. This computes a new class of mixed subfamily ranks, not all 25 cuts or a new bound for the frozen equal-quarter manuscript.

## Criterion

Let the five leaf highest weights be \(n_i\) and the central weight \(s\). The ambient invariant chart is homogeneous of degree \(d=(\sum_i n_i-s)/2\); incompatible parity gives no invariants. For an active leaf-star cutoff put \(p_i=\lceil(n_i+s-K_i)/2\rceil\), \(a_i=n_i-p_i\), and \(\delta_i=a_i+1\). Only cuts having nonzero proper soft range are active here; omit empty cuts and set \(\delta_i=0\) on omitted indices. A cut whose range is the whole ambient space is outside this directness statement (its common survivor is trivially zero). Assume the [binary star jet condition](EXACT-EQUAL-QUARTER-STAR-DIRECTNESS-2026-12-04.md) \(\sum_{\rm active}(s-p_i+1)\le s+1\). Let \(B_1,B_2\) be distinct disjoint outside leaf pairs, and \(A_j\) the complementary three leaves. On the triple \(B_j\cup\{6\}\) retain only the allowed labels \(\ell\le k_j\) with positive Clebsch–Gordan multiplicities on both sides. For each such \(\ell\) write
\[
L_j(\ell)=\frac{\sum_{i\in A_j}n_i-\ell}{2},
\qquad
b_j(\ell)=\frac{\sum_{i\in B_j}n_i-s-\ell}{2}.
\]
Require:
1. For every pair of active leaves \(i,i'\in A_j\) with remaining leaf \(l\), \(L_j(\ell)-1>n_l+a_i+a_{i'}\).
2. For every active \(i\in A_j\), \(\ell<p_i\).
3. If \(\sum_{i\in B_j}\delta_i>0\), \(b_j(\ell)\ge\sum_{i\in B_j}\delta_i\).
4. For the remaining leaf \(v\notin B_1\cup B_2\), \((n_v+s-k_1-k_2)/2>\delta_v\).

Then the selected star and both triple soft ranges form a direct sum, without orthogonality. In particular their span rank is the sum of the single-cut ranks. A star rank is the invariant dimension after subtracting \(p_i\) from that leaf and the center, and a triple rank sums the product of its two Clebsch–Gordan multiplicities over admitted \(\ell\). These are classical ingredients; for the bracket basis and underlying apolarity see [Howard–Millson–Snowden–Vakil](https://arxiv.org/abs/0909.3230) and [Emsalem–Iarrobino, Thms. I and IIA](https://staff.math.su.se/shapiro/ProblemSolving/IarrobinoI.pdf). Conditions 1–4 are sufficient; failing them is not a conclusion about the true rank.

## Proof of the weighted extension

Specialize the central spinor to \((0,1)\) and use \(z_i=y_i/x_i\) at the leaves as in the equal-weight proof. A soft star has \(z_i\) degree at most \(a_i\). Thus the common derivative \(J=\prod_i\partial_{z_i}^{\delta_i}\) annihilates every star range. For an admitted triple label \(\ell\), at the lowest \(A_j\)-degree \(L_j(\ell)\) a highest multiplicity vector in the three leaves in \(A_j\) couples to an opposite lowest vector through its nonzero highest–lowest singlet coefficient. Endpoint specialization of the opposite lowest vector at the chosen central spinor is injective: in \(x/y\) coordinates, use translation invariance to set the central coordinate to zero and then recover by translation. The specialized opposite factor has homogeneous degree \(d-L_j(\ell)\).

If the \(A_j\)-part of the derivative killed a highest vector, each original monomial would have at least one active low exponent \(\le a_i\). By condition 1, in degrees \(L_j,L_j-1\) it cannot simultaneously have two. The raising derivative preserves each low cap and the surviving supports remain disjoint. Hence the components along these low caps would themselves be highest vectors. The weight after rehomogenizing such a component with cap \(a_i\) is \(\ell-p_i<0\), so no such nonzero vector exists. This proves injectivity on the \(A_j\) highest factor and preserves its translation invariance.

For the opposite factor, include a dummy of degree \(\ell\) and use its invariant bracket expansion. The total number of internal brackets among \(B_j\cup\{6\}\) is \((\sum_{i\in B_j}n_i+s-\ell)/2\) and at most \(s\) touch the center, so at least \(b_j(\ell)\) join the two \(B_j\) leaves. Thus the specialized two-variable polynomial is divisible by the corresponding difference to that power. If its derivative vanishes, setting the second variable to one leaves at most \(\sum_{i\in B_j}\delta_i\) distinct possible exponents (the low-cap tails). The falling-factorial Vandermonde makes a nonzero polynomial on that many distinct exponents unable to have a root of that multiplicity at one. Condition 3 proves injectivity when needed; if both exponents are zero the derivative is the identity.

In any nonzero triple vector, use its largest occurring label \(\ell\), which has the smallest \(A_j\)-degree. Both injections show its lowest homogeneous slice survives \(J\); it is still translation invariant in the \(A_j\) variables. No higher \(A_j\)-degree can cancel it under the fixed decrement \(\sum_{i\in A_j}\delta_i\). Also each monomial of the triple image has \(B_j\)-degree at most \((\sum_{i\in B_j} n_i-s+k_j)/2-\sum_{i\in B_j}\delta_i\). If a common image of both triples were nonzero, disjointness of \(B_1,B_2\) and its fixed degree \(d-\sum_i\delta_i\) would force every monomial to have positive degree in \(z_v\), by condition 4. Its nonzero lowest \(A_1\)-degree slice is translation invariant in \(A_1\), which contains \(v\); translating \(z_v\) to zero makes the slice identically zero, a contradiction. Thus \(J\) is jointly injective on the two triple ranges. The original star ranges are direct by the classical jet criterion applied to the central spinor over the leaf coefficient field. The claimed mixed rank follows.

## Growing example and verification

For integers \(m\ge4\), take \(s=8m\), \(B_1\) leaf weights \(8m,8m\), \(B_2\) leaf weights \(9m,9m\), and remaining leaf weight \(8m\). All star cutoffs are \(2m\); the two triple cutoffs are \(2m,3m\). All admitted triple labels are even. The star length sum is at most \(4m+5\le8m+1\); on \(A_1\) the largest pair-low bound is at most \(11.5m\), below \(L_1-1\ge12m-1\); on \(A_2\) it is at most \(10m<L_2-1\), since \(L_2-1\ge10.5m-1\). Active \(p_i\ge7m\) dominate both cutoffs. For the opposite factors \(b_1\ge3m\ge2m+2\) and \(b_2\ge3.5m\ge3m+2\), paying the respective derivative lengths. The remaining leaf inequality gives \(4.5m>m+1\). Odd \(m\) simply rounds the \(3m\) triple cutoff down to the next even label for the exact count.

| \(m\) | Invariant dimension | Rank of seven ranges | Survivors |
|---:|---:|---:|---:|
| 4 | 19,909 | 4,253 | 15,656 |
| 5 | 38,191 | 7,008 | 31,183 |
| 8 | 152,249 | 26,779 | 125,470 |

Separate internal referee checked the equal proof and the unequal degree, parity and translation arguments. The [fixture](verify-unequal-star-plus-two-triple-directness.mjs) verifies 44,339 hypothesis inequalities and 13,032 independent arithmetic comparisons between two rank-input methods (Clebsch–Gordan recursion and weight subtraction). The analytical direct-sum proof, not those arithmetic checks, supplies the mixed rank. The weighted application is a candidate contribution with priority unconfirmed; manuscript readiness stays B. No physical spectral conclusion.
