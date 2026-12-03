# Genuine balanced Wilson cut stability under dense adaptive link rotations

**2026-12-02 | Research only | Actual normalized signed cut source.** Parent dde8fd5a7521c07914c9cebef3dc61aa5d8110b4. This proves finite deformation stability of the **regression-smoothed** source on a fixed physical cut. The original Wilson law is not replaced. The uncontrolled loss in smoothing the original source and the long-distance trace bound remain open.

## Geometry and conclusion

Use the actual two antipodal bare cuts \(B\) and strict reflected interiors \(L,R\). They are conditionally independent given \(B\), with matched laws by reflection. Let \(P\) send a strict-left function to its expectation on \(B\), \(Q=PP^*\), and \(h=E[F|B]\) for the complete normalized signed native trace arm of positive clearance, so \(\|h\|^2\) is its actual separated reflected response. Put \(g=Q^{1/2}h\). The [earlier polar smoothing identity](2026-12-02-actual-cut-regression-square-root-gradient.md) writes \(g=PG\) for \(G\) on the strict left with \(\|G\|\le\|h\|\).

Choose any active family of tangential links on the complete cuts. On each active link rotate by left multiplication \(U_e\mapsto \exp(t A_e)U_e\), where the Lie directions \(A_e\) may depend arbitrarily on **inactive cut links only**. Assume \(\sum_e |A_e|^2\le V\) uniformly. This defines a common-time flow \(\phi_t\), preserving cut product Haar by its conditional product structure; the coefficients remain constant along it. The flow can be chosen gauge equivariant; for example, a positive density of direction-1 active edges may use a transverse inactive plaquette at their tails as their local covariant axis, with coefficient \(a^2\operatorname{Im}U_p\). No smoothness across inactive coordinates is needed. Let \(p\) be the actual cut marginal density with respect to Haar and use the unitary on its probability space
\[
 (U_t f)(b)=\sqrt{\frac{p(\phi_t b)}{p(b)}}\,f(\phi_t b).
\]
This square-root marginal ratio is essential; it is not a claim about uncompensated pullback. For every fixed finite regulator,
\[
 \|U_t g-g\|\le C|t|\sqrt{\beta V}\,\|h\|,
 \qquad
 0\le \|g\|^2-\operatorname{Re}\langle g,U_tg\rangle
       \le C t^2\beta V\,\|h\|^2 .
\]
The constants do not carry a cut-volume, unbalanced-period, or raw-source-supremum factor. For two different normalized left/reflected-right source vectors with the same geometry, the corresponding deformed cross pairing of their smoothed cut functions differs from the undeformed one by at most \(C|t|\sqrt{\beta V}\) times the product of the two exact separated norms. This follows by the same single-vector norm estimate and Cauchy–Schwarz. All assertions are for the true cut density.

## Signed-direction score estimate and marginal compensation

Denote the log of the full Wilson weight by \(W\), \(X\) the cut flow generator, and \(Y=XW\). The product quaternion derivative bound gives \(|X^2 W|\le C\beta V\) pointwise: each face only counts its participating edge velocities with square of their sum, each edge has bounded incidence, and \(X A_e=0\). Let \(Y_L,Y_R\) be the left and right contributions. For \(g=PG\), differentiate the finite left conditional normalization:
\[
 Xg=\operatorname{Cov}(G,Y_L\mid B).
\]
Since the flow only moves cut links, \(XG=0\). Condition on \(B,L\); the unused reflected right score has the same conditional variance as \(Y_L\), independently of the left and pure-cut terms in \(Y\). Thus
\[
 |Xg|^2\le E[|G|^2 Y^2\mid B],\qquad
 E[|G|^2Y^2]=-E[|G|^2 X^2 W]\le C\beta V\|G\|^2.
\]
These are the directional estimates on the original weight, not a transfer of an unsigned envelope to a signed observable. They extend to L² \(G\) by approximation; at a finite regulator the positive smooth conditional density has the needed active-coordinate derivatives.

Write \(\ell=X\log p\). Differentiating the full fiber marginal gives
\[
 X\ell=E[X^2W\mid B]+\operatorname{Var}(Y\mid B)\ge -C\beta V.
\]
The unitary generator is \(\mathcal D=X+\tfrac12\ell\). Integration by parts in the cut measure, using Haar preservation of the flow, gives the exact sign identity
\[
 \|\mathcal D g\|^2=\|Xg\|^2-\tfrac12 E[|g|^2 X\ell]
                           -\tfrac14 E[|g|^2\ell^2]
 \le C\beta V\|h\|^2.
\]
For complex \(g\), take real parts of the cross term; the same bound follows. One may perform the argument conditional on the inactive fibers. The Haar-preserving pullback is a strongly continuous unitary group (first for continuous functions by pointwise continuity in time and then by density), and conjugating by \(\sqrt p\) gives \(U_t\). Thus integrating the generator on \(g\) proves the finite comparison. The second assertion follows from the identity \(2(\|g\|^2-\operatorname{Re}\langle g,U_tg\rangle)=\|U_tg-g\|^2\). It is a quadratic finite autocorrelation loss, not a claimed quadratic bound for arbitrary cross pairings.

## Physical effect and remaining obstacle

In a bounded physical window of a three-dimensional cut, there can be order \(a^{-3}\) simultaneous active rotations. Directions of size \(O(a^2)\) per edge give \(V=O(a)\). Under logarithmic running, a bounded flow time has vanishing \(O(\sqrt{a\beta})\) relative norm error for the normalized smoothed source and \(O(a\beta)\) loss relative to the original reflected norm squared in the smoothed autocorrelation. This covers dense, coherent or covariantly adaptive deformations of the specified size without requiring a typical quiet window or a small count of edited links. It does **not** cover order-\(a\) changes of connection, an arbitrary actual neighboring rough Wilson slice, or nonlinear source changes through the entire blocking history.

For the original unsmoothed source the exact estimate is
\[
 \|U_t h-h\|\le 2\langle h,(1-Q)h\rangle^{1/2}
                      +C|t|\sqrt{\beta V}\,\|h\|.
\]
Alternatively one may restrict to \(1_{[\epsilon,1]}(Q)h\), paying the squared gradient factor \(\epsilon^{-1}\) through the polar inverse; the discarded low-\(Q\) norm must still be controlled. These are eigenvalues of the conditional regression, not physical excitation energies. The previous [balanced loss split](2026-12-02-actual-cut-regression-loss-spectral-split.md) pays the transition-difference term, not its signed interacting common-energy remainder. No smallness of that loss, nonvanishing of the smoothed fraction uniformly, high-to-low spectral transfer, or bound on the inverse trace moment is asserted. The result remains compatible with transverse Maxwell, log-soft spectra, and coherent rough curvature. It uses a true source-normalized norm instead of comparing ordinary thermal densities.

Independent internal review checked adaptive Haar invariance, unused reflected score, the marginal Hessian sign, unitary integration and scaling. The [275 compact-model checks](2026-12-02-verify-adaptive-cut-unitary.mjs) exercise the generator and finite autocorrelation formulas, not the Wilson continuum.
