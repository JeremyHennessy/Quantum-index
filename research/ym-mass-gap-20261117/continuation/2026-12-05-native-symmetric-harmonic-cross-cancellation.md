# A symmetry-paid exterior cross term for the selected native Wilson scalar

December 5, 2026 UTC · Track A C/D1 · base e4c47b09fd7fe31b01ae522cfbe593ff7cfb596a.

The [relative native window](2026-12-05-native-relative-mesoscopic-inversion-tail.md) paid a single absolute Gaussian-comparison error, including the entire actual exterior-conditioned harmonic field. Separate that error here. In a centered compatible cavity, signed symmetry cancels the leading averaged cross between the harmonic mean and a Gaussian fluctuation for the **actual selected scalar**. The retained covariance of the harmonic energies is not zero and remains explicitly in the estimate. This is a microscopic original-law result, not a claim at fixed physical separation.

## Normalization and inputs

Use the original periodic Wilson Dirichlet chart on a four-dimensional cube invariant under signed coordinate permutations about the anchor \(x=0\), with both \(x,y\) in a fixed central fraction and \(d=|y-x|\) larger than the fixed stencil diameter. Require the compatible symmetric cavity and the same original periods, good-exterior estimates and \(H\le\beta^\eta\), \(\eta<1/120\), as in the [conditional chart and native moment bridge](2026-12-04-actual-wilson-native-section-polynomial-moment-bridge.md). Let \(Z=\beta(\Psi-\Psi(1))\) for the [selected source](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md). Its one-color symmetric quadratic form is \(A\) on the finite stencil, with constant-curvature compression \(I\) in the agreed unit convention, and it is inversion-even in geometric face-center offsets. Neither a specific recovery section nor an identification with a bare plaquette is required.

Let \(B\) be the actual exterior-dependent harmonic curvature in this chart, taken zero on the bad set, and \(P_I\) the deterministic covariance of the centered cavity curl Gaussian in one color. Use \(\mathcal E=H^{-4}\|B\|^2\), \(E\mathcal E\le Ce_\beta\), \(M_\beta=\|\mathcal E\|_2\), and
\[
 \rho_\beta=C(H^4\beta^{-1/5}+\beta^{-3/10}+\beta^{-1/2}+\text{exponentially small tails}).
\]
The earlier [conditional means theorem](2026-12-04-actual-native-common-harmonic-energy-regression.md) and the actual conditional product bridge give \(L^2\) errors \(O(\rho_\beta)\) for either conditional mean and an averaged \(L^1\) error \(O(\rho_\beta)\) for the conditional product, all before discarding \(B\). The conditional \(L^1\) claim follows by using the relative density and Taylor errors under the actual good exterior in absolute conditional moment expressions, then averaging; bad-set tails use the actual fixed higher moments and exponentially small probability. The Gaussian covariance on bad exteriors has bounded local moments and is included in the same error. Thus conditional covariances compare in averaged \(L^1\), by Cauchy–Schwarz for the products of means.

In a single common color frame on that chart the conditional Gaussian covariance is the sum of
\[
 6\operatorname{tr}(A_x P_{I,xy}A_y P_{I,yx})
 \quad\text{and}\quad
 4\sum_{c} B_{x,c}^{*}A_x P_{I,xy} A_y B_{y,c}.
\]
The first is the two-cross Gaussian Wick term; the second is the product of the linear terms in the expansion about \(B\). Odd centered Gaussian terms vanish. Replacing \(P_I\) by \(P_\infty\) in the first term pays \(C H^{-4}(d^{-4}+H^{-4})\) by the actual interior covariance comparison. In the second term a direct bound would pay \(C e_\beta(d^{-4}+H^{-4})\). The following cancellation improves that term.

## An averaged cancellation, not a pointwise symmetry assumption

Adjoin an independent uniform signed permutation \(J\) of the four axes. Use the established chart on the relabeled field and pull the two-form and face labels back to the original lattice. The cube, original law, and exterior sigma-field are invariant under this relabeling. The actual conditional source means and pairing do not change on adjoining independent \(J\). All quantitative chart estimates continue to hold on averaging. This construction avoids assuming the selected gauge or its good-set criterion is itself equivariant. Within a given chart use the same root color frame at both stencils; then a simultaneous color rotation disappears from the contracted second moment.

