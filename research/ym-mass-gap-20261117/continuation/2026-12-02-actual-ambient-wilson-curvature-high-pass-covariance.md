# A complete ambient covariance bound for thermal high-pass Wilson curvature

December 2, 2026 UTC. The [actual exterior-conditioned chart](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md) did not control the covariance of the outside-dependent Gaussian mean. For a specific class of gauge-invariant **local curvature differences** we now pay that covariance under the actual interacting periodic law. Two bounded Lipschitz readouts at microscopic separation d in the center of a growing box have connected covariance bounded by C[(1+d)^(-6)+H^(-2)+H⁴β^(-1/5)+exponential tails]. This bounds the full marginal for these probes, not just the innovation. It does not treat a probe that sees constant curvature, physical-distance support, or the normalized stress trace.

## A genuine thermal bound on the harmonic forcing

Use one embedded cube [0,H]^4 and the exact conditional comparison, with H≤β^η for a fixed η<1/120. Keep the actual exterior gauge, free forest, small chart r=β^(−2/5), good exterior event E, and Gaussian covariance projector P_I onto free curls. The scaled conditional Gaussian curvature mean is B_I=√β (I−P_I)b. For the actual conditional Gaussian total scaled curvature, the expected squared norm dominates ||B_I||₂². Its outside-chart squared moment is negligible after integrating good exteriors: the preceding uniform Gaussian complementary estimate is exponential, and the means/covariances there have only polynomial bounds, so Cauchy-Schwarz with the fourth moment pays the tail. Inside the chart use the **relative** density lower bound from the prior note, not a total-variation approximation applied to an unbounded square. Actual scaled squared linear curvature there is at most C βΣ_{faces} h_p+C H⁴ β r³ by the true compact product expansion. The true periodic one-face thermal mean is bounded by the verified [native bare fractional moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). Averaging both sides over the actual exterior gives

    E_actual[1_E ||B_I||₂²] ≤ C H⁴.

This controls the true random harmonic field without assuming the boundary is flat or its separate faces independent. Neither a pointwise worst-case forcing estimate nor an unconditional Gaussian approximation was substituted for the actual annealed Wilson energy.

The field B_I is a closed two-form: b is the curl of the fixed link logs extended by zero on free edges of the closed cube, and P_I b is another curl. Orthogonality to im d_I makes B_I co-closed on every free edge. To see this without dropping the non-tree coordinates, any free one-form can be changed to tree-zero by subtracting a discrete gauge gradient, zero on the boundary, without changing its curl. Thus the test space for orthogonality includes the curl of every single free-edge variation. At faces with a fixed buffer from the boundary, the lattice Hodge identity gives componentwise ordinary harmonicity, since both d B_I and d* B_I vanish on the appropriate interior neighbors. Interior L² mean-value and first-difference estimates for the simple lattice Laplacian give

    sup_central |∇ B_I| ≤ C H^(-1-4/2) ||B_I||₂.

