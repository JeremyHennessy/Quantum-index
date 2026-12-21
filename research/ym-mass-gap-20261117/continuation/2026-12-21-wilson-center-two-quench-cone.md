# The actual Wilson center-filtered intermediate mark has a coupling-uniform propagation velocity

December 21 UTC · Track A C/D1 · full compact continuous-time spatial SU(2) Hamiltonian. Two local magnetic quenches transfer the all-spin force cone to physical center flips. This pays the *outside-cone part* of spatial summation for finite-time smooth intermediate cutoffs at the original thermal period. It does not pay the inside-cone diagonal or assert error control for a sharp intermediate projector at fixed filter duration.

## 1. Two quenches, not a new interaction-norm light cone

Use \(H=aK+\kappa W\), the physical link center multiplication-translation \(Z_e\), \(V_e=H-Z_e H Z_e\) and \(D_e=[H,Z_e]=V_eZ_e\). Here \(Z_e\) acts by pullback of the central translation; \(V_e\) is actually a smooth bounded multiplication at the adjacent plaquettes. Write \(U_e=V_e/\kappa\) and let \(d=d(e,f)\) be the graph distance in the original plaquette link graph. The [proved all-spin magnetic force cone](2026-12-17-wilson-all-distance-magnetic-cone.md) gives, for a fixed \(\mu>0\) with constants enlarged for the fixed support radii,
\[
 \|[\tau_t(U_e),U_f]\|\le C_\mu a|t| e^{-\mu d+v|t|},
 \qquad v=C_\mu\sqrt{a\kappa}.
\]
There is no fixed finite-spin cutoff. The following uses a bounded **local** perturbation to the original Hamiltonian; it does not presume the same cone for arbitrary perturbed dynamics. Compare the general bounded-perturbation Duhamel method used in [Nachtergaele–Raz–Schlein–Sims](https://arxiv.org/abs/0712.3820).

If \(B\) commutes with \(Z_e\), then \(Z_e\tau_t^H(B)Z_e=\tau_t^{H-V_e}(B)\). Duhamel comparing the two evolutions gives
\[
 \|[\tau_t^H(B),Z_e]\|
 \le \int_0^{|t|}\|[\tau_{\operatorname{sgn}(t)s}^H(B),V_e]\|\,ds .
\]
For \(B=U_f\) and disjoint support this costs \(C_\mu a\kappa |t|^2 e^{-\mu d+v|t|}\); the opposite order follows by time translation. Since \(Z_fZ_e=Z_eZ_f\) for all links, applying the same formula with \(B=Z_e\), and then the preceding \(Z_e,U_f\) estimate within its integrand, gives
\[
 \|[\tau_t^H(Z_e),Z_f]\|
 \le C_\mu a\kappa^2 |t|^3 e^{-\mu d+v|t|}.
\]
These refined displays apply when each center is outside the support of the other's \(U\). At smaller distances use the trivial bounded operator estimates and increase the constant. Strong Duhamel integration is legitimate with the bounded multiplication \(V_e\) and bounded observables; all operators preserve the physical space, and no unbounded electric velocity is estimated. Each integration extends the same cone since \(s\le |t|\), not a time evolution under a different coupling. The exact three-, four- and five-site chain fixture confirms successive delays of one power in the two comparisons for four kinetic/magnetic choices on each chain. The chain is only an independent algebra control, not the compact Wilson force proof.

## 2. Genuine intermediate smoothing with finite propagation cost

Let \(k\) be any real even finite signed measure on \([-T,T]\), \(K_1=\int|dk|\), and let \(F(\omega)=\int e^{is\omega} dk(s)\). Define the bounded physical operator
\[
 \widetilde Z_e=\int \tau_s^H(Z_e)\,dk(s),\qquad A_e=[D_e,\widetilde Z_e].
\]
It is Hermitian. Its intermediate \(r\)-summand between initial \(i\) and final \(j\) has original center factors \(Z_{e,ir} Z_{e,rj}\) times
\[
 (E_i-E_r) F(E_j-E_r)+(E_j-E_r) F(E_i-E_r).
\]
This follows directly by spectral resolution (even \(F\)); thus smoothing is relative to actual increments on both legs, not an absolute energy restriction, neither an auxiliary update mode nor a modification of the transfer or of \(Z_B\). For \(k=\delta_0\) the nonzero rest shell is exactly that of the original signed source by the [center-sum identity](2026-12-21-wilson-center-intermediate-energy-debit.md). For nonconstant \(F\) it is the stated intermediate-smoothed contribution; choosing a well-approximated band is a separate requirement. Nothing asserts that a compact-duration Fourier transform realizes a sharp cutoff.

With \(s,s'\in[-T,T]\), expand products in commutators of \(D_e(t),Z_e(t+s)\) against \(D_f,Z_f(s')\) using \(D_e=\kappa U_e Z_e\). Each elementary factor pair is one of the three bounds in §1. Their relative times have magnitude at most \(|t|+2T\), and other factors have norm \(O(1)\) after the two explicit \(\kappa\) factors are removed. For all distances, including overlapping plaquettes using the trivial estimate, this gives
\[
 \|[\tau_t(A_e),A_f]\|
 \le C_\mu \kappa^2 K_1^2
 \left[1+a(1+\kappa)^2(1+|t|+2T)^3\right]
 e^{-\mu d+v(|t|+2T)}.
\]
The prefactor is polynomial, but only \(v\), not that prefactor, is uniform along \(a=(2\kappa)^{-1}\).

