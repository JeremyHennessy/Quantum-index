# The actual exterior Wilson law damps seam words with exposed fundamental links

**2026-11-30. A selective full-strength bound for the overlapping seam representation. No estimate for the complete normalized sum.**

In the [full signed pairing expression](2026-11-30-overlapping-seam-exact-loop-weight.md), each fixed paired path collection gives a product \(F_E\) of normalized exterior SU(2) Wilson loop traces. This collection may have overlapping paths and repeated links. Its exterior law is the actual free-boundary complement at the destination coupling, with ordinary Wilson plaquettes wholly outside the original cube. A useful distinction is between edges that appear exactly once and edges with surviving singlet contractions. The following is a selective use of the [Wilson perimeter upper-bound method](https://www.sciencedirect.com/science/article/pii/0370269382908152), not a new general perimeter law.

## Exposed links can be integrated out jointly

First reduce immediate backtracks in each word and use the new total occurrence counts across **all** exterior words (count both orientations). Let b be the number of exterior links visited exactly once. Build a conflict graph on these links, adjacent if they share a plaquette of the exterior action. Each link belongs to at most six plaquettes and every such plaquette contains at most three other links, so the maximum degree is at most eighteen. A greedy independent set contains at least \(b/19\) links. These links are jointly conditionally independent given all the rest, regardless of how much of the exterior remains or of Wilson correlations among the conditioned variables.

In the real quaternion coordinates of one such link, its conditional Wilson law is a linear tilt \(e^{v\cdot q}\) on S³ with \(|v|\le6\beta_E\), where \(\beta_E\) bounds the nonnegative exterior plaquette coefficients. This uses the fact that the action's ordinary plaquettes contain the chosen link at most once. The conditional mean is \(A(|v|)\widehat v\) (zero at \(v=0\)). With a single occurrence in the full trace product, the dependence on q or \(q^{-1}\) is linear in its four real coordinates. Integrate each independent link by replacing it with this mean, extracting a factor \(A(|v|)\). The remaining substitutions are unit quaternions, so a product of normalized traces still has absolute value at most one. Thus
\[
 |\mathbb E_E F_E|
 \le A(6\beta_E)^{\,b/19}
 \le \exp\!\left[-\frac{b}{19(1+6\beta_E)}\right].
\]
The last estimate uses the [previous S³ coefficient bound](2026-11-30-fresh-seam-unicyclic-full-strength.md); monotonicity of A follows from its derivative being a variance. Read the zero-coupling/no-selected-link edge cases by the conditional identity. Both sign orientations are allowed and no sign of the original Wilson product is assumed.

Therefore actual exterior averaging makes a fixed pairing term small even at logarithmically growing \(\beta_E\), whenever the number of exposed distinct exterior links is large. For example, \(b\ge 19 K(1+6\beta_E)\log(1/a)\) gives absolute bound \(a^K\) on its exterior factor. Unlike the isolated-cycle calculation, this estimate can apply to overlapping collections: it counts singly visited links anywhere in the whole reduced exterior product, not loops in isolation. It is an absolute bare Wilson-word estimate, not a physically renormalized perimeter estimate.

## What happens to a doubly visited link

For an edge occurring exactly twice the same conditional integration no longer simply multiplies the word by A². In quaternion coordinates the whole polynomial is homogeneous of degree two in this link, and
\[
 \mathbb E_v[qq^\top]=(1-r_2)I/4+r_2\,\widehat v\widehat v^\top,
 \qquad r_2=1-4A(|v|)/|v|=I_3(|v|)/I_1(|v|).
\]
The formula follows from the one-coordinate Haar identity and transverse rotational symmetry, with \(r_2=0\) at zero. Thus its replacement is a convex combination of the exact Haar contraction (the scalar or singlet channel) and evaluation at a unit quaternion. If the former vanishes **identically as a function of the other link variables**, the same method pays \(r_2\le A^2\) for that selected link, by the Bessel ratio inequality. This criterion has to be checked for the entire word and not merely for its trajectory labels.

In particular a doubled copy of the same normalized loop trace is not an exposed term: if the loop traverses the chosen edge once per copy, the resulting dependence is \((q\cdot w)^2\) for a unit w after fixing all other variables. Its Haar contraction is 1/4, not zero. Double visits therefore cannot be treated as two independent copies of the fundamental damping. This is already an exact obstruction at one edge.

The current reference sum has a nonnegative pairing distribution but **signed** inner/exterior amplitudes and its denominator is a calibrated signed average. The bound above does not show that pairings of low exposure are rare, nor that the portion bounded absolutely is small *relative to* that denominator. Those are separate prerequisites. What is now established for the full overlapping representation is a genuine suppression mechanism for its nonsinglet exposed sector, and an explicit survival mechanism the remaining estimate must handle. No period rate or mass gap follows from this sector estimate alone.
