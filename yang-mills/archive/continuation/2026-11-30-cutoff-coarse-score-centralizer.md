# An exact coarse-output score on common-centralizer exteriors

Research only, one blocking step for the actual isotropic SU(2) Wilson action with fixed exterior. The prior estimates in this branch were for tests that held the nonlinear coarse output fixed. This note instead moves the output exactly, in special exterior-dependent directions. The cutoff formula/private-coordinate data are from [Bhattacharjee, Bhattacharya, Lockwood and Romanov, Lemma 12.47](https://hexagonmath.org/pdf/2610.00341v5).

For one private group use original independent Haar links g and ell_a. The relative paths are h_a=g^(-1) u_a ell_a and k_a=g^(-1) ell_a w_a, with frozen u_a,w_a. Write C=g exp(chi N). If Q commutes with every u_a, left multiplying all eight private links by Q leaves both h and k exactly fixed, hence C transforms to QC. There is no assumption on the w_a. Similarly a simultaneous right multiplication by a Q commuting with every w_a conjugates both relative families by Q and sends C to CQ, with no assumption on u_a. These transformations work on every cutoff branch and at ties. In particular a common maximal torus for a relevant frozen family supplies at least one direction; a frustrated noncommuting family may supply none. A trivial common Lie-algebra centralizer means this result gives no such direction.

For simultaneous left directions X_i in the corresponding centralizer Lie algebras, define the fine flow Phi_t by multiplying the eight links of each group by exp(t X_i). It preserves product Haar and induces the product-Haar-preserving coarse flow psi_t by left multiplication on the corresponding observations. Let rho be the density of the Wilson coarse law with respect to coarse product Haar measure, existence following from the paper's Haar density bound and finite-volume bounded weighting. Write A=sum Re tr(U_p)/2, V for the fine derivative and D for the induced coarse derivative. Exact change of variables gives the density identity, almost everywhere for each t,
     
    rho(psi_t c)/rho(c)
      = E[exp(beta [A(Phi_t U)-A(U)]) | C=c].
     
The identity follows by integrating the numerator against an arbitrary coarse test and changing fine variables; it is used on rho>0. Differentiating yields the relative coarse score and its directional Hessian (equivalently, the first and second derivatives of the log of the displayed conditional moment, providing a version along the flow):
     
    D log rho = beta E[V A | C],
    D² log rho = beta E[V² A | C] + beta² Var(V A | C).
     
These differentiations can also be justified weakly on the product group; the right side of the ratio identity has uniformly bounded finite-volume derivatives on compact t sets, and supplies the along-orbit version. Bound |V² A| by H <= 192 sum_i |X_i|², since each of eight links has velocity norm |X_i| and the general plaquette bound is 24 times the sum of squared link velocities in four dimensions. The unconditioned-at-fixed-exterior Haar identity for V and conditional Jensen therefore give
     
    E_coarse exp(lambda D log rho / sqrt(beta)) <= exp(lambda² H/2),
    D² log rho >= -beta H.
     
The second derivative gives only a lower bound on log-density curvature, not a concavity upper bound. The conditional variance term cannot be discarded on that side. This estimate applies to a score of the actual coarse density in these symmetry directions; it is not a curvature-observable bound or a mass-gap estimate. Generic exterior holonomies or iterates of the induced effective action have not been controlled.

Independent numerical replay of the transformation law: 120 noncommuting coordinate fixtures with all u_a in the one tested torus and arbitrary w_a; 41 in the flat small-field branch, 39 in transition and 40 in the large-field branch. The maximum SU(2) angular discrepancy between the moved output and QC was 1.9e-16. This verifies the algebraic convention, not a claim about the distribution or prevalence of such exteriors.
