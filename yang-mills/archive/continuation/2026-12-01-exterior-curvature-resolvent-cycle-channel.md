# Exterior-predicted curvature and the undamped cycle channel of a Wilson layer

This sharpens the [growing-layer Gaussian comparison](2026-12-01-growing-layer-curvature-gaussian-comparison.md). Its retained mean can be written in terms of a *local* exterior-predicted plaquette. The comparator damps graph-gradient components but leaves all transverse circulations unchanged. This isolates a concrete part that a scale recurrence must track.

Use that note's frozen layer, transported connectors, good event, pin matrix \(A=\operatorname{diag}(\alpha_i)\), and oriented graph gradient \(\nabla\). Write \(L=A+\nabla^*\nabla\), \(h=\nabla d+\kappa\). Shifting the Gaussian reference variable by \(d\), its mean face mismatch becomes
\[
m= \mathcal R h,\qquad
\mathcal R=I-\nabla L^{-1}\nabla^*
          =(I+\nabla A^{-1}\nabla^*)^{-1}.
\]
The last equality is verified by multiplication, since \(A\) is strictly positive on the good event. It also shows \(0<\mathcal R\le I\) in edge-space quadratic form. The entrywise \(\mathcal R\) bound is \(C(4/5)^{d(e,f)}\) with an adjusted constant, from the pinned vertex resolvent and neighboring endpoints; hence its absolute row sums are bounded uniformly in w on the planar grid. This is stronger than an \(\ell^2\) bound for the purpose of taking true-law local moments with random coefficients. A finite check in 128 differently pinned four-edge squares verified the two inverses and the circulation identity below, with maximum difference \(4.45\cdot10^{-16}\).

## Define a local exterior curvature and use the actual moments

Set the two links of a joint face to their unit external pin directions \(n_i=A_i/|A_i|\), \(n_j=A_j/|A_j|\), retaining its actual transverse connectors. Define \(P_e^\star=n_i\bar b_e n_j^{-1}\bar a_e^{-1}\), in the same framed coordinates used for the comparator, and \(h_e^\star=\sqrt\beta\,\log P_e^\star\) in the principal imaginary quaternion chart. Choose any measurable principal-axis value at \(-1\); only the norm bound off the good event is used. If an external staple sum vanishes use any reference unit direction for that degeneracy. In the original coordinates this is a replacement by **two local exterior staple directions**, followed by conjugation to the retained tree frame. The magnitude is gauge invariant; the vector orientations across faces are in the common frame and cannot be independently replaced.

On true sampled fields the chord of \(P_e^\star\) is at most the chord of the original plaquette plus the two replacement link chords, by a quaternion product telescope:
\[
|1-P_e^\star|\le |1-U_e^{\rm face}|+|n_i-Q_i|+|n_j-Q_j|.
\]
The latter two have every fixed moment \(O(\beta^{-1/2})\) uniformly in w. In fact each pin is the sum of between two and six locally aligned unit staples; when a sum is close to its aligned configuration the normalized direction error is at most a constant times the sum of their chord errors. If it is not close (including degeneracy), the same inequality follows after enlarging the constant since the total neighboring chord cost is already bounded below by a positive constant. The [true Wilson tails](2026-12-01-vacuum-chessboard-latent-failures.md) then give this bound without a good event across the whole layer. Quaternion principal angle is bounded by a constant times the chord. Thus \(\|h_e^\star\|_p\le C_p\) for each fixed p, uniformly over the layer sizes here. There is no factor of tree length in this **magnitude** estimate.

On the good event the first-order face expansion gives
\[
h_e^\star=h_e+O(D_0^2/\sqrt\beta)
\]
uniformly, using the same frame convention for tail and head closures. Here \(D_0=O_K(w\sqrt{\log\beta})\) from the previous proof. The edge resolvent row bound propagates this error without multiplying it by volume. With \(m_e^\star=(\mathcal R h^\star)_e\), its \(L^p\) norm on the good event is bounded uniformly in w by the deterministic summable row majorant and the true single-edge moments. So the predicted conditional face energy \(\tfrac32 r_e+\tfrac12|m_e^\star|^2\) has bounded moments (extend the predictor by zero on failed charts). On the good event the change from using m to \(m^\star\) is \(O(D_0^3/\sqrt\beta)\); combine it with the earlier conditional approximation. On failed charts, the actual conditional mark has bounded fourth moment by Jensen and the actual plaquette tails, so the new prediction's annealed \(L^2\) error from that event is bounded by a constant times its probability to the power \(1/4\). All of these are actual-law estimates for a microscopic \(\beta\)-scaled source, not estimates for its correlation after a divergent physical rescaling.

## The cycle terms are not heat-damped by the pins

If c is an oriented cycle vector, \(\nabla^*c=0\). The comparator therefore has the exact relation
\[
c^\top m=c^\top h=c^\top\kappa.
\]
The pin-derived vertex gradient drops out. The residual circulation is the mismatch of the framed tail and head closure logarithms, evaluated in the same gauge comparison used in that layer. In a tree there are no cycles, but a filled square layer has a genuine undamped cycle space. For a true logarithmic shape measurement, the preceding Taylor errors and the bounds on exterior mismatch remain; the linear identity is not an exact multiplication statement for noncommuting holonomies across arbitrary long layers.

**Next test.** Use a specified gauge-invariant circulation across one or more longitudinal layers, with the same covariant transport conventions at shared end planes, to see whether these exterior mismatch terms telescope with a summable error. Arbitrarily replacing the framed difference by an ordinary gradient would lose the cycle channel. Neither its persistence within one comparator nor the magnitude estimates give a separated temporal rate, a multiscale physical normalization or a mass-gap conclusion.
