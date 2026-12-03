# The entire local Wilson variance bound is a removable exact contact contribution

**Scope:** true stationary isotropic SU(2) Wilson history at fixed dyadic spatial regulator first, then bounds uniform in the admitted volumes and sufficiently large β. This extends the [microscopic source test](./2026-12-01-microscopic-curvature-channel-contraction.md) to arbitrary signed packets, including overlapping faces. The bounded local loss is not a separated-time contraction.

## Uniform annealed six-face Gram

At a link e, orient the six face traces as X·B_j for the active quaternion X and fixed unit staples B_j. Put A=ΣB_j and V=Σc_j B_j for real deterministic coefficients. The [one-link conditional Gram](./2026-12-01-wilson-signed-curvature-innovation.md) gives J_e=β² Var(X·V|outside e). We claim

    c Σ c_j² ≤ E J_e ≤ C Σ c_j².

The upper bound follows from Cauchy–Schwarz on the six energies and their uniform stationary second moments. The full tilted quaternion covariance has minimum eigenvalue at least c/β² for κ≤6β and β≥1, so E J_e≥c E|V|².

For the zero-sum direction use also the angular variance. Let f_j be the far parallel edge in the staple B_j, appearing only in that one of the six staples. Given all links except f_j, the other five are fixed and B_j is an orthogonal image of the tilted quaternion for f_j. Its three transverse eigenvalues are at least c/β uniformly, by the exact spherical heat bath. Set A₀=A−B_j, V₀=V−c_j B_j and M_j=V₀−c_j A₀. Then

    A∧V = A₀∧V₀ + B_j∧M_j.

The conditional variance of the last term in the exterior-square metric is |M_j|² tr Cov(B_j)−M_jᵀ Cov(B_j) M_j. At least two transverse eigenvalues contribute after excluding a single direction, giving E|A∧V|²≥(c/β)E|V−c_j A|². Now average over j and use the identity Σ_j|V−c_j A|²=6|V−c̄ A|²+|A|²Σ_j(c_j−c̄)². Also E|A|²≥(E[X·A])²≥(6−C/β)² by the [stronger stationary plaquette bound](./2026-12-01-vacuum-chessboard-latent-failures.md). The x-transverse part of the one-link conditional variance is τ|A∧V|²/|A|², with τ≥c/β and |A|≤6. Where A=0 the wedge is zero. After multiplying by β² the expectation therefore controls Σ(c_j−c̄)². Finally c̄² E|A|²≤2E|V|²+12Σ(c_j−c̄)² by writing c̄A=V−(V−c̄A) and the unit-staple bound. This controls the constant direction and proves the claim without off-diagonal positivity.

**Independent geometry audit:** enumerated all 1,024 anchor links on a 4⁴ periodic hypercube; for 6,144 individual far-edge incidences each far edge lies in exactly its own staple. Each anchor had exactly 18 distinct other links in its incident faces. On the stationary infinite time regulator the same local geometry applies in the absence of short spatial wraparound.

## A packet residual with precisely zero separated pairing

Let F=Σ_p w_p β(1−Re U_p) have finite support and deterministic signed real weights. Color incident links by adjacency of sharing any plaquette, using at most 19 colors by the degree bound. Choose a color E maximizing the sum Σ_(e∈E)Σ_(p∋e)w_p². It lies between (4/19)Σ_p w_p² and Σ_p w_p²: each face counted four times over all colors, at most once in one color. Given all links outside E, active links are exactly independent by the finite local Gibbs specification, and each affected face is linear in just one active link. For F₀=E[F | links outside E] the residual variance is therefore the sum of the expected local Grams:

    c Σ_p w_p² ≤ ||F−F₀||₂² ≤ C Σ_p w_p².

The conditional mean is gauge invariant because the sigma-field is stable under site gauges; the finite heat baths show it lives at most one plaquette layer beyond the original support. For every square-integrable G measurable off E, E[(F−F₀)G]=0 exactly. If both packet supports are separated by enough lattice layers, apply this to each packet in turn, with the other projected packet also avoiding E. In particular symmetry-reflected pairing at strictly positive time clearance is unchanged after projecting both packets with reflected masks and adequate clearance.

Thus even a cutoff-uniform fractional variance reduction for a microscopic source can count a **purely coincident** contribution. This constructed contribution cannot be multiplied to obtain a separated decay estimate. The surviving F₀ can still have further UV fluctuations. No estimate of its positive-time norm or normalized physical continuum correlation is proved. **Next test:** choose a time-filtered normalized source and explicitly compare positive-time norms (not coincident raw variance), or show the required calibration/retained slow overlap is missing.