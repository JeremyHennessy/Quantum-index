# The fluctuation determinant and the isotropic action probe see different things

2026-12-02 UTC. Uses the [actual fixed-geometry constrained Wilson holonomy determinant](2026-12-02-compact-constrained-holonomy-fluctuation-determinant.md). It computes which scalar action quantities do or do not see that entropic response at fixed noncentral angles, and gives the leading cost of a spatially inhomogeneous winding-angle perturbation. Neither result identifies the physical stress tensor.

## Total action is blind at leading weak order, unlike its anisotropic parts

Retain the exact temporal axial and residual Cartan tree gauge just established. Let H_s be the sum of spatial plaquette prices and H_t the temporal/mixed plaquette sum. At every fixed homogeneous class angle θ∈(0,π), the minimum of H_s+H_t is zero and has a positive Hessian on the reduced coordinates. Their real dimension is (d=3TE-(V-1)): there are 3TE spatial-link coordinates and only the V−1 Cartan tree phases are removed. In the compact (eta\to\infty) limit at this fixed geometry,

    β(H_s+H_t) ⇒ (1/2) χ²_d,

and all fixed moments converge to those of the right side. Indeed in the Gaussian integral the actual total scaled action is its own positive quadratic form, which becomes a Euclidean squared length under its inverse covariance change of variables. The local-coercivity/compact-complement proof also bounds all the moments. The limit is exactly independent of θ, even though the angle density in the [determinant ratio](2026-12-02-compact-constrained-holonomy-fluctuation-determinant.md) is not. The fluctuation entropy therefore does not itself establish overlap with even the integrated isotropic scalar action probe.

Individual components do see the angle. For each charged spatial mode with (kappa>0), the Gaussian expectation of its part of (eta H_s) is

    κ Tr M_(κ,θ)^(-1)
      = κ T sinh(Tω) / [2 sinhω (cosh(Tω)−cos 2θ)].

Here M is the complex charged temporal precision and (cosh\omega=1+\kappa/2). The first equality is the quadratic expectation for two real charged colors, and the second differentiates the exact determinant in κ. Gradient modes κ=0 have no magnetic contribution and the Cartan result is independent of θ. Consequently the charged difference of magnetic expectations between θ and θ′ is obtained by subtracting the displayed values, summed over positive κ. The difference of electric expectations is exactly its negative, since the total energy law just computed has equal mean. Thus agreement of total isotropic action does not imply agreement of its parts.

For a compact positive anisotropy parameter α multiply H_s by α while holding H_t fixed. In the fixed weak-limit determinant this replaces κ by ακ. In the **subsequent** continuum Gaussian thermal comparison at physical circumference P, the spatial log density ratio per volume becomes α^(-3/2) L(P;θ,θ′), with L the expression in equation (2) of the linked determinant note. This follows by rescaling the three-dimensional momentum integral (k\mapsto\sqrt\alpha k). Differentiation in α at 1 has the same justification as the original sum: insert at most a factor (\ell P|k|) in the exponentially decaying terms with α bounded away from zero. The limiting magnetic excess per spatial volume is therefore (+(3/2)L(P;θ,θ′)), since the negative α derivative of the log ratio gives the scaled magnetic expectation difference. This is an iterated Gaussian thermal comparison, not an extrapolation of the native nonlinear source.

## A small spatial winding-angle variation has a gradient cost

At fixed geometry, instead specify class angles (\theta_z=\theta+\phi_z/\sqrt\beta), where θ is fixed noncentral and (phi_z) is any fixed real function of the spatial sites. The same exact gauge charts apply. Expand the seam mixed loop (H_z U_j(0,z)H_{z+e_j}^{-1}U_j(T-1,z)^{-1}) around the homogeneous flat connection. Its scaled Lie log is

    Ad_g X_j(0,z) − X_j(T−1,z) + (φ_z−φ_(z+e_j)) i.

At this order the charged and neutral Hessians are unchanged; the imposed mismatch is in the neutral Cartan direction. At each spatial edge the sum of all T neutral temporal increments, including this seam term, is the fixed gradient (q_e=\phi_{\rm tail}-\phi_{\rm head}). Cauchy across steps gives temporal quadratic action at least (q_e^2/(2T)). Across edges this bound is attained: set the neutral spatial log at t=0 to zero and take (X_{t,e}=(t/T)q_e i). This obeys the Cartan tree phase condition, distributes the mismatch evenly, and has zero spatial curl. All charged components can be zero. The minimum quadratic cost is exactly (|\nabla\phi|²/(2T)).

Fixed-volume compact Laplace with this approaching prescribed boundary (same positive transversal Hessian) gives the ratio of actual joint class densities relative to radial Haar,

    Z_β(θ+φ/√β)/Z_β(θ) → exp[−||∇φ||²/(2T)].

The Gaussian determinants cancel in this relative comparison at fixed background angle; the remaining ordinary radial Haar factors also tend to one at fixed V. The full scaled total action now has the same (chi_d^2/2) law shifted by that quadratic minimum. Thus a small **constant** change of winding phase has no leading cost at this scale, whereas a spatial variation has a gradient cost. In the subsequent fixed-circumference canonical mesh comparator with smooth φ, (sum_e|\nabla\phi|²/(2T)\to (2P)^{-1}\int |\nabla\phi|²); this is not a simultaneous statement about the actual ordinary Wilson law.

## Scope

The actual fixed-geometry calculations distinguish the full fluctuation weight, the scalar probe, and the transport of a small spatially varying winding coordinate. The order-one entropic term in a constrained density does not turn into an ordinary scalar mass term at this scale. The relevant physical trace is not the total quadratic action, the native construction has a different order of limits, and the growing-volume source weight is untouched. These comparisons neither rule out neutral or hidden lower states nor prove decay or confinement.

Independent mathematical review checked the charged derivative, total chi-square law, gradient minimization, and fixed-geometry limit. The [180 compact-kernel arithmetic fixtures](2026-12-02-conditioned-holonomy-source-fixture.mjs) checked the mode derivative and temporal mismatch identities. See [Weiss](https://doi.org/10.1103/PhysRevD.24.475) for the thermal determinant context. No literature priority or mass-gap claim.
