# A signed physical-speed front for nonlinear differences in the compact Wilson coherent sector

December 12, 2026 UTC · Track A signed mechanism check · base bda7d78cc802a36219f5d111163099e46b445006 · classical restricted theorem, not a quantum spectral bound.

**Result.** In the exact two-plane coherent SU(2) sector of the compact Wilson Hamiltonian, the full nonlinear difference of two actual trajectories has a weighted physical energy bound whose continuum propagation speed is the Maxwell speed \(c\), not the larger speed of the unsigned force graph. The bound does not assume linear stability; it allows the previously certified exponentially growing, scalar-dark Floquet mode. A fixed-space-normalized local scalar difference outside that front is paid under explicit deterministic background envelopes. No statement identifies those backgrounds with the Wilson Gibbs law, bounds the scalar amplitude *on* the light front, or establishes an interacting stress-trace spectral bound. This test isolates a signed energy estimate worth trying on the physical thermal response and rejects the implication that trajectory instability alone defeats a sharp front.

## 1. Exact nonlinear difference, not a perturbative trajectory

Use the reducing family proved for the actual full classical compact Hamiltonian in [the coherent Wilson Floquet result, §1](2026-12-12-wilson-coherent-floquet-control.md#1-a-reducing-family-in-the-full-compact-classical-hamiltonian). At z-layer j, the 1- and 2-links are \(\exp(q_{1,j} I),\exp(q_{2,j}J)\) with perpendicular SU(2) axes, the third link is 1, and electric momenta are their \(\kappa \dot q\) on-axis values. Gauss is exact; the missing third-link force vanishes in the full equations. Take periodic z-spacing \(a\) and \(c=a\sqrt{\gamma/\kappa}\), and write \(H\) up to transverse area with kinetic \(\kappa\sum_j|\dot q_j|^2/2\), one-site potential \(V(q)=2\sin^2q_1\sin^2q_2\) times \(\gamma\), and each z-bond potential \(\gamma\sum_i(1-\cos(q_{i,j+1}-q_{i,j}))\).

Let q and \(\widetilde q\) be two actual solutions on \([0,T]\), individually satisfying \(|q_{i,j}|,|\widetilde q_{i,j}|,|\dot q_{i,j}|,|\dot{\widetilde q}_{i,j}|\le Ma\) merely on that interval. The theorem does not prove this amplitude envelope for arbitrary data. Require \(2Ma\le\pi/3\), \(c\) fixed, and a fixed positive comparison frequency \(\Omega\). Put \(u=(\widetilde q-q)/a,\ v=\dot u,\ s_j=(u_{j+1}-u_j)/a\). Mean-valuing the exact sine force and one-site gradient gives
\[
 \dot u_j=v_j,\qquad
 \dot v_j=\frac{c^2}{a}(A_js_j-A_{j-1}s_{j-1})-W_j u_j,\qquad
 \dot s_j=(v_{j+1}-v_j)/a.
\]
The diagonal \(A_j\) is the average of cosine of the two interpolated bond angles (one per color). The symmetric \(W_j=(c^2/a^2)\int_0^1 \mathrm{Hess}\,V(q_j+\theta(\widetilde q_j-q_j))\,d\theta\). They are exact for a finite difference even if the two solutions are not infinitesimally close. The stated envelopes imply \(I/2\le A_j\le I\), \(\|\dot A_j\|\le4M^2 a^2\), \(\|W_j\|\le12c^2M^2\): use \(|\sin|\le|\cdot|\) for the time derivative and the diagonal 4/off-diagonal 8 coefficients of the one-site Hessian. No positivity of \(W_j\) is used.

## 2. Signed bond summation retains the physical speed

Let S be the initial support of the difference in the node-and-bond grid, including bond support of \(s(0)\). Use \(w(x)=e^{2\mu d(x,S)}\) with exact ring distance, and \(\mu>0\). Let \(w_j,w_{j+1/2}\) be its values on the correct cell centers. The distance is 1-Lipschitz even across the periodic seam. Define the actual weighted difference energy
\[
 {\cal E}_\mu=\frac a2\sum_j\left(
 w_j(|v_j|^2+\Omega^2|u_j|^2)
  +c^2w_{j+1/2}s_j\cdot A_j s_j\right).
\]
Its flux contribution after summation by parts is exactly
\[
 c^2\sum_j \big[(w_j-w_{j+1/2})v_j-
                 (w_{j+1}-w_{j+1/2})v_{j+1}\big]\cdot A_j s_j .
\]
For unit weights this cancels completely, unlike an absolute force graph. For each actual incident endpoint \(e\) at distance \(a/2\) from its bond center \(b\),
\[
 |w_e-w_b|/\sqrt{w_e w_b}\le 2\sinh(\mu a/2).
\]
Use \(X=\sqrt{w_j}v_j,\ Y=c\sqrt{w_{j+1/2}}A_j^{1/2}s_j\), bound \(A^{1/2}\) by one, and sum the two cyclic shifts by Cauchy–Schwarz. The absolute flux is at most \((4c/a)\sinh(\mu a/2){\cal E}_\mu\). The onsite contribution is at most \((\Omega+12c^2M^2/\Omega){\cal E}_\mu\); the coefficient derivative costs at most \(8M^2a^2{\cal E}_\mu\) by \(A\ge I/2\). It follows for the unweighted energy norm restricted to any node/bond set at distance at least R from S that
\[
 {\cal E}_{0,\ge R}(t)^{1/2}\le
 \exp\!\left(-\mu R+\Big[\frac{2c}{a}\sinh(\mu a/2)+C\Big]t\right)
 {\cal E}_0(0)^{1/2}.
 \tag{1}
\]
Here \(C=(\Omega+12c^2M^2/\Omega+8M^2a^2)/2\); initially the weighted and unweighted energies coincide. No gap, vacuum, omitted force, thermal color projection or continuum trajectory approximation was used. At fixed R,T and \(\mu=a^{-1/2}\), the exponent is \(-(R-ct)/\sqrt a+Ct+O(\sqrt a\,t)\). In particular finite changes, not just linearized ones, are negligible beyond \(ct+\eta\) for fixed \(\eta>0\) and bounded initial energy. The proof permits every relative sign of the nonlinear onsite Hessian. In the constant flat-wave comparator the exact dispersion is \(2c|\sin(ka/2)|/a\), with speeds approaching c; replacing c by a smaller universal speed is not justified. No smallness at \(R=ct\) follows.

## 3. What is and is not paid in the scalar normalization

At the coherent links, distribute the Wilson spatial plaquette energies consistently (fixed bond endpoint or a fixed symmetric split). The normalized electric \(\dot Q^2/2\) and magnetic \(c^2[V(aQ)+\sum_i(1-\cos(a^2D_+ Q_i))]/a^4\), with \(Q=q/a\), are the actual canonical local energy pieces in units \(a/\kappa\) times the energy density. The original density multiplies them by the declared \(\kappa/a\); no replacement by a raw plaquette norm is made. For a *source comparison* also assume the physical \(D_+ Q\), \(D_+\widetilde Q\) are bounded on the two trajectories, in addition to the amplitude and velocity envelopes. The bounded mean-value derivatives of these exact expressions then give, for either scalar sign, a local density difference at most \(C'(\kappa/a)(|u|+|v|+|s|)\). A fixed compactly supported z-smear separated by R (including its nearest involved bond centers) obeys (1) by spatial Cauchy–Schwarz in the measure \(a\sum\). The original prefactor is retained; at the usual logarithmic-scale reference it does not erase the fixed spacelike margin. This purely classical local density result is not the renormalized four-dimensional stress on the physical Hilbert space and is not claimed at the front.

The earlier coherent periodic solution with \(q_1=q_2=O(a)\) and \(\dot q=O(a)\) is within the background envelope and its growing low mode is not excluded. An interior growth rate simply contributes to the C t factor in (1); it proves no faster signal propagation. A gapless Maxwell comparator shares sharp propagation. Log-soft spectra, hidden Gauss singlets and a surviving neutral spectral response are not removed by an off-front light cone. Source normalization and rare field weights remain actual Wilson-law obligations, not inferred from this conditional deterministic bound. The central inverse-5/2 moment and dense-family threshold remain open.

**Attribution and next test.** Coupled compact Wilson rotors are canonical [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395), and lattice exponentially weighted propagation is standard in the [harmonic and anharmonic comparison literature](https://arxiv.org/abs/0712.3820); the explicit compact coherent sector uses the prior nonlinear derivation. The exact finite-amplitude difference and its signed, physical-speed coefficient are what is checked here, not a novelty or full-state claim. Next transfer the node-to-flux cancellation to the physical quantum signed source in its same-period Gibbs inner product and bound the curvature-dependent remainder **there**, including source weight and common hot energies. Without a new on-front amplitude estimate, even such a transfer would not pay the D1 shell. Do not continue refining coherent classical geometry as a surrogate.

[Verification fixture](verify-wilson-signed-coherent-energy-front.mjs): independent sine difference, mean Hessian quadrature and weighted energy/flux identities across 360 actual periodic configurations in the reducing variables, plus the flat dispersion check. Mathematical energy bounds are analytic; no quantum dynamics simulation or independent external review.
