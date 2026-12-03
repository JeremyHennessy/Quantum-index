# An actual source-weighted entropy action for native Wilson predictor shifts

2026-12-02 UTC. The [predictable center comparison](2026-12-02-source-weighted-predictable-wilson-shift-budget.md) required a deterministic accumulated movement cap and an essentially bounded normalized source. Neither is needed in the new criterion. Both the shift energy and the entropy price are taken under the actual positive source tilt, and only the steps whose kernels change are charged. This is a finite-regulator estimate uniform in the number of stages once these two weighted quantities are paid, not a proof that they are small for the full native comparison.

## Actual tangent score

On common history coordinates start from the same bare compact Wilson law and unmodified tag kernels. At each marked conditional native noise draw, interpolate its predicted unit quaternion q_t between the compared q and q' in the same gauge. For example choose its shortest spherical geodesic, picking a definite measurable perpendicular direction at antipodal endpoints. The histories themselves are not differentiated: at any fixed history t only moves the center. Unmarked kernels and tags are identical as *functions of the common history*, even though their unconditional distributions under the comparison can differ.

At a marked step j the native density of V_j is proportional to exp(λ_j V_j·q_t). The derivative X_j=λ_j V_j·q̇_t is conditionally centered, since q_t·q̇_t=0. Its conditional log Laplace transform is exactly

    log Z(λ_j sqrt(1+u²|q̇_t|²))−log Z(λ_j) ≤ u² k_j/2,
    k_j = λ_j |q̇_t|²,       u∈R.

Here Z is the one-link SU(2) partition, log Z has slope at most one, and the square root is bounded by its tangent at one. The result is valid on both nonlinear branches and on arbitrary nonflat earlier fields, provided the distinct chosen centers are actually measurable at the time of their noise draw. It is exact for any angular velocity; it does not approximate an interpolation of the original input field through its discontinuous selectors.

## Pay only actual conditional source entropy at the changed steps

For a fixed H≥0 on the canonical joint record, take ν_t=H P_t/E_t H, where H is integrable and has strictly positive P_t mean. At fixed finite regulator, the same integrable H is allowed for all t because the conditional likelihood ratios between these path measures are bounded there. Their log derivatives are uniformly bounded at each finite regulator by π Σ_j λ_j for shortest geodesics. Thus differentiate under the integral at fixed regulator; for measurable history-dependent choices a common finite-regulator dominated bound still suffices.

For each edit j let D_j(t,h) be relative entropy of the conditional noise at history h under ν_t versus under P_t. The standard [entropy variational inequality](https://doi.org/10.1002/cpa.3160280102), applied conditionally at ±u with the exact score, gives

    |E_(ν_t)[X_j | past]| ≤ sqrt(2 D_j k_j).

If D_j or k_j is zero, use the optimization limit or exact zero score. If conditional entropy is infinite and speed positive the bound is simply unavailable there; a nonedited or zero-speed step contributes exactly zero. Taking expectation and summing over marks with Cauchy–Schwarz gives the derivative and an integrated comparison,

    |d/dt log E_t H|
       ≤ Σ_(edited j) E_(ν_t) sqrt(2 D_j k_j)
       ≤ sqrt(2 𝓓_t 𝓚_t),
    𝓓_t = Σ_(edited j) E_(ν_t) D_j,
    𝓚_t = E_(ν_t) Σ_(edited j) k_j.

    |log(E_1 H/E_0 H)| ≤ ∫₀¹ sqrt(2 𝓓_t 𝓚_t) dt.

The first bound can be smaller when rare movements and highly informative histories occur in different places. Marked entropy is at most full path entropy by the chain rule, but can be much smaller: bare-source information and conditional tag entropy are not charged in the score unless their kernels change. In particular H measurable in the shared upstream bare data alone yields zero changed noise entropy and equality, even if the bare source entropy is arbitrarily large. For a physically normalized source on the coarse output or common joint bare/output data, the correct budget is genuinely measured under its own positive normalized tilt. No deterministic K cap, probability of global quietness, or H supremum was used.

## Endpoint-only bound with no intermediate source estimates

For two actual alternatives P,Q on common histories let R=dQ/dP and d_j the predictable center chord. Tilt both by the same H, obtaining ν_P and ν_Q. The exact tilted KL identities give

    E_(ν_P) log R ≤ log(E_Q H/E_P H) ≤ E_(ν_Q)log R.

For a step j, the earlier exact native moment at power −u gives log E_P exp(−u log L_j)≤u(u+1)λ_j d_j²/2 conditionally for u>0. Conditional entropy duality after the ν_P tilt, then summation, implies

    E_(ν_P) log R ≥ −𝓓_P/u −(u+1)𝓚_P/2,
    𝓚_P = E_(ν_P) Σ_(edited j) λ_j d_j²,

with 𝓓_P again the **edited** conditional entropy only. Reverse P,Q to bound E_(ν_Q)log R above. Optimizing u yields respective costs sqrt(2 𝓓_P 𝓚_P)+𝓚_P/2 and sqrt(2 𝓓_Q 𝓚_Q)+𝓚_Q/2, independently of total depth. Neither result asserts one can replace the comparison source-weighted action by its ordinary Wilson mean. For a signed test one can treat positive and negative parts separately if their own budgets are paid; dividing by the small signed expectation requires an independent noncancellation bound.

## Scientific scope

This removes the uniform all-histories displacement requirement from the native likelihood comparison, so exceptional movements can now be treated by their actual action under H. The first proof-relevant remaining task is to pay these marked neutral source actions for actual predicted centers on typical curved fields at arbitrary refinement. No uniform physical scale weighted action bound has been established, and the two models must use the same unedited kernels on the common record. No raw Wilson-perimeter cancellation or coherent curvature bound follows. This information estimate also works in commuting/Maxwell comparators and cannot rule out logarithmically improved gapless tails, blind low-energy states or surviving neutral singlets. No new trace inverse moment or mass gap. Separate internal check and [384 finite adaptive entropy fixtures](verify-source-weighted-wilson-shift-entropy.mjs); no formal or external verification.
