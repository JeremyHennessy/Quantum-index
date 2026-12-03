# Native noise pays the overlap of two hidden center shifts, not their total action

December 2, 2026 UTC. This gives an arbitrary-depth comparison on actual nonlinear native kernels for a different class of center displacements than the [small collective-action expansion](2026-12-02-joint-native-kick-moments-and-correlated-block-threshold.md). It permits groups with diverging total action. It does not supply the overlap bound for typical Wilson predictors.

## Exact pairing and compact concavity

At a simultaneous group of genuinely native outputs, condition on the common live history and tags, so actual baseline predictors q_e are given. They need not be flat or use a minimizing selector. The baseline p_0 is product vMF at rates λ_e. A comparison first draws a joint hidden vector of chord shifts δ_e with q_e+δ_e unit, then draws at those centers with the same true native noise. Subsequent maps see the outputs, not the hidden shift. Other conditional kernels must be shared functions of the same visible history.

For fixed δ the native likelihood is L_δ(V)=exp(Σ_e λ_e V_e·δ_e). With Z(x)=∫_S³ exp(x w_0)dH(w), the pairing at independent hidden copies δ,δ′ is exactly

    E_0 L_δ L_δ′ = ∏_e Z(λ_e sqrt(1+2 δ_e·δ′_e))/Z(λ_e).

This uses the two unit-center identities 2 q_e·δ_e=−|δ_e|² and its primed version. Even for antipodal excursions the square-root argument is nonnegative because it is the squared norm of q_e+δ_e+δ′_e. Averaging gives the actual squared visible likelihood, i.e. one plus chi-square divergence.

The function u↦log Z(λ√u) is concave on u≥0. Its derivative at u>0 is (λ²/2)(r_x/x), where x=λ√u and r_x=(log Z)'(x). Axial integration by parts on S³ gives r_x/x=E_x(1−w_0²)/3. The expectation of w_0² is nondecreasing: the |w_0| marginal is tilted by cosh(x|w_0|), with increasing likelihood ratios in |w_0| as x increases. The derivative extends at zero. The tangent at u=1 therefore bounds the paired likelihood in **signed** overlap. Put Y_e=√(λ_e r_(λ_e)) δ_e. Then

    1+chi²(p_mix || p_0) ≤ E exp(Y·Y′).

The overlap includes the radial chord parts. Replacing its dot product by absolute values, or deleting the radial means, loses essential information.

## A sufficient joint criterion with no trace budget

Assume conditionally on the common history Y has mean m and a joint covariance proxy Σ≥0 such that E exp(v·(Y−m))≤exp(vᵀΣv/2) for every real v. This is a full conditional sub-Gaussian assumption, not a conclusion from knowing even all one-coordinate marginal variances. For independent copies first condition on Y and replace Y′ by the matching Gaussian G′ in the linear exponential; then condition on G′ and replace Y by a matching independent G. For norm of Σ less than one,

    E exp(Y·Y′) ≤ E exp(G·G′)
       = det(I−Σ²)^(-1/2) exp[mᵀ(I−Σ)^(-1)m].

The Gaussian formula follows by the independent normalized sum and difference of the centered copies; singular covariance is covered by continuity. In particular when ||Σ||_op≤1/2,

    log(1+chi²(p_mix || p_0)) ≤ C (||m||²+||Σ||_HS²).

The trace of Σ does not enter. A dense proxy is allowed, but every squared cross-slot contribution is paid.

For calibration use fixed-angle edits δ_e=(cos α−1)q_e+ξ_e sin α t_e, where t_e is a predictable unit tangent and ξ_e a hidden symmetric sign. With independent signs the proxy eigenvalues are λ_e r_(λ_e) sin²α, one per edge. The radial mean costs Σ_e λ_e r_(λ_e)(1−cos α)². If one sign is shared over a group it produces a rank-one eigenvalue equal to the sum of its tangential weights, not the previous separate costs. On a bounded ancestry with O(a_i^(-4)) slots at layer i, logarithmic λ_i and diffuse independent sign angles α_i=O(a_i^(1+ε)), the mean and squared proxy budget is O(a_i^(4ε)(1+log(1/a_i))²), summable on the native clock. The total action of even this explicit native conditional experiment may diverge like a_i^(-2+2ε) times a logarithm when 0<ε<1. One group may contain all slots in the footprint. This is a true noise comparison example, not a claim that actual upstream Wilson kicks have this sign law.

## Compose the comparison without differentiating the selector

For several groups on the actual common visible record suppose a verified predictable **pathwise** envelope sums their conditional log-second-moment costs to at most b. Conditional iteration of the likelihood supermartingale then gives E_0[R|U]=1, E_0[R²|U]≤exp(b) at the common bare input U, independently of terminal depth. Unchanged selectors can be nonlinear and discontinuous. An unconditional expectation bound on the budget is not sufficient for this iteration. At fixed U any square-integrable downstream O satisfies

    |E_mix(O|U)−E_0(O|U)| ≤ sqrt(exp(b)−1) sqrt(Var_0(O|U)).

If the **entire** comparison, including the edit rule, has bare support in the opposite half of a complete cut from an actual signed packet pair A, apply the [separated reflected norm argument](2026-12-02-signed-physical-source-heat-floor-arbitrary-depth.md). Conditioning A across the cut gives the bound sqrt(M_4) sqrt(exp(b)−1) (E Var_0(O|U))^(1/2) on the signed pairing, with its actual reflected four-point norm M_4. This is not a coincident norm of |A| and not a ratio to a potentially canceled signed expectation. It cannot be applied with overlapping cones or a nonlocal edit rule.

## Effect on B

This removes a cap on total movement for a new class of native center comparisons and specifies a joint conditional overlap target through arbitrary actual subsequent maps. It does not verify that typical nonflat Wilson predictors admit such a proxy, or that changes in tag likelihood can be ignored. Coherent transport can appear as a large eigenvalue even if marginal motions are tiny. The full physically normalized fixed-output stability, the trace D1 moment, and the low neutral covariance are unchanged. The result also has commuting controls and is not a mass-gap proof.

Independent internal verification and [compact likelihood fixtures](2026-12-02-verify-native-noise-overlap-action.mjs) check the exact pairing, concavity and proxy arithmetic. They do not simulate actual upstream configurations.
