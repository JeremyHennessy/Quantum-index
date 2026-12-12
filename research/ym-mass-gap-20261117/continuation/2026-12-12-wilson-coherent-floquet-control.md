# A time-dependent compact Wilson good-field control for the signed wave argument

2026-12-12 UTC · Track A D1/C · exact base 5cba6c34311692d2877327e47a9197ca8a9483a4 · classical deterministic control, not a quantum Gibbs calculation.

**Result.** The actual compact spatial Wilson Hamiltonian has an exact time-periodic SU(2) orbit for which every spatial plaquette action is \(O(\ell^4)\) at fixed physical amplitude. Nevertheless its signed linearized equation has a growing, nonzero-physical-momentum, Gauss-admissible mode, with a mesh-uniform physical Floquet exponent. The unstable mode is visible to a local gauge-invariant electric orientation difference but is exactly dark to the complete orientation-symmetric scalar energy at first order. This rules out replacing the source-weighted quantum front estimate by uniform Maxwell-like stability of all low-action classical rotor histories. It does **not** refute a unit-speed causal bound, determine the source probability of these histories, or establish a light quantum spectral line.

## 1. A reducing family in the full compact classical Hamiltonian

Use the classical Hamiltonian function on the actual SU(2) link phase space
\[
 H_{\rm cl}=\sum_e |E_e|^2/(2\kappa)+\gamma\sum_p(1-\operatorname{Re}U_p).
\]
This uses the same time-continuum even spatial Wilson action and Lie metric as the [physical rotor comparison](2026-12-12-wilson-rotor-second-order-cone.md), not its quantum Gibbs dynamics. Put \(z=x_3\) on a nonaliasing periodic spatial torus. In the two transverse plane directions set \(U_1(x)=\exp(q_1(z)I)\), \(U_2(x)=\exp(q_2(z)J)\) for orthogonal imaginary quaternion axes, and \(U_3=1\). Let the electric momenta be \(E_1=\kappa\dot q_1(z)I\), \(E_2=\kappa\dot q_2(z)J\), \(E_3=0\). At every such point Gauss holds exactly: outgoing and incoming plane electric momenta agree, and conjugation by the plane link fixes its own generator. This is not a gauge-fixed solution with an undeclared longitudinal momentum.

For completeness the full vector forces keep this ansatz, not merely the equations obtained by restricting a functional. Write \(A=\exp(q_1 I)\), \(B=\exp(q_2 J)\) at one layer. The two (1,2) plaquettes meeting an oriented 1-link contribute the difference of loop words \(ABA^{-1}B^{-1}-B^{-1}ABA^{-1}\) to its left variation, after a cyclic trace. This is the commutator of \(ABA^{-1}\) and \(B^{-1}\); its imaginary vector is parallel to I since the imaginary parts of both factors are in the JK plane. At a 2-link the difference is the corresponding commutator of \(BA^{-1}B^{-1}\) and \(A\), parallel to J. The (i,3) contributions to an i-link lie in its own one-axis subgroup. The two (i,3) contributions to a 3-link cancel because their plane endpoints at adjacent z commute on the same axis; their cyclic derivative with opposite orientation then matches exactly. The bi-invariant kinetic geodesic term preserves same-axis momenta. This checks every link in the actual Hamiltonian, including the third direction. Periodic summation does not impose an artificial global force cancellation at one link.

With the trivial transverse-area factor suppressed, the exact reduced potential divided by γ is
\[
 \sum_z\left[2\sin^2 q_1(z)\sin^2 q_2(z)
       +\sum_{i=1,2}(1-\cos(q_i(z+1)-q_i(z)))\right].
\]
The kinetic term is \(\kappa\sum_z(\dot q_1^2+\dot q_2^2)/2\). The identity for the first term follows by multiplying the four compact quaternions, not by taking a small-angle approximation. This reduces to the earlier [static coherent Hessian](2026-12-02-coherent-good-field-nonzero-wave-neutral-hessian.md) at each fixed time, but the present statement is a result about the full time-dependent variational flow.

## 2. Exact periodic orbit and signed transverse dynamics

On the homogeneous solution \(q_1=q_2=q(t)\), start at q(0)=A, \(\dot q(0)=0\), with \(0<A\le1/2\). The true equation is \(\ddot q=-4(\gamma/\kappa)\sin^3 q\cos q\); its energy integral is \(\kappa\dot q^2+2\gamma\sin^4 q=2\gamma\sin^4 A\). It is periodic between ±A. Every (1,2) face has price \(2\sin^4 q\) throughout the entire trajectory and every other spatial face is identity.

Let f be a nonzero real Fourier wave in z with \(-\Delta_{\rm mesh} f=\lambda f\), where the dimensionless discrete Laplacian has \(\lambda=4\sin^2(k\ell/2)\). For the antisymmetric tangent \((\delta q_1,\delta q_2)=(\eta f,-\eta f)\), the signed variational equation is exactly
\[
 \ddot\eta= (\gamma/\kappa)(4\sin^2 q(t)-\lambda)\eta .
\]
In particular the destabilizing term is not an unsigned absolute-value majorant of the curvature. Differentiate the full reduced potential: the local 2×2 Hessian on the antisymmetric direction has eigenvalue \(-4\sin^2 q\); the two commuting plane-normal gradient costs add the same discrete Laplacian in the two channels. The tangent is tangent to Gauss and its configuration component is horizontal by periodic telescoping in directions 1 and 2.

