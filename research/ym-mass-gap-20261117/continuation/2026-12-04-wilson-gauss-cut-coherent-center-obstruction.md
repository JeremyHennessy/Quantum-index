# A coherent center-flux obstruction to a volume-free Gauss-cut bound

December 4, 2026 UTC · Track A / C–D1 · reviewed base `d7a40dd8b9e3cc7b81ae9c416a2e39498a9eefd1`. The last [actual Gauss cut](2026-12-04-wilson-gauss-cut-arbitrary-spatial-action.md) gives local mixed control for small temporal coupling even with arbitrary spatial action, but its pointwise global comparison pays the slice volume. The volume cost is real in a gauge-invariant extremum of the **actual temporal kernel**. With generalized spatial weights it can also produce a true slow neutral mode visible to a fixed plaquette; this second claim is a countercontrol, **not** a result for the standard Wilson spatial action.

## 1. Exact extensive cross ratio of the actual cut

Take even spatial periods at least six. Put \(I_e=1\) on all edges and define the central pattern in positive direction \(i\) by \(z_i(n)=(-1)^{\sum_{j<i}n_j}\). Even periods make this periodic, including the seam edges. For each \(i<j\), stepping in direction \(i\) flips the sign of \(z_j\), whereas stepping in \(j\) does not flip \(z_i\). Every oriented elementary flux of \(z\) is therefore \(-1\). Its gauge orbit is disjoint from that of \(I\) by the plaquette trace.

The actual Gauss kernel is separately gauge invariant in each slice and exactly invariant under simultaneous central multiplication \((x,y)\mapsto(zx,zy)\), because the two central signs cancel on every temporal plaquette. Write \(A=G_b(I,I)=G_b(z,z)\) and \(B=G_b(I,z)=G_b(z,I)\), both strictly positive for real \(b>0\). The verified uniform leading-square formula gives
\[
 D=\log(A/B)=\frac{N_p}{32}b^4+O(|V|b^6),\qquad
 \log\frac{G_b(I,I)G_b(z,z)}{G_b(I,z)G_b(z,I)}
   =\frac{N_p}{16}b^4+O(|V|b^6),
\]
with \(N_p=3|V|\). Indeed the square product \(\chi_1(x_p)\chi_1(y_p)\) is \(+4\) for matched patterns and \(-4\) for unmatched ones, and the leading coefficient is \(1/256\). The uniform remainder allows a universal strict small-\(b\) range on which \(D\ge c |V|b^4\). Thus the extensive cross-ratio loss cannot generally be removed by a pointwise estimate on the temporal kernel. Multiplicative endpoint weights cancel from this cross ratio exactly.

## 2. A fixed local neutral probe can see the slow mode under generalized weights

At a fixed spatial regulator choose a family of strictly positive smooth gauge-invariant spatial multipliers \(M_\epsilon\) so that \(M_\epsilon^2 dx\) has mass one and concentrates with equal weight at the two gauge orbits. Impose exact invariance under \(x\mapsto zx\). For example, average product link-group heat kernels over the gauge orbit of \(I\), then take the half-and-half average of that density and its central translate, and take the positive square root. This is an allowed generalized spatial action for testing the last report's arbitrary-\(M\) bounds, not the conventional positive Wilson plaquette weight.

The transfer \(M_\epsilon G_b M_\epsilon\) is unitarily equivalent to the integral operator with kernel \(G_b(x,y)\) on \(L^2(M_\epsilon^2 dx)\). By separate gauge invariance and uniform continuity at fixed regulator, for two small disjoint neighborhoods \(U_\pm\) exchanged by \(z\), this operator is approximated in Hilbert–Schmidt norm by the step operator with values \(A\) on the two like blocks, \(B\) on the two unlike blocks, and zero otherwise. For each prescribed uniform error on the four blocks, choose sufficiently narrow neighborhoods and put sufficiently little mass outside; the compact kernel has a finite sup norm. This establishes convergence without identifying different \(L^2\) spaces. If \(w\) is the common neighborhood mass, the normalized even and odd vectors are \((1_{U_+}\pm1_{U_-})/\sqrt{2w}\), with eigenvalues \(w(A+B)\) and \(w(A-B)\), respectively.

The positive true vacuum is even. For \(D\) large, both step eigenvalues are of order \(A\) and are isolated from zero **within their own center symmetry sectors**, so Hilbert–Schmidt approximation controls each normalized eigenvector independently, without requiring an eigenvector estimate divided by the small even/odd splitting. These are physical Gauss-invariant states. The ratio converges to \((A-B)/(A+B)=\tanh(D/2)\); for each finite regulator make the approximation sufficiently accurate relative to \(A e^{-D}\). The resulting strictly positive-weight transfer has an odd neutral excitation with
\[
 1-\lambda_-/\lambda_+\le C e^{-c|V|b^4}
\]
when \(|V|b^4\) is large, and the vacuum-relative lattice energy is of the same upper order. No convergence of a single fixed action across volumes is required for this countercontrol.

Take a single fixed plaquette character \(F(x)=\chi_1(x_{p_0})\), odd under \(z\); its two orbit values are \(+2,-2\). For narrow neighborhoods, its even/odd step matrix element approaches 2, and by the sectorwise eigenvector comparison the true normalized absolute overlap can be kept at least 1. Thus this is not a hidden mode invisible to bounded local gauge-invariant probes. The corresponding vacuum time covariance has a positive contribution from the odd mode with a decay rate as small as stated. No finite-temperature or original physically normalized continuum stress inference follows.

## 3. What this rules out

A local, bounded-support mixed derivative of the cut can be small while coherent changes on all spatial plaquettes have extensive impact, and arbitrary spatial weighting can make the resulting collective mode real. The standard Wilson spatial law has not been shown to supply those coherent sectors with competitive probability. In fact setting the standard spatial coupling to zero lies in the [ordinary strong-coupling theorem](2026-12-04-wilson-strong-coupling-neutral-time-cut.md), with a volume-uniform vacuum transfer bound despite this same extensive pointwise cross ratio. The next distinct task is an original-law, source-weighted bound on coherent sectors, not pointwise optimization or treating the arbitrary-\(M\) countercontrol as evidence of physical gaplessness.

Independent internal review checked the periodic flux, cross-ratio factors, two-orbit approximation, sectorwise convergence and the distinction from the standard spatial action. [Fixture](verify-wilson-gauss-cut-coherent-center-obstruction.mjs) passed 25,566 exact flux and two-state assertions. No external review, interacting weak-coupling infrared upper, or mass-gap claim.
