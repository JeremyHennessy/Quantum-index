# The actual layer damping persists at growing lattice width

This is the one growing-width test following the [fixed transverse-square calculation](2026-12-01-interacting-layer-average-haar-bound.md). It keeps the true 4D Wilson interactions across all transverse neighboring pairs. It is an obstruction for a specific normalized layer product, not a quantitative comparison of the pinned nonlinear block law.

Take b successive open longitudinal layers in the dyadic Wilson setting with no wrapping splice. The cross-section is a filled \(w\times w\) transverse grid of vertices, \(m=w^2,\ w\ge2\). Longitudinal links are selected; all other fine links are frozen. In each transverse end plane use a comb tree with all horizontal rows and one left vertical spine. The non-tree edges are the vertical connectors away from that spine. The fundamental cycle of such a connector is the boundary of a single-row rectangle extending back to the spine, with at most \(w-1\) elementary squares. Thus the chord of its transported closing connector is at most the sum of the corresponding elementary plaquette chords, by telescoping through unitary conjugations. An independent noncommuting quaternion test checked 1,920 such rectangular chord inequalities for widths 2 through 16; the geometry identity does not depend on the fixtures.

Use a threshold
\[
\rho=K\sqrt{\log(2+w)/\beta}.
\]
Call a layer good if every off-tree tail connector has chord \(\le w\rho\) after tree transport, and every shape quaternion D of its closing longitudinal face has chord \(\le(w+1)\rho\), in the notation of the fixed-width proof. Goodness is a function of its exterior and shape, not its common rotation. It follows whenever all elementary transverse faces in the tail square and all off-tree longitudinal faces of the layer have chord at most \(\rho\) in the true sample. Indeed the rectangular fillings give the first inequality and the actual longitudinal closing face gives the second by the same chord triangle inequality. The witness list contains \(O(w^2)\) plaquettes per layer, not a separate copy of the whole rectangle for each edge.

For every good layer, the oscillation over the common rotation of the sum of its off-tree face terms in the Wilson exponent is bounded by
\[
D_w \le C\beta\, w^2(w\rho)((w+1)\rho)
   \le C_K w^4\log(2+w).
\]
This is a deterministic bound given true shape goodness. The tree-face terms are exactly invariant. Terms with only one active link still contribute one ordinary tilt of strength at most \(6\beta w^2\).

## Weak-field layer count and the resulting TV bound

A sequence of \(\lfloor b/6\rfloor\) witnessed failed layers separated by at least three can be chosen if at least half the layers fail. A witness can be assigned to a closed unit four-cube in that layer's neighborhood; the longitudinal separation ensures distinct cubes even though there are many transverse choices. Under the [true-vacuum multi-cube law](2026-12-01-vacuum-chessboard-latent-failures.md) the probability for a fixed witness assignment is bounded by \(\exp[(C-cK^2\log(2+w))\lfloor b/6\rfloor]\), with fixed constants after converting the chord convention. Summing over the choice of layers (at most \(3\cdot 2^b\)) and \(Cw^2\) face witnesses per chosen layer still leaves a bound \(C e^{-c' b\log(2+w)}\) for sufficiently large **fixed** K, for large b. We have not replaced correlated weak-field violations by independent ones.

Given all shapes and exterior, the common rotations are independent across longitudinal layers. In a good layer its distribution has the single-tilt component with weight at least \(e^{-D_w}\) by bounded oscillation, and hence has all nontrivial convolution norms at most \(1-e^{-D_w}/(1+6\beta w^2)\). A normalized equivariant weighted layer average just right-translates that rotation. One good layer supplies a centered density \(L^2\) bound \(C e^{D_w}(1+\beta w^2)^{3/4}\), by the same Haar local volume bound as before. Therefore for the entire normalized product, joint with the actual retained exterior and shapes, the TV distance to independent Haar times their true marginal is at most
\[
C e^{-c'b\log(2+w)}
+ C e^{D_w}(1+\beta w^2)^{3/4}
    \exp\!\left[-\frac{(b/2-1)e^{-D_w}}{1+6\beta w^2}\right],
\]
with the bound truncated at 1 if necessary. The calculation does not assume fields are flat on an entire tube.

For example choose \(w=\lfloor\beta^\eta\rfloor\) with fixed \(0<\eta<1/4\) and \(a\) in the logarithmic tuning regime \(\beta=B\log(1/a)(1+o(1))\), \(B>0\). Then \(D_w=o(\beta)\). If longitudinal b is proportional to \(a^{-1}\), the contraction term pays any fixed inverse power of a. One can even select b growing as \(e^{o(\beta)}\) but fast enough to increase \(b e^{-D_w}/(1+\beta w^2)\) faster than \(\beta\), so the longitudinal **physical** span still tends to zero. The transverse physical width \(aw\) tends to zero throughout. The formula makes clear why this bound says nothing for \(w\) of order \(a^{-1}\): the deterministic off-tree rotation cost then overwhelms the available longitudinal length.

**Decision.** Straight and layered averages can look noise-dominated even when the number of interacting transverse channels diverges. This finishes the narrow-tube negative test. An actual proof target must now track a gauge-invariant shape/curvature quantity **invariant under the erased common transport**, or analyze a substantially different coherent block with physical width; it must not keep counting wider thin-tube routes as if that gave the physical recurrence. The estimate does not rule out a renormalized Wilson loop, the pinned nonlinear construction, or a mass gap.
