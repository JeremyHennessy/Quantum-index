# Joint plane-jet detection of all 25 cuts and a near-threshold node reduction

December 5, 2026 UTC · Track B. The [positive torus pairing](TORUS-PAIRING-JOINT-PLANE-JETS-2026-12-05.md) previously handled five star pairs and all triples but left ten pairs not incident to the chosen carrier outside its scope. The same witness also has an **upper** pair-degree bound. It gives a nonvacuous depth where common-plane jets detect the **actual sum of all 25 soft ranges**, and confines the possible invisible part at the critical depth to a ten-node representation. It does not decide the rank of the joint image.

## Full-family support separation

Use \(R_n=\operatorname{Inv}(V_n^{\otimes6})\) with equal labels, inclusive cutoff \(0\le K<n\), \(q=\lfloor K/2\rfloor\), and k the largest admissible parity-n label \(\le K\) for triples (omit an empty triple family). Write \(s=(n+k)/2\). Let U be the sum of the fifteen pair and ten unordered triple ranges. Use the [classical Segre cubic and common plane divisor](COMMON-PLANE-JET-KERNEL-2026-12-05.md), with section E of grade five pulling back to the product of all fifteen brackets up to scalar. The quotient geometry and ring are classical; see [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3). Fix the sixth spinor at (0,1) and set the others to (1,z_i). Then E becomes the five-variable Vandermonde Δ up to scalar; let \(Z=\prod_i z_i\).

All elements of U in these coordinates have monomial support contained in the union of three kinds of regions:
1. A star range through 6 has a particular exponent \(\alpha_i\le q\), because its bracket \([i6]^{n-q}\) uses the first spinor coordinate of i.
2. A triple cut represented by \(B\cup\{6\}\), \(|B|=2\), has degree \(\alpha_B\le s\) in B by the weight endpoint.
3. A non-star pair \(\{i,j\}\) has **minimum** total pair degree \(\alpha_i+\alpha_j\ge n-q\). Indeed its elements are divisible by \((z_i-z_j)^{n-q}\) via the same pair Clebsch–Gordan power law. This factor is homogeneous in that pair and the quotient is polynomial.

If P lies in U and vanishes in the common plane jets below order r, then \(P=\Delta^r G\) in this chart, with \(G\in R_m\), \(m=n-5r\); there is nothing to prove when \(m<0\). In the fixed-spinor chart G has each leaf exponent at most m and total degree 2m, by the original zero total weight condition. Take \(e=2\lfloor r/2\rfloor\) and \(W_G=\Delta^{r-e}Z^{2e}G\). The unit-torus identity of the previous pairing gives
\[
 \langle P,W_G\rangle=\int |\Delta|^{2r-e}|G|^2>0
\]
for any nonzero G. The witness has every individual exponent at least 2e and every pair degree at least 4e. For any fixed leaf pair, at most seven out of the ten Vandermonde factors contribute to its pair degree (the other three factors are internal to the complementary three leaves). Thus the maximum possible pair degree of the witness is
\[
 2m+4e+7(r-e)=2n-3(r+e).
\]
The three conditions
\[
 2e>q,\qquad 4e>s\ \text{(when triples are present)},\qquad 3(r+e)>n+q
\]
make the witness support disjoint from all three regions. The positive pairing then gives a contradiction unless \(G=0\). This is joint injectivity of the common plane-jet map on the actual sum U, **not** injectivity on the direct domain of distinct cut slots. It does not remove matching or other true relations.

At the quarter cutoff one may take the even depth \(r=2\lceil(n+q+1)/12\rceil\) (the other two conditions then hold). Its asymptotic ratio is \(3/16\), below \(1/5\), so it is nonvacuous for sufficiently large n: the common jet map still has a nonzero kernel in the ambient space. This is a sufficient detection depth, not a sharp threshold and not a rank count. In particular the earlier shallower rank-capacity obstruction remains valid.

## Near threshold, the missing information localizes at actual nodes

