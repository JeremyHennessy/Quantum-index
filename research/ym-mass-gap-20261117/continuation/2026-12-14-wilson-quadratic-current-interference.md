# Wilson moving energy-current interference is quadratic near rest

December 14, 2026 UTC · Track A D1/C · base 9cbd0a4dd8f6205b5642055316841472f696db09. Original ordered compact SU(2) Wilson Hamiltonian and full Gauss thermal law. Fixed spatial mesh, in the guarded resummed weak-magnetic regime. This is a result for smooth strict-positive frequency shells, not a sharp unweighted threshold or a solution of the continuum problem.

**Result.** For the actual complete signed Hamiltonian cell, on any fixed smooth positive shell the change in spectral weight from adding the energy density to the magnetic pressure is **quadratic** at spatial rest, at each momentum, not merely bounded linearly in momentum by the triangle inequality. The mixed magnetic-current term has an additional signed transverse spatial factor. The proof uses actual unbounded opposite-edge currents, both exterior terms in the original spatial Gibbs covariance, and the physical time dependence in the original positive shell. The sign of the quadratic coefficient is not fixed by reflection/conservation. The \(h\)-dependent constant worsens as the shell frequency \(h\) shrinks; no inverse-moment or mass-gap claim.

## 1. Actual variables and assertion

Let \(H=\Delta\sum_e C_e+g\sum_p W_p\), \(W_p=1-\operatorname{tr}_2U_p/2\), on a nonaliasing even periodic cubic spatial lattice with all plaquettes and full Gauss projection. Keep \(\Delta,g>0\) and the original period \(B\ge B_0>0\). Use the [resummed electric-background hypotheses](2026-12-14-wilson-electric-background-dobrushin.md): \(u(B\Delta)\le 1/8\), \(0<Bg\le z_0\). These are not claims of uniformity on the physical weak-electric ray. Constants may depend on fixed \(\Delta,g,B_0\), but not volume, momentum, original \(B\) obeying those guards, or shell width \(h\).

For the exact corner and endpoint averages of \(f_k=|\Lambda|^{-1/2}e^{ikx}\), denote by \(Q_k\) the actual energy density and \(P_k=-2g\sum_p \overline f_k(p)W_p\) the magnetic pressure (the equivalent sum of center pressures differs only by a scalar). The signed cell is \(S_k=Q_k+P_k\). Use \(d(k)^2=\sum_i|1-e^{ik_i}|^2\). For fixed nonnegative \(\vartheta\in C_c^\infty((1,2))\), use the exact forward thermal sesquilinear form
\[
 (A,C)_{\vartheta,h}=\sum_{\omega=E_m-E_n>0}
     \rho_n\,\vartheta(\omega/h)\,\overline{A_{mn}}C_{mn},
 \qquad \rho_n=e^{-BE_n}/Z_B,\quad h>0.
\]
Centered means do not affect this form. The full energy-density contribution and the mixed one obey
\[
 \|Q_k\|_{\vartheta,h}^2\le C_\vartheta (\Delta g)^2 d(k)^2/h^2,\qquad
 |(P_k,Q_k)_{\vartheta,h}|
 \le C_\vartheta \Delta g^2\,d(k)^2 h^{-1}(1+g/h)^{15/2}.          \tag{1}
\]
Hence \(\big|\|S_k\|_{\vartheta,h}^2-\|P_k\|_{\vartheta,h}^2\big|\) is at most the first bound plus twice the second. Both bounds also hold for the original midpoint-weighted form (replace \(\rho_n\) by \(\rho_n e^{-B\omega/2}\)). These are pointwise normalized momentum estimates, with no averaging over modes and no deletion of common high energies.

## 2. Pay the actual differential current in the ambient law

For a \(\mu\nu\) face \(p\) based at \(x\), use the literal [opposite-edge divergence](2026-12-12-wilson-opposite-edge-thermal-current.md). Set
\[
 J_p^\mu=[\Delta(C_{e_{\mu,0}}-C_{e_{\mu,1}}),gW_p],\quad
 c(p)=x+(e_\mu+e_\nu)/2,\quad
 \widehat J_{\mu\nu}^\mu(k)=|\Lambda|^{-1/2}\sum_{p\parallel\mu\nu}e^{ik c(p)}J_p^\mu.
\]
The two parallel links lie on lower/upper \(\nu\) sides. Then
\[
 [H,Q_k]=i\sum_{\mu<\nu}
 \big(\cos(k_\mu/2)\sin(k_\nu/2)\widehat J_{\mu\nu}^\mu(k)
    +\cos(k_\nu/2)\sin(k_\mu/2)\widehat J_{\mu\nu}^\nu(k)\big).       \tag{2}
\]
The phases here are face-centered; the identity follows by factoring the original \(-\frac14(1+e^{ik_\mu})(1-e^{ik_\nu})\). The \(J_p^\mu\) are skew on the smooth core and \(\nu\)-reflection-odd through their face center, with zero original Gibbs means. The actual \(W_p\) is invariant under orientation reversal in SU(2). The coefficient of the multiplication (Laplacian) contact cancels between opposite links. In magnitude the remaining first-order vector field is bounded on an input vector by \(C\Delta g\|(1+\sum_{e\in p} C_e)^{1/2}v\|\); its tangent coefficients have bounded norm by the exact compact gradient formula.

