# Direct Wilson identities reduce the complete separated trace to neutral forces and slow local updates

December 2, 2026 UTC. Both identities are for the actual finite bare Wilson law and its complete local named trace (not a truncated stopped polynomial). In the second reduction, short propagation in an auxiliary reversible link update is ruled out by a quantified finite-range bound, including the physical normalization. Neither reduction proves a spatial upper for the remaining long part.

## An exact no-contact force replacement

On a finite native periodic page write H for the full sum of Wilson prices, mu(dU)=exp(−beta H(U)) dHaar(U)/Z. Let F be a physically normalized signed bare source packet, depending on the links in I (take I to contain its **entire** raw dependency). Let P_I average those links over product probability Haar, and Delta_I be the sum of unit-tangent Casimir Laplacians on them, with convention Delta is nonpositive. The pinned [native locality and normalization](2026-12-02-pinned-trace-buffered-coarse-norm-qualification.md) ensure this construction can use the actual trace label and its entire finite coefficient list. Joint spin decomposition on each link, or the product Haar spectral theorem, defines

    u_F = (-Delta_I)^(-1) (F−P_I F).

On centered Haar functions the product Casimir has gap 3 (one fundamental SU(2) link, all other links constant). Thus at fixed exterior the Haar Dirichlet norm of u_F is at most 1/sqrt(3) times the Haar L² norm of F−P_I F. This **is not** a uniform bound in the Wilson probability or in the physical cutoff.

If G is any remote source independent of the links in I, Haar integration by parts at fixed exterior gives the exact identity

    E_mu[(F−P_I F)G] = −beta E_mu[G W_F],
    W_F = sum_(e in I) (nabla_e u_F) · (nabla_e H).

There is no derivative of G. On any finite local polynomial the spectral inverse acts on its actual edge representation degrees with multipliers 1/sum n_e(n_e+2), not with an assumed degree-four scalar denominator. Multiplication by the actual Wilson force expands the support only to one layer of touching plaquettes. The sign is fixed by differentiating exp(−beta H). With the complete support in I, P_I F is a constant, so centering F and using the separate one-point identity gives Cov_mu(F,G)=−beta Cov_mu(W_F,G). If the two one-plaquette padded dependencies are disjoint enough to apply the other replacement without contact, then exactly

    Cov_mu(F,G)=beta² Cov_mu(W_F,W_G).

These formulas preserve the signed physical coefficient and the whole separated correlation. They do not assert this force covariance is dominated by a sum of independent local noises. They also apply to a signed local tensor packet whenever the other leg is at genuine positive clearance; the pure Haar norm estimate does not absorb either physical normalization.

For example at a single bare link the true conditional staple sum S has length s<=6. At nonzero s put n=S/s and x=U_e·n; its density is the compact vMF with kappa=beta s. The conditional Wilson force squared is s²(1−x²). Exact SU(2) angular integration by parts gives

    E_mu[beta |nabla_e H|² | outside e] = 3 s r_(beta s),

where r_kappa is the real central mean for the one-link law, with value zero in the formula when s=0. Thus eliminating the radial angular variable does not center the resulting **neutral exterior function** or decorrelate its staple magnitude over distance. There is no shortcut from the one-link identity to a complete stress upper.

## True rate-one link heat bath and finite propagation

Use the same compact bare law, without modifying the construction or its clock. Let K_e be conditional expectation over one link e given all the other links under the actual Wilson specification. Define the nonnegative auxiliary **link-update** generator L=sum_e (I−K_e), so P_t=exp(−t L) corresponds to rate-one Poisson refresh of each link from its genuine vMF conditional law. Every K_e is an actual orthogonal projection in L²(mu), and the process is reversible. This t is a Markov-chain update time, **not** physical time, not Euclidean transfer distance, and not a transfer or Hamiltonian excitation energy.

