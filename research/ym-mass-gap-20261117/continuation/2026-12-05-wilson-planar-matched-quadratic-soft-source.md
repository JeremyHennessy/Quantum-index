# The matched spatial–temporal quadratic source suppresses soft planar Wilson weight

December 5, 2026 UTC · Track A / D1. Instead of trying to extend the [two-row uniform scalar ratio](2026-12-05-wilson-coupled-row-periodic-seam-covariance.md) to many contiguous rows, compare the actual overlap of two different sources with the modes that become soft on a wide sheet. The uniform thermal magnetic source sees them, but a specific signed, endpoint-symmetric spatial–temporal source has four additional powers of energy in **spectral weight**. This is a quantitative source-suppression test in the original compact vacuum on a growing planar patch, not an estimate for the complete four-dimensional stress trace.

## Exact compact source and clock

Use a fully active open \(b\times b\) spatial square of SU(2) faces within the genuine Wilson lattice geometry, with all admitted temporal faces active at the same β; take the vacuum in the time direction. The normalized one-step kinetic convolution Cβ comes from product link increments; the site sandwich \(A_\beta=M_\beta C_\beta M_\beta\) is the positive scalar physical time transfer used in the [time-slice construction](2026-12-05-wilson-time-slice-thermal-source-uniform-covariance.md). Let \(\Lambda_\beta\) be its actual top eigenvalue, \(P_\beta=A_\beta/\Lambda_\beta\) and \(\phi_\beta\) the positive unit ground state. The two sources share the original window and coupling:
- \(F_\beta=\sum_p\beta(1-W(p))\), multiplication by the uniform thermal sum of spatial plaquette deficits.
- \(D_\beta\), the exact kernel \(A_\beta\) marked before private integration by \(\sum_e\beta(1-W(g_e))\), one term for every raw temporal plaquette across this step, with \(g_e\) the original site-to-site link increment in temporal gauge. Reversal preserves the mark and yields a symmetric kernel.
- Compare \(M_\beta^{\rm src}=F_\beta/b\) and
\[
 Q_\beta=\frac{D_\beta-\tfrac12(F_\beta A_\beta+A_\beta F_\beta)}{b\Lambda_\beta}.
\]
This averages the original spatial marks at the two endpoint slices of the single marked temporal step. This source is not a commutator claim, a projected exterior observable or the literal full native stress trace.

For either operator S take \(u_{S,\beta}=(I-|\phi_\beta\rangle\langle\phi_\beta|)S\phi_\beta\). For a nonnegative smooth compactly supported \(g\) on (0,∞), test the actual vacuum spectral weight
\[
 W_{S,\beta}(g)=\langle u_{S,\beta},g(b[-\log P_\beta])u_{S,\beta}\rangle .
\]
Define g to be zero on the kernel of \(P_\beta\) (infinite energy). This uses the physical time transfer in lattice units and a mesoscopic energy clock b; it does not equate a spatial/electric auxiliary mode with physical energy.

## Temporal conditioning and exact Gaussian cancellation

The [rectangular Wilson benchmark](2026-12-01-rectangular-wilson-patch-spectrum.md) gives per-color Gaussian face covariance of kinetic increments \(C=4I-\mathrm{Adj}\), the face-edge incidence \(B B^*\). In the exact Gaussian one-step conditional law the raw standard Gaussian edge vector \(\xi\) is conditioned on \(B\xi=y-x\). The mean is \(B^*C^{-1}(y-x)\) and covariance is the projection onto ker B. The temporal sum mark is therefore
\[
 \mathbb E\!\left[\tfrac12\sum_e|\xi_e|^2\mid x,y\right]
 =\tfrac12(y-x)^T(C^{-1}\otimes I_3)(y-x)+\tfrac32\dim\ker B,
\]
where the rank is for one color. The constant term contributes only to the vacuum when paired with \(A_G\) and disappears from the centered source. Relative color rotations and shared edges were not dropped from C.

