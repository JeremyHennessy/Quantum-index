# The physical Wilson transfer suppresses a true slice innovation at thermal scale

December 2, 2026 UTC. This is at **exact isotropic coupling** in the genuine fixed-spatial-volume Wilson vacuum. A single-link conditional innovation can be removed from a separated bare probe at a cutoff-uniform positive power of the lag, without spending the worst-case exponential in β. The remaining slice conditional mean can see the entire slice. Neither this mean's covariance nor the finite-period physically normalized trace is estimated here.

## The actual adjacent channel and its worst-case comparison

Let T be the positive spatial-slice Wilson transfer, Λ its top eigenvalue, ψ>0 its normalized ground state, π=ψ² Haar, and P its ground-state Markov transform, with spectrum in [0,1]. Work at finite spatial L and β first. On gauge-invariant functions the stationary adjacent pair has the open temporal-gauge representation

    const. ψ(U)M(U) ψ(V)M(V) ∏_l exp(β U_l·V_l),

where M holds the true half-slice spatial action. One way to see this is to integrate the temporal gauge links in the positive transfer and absorb their site gauge into V; invariant endpoint functions, M and ψ are unchanged. The raw stationary representation agrees with the gauged transfer on invariant functions. Its one-point marginal is π, since ψ solves the same transfer equation on invariant vectors. This uses a vacuum, not an identification of a finite-period thermal trace with that vacuum.

Fix one spatial link e and write H=U without e, x=U_e, y=V_e. Given H, the actual joint law of x,y is of the form α(x)γ(y) exp(β x·y) with arbitrary genuine unary factors. Given y,H, the rest of V carries no further information about x, as seen from the displayed product (the marginal γ integrates the remaining V links). Let E_e be conditional expectation in π given H, not the four-dimensional periodic single-link heat bath. This operator preserves gauge invariance because π and the coordinate conditioning are equivariant under fixed site gauges.

The log cross ratio of exp(β x·y) on S³ is at most 4β. The sharp two-row likelihood-ratio inequality gives oscillation contraction at most tanh β for both conditional directions, regardless of α,γ. The round-trip conditional expectation is a positive self-adjoint operator in its marginal; oscillation contraction of its powers applied to bounded functions, then density and the spectral theorem, yields L² maximal correlation at most tanh β. Consequently

    ||(I−E_e)f||²_(2,π) ≤ cosh²β ⟨f,(I−P²)f⟩_π.

Here total variance lets one bound E Var(f(U)|V,H) by E Var(f(U)|V), and the latter equals the quadratic form because P is reversible. This is a relation to the genuine physical transfer, not an identification of either of these operators with link-update energy.

## Restrict first to thermal-sized product caps, then pay the actual complement

Choose a true spatial plaquette containing e, and express its price as 1−x·q(H) by its three frozen links. At a parameter K≥1, take two caps about q with respective chord radii √(2K/β) and 2√(2K/β). Let E be the product event that x is in the first cap and y in the second. If both the selected spatial price and the actual temporal price 1−x·y are ≤K/β, E holds by the chord triangle inequality. Thus

    Pr(E^c) ≤ C exp(−cK)

in the actual stationary path. This follows from the [matched bare plaquette tail](2026-12-02-bare-neutral-star-center-fiber-adjoint-reduction.md) on compatible rectangular tori, followed by the positive-transfer ground limit at fixed spatial volume and β. Equivalently use the earlier [actual vacuum chessboard bound](2026-12-01-vacuum-chessboard-latent-failures.md) on its qualifying geometry. For the limit with price indicators use bounded measurable finite-cylinder transfer insertions (or continuity of the one-face law). No tail is asserted for arbitrary unweighted exterior pointwise conditionals.

