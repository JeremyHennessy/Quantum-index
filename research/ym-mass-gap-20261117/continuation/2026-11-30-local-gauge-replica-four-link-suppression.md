# Local gauge alignment pays the actual four-link replica labels

**2026-11-30. Isotropic periodic Wilson SU(2), on the dyadic family with the previously checked chessboard moment bound. This is microscopic local control.**

The [near-flat center-star counterexample](2026-11-30-near-flat-center-star-replica-transport.md) obstructs uniform control of the periodic pair representation in arbitrary gauges. Here a common small-box tree removes this gauge artifact locally and yields an actual probability estimate. It leaves the two-link interactions and inter-box seams untreated.

## Use the same geometric tree in each copy

In a nonwrapping cube of \(b\) lattice steps per side, fix the rooted tree whose root path to \(x\) increments the coordinates in increasing order. Apply tree gauge separately to the two independent Wilson fields, using this same geometric tree; one may apply it simultaneously to vertex-disjoint cubes by a forest. A fixed rotation of each non-tree Haar coordinate, given the tree coordinates, preserves product Haar. Tree links then equal \(1\) and can be omitted from the pair ordering law, with no change in the Wilson action or gauge-invariant observable. This is a deterministic gauge choice per copy, not conditioning the original unfixed variables to be near identity. The transformed non-tree variables in each replica still have independent Haar reference measure before Wilson weighting.

For an edge \(e=(x,i)\) internal to the cube, the transformed link is the transport around the tree root path to \(x\), then \(e\), then the reverse root path from \(x+e_i\). Commuting the appended step \(i\) through the later coordinate steps sweeps exactly \(\sum_{j>i}x_j\le3b\) elementary plaquettes. Each exchange changes the product by a conjugated plaquette holonomy with a possible orientation reversal. Bi-invariance and the triangle inequality for unit quaternions therefore imply
\[
 \|U_e^{\rm tree}-1\|\le\sum_{p\in\operatorname{strip}(e)}\|U_p-1\|.
\]
In particular the center star gives exactly identical tree-gauged links away from the perturbations in any such local simply connected cube. No common gauge is claimed across different cube boundaries or around a noncontractible torus cycle.

The existing [actual Wilson chessboard bound](2026-11-30-partition-ratio-and-mask-saturation.md), used for the cube containing a given plaquette, gives \(\mathbb P(\|U_p-1\|>\rho)\le \min(1,C e^{-c\beta\rho^2})\) with uniform positive constants on the stated tuning (norm conversion only changes \(c\)). Integrating the tail yields \(\|\|U_p-1\|\|_{L^k}\le C_k/\sqrt\beta\) for each fixed finite \(k\). By Minkowski, for each aligned internal link, \(\|\|U_e^{\rm tree}-1\|\|_{L^k}\le C_k b/\sqrt\beta\); no independence among plaquettes is used.

## Consequences for the exact positive pair law

Let \(d_e=(u_e-u'_e)/2\) and \(\bar u_e=(u_e+u'_e)/2\) for locally aligned links. Their norms are ordering-invariant. A four-bit interaction of a wholly internal plaquette has coefficient at most \(2\beta\prod_{e\in p}\|d_e\|\) by quaternion multilinearity; it vanishes on any face with a tree link. Given ordered fields its open probability is bounded by \(1-e^{-2|J|}\le2|J|\), irrespective of sign or compatibility. Hölder at exponent four gives the **actual annealed** bound
\[
 \mathbb P_{\rm aux}(\text{four-bit row on }p\text{ open})
 \le 4\beta\prod_{e\in p}\|\|d_e\|\|_{L^4}
 \le C b^4/\beta.
\]
A cube has \(O(b^4)\) internal plaquettes, hence any of these rows is open with probability at most \(C b^8/\beta\). For one cube with \(b=o(\beta^{1/8})\), dropping the samples where an internal four-bit row opens changes the expectation of any bounded test by at most this probability times its supremum. Conditioning the joint exact measure on no such opening has total variation at most the same probability. This does **not** identify the marginal pair law with the unweighted law obtained by simply deleting quartic coupling terms. For a deterministic collection of vertex-disjoint boxes the event bound sums, or bounds the expected contaminated fraction directly without assuming independence.

For comparison, a two-bit coefficient costs only two \(d\)'s: the same method gives \(O(b^2)\) for its expected absolute size, not a vanishing bound even at fixed \(b\). The odd marked coefficients also retain the alignment gain. Unit quaternion real parts near \(1\) obey \(1-\operatorname{Re}u=\|u-1\|^2/2\). Thus real parts of \(d_e\) have \(L^k\) size \(O_k(b^2/\beta)\), imaginary parts of \(d_e\) and of \(\bar u_e\) size \(O_k(b/\sqrt\beta)\), and \(\|\bar u_e\|\le1\). For an odd singleton or tripleton contribution to the real trace, the leading product of purely imaginary \(d\)'s need not vanish when there are three of them: quaternion triples can have nonzero scalar triple product. A singleton does require either one real \(d\) or at least one imaginary mean, so its \(L^k\) size is \(O_k(b^2/\beta)\), while a tripleton is bounded directly by the three \(d\) norms at \(O_k(b^3/\beta^{3/2})\). No extra power from treating three quaternion imaginaries as if they were one commuting imaginary unit is justified.

The remaining order-one two-link transport, the seams, and any full physically calibrated correlation are open. Along the logarithmic tuning, these boxes have physical diameter tending to zero, and \(O(1/\beta)\)-scale errors cannot be divided by a calibration of order \(a^{8+o(1)}\) and called negligible. This is an actual gauge-aware reduction of one local interaction class, not a proof of physical-scale decay.

Verification: exact root-path commutation enumeration for cube sizes \(b=1,2,3,4,6\) checked \(32,216,768,2000,8232\) directed internal edges respectively; maxima \(3,6,9,12,18\) elementary swaps. The proof of the moment and activation estimates is analytic.
