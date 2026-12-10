# A strictly inward commutator cone makes the annular spectrum smooth

December 10, 2026 UTC · Track A D1/C · exact base ae553091ba516938333d5d1a49869c8d760375f3.

**Result.** A strictly subluminal real-time commutator bound for the **same source** makes the fixed positive-energy annular mass density smooth across \(s=0\) at the original temperature, without a pointwise Bohr density, a vacuum gap, or any assumed time decay inside that cone. A weighted bound only on the outer part of the commutator cone also suffices for the [two-sideband inverse-moment budget](2026-12-10-annular-sideband-thermal-cancellation.md). The strict-cone condition is verifiable for a genuinely coupled strong-coupling SU(2) Kogut–Susskind Hamiltonian on a fixed spatial lattice, even with unbounded electric operators and without truncating link representations. It is **not** uniform in the weak-coupling Wilson limit. The conclusion does not hold merely from a luminal causal cone.

## 1. Recover the intended annular density from the same commutator

Let a translation-covariant bounded self-adjoint local mark \(O_x\) evolve under the actual Hamiltonian in a normalized B-KMS state, \(B\ge B_0>0\). The abstract estimate also applies after a justified continuum reconstruction of a smeared source if its commutator functions and norms obey the stated bounds. Let
\[
 C_B(t,x)=\langle [O_x(t),O_0]\rangle_B .
\]
With Fourier sign \(e^{-i\omega t+i p\cdot x}\), the connected forward Gibbs spectral measure \(S_B\) has positive energy-increasing terms. The commutator distribution is the transform of \((1-e^{-B\omega})S_B\). In finite volume this is exactly the difference between \(e^{-B E_i}\) and \(e^{-B E_j}\) for a pair with \(E_j-E_i=\omega\); no selection on either common energy is made. The relation passes to a qualified KMS limit. The KMS divisor is harmless on the fixed physical annulus: choose \(0<q_0<q_1\), a nonnegative radial \(\chi\) compactly supported in \((q_0,q_1)\), and \(|s|<s_0\) so \(\omega_s(p)=\sqrt{|p|^2+s}\) stays bounded away from zero. A fixed smooth anchor \(a(\omega,p)\), e.g. \(e^{-\omega}\) for the prior clock, can be retained; for the radial one-power improvement below take \(a\) radial in momentum. For any fixed scalar multiplier the original source support is not changed.

Up to the Fourier constant, define
\[
 K_{B,s}(t,x)=\int e^{it\omega_s(p)-ip\cdot x}
    \frac{\chi(|p|)\,a(\omega_s(p),p)}{2\omega_s(p)(1-e^{-B\omega_s(p)})}\,d^3p .
\]
On a spatial lattice the p integration is inside one Brillouin zone and the x integral is a sum with its ordinary reciprocal normalization. In a continuum version use ordinary Lebesgue duality and the assumed physical-volume norms. The map
\[
 D_B(s)=\int_{\mathbb R}dt\ \sum_x C_B(t,x)K_{B,s}(t,x)
\]
when absolutely convergent is the density in s of that annular positive-frequency readout. To justify this without presupposing a density, pair first with \(h(s)\in C_c^\infty((-s_0,s_0))\). The composed \(\omega,p\) multiplier has compact smooth support away from zero frequency. Its inverse Fourier test is rapidly decreasing; the KMS identity is therefore legitimate as a distribution pairing. The change \(\omega\mapsto s\) gives exactly the kernel above, and the estimates below justify Fubini back to the s integral. All derivatives of the divisor and fixed classical prefactors needed at a fixed order are uniformly bounded on this window for \(B\ge B_0\). This also excludes the exact plateau without inventing a zero-energy Gibbs approximation.

## 2. A strict speed margin is enough, and only the outer cone really needs a debit

Suppose the actual commutator satisfies either in lattice physical coordinates or with a continuum integrable convention
\[
 |C_B(t,x)|\le A(1+|t|)^d
                  \exp[-\mu(|x|-v|t|-R)_+], \qquad v<1 .
\]
Here constants and \(R\) are for the exact source, and spatial volume growth is three-dimensional. Choose \(v<w<1\) and then a sufficiently small \(s_0\) so that \(|p|/\sqrt{|p|^2+s}>w\) by a fixed margin over the entire cutoff and both signs of s. On \(|x|\le w|t|\), the gradient of \(\omega_s(p)-p\cdot x/t\) is bounded away from zero uniformly; the analogous bound holds at negative t after using \(x/t\). Each k-th derivative in s of the oscillatory kernel can be expanded with amplitude \(O((1+|t|)^k)\) and the same smooth p support. Repeated integration by parts in p along the nonzero phase gradient then bounds it by \(C_{N,k}(1+|t|)^{k-N}\) on the inner cone, for any fixed N, uniformly in s. Multiply by the polynomial commutator bound and the number of locations at most \(C(1+|t|)^3\); choose N>k+d+4. On \(|x|> w|t|\), the exponential commutator tail supplies \(e^{-c|t|}\) after summation, while the undifferentiated or differentiated kernel is at most polynomial in t. Short times cause no problem. Dominated differentiation proves \(C^\infty\) through the collar with constants depending on the speed margin and source bound. It does not assert analyticity. The compensated residual is \(O(\delta^3)\), hence summable in the inverse-5/2 dyadic statistic. If a relativistic vacuum measure satisfied this *stronger-than-causal* exact speed estimate and its closed cone condition, its annular density would be flat to every finite order at zero; even that would not give a strictly positive threshold or rule out an independent null sector without further coverage.

