# Shared-link isotropic Wilson dimer with an arbitrary articulation exterior

December 6, 2026 UTC · Track A D1 · original-period compact benchmark. The source cell is genuinely interacting: its two faces share a Wilson link. The exterior is arbitrary within the articulation condition, not assumed to have a gap or be thermally pure.

## Geometry and the actual marked transfer

Take the two open four-edge faces sharing one link, with both spatial and all temporal Wilson couplings isotropic at β. Attach any finite rooted spatial Wilson complex at one dimer vertex, with no shared edge and no face crossing the attachment. The exterior can have its own interacting faces, cycles and large size. All quotients are at gauge vertices other than the attachment, leaving one simultaneous root conjugation. In a spanning tree built by joining trees there, the Hilbert spaces of the two components tensor before that root projection. Their transfer operators tensor because original link and face factors are disjoint between them. The dimer's common link stays fully active *within* its factor. This uses the standard [maximal-tree gauge construction](https://arxiv.org/abs/hep-lat/0001028), not an independent-petal approximation.

Let A be the dimer transfer normalized to its top, before imposing the remaining root gauge symmetry. Let B be the corresponding exterior transfer, with any positive scalar normalization. Let C_u and D_u be their root representations. Denote
\[
 z_A(u)={\rm Tr}(C_u A^N),\quad z_B(u)={\rm Tr}(D_u B^N),\quad
 Z=\int z_A(u)z_B(u)\,du .
\]
For \(N\ge2\) the twisted traces are strictly positive: the rooted kernel before the common projection has a strictly positive continuous kernel, and the twisted diagonal integral computes the trace (or use the Hilbert–Schmidt product formula with two factors). Quotienting the internal gauge action computes its kernel by averaging positive original Wilson kernels along gauge fibers; on a spanning-tree Haar chart this is an ordinary integral kernel. Twists themselves are unitaries, not positive operators. No bound on the exterior transfer spectrum or on the distribution of its root twist is invoked.

The [fixed dimer chart](2026-12-06-isotropic-two-square-soft-cluster-parity.md) already gives the full rooted \(L^2(SU(2)^2)\) scaled kernel, before restriction to scalar color singlets. In the dimer face holonomies \(U,V\) the exact common one-link increment and independent three-link increments give variance matrix \(\begin{pmatrix}4&1\\1&4\end{pmatrix}\) per color; the shared increment has the same orientation in both rooted variables. The independent Gaussian normal modes have variances 3 and 5. The fixed magnetic half-weight on both faces gives Gaussian domination at each endpoint. Full rooted Hilbert–Schmidt convergence and the strictly positive simple limiting full-space vacuum imply uniform \(\|A-\Pi\|\le\rho<1\) and \(\|A\|_{\rm HS}^2\le D\) for all sufficiently large β, with rank-one conjugation-invariant vacuum \(\Pi\). In particular \(|z_A(u)-1|\le D\rho^{N-2}\) uniformly, including at the exterior's preferred twist. The thermal marks \(F_U=\beta(1-\Re U)\), \(F_V=\beta(1-\Re V)\) have uniform marked Hilbert–Schmidt norms \(\|F_i A\|_{\rm HS}\) by the existing weighted dimer chart. All these statements concern the fixed dimer alone.

## Source and long arc: uniform exterior cancellation

For \(0\le t\le N-2\), either face mark at each endpoint, and \(F,G\) the actual multiplication marks, the local two-point twisted trace is exactly
\[
 {\rm Tr}(C_u A^{N-t} F A^t G)
 = {\rm Tr}\{C_u A^{N-t-2}\,[A F A^t G A]\}.
\]
Indeed \(C_u\) commutes with A and the marks, and one blank factor can be moved cyclically. The bracket has trace norm bounded by \(\|A F\|_{\rm HS}\|G A\|_{\rm HS}\), since \(A^t\) is a contraction. Replacing the outer power by \(\Pi\) costs at most that bound times \(\rho^{N-t-2}\); the vacuum term equals \(\langle\psi,F A^t G\psi\rangle\) independently of u. For the single-mark mean use \(A F A\) with the \(N-2\) blank steps. The bound \(z_A(u)\ge1-D\rho^{N-2}\), for N above a fixed threshold, permits division after integration against the **true** positive spectator weight \(z_B(u)\). Thus the ambient, connected original-period covariance differs from the exact compact dimer vacuum covariance by \(O(\rho^{N-t-2})\) with constants independent of β, t and **all** permitted exterior graphs. This controls correlated exterior means at this articulation: it does not condition them out of the output or approximate their marginal by Haar.

