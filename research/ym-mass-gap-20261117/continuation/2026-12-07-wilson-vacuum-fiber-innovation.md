# A conditional innovation bound for the physical Wilson vacuum transfer

December 7 UTC · Track A C/D1 · finite four-dimensional SU(2) regulator, genuine interacting slice, vacuum time only. The transfer convention is the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) used by the preceding [matched-path calculation](2026-12-07-wilson-matched-power-noncommuting-defect.md).

## Exact operator comparison

On the compact spatial link product use the temporal-gauge representative T=MKM, with the full spatial Wilson multiplier M>0 and product one-link kernels k_e(x_e,y_e) proportional to exp[β Re tr(x_e⁻¹ y_e)/2]. Work first before restricting to gauge invariants. The continuous strictly positive compact kernel has a unique positive normalized top eigenfunction ψ at λ₀; gauge covariance and uniqueness make ψ gauge invariant. Restriction to the invariant space gives the physical transfer (the gauge projection acts as identity there). Let U=ψ⁻¹Tψ/λ₀ on L²(π), π=ψ² dHaar. Then U is a reversible self-adjoint Markov contraction, positive by the Wilson transfer, with vacuum 1. Put Q_e=E_π[·|X excluding e]. This projection preserves gauge invariance by equivariance and uses the true interacting vacuum marginal, not the purely spatial action law.

Let (X,Y) be a stationary one-step pair. Its joint density is proportional to (Mψ)(x)K(x,y)(Mψ)(y). At fixed R=X excluding e and Y=y, the conditional distribution p of X_e is exactly the probability ν_R tilted by k_e(·,y_e), where ν_R has density proportional to (Mψ)(x_e,R) against one-link Haar. No condition on the other interactions or on the behavior of ψ on the fiber is needed. Consequently p≥cν_R for c=exp(−2β). In general if p=cν+(1−c)r, mixture variance gives
```
Var_p(g) − c E_p|g−νg|² = c(1−c) Var_ν(g) + (1−c)² Var_r(g) ≥ 0 .
```
The c=1 case is equality. This sharper inequality is important: comparing two conditional draws separately would charge two small likelihood ratios. Average over Y at fixed R; ν_R g depends only on R even for a full slice function g. Its averaged squared error is at least the conditional variance under the true π law. Finally conditioning can only reduce average conditional variance, so
```
⟨g,(I−U²)g⟩ = E Var(g(X)|Y) ≥ E Var(g(X)|Y,R)
               ≥ exp(−2β) ||(I−Q_e)g||².
```
The argument uses complex modulus as needed, extends by L² continuity, and is uniform in spatial coupling, volume, arbitrary variation of exterior fields and collective modes. It is a comparison to the actual vacuum-relative transfer, not to an update-chain eigenvalue. A block with m specified links follows with exp(−2mβ) by the same product kernel argument; this block bound deteriorates rapidly.

## What this controls and what it does not

Let F be any square-integrable gauge-invariant spatial-slice mark, including a physical prefactor if specified. Set J=(I−Q_e)F, and set H=−a⁻¹ log U on the physical space. For g arbitrary, |⟨J,g⟩|²≤||J||²||(I−Q_e)g||². Apply the form bound above and test with (I−U²+δ)⁻¹J, then let δ↓0:
```
∫ (1−exp(−2aE))⁻¹ dμ_J(E) ≤ exp(2β) ||J||² .
μ_J((0,b]) ≤ exp(2β)(1−exp(−2ab)) ||J||² .
0 ≤ ⟨J, exp(−tH) J⟩ ≤ 2a exp(2β)||J||²/(e t), t>0 .
```
The resolvent calculation is valid because the regularized quadratic form is at most its resolvent pairing, and J is orthogonal to the vacuum. The lag bound follows from 1−exp(−2aE)≤2aE and maximizing E exp(−tE); mixed pairings follow by Cauchy–Schwarz split at t/2. At fixed lag this isolates the precise sufficient condition a exp(2β)||J||²→0. No premise says that the physically normalized innovation has that norm, or that a sum of many link innovations pays the same budget.

The untouched term is Q_e F with its correlated collective exterior. A positive product transfer with an arbitrarily slow two-state spectator has a centered spectator-only mark with all its weight at that arbitrarily small positive energy and Q_eF=F; the same innovation estimate can hold uniformly on the other coordinate. Thus the inequality alone cannot be used to bound the complete source, even with an exact local kernel and vacuum normalization. This comparator is not a statement about the Wilson spectator dynamics. The Maxwell and gapless controls remain compatible: the estimate removes selected innovations, not a source's full neutral low-energy branch. No positive threshold follows, and the bound controls neither the original finite-period Bohr weight nor the missing inverse-five-halves moment. It provides an interacting vacuum comparison, not a vacuum-to-periodic reduction.

## Review and next test

Direct checks: normalize the two-slice law before conditioning; ν_R is independent of Y; use variance monotonicity in the correct direction; separate invariance and transfer domain; no substitution of electric labels for physical E. [Exact rational fixture](verify-wilson-vacuum-fiber-innovation.mjs) independently checks 8,432 inequalities and spectator certificates. Next determine whether an actual bounded-block or physically smeared *retained* stress component can be paid without discarding it; do not improve the fiber constant alone. No novelty, continuum, decay of the full source or mass-gap claim.