For a weaker source-specific application, the bound in the inner cone requires only polynomial growth there, not any strict globally imposed velocity. Split the outer part \(|x|>w|t|\) off. Angular integration of the radial amplitude gives sinc and thus the bound
\[
 |\partial_s^k K_{B,s}(t,x)|\le C_k\frac{(1+|t|)^k}{1+|x|},\quad k=0,1,2.
\]
The first derivative's increments are bounded by the min of the k=1 bound and the k=2 bound times \(|s-s'|\). Interpolating the two yields a sufficient **outer-front** hypothesis:
\[
 \int dt\,(1+|t|)^{1+\alpha}
       \sum_{|x|>w|t|}\frac{|C_B(t,x)|}{1+|x|}<\infty,
 \qquad \alpha>1/2 .
\]
The same KMS annular density is then \(C^{1,\alpha}\) after adding the smooth interior, and the sideband error is \(O(\delta^{2+\alpha})\). This is a real-time outer-cone, source-weighted estimate that can substitute for the [spatial Fourier coefficient norm](2026-12-10-annular-angular-thermal-smoothing.md), not another equivalent definition of the inverse moment. It contains no decay requirement on the strict interior, and what is paid on the exterior is explicit. Uniform mask-moving finite-volume/time-grid errors are still a separate requirement.

## 3. One genuine interacting gauge comparator passes

Use the [Kogut–Susskind Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395) for compact SU(2) spatial links with fixed spacing a. On the kinematic tensor product \(L^2(\mathrm{SU}(2))\) per link take arbitrary finite positive electric coefficient times the sum of one-link Casimirs. Put an actual bounded spatial Wilson plaquette term on every plaquette, each of norm at most \(J>0\). This is a connected interacting gauge Hamiltonian: the magnetic term is neither a product bath nor deleted. The electric part can be evolved exactly on each link in the interaction picture. It leaves locality intact and every dressed plaquette's norm ≤J. Apply the local Hamiltonian argument in [Nachtergaele–Sims, Theorem 3.1, especially (57)–(71)](https://arxiv.org/pdf/1410.8174#page=8), valid for unbounded one-site Hamiltonians and bounded interactions. For a direct coarse constant, each fixed spatial link is in at most four plaquettes, an overlapping plaquette has at most sixteen successors before duplicate removal, and a link-center hop inside a plaquette has Euclidean length at most a. The standard iterated commutator chain from support X to Y has at most \(4|X|16^{n-1}\) n-step terms of size at most \(J^n\), with the \(2^n |t|^n/n!\) Duhamel factor. Paths shorter than \(\operatorname{dist}(X,Y)/a\) do not touch Y. Overbounding the sum by its exponential tilt gives, for disjoint supports, a constant times
\[
 \|O_X\|\|O_Y\||X|\,
 e^{-\operatorname{dist}(X,Y)/a+32e J|t|}.
\]
The trivial norm bound inside the cone combines with this; translating a fixed local mark changes only R. For \(32e\,aJ<1\) we obtain the preceding strict physical speed certificate. Restrict to invariant operators and the exact physical gauge projector: the electric and magnetic terms commute with it, so projection can only decrease the kinematic commutator norm. In finite volume, the heat trace is finite by the independent electric Casimirs plus bounded perturbation, and the gauge-invariant Gibbs trace is genuine. Any selected infinite-volume KMS limit of those invariant local states obeys the same bounds by the cited local-dynamics limit; the fixed state is not replaced by the electric vacuum. A fixed radial annulus inside the spatial Brillouin zone then has the asserted smooth spectrum despite all genuine magnetic transitions.

This control uses strong coupling (small \(aJ\)) and continuous Hamiltonian time at fixed spatial spacing. In the conventional weak-coupling regime \(aJ\) grows like \(g^{-2}\); this path estimate cannot go through the prescribed isotropic logarithmic Wilson refinement. No equivalence of its bare labelled dispersion to the pinned native stress is asserted. It only demonstrates that a real interacting locality estimate can do what the disconnected compact array did, and identifies the precise quantity that fails to transfer.

## 4. The actual obstruction lies at the light front

At \(v=1\) the stationarity set at \(s=0\) meets the admissible propagation cone. The transverse Maxwell one-photon spectral measure of a suitable gauge-invariant field-strength component, smeared in a compact spacetime region with nonzero annular overlap, gives a positive \(\delta(s)\) on the fixed positive-energy annulus. Its commutator is a derivative of the massless Pauli–Jordan solution, whose radial Fourier identity has support \(r=|t|\); a fixed compact smear only widens the cone by its support radius. The smeared commutator is bounded by the Fourier integral of rapidly decreasing smear factors. Thus the same estimate with v=1 cannot imply a smooth collar. The exactly vanishing conformal Maxwell trace is not evidence that all gauge-invariant low-energy states disappear. Thermal gapless and log-soft alternatives remain permitted when the outer-front norm is not shown. This proves necessity of some true front suppression, not necessity of the particular sufficient norm.

**Decision.** The quantitative outer-front criterion is noncircular and can be tested on the native source, especially with actual near-null directional propagation rather than more static finite-core bounds. We have **not** transferred the Kogut–Susskind speed certificate to the full isotropic Wilson construction or estimated its near-light neutral correlations. The inverse-5/2 moment and common physical gap remain open. [Fixture](verify-annular-commutator-cone.mjs) checks 240 phase-gradient bounds, 140 factorial tail tilts and the different numerical behavior at strict and exact front speed at three collar points. These are corroboration, not a separate referee or a native calculation.