Here one first applies a local mean-value bound to |B_I|², which is subharmonic, on a ball of radius comparable to H, and then the harmonic difference estimate on its smaller interior. See [Lawler–Limic, §6.3](https://math.uchicago.edu/~lawler/srwbook10.pdf#page=131) and [Delmotte's lattice mean-value estimates](https://proceedings.centre-mersenne.org/item/10.5802/tsg.202.pdf). Thus the actual good-exterior **RMS** of any one nearest-neighbor difference of B_I in the central fixed fraction of the cube is at most C/H. The value of B_I itself need not be small.

## Gauge-invariant readouts with zero constant curvature response

Fix one oriented face p based at x, and its nearest translated same-orientation face p+u. Use the oriented link from x to x+u (or its reverse when u points backwards) to transport the second curvature to x. Take any bounded Lipschitz function f on the three imaginary quaternion components invariant under conjugation, and define the actual local readout

    F_p(U)=f(√β [log U_p − Ad_{U_(x,x+u)} log U_(p+u)]).

Here the principal log is used except at the antipode, where one can set it to zero to get a bounded measurable, conjugation-equivariant convention for this readout. The bracket transforms by simultaneous conjugation at x; no gauge choice is required to observe F_p. Fix another such G_q with an allowed different orientation, direction or function. Both supports lie well inside the central fixed fraction, and their anchor separation d may grow within it. In the chart, scaled transported logs differ from the corresponding **linear curl differences** by O(√β r²)=O(β^(−3/10)), since the transport is here just one link. The actual conditional Gaussian comparison from the preceding note applies to the bounded readouts and their product with uniform error ε≤C H⁴β^(−1/5)+Cβ^(−3/10)+the stated exponential chart tails. Off chart no polynomial test is used.

For each good exterior the Gaussian conditional covariance matrix of the two underlying linear-vector probes is fixed by P_I and independent of exterior. Each of its means is a nearest-neighbor difference of B_I. Let m_F,m_G be the deterministic Gaussian expectations at **zero curvature mean** using the same P_I, not conditional expectations from the original interacting measure. Lipschitz continuity, the harmonic RMS bound and the uniform conditional approximation imply

    E_actual |E[F_p | exterior]−m_F|²
       ≤ C(H^(-2)+ε²+P_actual(E^c)),

and similarly for G_q, with a bounded error on bad exteriors. Consequently the covariance of the actual marginal conditional means costs C(H^(-2)+ε²+P(E^c)) by Cauchy-Schwarz. This is the term that remained uncontrolled in the pure conditional fluctuation calculation.

For fixed exterior means the Gaussian covariance of the two Lipschitz readouts is bounded by C times the absolute cross-block covariance of the underlying vectors. Interpolate from independent Gaussian blocks to the true cross block, keeping each marginal covariance and means fixed. Gaussian integration by parts along the interpolation differentiates once in each block; mollification and an arbitrarily small diagonal covariance handle merely Lipschitz and singular cases. This bound is uniform in the actual exterior-dependent shift, with no assumed smallness of B_I itself.

## Bound the actual Dirichlet Gaussian cross block

Extend free potentials by zero to the full unit lattice Z⁴. All affected faces remain inside the closed cube, so P_I is a subprojection of P_∞ onto the closure of all full-lattice curls. In Fourier coordinates P_∞=d d*/Δ, where d is wedge by (exp(i k_j)−1)_j and Δ is the sum of the squared magnitudes. It is a bounded multiplier away from an ignorable single point. Its kernel between two face **differences** is O((1+d)^(-6)): the two difference factors vanish linearly at k=0. A smooth dyadic decomposition around zero gives the bound Σ_{j≥0} 2^(−6j)(1+d 2^(−j))^(−N) with N>6, by rescaling and repeated Fourier integration by parts on each annulus. The smooth region away from zero is faster decreasing. Without the difference factors the same argument only gives d^(−4).

For a central face basis vector e_p, the potential A=d*Δ^(-1)e_p gives dA=P_∞ e_p; its link kernel decays as O((1+|x−p|)^(-3)), and dA as O((1+|x−p|)^(-4)), by the same dyadic argument for homogeneities −1 and 0. Multiply A by a deterministic cutoff supported inside radius cH about p, equal to one in a smaller fixed fraction and with first difference O(1/H). It is an admissible free potential (tree fixing does not change its curl). Outside the smaller radius the derivative tail plus the annular cutoff derivative term have combined squared ℓ² norm O(H^(-4)), since the lattice dimension is four. Therefore ||(P_∞−P_I)e_p||₂²≤ C H^(-4). The difference of the two nested projections is itself an orthogonal projection, so each cross-entry error is bounded by C H^(-4) via Cauchy-Schwarz applied after projecting both basis vectors. The same applies to each fixed finite difference combination. Thus the Gaussian conditional cross-block magnitude is at most C[(1+d)^(-6)+H^(-4)], independent of exterior data.

## Full ambient result and remaining channel

Use the exact total-covariance decomposition in the original periodic Wilson law. The conditional part is paid by the preceding Gaussian comparison plus bounded bad-exterior errors, and the covariance of means by the actual harmonic estimate. Altogether

    |Cov_actual(F_p,G_q)|
      ≤ C[(1+d)^(-6)+H^(-2)+H⁴β^(-1/5)+exponential tails],

with constants depending on the fixed bounded Lipschitz detector norms, the chosen interior fraction, and the valid chart scope, but not on the exterior or the selected periodic volume. In particular for H growing on the qualifying clock this proves ambient decay with growing lattice separation inside the box, for this class of readouts. The H^(-2) error is not claimed to be summable on the whole growing window; one should not drop that term in a large-window sum.

This is an interacting-law estimate after averaging the actual nonflat exterior, not a proof of mass generation. The measured observables explicitly reject the approximately constant local harmonic mode. The physically normalized stress trace is a scalar curvature composite and can couple to that mode; bounded thermal differences with shrinking physical support do not control it. The bound can hold in Maxwell too and is consistent with softened gaplessness and hidden/surviving neutral states. The unresolved next step is the actual low-momentum harmonic component and its physically normalized signed trace weight, not another high-pass derivative estimate. Independent internal review and the [fixture](2026-12-02-verify-ambient-wilson-high-pass.mjs) checked the projection and harmonic scaling, not a Wilson simulation, external peer review or a formal proof replay.
