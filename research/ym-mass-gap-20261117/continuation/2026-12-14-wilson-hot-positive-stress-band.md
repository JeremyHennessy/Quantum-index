# Actual compact Wilson signed stress has positive Bohr weight inside a shrinking hot band

December 14, 2026 UTC · Track A C/D1 · exact base 71e497fc12bb2ed980280db8e2c3a5901015f3e8. Ordered time-refined compact SU(2), full periodic physical Gauss Hilbert space, cubic spatial side \(4\mid L,\ L\ge8\). No simultaneous isotropic or renormalized-stress statement.

**Result.** At fixed original period \(B\), \(\beta=B\Delta\) sufficiently small and nonzero \(z=Bg\le z_*\), the literal signed Wilson cell at sufficiently small spatial momenta has unweighted positive forward Bohr mass \(\ge c_{z_*}z^2\) in \(0<B\omega_{\rm phys}\le C_{z_*}\sqrt\beta\), uniformly in volume. The equal-energy block is not used; no common hot energies are discarded. For a bounded single magnetic plaquette one can force mass in an annulus with **both** edges of order \(\sqrt\beta\). This establishes that a specific static cancellation cannot describe the full dynamics in this regime. It does not identify the earlier static center-sign variance with a particular positive-frequency fraction, impose a lower edge for broad signed packets, or bound the physical infrared weight at the prescribed Yang–Mills coupling.

## 1. Same operators, period and actual measure

