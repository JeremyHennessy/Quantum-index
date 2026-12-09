# Nearly flat interacting compact Wilson fields can still carry a soft normalized neutral signal

December 9 UTC · Track A C/D1, actual compact open-square falsification control. The [fixed physical tilt result](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md) proved a soft thermal band with a fixed magnetic potential and did not force its raw plaquette to become flat. Here the physical magnetic pinning grows without bound, the raw plaquette deficit tends to zero in probability, and an actual magnetically normalized source **still** has a populated collapsing positive-frequency band. The weight survives discarding all configurations outside a fixed bound on the **scaled** curvature action, not just a bound on the raw field. The proof keeps the exact original thermal normalizer and gives an explicit limit from a half-line oscillator. It refutes a local flatness-plus-rarity route by itself, not the fixed isotropic four-dimensional theory.

## 1. Genuine two-coupling Wilson page and the ordered limit

Use the same four-edge open SU(2) square and exact physical character space as the cited result. In the Haar-conjugate Dirichlet sine basis on \(0<\theta<\pi\), the spatial half trace is \(V=\cos\theta\). Fix an original physical period \(L>0\), choose \(\nu>0\) small and \(G\ge1\), put \(\epsilon=\nu/\sqrt G\), and on the actual lattice \(a=L/N\) use
\[
 \beta_t=\frac{2}{a\epsilon^2},\quad u=aG,\quad
 K_a(n)=\left(\frac{I_n(\beta_t)}{I_1(\beta_t)}\right)^4,\quad
 A_a=\frac{e^{uV/2}K_a e^{uV/2}}{\|e^{uV/2}K_a e^{uV/2}\|}.
\]
At every finite page this is the real positive Wilson temporal convolution on the four links, exact Gauss projection, and spatial Wilson magnetic multiplication; no harmonic substitute is used in its construction. Use the actual bounded site mark \(P_G=G(1-V)\). Up to a constant and sign it is the derivative with respect to \(\log G\) of the actual magnetic term with the kinetic coefficient held fixed, not a free choice of a new oscillator observable. The ordinary single-directed forward mass uses positive Bohr gaps, lower-end Gibbs weight, and original \(Z_a=\operatorname{Tr}A_a^N\); we do not count the reverse orientation or the zero atom. \(P_G\) is not the native four-dimensional normalized stress section.