For one real mode of eigenvalue \(\kappa\), write \(\omega=\operatorname{arcosh}(1+\kappa/2)\), \(r=e^{-\omega}\), \(v=\sqrt{\kappa/(\kappa+4)}\). The ground-transformed step has jointly centered variables x,y of variance v and correlation r, and the normalized second Hermite state is \(h_2(y)=(y^2/v-1)/\sqrt2\); see [Hermite diagonalization](https://dlmf.nist.gov/18.18.E28). Its energy is \(2\omega\). The magnetic squared-variable matrix element is \(v/\sqrt2\). Wick's identity gives for the temporal quadratic mark the value \(v(1-r)^2/(\kappa\sqrt2)=vr/\sqrt2\), since \(\kappa=(1-r)^2/r\). The two spatial endpoint marks averaged through the transfer instead give \(v(1+r^2)/(2\sqrt2)\). Thus for the signed source their difference is exactly
\[
 -\,\frac{v(1-r)^2}{2\sqrt2\,b}.
\]
Both spatial and Gaussian conditional temporal marks are diagonal quadratic forms in the face-mode coordinates. With the vacuum subtracted, the source lies only in one-mode second chaos, with the three color components contributing their combined squared norm equivalently in the single invariant color sum. In particular the cancellation is not inferred from reflection parity. The exact low-energy ratio of signed to magnetic spectral weight at each mode is \((1-r)^4/4\), with four extra powers in the soft energy.

## Port the marked operators to the actual compact theory

Stay in the deliberately slow joint regime \(b\to\infty,\ b\le(\log\beta)^{1/3}\); there is no attempt to optimize the planar width exponent. Fix the spatial tree at each slice (all verticals and bottom horizontal row). Converting the horizontal chords to successive faces column by column preserves product Haar and gives reconstruction words of length \(O(b)\). Conditional on tree increments the desired chord values determine private increments by Haar translations, as in the [coupled-row construction](2026-12-05-wilson-coupled-row-periodic-seam-covariance.md). Use cap \(R=\beta^{1/24}\) on scaled endpoint face logs and tree increments. Each scaled private log differs from its oriented linear expression by \(O(b^2 R^2/\sqrt\beta)\) and both are \(O(bR)\). The comparison of all kinetic and spatial factors thus gives relative pointwise errors \(O(\mathrm{poly}(b)(R^3/\sqrt\beta+R^4/\beta))\) against the unmarked Gaussian kernel on the cap, including the normalized Gaussian/Haar changes. For the temporal marked kernel this is multiplied by at most \(\mathrm{poly}(b)R^2\); the compact thermal mark itself differs from its Gaussian quadratic value by \(O(\mathrm{poly}(b)(R^3/\sqrt\beta+R^4/\beta))\) there. The same argument applies to the spatial marked kernels \(F_\beta A_\beta\) and \(A_\beta F_\beta\). Consequently all four capped embedded operator differences are bounded by \(O(\beta^{-1/4})\Lambda_G\) in norm, by positive-kernel domination. For the Gaussian temporal kernel in this argument one may integrate the tree polynomial with the bare Gaussian product under the same cutoff, then restore the full conditional mean above.

The discarded endpoint and tree caps cost \(C^{b^2}\mathrm{poly}(\beta,b)e^{-cR^2}\) in Hilbert–Schmidt norm, also for the marked kernels. This follows from the spatial half-weights giving the Gaussian endpoint envelope, the private link densities' supremum canceled by the two endpoint Haar half-densities, and normalized Gaussian or compact tail of the tree increments. The compact marks are bounded by \(O(\beta b^2)\), and the Gaussian marks are fixed-degree polynomials of endpoints and tree increments, with polynomial-in-b coefficients, so these insertions are paid by the same tails with adjusted constants. The Gaussian top eigenvalue is at least \(c^{b^2}\), and the marked Gaussian operator norms after dividing by it are at most \(C^{b^2}\mathrm{poly}(b)\) by the Gaussian envelope with these polynomial weights. This is \(\beta^{o(1)}\) here. The Gaussian gap of the scalar transfer is of order \(1/b\); hence the compact and Gaussian normalized top vectors differ by \(O(b\beta^{-1/4})\) in the common embedding. For the direct multiplier \(F_\beta\) use the ground equation and compare \(F_\beta A_\beta\) rather than use its pointwise sup norm. It follows that both centered actual source vectors differ from their Gaussian counterparts by \(O(\beta^{-c_0})\) for some fixed \(c_0>0\) throughout this slow-growth regime.

For the weighted spectral test use the function \(g_b(x)=g(-b\log(1-x/b))\) on \(x<b\), extended by zero at and beyond b, so \(g(b[-\log P])=g_b(b(I-P))\). For b sufficiently large these \(g_b\) have common compact support and bounded derivatives through order three. Fourier representation and Duhamel's formula for self-adjoint exponentials give a norm error \(O_g(b\|P_\beta-P_G\|)\), without needing to separate overlapping many-mode eigenvalues. This and the source-vector comparison pay errors \(o(b^{-8})\) in either W. No comparison of path measures across unbounded times is used.

## Explicit soft limits for the two sources

The Dirichlet face labels are \(p,q=1,\ldots,b\), with
\[
 \kappa_{pq}=4-2\cos\frac{\pi p}{b+1}-2\cos\frac{\pi q}{b+1},\qquad
 \alpha_{pq}=\pi^2(p^2+q^2).
\]
For each fixed pair, \(b^2\kappa_{pq}\to\alpha_{pq}\) and \(2b\omega_{pq}\to2\sqrt{\alpha_{pq}}\). On a fixed support of g only bounded indices contribute uniformly (use \(\kappa_{pq}\ge c(p^2+q^2)/b^2\)). Squaring the matrix elements, summing the three colors and using the true compact comparison gives
\[
 \begin{aligned}
 b^4 W_{M^{\rm src},\beta}(g)
   &\longrightarrow \sum_{p,q\ge1}\frac{3\alpha_{pq}}8\,g(2\sqrt{\alpha_{pq}}),\\
 b^8 W_{Q,\beta}(g)
   &\longrightarrow \sum_{p,q\ge1}\frac{3\alpha_{pq}^3}{32}\,g(2\sqrt{\alpha_{pq}}).
 \end{aligned}
\]
Thus a test supported around the first planar soft level gives positive coefficients on both scales: subtraction suppresses but does not remove the mode. The Gaussian comparator has precisely the same cancellation, so it is not proof of mass generation. This is a growing planar, vacuum and mesoscopic result, not an original-period finite-temperature estimate for this signed source, fixed physical spatial separation, a native stress-trace bound, or closure of its inverse moment. Distinguish this one-step matched quadratic source from the previously studied [weak-magnetic two-step quartic packet](2026-12-05-wilson-even-three-face-bohr-uniform-packet.md).

Separate internal mathematical review verified the exact source mark, Gaussian matrix elements, collective scaling and compact comparison. [Diagnostic fixture](verify-wilson-planar-matched-quadratic-soft-source.mjs): 1,800 fourth-degree Gaussian quadratures, 972 mode meshes, 1,944 weight-scale checks and 972 energy-clock checks. The fixtures are numerical corroboration, not peer review.
