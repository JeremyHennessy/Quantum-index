# Uniform conditional concentration for isotropic Wilson force tests

Research only, isotropic four-dimensional SU(2) Wilson measure. This is a gauge-covariant integration-by-parts estimate in full link space, not a curvature concentration, blocked-fibre Poincaré inequality, or mass-gap proof. For related but distinct plaquette field generating functions see [Faria da Veiga and O’Carroll](https://arxiv.org/abs/2205.07376). No priority claim.

Take A(U) = sum_p Re tr(U_p)/2, density proportional to exp(beta A), beta>0. Fix any subset E of unfrozen links and condition on all other links; the exterior may be arbitrary. Choose imaginary quaternions X_e for e in E, deterministic given the exterior, and use the flow U_e -> exp(t X_e) U_e for e in E. It preserves conditional product Haar measure before weighting. Set D_X to be the generator and S_X = D_X A, a real test of the local action gradient. For each plaquette, differentiating the four-factor product twice (including reversed edges) gives
     
    |D_X² (Re tr(U_p)/2)| <= (sum_{e in p} |X_e|)^2.
     
Indeed the diagonal terms have bounds |X_e|², and the mixed terms have bounds 2|X_e||X_f|, by multiplicative quaternion norm and unit unperturbed factors. Thus H_X = sum_p (sum_{e in p}|X_e|)^2 is a uniform upper bound on the absolute directional Hessian along the flow, including at frustrated fields. In four dimensions H_X <= 24 sum_e |X_e|²; it is <=6 sum_e |X_e|² if each plaquette contains at most one selected link. These statements are unchanged for links on an open boundary, with fewer incident faces.

Let mu_out denote the conditional law. Exact Haar change of variables gives expectation 1 for exp(beta [A(flow_t U)−A(U)]). The linear term differs in its exponent by at most beta H_X t²/2. Therefore for all real lambda,
     
    E_out exp(lambda sqrt(beta) S_X) <= exp(lambda² H_X/2).
     
The variables have conditional mean zero, either by differentiating the identity or by the two-sided bound near zero. The scale is independent of volume and of the angle defects. At the second moment one has the exact conditional identity beta E_out[(D_X A)(D_Y A)] = −E_out[D_X D_Y A] for any two exterior-fixed tests, by differentiating the product under conditioned Haar. Hence the covariance for individual selected link tests vanishes whenever the two links do not share a plaquette (as an identity about force tests; it does not extend to general curvature tests).

The same statement applies to transported tests without introducing a gauge-choice ambiguity: if exterior paths connect a root to tested tails, use each path holonomy R_e and set X_e = Ad_(R_e^-1) Y_e, where the root-frame controls Y_e co-transform at the root, e.g. a fixed scalar coefficient times the imaginary part of an exterior loop based there. Then X_e transforms by the tail conjugation and the force test is gauge invariant. The exterior assumption ensures all chosen frames remain unchanged under the flow. This does not apply if constraints such as the coarse-link averages themselves move under the flow, or if the controls depend on swept links.

The signed quantity bounded here is the action gradient (a sum of transported plaquette sine contributions), not individual angles or an unconstrained curvature field. Around the trivial linearization it pairs dX against curvature; undoing that derivative can cost an infrared inverse. Establishing estimates for the nonlinear blocked curvature, including in the presence of exceptional plaquettes, is still an independent task.

Numerical check: 200 independently sampled unit-quaternion plaquette configurations and directions, with two reversed edges, satisfied the one-plaquette bound using centered finite differences; the largest observed ratio to the analytic bound was 0.619269. The analytic estimate uses neither numerical checks nor a small-field hypothesis.