Here the physical current is not a bounded operator. Let \(J_{p,j}\) sandwich it with the local Casimir label cap on its four links. \(\|J_{p,j}\|\le C\Delta g(1+j)\), and the error kills all inputs with the four labels at most \(j-1\), since a plaquette factor changes each by at most one and the Casimir is diagonal. For the adjoint the same holds by skew symmetry. The [native original-period local tail](2026-12-12-wilson-electric-guard-light-front.md#2-pay-the-gibbs-local-moment-without-changing-the-period), at these fixed \(\Delta,g,B_0\), gives
\[
 \|(J_p-J_{p,j})\rho^{1/2}\|_2+
 \|\rho^{1/2}(J_p-J_{p,j})\|_2\le C\Delta g e^{-c j\log(2+j)},\qquad
 \|J_p\rho^{1/2}\|_2\le C\Delta g .
\]
For detail, the error is bounded by \(C\Delta g(1+\sum C_e)^{1/2}\) on that high input projection, including the capped term (the cap commutes with each \(C_e\)). Polynomial moments plus the bound on a high label in at least one of four links control the weighted high sector, without assuming independent link labels. All thermal pairings below use the closure from these Gibbs Hilbert norms. The ordered Gauss trace is unchanged.

Apply the [quantitative bounded-mark spatial envelope](2026-12-14-wilson-ambient-center-middle.md#3-use-actual-interacting-gibbs-clustering-not-conditional-cancellation-alone) to two capped currents in their fixed supports and transfer back using the two endpoint errors. Choosing \(j\) proportional to their separation gives
\[
 |\omega_B((J_p^\mu)^*J_{p'}^\mu)|\le C(\Delta g)^2 e^{-c d(p,p')}.
\]
For small separations use the original thermal norms. This estimate includes the covariance of the two exterior-dependent means in the actual Gauss law. It gives an \(\ell^2\)-operator Gram bound \(C(\Delta g)^2\) by summing the spatial envelope. In particular the Gibbs norm of each normalized \(\widehat J(k)\) is bounded by \(C\Delta g\) at each momentum. Now (2) on actual matrix entries, \(\omega\ge h\), and the positive-semidefinite band weight give the first estimate in (1). No bound in an unweighted operator norm on \(J_p^\mu\) was invoked.

## 3. The mixed term: pay a real-time spatial moment, then use reflection

Write \(P_k=|\Lambda|^{-1/2}\sum_x e^{ikx}P_x\), with \(P_x\) the bounded real scalar pressure at the site, \(\|P_x\|\le Cg\). It can differ by a site-constant from the center-pressure version; this changes nothing below. For a fixed face channel set
\[
 C_\mu(r,t)=\omega_B\big(P_0\,\tau_t(J_p^\mu)\big),
 \qquad r=c(p)-0 .
\]
The site reflection in transverse direction \(\nu\) leaves \(P_0\) invariant and carries the plaquette-centered current to its negative on the reflected face (it swaps precisely the opposite edges in its defining difference). It commutes with \(H\), the Gauss projection and \(\rho\). Thus \(C_\mu(r,t)=-C_\mu(r^{(\nu)},t)\), where only \(r_\nu\) is reversed, **for all** real \(t\). Torus representatives in the \(\nu\) coordinate are half-integers so none is fixed at the antipodal endpoint when the side is even. The other coordinates do not affect this pairing.

Here is a uniform time-dependent spatial moment. At distance \(d\ge C_0(1+g|t|)^3\), cap \(J_p^\mu\) at \(j=\lceil d^{1/3}\rceil\), and localize its true real-time evolution to the ball about the face of radius \(r_0=\lfloor\epsilon d^{1/3}\rfloor\), for small fixed \(\epsilon>0\), with interaction terms crossing the ball dropped upstairs. The cap error is unchanged by real-time evolution in the original Gibbs norm. The [bounded-interaction real-time locality with unbounded on-site dynamics](https://arxiv.org/pdf/1410.8174#page=8), Theorem 3.1 and its interaction-picture comparison, bounds the capped truncation error by \(C\Delta g(1+j)e^{C g|t|-\mu r_0}\); choose \(C_0\) so the exponent is at most \(-c d^{1/3}\). For the exact bounded approximant on that ball, the support-volume term in the previous ambient envelope is \(O(r_0^3)\), absorbed by \(c d\) when \(\epsilon\) is small. Thus the distant \(C_\mu(r,t)\) is \(O(\Delta g^2 e^{-c d^{1/3}})\), uniformly outside that enlarged time-dependent radius. The conditional means are not discarded in this use of the envelope.

Inside the radius, use a better bound than multiplying a pointwise Cauchy–Schwarz by the entire volume. The vectors \(\tau_t(J_p^\mu)\rho^{1/2}\) have exactly their equal-time Gram matrix, by common unitary real-time evolution and stationarity. Its \(\ell^2\)-norm was bounded in §2. Pairing against \(P_0\rho^{1/2}\) therefore gives \(\sum_p |C_\mu(r,t)|^2\le C\Delta^2g^4\). By Cauchy–Schwarz the first spatial moment within distance \(D\) is at most \(C\Delta g^2(1+D)^{5/2}\), using cubic shell counts for the sum of squared distances. Sum the distant stretched exponent outside \(D=C_0(1+g|t|)^3\), obtaining
\[
 \sum_r |r_\nu|\,|C_\mu(r,t)|
  \le C\Delta g^2 (1+g|t|)^{15/2}.
\]
This is conservative for the enlarged cone; no assumption of actual propagation with cubic speed is made. Reflection now gives
\[
 \left|\sum_r e^{ikr}C_\mu(r,t)\right|
 \le C\Delta g^2 |k_\nu|(1+g|t|)^{15/2}.
\]
The phases can be paired as sine differences for all allowed momenta; the underlying unsimplified mixed Fourier correlator is precisely \(\omega_B(P_k^\dagger\tau_t(\widehat J_{\mu\nu}^\mu(k)))\) by translation invariance and unitary spatial normalization.

To apply (2) in the genuine positive shell, use the multiplier \(\chi_h(\omega)=\vartheta(\omega/h)/\omega\), extended smoothly by zero away from its positive support. Its inverse Fourier kernel is \(\check\chi(ht)\) with \(\chi(s)=\vartheta(s)/s\), so
\[
 \int_{\mathbb R}|\check\chi(ht)|(1+g|t|)^{15/2}\,dt
 \le C_\vartheta h^{-1}(1+g/h)^{15/2}.
\]
The same statement holds with the factor \(e^{-B\omega/2}\) for the midpoint: all fixed-order derivatives of \(e^{-Bh s/2}\chi(s)\) on \(s\in[1,2]\) are bounded uniformly in \(Bh\) by the exponential. Fourier integration is justified by the finite local Gibbs norms and the Schur bounds; this is a positive physical Bohr shell, not the zero-frequency envelope. Multiply the reflected estimate by the explicit \(\sin(k_\nu/2)\) from (2), then sum the six channels. On the Brillouin interval, \(|k_\nu\sin(k_\nu/2)|\lesssim |1-e^{ik_\nu}|^2\). This proves the mixed estimate and the quadratic claim in (1).

## 4. Quadratic is not zero, a predetermined sign, or a temporal estimate

An exact symmetry control uses any product Hamiltonian \(H=\sum_x H_x\) with real local pressure \(P_x\) and a strictly positive pressure Bohr line. Declare a real, reflection-even energy density
\[
 Q_x=H_x+\eta(2P_x-P_{x+e_1}-P_{x-e_1}),\quad
 J_{x+e_1/2}=\eta[H,P_x-P_{x+e_1}].
\]
Its divergence is exact, the current is bond-reflection-odd, and total energy is unchanged. On positive frequencies the density entry equals \(\eta |1-e^{ik_1}|^2 P(k)_{mn}\). Thus the interference coefficient is exactly \(\eta |1-e^{ik_1}|^2 \|P_k\|^2_{\vartheta,h}\), and can have either sign, with nonzero quadratic coefficient. This control does not assert both signs in the actual Wilson model, whose density is fixed. It falsifies inferring a sign or identically zero cross from reflection and conservation alone. The product [center-pressure soft-ladder control](2026-12-14-wilson-ambient-center-middle.md#5-fixed-homogeneous-countertest-to-using-the-new-spatial-bound-as-a-spectral-rate) can be used as \(H_x,P_x\): the same exact decomposition changes the soft line amplitude by a \(1+O(k^2)\) factor without suppressing its low positive spectrum. Ordinary zero-frequency subtraction does not kill this line.

The [deterministic replay](verify-wilson-quadratic-current-interference-2026-12-14.mjs) independently checks 244 face-centered phase matches, 344 odd half-grid Fourier sums, 48 exact sign/sharpness fixtures and 20 spatial-count/Bessel power controls. The analytic interacting current cutoff, thermal Gram and reflected mixed-band arguments establish (1); the fixtures are not a dynamical simulation or external review. In particular the result constrains cancellation at fixed \(h\) very close to rest, not at generic \(|k|\asymp h\) as \(h\to0\). A physical scalar multiplier would square on all terms of (1), and no bound on it is assumed. No inverse-\(5/2\), null exclusion, continuum physical scale or common gap. The next decisive work remains an actual interacting small-frequency bound, or a controlled spectral energy-current correlation beyond the reflection/spatial-moment estimates.
