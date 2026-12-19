# Excess-area encoding controls the homogeneous signed source in a single forced-sheet fiber

December 19 UTC · Track A C/D1 · original-period Wilson conditional estimate

The [flat frustrated Wilson fiber](2026-12-19-wilson-frustrated-center-sheet.md) contains a mobile forced sheet. Its positions cancel when the signed source is homogeneous in space, but the prior estimate for leaving the minimum sheets required coupling of order four-volume. Here an injective excess-area encoding keeps **all rough configurations** in the exact single-sheet homology class and reduces the sufficient condition to explicitly logarithmic coupling. The estimate concerns this specified background class, not its probability or the actual Wilson infrared moment.

## 1. The admissible sector and what is encoded

Use the same periodic even torus, with a closed dual center sheet in the homology class of one coordinate \((2,3)\)-torus. Write \(A=L_2L_3\), \(N=L_0L_1\), \(V=NA\). Use positions of oriented dual grid faces with the usual periodic indexing; the \((2,3)\) base projection sends each dual face of this orientation to one base face, the other orientations to zero as two-chains. Every base face has **odd** preimage occupancy, so at least one occupied parallel face in that column. For each column select the occupied parallel face of least transverse label in any fixed label order. The remaining set \(R\) contains \(e_\parallel\) additional parallel faces and \(e_\perp\) nonparallel faces. The excess over minimum area is \(E=e_\parallel+e_\perp=|d|-A\). Each column contributes an even count to \(e_\parallel\); \(E\) itself is even because all two-cycles on this even torus have even area.

From \(R\) alone, block the following **adjacency edges of the graph of base faces**:

1. All four edges incident to a base face that has any parallel extra in its column. At least two parallel extras are required at such a face, so this accounts for at most \(2e_\parallel\) blocked edges.
2. Whenever a nonparallel extra projects geometrically onto a base **one-cell**, block the adjacency between the two base faces incident to that one-cell. An extra spanning direction 2 and one transverse direction, for example, blocks the adjacency across its projected 2-edge, whose normal direction is 3. Each off-orientation face gives at most one blocked edge, so this adds at most \(e_\perp\). Faces using both transverse directions project to a point and add no edge.

If two adjacent base faces join along an unblocked adjacency, both selected faces are unique in their columns. If their transverse labels differed, the common projected edge would lift to two different edges. The edge of either selected face would then have to be canceled by an occupied nonparallel face sharing that edge; such a face projects onto the very same base edge, contradicting that it is unblocked. Hence one selected transverse label suffices per connected component of the graph with blocked edges removed. Given \(R\) and the component labels, the entire chain is recovered. Ineligible encodings may be counted for an upper bound.

The base face graph is a periodic product of two cycles. Every nonempty proper vertex set has at least four boundary edges: two partial rows give four horizontal crossings; one partial row gives two horizontal crossings and forces at least one partial column, giving two vertical crossings; no partial rows gives entire rows with at least two vertical crossings in each column. If the removed edge set has size \(b\), the number of components \(k\) is one or satisfies \(4k\le2b\), since boundaries of components can use only blocked edges and are each counted twice. In particular \(k\le1+b/2\le1+e_\parallel+e_\perp/2\). The total number of label choices for each \(R\) is bounded by \(N^{1+e_\parallel+e_\perp/2}\). No factor exponential in the mandatory area \(A\) occurs for smooth sheets.

## 2. Conditional excess bound at logarithmic coupling