Given H and E, the two cap restrictions only change the unary factors, and their diameters give log cross ratio at most C K, independently of β:
[
 eta |(x-x')cdot(y-y')|le eta,mathrm{diam}(A),mathrm{diam}(B)le CK.
]
The same two-row argument now gives maximal correlation at most tanh(C' K). Independence of the rest of V given y,H also survives the product restriction. Thus if p(H)=Pr(E|H), the sum of the good conditional variances obeys

    p(H) Var(f(U)|H,E)
      ≤ C exp(C K) E[1_E Var(f(U)|H,V,E) | H].

An empty good conditional contributes zero. After averaging, the right-side variance without its prefactor is bounded by the full E Var(f(U)|H,V) by total variance using the indicator of E. It is important not to replace a variance under an **arbitrary joint truncation** by a contraction with independent unary priors; the rectangular caps make the local calculation exact.

For the opposite comparison in the original H fibre, take two independent copies of (U,V)|H and express Var(f(U)|H) as half the mean squared difference. Restricting both copies to E contributes p(H)² Var(f(U)|H,E). Cauchy on the complement, followed by Cauchy in H, bounds its contribution by C ||f||_4² Pr(E^c)^(1/2). In particular we avoid any assertion that the conditional pivot law after an unfavorable H is itself typical. Combining gives genuine constants c₁,C₁>0 with

    ||(I−E_e)f||²_(2,π)
       ≤ C exp(C₁ K) ⟨f,(I−P²)f⟩_π
                  + C exp(−c₁ K) ||f||_(4,π)².

The separated unweighted form and the high-probability correction concern the same actual vacuum. This is an approximate comparison for paid L⁴ norms, not a uniform positive operator bound for arbitrary L² spectral vectors.

## Physical-time consequence for the actual bare innovation

For J=(I−E_e)F and an invariant G in L⁴, apply the inequality to P^n G. The Markov transfer contracts L⁴, while for nonnegative spectrum

    ⟨P^n G,(I−P²)P^n G⟩ ≤ ||G||₂²/(n+1).

Since E_e is an orthogonal projection, (langle J,P^nGangle=langle J,(I−E_e)P^nGangle). Choosing K proportional to log(n+1) to balance the two terms yields a universal γ>0 such that

    |⟨(I−E_e)F,P^nG⟩_π|
       ≤ C(n+1)^(-γ) ||(I−E_e)F||₂ ||G||₄.

For small n absorb constants. This carries an absolute rate uniform in β and qualifying spatial volume; it does not require a special bound on the coefficient of logarithmic running. In the true Wilson stationary slice example F=βh_p and G=βh_q for spatial faces, the L² and L⁴ norms are uniform by the same price tail. If e lies in p, this lets one replace the **actual signed matrix element** with its E_e F leg at any fixed positive physical delay (n≈r/a) at vanishing error. For a fixed finite signed sum of paid probes the same estimate applies to the sum of separately chosen innovations by triangle, not by assuming their conditional means independent.

## Effect on the proof obligations

The single-link innovation in the actual stationary slice law is suppressed at a rate stronger in scope than one based only on the worst-case cosh β. It removes a genuine component of the bare low-disagreement signal, and establishes a way to make the cross-ratio comparison in thermal-scale typical cells without assuming that every nearby field is small. The function E_e F generally depends on the whole slice through ψ. Its neutral covariance, and any useful conditional locality for that exact mean, remain open. The pinned full dimension-four scalar source is not a single-slice L⁴-bounded probe. Also the fixed-spatial-volume vacuum comes from sending temporal period to infinity first at a fixed mesh; the pinned selected order and its finite-period near-degenerate pairs are different. Neither physical D1, a genuine upper for the full normalized ambient covariance, nor a common mass gap follows. The same comparison can pass gapless controls and cannot exclude hidden states.

Independent internal review of the physical channel, cap splitting, additive variance error and lag optimization. The [finite conditional fixture](2026-12-02-verify-thermal-local-transfer-innovation.mjs) checks the variance decomposition and contrast constants, not an actual continuum limit.
