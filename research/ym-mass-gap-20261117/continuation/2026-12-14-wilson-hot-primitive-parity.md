# The native Wilson clock: a stronger low-band upper and the surviving same-face torque

December 14, 2026 UTC · Track A D1/C · base 8b126e8c80aa4cbccf2b3135d345e5969a1f579e. Same cubic compact SU(2) tori, original period, actual Gauss projection and ordered fixed-spatial-graph hot limit as the preceding papers. All classical norms below use the original interacting reduced Gibbs probability \(\pi_z\); \(z=Bg\ge0\) is sufficiently small. This is not the calibrated four-dimensional stress limit.

**Result.** For one centered plaquette trace in the unchanged interacting hot clock the squared mass on \(|u|\le a\), including its zero-frequency block, is at most \(C(a+\sqrt z)\) for \(0\le a,z\le1\) in the specified weak-coupling range, uniformly in spatial volume. The same local budget improves the previously proved momentum-averaged magnetic source estimate. For coherent packets, a center parity split bounds the conditional fluctuations of the free primitive and force defect in spatial square norm, except for an explicit center-even same-face magnetic torque that survives at \(z=0\) as a function (it enters the actual defect with prefactor \(z\)). No fixed-positive-coupling infrared summability is obtained.

## 1. Bounds for the true Gibbs norm of the free primitive

Let \(F_q=\tfrac12\operatorname{tr}U_q\), \(W=\sum_q(1-F_q)\) and \(L_z=L_0+zV\), \(V=-\langle\nabla W,\partial_p\rangle\), as in the [actual original clock](2026-12-14-wilson-hot-gauss-dynamics.md). \(\Phi_0^t\) is used as a test map, not as the interacting evolution or as a measure-preserving map of \(\pi_z\). Put
\[
 A_{q,T}=T^{-1}\int_0^T F_q(\Phi_0^t)\,dt,\qquad
 Y_{q,T}=-\int_0^T(1-t/T)F_q(\Phi_0^t)\,dt,\quad T\ge1 .
\]
The [two-cycle result](2026-12-14-wilson-hot-two-cycle-resonance.md) controls the actual-law small ball \(\mathbb P_{\pi_z}(|\lambda_m|\le r)\le C r\), \(0<r\le1\), for each \(\lambda_m=2\sum_{e\in q}m_e|p_e|\), and the sixteen-term free expansion with bounded coefficients. No mixing or independence is imposed on the link or auxiliary radial law.

Let \(y_T(\lambda)=\int_0^T(1-t/T)e^{it\lambda}dt\). Integration by parts, including the endpoint terms, gives \(|y_T|\le C\min(T,|\lambda|^{-1})\) and \(|y'_T|\le C\min(T^2,T/|\lambda|)\). For the derivative the time amplitude \(t(1-t/T)\) vanishes at both endpoints and its total variation is \(T/2\). Decompose \(r\) at \(1/T\) and in doublings through one, then use the deterministic kernel bound beyond one. The linear small ball and summable geometric series give \(\mathbb E_{\pi_z}|y_T(\lambda_m)|^2\le C T\) and \(\mathbb E_{\pi_z}|y'_T(\lambda_m)|^2\le C T^3\). Applying the sixteen-term norm bound, also to the already paid unweighted average, yields
\[
 \|A_{q,T}\|_2\le C T^{-1/2},\qquad
 \|Y_{q,T}\|_2\le C T^{1/2}.
\]
This replaces the pointwise \(O(T)\) debit on the primitive.

For \(e\in q\) the explicit free expansion differentiates in \(p_e\) away from zero. The derivative of each frequency has norm at most two, so its squared weighted contribution costs \(C T^3\). The derivative of the exponential's angular spectral projector is at most \(C/|p_e|\); all other matrix factors have bounded norm. It is important not to assume a three-dimensional density for a single Gauss-constrained momentum. One horizontal loop through \(e\), built by transporting its holonomy axis and of unit norm with component of magnitude \(1/2\) at \(e\), suffices: its conditional scalar Gaussian coordinate, given the orthogonal remainder and \(U\), gives \(\mathbb P(|p_e|\le r\mid U)\le C r\). For \(|p_e|\ge 1/T\), combine \(|y_T|\le T/2\) with \(\mathbb E[1_{\{|p_e|\ge1/T\}}|p_e|^{-2}]\le C T\) from that bound. For \(|p_e|<1/T\), differentiate the matrix exponential directly: its Duhamel derivative is bounded by \(2t\), so the squared \(O(T^2)\) pointwise derivative costs \(O(T^4/T)\). This step does not differentiate a nonsmooth cutoff; it estimates the same globally smooth derivative on two measurable sets. Thus \(\|\partial_{p_e}Y_{q,T}\|_2\le C T^{3/2}\). The compact force is bounded per edge, hence
\[
 \|VY_{q,T}\|_2\le C T^{3/2}.
\]
These are true original-law norm estimates, independent of the full-volume \(zW\) norm and valid on the same regular Gauss fiber used by the known local domain argument. The partial derivatives used upstairs are legitimate on restriction: \(V\) is horizontal by gauge invariance, and bounded local primitives lie in the generator domain by their flow derivative.

## 2. Actual spectral estimate and two normalization boundaries