Take \(a\downarrow0\) first at fixed \(L,G,\nu\). This is the exact [Bessel/compact-resolvent and original heat-trace limit](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md#2-recover-the-interacting-clock-including-its-partition) with previously fixed \(g=G,\epsilon=\nu/\sqrt G\). Each original spectral projection of a fixed finite index, its physical energy difference, and trace-normalized Gibbs weight converge. For these fixed parameters the source is bounded, so the corresponding site matrix elements and Gibbs diagonal expectations converge too (for the diagonal, take a finite Gibbs sum then use uniform trace-tail domination). The unshifted limiting Hamiltonian may be written
\[
  -\epsilon^2\partial_\theta^2+G(1-\cos\theta).
\]
A constant shift cancels in the normalizer and all Bohr frequencies. This argument does not require the previous fixed-\(G\) estimates to be uniform in \(G\).

## 2. Strong magnetic pinning with nonvanishing source normalization

Next let \(G\uparrow\infty\) holding \(L,\nu\) fixed. Put \(y=\sqrt G\,\theta\). The genuine conjugate operator and source are
\[
 H_G=-\nu^2\partial_y^2+U_G(y),\qquad P_G=U_G(y)=G(1-\cos(y/\sqrt G)),\qquad 0<y<\pi\sqrt G .
\]
Dirichlet conditions remain at both ends. On this interval
\[
 2y^2/\pi^2\le U_G(y)\le y^2/2,\qquad U_G''(y)=\cos(y/\sqrt G)\le1.
\]
On each fixed compact interval the potential tends uniformly to \(y^2/2\). The limit is the Dirichlet half-line oscillator \(H_*=-\nu^2\partial_y^2+y^2/2\).

For clarity, the operator convergence needed here follows by min–max and compactness, not by a pointwise spectral guess. For each index take a compactly supported smooth form-domain approximation of the corresponding finite span for \(H_*\); for large \(G\) these supported trial vectors give the limiting upper bound on the eigenvalues. Conversely the bounded eigenvalues give fixed-\(\nu\) bounds on the Dirichlet derivative norm and on \(\int y^2|\psi|^2\). Zero extensions have uniformly small \(L^2\) tails, and the one-dimensional compact embedding on each bounded interval gives convergent subsequences in \(L^2(0,\infty)\) preserving orthogonality. Their weak eigen-equations converge against compact smooth tests. The form limits are in the Dirichlet domain, which gives the reverse min–max bound for each finite index. Simplicity (one-dimensional ODE with a fixed vanishing left endpoint) fixes the projection limit. Comparison with the half-line oscillator of potential \(2y^2/\pi^2\) by zero extension gives a uniform lower eigenvalue bound \(c\nu(k+1)\), and a compact trial gives a uniform upper bound on the first eigenvalue for large \(G\). Hence the **full** heat trace converges by dominated sums, including after vacuum shifting.

For the unbounded limit of the actual source, the eigen-equation and Dirichlet integration by parts give for normalized \(\psi_G\) at eigenvalue \(E_G\)
\[
 E_G^2=\nu^4\|\psi_G''\|_2^2+\|U_G\psi_G\|_2^2
        +2\nu^2\int U_G|\psi_G'|^2-\nu^2\int U_G''|\psi_G|^2 .
\]
No boundary contribution survives, so \(\|U_G\psi_G\|_2^2\le E_G^2+\nu^2\). A tail in a fixed-index source matrix element is then \(O(1/R)\) beyond \(y=R\), by this estimate on one vector and the quadratic form bound on the other. Locally the potential converges uniformly and both eigenvectors converge in \(L^2\). Thus these matrix elements converge to those of \(P_*=y^2/2\) on the genuine limit eigenbasis. For \(U_G1_{U_G\le K}\) at any fixed \(K>0\) the same conclusion for \(P_*1_{P_*\le K}\) follows by bounded pointwise convergence except at the single threshold point and strong eigenvector convergence with zero extensions.

**Uniform actual normalized tail.** The displayed integration-by-parts inequality holds for any Dirichlet \(H^2\) test \(\varphi\) with \(\|H_G\varphi\|^2\) in place of \(E_G^2\). For an eigenstate use it first on \(\psi_G\); the same identity bounds \(2\nu^2\int U_G|\psi_G'|^2\le E_G^2+\nu^2\). Since \((U_G')^2\le2U_G\) and \(|U_G''|\le1\), the equation
\[
 H_G(U_G\psi_G)=E_G U_G\psi_G-\nu^2(2U_G'\psi_G'+U_G''\psi_G)
\]
has norm at most \(C(E_G+\nu)^2\), with an absolute constant. Apply the inequality again to the Dirichlet test \(U_G\psi_G\): \(\|U_G^2\psi_G\|^2\le C(E_G+\nu)^4\). The same constants work for every \(G\ge1\) and \(0<\nu\le1/2\). To normalize, trial Dirichlet vectors supported in \([0,1]\) give the first \(\lfloor1/\nu\rfloor\) eigenvalues at most \(\pi^2+1/2\), since \(U_G\le y^2/2\). Hence \(Z_G\ge c_L/\nu\). The oscillator lower eigenvalue bound gives \(\sum_k e^{-LE_k}(E_k+\nu)^4\le C_L\sum_k e^{-Lc\nu(k+1)/2}\le C'_L/\nu\). Combining proves \(\operatorname{Tr}(e^{-LH_G}U_G^4)/Z_G\le C''_L\) **uniformly in both parameters**. This conclusion extends to the \(a\downarrow0\) limit of the original Wilson Gibbs fourth moment at each fixed \(G,\nu\), since \(P_G^4\) is a bounded site insertion there. No simultaneous estimate justifying arbitrary mesh schedules is asserted.

As a result the original mean raw deficit is at most \(C_L/G\) after the mesh limit, by the fourth moment. For any fixed positive raw threshold its probability vanishes as \(G\uparrow\infty\), uniformly at small \(\nu\) after that mesh limit. The limiting soft response below is not due to finite probability of nonflat raw fields.

## 3. Exact surviving all-energy weight, even within the scaled curvature cap

The half-line oscillator is the odd subspace of the full oscillator, under odd isometric extension. By the elementary Hermite recurrence ([NIST DLMF §18.9](https://dlmf.nist.gov/18.9), [§18.39](https://dlmf.nist.gov/18.39)), its levels indexed \(k=0,1,\ldots\) have gap \(\Delta_\nu=2\sqrt2\,\nu\); the only off-diagonal positive frequencies of \(P_*\) are these adjacent transitions. Their matrix elements have squares \(\nu^2(2k+2)(2k+3)/8\). With \(q=e^{-L\Delta_\nu}\) the exact full forward weight is
\[
 w(L,\nu)=(1-q)\sum_{k\ge0}q^k\,\frac{\nu^2(2k+2)(2k+3)}8
          =\frac{\nu^2(3+q)}{4(1-q)^2}
          \ \longrightarrow\ \frac1{8L^2}
            \quad(\nu\downarrow0).
\]
In particular, for the band \([\Delta_\nu/2,2\Delta_\nu]\) a finite sum of adjacent transitions gives a lower bound at each preceding page, passes to the ordered limits, and increases to \(w(L,\nu)\) when all such pairs are admitted. We assert this **liminf**, not convergence of every finite-page nonadjacent contribution. Each fixed finite set of states has vanishing share as \(\nu\to0\); thermally occupied excitations, not just the vacuum leg, are essential.

Moreover choose \(K=K(L)<\infty\) independently of sufficiently small \(\nu\) and \(G\). On the **actual Wilson page** the difference between \(P_G\) and \(P_G1_{P_G\le K}\) has forward square-root weight, in any band, at most
\[
  \left[\operatorname{Tr}(\rho_{a}P_G^2\,1_{P_G>K})\right]^{1/2}
  \le K^{-1}\left[\operatorname{Tr}(\rho_{a}P_G^4)\right]^{1/2}.
\]
Here \(\rho_a=A_a^N/Z_a\) and the bound is row/column Hilbert–Schmidt Cauchy–Schwarz on the Gibbs-weighted transition amplitudes, not a cancellation assumption. The preceding genuine tail estimate bounds its mesh-limsup by \(C_L/K\). Choose \(K\) making this less than half the limiting square-root mass, then use the triangle inequality to prove that the capped actual source still has a strictly positive lower band weight in the declared order. For all configurations where this capped mark is nonzero, \(1-V\le K/G\). Raw flatness, a paid normalized single-source tail, and nonzero strong physical pinning are simultaneously consistent with surviving neutral propagation.

## 4. Consequence, and strict boundary of the negative result

One may set \(\nu=s/(2\sqrt2 L)\) at each fixed \(L\) in the two earlier limits. Then \(q=e^{-s}\), and the norm of the \(L P_G\) source in the forward band tends from below to a nonzero value (its limiting weight is \(s^2(3+e^{-s})/[32(1-e^{-s})^2]\)). The reference [four-mode filter](2026-12-09-native-four-mode-weighted-geometric-cut.md) is of order \(L^7\) at \(s/L\) as later \(L\) grows. This uses a deliberately tuned anisotropic family and a particular local magnetic mark, not a limit of the original chosen stress source. On a fixed physical one-block clock a symmetrically guarded placement multiplies a forward weight by \(e^{-b\omega}\), which approaches one on this scale, so ordinary positive packet guards alone do not remove the example.

This square does not cover fixed isotropic couplings, volume growth, complete normalized stress identity, or the stated order of the Yang–Mills continuum problem. It does rule out inferring suppression of the normalized neutral signal from small raw curvature plus isolated rare-bad-field deletion even with a strong interacting magnetic potential and a true physical window. The needed mechanism must use more of the precise Wilson dynamics or the complete selected signed source. No mass-gap proof or scientific priority claim.

[Reproducible checks](verify-wilson-pinned-typical-neutral-oscillator.py) independently reconstruct the ladder and heat sums and test representative finite pinning numerically. They certify neither the Yang–Mills limit nor independent referee acceptance.