Use the [same ordered Hamiltonian and true signed cell](2026-12-14-wilson-static-stress-leverage.md#1-recover-the-genuine-signed-susceptibility-before-reducing-regression). Write \(A=BH=\beta K+zW\) where \(K=\sum_e C_e,\ C_e=-\Delta_e\) on round SU(2), \(W=\sum_p W_p,\ W_p=1-\frac12\operatorname{tr}U_p\in[0,2]\). For a real site profile \(f\) with \(\|f\|_2=1\), let \(a_e\) be the endpoint average and \(b_p\) the four-corner average, and set
\[
 H_f^B=\beta\sum_e a_e C_e+z\sum_p b_p W_p,\qquad
 M_f^B=z\sum_p b_p W_p,\qquad
 S_f^B=H_f^B-2M_f^B .
\]
The superscript \(B\) records the actual factor \(B\), not an inferred physical calibration. Let \(A\psi_j=\epsilon_j\psi_j\), \(\rho=e^{-A}/\operatorname{Tr}_{\rm G}e^{-A}\), \(p_j=\langle\psi_j,\rho\psi_j\rangle\). For Hermitian \(O\) take the strict-positive measure
\[
 \mu_O(dw)=\sum_{\epsilon_m>\epsilon_n}p_n|O_{mn}|^2
               \delta_{\epsilon_m-\epsilon_n}(dw),\qquad
 R_j(O)=\int_{(0,\infty)} w^j(1-e^{-w})\mu_O(dw).                      \tag{1}
\]
Here \(w=B\omega_{\rm phys}\). Detailed balance is in the exact full Gibbs law. The common equal-energy block, including degenerate off-diagonal entries at \(w=0\), contributes nothing to (1); it is not implicitly counted as soft forward mass. For the indicated operators all moment identities first hold on the smooth invariant core by thermal matrix-element algebra and then by heat-moment domination at each fixed regulator. Indeed the operators and their commutators are finite-order smooth differential operators on the compact product; elliptic regularity for \(\beta K+zW\) makes their squared column norms polynomially bounded in the actual energy. The full heat trace, even with these powers, is finite at each \(\beta>0\). No uniform total heat trace is assumed. The Hamiltonian convention is the ordered compact electric/magnetic operator in [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395); the spectral double commutator is a standard f-sum, not a new identity.

## 2. An original-temperature electric moment uniform in the spatial volume

Let \(Z_0(\beta)=\operatorname{Tr}_{\rm G}e^{-\beta K}\), \(N=L^3\), and \(E=3N\) genuine edges. The full positive class-kernel Gauss integral satisfies, uniformly at small \(\beta\),
\[
 c^N\beta^{-3(E-N)/2}\le Z_0(\beta)\le C^N\beta^{-3(E-N)/2}.            \tag{2}
\]
For the upper use the [folded heat-chart envelope](2026-12-14-wilson-periodic-center-neutral.md#2-tail-control-and-true-limit-without-pinning-the-exterior): the class-integrated bond kernel is at most
\(C\beta^{-3/2}[(1+r_x)(1+r_y)]^{-1}\exp[-c(\theta_x-\theta_y)^2/\beta]\).
Discard just the last exponent for this upper. At each site the folded Haar factor costs at most \(C\beta^{3/2}r_x^2dr_x\); degree six gives the integrable \(r_x^2/(1+r_x)^6\). The sign count is at most \(2^N\). For the lower use just the neighborhood of one common center with all \(1\le r_x\le2\). On that square the principal compact class kernel has uniform lower \(c\beta^{-3/2}\) by the same image formula, and each site's Haar cost is \(c\beta^{3/2}\). This keeps exactly the same powers, not the larger product trace with Gauss projection omitted.

Since \(0\le W\le6N\), min-max gives
\(e^{-6zN} Z_0(\beta)\le Z(\beta,z)\le Z_0(\beta)\).
Convexity of the actual \(\log Z(\beta,z)\) in electric rate at fixed \(z\) and \(\partial_\beta\log Z=-\langle K\rangle\) give
\[
 \beta\langle K\rangle
 \le 2\log[Z(\beta/2,z)/Z(\beta,z)]\le C_{z_*}N .
\]
The warmer comparison appears only in this auxiliary norm bound, not in (1) or any spectral pairing. Cubic and translation symmetry give
\[
                         \langle\beta C_e\rangle\le C_{z_*}          \tag{3}
\]
for each actual link. No electric cutoff, pure-electric substitute for the numerator, or convergence of infinite-volume Gibbs states is required. Unlike the previous [large-\(b\), cold-cell f-sum](2026-12-12-wilson-collective-magnetic-fsum.md), this argument works where \(\beta\to0\) at fixed \(z\) and the period in kinetic/magnetic geometric-mean units tends to zero. It does not assume ambient plaquettes are near the identity.

## 3. True force overlap, including all potentially cancelling incident faces

For **any** finitely supported or periodic real plaquette coefficient vector \(b\), put \(M=z\sum_p b_p W_p\). Direct Haar differentiation on actual compact links gives
\[
 2R_1(M)=\left\langle[M,[A,M]]\right\rangle
        =2\beta z^2\sum_e
            \left\langle\left|\sum_{p\ni e} b_p\nabla_e W_p\right|^2\right\rangle .   \tag{4}
\]
The two magnetic multiplications commute. The issue is the lower **of the whole force square**, not the sum of the separate squares under the interacting law.

Fix \(e\); let \(J_e\) contain all links of its four incident spatial plaquettes. It has at most 13 links and a uniformly bounded number of endpoints. Use the [actual original-period heat bridge with the Gauss twist](2026-12-14-wilson-periodic-center-neutral.md#1-complete-original-period-gauss-integral) at finite \(\beta\), not its small-electric limiting probability. By the [chessboard radial and wall debit](2026-12-14-wilson-radial-chessboard.md), all marked endpoints have folded radius \(\le R\) and all \(J_e\) bonds have agreeing closest-center signs with probability at least \(1/2\), uniformly in volume: choose \(R\) first using the bounded first radial moments, then small \(\beta\) using the one-edge mismatch probability, and union only the finitely many marked sites/edges. There is no assertion that all sites in the torus are moderate or share one center.

Condition on these gauge holonomies and on the entire outside link paths. With the magnetic tilt temporarily removed from the conditional comparison, the reference on \(J_e\) is the product of link bridges with initial densities proportional to \(p_\beta(U_l,U_l^{a})\). On the moderate sign-agreeing event, \(d(U_l,U_l^a)\le2R\sqrt\beta\), uniformly for all original \(U_l\); the heat image expansion bounds each normalized initial density below by a positive constant relative to Haar. Returning to the exact interacting conditional costs at most \(e^{Cz_*}\) in density ratio, because only the actual finite set of plaquettes meeting \(J_e\) depend on these selected paths and \(W_p\in[0,2]\). This finite-energy lower holds uniformly over the outside complete paths. It gives positive domination of the joint initial-link reference Haar on the star by a parameter-independent constant, on an event of probability at least \(1/2\).

In that Haar reference the cross term between \(p\ne q\) integrates to zero: flip the center of the link on \(p\) opposite to \(e\); it is absent from every other incident plaquette and changes \(\nabla_e W_p\) to its negative without affecting the other force. Each diagonal average is \(3/4\) because \(|\nabla_e W_p|^2=1-(\operatorname{tr}U_p/2)^2\) and fundamental character orthogonality gives \(E_{\rm Haar}(\operatorname{tr}U_p/2)^2=1/4\). This cancellation is used only in a comparison for a nonnegative square. It never asserts independent or sign-neutral interacting links. Therefore
\[
      c_{z_*}\beta z^2\|b\|_2^2\le R_1(M)
        \le C\,\beta z^2\|b\|_2^2.                                  \tag{5}
\]
The upper uses the four-term force Cauchy bound and the exact compact gradient bound. Every equatorial/large/rare state still contributes nonnegatively in (4). This is the key lower that does not follow from the previous cold near-flat plaquette expectation.

## 4. Third moment and the actual conserved-density cancellation

For either \(O=M\) or \(O=S_f^B\), let \(J=i[A,O]\), a Hermitian first-order differential operator. Exact commutation of all \(C_e\)'s and of all \(W_p\)'s gives
\[
 J=i\beta z\sum_{e,p\ni e} t_{ep}[C_e,W_p],\qquad
 t_{ep}=b_p\ \text{for }M,\quad
 t_{ep}=-(b_p+a_e)\ \text{for }S_f^B.                                \tag{6}
\]
In the first case \(\sum_{ep}|t_{ep}|^2\le C\|b\|_2^2\), in the second \(\le C\|f\|_2^2\) by the actual endpoint/corner averages and bounded incidence. Exact spectral entries of \(J\) give \(2R_3(O)=\langle[J,[A,J]]\rangle\). For its kinetic part, each nested commutator of two first-order scalar differential operators with a second-order scalar operator has final order at most two. This follows by commuting principal scalar coefficients in local charts; the order-four and order-three candidates cancel successively. Every nonzero term is supported on a bounded union of overlapping plaquette link sets. Its geometry and derivatives are bounded, so a single integration by parts in the actual product Haar gives form bound \(C(\|\psi\|^2+\sum_{e\in\text{support}}\|\nabla_e\psi\|^2)\). There is no volume-dependent sum of links in an individual bound. With (3), \(\beta^3 z^2\) times this expectation is \(O_{z_*}(\beta^2 z^2)\) per weighted local pair. The magnetic part is order zero: the inner commutator with a multiplication is a multiplication and the outer first-order commutator differentiates it just once. It costs \(O(\beta^2z^3)\) for each local incidence triple. Apply \(|t_{ep}t_{e'p'}|\le(|t_{ep}|^2+|t_{e'p'}|^2)/2\) to the uniformly finite interaction graph. Thus, with no temperature or volume factor hidden,
\[
 R_3(M)\le C_{z_*}\beta^2 z^2\|b\|_2^2,\qquad
 R_3(S_f^B)\le C_{z_*}\beta^2 z^2.                                   \tag{7}
\]

For the first moment of \(H_f^B\), retain the actual local density \(H_x^B=H^B_{1_{\{x\}}}\) and the exact symmetrized thermal matrix
\(\mathsf K_{xy}=\langle[H_x^B,[A,H_y^B]]\rangle\).
The inner bracket is first order with coefficient \(\beta z\); the outer electric term is order at most two with coefficient \(\beta^2 z\), and the outer magnetic term is bounded multiplication with coefficient \(\beta z^2\). Equation (3) again bounds each entry by \(C_{z_*}\beta z\), with finite spatial range. Trace stationarity and Jacobi give symmetry; the sum of \(H_y^B\) is exactly \(A\), so row sums vanish. This yields, allowing signed kernel entries,
\[
 R_1(H_f^B)
 =-\tfrac14\sum_{x,y}\mathsf K_{xy}(f_x-f_y)^2
 \le C_{z_*}\beta z \sum_{x,\nu}|f(x+\widehat\nu)-f(x)|^2 .          \tag{8}
\]
This is not a decay estimate for the density covariance.

## 5. Strictly positive actual band and boundary of what it proves

Let \(d(k)^2=\sum_\nu|1-e^{ik_\nu}|^2\). On the Fourier support of \(f\) require \(d(k)\le\min(1,c_0\sqrt z)\), with \(c_0>0\) fixed sufficiently small depending on \(z_*\). Squared plaquette-corner multipliers \(\cos^2(k_\mu/2)\cos^2(k_\nu/2)\) give \(\|b\|_2^2\ge c\) in this box. The spatial-gradient norm in (8) is at most \(c_0^2 z\). The square root of \(R_1\) is a Hilbert seminorm of the original source matrix entries with fixed nonnegative weights \(w(p_n-p_m)\); apply the reverse triangle inequality to \(S_f^B=H_f^B-2M_f^B\) with (5) and (8). It gives \(R_1(S_f^B)\ge c\beta z^2\); ordinary triangle also gives \(R_1(S_f^B)\le C\beta z^2\) in this box. At \(k=0\) the identity is even exact on every distinct-energy entry, \((S_f^B)_{mn}=-2(M_f^B)_{mn}\). The upper bound (7) cuts the fraction of first moment above \(D\sqrt\beta\) to at most \(C\beta z^2/D^2\). Fix \(D\) large enough and use \(w(1-e^{-w})\le w^2\). This proves
\[
 \mu_{S_f^B}((0,D\sqrt\beta])\ \ge\ c'\,z^2 .                        \tag{9}
\]
All constants in (9) are independent of \(L,\beta,z\) in the stated range. Also \(\mu_{S_f^B}([\delta,\infty))\le C\beta z^2/[\delta(1-e^{-\delta})]\) for any \(\delta>0\). Formula (9) gives genuine *positive* Bohr weight on actual growing volumes, not just a zero-band susceptibility. Its upper frequency edge in physical units is \(D\sqrt{\Delta/B}\). The spread of masses inside that band is not determined by the first and third moments.

For a **single** magnetic plaquette \(M=zW_p\), the same moment lower (5) and upper (7) hold and \(\mu_M((0,\infty))\le4z^2\) from its true operator norm. Pick \(l>0\) so \(4l^2\beta z^2\) is less than one quarter of the first-moment lower. This is an upper on the first-moment weight below \(l\sqrt\beta\); choose the same sort of large upper endpoint \(D\sqrt\beta\) to pay the third moment. Hence some uniformly positive mass \(\ge c'z^2\) lies in \([l\sqrt\beta,D\sqrt\beta]\) for the actual local magnetic measurement. In broad coherent packets, a uniform total forward variance was **not** paid; one cannot simply give (9) the same lower edge. For example a positive atom at \(w\ll\sqrt\beta\) with weight \(\beta z^2/[w(1-e^{-w})]\) has the correct first-moment scale and satisfies the third-moment upper while placing no mass in a claimed annulus. This comparison can be realized as an ordinary thermal two-level forward entry with variable observable norm; it is not a candidate Wilson spectrum.

**Falsification and limits.** The compact moderate-star lower includes opposing plaquette weights, coherent regions and rare fields, but it is a thermal-force comparison, not a bound in a physically renormalized source norm. As a check a free thermal oscillator with Hamiltonian \(\beta p^2+z q^2\) has a quadratic magnetic source at \(w=4\sqrt{\beta z}\); a transverse massless family of such oscillators with variable spatial stiffness produces arbitrarily soft lines while compatible with such moment concentration. Log-soft or hidden weights can further change inverse moments without violating the positive constraints. No real-time propagation bound at fixed physical separation follows. In particular neither the [static center-sign lower](2026-12-14-wilson-static-stress-leverage.md#4-a-genuinely-magnetic-component-cannot-cancel-against-any-adjoint-predictor) nor (9) identifies what proportion of the static sign sector is dynamic. The prior cold geometric-mean regime, simultaneous spatial refinement, the exact normalized physical trace, its inverse-\(5/2\), null exclusion and common dense gap all remain open. Do not treat another shrinking-hot-band sharpening as a substitute for the fixed-coupling physical low-energy *upper*.

[Internal independent fixture](verify-wilson-hot-positive-band-2026-12-14.mjs) checks 768 actual forward-/inverse-link plaquette force derivatives, 64 exact Haar-second-design star averages with all sixteen opposite-center signs, 96 detailed-balance moment pairs and 96 band and arbitrarily-soft controls. The estimates follow from the analytic arguments, not from sampling spectra of a lattice.
