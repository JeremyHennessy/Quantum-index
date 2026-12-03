# A signed physical Wilson source pays remote descendant noise changes at arbitrary depth

2026-12-02 UTC. This applies the [relative native heat floor](2026-12-02-native-heat-floor-relative-arbitrary-depth.md) to a genuinely signed, physically normalized bare trace pair through the full compact predictors. A remote output can be normalized without paying the supremum or coincident norm of the signed bare source. The edit must be separated from the source by an actual orthogonal reflection; this is a transport comparison, not an upper on the unperturbed covariance.

## Geometry and the source normalization

Use the real normalized bare packets F_N and θF_N of the [positive trace construction](2026-12-02-positive-spatial-bare-cut-trace-moment.md), with A_N=F_N θF_N. Put both strictly in the negative half of a different transverse spatial site reflection π; all four original and π-reflected packet supports are pairwise separated by fixed physical gaps, as in the [previous remote curvature experiment](2026-12-02-remote-signed-physical-source-curvature-response.md). Let M₄=E[A_N πA_N]≥0, bounded in the actual ordered regulator tails by separated native four-point convergence. To use ratios of reflected source scales one may also assume the fixed M₂=E A_N tends to a positive value. We never bound E[A_N²] or the cutoff supremum of A_N.

Let O be a signed local actual descendant output at the chosen level m. Require every regulator's full deterministic ancestry of O, allowing all possible site/frame choices and fallback branches, inside the open positive π half at fixed physical clearance. Such a uniform bounded physical halo exists for fixed output stencils by the [native backward support estimate](2026-12-02-conditional-finite-range-for-deep-paired-wilson-history.md); placement must allow that actual halo, not just the displayed support. Use gauge-invariant O and gauge-covariant local comparisons, or average the local difference over gauge as appropriate. Both histories have the exact same bare law µ. Write P_U,Q_U for the auxiliary seed/output laws at fixed U and put Δ(U)=E_(Q_U)O−E_(P_U)O. Integrating out the seeds leaves Δ a genuine function of the positive-half bare ancestry; no claim of independence of the two halves under a source tilt. Actual bare cut factorization and reflection Cauchy–Schwarz give

    | E_Q[A_N O]−E_P[A_N O] |
       = | E_µ[A_N Δ] | ≤ √M₄ ||Δ||_(L²(µ)).

Here M₄ is a separated physical norm with no cutoff-depth factor. Both descendant outputs are the specified same observable on common state coordinates; their local kernels may differ in the ways below.

## An unconditional-in-depth signed-source application of the heat modification

Replace only deterministically marked central noise laws in that ancestry at levels i≥k by their positive heat-factor versions. Conditional on the bare field, use the canonical central noise coordinates, in which true independent W multiply the *actual* predicted Q at each step. The canonical measures and their densities do not require the selectors to be continuous, fixed, or quiet. For their local full-record density R at fixed U, E_(P_U)(R−1)=0. Thus conditional covariance and Cauchy give

    |Δ(U)|² ≤ Var_(P_U)(O) E_(P_U)(R−1)².

The uniform relative bound D in the heat-floor lemma already gives E(R−1)²≤(e^D−1)². A sharper aggregate keeps the product factorization: each single modified seed has E r_i=1 and Var(r_i)≤4q_i² when q_i≤1/2, from its endpoint-uniform likelihood. Therefore with n_i actual deterministic marked seed counts,

    E_(P_U)(R−1)² = ∏_(marked e)(1+Var(r_e))−1
        ≤ exp(4 Σ_(i≥k) n_i q_i²)−1,

independently of the conditioned U and cutoffs. This is not an independence statement after conditioning on the eventual output. In the bounded physical halo n_i≤C a_i⁻⁴ and q_i decays with any chosen mesh power by making the heat time constant ε small. Thus for every fixed P>0 the total signed comparison is bounded, with suitable ε(P), by

    C_P a_k^P √M₄ [E_µ Var_(P_U)(O)]^(1/2),

uniformly in all finite terminal depths N beyond the marked stages, for a fixed output halo. It is a genuine control against the actual signed physical bare source, even though the bare packets live at terminal mesh and carry its running normalization. It costs only conditional fluctuations of the downstream observable; every component determined by U cancels exactly. Dividing by a positive anchored M₂ is permitted in its ordered tails, not dividing by a potentially tiny mixed expectation E[A_N O].

A concrete actual choice is O=a_m⁻⁴ times a centered coarse plaquette trace, at remote output m with its complete physical ancestry contained in the positive half. Its conditional standard deviation is at most a_m⁻⁴, so changes starting at k≥m cost at most C_P√M₄ a_m⁻⁴ a_k^P. At fixed m this is uniform in N; with k≥m and bounded geometry the error vanishes at fine output m for P>4. This uses the full actual compact descendants and their rare branches, not a small-amplitude expansion. It does not identify this plaquette O with an assumed physical continuum stress trace or assert the unmodified mixed expectation has a nonzero continuum limit.

## Arbitrary predictable center edits give a different, coupled cost

Under the same locality and shared-kernel conditions, take the [actual vMF center comparison](2026-12-02-source-weighted-predictable-wilson-shift-budget.md). Conditional on U the path entropy is exactly

    KL(P_U || Q_U)=½ E_(P_U)[Σ λ_j r_(λ_j)|q_j−q'_j|²],

where r_λ is the native mean and unchanged conditional tag kernels contribute zero. This follows from the conditional chain rule on common state histories; the unconditional tag distributions might still change. For any bare-measurable baseline c(U), integrate the difference of two full-record densities against O−c. Hellinger Cauchy and (sqrt p+sqrt q)²≤2(p+q) give

    |Δ(U)|² ≤ E_(P_U)[Σ λ_j r_(λ_j)|q_j−q'_j|²]
       × { E_(P_U)[(O−c(U))²] + E_(Q_U)[(O−c(U))²] }.

We use the convention ∫(sqrt p−sqrt q)²≤KL(P||Q), so the factors of two cancel. Apply reflection after integrating this **product of conditional costs**, not after replacing it by the product of separate expectations. It provides a nonperturbative criterion for remote actual curvature/predictor changes without a worst-case source norm. No physical bound on this product has been proved for the true nonlinear two-field comparison.

## Scope and strategy

The heat-law replacement removes depth and small-angle restrictions for a genuine remote signed normalized mixed response, but leaves the ordinary signed trace covariance, the central corridor, source-dependent selectors and systematic coherent curvature unestimated. Bare-perimeter attenuation still matters for dividing by an unanchored mixed loop expectation. This comparison is compatible with Maxwell, logarithmically improved gapless spectra, neutral singlets and hidden light states. Rare events are paid relatively for the pointwise noise-law comparison, not uniformly for arbitrary physical predictor displacements. No new inverse moment or mass gap. Independent internal review checked the native support, reflection normalization, conditional entropy and centered signs. The [960 finite algebra/likelihood fixtures](verify-signed-heat-floor-ancestry.mjs) are arithmetic, not a continuum field simulation.
