# Common-rotation damping survives a genuine shared-face layer

The [independent layer test](2026-12-01-local-average-before-product-haar-test.md) did not include Wilson faces touching two selected longitudinal links. Here that interaction is kept. For a tree cross-section it is exactly invisible to the common rotation. For the smallest transverse cycle there is a real rotation term, but the true weak-field law controls it strongly enough for a bounded-width product to lose its bare information.

In four-dimensional SU(2) Wilson, take b successive longitudinal layers, with a fixed finite set of m transverse vertices per layer. All selected links run longitudinally. Freeze every other fine link. Wilson plaquettes cannot contain selected links from different longitudinal starting layers. Within a layer, a face between neighboring selected links has both transverse connectors frozen. Thus the layer groups are conditionally independent **without** assuming independence of the selected links within a group. Take an open segment with nonoverlapping periodic splice and use the established dyadic true-vacuum tails below.

## Transverse tree frames and the first closing cycle

At each end of the layer, pick the same transverse spanning tree, with root-to-vertex transports \(A_i\) and \(B_i\). Write \(Q_i=A_i U_i B_i^{-1}\), and then \(Q_i=Vw_i\) with root shape \(w_1=1\) after ordering the variables. This is Haar-preserving disintegration in the common rotation V and relative shapes. Condition on the shapes and exterior. All Wilson terms involving exactly one selected link give one common linear tilt of V with strength at most \(6m\beta\).

For an internal face joining i and j the action term, in the transported coordinates, is
\[
\Re[V w_i\bar b_{ij}w_j^{-1}V^{-1}\bar a_{ij}^{-1}],\qquad
\bar a_{ij}=A_i a_{ij}A_j^{-1},\quad
\bar b_{ij}=B_i b_{ij}B_j^{-1}.
\]
For a tree connector both barred factors are 1, and the term is exactly constant in V. Hence the exact independent-layer Fourier bound extends to **any transverse tree whose edges exhaust the selected-pair interaction graph**, at all couplings and all exteriors. No small angle enters this assertion.

Now take four parallel links over an elementary transverse square, with one off-tree side \((i,j)\). Its \(\bar a=\bar a_{ij}\) is a conjugate of the transverse square holonomy in the tail plane. With \(D=w_i\bar b_{ij}w_j^{-1}\), the oscillation over V of the closing term in the exponent is at most
\[
2\beta\,|\operatorname{Im}D|\,|\operatorname{Im}\bar a|,
\]
because \(\Re[VDV^{-1}\bar a^{-1}]\) is a constant plus the dot product of the rotated and fixed imaginary parts. It need not be zero. In 343 quaternion checks, 72 had a nonconstant rotation contribution relative to the identity rotation, all satisfying the bound; the tree trace identity was also checked. The geometric identity is exact.

At the **actual sampled** V, the closing longitudinal plaquette has same chord to identity as \(VDV^{-1}\bar a^{-1}\), so \(|1-D|\le |1-\bar a|+|1-U_{\rm closing}|\). In particular the event that the tail transverse square and this longitudinal face have chords at most \(K/\sqrt\beta\) implies a good layer defined solely by the frozen exterior and shape:
\[
|1-\bar a|\le K/\sqrt\beta,\qquad |1-D|\le2K/\sqrt\beta.
\]
Then the exponent oscillation on the whole common orbit is at most \(4K^2\), independent of \(\beta\). This uses the product of two curvature-scale errors, not a bound of order \(\sqrt\beta\) from just one small factor.

## Many layers and preservation of dependence in the estimate

Fix K sufficiently large. If at least b/2 layers fail the stated shape-and-exterior goodness, each failure has one of the two nearby actual bad plaquettes as a witness. Among failed indices at least \(\lfloor b/6\rfloor\) lie in one residue class modulo 3; their witnessed faces can be assigned to distinct nearby closed 4-cubes (their longitudinal supports are disjoint when separated by three). Apply the [actual stationary multi-cube bound](2026-12-01-vacuum-chessboard-latent-failures.md), then sum over the choices of indices and at most two witnesses per index. The factor \(e^{C-cK^2}\) per chosen cube beats these exponential counts at fixed large K. Consequently the true probability of this many failed layers is at most \(C e^{-c' b}\), uniformly in volume on the stated dyadic geometry. No layer bad events are treated as independent.

For a good layer the density of V relative to its linear-tilt reference is bounded below by \(\alpha=e^{-4K^2}\) and above by \(\alpha^{-1}\). Thus its distribution is a mixture containing the tilt with weight \(\alpha\), and in every nontrivial representation its convolution norm is at most
\(1-\alpha/(1+6m\beta)\). A layer output is any specified normalized nonzero quaternion average of its \(Q_i\)'s, and has form \(V\widehat L\) conditional on the shape, so the same norm holds. Zero weight sums are null for a nontrivial fixed-weight average under the absolutely continuous layer law. All conditional rotations remain independent across layers. Dedicate one good layer to supplying an \(L^2\) density norm at most \(C_K(1+\beta)^{3/4}\) (bound the normalized tilt's \(L^\infty\) norm by \(C(1+6m\beta)^{3/2}\) using a Haar geodesic ball, and use the bounded oscillation). Then consecutive convolutions, with intermediate fixed factors allowed, contract that centered density norm by the product of the other good-layer norms. Bad layers have convolution norm at most one. In expectation the joint TV between the retained shapes/exterior and the long normalized output, and the same retained marginal times independent Haar, is at most
\[
C e^{-c'b}
+ C_K(1+\beta)^{3/4}
  \exp\!\left[-\frac{\alpha(b/2-1)}{1+6m\beta}\right].
\]
The constants are poor but fixed for this square cross-section. In particular for a long straight tube with this fixed width and \(b/[(1+\beta)\log(1/a)]\to\infty\), at logarithmic tuning this beats all fixed polynomial normalizations. A local geometric face interaction is no automatic cure for bare perimeter noise.

**Next question.** A cutoff-independent fixed-width layer product is now tested even with a coherent transverse plaquette. A physical-width or iteratively enlarged average has many closing cycles and no uniform relative-tilt estimate from this proof. Investigate a varying width with a justified aggregate oscillation or a different gauge-invariant curvature average instead of expanding the same fixed tube. No identification with the pinned nonlinear map, stress normalization, or physical mass gap follows.
