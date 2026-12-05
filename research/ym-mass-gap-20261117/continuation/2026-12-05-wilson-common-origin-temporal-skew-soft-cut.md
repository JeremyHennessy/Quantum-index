# An actual color-sensitive temporal skew pair at a Wilson midpoint

December 5, 2026 UTC. Base 43d154f9923e2d16f57999f1a5e89d74cfde89aa. Research only. The [repeated temporal deficit bound](2026-12-05-wilson-repeated-temporal-mark-multipliers.md) treats central link weights. Here the mark is not a product of the individual scalar deficits. It is one literal common-origin, same-step two-face color contraction on the original finite SU(2) Wilson page.

## Exact marked transfer

At a vertex x take two distinct outward spatial links e,f, with both temporal plaquette holonomies oriented from the same time slice and based at x. In the native one-step integration, pull the later spatial links back by the intervening temporal links, \( \widetilde V_e=g_x V_e g_y^{-1}\) when e goes from x to y. Then each temporal face at x is \(G_e=U_e\widetilde V_e^{-1}\), similarly \(G_f\). The literal insertion is
\[
\beta\,\operatorname{Im}G_e\cdot\operatorname{Im}G_f .
\]
It depends on a color angle, not just the two real parts; for instance \(G_e=(3+4\mathbf i)/5\) and \(G_f=(3+4\mathbf i)/5\) or \((3+4\mathbf j)/5\) have identical individual deficits but different dot products. This does not claim nonidentifiability from every other surrounding loop.

Let \(X_{e,a}\) be the unit left-output quaternion field in the \(a\)th imaginary direction, acting on the outward variable. The derivative of its temporal factor \(k_\beta(G)=e^{-\beta(1-\operatorname{Re}G)}\) is \(-\beta\operatorname{Im}_a(G)k_\beta(G)\). It does not act on the spatial endpoint multiplier. Distinct link derivatives act on distinct kinetic factors, so with
\[
D=\beta^{-1}\sum_{a=1}^3 X_{e,a}X_{f,a}
\]
the marked convolution is **exactly** \(D C\) before the original gauge integral. The signs cancel because the two faces have consistent orientation. The shared-origin contraction is invariant under the simultaneous gauge rotation at x; other endpoint rotations are right actions and commute. Thus D commutes with the gauge average Π and with C. On every fixed link-type block it is self-adjoint, since the factors are commuting skew-adjoint fields on distinct links, and the smooth kinetic convolution prices its unbounded spectral domain. With the original \(R=C^{1/2}\Pi M\), the exact marked step is \(R^*D R/\Lambda\); no temporal gauge variables or endpoint Wilson weights have been dropped. The cutoff Q will typically **not** commute with D.

## Two extra labels suffice for the proper-subset cut

Let Q be the product of the actual separated compatible soft proper-subset cutoffs. If the chosen subset at x includes both links or neither, D is scalar under that partial rotation. If it includes exactly one, \(D\) is a component of an adjoint tensor operator, because only one left generator rotates in the contracted sum. Equivariance of the resulting operator family implies \(V_n\otimes V_2\) selection for the partial highest weight at x. The change of label is at most two. A marked star at an opposite endpoint acts only by right rotation on the present outgoing coordinates, so it causes no extra charge shift in D. The argument is on the full link space; central Q and the full gauge invariance of D then allow restriction to the physical Hilbert space. Choose the enlarged projection \(Q^+\) by raising the relevant cutoff by two at the active star, when it remains qualified. Then \(QD=QD Q^+\), \(DQ=Q^+ DQ\) on the common domain. With P=I−Q we have
\[
D-PDP=QD Q^++(Q^+-Q)DQ .
\]

## Same-period normalized norm without a bare coupling prefactor

Write \(W=\sum_{i=e,f}n_i(n_i+2)/(\beta+n_i+1)\). It is scalar per edge block and commutes with D and both partial projectors. The ordinary Hilbert-space Cauchy–Schwarz estimate for the vector of generators gives
\[
\|D|_{n_e,n_f}\|\le \beta^{-1}\sqrt{n_e(n_e+2)n_f(n_f+2)}\le C(1+W)^2 .
\]
For the last inequality split each n_i at β. For n_i≤β, \(n_i(n_i+2)/\beta\le3W_i\); for n_i≥β, \(W_i\ge n_i/2\) and \(\beta\ge1\) controls the square-root factor divided by \(\sqrt\beta\) by \(C(1+W_i)\).

Let \(Z=\operatorname{Tr}(T/\Lambda)^N\), \(z=Z^{1/N}\) and \(u_J=\|J R/\sqrt\Lambda\|_{2N}/Z^{1/(2N)}\) for a projection J. At W≤H, use the exact banded defect formula and two Schatten half-norms, to pay \(C(1+H)^2 u_Q u_{Q^+}\) relative to z. The difference projector \(Q^+-Q\) costs no more than \(Q^+\) in its half-norm. At W>H use the scalar envelope \(G=(1+W)1_{\{W>H\}}\); \(D1_{\{W>H\}}=G B G\) with B bounded. This factorization commutes G, not B, through projectors. In each term of the defect \(\|GJ R\|_{2N}^2\) is dominated by \(\|R^*G^2R\|_N\) because J commutes with G. By the [actual coefficient comparison](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md), strengthen just the two indicated kinetic links; the true \(T_+\) obeys \(R^*G^2R\le C e^{-cH}T_+\) in form order. Its positive kernel is bounded pointwise by T, which bounds its actual integer \(S_N\) norm by that of T at the original period. This does not assert \(T_+\le T\) as operators. Therefore the high defect after normalization costs \(Ce^{-cH}\).

For \(v=u_Q u_{Q^+}>0\), optimize H at \(c^{-1}\log(1/v)\); the original normalized signed one-step defect is at most \(C v[1+\log(1/v)]^2\), and is zero if \(v=0\) by the same estimate. Both half-norms have the [actual geometric exponential bound](manuscript-partial-color/BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md) when the enlarged cutoff and spacetime geometry qualify. This result does not replace gauge-covariant connector paths between different origins, include a general time-spanning cut, or prove that the literal native trace has this component. It handles a concrete obstruction to scalar-only methods by an actual noncentral kinetic insertion. The color frame is not erased before the estimate. Full physical normalization, exterior means and the residual absolute low-frequency stress weight are still unproved; D1 and the mass gap remain open. The operator sign, old Ward and Maxwell controls remain in force. No claim of novelty or external peer review.

**Verification:** separate internal referee audited the native gauge integral, orientation, block domains, shift and original-period estimates. [Fixtures](verify-wilson-common-origin-temporal-skew.mjs) ran 69,823 exact checks of the local quaternion identities, cutoff algebra, and the elementary orientation control. No continuum verification.
