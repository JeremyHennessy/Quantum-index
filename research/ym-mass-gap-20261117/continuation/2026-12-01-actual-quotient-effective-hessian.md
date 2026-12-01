# The effective SO(3) Wilson force has an annealed short-range nonlocal Hessian

**Scope:** the actual marginal of the four-dimensional isotropic SU(2) Wilson law on the same dyadic tori as the [periodic sign estimate](./2026-12-01-periodic-center-replica-cancellation.md). No replacement of that marginal by a simpler action is assumed. This answers an effective-interaction question, not whether its continuous fields cluster.

## Direct differentiation of the positive finite density

Use normalized Haar on the SO(3) links. In a local lift chart of these links let t_p(Q)=Re B_p(Q), the trace of their chosen smooth SU(2) lifts. Up to a constant independent of Q the density is the positive finite sum

    exp K(Q) = Σ_σ exp[β Σ_p (dσ)_p t_p(Q)],

where σ runs over link signs. This formula transforms invariantly between charts by a change of summation variable. In particular K is a smooth log-density; no derivative of a sign convention is needed. Work with right-invariant unit link derivatives ∂_e, ∂_f. For each p let T_p=sign(U_p) denote the *sign of the physical trace* (away from trace zero), so (dσ)_p=sgn(t_p) T_p. The compatibility of periodic fibers is built into the sign sum. Direct differentiation gives

    ∂_e K = β Σ_{p∋e} (∂_e t_p) E[(dσ)_p | Q],
    ∂_f ∂_e K =
        β Σ_{p∋e,f} (∂_f∂_e t_p) E[(dσ)_p | Q]
        + β² Σ_{p∋e,q∋f} (∂_e t_p)(∂_f t_q) Cov((dσ)_p,(dσ)_q | Q).

The first term is strictly local. In the second term |∂_e t_p|≤1 by unit-quaternion differentiation, and the two factors converting (dσ) to T are deterministic signs. Also Cov(T_p,T_q|Q)=4 Cov(I_p,I_q|Q). Trace zeros may be ignored for the norm estimates (the finite density is absolutely continuous and nontrivial face traces have zero sets of Haar measure zero), or the exact derivative identity can be used directly there in the smooth lift coordinates.

## Consequence on the true quotient law

For e and f sharing no plaquette, let D be the smallest graph distance between an incident face of e and one of f. With τ_β as in the [replica bound](./2026-12-01-periodic-center-replica-cancellation.md) and m=min(D+1,L²),

    ||∂_f∂_e K||_{L¹(Q)} ≤ 144 β² τ_β^m/[800(1−τ_β)].

There are at most 36 pairs. Since the same mixed derivative is bounded pointwise by 36β² (each sign has variance ≤1), for every finite u≥1 its Lᵘ norm has a bound of order C β² [τ_β^m/(1−τ_β)]^(1/u). The uniformity is for fixed unit link directions, but the estimate in fact uses a direction-independent sum of face-sign covariances, so it also bounds the local operator norm over directions at those two links. There is no worst-case derivative contraction; the earlier imposed-sheet fixtures explain why pointwise uniform estimates would require additional restrictions. Summing these bounds in f away from e has no volume factor since the number of links at lower-corner graph separation ≤D is at most C(D+1)^4, and graph diameters are O(L). This shows the nonlocal tail of the log-density Hessian is short in actual-law norms, not that its local part is small or sign-definite.

On a chart away from trace zero, the candidate bare quotient log weight K₀=βΣ |t_p| gives the explicit force defect

    ∂_e(K−K₀) = −2β Σ_{p∋e} (∂_e r_p) E[I_p | Q].

By conditional Jensen, boundedness of I, and the one-cube bound for a physically negative face, ||∂_e(K−K₀)||_u ≤12β q_β^(1/u). By [quotient localization](./2026-12-01-localize-periodic-quotient-means.md), replacing each sign mean in this force by its local quotient-window version incurs a norm error that decays with the window radius. Neither claim allows comparing whole-volume probability densities: there are O(L⁴) local force terms, Lᵘ estimates are not conditional worst-case estimates on exterior splices, and K₀ itself has a chart cusp at trace zero.

## Verification and decision

Verified mixed fugacity derivatives in the weighted two-cube sign fiber for four affine parity choices and three β values. In twelve comparisons the direct covariance derivative and the centered log-partition finite differences (step .001) differed by at most 2.39×10⁻⁸. This checks differentiation, not the analytic Wilson marginal estimate.

The remaining interacting problem is in the local continuous quotient dynamics. The locally dominant βΣr term is stiff and retains the weak quadratic modes; a short nonlocal Hessian tail is neither an operator spectral gap nor an RG flow estimate. Next test a specific spectral or coupling criterion on the strong local quotient dynamics, explicitly checking whether it could distinguish the actual compact law from the free power-law comparator.