In the staple-dependency graph join two distinct raw links if they occur in one ordinary plaquette. Its degree is bounded by a constant D independent of period, cutoff and beta. Let two initial fields differ in one link e, and use identical Poisson clocks and common measurable sampling seeds for their updates. If all neighboring staples agree, the updated link agrees. Therefore any dependence of the value of G after t on the changed link requires a chronological path of refreshes of length at least d(e,S_G) from e to the raw support S_G. The union bound over paths of n steps (at most D^n) and ordered Poisson factorial moments bounded by t^n/n!, also for repeated visits, give

    ||(I−K_e) P_t G||_infinity
        <= 2 ||G||_infinity sum_(n>=d(e,S_G)) (D t)^n/n!.

This uses only support geometry, not Lipschitz continuity of the conditional center, high-temperature mixing, or contraction of any update kernel. For t<=c_0 d with c_0 sufficiently small absolute, the right-hand sum is at most C exp(−c d), using the factorial lower bound and summing the geometrically decreasing tail.

Let F_c,G_c denote mean-centered packets, with raw supports S_F,S_G, and d=d(S_F,S_G). In C(t)=<F_c,P_t G_c> the derivative can be written with the same conditional projections on both sides,

    C'(t)=−sum_(e in S_F) <(I−K_e)F_c,(I−K_e)P_t G_c>.

Terms outside S_F vanish. Thus for T=c_0 d,

    |C(T)−C(0)| <= C |S_F| ||F||_infty ||G||_infty d exp(−c d).

For fixed separated physical packets with positive no-wrap clearance on sufficiently large pages, d grows at least as a fixed positive constant divided by the mesh spacing. The supports contain at most O(a^-4) fine links at fixed geometry. The actual grade-four trace packet has the known [polynomial terminal envelope](2026-12-02-source-weighted-macroscopic-high-staple-path-tail.md), in particular a^(-4−o(1)); use only source pairs with a verified polynomial envelope for both legs. The exponential in raw graph distance beats these powers. For all such true normalized packets this is a vanishing short-update contribution in the ordered fixed-separation limits. In particular it applies to the actual signed trace and its mirror in the [complete positive cut test](2026-12-02-positive-spatial-bare-cut-trace-moment.md), not just a local plaquette surrogate.

On every fixed finite regulator L has only constants in its kernel: if all single-link conditional variances vanish, equivalence to product Haar forces independence of each coordinate, hence constancy. The spectral theorem therefore gives C(t)→0 at fixed regulator, and the complete trace covariance is recovered by integrating the true Dirichlet pair over t from zero to infinity. This integral is absolutely integrable for fixed F_c,G_c by the finite total variation of their cross spectral measure and int_0^infinity ell exp(−t ell)dt=1 for ell>0. The portion up to T is superpolynomially small as just proved. Equivalently, if Pi_low projects onto L-spectrum below c_1 log(1/a)/d, the high contribution to <F_c,P_T G_c> is at most

    ||F_c||_2 ||G_c||_2 exp(−c_0 c_1 log(1/a)).

Together with locality, choosing c_1 large compared with the actual envelope yields equality, up to any prescribed cutoff power at each fixed physical separation, of the complete separated correlation and the indicated slow **link-update** matrix element. Each K_e is equivariant under the true lattice site gauge action, since the Wilson conditional and Haar law transform together, so the actual invariant F and G remain in the gauge-invariant sector under L, P_T and its spectral projections. This removes a possible computational gauge artifact, but does not bound neutral slow modes. The low spectral pairing is signed; neither positivity of that spectral projection under lattice reflection nor equivalence to the Wilson spatial transfer spectrum was assumed.

This is an actual interacting finite-regulator localization estimate, not a longer-time relaxation bound. The nonlocal slow-update overlap, if used as a proof route, would require its own true physical normalization and decay; conditionally averaged force magnitudes may survive there. It does not pay the missing R-weighted mixed shell budget, produce a volume-uniform link mixing rate, eliminate Maxwell or hidden/neutral soft modes, or imply a mass gap. Independent internal check of the complete force sign, dependency clocks and spectral cutoff; [127 reversible locality and compact force checks](2026-12-02-verify-local-update-and-force-identities.mjs), not a Wilson simulation or formal verification.
