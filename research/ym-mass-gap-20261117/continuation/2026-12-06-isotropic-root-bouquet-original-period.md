# Isotropic Wilson square bouquet: retained common Gauss projection and a spectator-independent source bound

December 6, 2026 UTC · Track A D1. This is an actual compact isotropic Wilson benchmark with arbitrarily many edge-disjoint four-edge cells rooted at a common vertex. Their simultaneous Gauss projection is kept, including nonradial neutral pairs. It is not a growing hypercubic lattice.

## Exact rooted transfer

The finite spatial graph is a bouquet of M four-edge cycles sharing only one vertex. Give every spatial face and temporal plaquette the same coupling β. Hold no root holonomy fixed in the result. Orient each cycle from the common root. Quotient the three internal vertex gauge actions on each petal by fixing three tree edges. The remaining \(g_1,\ldots,g_M\in SU(2)\) are independent Haar coordinates before the single remaining root gauge action, which conjugates them simultaneously. The tree coordinate change is Haar preserving (each conditioned change is group translation). This is the usual rooted-loop reduction, e.g. [Ligterink–Walet–Bishop, maximal-tree construction](https://arxiv.org/abs/hep-lat/0001028); its generic kinetic action need not factor.

The kinetic action here factors exactly. The unprojected one-step lattice link law uses independent central \(k_\beta\) increments. For fixed initial links the new rooted holonomy is old holonomy times four transported increments; each transport conjugates by a deterministic old-link prefix or suffix, and inversions for reversed edges preserve the central symmetric law. Thus the conditional holonomy increment has law \(k_\beta^{*4}\), independently across edge-disjoint petals. The spatial magnetic factors also depend on one petal each. With the two magnetic half-weights included and the single-petal operator normalized by its vacuum eigenvalue, the transfer before the root projection is
\[
 A_M=A^{\otimes M},\quad A=\{M_\beta (k_\beta^{*4}*)M_\beta\}/\|M_\beta(k_\beta^{*4}*)M_\beta\|,\quad
 M_\beta(g)=e^{-\beta(1-\Re g)/2}.
\]
The physical projection is \(P_M=\int C_u^{\otimes M}\,du\), with \(C_u\) conjugation by \(u\) on a single loop. It commutes with \(A_M\); \(P_M\) is not a product of separate radial projections. On the original N-period page,
\[
 Z_{M,N}={\rm Tr}(P_M A_M^N)=\int z_N(u)^Mdu,\qquad
 z_N(u)={\rm Tr}(C_u A^N)>0 .
\]
The last inequality uses the strictly positive continuous integral kernel on the twisted diagonal (for \(N\ge2\) one can also express the trace by Hilbert–Schmidt products); it is not positivity of the unitary \(C_u\). Without the Haar integral the Gauss law and both periodic weights would change.

## One-petal full angular estimate, not merely a radial bound

The [exact isotropic one-square Hilbert–Schmidt limit](2026-12-01-isotropic-wilson-single-plaquette-spectrum.md) holds on the complete holonomy \(L^2(SU(2))\): the rescaled kernel is dominated by a fixed Gaussian envelope and converges in Hilbert–Schmidt norm after extension by zero. Its limiting Mehler transfer has eigenvalue ratios \(\rho_0^d\) on total oscillator degree \(d\), with \(\rho_0=3-2\sqrt{2}\). The degree-one eigenspace is not radial. Thus for all sufficiently large β, with \(\Pi=|\psi\rangle\langle\psi|\) the unique positive central vacuum projector, there are fixed \(0<\rho<1,D<\infty\), independent of β and M, such that
\[
 \|A-\Pi\|\le\rho,\qquad {\rm Tr}(A^2)\le D.
\]
Consequently \(|z_N(u)-1|\le D\rho^{N-2}\) uniformly in u, because the vacuum is conjugation invariant. No uniform microscopic Gaussian relative-error estimate on the M-petal law is used.

## Antipodal signed packets at the original period

Take a bounded real h-step rooted-holonomy path mark supported on s petals, invariant under joint root conjugation and symmetric under time reflection including the magnetic half-weights. The whole signed mark has sup norm \(F_*\). Place the common temporal closing twist in a blank arc. When rooting paths in the original variables across times, include actual root temporal transport; on the open marked arcs it is identity in temporal gauge. Arbitrary individual-link or extra wrapping marks are not covered. Insertion \(K\) on the s source petals is self-adjoint and has \(\|K\|\le F_*\) by pointwise absolute kernel domination by \(F_* A_s^h\) (for \(h=0\) it is multiplication). Its tensor factor on spectators is their actual \(A^{h}\). Here \(A_s=A^{\otimes s}\).

Put \(b=N/2-h\ge2\), \(\Pi_s=\Pi^{\otimes s}\), \(R=A_s^b-\Pi_s\), and \(\bar K=K-\langle\psi^{\otimes s},K\psi^{\otimes s}\rangle A_s^h\). Then \(\Pi_s\bar K\Pi_s=0\) and \(\|\bar K\|\le2 F_*\). Define \(q_b=(1+D\rho^{b-2})^s-1\). Since the product nonvacuum maximum is at most \(\rho\), \(\|R\|\le\rho^b\); tensor trace factorization gives \(\|R\|_1\le q_b\). Expand the local twisted trace
\[
 L(u)={\rm Tr}\!\left(C_u^{\otimes s}(\Pi_s+R)\bar K(\Pi_s+R)\bar K\right).
\]
The vacuum–vacuum term vanishes. Each single-\(R\) term is at most \(\rho^b\|\bar K\|^2\) in absolute value by rank-one trace and unitary norm. The double-\(R\) term is at most \(q_b\rho^b\|\bar K\|^2\) by the trace ideal inequality. These estimates are not entrywise positivity assertions for signed sources.

The original-period second moment of the vacuum-centered pair is \(\int L(u) z_N(u)^{M-s}du/Z_{M,N}\). The unmarked factors are independent *at fixed u*, not in the projected physical law. Their strictly positive product cancels against the lower bound on the denominator, with no cost growing in M. The actual connected covariance \(\mathcal C_N\) subtracts the square of the original-period mean of the vacuum-centered source, so for \(D\rho^{N-2}<1\),
\[
 0\le\mathcal C_N\le
 \frac{4F_*^2(2+q_b)\rho^b}{(1-D\rho^{N-2})^s}.
\]
Nonnegativity follows from the *physical* self-adjoint antipodal trace, not the twisted integrand. This pays the common retained Gauss variable and all unmarked units without assuming a nearly pure global Gibbs state.

For physical \(E_i=-(\log\lambda_i)/a\) and \(0<E_j-E_i\le\delta\), the original weight with lower endpoint \(\lambda_i^{N-2h}|K_{C,ij}|^2/Z_{M,N}\) is at most \(e^{ab\delta}\) times the corresponding positive antipodal summand. Thus the original-period all-common-energy soft mass obeys this bound times \(e^{ab\delta}\), and its inverse-fifth integral restricted to \(\epsilon\le\omega\le\delta\) costs at most a further \(\epsilon^{-5}\). At fixed physical period \(aN\) and \(h/N\le\alpha<1/2\), polynomially growing \(F_*,s\) permit \(\epsilon=e^{-\kappa N}\) for \(5\kappa<(1/2-\alpha)|\log\rho|\). Neither the untruncated tiny tail nor the desired inverse moment follows.

## Nonradial gauge-invariant calibration

For two petals the local multiplication \(F_\beta=\beta\,\Im(g_1)\cdot\Im(g_2)\) (unit quaternion vector parts) is a genuine diagonal-root singlet, but is not invariant under independent conjugation at those two petals. Inversion in one petal, a symmetry of the kernel and ground measure, makes its vacuum mean zero. Weighted Hilbert–Schmidt convergence for each factor gives the norm convergence of the applied vacuum vector to \((x_1\cdot x_2)\psi_\infty^{\otimes2}\): \(\sqrt\beta|\Im(g)|\le |x|\) in rescaled coordinates and pointwise \(\sqrt\beta\Im(g)\to x\). The limiting vector couples a degree-one excitation from each petal into a neutral state and has squared norm \(3/2\), because each coordinate vacuum variance is \(1/\sqrt2\). Its normalized vacuum covariance at fixed lattice delay \(t\) tends to \((3/2)\rho_0^{2t}\). A product of radial projections would erase this source even at the origin. This is a normalization and neutral-sector check, not infrared survival at fixed physical delay.

## Boundary and verification

It is the full single-petal angular spectral gap and positivity of the spectator twisted kernel that replace the small blocked magnetic oscillation on this geometry. Neither follows from Ward estimates, massless Maxwell or a neutral-state count. The proof exploits exact petal factorization before the shared root gauge integral; it cannot be iterated across shared links or used for native connected four-dimensional curvature. Arbitrarily large root valence is not a cubic embedding. The scope also does not price a source whose support grows faster than the paid local trace factors, classify the complete native stress trace, prove a summable infrared moment, or imply a continuum theorem.

Independent internal mathematical review checked the twist, tensor split, positivity, local support, centering, trace and spectral weights. [Executable fixture](verify-isotropic-root-bouquet-original-period.mjs) ran 11,960 finite trace, signed twist, spectator, frequency, and Gaussian calibration checks. The checks are diagnostics and not data from a Wilson simulation or external peer review.
