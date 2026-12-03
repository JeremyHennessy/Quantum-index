# Dressing the actual trace by a local finite coherent score gives a centered null field

2026-12-03 UTC. This converts the [native-normalized finite conditional response](2026-12-03-actual-native-normalized-coherent-response-pairing.md) into an estimate for a concrete local product in the **original unmodified Wilson law**. The local finite score alone is exactly contact; its product with the full native scalar is not exactly contact, but its centered smear vanishes in L² at the stated normalization. The original trace without the score is not paid.

## Exact compact finite score, and uniform action-moment control

Use the prior [reference-Haar-preserving exterior flow](2026-12-02-native-coherent-conditional-score-is-contact.md): fix the actual boundary tree, rotate its selected non-tree links at speed h_e/√β in canonical coordinates, and leave the other reference coordinates fixed. The induced raw exterior map τ_t preserves Haar and τ_−t is its inverse. Work with a fixed small box, deterministic t with |t|≤1, and average directions over common adjoint rotations if required for a gauge-invariant observable. The [multiplicative-flow C² comparison](2026-12-02-native-coherent-conditional-score-is-contact.md) has the same controlled conditional Hessian as the original log variation. This claim is not made for arbitrary exterior-dependent amplitudes with a nontrivial Jacobian.

Let q(H) be the actual positive exterior marginal density. The local normalized score is

    L_t(H) = [q(τ_t H)+q(τ_−t H)−2q(H)]/q(H).

Locality is exact: in the ratio, pure exterior factors unchanged by the flow cancel, and the remaining cavity partition depends only on its full small boundary and affected face halo. Given H, the ratio for each direction is the conditional expectation of exp[−(S_β(τ_t U)−S_β(U))] at fixed original free interior coordinates. This is integration of the actual positive compact law, not a quotient by an estimated flux or by a Wilson loop amplitude.

For the fixed finite collection of moved faces set A=Σ_p βh_p in the original law. At |u|≤1 the face chord bound and the fixed t-speed O(β^−1/2) give

    |∂_u S_β(τ_u U)| ≤ C(√A+1),
    |∂_u² S_β(τ_u U)| ≤ C,
    |S_β(τ_u U)−S_β(U)| ≤ C(|u|√A+u²).

Indeed the first derivative of a real quaternion price against a tangent rotation is bounded by speed times its chord to identity; the shifted chord differs by at most C|u|/√β. The second derivative uses finitely many entries and costs β times squared speed. The second derivative of the raw density ratio is bounded by C(1+A)e^{C(√A+1)}. Young's inequality in √A and the actual local exponential action moment therefore bound its L^p norm uniformly in β for each fixed finite p. Conditional Jensen and the symmetric integral with total mass t² give

    ||L_t||_p ≤ C_p t².

Common root color averaging preserves this estimate. No atypical-field probability is multiplied by the sup norm of the whole physically normalized trace.

## Product identity against an actually normalized partner

Let m(H)=E[Θ_x|H] be the true conditional mean of the fixed actual scalar lift. For G exterior-measurable and unchanged by both local transformations, original-law Haar change of variables gives

    E[L_t G]=0,
    Cov(L_t Θ_x,G)=Cov(m∘τ_t+m∘τ_−t−2m,G).

The product identity uses conditional expectation of Θ_x first and then changes variables; the fact that the score alone is contact would not establish it. For a genuinely remote bare source G the transformations leave it untouched. Conditional color averaging commutes with these identities.

On an anchored page choose t=ℓ/√n_a, n_a=|b|/(βa⁴), with deterministic bounded ℓ small enough, using the established lower n_a≥c. The native normalized contrast on the right equals the constant 2 sgn(b) Q_L(B_*)ℓ² up to O(β^−1/10) in L² of the original exterior. If G is the actual signed reflected-half partner with positive cut clearance, its projected norm is the verified finite normalized reference. Thus the centered original-law pairing of the product on the left is O(β^−1/10) times that true projected norm. No covariance of the original trace Θ_x by itself was bounded.

## Two genuine local scores and their smeared centered field

Set

    Z_x = L_(t,x) [Θ_x − Θ_x^flat],   Θ_x^flat=α+a^(-4)b Ψ(1).

The flat constant does not affect the preceding paired identities since the pure score is contact. The actual fixed-stencil thermal bound ||Ψ−Ψ(1)||_4≤C/β follows exactly as the second moment there, using finite box holonomy fillings and the fourth local action moment. Combined with ||L_t||_4≤C t² this gives

    ||Z_x||_2 ≤ C t² |b|/(βa⁴) = C ℓ²

uniformly. Thus this is a uniformly square-integrable **native-unit** composite, not just a bare probe. Its actual mean is 2 sgn(b)Q_L(B_*)ℓ²+O(β^−1/10), not necessarily zero before centering.

Take two boxes with disjoint full score/flow halos, no action face coupling their free interiors or meeting both changed sets, and transformations that leave all the other box's inputs fixed. Integrating both free interiors separately gives exterior q equal to the exterior factor times the two cavity partitions. Under these geometries each L_i agrees with the original single-box score and is unchanged by the other flow, so Δ₁Δ₂q/q=L₁L₂ for their symmetric Haar differences. The two actual interior trace values are conditionally independent. A simultaneous change of variables now gives

    E[Z_x Z_y]=E[R_x R_y],     E[Z_i]=E[R_i],

where R is the calibrated conditional normalized finite difference. The same identities apply to the root-averaged products by integration of the two directions. Hence |Cov(Z_x,Z_y)|≤Cβ^−1/5 for deterministic controls and disjoint full halos; the rate uses the two L² near-constant response errors and is uniform in their separation on admitted pages.

For a bounded compact physical smear with weights a⁴f(x) on a compatible nonwrapping page and fixed lattice halo, only O(a^−4) pairs among its O(a^−4) centers overlap those halos. Uniform L² pays each touching pair, and the disjoint estimate pays all others. Therefore

    Var[a⁴ Σ_x f(x) Z_x] ≤ C_f(a⁴+β^−1/5) →0

in the prescribed refinement. This is a centered L² null field for the **score-dressed composite**, with a nonzero local coherent mean; the sign of b need not settle to conclude the centered result. It can be subtracted with bounded coefficients in qualified separated comparisons without creating a new physical signal. It does not license an unbounded coefficient or removal of the actual ambient exterior correlation.

[Fixture](2026-12-03-verify-actual-native-finite-score-dressed-null-field.mjs) checks 32 finite compact flow configurations, including contact, one marked leg and two separate marked legs. Independent internal checks verified Haar flow, local action bounds and joint normalization. The calculation is compatible with transverse Maxwell and hidden light states. It is not a theorem on the spontaneous first missing spectral moment, on all neutral modes, or on the mass gap.