Integration by parts exactly gives \(F_q=L_zY_{q,T}+A_{q,T}-zVY_{q,T}\). Centering does not alter the derivative and cannot increase norms. The spectral projector of the actual hot flow costs at most \(a\) on \(L_zY_{q,T}\) within \(|u|\le a\). Therefore
\[
 \|P_{|u|\le a} F_q^\circ\|_2
 \le C(T^{-1/2}+aT^{1/2}+zT^{3/2}).
\]
Take \(T=1/\max(a,\sqrt z)\) when that maximum is positive. The result is \(C(\sqrt a+z^{1/4})\) in amplitude, \(C'(a+\sqrt z)\) in squared mass. At \(a=z=0\) send \(T\to\infty\). This is an upper for the original interacting generator, not an identification of its eigenfrequencies with the auxiliary free \(\lambda_m\). It strictly improves the earlier weak-coupling two-cycle exponents on the same local measurement. Spatial Plancherel for a common enlarged frequency mask yields the same squared-mark upper for the prior magnetic momentum average, times \(z^2\) for the native magnetic source and with the original corner multipliers. For the original signed source on \(0<|u|\le a,\ d(k)\le R|u|\), use the same true energy current to obtain the earlier signed amplitude inequality with the new \(Cz(\sqrt a+z^{1/4}+R)\) right-hand side. At exact rest the strictly positive spectral projection of total energy vanishes, independently of any plateaus of the magnetic mark. The classical estimates transfer as limsup bounds on closed positive bands at each fixed spatial graph by the same quantum hot-clock convergence and radius convention already proved. They are not uniform in the spatial regulator for that quantum limit; \(B\omega=\sqrt{B\Delta}\,u\). At fixed positive \(z\), taking \(a\to0\) leaves the \(O(\sqrt z)\) cost.

## 3. What still regenerates coherence

Condition on the adjoint links **and on the horizontal momenta in invariant edge coordinates**. The exact center sign law remains proportional to \(\exp(z\sum_qF_q(\widehat U)\eta_q)\) since \(p\mid U\) depends only on the adjoint links. Write \(\eta_q=\prod_{e\in q}s_e\). Free-flow plaquette marks \(A_{q,T}\), \(Y_{q,T}\), and every momentum derivative of \(Y_{q,T}\) have character \(\eta_q\). For \(r=q\) or \(r\) sharing an edge with \(q\), write \(V_r=-\langle\nabla W_r,\partial_p\rangle\); \(V_rY_{q,T}\) has character \(\eta_r\eta_q\). These are exact parity identities also on reversed links. The conditional sign oscillations of sums of terms \(b_q\eta_q a_q\) and \(b_q\eta_r\eta_q h_{rq}\) are bounded by twice the absolute coefficients of terms whose supports contain the flipped edge. Finite edge-face incidence gives the squared envelope bound \(C\sum_q|b_q|^2(|a_q|^2+\sum_r|h_{rq}|^2)\). The uniform conditional [Föllmer covariance inequality](https://doi.org/10.1016/0022-1236(82)90053-2), with sign influence row and column at most \(12z\), bounds conditional variances by this envelope. Integrate against the actual retained field and the norms in Section 1. In particular the centered sign innovations cost \(T^{-1/2}\|b\|_2\), \(T^{1/2}\|b\|_2\), \(T^{3/2}\|b\|_2\), respectively.

Every nontrivial character has conditional average bounded by \(4z\): choose one edge in its support, condition on all other signs and integrate the corresponding tanh with at most four incident faces. But on these nonaliasing tori \(\eta_r\eta_q=1\) if and only if \(r=q\). Hence the **same-face torque**
\[
 D_{b,T}=\sum_q b_q V_qY_{q,T}
\]
is exactly retained, not small by a conditional sign argument. More explicitly,
\[
 \|P_{|u|\le a}(\textstyle\sum_q b_qF_q)^\circ\|_2
 \le C\big(T^{-1/2}+aT^{1/2}+zT^{3/2}\big)(\|b\|_2+z\|b\|_1)
       +z\|D_{b,T}^\circ\|_2 .
\]
The \(\ell^1\) term is a genuine unresolved bound on broad retained means, not an independence approximation. The same-face torque is not a constant removed by centering. At \(p=0\), direct differentiation of the free geodesic gives \(\partial_pY_{q,T}=-(T^2/3)\nabla F_q\); since \(V_q=+\nabla F_q\cdot\partial_p\), \(V_qY_{q,T}=-(T^2/3)|\nabla F_q|^2\). On a commuting face of angle \(\theta\) this is \(-4T^2\sin^2\theta/3\) in the round convention; the identity extends to nearby regular fields by smoothness. A point at zero momentum does not prove any Gibbs norm lower for this torque. It falsifies identically vanishing or purely constant center-even defect, not a possible dynamical cancellation with another genuine neutral term.

The previous strict fixed-\(z\) hot annulus lower is unaffected. The present weak-\(z\) upper allows a logarithmically soft or arbitrarily narrow moving packet at fixed \(z\), and massless or hidden-state controls are not excluded. A repeated free-primitive estimate alone now faces this explicitly retained term and cannot pay the inverse-5/2 moment by taking a spectral derivative or dividing by \(u\). The next decisive test is an **interacting** centered transport or magnetic-current cancellation for the same-face torque together with the other retained means in wave packets; not another free cutoff improvement.

[Reproducible checks](verify-wilson-hot-primitive-parity-2026-12-14.mjs) independently test the integral-kernel derivative and parameter balancing, exact neighboring face parity and the aligned diagonal torque. These are finite checks, not an external referee or a continuum theorem.