There is a nonzero normalization test against replacing the dimer by independent squares. Apply the weighted kernel convergence to its individual thermally normalized face source vectors. The Gaussian vacuum variance and one-step rate of mode \(\zeta\in\{3,5\}\) are
\[
 v_\zeta=\sqrt{\zeta/(\zeta+4)},\qquad
 r_\zeta=(2+\zeta-\sqrt{\zeta(\zeta+4)})/2 .
\]
Thus the cross-face covariance per color of the coordinates at lattice delay t is \((v_5r_5^t-v_3r_3^t)/2\). The [Gaussian pairing identity](https://doi.org/10.1093/biomet/12.1-2.134) for the two squared face norms, with their actual factor 1/2 each, yields
\[
 \lim_{\beta,N\to\infty}\operatorname{Cov}_{N}(F_U(0),F_V(t))
 =\tfrac38(v_5r_5^t-v_3r_3^t)^2
\]
for fixed integer t, uniformly in the exterior along any such sequence. At t=0 the right side is positive (about 0.00308509), unlike independent squares. This is not a surviving response at positive *physical* delay.

## Transfer of the dimer's full marked soft-frequency estimate

A separate exact reduction transfers original-period soft mass without an exterior gap. For a joint-root-invariant self-adjoint local packet K of h time steps, the insertion is \(K\otimes B^h\). The two individual transfers and the physical projector commute. Choose the physical eigenbasis additionally diagonalizing both local and exterior factors; K does not change the exterior's eigenvalue, so the positive physical frequency written in this basis is the local eigenvalue difference in log units divided by a. Global accidental energy coincidences do not change the masked Hilbert–Schmidt sum. An exactly zero detuning is still excluded.

For the balanced spectral weight put \(b=N/2-h\). On local eigenspaces with projectors \(P_i,P_j\) and eigenvalues \(\lambda_i,\lambda_j\), after selecting the desired positive detunings the local twisted term is
\[
 (\lambda_i\lambda_j)^b\,{\rm Tr}(C_u Q_{ij}),\qquad Q_{ij}=P_i K P_j K P_i\ge0 .
\]
Indeed the exact root projector may be inserted once in the physical trace because the transfer and the insertions commute with it. The local spectral projections also commute with it. The spectator exponent is \(2b+2h=N\), so the remaining factor is precisely \(z_B(u)\), not a shorter-period heat trace. The selected positive-frequency sum is finite by the admitted trace/HS assumptions; positivity of the physical sum and \(|{\rm Tr}(C_u Q)|\le {\rm Tr}(Q)\) bound it by the corresponding *untwisted* local numerator divided by \(1-D\rho^{N-2}\). Only this numerator is estimated by dropping the twist. The physical Gauss projection and its denominator are not dropped.

In particular the [local dimer even/odd marked estimates](2026-12-06-isotropic-two-square-soft-cluster-parity.md) apply to that full rooted numerator. In that proof the HS chart is full-space, the exact face-interchange symmetry gives a single parity on each low Gaussian cluster before projection, and the compressed leading quadratic face mark is a scalar number term in each complete bidegree even before imposing Gauss. The polynomial cluster-dimension bound already counts the full rooted space. The high tail uses \(\|F A\|_{\rm HS}^2\). The derivation therefore supplies the same bounds for the unnormalized rooted numerator (at \(h=0\)), without assuming that the original parity argument automatically extends to unrelated temporal marks. At all sufficiently large N and β, for its established nonzero lattice detuning window \(0<|\log(\lambda_i/\lambda_j)|\le c\beta^{-6/100}\), the actual coupled graph has
\[
 S_N(F_U-F_V)\le C(2\beta^{-1/100})^{N-2},\qquad
 S_N(F_U)\le C\beta^{-1/3}+C(2\beta^{-1/100})^{N-2},
\]
with constants **independent of the exterior**, even if its states are light or its heat trace is extensive. If using the lower-energy original endpoint weight rather than the balanced one, a physical window \(\omega\le\delta\) costs \(e^{ab\delta}\). A bound on a window's mass with no rate as its width tends to zero cannot establish the inverse moment at fixed regulator.

## Limit and checks

The boundary factorization is through an articulation vertex with exact Gauss averaging. The dimer's nonzero coherent shared-link covariance falsifies an independent-square normalized reference even here. A spectator sharing a *link or face* with the source does not furnish a scalar positive function of one common twist; this proof does not address that interface or the broader lattice. Neither conditional microscopic bounds, the above thermal softness on a fixed source graph, nor Gaussian calibration proves the full normalized native stress response or mass gap.

Separate internal mathematical review checked the rooted kernel, weighted trace and original-period limits; [fixture](verify-isotropic-dimer-articulation.mjs) passed 40,402 finite sign, spectator, frequency, and Gaussian quadrature diagnostics, not a Wilson simulation. No publication, external peer review or production change.
