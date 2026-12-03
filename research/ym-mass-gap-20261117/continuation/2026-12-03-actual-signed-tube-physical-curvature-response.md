# The actual signed tube mean retains an imposed curvature response at the physical normalization

2026-12-03 UTC. The [thermal coherent remainder](2026-12-03-actual-signed-tube-profile-coherent-remainder.md) leaves an absolute o(1) comparison error, which would swallow a physical second-order perturbation. This follow-through computes the actual conditional response in a fixed compact tube with a derivative estimate; its error is **relative** to the imposed curvature signal, even at ω=a²κ. It is not a normalized native stress-trace or covariance bound.

## Prescribed compact tube, exact change of variables

In the true SU(2) Wilson tube with four spatial staples per active transverse edge, choose the inactive exterior so that the four oriented frozen staples at time s all equal q_s=exp(sωJ), with J a unit imaginary quaternion and the normal transports identity in the chosen description. Pin the two endpoint active links to their corresponding q_s. These data are realizable by the distinct far parallel links supplying the four staples, as in the previous note; no global flat-background claim is used. Take both buffers of length comparable to logβ and keep tested temporal or spatial marks in a fixed central offset window. All other terms not incident to the active tube are fixed and cancel in its normalized conditional expectations.

Exactly write X_s=q_s V_s. Product Haar is unchanged, endpoint V's equal identity for every ω, each spatial price on the tube is 1−Re V_s, and each temporal price is

    h(V_s^{-1} exp(ωJ) V_(s+1))

with h(Q)=1−Re Q. In particular the original observable is evaluated with the correct same perturbed frames, not identified blindly with an unperturbed temporal link. Use ζ=√β ω.

## A derivative-controlled comparison, not absolute thermal closeness

On a fixed long-log thermal chart V_s=(√(1−|z_s|²/β), z_s/√β), the **exact compact** quaternion product and its first two ζ derivatives yield

    β h(V_s^{-1} exp(ζJ/√β) V_(s+1))
       = ½ |z_(s+1) − z_s + ζ J|² + O(polylog(β)/√β) in C²_ζ,

uniformly for |ζ|≤1 and the chosen log-sized coordinate cap. The error also remains o(1) in C² after summing the O(logβ) terms; the spatial expansion and the Haar Jacobian are independent of ζ in these coordinates. The quadratic action's linear ζ term telescopes **exactly** to the endpoints, which are zero in z variables. Its quadratic ζ term is one half of the number of temporal bonds times ζ², a scalar that cancels in normalized expectations. The comparative centered quadratic field and its covariances are therefore independent of ζ.

For justification away from the expansion region, use the original [compact tube uniform tail argument](2026-12-02-actual-typical-induced-tube-coupling.md) at this good exterior: the successive true field centers change by O(β^−1/2) uniformly in |ζ|≤1, the pinned endpoints follow those centers, and the nearest-site confining margin remains fixed. In the V variables the tail off a common padded log cap is superpolynomial in β uniformly in ζ. The chart and integration domain are fixed when differentiating. Outside the chart the exact finite compact action's first two ζ scores, and the bare price and its derivatives, have at most polynomial in β and logβ bounds by the quaternion rotation formulas. Thus the differentiated contribution after normalization is still superpolynomially small. The scalar just mentioned is removed before comparing log normalizers; it is not a factor in a physical-source estimate. The true compact C² discrepancy against the normalized quadratic law is consequently o(1) for each fixed central thermal mark, including the derivatives of its actual price.

Since the quadratic law is ζ-independent, the limiting **second derivative** of the conditional mean of each temporal mark βh is 1, and that of each spatial mark βh is zero. Their finite compact means are even in ζ, by common SU(2) conjugation taking J to −J while fixing the endpoints V=1. The first derivative at zero vanishes exactly. Integrating the uniform second derivative estimates, not subtracting two absolute approximations, gives

    E_ω[βh_temporal] − E_0[βh_temporal]
           = (½+o(1)) βω²,
    E_ω[βh_spatial] − E_0[βh_spatial]
           = o(βω²),

uniformly for 0<|√β ω|≤1. Sign and constant are in the convention h=1−Re Q. Any fixed finite linear combination has response (A/2+o(1))βω² with A the total coefficient of the tested temporal marks. In particular, the prior signed F−(S_0+S_1)/6 retains this nonzero response despite canceling the leading quadratic endpoint profiles.

With ω=a²κ, corresponding to a prescribed time slope of a smooth gauge potential in a fixed transported direction, the temporal response divided by βa⁴ tends to κ²/2. The comparison resolves the tiny curvature-size difference over the earlier absolute thermal o(1). It does not claim the deterministic oscillation occurs with adequate weight in the actual exterior, does not transfer the programmed response to spontaneous covariance, and leaves the extension to unrestricted nonflat backgrounds and full physical widths open. The scalar chosen by the pinned normalized construction is not automatically this bare combination. In particular, [an imposed exterior derivative can be an exact contact score](2026-12-02-native-coherent-conditional-score-is-contact.md), so no long-distance spectral statement is taken from the calculation. Maxwell and hidden gapless weight remain live controls.

[Fixture](2026-12-03-verify-actual-signed-tube-physical-curvature-response.mjs) checks 256 compact quaternion C² path expansions and exact finite-chain telescopes. Independent internal check verified the moving exterior/fixed integration coordinates, normalization derivative, symmetry and arbitrarily small ζ scaling. No inverse trace moment or mass-gap conclusion.
