# An exact signed Wilson bridge matching and its residual all-state shell budget

December 11, 2026 UTC · Track A D1/C · base 812ff061885570579f2385cca5b543bdaa90a0d6.

**Result.** In the connected compact [Wilson bridge control](2026-12-11-wilson-connected-holonomy-source-transfer.md), the complete signed derivative along a specified four-coupling direction can cancel the first-order transmitted term **for every original physical label**, not just one selected transition. A bare magnetic-and-electric matching leaves an unsuppressed term. Matching the actual dressed temporal coupling removes it, leaving a moving-support contribution with an exact \(\sinh^2(a\omega/2)\) factor. On the original finite period the physical, positive-frequency marked packet is differentiable even through the infinite-dimensional zero-transfer complement; the first-order coefficient obeys a same-period, all-state squared shell budget \(O(a^2\delta^4)\) in the declared variation. This is a positive-perturbation result at fixed regulator for a signed anisotropic scale source, **not** a statement for the four-dimensional isotropic stress or a uniform finite-perturbation infrared bound.

## 1. Actual Wilson coupling derivatives

Use the two self-link spatial rails \(U,V\), connector \(P\), spatial bridge strength \(\kappa>0\), spectator rail temporal coupling \(b>0\), added rail temporal coupling \(u\) and connector temporal coupling \(v\). Only these couplings vary; the physical gauge projection, exact group factors and the original period remain. Normalize each temporal Wilson kernel by its Haar integral. The [positive site transfer](https://bib-pubdb1.desy.de/record/396349) is \(T\). Let \(c_\kappa=\int e^{\kappa\mathrm{Tr}(g)/2}dg\) and \(S=T/c_\kappa\). For a derivative of the unnormalized Wilson action, the omitted scalar-normalization derivatives multiply the instantaneous transfer itself, so they do not contribute to the nonzero-frequency crossed source considered below.

Write \(I=I_\kappa\) for the earlier exact isometry into the physical site space at \(u=v=0\), \(R=\operatorname{diag}(r_i)\), \(r_i=I_{i+1}(b)/I_1(b)\), \(S_0=IRI^*\), and \(C\) for multiplication by the spectator fundamental character. The added rail amplitude multiplication is \(A_U=\chi_1(U)/2\), and \(\alpha(\kappa)=I_2(\kappa)/(2I_1(\kappa))\). Thus \(I^*A_U I=\alpha C\). The two derivative kernels on the **whole** physical site space, including the kernel of \(S_0\), are
\[
 \partial_u S|_0=M=A_U S_0 A_U,\qquad \partial_v S|_0=0.
 \tag{1}
\]
For the first identity, the free active temporal gauge link averages the half-trace plaquette insertion to \(\chi_1(U_t)\chi_1(U_{t+1})/4\), independently of the other variables. For the second it occurs once in the fundamental representation of the connector temporal plaquette, and its Haar integral is zero. This proves (1) before compression. The spectator action is the ordinary single rail in this subsection; equation (1) does not require a finite representation truncation.

The exact derivative of the spatial-bridge isometry is \(I'=(w-c'_\kappa/c_\kappa)I/2\), with \(w=\mathrm{Tr}(UPV^{-1}P^{-1})/2\). Therefore \(I^*I'=0\) (conditionally centered) and
\[
 I'^*A_U I=\tfrac12\alpha' C,\quad
 I^* M I=\alpha^2 C R C,\quad I'^* M I=\tfrac14\partial_\kappa(\alpha^2 C R C).
 \tag{2}
\]
The first uses commutation of the two multiplication operators in the physical configuration, not commutation with the Wilson transfer. The \(\kappa\) derivative in the last formula holds \(b\) fixed.

Consider the **complete declared coupling derivative**
\[
 D=-b\partial_b+\eta\kappa\partial_\kappa+
          \gamma u\partial_u+v\partial_v,\qquad
 \gamma=1-\eta\kappa\partial_\kappa\log(\alpha^2).
 \tag{3}
\]
Here \(\eta\) is fixed. This matches \(b\,u\,\alpha^2\) along the coupling direction. All nonzero marks from this variation are included; \(\gamma\) may be signed. Holding the bridge fixed is \(\eta=0\). A natural unmatched comparison uses \(\gamma=1\) also when the bridge coefficient varies. Neither is assumed to be the complete continuum stress tensor. The time-step \(a>0\) used for measuring physical energies is recorded independently.

## 2. Transition derivative including the rotating positive support

Let \(\psi_i(u,v)\) be the real normalized moving eigenvectors from distinct positive \(r_i\) near zero added couplings (each fixed nonzero eigenvalue is isolated at the finite regulator). Write \(\psi_i^0=I\chi_i\), \(d=r_j-r_i\) and \(m_{ij}=(\alpha^2 C R C)_{ij}\). At \(u=v=0\), \(\langle\psi_i,D S\psi_j\rangle=0\) when \(i\ne j\). The direction \(v\) has zero first coefficient since (1) is zero identically in \(b,\kappa\) along the two-coupling boundary. From differentiating the eigenvector equation along \(D\),
\[
 \langle\psi_i,D S\psi_j\rangle=(r_j(u,v)-r_i(u,v))\langle\psi_i,D\psi_j\rangle.
\]
The ordinary first \(u\)-variation \(\xi_j\) of \(\psi_j\) has \(\langle\psi_i^0,\xi_j\rangle=m_{ij}/d\) for \(i\ne j\), and its component in the actual null complement is \(Q M I\chi_j/r_j\), \(Q=1-II^*\). When differentiating the moving eigenvector along \(\kappa\) the null component cannot be omitted. The extra two terms relative to differentiating \(m_{ij}/d\) are
\[
 -\langle I'\chi_i,\xi_j\rangle+\langle\xi_i,I'\chi_j\rangle
    =\tfrac14 (\partial_\kappa m_{ij})(1/r_i-1/r_j)
\]
using (2). Combining terms gives the exact coefficient
\[
 \left.\partial_u\langle\psi_i,D S\psi_j\rangle\right|_0
 =d\,(-b\partial_b+\eta\kappa\partial_\kappa+\gamma)(m_{ij}/d)
     +\eta\kappa\,(\partial_\kappa m_{ij})\,\frac{d^2}{4r_i r_j}.
 \tag{4}
\]
This identity is on the eigenvectors of the actual site transfer, not a coordinate chart with frozen support. Perturbation theory here is at isolated positive \(r_i,r_j\); no uniform gaps at all energies are assumed.

The unperturbed \(C\) has entries connecting neighboring highest weights by Clebsch–Gordan, so the only off-diagonal pairs in \(m_{ij}\) are \(j=i\pm2\). The [modified Bessel recurrence](https://dlmf.nist.gov/10.29.E1) now yields a simultaneous exact comparison:
\[
 \frac{m_{i,i+2}}{r_{i+2}-r_i}
 =-\alpha^2\,\frac{b}{2(i+2)}
\]
rather than a low-spin or large-\(b\) expansion. The first term in (4) vanishes exactly for (3) on **all** these pairs. The remaining signed coefficient on \(0<\omega= a^{-1}\log(r_i/r_{i+2})\) is
\[
 \eta\kappa(\alpha^2)'r_{i+1}\sinh^2(a\omega/2).
 \tag{5}
\]
At \(\eta=0\) even this term vanishes (complete first-order cancellation). For the unmatched \(\gamma=1\), the coefficient is instead \(\eta\kappa(\alpha^2)' r_{i+1}(1+\sinh^2(a\omega/2))\). This strictly tests the difference: \(\alpha'=\tfrac12\operatorname{Var}_\kappa(\cos\theta)>0\), since \(\alpha=\tfrac12\mathbb E_\kappa\cos\theta>0\) for \(\kappa>0\). The direct spatial bridge score was scalar upon compression at zero added couplings; that fact alone cannot justify dropping its moving-frame response. The \(\sinh^2\) term is lost if one ignores the \(Q M/r_j\) corrections.

## 3. Actual original-period shell through the zero-transfer complement

Use an even original \(N\ge14\), two genuine integer heat blanks \(L,H\ge1\) with \(L+H=N/2-1\), and a fixed real \(g\), \(0\le g\le1\), smooth and compactly supported in \((0,\delta)\). The physically scaled signed one-step source here is \(J=D S/a\). Define the exact shell packet in \(S_2\) by
\[
 z=(\operatorname{Tr}S^N)^{-1/2}\,
      \Phi(S_{\mathrm{left}},S_{\mathrm{right}})J,\qquad
 \Phi(x,y)=x^L y^H g(a^{-1}\log(x/y))
\]
on the positive quadrant. The same product used in the path construction gives powers of the actual \(S\) with the complete mark between them. One can introduce a smooth compact cutoff in the two spectral coordinates equal to one on the transfer spectra under consideration. Set the symbol to zero when \(x\le0\) or \(y\le0\). Since the filter forces a compact ratio range, \(\Phi\) vanishes in neighborhoods of nonzero points on each axis. At the origin it is homogeneous of degree \(L+H\ge6\) in the occupied cone, with smooth angular factor, hence its extension is \(C_c^5\). This is why a genuine two-sided heat support is used; a bare transform \(g(\log(x/y)/a)\) is not continuous at the zero-transfer corner.

For bounded self-adjoint \(S\), left and right multiplications commute as bounded self-adjoint operators on \(S_2\). Fourier inversion and bounded-perturbation Duhamel applied to \(\exp(i(t S_\mathrm{left}+sS_\mathrm{right}))\) give a first derivative with a quadratic remainder controlled at the fixed regulator by the finite second Fourier moment of the smooth compact symbol. Indeed five derivatives in two dimensions suffice for \(\iint (|t|+|s|)^2|\widehat\Phi(t,s)|\,dt\,ds<\infty\). One may integrate the Duhamel remainders directly; no norm derivative of \(\log S\) at zero is needed. The original smooth compact finite-lattice kernels for \(S,J\) have Taylor expansions also in \(S_2\), by bounded integrands at fixed \(b,\kappa\); \(\operatorname{Tr}S^N\) is smooth by Schatten products. This supplies an \(S_2\)-Taylor expansion of the **whole** packet, not an exchange of an infinite moving-eigenvector sum and a derivative.

At zero added couplings the packet itself is zero. Indeed \(J_0\) is diagonal inside the positive support and otherwise crosses to the kernel, so \(\Phi(r_i,r_i)=0\) and \(\Phi=0\) on the axes. Along \((u,v)=\epsilon(u_0,v_0)\), the derivative between two isolated positive eigenvectors is therefore obtained from (4) with the reference heat weights; differentiating those eigenvectors or normalization outside the zero packet contributes nothing. For matrix entries with one or both sides in the null space, the derivative is zero as well. To verify this last fact directly, the \(S_\mathrm{left}\) derivative uses first divided differences of \(\Phi(\,\cdot\,,y)\) multiplying \(M_{ik}(J_0)_{kj}\), and the \(S_\mathrm{right}\) derivative the analogous differences multiplying \((J_0)_{ik}M_{kj}\). If a fixed coordinate is zero the whole corresponding function is zero. In the other term the only nonzero \(J_0\) entry either has the same positive eigenvalue on both sides (\(\Phi(r_i,r_i)=0\)), or comes from the zero space, where the relevant derivative on the axis is zero. The term \(\Phi\,\dot J\) is zero on both axes. This argument also covers the infinite-multiplicity zero space, since the Hilbert–Schmidt norm derivative has already been justified before taking matrix elements.

Consequently the actual physical packet has \(z=\epsilon u_0 z^{[1]}+O(\epsilon^2)\) in \(S_2\) at fixed regulator and filter, and its only first-order entries are the positive \(i\to i+2\) pairs in (5), with normalization \(Z=\sum_i r_i^N\). Since \(r_{i+2}\le r_i\) and \(r_{i+1}\le r_i\), one obtains
\[
 \|z^{[1]}\|_2^2
 \ \le\ \left(\frac{|\eta|\kappa|(\alpha^2)'|}{a}\right)^2\sinh^4(a\delta/2)
       \left[Z^{-1}\sum_i r_i^{2L+2H}r_{i+1}^2\right]
 \ \le\ \left(\frac{|\eta|\kappa|(\alpha^2)'|}{a}\right)^2\sinh^4(a\delta/2).
 \tag{6}
\]
Here \(2L+2H=N-2\); the last factor is at most one even if the spectator heat trace is large. This proves the fixed-regulator bound on \(\lim_{\epsilon\downarrow0}\|z\|_2^2/\epsilon^2\) for strictly positive \(u_0,v_0\), including emerging levels. With the bridge fixed \(\eta=0\), the actual packet is \(O(\epsilon^2)\) in amplitude, not just after projecting onto finitely many low labels. For a moving bridge the coefficient in (6) is \(O(a^2\delta^4)\) when \(a\delta\le1\). Its derivation does not keep only vacuum or any bounded common-energy band; the **remainder** potentially depends strongly on \(b,\delta,N\) and support, so (6) is not a uniform finite-\(\epsilon\) bound.

## 4. Scope, precedent and verification

The complete signed coupling direction (3) is a concrete native plaquette variation, but it is matched **to this thin connected bridge**. The identity \(r_i-r_{i+2}=2(i+2)r_{i+1}/b\) is classical Bessel algebra. The new comparison here is its use with the whole signed bridge mark and the nontrivial null-support derivative, followed by a two-sided regularized shell estimate. The smoothing step uses standard Fourier/Duhamel operator perturbation (see [Peller's survey](https://arxiv.org/abs/1509.02803)); no priority is asserted. A suitable gapless spectator can have small frequencies even when the first derivative is canceled. The result does not exclude coherent curvature, hidden light modes or rare normalization costs; it does not pay the unchanged exterior means of the connected isotropic law. In particular it is a zero-momentum Bohr test, not the physical annular near-null test at nonzero momentum. One must still prove a Wilson-specific bound for the complete isotropic signed source, including whatever survives beyond a matched first variation, before touching the inverse-5/2 target or common physical threshold.

[Independent finite controls](verify-wilson-bridge-matched-signed-scale.mjs): 175 Bessel ratio and differentiated-ratio checks by positive series; 144 direct eigenvector re-diagonalization checks of matched and bare coefficients on a synthetic compact-isometry model; 24 emerging-level heat checks and 60 same-period coefficient shell checks. They verify algebra and scope, not the full Wilson regulator numerically and not independent external referee approval.
