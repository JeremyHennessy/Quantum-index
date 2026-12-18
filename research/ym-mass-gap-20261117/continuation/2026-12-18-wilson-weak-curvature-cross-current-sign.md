# Wilson magnetic cross-current sign is indefinite even at arbitrarily small coherent curvature

December 18, 2026 UTC · Track A / A3 falsification. Test the proposed termwise sign route for the actual normalized spatial rest-source current. The compact SU(2) local action and the gauge symmetry do **not** make neighboring magnetic cross terms have fixed sign, even if each plaquette in the whole configuration has uniformly small curvature and the two relevant holonomies genuinely do not commute.

## Exact occurrence in the original Wilson Dirichlet pairing

Let w_p=1−Re tr(U_p)/2, H=−aΔ+κΣ_p w_p, and let the vacuum ground transform be formed with the actual normalized positive gauge-invariant Ω. Polarization of the exact ground-state Dirichlet identity gives
    <(w_p−Ew_p)Ω,(H−E₀)(w_q−Ew_q)Ω> = a E_Ω[∇w_p·∇w_q].
Here gradients are upstairs in the product of unit SU(2) metrics and paired only in shared links; the functions are gauge invariant. This is an entry of the first moment for the unchanged magnetic representative of the signed rest stress; to sum those entries multiply by its exact factor (2κ|Z|)²/V. It is not the unweighted covariance. The terms can also occur before taking any energy cutoff; replacing the equality by an unsigned bound incurs a genuine debit, rather than a convention choice.

Take adjacent coplanar elementary plaquettes sharing one oriented edge u from A to B; describe both as u followed by the reverse of a complementary path from A to B. Reversing a loop if needed does not change its real trace. With h∈S³ the unit quaternion for u and p,q∈S³ the complementary transports, w_p=1−h·p, w_q=1−h·q. The unit-sphere tangent projection gives exactly
    ∇_u w_p·∇_u w_q = p·q −(h·p)(h·q).
This is the scalar product of the two perpendicular components, not the product of class traces. It is invariant under a common change of endpoint gauge. Since there is only one shared link it is the entire cross-current entry's pointwise density.

## Both signs in a genuine low-action non-Abelian region

Set h=1 and use p=cos θ+sin θ e₁, q_s=cos θ+sin θ (s e₁/2+√3 e₂/2), s=±1, for 0<θ<π/4. Assign the two holonomies by adjusting one distinct link in each complementary path, taking all other links to be 1. The assigned complement edge can be inverted depending on path orientation. On a torus large enough to avoid wraparound, both placements exist, and every plaquette is either trivial or has group angle at most 2θ by the bi-invariant triangle inequality. Hence all plaquette defects are O(θ²), and the configurations are not large-action spikes. The two shared-frame plaquette holonomies do not commute: the magnitude of the vector cross product of their imaginary parts is √3 sin²θ/2; changing the sign s does not change it. Meanwhile
    w_p=w_q=1−cos θ,
    ∇_u w_p·∇_u w_q = s sin²θ/2,
    ||∇_u w_p|| ||∇_u w_q|| = sin²θ.
The two signs retain exactly half the geometric normalization at every θ, including θ=Cℓ² (bounded bare curvature in physical units). A continuity neighborhood at each finite regulator preserves strict sign and bounded defects. Its preimage under gauge quotient has strictly positive actual measure, since Ω>0 and the product Haar law has full support. No uniform lower probability along refinement is asserted; bare action closeness alone would not justify one.

Thus a proof by **pointwise** sign or uniformly small **relative** shared-link cross terms fails for the original compact Wilson magnetic frame, including smooth noncommuting configurations. Unlike an auxiliary spectral countermodel, these are configurations of the actual law. No claim is made about the signs of the integrated entries, projected low band, quantitative typicality, or decay. The one-link geometry also admits Abelian sign controls, so it cannot be a non-Abelian mass-generation mechanism. Pivot to a genuinely weighted signed estimate under the unchanged law, retaining both the exterior predictor and its correlation with the full stress source. Earlier negative curvature and rare-event estimates remain intact.

[Geometry and arithmetic fixture](verify-wilson-cross-current-circuit-hilbert-2026-12-18.mjs).
