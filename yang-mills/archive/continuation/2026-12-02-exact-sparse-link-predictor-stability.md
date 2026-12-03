# The actual compact predictor averages sparse link defects in a flat comparison gauge

2026-12-02 UTC. This is a **finite-amplitude nonlinear** one-block estimate, valid for the selected minimizing frames and every eligible axial fallback frame. It gives a genuinely sparse-perturbation case, not a claim that typical Wilson configurations admit its sparse gauge.

Let \(L\) be the block length, \(J\ge4\) the roll count, \(H\asymp L(J+3)\) the side of the predictor's padded footprint, and \(D_1=\sum_e\mathrm{chord}(U_e)\) over the links in that footprint in one specified common fine gauge. In particular \(D_1\le 2K\) if at most K links differ from identity there, with arbitrary SU(2) values at those links. The test need not assume any individual link is small, or require all patches take their small-field branch.

## Path counting for the actual frame choices

In a four-dimensional coordinate cube of integer side \(h\asymp H\), a fixed internal edge is crossed by at most \(Ch^5\) of the \(h^8\) ordered endpoint pairs following a prescribed order of coordinate legs. The traversal direction fixes three coordinates of either the starting or ending point of the path, depending on whether that axis is traversed before or after this edge's direction. The complementary three coordinates and the two longitudinal endpoint coordinates have at most \(h^5\) choices. Uniformly over route orders, a fixed edge therefore has crossing probability at most \(Ch^{-3}\). This is a count of paths, not a statement of independent offsets.

For a best frame \(F\) the identity frame is an admissible trial in the [actual average ordered-pair score](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Patch.lean#L99-L185), with score \(\tfrac12 E\,\mathrm{chord}(\mathrm{route}_{xy})^2\). By the path count and Minkowski,
\[
 \|\mathrm{chord}(\mathrm{route}_{xy})\|_{L^2(x,y,\ell)}
 \le Ch^{-3/2}D_1.
\]
Bi-invariant triangle comparing \(F_xF_y^{-1}\) to \(F_x\mathrm{route}_{xy}F_y^{-1}\) bounds the uniform pair \(L^2\) variation of F by twice this. Choose a single group element \(K_x\) for each coarse site (a representative frame value at one offset) with uniform \(L^2\) distance bounded by the pair norm, by averaging over candidate representative offsets. Use x here for the coarse center only.

The actual weight at an offset is \(w=a^{\otimes4}\), \(a=u_L^{*J}\), with \(\|a\|_\infty\le C/(L\sqrt J)\) by integrating \(|\widehat u_L|^J\) using the [single-stage Fourier bound](2026-12-02-flat-weighted-predictor-noise-cancellation.md). The ratio of \(w\) to uniform patch probability is at most \(Ch^4/(L^4J^2)\le C J^2\). Thus the **weighted** mean deviation for this chosen best frame is
\[
 \sum_z w(z)|F_x(z)-K_x|
 \le C J h^{-3/2}D_1\le C D_1/(L^{3/2}\sqrt J).
\]

For an eligible axial fallback frame use its normalized axial representative in the given gauge. Across internal positive links, the sum of nearest-neighbor frame differences is at most its actual axial cost plus \(D_1\) by triangle; normalization only left-multiplies every unnormalized frame by the same group element and does not affect either sum. Eligibility bounds axial cost by \(C h\) times the internal face chord sum. Each link belongs to at most six elementary plaquettes, and product chord is at most the sum of edge chords. Thus total nearest-neighbor variation is at most \(C h D_1\). The same path count in \(L^1\), applied to the telescoping differences of the frame values, gives its mean pair distance at most \(C h^{-2}D_1\). Choose a representative by averaging as before, and transfer via the same weight ratio, now in \(L^1\):
\[
 \sum_z w(z)|F_x(z)-K_x|\le C D_1/L^2 .
\]

## Transfer to the nonlinear compact bond predictor

For one oriented coarse bond the offset probability that its length-L straight connector crosses any fixed fine edge is at most \(L\|a\|_\infty^4\le C/(L^3J^2)\): three coordinates of the offset are fixed and the longitudinal coordinate has at most L positions. Thus the weighted mean chord from direct path transport is at most \(C D_1/(L^3J^2)\). Gauge at the coarse vertices by \(K_x^{-1}\); this does not change the chord of a predicted plaquette. For each bond the weighted mean chord of its raw connectors from identity in that gauge is, from the two frame deviations and direct transport, at most
\[
 \epsilon=C D_1\left(L^{-3/2}J^{-1/2}+L^{-2}\right).
\]
The allowed frame tags may be chosen jointly and may differ by site. The chosen representative can depend on its frame, but **the same representative is used for all incident bonds**.

If \(\epsilon\) is less than both a fixed small constant and the actual positive predictor cut, the identity trial in the gauge gives averaged price at most \(\epsilon\) (price is chord squared over two and chord is at most two). Thus the native best predictor is selected. Its quaternion weighted mean is nonzero and within \(\epsilon\) of 1; normalization costs at most twice that chord. In this regime every allowed tag gives predicted coarse plaquette chord at most \(C\epsilon\). For all other values of \(\epsilon\), the trivial chord maximum two is at most a fixed multiple of \(\epsilon\), with a constant depending on the fixed cut. Thus \(\min(2,C'\epsilon)\) is a deterministic all-allowed-tag bound, not just a bound in expectation. For a fixed number of arbitrarily strong link defects in the footprint, \(\epsilon\to0\) on the actual length schedule. This estimate treats the true nonlinear frame and prediction, including fallback eligibility, and it does not use the flat Taylor germ.

The controlling input is a **one-gauge aggregate chord sum**, not the number of violations of a noise cutoff on top of a typical nonflat field. The proof does not compare two arbitrary curved incoming fields differing on sparse links: the best-score trial and the axial charge both use proximity to the same flat reference. It also does not propagate the output as a sparse set through successive stages. No claim of an actual noise-tail transfer around typical Wilson fields, physical trace decay, or mass gap follows.

Independent internal review checked the frame and fallback estimates, the absolute cap, and actual offset weighting. The [coordinate route fixture](2026-12-02-sparse-defect-route-count-fixture.mjs) passed 5,648 congestion checks over four orders and three widths. Massless comparators may also average sparse perturbations, so this is a stability result only. It does not erase coherent non-Abelian curvature, neutral transmission, or hidden low energies; it makes no inference from a small absolute clipping error to a relative long-loop or stress error.