## 3. Outside the spatial cone at the original period

Anchor the three positively oriented links at each site, and put \(A_x=\sum_{e\text{ anchored at }x}A_e/8\), \(\mathcal A=V^{-1/2}\sum_x A_x\). At exact Gibbs period \(B\), use the same odd band majorant \(h_\eta(\omega)=(\omega/\eta)\operatorname{sinc}(\omega/(4m\eta))^{2m}\), \(m\ge5\), as in the [diagonal-to-rest bound](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md). It is nonnegative for positive \(\omega\), bounded below on \([\eta,2\eta]\); its inverse Fourier kernel has support \([-1/(2\eta),1/(2\eta)]\) and uniform \(L^1\) norm by scaling the derivative of the compact convolution of interval kernels. Let \(d_\eta^{(F)}\) denote the diagonal \(h_\eta\)-weighted positive commutator response of \(A_0\), with weights \(p_i-p_j\), \(p_i=e^{-BE_i}/Z_B\) at \(E_j>E_i\). Positivity of the weighted Hilbert–Schmidt form implies every cross entry has magnitude at most \(d_\eta^{(F)}\), independently of its sign. Exact KMS/trace spectral expansion against the odd kernel makes the real cross entry a filtered commutator, so the entire outside-ball sum can instead use the above operator commutator bound. Translation invariance turns the \(V^{-1/2}\) rest response precisely into the sum over displacement. There is no volume factor on the far side of this split.

For lattice radius \(\ell\ge1\), with graph-to-anchor constants absorbed, \(S=1/(2\eta)+2T\), and \(\nu_\mathcal A^B\) the actual rest commutator measure of this smooth mark,
\[
 \nu_\mathcal A^B([\eta,2\eta])\le C_m\left[
 (1+\ell)^3 d_\eta^{(F)}
 +C_{\mu,m}\kappa^2 K_1^2(1+a(1+\kappa)^2(1+S)^3)
       (1+\ell)^3e^{-\mu\ell+vS}\right].
\]
Torus shell counts are bounded by the corresponding cubic lattice counts up to saturation; if the ball contains the torus the exterior sum is simply empty. This bound uses the original \(B\) at all common energies and both signs of the cross contributions. No cooling, spatial stationarity assumption beyond translation invariance of the finite Gibbs state, or transfer reweighting enters.

**Scope and next step.** A finite-time smoothed intermediate band can now carry its own coupling-uniform propagation velocity and a volume-independent outside-cone bound. The physically normalized inside-cone diagonal still needs a *genuinely interacting* improvement: even with fixed \(T\) and velocity the cubic causality budget has the prior Maxwell obstruction. A longer filter grows the cone by \(2vT\) and cannot simply be sent to infinite resolution. There is no control here on the sum of inside-cone terms, on equivalence to the preceding sharp cell-dependent band as \(T\) grows, or on the finite-step isotropic physical limit. The next test is a native strength estimate or signed cancellation inside the cone, not merely improving the displayed prefactor.

[Reproduction](verify-wilson-center-two-quench-cone-2026-12-21.mjs): exact integer nested commutators in 12 parameter/chain cases independently check the two added delays. Actual compact-operator bounds follow from the two Duhamel integrations and the precise prior force cone.