Continue to assume the first two strict inequalities, but write \(D=n+q-3(r+e)\ge0\). An offending witness term for a non-star pair can arise only from a term of G with degree at least \(2m-D\) in that pair. To see this, the witness shift and Vandermonde contribute at most \(4e+7(r-e)\); subtract it from \(n-q\). Thus the coefficient projection onto the union of those high pair degrees is injective on the G's for which \(\Delta^r G\in U\). For example the crude count per pair, ignoring caps except the two top degrees, is \(\sum_{d=0}^D(d+1)\binom{d+2}{2}\): the two capped exponents have deficits summing to d and the other three exponents also sum to d.

There is a stronger intrinsic bound using jets at the ten ordinary nodes. For the leaf pair i,j, choose the chart with these leaves \((u_i,1),(u_j,1)\), the sixth \((0,1)\), and the other three \((1,z_l)\). The term of original pair degree \(2m-d\) has u-degree d in this chart. A cross perfect matching of the 3+3 partition is a section nonzero at u=0 for all finite outside z, since every cross bracket there is ±1. At u=0 the first triple coincides at infinity; the diagonal one-parameter subgroup fixes it and sends the three finite points to zero in the quotient. Thus that entire plane maps to the same semistable quotient node. In the cross-matching trivialization every function vanishing at that node pulls back to \((u_i,u_j)\) in the local ring at \(u=z=0\). Its \((D+1)\)-st ideal power pulls back into \((u_i,u_j)^{D+1}\); multiplying by the cross trivializing section to the mth power does not change that conclusion because it is a unit there. Consequently a node jet of G vanishing through order D makes all the offending u-degree coefficients vanish, first locally and then identically as polynomials in the outside z. This recovers the earlier [rank-one quotient chart](SEGRE-COLLISION-IDEAL-IDENTIFICATION-2026-12-03.md) without treating generic plane jets as node jets.

Therefore G in the residual space injects into its ordinary order-through-D jets at all ten nodes. The ordinary threefold node has associated graded a rank-four quadric cone, with degree-d dimension \((d+1)^2\). As a result the invisible space has dimension at most
\[
 10\sum_{d=0}^D(d+1)^2
   =10(D+1)(D+2)(2D+3)/6 .
\]
This bound is for the true mixed sum; it makes no assertion that every such node jet occurs.

## Exact critical symmetry restriction

At \(n=32L\), inclusive quarter cutoff, take \(r=6L\). Then \(D=0\), \(m=2L\) and both lower thresholds are strict. The only residual coefficients that can matter in a fixed chart are those of \(z_i^m z_j^m\), exactly the ten node values: take the spinors in \(\{i,j,6\}\) to be (0,1) and the remaining ones (1,0). Reversing the two groups is determinant-one rotation followed by a sign \((-1)^{3m}=+1\) in their multidegree, so the values are independent of the chosen orientation of the split. Also E transforms by sign under a carrier permutation, and r is even. Thus this node map on the actual invisible space is **equivariant** for the untwisted permutation representation on ten unordered 3+3 splits.

That action is 2-transitive: given a fixed split, orient any other split so its chosen triple meets the first at one carrier; the fixed split's stabilizer is transitive on these choices. Over \(\mathbb C\) its permutation representation is the trivial line plus an irreducible centered nine-dimensional space (the commutant has dimension two). Consequently the only possible dimensions of the actual invisible space in this critical progression are **0, 1, 9, 10**. The calculation does not decide which of the two components occur. Adding these residual node values to the plane tests is injective on the full mixed image.

Separate internal review checked all support shifts, the node pullback, and equivariance and irreducibility. [Exact diagnostics](verify-full-mixed-plane-jets-and-node-defect.mjs): 10,240 Vandermonde degree checks, 4,997 rounding checks, 10,000 critical node-support checks, the 2-transitive orbit and 1,001 near-threshold jet dimension checks alongside the corresponding crude counts. They do not replace the algebraic proof. Classical ingredients are attributed; priority of the specific full-family certificate is unassessed. No statement on physical energies or spectral gaps follows and the frozen manuscript remains readiness B.