At the flat strong background all magnitudes are one and the Wilson sign weight is \(e^{-2\beta|d|}\). The exact \(N\) flat sheets lower bound the conditional partition by \(N e^{-2\beta A}\). The normalized conditional weight by excess area (after dividing by that lower bound, not changing the actual sign law) is bounded coefficientwise by
\[
 \Big[\sum_{j\ {\rm even}}\binom{N}{j}(u t)^j\Big]^A(1+v t)^{5V}
 \preceq\exp(\lambda t+\mu t^2),\quad
 u=N e^{-2\beta},\ v=\sqrt N e^{-2\beta},\
 \lambda=5Vv,\quad \mu=\tfrac12 A(Nu)^2 .
\]
The first factor chooses even extras in each base column; the second chooses extras in the five other orientations. The coefficientwise exponential majorization follows from \(\binom Nj\le N^j/j!\), \((2j)!\ge 2^j j!\), and the same binomial bound for the second factor. The true excess law has zero odd coefficients, so its positive tail starts at \(E=2\). Applying \((t\partial_t)^2\) to the exponential at \(t=1\) and deleting its spurious \(E=1\) term gives
\[
 \mathbb E_h E^2
 \le [(\lambda+2\mu)^2+\lambda+4\mu]e^{\lambda+\mu}-\lambda
 \le C(\lambda^2+\mu)\quad(\lambda+\mu\le1).
\]
This is an estimate for the complete conditional sign measure, not a truncation to fewer plaquettes or an assertion only about a straight sheet. For cubic four-volume, \(A=N=L^2\) and \(\lambda\asymp L^5e^{-2\beta}\), \(\mu\asymp L^{10}e^{-4\beta}\). Thus \(\beta\ge(5/2+\epsilon)\log L\), fixed \(\epsilon>0\), makes the conditional excess second moment \(O_\epsilon(L^{-4\epsilon})\); all constants there refer to this background, not to a physical running coupling claim.

## 3. Source-specific error, and price of leaving the ideal flat fiber

Let \(F\) be the original signed sum of plaquette deficits \(a_p\beta_p(1-r_p(1-2d_p))\), with arbitrary sign, orientation and time weights, each homogeneous over the spatial slice. Under primal/dual correspondence the forced \((2,3)\)-dual faces are \((0,1)\)-primal spatial plaquettes. Their left endpoint time, and hence the chosen \(a_g\), are constant within each projected column \(g\). At \(r_p=1,\beta_p=\beta\), subtract the deterministic weight of one such plaquette per column. Every selected label gives the same subtracted value, so
\[
  |F-F_{\min}|\le 2\beta\|a\|_\infty E.
\]
Thus the same excess moment bounds the conditional variance and all separated packet covariances by Cauchy–Schwarz, without positiveness of the signed electric/magnetic combinations. This is why the rotated lowest-wavelength counterexample is not contradicted: its labels have different weights already at \(E=0\). For a normalized one-slice homogeneous mark, the usual \(1/\sqrt{L_0L_1L_2}\) is included in \(a_p\); it is not divided out.

An explicit fiber-discrepancy version avoids assuming literally unit magnitudes. Keep the same affine homology class, put \(b_p=\beta_p r_p\ge b_*\), \(c_g=\min_{p\text{ parallel in }g} b_p\), \(h_g=\max_{p\text{ parallel in }g} b_p-c_g\), and \(J=\sum_g h_g\). Weighting the \(N\) flat positions shows \(Z_h\ge N\exp[-2\sum_g c_g-2J]\). The encoding then gives the same excess estimate multiplied by \(e^{2J}\), with \(\beta\) in \(\lambda,\mu\) replaced by \(b_*\). Subtract the center-independent deficit and \(2\sum_g a_g c_g\) from \(F\). Its conditional standard deviation is bounded by
\[
  2\sum_g |a_g|h_g+
  2\max_p|a_pb_p|\,e^J
  \sqrt{[(\lambda+2\mu)^2+\lambda+4\mu]e^{\lambda+\mu}-\lambda}.
\]
This identifies an accumulated **transverse** roughness cost rather than assuming independence or a negligible absolute difference. It does not pay \(J\) for the actual Wilson marginal. Column-uniform strengths may vary along the projected plane and then \(J=0\). No topology has been erased by the comparison.

## 4. Exact checks and decision

[Independent exact fixture](verify-wilson-forced-sheet-excess-2026-12-19.mjs) constructs 1,216 closed chains in this affine class on a \(4^4\) torus via local cube boundaries, checks the injective selected-face encoding and signed-packet debit with mixed time/orientation weights, and verifies the even-column factorial majorization. It reports 29,225 exact assertions. The proof, not the finite sampling, supplies the all-volume result. A candidate coding error was rejected during testing: the projected edge's **normal**, not its own direction, identifies the base-face adjacency to block.

This repays the homogeneous cancellation beyond the minimum configurations for the flat single-winding fiber at a specified logarithmic coupling window. It does not bound typical frustrated backgrounds, multiple windings or cube defects, the retained SO(3) conditional means, or the original normalized physical Bohr spectrum. No ultraviolet-refinement or inverse-fifth conclusion is drawn. Do not continue refining constants in an isolated fiber unless an actual source-weighted bound on \(J\), sector frequency and the background-dependent homogeneous mean can transfer it to the original Wilson law.
