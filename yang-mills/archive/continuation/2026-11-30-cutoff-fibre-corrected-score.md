# Jacobian-corrected Wilson force tests on the nonlinear cutoff fibre

Research only. This extends the [straight-product force bound](2026-11-30-straight-fibre-force-tests.md) to local tests supported on the smooth plateau of the actual one-step SU(2) logarithmic cutoff map. It does not bound curvature, fibre mixing, or the continuum mass gap. The private-link geometry and invertibility input are from [Bhattacharjee, Bhattacharya, Lockwood and Romanov, §12.6, Lemmas 12.45 and 12.47 in this version](https://hexagonmath.org/pdf/2610.00341v5). The distinction here is an ambient-Haar change of variables preserving the nonlinear observations, with its Jacobian retained.

## Actual tangent tests

Freeze all links outside the union of a set of the paper's disjoint private groups. Each group contains eight private links, enters only its own coarse observation C_i and depends otherwise on frozen links. In its coordinates (g,h_1,...,h_7), obtained by Haar left translations h_a=g^(-1) u_a ell_a, its two families of relative path holonomies are h_a and k_a=g^(-1) u_a^(-1) g h_a w_a; the remaining two paths have relative holonomy identity. The u_a,w_a are fixed by the exterior. On the open plateau where all distances to identity are strictly below 1/2 in the paper's Frobenius normalization, C_i=g exp((sum log h_a + sum log k_a)/16). On that plateau the partial derivative in g at fixed h is invertible, with inverse norm bounded by [1-(7/8)Lambda]^(-1); this is the partial derivative estimate in the proof of the first-family chart in Lemma 12.47, and the same computation applies without an ordering constraint on the maxima when the cutoff is constant. Indeed only the second family moves with g, its derivatives are at most twice the size of the g displacement, and the exponential differential has norm at most one.

Choose a smooth bump of the 14 squared distances, supported where all distances are at most a fixed r<1/2. Take it identically one on a smaller ball of relative paths and use it to multiply the following vector: move h_1 in a fixed unit left-translation direction Y and set the g component to the unique compensator
     
    g_dot = -(partial_g C_i)^(-1) (partial_{h_1} C_i)[Y h_1].
     
The other free coordinates do not move. The resulting vector V_i is globally smooth when extended by zero and annihilates C_i. Its flow preserves C_i everywhere: inside the plateau it is tangent, and outside its support it is stationary, so no derivative through the nonsmooth cutoff seam is needed. V_i, its first two derivatives, div V_i and its first derivative have uniform bounds independent of the frozen links, values of C_i, box size and beta. This follows from the fixed support margin, analyticity of log on the relevant compact ball and the uniform inverse derivative bound. Use the product Haar divergence of the original link variables; (g,h) is also a Haar coordinate change. Directions may be chosen to co-transform at the end root, so the construction need not pick a gauge-dependent root vector.

## A score on the entire conditional measure

Write A=sum Re tr(U_p)/2. Use Haar measure dh on the unfrozen links, and set V=sum_i a_i V_i for fixed real coefficients a_i. Its flow Phi_t preserves every coarse observation exactly. With J_t=d(Phi_t^*h)/dh its positive Haar Jacobian, a change of variables tested against an arbitrary bounded function of all coarse observations yields
     
    E[ exp(beta [A(Phi_t U)-A(U)]) J_t(U) | C ] = 1.
     
The exterior is fixed throughout. The statement is for almost every C with respect to the actual pushforward; all t share a full set by continuity from rational t. There is no assumption of Haar-preserving flow, a product Wilson law on the fibre, or a log density across cutoff seams. The first derivative of the log integrand is B=beta V A+div V. The second derivative along the flow is beta V² A+V div V. Because V_i are on disjoint product coordinate groups, V div V=sum_i a_i² V_i div V_i. In V² A, terms from a single plaquette involve at most four groups, with bounded link velocities and same-group accelerations. Each eight-link group meets at most 48 plaquettes. Thus the absolute second derivative is bounded by (beta K_A+K_J) sum_i a_i², with fixed constants K_A,K_J. Taylor expansion inside the exact identity proves, for all real lambda and beta>=1,
     
    E[ exp(lambda S) | C ] <= exp((K_A+K_J/beta) lambda² sum_i a_i² / 2),
    S = sqrt(beta) V A + beta^(-1/2) div V.
     
In particular S has conditional mean zero. Conditional integration by parts also gives, for two individual corrected scores, E[S_i S_j | C] = -E[V_i(beta V_j A + div V_j)|C]/beta. If the groups do not share a plaquette and are distinct, the right side vanishes exactly. This is sparse covariance only for these score tests, not for arbitrary link or curvature observables. Bounds apply to the full conditional law, but the tested directions vanish off the plateau; large-field dynamics and repeated nonlinear blocking are still uncontrolled. A bare force estimate obtained by just dropping the divergence is not justified.

Numerical check, not used as proof: in 32 noncommuting SU(2) private-coordinate fixtures, solving the g compensation with h_1 varied by ±0.0005 kept the target output with maximal geodesic error 2.8e-17. In one fixture, the derivative of log of the reciprocal partial determinant was approximately -0.03284, rather than zero. This probes the algebraic private-link formula on the plateau, not a Monte Carlo lattice law or a validated bound through the cutoff transition.
