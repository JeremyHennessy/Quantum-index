# State-weighted Wilson temporal profiles remove the √β creation-loss in fixed physical bands

2026-12-03 UTC. This improves the true stationary [dense temporal support splitting](2026-12-02-actual-dense-temporal-mark-support-splitting.md). It pays both one-endpoint profile terms with the actual squared physical wavefunction, without a worst-case bound on the likelihood of its exterior. Deterministic ℓ² weights or deterministic per-tube weight envelopes are required. The correlated exterior mean and the full normalized stress trace remain open.

## Actual one-face action moment on the state

Take any deterministic temporal face of the actual Wilson slab and let F=βh be its nonnegative price. For p=1,2, the marked one-step kernel with F^p has operator norm ≤C_p Λ, where Λ is the original Wilson transfer norm: F^p≤C_p exp(δF) and the [true marked slab kernel estimate](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) applies with one face. The inequality here is pointwise positive kernel domination giving a norm test using absolute endpoint functions; it is not positive-semidefinite order for arbitrary marks.

In the true stationary law write f=(ψ/Ω)(U0), f'=(ψ/Ω)(U1) and D=⟨ψ,(1−K)ψ⟩, K=T/Λ. With Q=E[F^p |f|²], the signed matrix element with f and f' costs at most C_p||ψ||², and E|f−f'|²=2D exactly. Cauchy–Schwarz and 0≤F≤2β therefore give

    Q ≤ C_p ||ψ||² + √[2(2β)^p Q D]
      ≤ C'_p (||ψ||² + β^p D).

This also works starting at the other endpoint. The transfer that defines D remains unchanged; these are not estimates on auxiliary update energies.

## Charge actual conditional variance to the true exterior mean

Use the same successful-tube selection H and uncapped central pair as in the [support splitting](2026-12-02-actual-dense-temporal-mark-support-splitting.md). Write μ_i=E[F_i|H] for successful tube i and set μ_i=0 on failure for this estimate only. The true pair is boundedly relatively comparable in both directions to the fixed-endpoint conditional proxy there. In its product caps the Hessian gives Poincaré C/β, and for the actual temporal price on S³×S³,

    |∇F_i|²=2β²[1−(X_i·Y_i)²] ≤4βF_i.

Hence the capped proxy variance is ≤C times its capped action mean, with no extraneous factor β. Use its capped mean as the comparison constant on the whole proxy and pay β² times the exponentially small cap complement. Nonnegativity compares the capped action mean to the full proxy mean, and the two relative directions carry the result into the actual mean. Thus on every successful tube,

    ||u_i(H)||², ||v_i(H)||² ≤ Var(F_i|H)
                             ≤ C μ_i + O(β² logβ exp(−cβ)),

where u_i and v_i are the original centered one-endpoint profiles, not arbitrary replacement sources. The cap is only a proof device; the exact H-profiles use the uncapped pair.

## Integrate at the actual state and pay the creation form

For a true endpoint state f write f_0=E[f|H]. On success the conditional expectation of F_i is exactly μ_i, and success is H-measurable. For deterministic candidate marks, after multiplying by the success indicator when needed,

    E[μ_i E(|f|²|H)]
       = E[1_success F_i |f_0|²] + E[μ_i Var(f|H)]
       ≤ 2 E[F_i |f|²] + 6β E Var(f|H)
       ≤ C (||ψ||² + β D).

Indeed |f_0|²≤2|f|²+2|f−f_0|², and the true distant-endpoint innovation pays E Var(f|H)≤CD. No pointwise bound on the physical state or L⁴ norm is needed. Similarly μ_i²≤E[F_i²|H] on success gives E[μ_i² |f|²]≤C(||ψ||²+β²D). This last statement is a local squared-mean estimate and not a cancellation of distinct exterior means.

Insert the first bound into the exact tensor-support creation estimate. Conditional on H the profile coefficient squared is Σ_i |w_i|²||v_i||². Integrate by Cauchy–Schwarz against the true output innovation and the input conditional norm. Deterministic weights or deterministic envelopes make the sum of the individual state-weighted bounds applicable. The result is

    |creation(φ,ψ)| ≤ C ||w||_2 √(D_φ) √(||ψ||²+β D_ψ),

and with the legs reversed for annihilation. Thus unit states in bounded physical energy bands on the logarithmic clock cost C||w||₂ √(a E_output) √(1+aβ E_input) for creation and the reverse for annihilation. The former extra √β factor is absent. This is an actual state-weighted dense neutral profile estimate, not a Haar probability that overrules a normalized source. The prior diagonal O(aβ√(E1 E2)) estimate and failed-tube remainder are unchanged.

No cancellation of the exterior mean has been assumed or obtained. This bound does not pay unrestricted adaptive weights, the weights of the complete normalized grade-four source, or near-degenerate excited pairs in the actual finite-period trace. Lattice sum rules by [Michael](https://arxiv.org/abs/hep-lat/9504016) and the trace-anomaly analysis by [Rothe](https://arxiv.org/abs/hep-lat/9508005) are useful calibration references for diagonal coupling derivatives, not substitutes for the needed off-diagonal physical estimate. Gapless transverse comparators and hidden neutral degrees remain compatible with the result. No new inverse trace moment or mass gap.

[Fixture](2026-12-03-verify-actual-temporal-profile-physical-state-weighted-budget.mjs): 2,048 one-step moment comparisons and 4,096 finite conditional weight tests. Independent internal review verified the actual marked operator bound, cap/variance comparison, and transfer of exterior weights to the physical state.
