# The native trace section and plaquette energy have the same imposed coherent response in rough Wilson boxes

December 2, 2026 UTC. This advances the [fixed scalar section comparison](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) beyond prescribed **smooth full input fields**. Keep the actual true nonflat exterior sampled from the periodic Wilson law. On that exterior impose a specified coherent infinitesimal boundary curvature, and integrate the entire actual compact conditional interior. The *symmetric second response* of the exact fixed scalar stencil agrees relatively with that of its symbol-matched plaquette sum, even at a curvature increment of physical size a². This controls a genuine conditional nonlinear response of the rough field, not the spontaneous distribution or covariance of the collective mode. In particular it supplies neither a stress-trace decay bound nor the missing inverse moment.

The scalar-plane terminal reduction has the earlier [canonical projective precedent](2026-11-30-pinned-scalar-terminal-projective-test.md); the new input is conditional response under the actual rough Wilson Gibbs measure, with the common normalization canceled rather than estimated in magnitude.

## Coherent direction on the actual fixed-boundary chart

Use the [embedded exterior-conditioned cube](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md) with side H growing at most a fixed power of log β, enough to contain the fixed stencil strictly in its interior. Work on native nonwrapping pages. Use the deterministic gauge on the boundary sampled from the original exterior, its boundary tree and the bottom-rooted x4 interior free forest. Let Ψ be the fixed scalar section of the actual trace and L the local plaquette polynomial with its same smooth constant-curvature symbol. Put D=Ψ−L−(Ψ−L)(1). The quadratic jet of D in actual raw logs is the fixed real form Q_D(dA), with Q_D(B_*)=0 on each constant adjoint two-form B_*. For L the corresponding value Q_L(B_*) is the positive quadratic curvature norm for a nonzero B_*, in the chosen symbol normalization.

Fix such a B_* of bounded size. Pick an ordinary affine real Lie-algebra one-form with curl exactly B_* on all the box faces, and subtract the gradient of its integrals along the full boundary-plus-interior tree. The result h is zero on that tree, still has constant curl B_*, and its coefficients have a fixed polynomial bound in H (tree paths have length O(H)). The constant form is co-closed at every free edge since the opposing adjacent faces occur together. Thus B_* is orthogonal to the free curls im d_int. Denote the boundary and interior parts of h by h_∂,h_I.

For a fixed actual exterior, vary the canonical **boundary non-tree** logs by t h_∂/√β, |t|≤1, leaving other exterior links unchanged in that coordinate chart and using the original gauge transformation to interpret modified links if needed. This is a counterfactual boundary variation. The original exterior is not assumed to be distributed as the varied exterior in the ambient Wilson law. For each t the free variables are drawn from the true compact Wilson Gibbs law *conditional on the resulting exterior*. All faces depending on a free link lie in the closed cube; constant exterior action terms are irrelevant. At t=0 this is the exact original conditional law.

On good actual exteriors the boundary chord cap is δ_∂≤β^(-9/20) and canonical logs have sup O(H²δ_∂). It remains a good chart with uniform margins for |t|≤1 since a shift is poly(H)/√β. Off the good exteriors define parameters using a measurable principal log of each boundary link (a fixed axis choice at the antipode), frozen as a function of the given outside configuration, and its exponential after the displayed t displacement. This is smooth in t for each fixed exterior, including the exceptional ones, without a smooth selection in the exterior. Boundary forest links remain identity.

## A relative C² conditional comparison, not a TV estimate at the physical amplitude

Use a smooth cutoff χ in the translated free variable A = A_raw − t h_I/√β, equal to one on half of the log chart and zero outside r=β^(-2/5). With the original principal charts on its support this gives a smooth cutoff in compact raw links, extended by zero independently of any antipodal convention. In original raw-link variables t derivatives of the cutoff are supported away from the smaller chart; the preceding actual conditional tail bounds hold there uniformly for |t|≤1. When differentiating the free integrals at fixed raw coordinates, all first and second derivatives of the parameterized boundary action or the cutoff are bounded by powers of β and H. The observable βD is bounded by Cβ and is independent of t at fixed raw internal links. Hence the complement, with its first two derivatives, is exponentially small relative to the relevant chart integral, using the uniform conditional partition lower from the actual chart. No derivative is taken of a sampled boundary gauge or of a fallible selector.

On the translated chart the scaled linear curvature is Z+t B_*, with Z=√β(d_int A+b_∂(0)). Orthogonality gives

    ||Z+t B_*||² = ||Z||² + 2t ⟨√β b_∂(0),B_*⟩ + t²||B_*||².

The last two terms are independent of the free A. Their scalar Gaussian factor cancels **before differentiating** the normalized expectation. Hence the remaining Gaussian law γ_0 for A, with its actual harmonic forcing, is exactly independent of t. The compact action and Haar log weight differ from this Gaussian by R_t on the common chart. Taylor expansion of each compact face product and the Haar Jacobian gives

    sup |∂_t^j R_t| ≤ poly(H) β^(-1/5),   j=0,1,2.

