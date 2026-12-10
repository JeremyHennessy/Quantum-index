# One lattice light-cone center cannot remove the Maxwell two-photon front

December 10, 2026 UTC · Track A D1 · exact base 207b61fc3b8a4d324b8bbf9f9c668e1b2985291a.

**Falsification with a quantitative control.** In transverse Gaussian lattice Maxwell theory, several physically null two-photon processes at the *same* momentum split by order \(a^2\) on the exact isotropic plaquette clock. The full normally ordered energy density sees both with positive weight on the original periodic law. No single choice of light-cone center within \(O(a^2)\) of \(|p|\), including the exact one-photon lattice clock, makes the positive moving-window inverse-half diagnostic uniformly bounded: a single dyadic term is at least \(c/(a L^3)\) on the stated periodic sequence. In the ordered continuum, infinite-volume Maxwell test the same full energy density instead has \(G(T)=O(T^{-1})\), including thermal excitations. Thus one-clock correction and exact null-atom rejection are not enough to exchange the refinement and measurement limits. This is a free gauge control, not a counterexample to the interacting compact Wilson mass gap or an estimate of its normalized source.

## 1. Exact physical oscillator clock and source

Use the noncompact quadratic plaquette action on a periodic isotropic mesh \(a\), spatial size \(L\), \(V=L^3\), and original time period \(B=Na\). Work in the zero-flux transverse oscillator sector and omit the isolated spatial zero mode; every measured momentum is bounded away from zero. The two physical polarizations each have Fourier inverse propagator \(4a^{-2}\sin^2(ak_0/2)+|\hat k|^2\), where \(\hat k_i=2a^{-1}\sin(ak_i/2)\) in link-centered coordinates. The exact lag kernel has oscillator frequency and residue
\[
 \varepsilon_a(k)=\frac2a\operatorname{arsinh}\!\left(\frac{a|\hat k|}{2}\right),\qquad
 u_a(k)^2=\frac{a}{2\sinh(a\varepsilon_a(k))}.
\]
Indeed, set \(r=e^{-a\varepsilon_a(k)}\), sum the ordinary Fourier resolvent on the \(N\)-cycle, and obtain \(u_a^2(r^\ell+r^{N-\ell})/(1-r^N)\). For the known photon dispersion compare [Bogolubsky et al., Eq. (12)](https://arxiv.org/pdf/hep-lat/9307010#page=6); the calculation below concerns **two-photon source weight**, not their one-photon dispersion test.

Put \(\mathcal E_a(x)=\frac12:\!(E_a^2+B_a^2)\!:\), the physical transverse electric field obtained by differentiating in reconstructed real time, and the gauge-invariant plaquette curl for \(B_a\). Average each field symmetrically over its neighboring centers to the site if needed. The resulting Fourier factors are continuous and converge uniformly to one on compact momentum sets; the magnetic field uses the plaquette difference, not a gauge-dependent centered derivative of links. The reconstructed electric field is gauge invariant on the physical transverse quotient. This convention gives the actual continuum \(T_{00}\); no exact finite-mesh local conservation or Lorentz relation is assumed. Use
\[
 X_q=V^{-1/2}a^3\sum_x e^{iq\cdot x}\mathcal E_a(x).
\]
Choose an even smooth spatial weight \(\chi\) positive on an open subannulus of \(q_0<|q|<q_1\) and a smooth nonnegative energy window \(\psi\) equal to one near this whole massless annulus. The joint average is \(V^{-1}\sum_q\chi(q)\psi(\omega)\,dS_{X_q}(\omega)\). Pair creation at \(k,\ell\) of distinct transverse modes with \(k+\ell=q\) is one actual transition. When \(k,\ell\) are parallel with the same sign and bounded away from zero, choose transverse real polarizations approaching the same unit vector. The electric and magnetic pair amplitudes have the same sign: the two creations give the common factor \((-i)^2\) from the electric time derivatives and from the curl. In the continuum their contraction, before the common \(u(k)u(\ell)/\sqrt V\), is \(|k||\ell|+(k\times e)\cdot(\ell\times e)=2|k||\ell|\). The Fourier factor \(1/2\) in the source cancels the two orders of distinct modes. At finite mesh the two curls and site-placement factors approach these values uniformly. Thus the coefficient has modulus at least \(c/\sqrt V\) for the compact co-propagating family below. Polarizations may be chosen within the exact mode degeneracy; equivalently sum their squared coefficients. No exchange or high-mode omission is needed.

In the original \(B\)-period ensemble the forward pair channel multiplies its squared coefficient by
\[
 (1-e^{-B\varepsilon_a(k)})^{-1}(1-e^{-B\varepsilon_a(\ell)})^{-1}\ge1 .
\]
This is the exact normalized occupation sum of \((n_k+1)(n_\ell+1)\); **all other oscillator factors cancel against the true partition**. It is not a vacuum-probability bound and stays valid as the box grows. With the same separated clock normalization as the [positive \(XX\) test](2026-12-10-native-positive-energy-density-shell.md), use the midpoint mark \(A^{h/2}X_qA^{h/2}\), \(ah=\tau>0\), \(B>2\tau\). The exact forward weight gains just \(e^{-\tau\omega}\), uniformly bounded below on this annulus. At nonzero \(q\) the thermal mean vanishes. The other forward transitions and the original reciprocal-period contribution are not subtracted.

## 2. Same transfer momentum, two different detunings

For \(n=k/|k|\) away from zero, the exact clock gives the uniform compact-set expansion
\[
 \varepsilon_a(k)=|k|-a^2 d(n)|k|^3+O(a^4|k|^5),\qquad
 d(n)=\frac{1+\sum_i n_i^4}{24}\in[1/18,1/12].
\]
Take \(q=6k\) with \(k=2\pi m/L\), \(m\in\mathbb Z^3\), and \(q\) in the positive subannulus. The distinct pair transitions \((k,5k)\), \((2k,4k)\) both have continuum energy \(|q|\), but the exact mesh energies satisfy
\[
 E_1=|q|-126 a^2 d(n)|k|^3+O(a^4),\quad
 E_2=|q|-72 a^2 d(n)|k|^3+O(a^4).
\]
Hence \(E_2-E_1\ge c_0 a^2\). In particular, clocking by \(|q|\) puts both on the spacelike side, while clocking by \(\varepsilon_a(q)=|q|-216a^2d(n)|k|^3+O(a^4)\) puts both on the *positive* detuning side. Even an exact one-photon calibration cannot repair this multi-particle effect. A sharp finite-mesh timelike filter at the continuum \(|q|\) would remove these lines but is not the positive two-sided diagnostic being analyzed and can also remove real approaching weight. A hand-fit two-photon correction is not a single replacement center.

For any centers \(c_a(q)\) with \(|c_a(q)-|q||\le C a^2\), one of the two exact transitions at each \(q\) has \(c_0a^2/2\le |E_i-c_a(q)|\le C_1a^2\), regardless of how the center is chosen. Take the largest dyadic time \(T_j\le (\gamma/a^2)\) with \(\gamma>0\) fixed small enough that \(\gamma C_1\le1\); permit a fixed rescaling of the dyadic grid. The previous nonnegative kernel \(K(x)=(1-\cos x)\operatorname{sinc}^2(x/2)\) has a fixed strictly positive minimum on \([c_0\gamma/4,C_1\gamma]\) and its negative reflection. Each selected transition then contributes at least \(c/V^2\) to \(G_{a,L,B}(T_j)\). The open subannulus contains at least \(cV\) values of \(q=6(2\pi m/L)\) at large \(L\), by ordinary Riemann sums on its momentum grid; there is no Brillouin alias for small \(a\). Contributions at distinct momenta or with different occupation changes cannot cancel in the positive spectral law. Therefore
\[
 G_{a,L,B}(T_j)\ge c\,V^{-1},\qquad
 T_j^{1/2}G_{a,L,B}(T_j)\ge \frac{c}{aL^3}.
\]
For example, \(L=n,\ a=n^{-4}\) and \(B=n+3\) are commensurate, send all three regulators to their requested endpoints, and the displayed *single* weighted term grows at least like \(n\). At each fixed large \(L\) it also blows up if the time resolves the \(a^2\) splitting during refinement. For any fixed \(T\), the very same pair contribution tends to zero because \(K(0)=0\). The two selected families themselves have total normalized weight \(O(1/V)\) for \(B\ge B_0>0\); keeping only \(T_j\le T_{\max}\) caps their accumulated mesh-induced debit by \(C a^4T_{\max}^{5/2}/V\), by \(K(x)\le x^2/2\) and a geometric sum. This cap is for the exhibited pair families only, not the full compact stress.

## 3. The ordered continuum Maxwell diagnostic actually passes

In infinite spatial volume the same continuum stress Wightman pair is a sum of creation and one-to-one scattering Wick channels, with exact positive Bose factors; annihilation lies at negative frequency. Normalized plane-wave coefficients bound each squared polarization-summed source vertex by \(Cuw\), where \(u=|k|\), \(w=|q-k|\) or \(|q+k|\), respectively. In the angular integral \(d^3k=2\pi u^2du\,d(\cos\vartheta)\), the delta function for \(\omega=u+w\) or \(\omega=w-u\) integrates with Jacobian \(w/(uq)\) and imposes the appropriate triangle inequalities. On the fixed positive annulus one obtains an upper density bound by a constant times
\[
 q^{-1}\int u^2w^2 (1+n_B(u))(1+n_B(w))\,du
 \quad\text{or}\quad
 q^{-1}\int u^2w^2 n_B(u)(1+n_B(w))\,du
\]
on the respective allowed sets. In the first all energies are bounded by the compact \(\omega\) support and \(x^2(1+n_B(x))\) is bounded even at \(x=0\). In the second \(w=u+\omega\) with \(\omega\) bounded and positive, the same soft bound applies while \(n_B(u)\le C e^{-B_0u}\) for \(u\ge1\). These dominate uniformly for \(B\ge B_0>0\). Angles at a boundary have zero angular measure and supply no extra atom. The regularized finite-volume sums with fixed smooth tests converge to these integrals: the small-momentum Bose singularity is canceled by the source factors, and the creation support and scattering exponential dominate the high-momentum tails. A bounded joint density in this fixed packet gives \(G(T)\le C\|K\|_1/T\). The bound is fully compatible with massless photons, zero Maxwell trace, and the unproved interacting normalized trace moment.

**Consequence.** Keep the fixed-window ordered limit in the positive energy-density route. If attempting a single moving-scale argument, it needs a source-weighted treatment of genuine multi-particle near-front weight, not one center, a raw absolute detuning bound, or a single-particle dispersion tune. This checks a concrete failure mode of the actual positive diagnostic including the uncut original thermal law. Neither the Gaussian result nor the known compact anisotropic [near-degenerate zero-frequency clock control](2026-12-10-wilson-hamiltonian-clock-detuning.md) determines the interacting fixed-physical near-null tube. The latter needs a Wilson-specific estimate. The log-soft, hidden-state, coherent, perimeter/rare, extensive thermal and magnetic sign controls remain in force.

[Fixture](verify-maxwell-multiphoton-front-clock.mjs): 2,052 dispersion checks, 6,156 center/window tests, 108 direct periodic Fourier sums, 36 explicit normalized thermal occupation sums, five momentum-grid counts and 15 quadratic-null bounds. Internal checks only; the uniform conclusions follow from the analytic estimates above.
