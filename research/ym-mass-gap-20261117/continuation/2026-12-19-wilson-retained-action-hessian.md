# Actual retained Wilson action: a screened Hessian correction, including zero-trace surfaces

December 19 UTC | Track A C/D1 | original four-dimensional compact SU(2) torus at finite period, all sides divisible by eight and bounded aspect ratio for the row norm. This controls the static field derivative of the full center-integrated action, rather than the supply of a favorable fiber or the probability that no defects occur anywhere. The remaining adjoint curvature action itself is not small.

## 1. Differentiate the true retained law

Let Q be the complete SO(3) link field, with product projected Haar as the reference measure. On any smooth local section let w_p be half the signed SU(2) lifted plaquette trace and r_p=|w_p|. At original isotropic coupling β, the exact density of Q is proportional to exp(−S_eff). It is a positive smooth finite sum over link signs in that section. In a fixed sign-coset chart use the [actual periodic conditional sign law](2026-12-19-wilson-center-switch-conditional-covariance.md) of d_p=1 for negative fundamental plaquettes:

    S_eff = S_abs + U,  S_abs=β Σ_p(1−r_p),
    U=−log Σ_(d∈η+im δ) exp(−2β Σ_p r_p d_p),

up to an irrelevant constant. Keep the affine topology and multiplicities, including frustrated fibers. Write m_p(Q)=E[d_p|Q] and C_pq(Q)=Cov(d_p,d_q|Q). Ordinary differentiation away from zero traces, with the product bi-invariant Riemannian Hessian, gives

    ∇²U = 2β Σ_p m_p ∇²r_p − 4β² Σ_pq C_pq dr_p ⊗ dr_q.

The minus sign is forced by the original Gibbs response; omitting it alters the adjoint action. In particular ∂r_q∂r_p U=−4β² C_pq when the independent magnitude variables are used inside a fixed coset; the displayed link-coordinate Hessian also accounts for nonlinear plaquette geometry. This is not a replacement source, a small perturbation in supremum norm, or a positive effective Hessian.

## 2. Treat the singular zero-trace term, not just the regular equation

S_abs has a kink at w_p=0. The true S_eff is smooth, so the distributional Hessian of U additionally contains

    +2β Σ_p δ(w_p) dw_p ⊗ dw_p.

The formula is intrinsic under section changes w_p↦−w_p. It can also be derived by smoothing |w| as sqrt(w²+ε²) and taking distributions. Each w_p is a regular coordinate at zero (vary any one distinct bordering link); the term is the corresponding coarea density. There is no new cross-surface term at simultaneous zeros, since S_abs is a sum of separate one-plaquette functions and S_eff is genuinely smooth. Ordinary small negative-sign probability by itself does not bound mass on a codimension-one surface.

For the required marginal density bound condition on all original SU(2) links except one bordering p. Then w_p is a unit coordinate of that link's quaternion. The six incident plaquettes give a density proportional to exp(β b·u) against S³ Haar, with |b|≤6, since each half-trace is a unit real linear form of the active quaternion. In coordinates u=(w,sqrt(1−w²)y), y∈S², the density at w uses the factor sqrt(1−w²). For |w|≤ε=1/[2(1+β)], this factor is uniformly bounded below and the quaternion at fixed y changes by at most 2ε. Thus the **normalized conditional** density at w is bounded below by a universal multiple of the density at zero. Integrate first in w, then undo conditioning:

    E_W δ(w_p) ≤ C(1+β) P_W(|w_p|≤ε).

Here the zero-density statement concerns the actual signed fundamental trace, and descends to the projective link field because the zero surface and coarea norm are lift-independent. The side-four reflection argument in [ambient sign screening](2026-12-19-wilson-ambient-sign-screening.md) applies to the block flag of at least one strictly interior |w|≤ε: dissemination costs ≥1−ε deficit per block; βε≤1/2. Using the same lower partition bound and shift to the specified plaquette gives P_W(|w_p|≤ε)≤min(1,Cβ^1536 e^−β)=:u. If needed enlarge C so u also bounds P_W(w_p<0). This credits the [chessboard principle, Biskup Theorem 5.8](https://arxiv.org/abs/math-ph/0610025). It uses no assumption on typical projective sections.

## 3. Source-weighted integrated estimate

Take deterministic tangent tests X,Y whose components have pointwise envelopes |X_e(Q)|≤x_e and |Y_e(Q)|≤y_e, for fixed nonnegative numbers x_e,y_e. Define ℓ² norms on the complete set of links. Geometry gives |dr_p(X)|≤C Σ_(e∈∂p)x_e and |(∇²r_p)_reg(X,Y)|≤C (Σ_(e∈∂p)x_e)(Σ_(f∈∂p)y_f). The same first derivative bound holds for w_p on its zero surface. Apply the **unweighted occupation** version of the two-replica row estimate in the ambient screening proof (the factor β² there is solely the original trace weights). Explicitly put Δ=20, K0=6·4^4, ρ=2Δ² u^(1/(4K0))<1, P the plaquette count, and L_* the shortest side. The row and column budgets for E|C_pq| are at most

    L = C u^(1/2) [Σ_(m≥1) mρ^m + P Σ_(m≥L_*²) ρ^m].

The proof acts on the same full-law marginals and retains winding. The adjacency matrix from link envelopes to their incident faces has bounded ℓ² norm by bounded incidence. Now E_Q m_p=P_W(w_p<0), where w in this probability denotes the *original* fundamental trace with its actual sign, not the arbitrarily chosen chart lift. Combining the regular Hessian in L¹ and the total variation of the zero-surface contribution weighted with the **actual retained law** yields for its absolute integrated pairing

    ∫ |(∇²U)(X,Y)| dP_Q
         ≤ C[βu + β² L + β(1+β)u] ||x||₂ ||y||₂.

For a distributional tensor the left notation means integrate the absolute regular density plus the total variation of the singular pairing tested against the positive smooth retained density. At bounded aspect ratio the budget tends to zero with β, independently of total volume. For disjoint supports separated by more than a plaquette diameter, the ordinary local Hessian and the singular term are both zero; the remaining cross derivative uses the exponential pointwise conditional covariance bound instead of the row budget. All statements are for the full original finite period and the true field measure, not for a clipped or globally good law.

## Decision

The genuinely interacting center correction to the integrated deterministic directional Hessian is now controlled, including its singular contribution. It neither makes S_abs uniformly convex nor controls field-dependent tangent tests without an envelope. In particular this does not bound the spectrum of the compressed physical transfer: one would need a dynamical comparison for retained ordinary-curvature fluctuations with the correct normalization. The kink gives a concrete counterexample to a classical smooth-Hessian comparison even before addressing dynamics. The dominant adjoint action can retain Maxwell or log-soft responses, hidden neutral states and coherent curvature; a small static averaged Hessian correction cannot rule them out. Do not improve the center tail further in place of attacking the retained interacting scalar.

[Exact replay](verify-wilson-retained-action-hessian-2026-12-19.mjs): 130240 checks of binary Gibbs covariance, the kink independently of the conditional sign bias, and elementary quadratic-form bounds. The coarea estimate and Wilson claims were derived analytically; no external review or spectral computation.