For example the cubic action gives factors β r³, √β r², r for the three orders, times polynomial H from h and the number of slots. Higher Taylor terms and Jacobian derivatives are smaller. The free translation has constant Lebesgue Jacobian; the original Haar factors are part of R_t. The coefficient h is deterministic and no interactions have been replaced outside the proved chart. Multiplying the exponentially small tail by derivatives of the canceled scalar factor only costs powers of β,H; the actual conditional partition divided by the Gaussian normalizer is already bounded by the chart comparison plus its relative tail.

On the same chart
     
    βD(U_t) = Q_D(Z+tB_*) + R_D(t,A),

where the C²(t) remainder is at most poly(H) β^(-1/5) by the finite fixed-stencil Taylor identity, and Q_D has zero second t derivative for each A. The actual Dirichlet Gaussian mean gives E_(γ0)||Z||² ≤ poly(H) β^(1/10) on good exteriors, by its exact covariance rank and ||√β b_∂||₂² bound. Thus the Gaussian integrals of |Q_D| and |∂_t Q_D| are at most poly(H) β^(1/10) and poly(H) β^(1/20), respectively. It would be too expensive to multiply the chart bound by the supremum β r² of the quadratic; these expectation bounds avoid that. Off-chart Gaussian moment tails are negligible by the previous uniform mean and covariance bounds.

Write the modified conditional expectation as the quotient of γ_0-integrals with the same χ e^(R_t), and include the estimated complements. The denominator differs from one by O(poly(H) β^(-1/5)), with first two derivatives of the same order. Applying the product and quotient rules using the preceding moment budgets proves

    sup_good,|t|≤1 |∂_t² E_t[β D]| ≤ poly(H) β^(-1/10) =: ε_β →0.

Run the same argument for L, for which the Gaussian quadratic has constant second derivative 2Q_L(B_*). Then ∂_t² E_t[β(L−L(1))] differs from 2Q_L(B_*) by at most C ε_β. The cubic, Jacobian and complement estimates are used here at the level of **parameter derivatives**, not only probability measures at two slightly different boundaries.

## True exterior weight and the physical symmetric response

The [actual native boundary event](2026-12-02-actual-periodic-conditioned-wilson-gaussian-chart.md) has exceptional probability at most C H³ exp(−cβ^(1/10)). On exceptional original exteriors the smooth compact t prescription is still valid. Differentiate normalized conditional expectation under its true Gibbs weight: the scores from −βS have sup O(poly(H)√β) and second derivative sup O(poly(H)); β times any fixed-stencil bounded polynomial has sup O(β). The two expectation derivatives are thus bounded by poly(H) β² without dividing by an estimated rare partition value. Averaging against the original exterior probability pays the exception while leaving no need for a uniform good event across an entire physical volume. The averaged derivative of L has the same nonzero limit; for D the averaged derivative still tends to zero.

For a fixed bounded u, take t_a=√β a² u. Define the symmetric contrast at either a good fixed exterior or after averaging over the original exterior, for a local observable O, by

    C_a(O)= E_(t_a)O + E_(-t_a)O − 2E_0 O.

Integrating the second derivatives across the symmetric interval gives

    a^(-4) C_a(Ψ−L) = O(u² ε_β),
    a^(-4) C_a(L) = 2u² Q_L(B_*) + O(u² ε_β),

with the small averaged exception absorbed if needed. With the standard symmetric second difference convention the factor two is from Q_L(B_*) t² at each shifted point; the original normalization of β O and the physical t_a scale give a⁴. This is a physical-size result because the error comes with t_a² **before** normalization. A generic chart TV error would not pay this. For a nonzero direction u, the ratio for Ψ against L tends to one. If the actual native multiplier b_(N,p) from the scalar trace is applied to both, the same ratio holds; there is no assertion that multiplying ε_β by a merely subpower b makes the **absolute** error vanish. Additive source constants cancel exactly.

The same bound on this **response** sums against fixed physical quadrature weights of bounded total absolute mass across geometrically disjoint boxes, since it is linear in those expected differences and uniform in the relevant faces. If interpreting a simultaneous conditional intervention, prescribe disjoint free interiors and nonoverlapping changed boundary links with a gap, so each interior responds only to its own varied boundary; no favorable event across all boxes is assumed. No ratio is claimed for a signed quadrature sum whose leading L response cancels. This does not compare arbitrary alterations of a dense true blocked field or guarantee propagation to later native outputs.

## Scientific limit

This pays the fixed scalar stencil's mixed rough-background / imposed coherent second response, which was absent from both the smooth deterministic calibration and the spontaneous microscopic thermal estimates. It retains the actual external conditioning and uses the full compact law. It still does not bound the **spontaneous** long-distance covariance of the exterior's collective field, the complete physically normalized signed stress trace at fixed distance, or the missing inverse moment. The comparison can hold for Maxwell and says nothing about neutral soft states, perimeter attenuation, or the full mass gap. No production changes.

Independent internal review checked tree forcing, exact cancellation of scalar Gaussian factors, C² error and normalized exceptional derivatives. The [fixture](2026-12-02-verify-native-rough-coherent-curvature-response.mjs) checks finite tree/curl and signed-response arithmetic, not a Wilson simulation or formal replay.
