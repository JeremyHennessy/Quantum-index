# Axial orbit screening of the actual Wilson divided stress derivative

December 15, 2026 UTC · Track A C/D1 · Base f2af32534effd919b15233e8425a11f82ebe141c. Actual filled SU(2) cubic tori \(4\mid L\), \(L\ge8\); unchanged Gauss law, original period, and ordered hot reduction at each finite graph. All conditional laws are disintegrations of the true stationary interacting \(\pi_z\), not a substituted time evolution.

**Result.** Condition on the entire axial-rotation orbit of the physical links and horizontal momenta. The full native kinetic divided derivative has **zero conditional mean**. Its conditional covariance is exactly a local magnetic Hessian test; it remains zero for edge supports sharing no face, despite the correlated retained orbits. For the original complete signed divided derivative the remaining conditional mean has a uniform norm bound \(C z^3\|\nabla_{\rm lat} f\|_1\), identically zero at rest. The angular fluctuation of that complete derivative is bounded in volume-independent spatial square norm. These are static bounds on the derivative and its actual conditional parts, not the missing small positive physical frequencies.

## 1. True orbit conditioning and the Hessian identity

At every edge with \(I_e=|p_e|>0\) let \(X_e=2I_e\partial_{\theta_e}\) be the native free edge generator, so \(L_0=\sum_e X_e\). The [local circle construction](2026-12-15-wilson-hot-local-orbit-annulus.md) applies simultaneously at all edges: the edge rotations are the commuting free \(|p_e|\) Hamiltonians, invariant under gauge and preserving source and target Gauss term separately, kinetic energy, and reduced Liouville volume. The null-momentum set is null. This is the familiar setting of [Hamiltonian reduction](https://www.sciencedirect.com/science/article/pii/0034487774900214); the explicit Gauss preservation is what is used here. Write \(Q_A\) for conditional expectation on the full torus orbit under \(\pi_z\). Given that orbit, integrate over its independent-angle Haar lift with density proportional to \(\exp(zP)\), \(P=\sum_p F_p\), by disintegrating the angle-invariant \(\pi_0\) and then tilting. The Haar lift is valid even if an orbit has additional isotropy: all tested functions pull back to periodic functions, and the equalities are for their orbit pushforward. The density is **not** approximated by a product; the Haar reference only on the angle parameters is a product. This is not the conditional law on the auxiliary radii and cannot be exchanged with it.

Let \(a_e=(f_x+f_y)/2\), \(X_a=\sum_e a_e X_e\). In the source convention \(V T_f=\{P,T_f\}=X_a P\) and the native signed derivative is \(D_S=X_aP+L_0\sum b_pF_p\), \(b_p\) the four-corner mean. In particular \(D_T=X_a P\). Since the \(I_e\) are fixed on the orbit, invariant differentiation of the conditional Gibbs density gives
\[
 Q_A X_aP=0,\qquad
 Q_A[(X_aP)(X_{\tilde a}P)]=-z^{-1}Q_A(X_a X_{\tilde a}P),\quad z>0.
\]
No diagonal approximation was made. If no face meets both edge supports the second derivative vanishes identically. This pays both conditional and retained-mean terms of the **equal-time** covariance for such separated kinetic derivatives (not for the kinetic source itself nor its evolving derivative).

The existing conditional center law is finer than the axial orbit: the pointwise momenta are kept and a \(\pi\) rotation on a link gives its center flip. In particular \(|Q_A X_eX_lF_p|\le C z I_e I_l\) by averaging the one-face sign mean O(z) after writing the second derivative as a bounded face coefficient with the same character. Outside \(e,l\in p\) the derivative is zero. Therefore the Hessian identity and bounded face incidence give \(\|D_T(f)\|_2\le C\|a\|_2\), using uniform actual Gaussian moments. In fact the conditional bound is \(C\sum_e |a_e|^2 I_e^2\) in squared norm. The \(1/z\) loss cancels against the actual face-sign debit. No cluster approximation to the determinant is needed.

## 2. The signed retained derivative begins at a cubic gradient debit

For \(e\in p\), orbit integration by parts gives
\[
 Q_A X_eF_p=-z\sum_{r\ni e} Q_A[F_p X_eF_r].
\]
For \(r\ne p\), the product has the two distinct face characters; the previously proved exact sign law gives its conditional mean \(O(z^2 I_e)\) uniformly after fixing adjoint links and momenta. For \(r=p\), use a second exact orbit integration by parts:
\[
 Q_A[F_p X_eF_p]=-\tfrac z2\sum_{r\ni e}Q_A[F_p^2 X_e F_r].
\]
The integrand on the right has one nontrivial face character, hence is \(O(zI_e)\) after sign averaging. Consequently \(|Q_A X_eF_p|\le C z^3 I_e\); in particular the would-be linear orbit term vanishes even for genuinely nonflat retained data. The sign bounds pass to \(Q_A\) by the tower property, since the orbit is unchanged by those actual center flips and \(I_e\) is orbit measurable.

Use the exact identity \(\sum_{p\ni e}Q_A X_eF_p=0\) to subtract the two-endpoint \(a_e\) from each \(b_p\) in the magnetic part of \(Q_A D_S\). On each plaquette, \(|b_p-a_e|\) is at most a fixed sum of neighboring first differences of f. Summing with bounded incidence and using the uniform \(L^2\) momentum at each edge gives
\[
 \|Q_A D_S\|_2\le C z^3\|\nabla_{\rm lat}f\|_1 .
\]
This vanishes exactly at rest and does not require cancelling spatially distant orbit means statistically. It is not an \(\ell^2\) bound on those remaining means, and no lower or sharpness of the cubic coefficient is asserted.

## 3. Actual conditional fluctuation and limits on spectral use

At each retained orbit the angle interaction is bounded and finite range. A change in one neighboring angle alters the one-angle conditional Boltzmann field by at most \(Cz\) times the number of shared faces. The resulting total variation influence matrix has row and column sums O(z) by normalization of the conditional density and the bounded number of neighbors. [Föllmer's conditional covariance inequality](https://doi.org/10.1016/0022-1236(82)90053-2) applies to these compact angle spins. For a face of \(D_S\) the angle oscillation is bounded by \(C\sum_{x\in p}|f_x|\sum_{e\in p} I_e\) (only the four angle inputs occur). Conditional variance and then actual Gaussian moments give
\[
 \|(1-Q_A)D_S\|_2\le C\|f\|_2 .
\]
Together these give the exact-source upper \(C(z/\ell_0)(\|f\|_2+z^3\|\nabla_{\rm lat}f\|_1)\) on any strict annulus with inner edge \(\ell_0>0\), via \(u^2\mu_S=z^2\mu_{D_S}\). This crude bound is **not** a replacement for the more frequency-selective primitive estimates; its significance is the exact kinetic cancellation and the smaller, gradient-dependent signed retained source. For normalized smooth broad profiles the gradient in \(\ell^1\) can still grow as \(a^{-1/2}\) across a fixed 3D physical torus. Neither \(Q_A\) nor \(1-Q_A\) is assumed to commute with the true generator.

In particular the center-even torque of a free magnetic primitive still survives this stronger orbit conditioning. On the ordinary nonresonant collinear [same-face chart](2026-12-14-wilson-hot-sign-innovation.md), the same-face torque is proportional to \(\sin^2\phi/\lambda^2\); averaging its phase gives a nonzero constant multiple of \(1/\lambda^2\), depending on the retained lengths. This obstructs using the derivative mean cancellation to discard the complete resolvent correction. Maxwell has a cancellation of comparable qualitative type and is gapless; log-soft spectral laws, hidden channels and genuinely gapped thermal extensive controls are unresolved by this upper. No inverse-5/2 moment or physical threshold follows. Next distinguish true interacting propagation of this angle-zero mean from pure action derivatives using a source-weighted connected estimate, not repeated phase averaging.

[Deterministic controls](verify-wilson-hot-axial-derivative-screen-2026-12-15.mjs): 6,720 edge stars, 6,720 all-face parity checks, 26,880 gradient-stencil terms and 12 periodic two-angle integration identities. These support the geometry and algebra, not empirical Wilson dynamics or external peer review.