By interior harmonic estimates, including staggered same-orientation coordinates (see [Lawler–Limic, §6.3](https://math.uchicago.edu/~lawler/srwbook10.pdf#page=131)), the root-color curvature on both stencils differs from the constant field \(b_x\) of four-center averages at \(x\) by at most \(C(1+d)H^{-1}\sqrt{\mathcal E}\), and their norms are \(O(\sqrt{\mathcal E})\). Replacing both stencils by \(b_x\) in the second term therefore costs \(C e_\beta (1+d)H^{-1}(d^{-4}+H^{-4})\) on average. Replacing the cavity covariance by the infinite-lattice one costs \(Ce_\beta H^{-4}\). For each remaining infinite-lattice kernel use the off-contact continuum leading tensor at its geometrically shifted argument, with \(O(d^{-6})\) error as in the [Maxwell comparison](2026-12-04-maxwell-fixed-polynomial-wick-tail.md). Under a constant field, the source coefficient at either end is the original quadratic form applied to a constant array; it is inversion-even, so the linear offset Taylor term cancels separately at each end. At total error \(Ce_\beta d^{-6}\), we may use the continuum curl tensor \(P_{\rm c}(y-x)\) at the common anchor separation. The two stencil compressions now give \(I\) on the six oriented curvature coordinates.

After random chart relabeling the averaged color-contracted \(6\times6\) second-moment tensor of \(b_x\) must be scalar: distinct unordered orientations have distinct characters under individual axis sign flips, and permutations exchange their diagonal positions. This claim is about the average tensor, not about any single exterior. The leading mixed contraction is therefore proportional to \(\operatorname{tr}P_{\rm c}(y-x)=0\) off contact. Indeed its Fourier symbol is the orthogonal projection onto exact two-forms of constant rank three at each nonzero momentum, so the trace kernel is contact only. Consequently the actual averaged second term is bounded by
\[
 C e_\beta\{(1+d)H^{-1}d^{-4}+d^{-6}+H^{-4}\}.
\]
Axis-biased prescribed coherent exteriors need not satisfy this cancellation individually; the actual law and averaging are essential.

## The still-unpaid term and a local sign gain

Set \(E_x=|b_x|^2\), \(E_y=|b_y|^2\) using the same averaged chart. The two actual conditional means differ from deterministic constants plus \(E_x,E_y\) by \(O(\delta_\beta)\) in \(L^2\), where \(\delta_\beta=H^{-2}M_\beta+\rho_\beta\), by the earlier harmonic regression. Thus the original ambient covariance equals the free **quadratic** \(\Psi\) covariance plus \(\operatorname{Cov}(E_x,E_y)\), with total bounded error
\[
 C\left[
 \rho_\beta+H^{-4}(d^{-4}+H^{-4})
 +e_\beta\{(1+d)H^{-1}d^{-4}+d^{-6}+H^{-4}\}
 +\delta_\beta M_\beta+\delta_\beta^2\right].
\]
This separates all conditional Wick and mixed terms from the actual retained energies. In a nearby common core, \(\|E_x-E_y\|_2\le C(d/H)M_\beta\) by the first harmonic derivative bound along a path in the core. Therefore \(\operatorname{Cov}(E_x,E_y)=[\operatorname{Var}(E_x+E_y)-\operatorname{Var}(E_x-E_y)]/4\ge-C(d/H)^2M_\beta^2\). This lower bound does not assume positive association and does not give an upper bound smaller than the harmonic energy variance.

The two gains are an improved \(\epsilon_\beta\) budget after the explicit retained term and a one-sided bound for close centers in the **same** microscopic cavity. No inference follows for separated physical cavities or for an absolute physically normalized trace moment. A massless Gaussian comparator shares the trace cancellation. Coherent directional backgrounds also show why one may not apply it before averaging. A separate internal referee checked the covariance split, common-chart symmetry and offset cancellation; the [exact fixture](verify-native-harmonic-cross-trace-cancellation.mjs) verifies 24,576 signed-permutation terms and the zero trace for 192 off-contact tensors. A next decisive test must pay covariance of the **retained** \(E_x,E_y\) between actual widely separated cavities, not remove another conditional term.