For \(\tau=A\sqrt{\gamma/\kappa}\,t\) put \(Q=q/A\) and \(b=\lambda/A^2\). The period \(P_A\) in τ and the variational equation become
\[
 P_A=4\int_0^1\frac{dy}{
 \sqrt{2[(\sin A/A)^4-(\sin(Ay)/A)^4]}},\quad
 \eta''=(a_A(\tau)-b)\eta,\qquad
 a_A=4[\sin(AQ)/A]^2.
\]
At A=0 interpret these formulas by continuity. With \(c=7/8\), \(\cos(As)\ge c\) and \(\sin(As)/A\ge cs\) for s∈[0,1]. Integrating the derivative of the fourth power bounds the denominator gap between \(c^4(1-y^4)\) and \(1-y^4\), hence \(2\le P_A\le8\). Since \(|Q'|\le\sqrt2\) and \(Q(0)=1\), \(a_A\ge3/4\) for \(0\le\tau\le1/4\).

## 3. A uniform nonzero-momentum instability without numerical Floquet assumptions

For b=0 the fundamental solutions u,v with initial columns (1,0),(0,1) obey \(u\ge1,\ v\ge\tau\) by their positive Volterra integrals. Thus the real monodromy trace is at least \(2+P_A\int_0^{P_A}a_A\ge2+3/8\). The determinant is one by the Wronskian. To control b under a fixed positive margin, for every periodic differentiable h compare h(x) to a point y in \(I=[0,1/4]\) by Cauchy–Schwarz:
\[
 \int |h|^2\le (2P_A/|I|)\int_I |h|^2+2P_A^2\int|h'|^2
 \le 128\int(|h'|^2+a_A|h|^2).
\]
There is consequently no nonzero periodic solution to \(\eta''=(a_A-b)\eta\) for \(b<1/128\). As b increases from zero, the real monodromy trace cannot cross 2 without producing such a solution. It stays >2 on \(0\le b\le1/256\). This is an analytic band contained in the first instability interval, not its full sharp endpoint. Uniformity follows from continuity, including A=0, and compactness of that entire A,b rectangle, giving an actual multiplier ≥1+ε₀ and scaled exponent ≥\(\log(1+\epsilon_0)/8>0\).

Here the continuity is quantitative away from the band boundary. The fourth-power gap differs from \(1-y^4\) by \(O(A^2)(1-y^4)\) by the derivative integral, so \(P_A=P_0+O(A^2)\). The normalized orbit \(Q''=-4(\sin(AQ)/A)^3\cos(AQ)\) differs from the quartic equation by \(O(A^2)\) on the bounded state range. Duhamel/Gronwall gives \(O(A^2)\) orbit and coefficient perturbation on the fixed period range. The monodromy and its simple greater multiplier differ by \(O(A^2+|b-b_0|)\) from their A=0 counterparts for fixed b₀ in the certified interval. For \(A=\alpha\ell\) and a fixed nonzero physical Fourier wavenumber k with \(\alpha>16|k|\), \(b=(k/\alpha)^2+O(\ell^2)\), and the whole real-time trajectory stays at spatial plaquette price at most \(2\alpha^4\ell^4\). With \(\ell\sqrt{\gamma/\kappa}\to c_{\mathrm{ph}}>0\), the physical exponent is bounded below by a positive multiple of \(\alpha c_{\mathrm{ph}}\), not a shrinking regulator artifact.

The continuum limit is known prior physics: \(Q_0(\tau)=\mathrm{cn}(2\tau\mid 1/2)\); replacing τ by 2τ in the variational equation yields the negative-Lamé channel in [Tsutsui–Iida–Kunihiro–Ohnishi, §III.A Eq. (25) and §II](https://arxiv.org/html/1411.3809), which analyzes a richer continuum instability chart. The work here is the exact full-compact lattice embedding, rigorous uniform contained band, and scalar-observation limitation, not a new continuum instability or scientific-priority claim.

## 4. Odd electric visibility and even scalar silence

The gauge-invariant local classical electric difference \((|E_1|^2-|E_2|^2)/(2\kappa\ell^3)\) has first variation \(2\kappa\dot q\,\dot\eta f/\ell^3\). At some phase both factors are nonzero on the growing Floquet branch: the solutions are real analytic, \(\dot q\) is not identically zero and \(\dot \eta\) is not identically zero for a multiplier larger than one. Repeating that phase preserves the exponential linear growth. Thus the instability cannot be a pure vertical gauge tangent. This is an orientation-odd probe, not the scalar stress.

For the orientation-symmetric local canonical electric and magnetic energy pieces, the linear variations cancel separately: two electric squares have opposite derivatives, the (1,2) product is exchange-symmetric, and the remaining spatial plaquettes have zero linear action at the identity. So the **complete** orientation-symmetric scalar source built from these pieces (including opposite signed scalar weights) has exactly zero first variation on this branch; second variation may be nonzero, and no second-order physical correlation is inferred. Total energy conservation is respected. This prevents counting the deterministic instability as evidence of unsuppressed scalar spectral weight.

**Decision.** Small action on every coherent compact history cannot justify a uniformly stable signed Maxwell comparison, even over the real orbital time and at nonzero physical momentum. Conversely mode amplification is not a front speed, does not contradict the original quantum thermal commutator estimate, and has no verified ambient quantum probability or source leverage. Free transverse Maxwell has no negative potential in this branch; rare-event, scalar normalization and hidden neutral modes remain essential. The actual isotropic stress front and inverse-5/2 moment are unpaid. After the useful 07:00 commutator velocity improvement and this explicit deterministic obstruction, pivot the next primary batch to source-weighted ambient exterior covariance or a non-trajectory spectral mechanism rather than another all-good-field rotor comparison.

[Reproducible fixtures](verify-coherent-wilson-floquet-control.mjs): independent full compact quaternion face/force sums with all orientation signs, numerical monodromies and exact mode-symbol controls. The analytic bound does not rely on the numerical monodromy. No quantum simulation or external referee review.
