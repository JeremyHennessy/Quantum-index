# The full spatial-cut trace norm is an exact transfer commutator square

2026-12-02 UTC. This removes the pointwise inverse cut-density from the direct bare route. It gives a positive finite interacting spectral quantity with exact diagonal cancellation. No large-distance upper is asserted.

## The pinned bare spatial Wilson transfer

Use the same actual compact Wilson probability law and fixed degree-four trace family as in the [positive spatial-cut test](2026-12-02-positive-spatial-bare-cut-trace-moment.md). Regard the separation coordinate as the transfer direction. The slice state consists of the transverse links with product probability Haar. Split the in-slice action into half-weights at each slab end and integrate over the links crossing between the slices. The one-step kernel T is symmetric, pointwise positive, and Hilbert–Schmidt on the finite product group. It is also a positive operator: the kernel before time-link integration is the product central convolution with \(e^{\beta\Re U}\) on each transverse edge. This single-edge factor is positive definite because \(e^{(\beta/2)\chi_{\rm fund}}\) expands as nonnegative multiples of tensor-power characters and hence has nonnegative Fourier coefficients. Haar integration of the crossing link gauges implements the projection onto slice gauge invariants, which commutes with the product convolution. The in-slice half-weights are multiplicative on both sides and preserve operator positivity. This argument does not globally gauge-fix a periodic cycle or assume a unique vacuum selected before the ordered limits.

Choose a real, reflection-even, smooth nonnegative packet shape for the pinned scalar native trace, supported strictly in a slab of fixed physical half-width s in this direction. We may choose s a positive integer. If a native token representative is not itself even and real, symmetrize it by the actual spatial reflection and conjugation operations; it represents the same real scalar label and uses only a fixed finite union of bare stencils. Smear in the exact physical normalization already qualified for the [native trace](2026-12-02-pinned-trace-buffered-coarse-norm-qualification.md), with one mass normalizer. On a chosen finite mesh \(a\), let B be the insertion kernel of that whole slab of thickness \(k=2s/a\): integrate the signed native readout times its bare slab weight between the end slices. Its endpoints use the same in-slice half-weights, and the signed operator kernel is self-adjoint by reflection about the packet's anchor and reality. At each finite cutoff it is Hilbert–Schmidt since the compact source is bounded there; no cutoff-uniform coincident insertion norm is assumed.

## Actual complete two-cut denominator cancels exactly

Choose an even integer physical displacement r, large compared with s, so the displacements \(r/2,3r/2\) are lattice-exact at all actual meshes (\(1/a\) is an integer). Put \(R=r/a\). Use the complete two cuts at \(0,-\ell\) in mesh units on the periodic length \(2\ell\), and choose p large enough that the two signed source packets at \(-R/2,-3R/2\) lie strictly in the left half. Set
\[
 u=R/2-s/a,\qquad v=\ell-3R/2-s/a .
\]
Both are positive for the stated geometry and \(v+R+k+u=\ell\). Compose from the far slice to the near slice. The near packet insertion half-kernel is \(T^{v+R}BT^u\), and the far one is \(T^v BT^{u+R}\). Their difference is
\[
 A=T^v[T^R,B]T^u .
\]
The actual signed native observable may be large at the mesh; this algebra does not bound it by an unnormalized coefficient.

For cut configurations x,y the normalized half conditional mean is \(A(x,y)/T^\ell(x,y)\). In the full periodic bare law the cut marginal has density \(T^\ell(x,y)^2/\operatorname{Tr}T^{2\ell}\), since the two halves are identical under reflection. Consequently the **complete** positive [bare spatial-cut norm](2026-12-02-positive-spatial-bare-cut-trace-moment.md) is exactly
\[
 {\cal B}_{N,p}(r)
 =\frac{\|T^v[T^R,B]T^u\|_{\mathrm{HS}}^2}
        {\operatorname{Tr}T^{2\ell}} .
\]
The pointwise cut density cancels under its actual measure; no lower bound on a rare cut configuration, no cut Poincaré estimate and no projection onto an incomplete set of coarse measurements is needed for this equality. Off-grid shifts are not used in this formula.

In an orthonormal eigenbasis of the actual positive T the numerator is
\[
 \sum_{i,j}
   \lambda_i^{2v}\lambda_j^{2u}
   |\lambda_i^{R}-\lambda_j^{R}|^2|B_{ij}|^2 .
\]
Null modes are killed by the positive buffers. **Every** equal-eigenvalue pair cancels, not just an equal vacuum term. Near-degenerate thermal transitions, their number, the matched source matrix elements and the partition denominator still need control independently of the regulator. The two buffers and thermal population cannot be dropped before verifying the prescribed fixed-volume mesh and subsequent period order.

At every fixed even integer r the actual normalized smears are fixed separated tests for those limits. The positive mixed limit has the same first missing moment as before: because its continuum nonvacuum kernel is comparable to the positive monotone radial mixture, the r⁶ integral is finite exactly when its even-integer sampled sum with the same weight is finite, by comparison on neighboring bounded intervals away from the origin. Thus the exact grid restriction does not change the infrared question. Massless Maxwell and logarithmically improved gapless comparisons can use this same cancellation, and it cannot imply a gap or remove surviving neutral or hidden states. What remains is a uniform source-specific bound on this positive thermal transfer sum, or a different estimate of the complete bare cut norm. Independent internal review checked support counts, denominator cancellation, label symmetry and ordered-limit scope.

The [integer transfer fixture](2026-12-02-transfer-commutator-and-coherent-range-fixture.mjs) checks the paired insertion commutator and two-cut partition identity for finite positive-state examples.
