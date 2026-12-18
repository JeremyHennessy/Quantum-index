# Joint magnetic-excess suppression on the entire physical Wilson low band

December 18 UTC · Track A/A3 · true finite periodic spatial SU(2) Hamiltonian, continuous time, κ≥1, fixed spatial lattice normalization. The bound is in operator norm on the **complete** vacuum-relative low-energy space, not merely a small probability in the vacuum. It treats any number of appropriately separated active patches without assuming independence in the interacting state. It pays an exceptional-configuration contribution, not the ordinary low-frequency stress.

## 1. Original interacting exterior and scalable local lift

Use H=−aΔ+κW, a=1/(2κ), W the sum of literal compact Wilson plaquette defects. Positivity and uniqueness identify its full product ground energy E₀ and ground vector Ω with those in the Gauss-invariant space. Fix k and take a collection S₁,…,S_m of nonempty disjoint link sets of size at most k such that **no plaquette touches two active sets**. Exterior stencils can overlap; they need not be independent. For each i let W_i be the sum of touched plaquettes, U_i its minimum over S_i at fixed exterior, D_i=W_i−U_i, R the union of active links, and W_out the other plaquettes. Each W_i is uniformly bounded and Lipschitz on its fixed-size stencil; the same holds for U_i, by minimization of a uniformly Lipschitz function over a common compact fibre. Gauge transformations act isometrically and preserve these minima and excesses. There is an exact form split
```
H = H_out − a Δ_R + κ Σ_i D_i,
H_out = −a Δ_(R^c) + κ(W_out + Σ_i U_i).
```
Keep the whole exterior and use its unrestricted bottom E_out. In particular this does not freeze exterior links in the actual evolution.

The one-patch exterior debit from the [earlier vacuum-tail estimate](2026-12-17-wilson-local-excess-stress-hessian-debit.md) is additive, even with shared exterior coordinates. Use the normalized exterior-dependent positive lift G_i=Z_i^(-1/2)exp(−γ W_i/2) on S_i and multiply all the G_i into the actual normalized exterior ground function. Conditional on the exterior this **trial vector only** factors, with each ∫G_i²=1. For any exterior derivative coordinate, vectors G_j times ∂G_i in that product are orthogonal for distinct i, because ∫G_i∂G_i=0; their cross term with the derivative of the exterior ground function is zero as well. Therefore the lift costs at most a C_k m γ² in all kinetic coordinates, not a C_k m² γ². The tilt denominator relative to the minimum is at least c_k γ^(−3k) by a radius 1/γ compact Haar ball; the tail bound c_k⁻¹ γ^(3k)e^(−γx) then yields mean excess ≤C_k log(2+γ)/γ. Sum over i and choose γ=κ^(2/3)log(2+κ)^(1/3). In total
```
0 ≤ d=E₀−E_out ≤ m δ_k(κ),
δ_k(κ) = C_k κ^(1/3) log(2+κ)^(2/3) = o(κ).
```
No uniqueness or smoothness of the minimizing map, stochastic approximation, or ground-state clustering is used.

## 2. Time-dependent weighted heat, then the whole band

Let A=H−E₀, P_B be the physical spectral projection of A on [0,B] (extend by zero outside the Gauss space), τ>0 fixed. Write J=Σ_i(D_i−τ/8)_+, a nonnegative Lipschitz cylinder function. Stencil incidence has a uniform overlap bound: a link belongs to at most a fixed number of touched neighborhoods since each of its incident plaquettes touches at most one patch. Coordinatewise Cauchy–Schwarz and the fixed-size stencil Lipschitz bounds yield
```
|∇J|² ≤ C_k Σ_i 1_(D_i>τ/8) ≤ (8 C_k/τ) Σ_i D_i
```
almost everywhere. Conditional minima need not be differentiable everywhere. This uses the full product metric including exterior derivatives.

For 0≤t≤1 put φ(t)=t ε κ J, with ε>0 depending only on k,τ. For u(t)=exp(−tA)v, real part of the form product rule on w=e^φ u is
```
(1/2) d||w||²/dt = −⟨w,A w⟩ + ∫(∂_t φ + a|∇φ|²)|w|².
```
It holds on a whole Hilbert space by approximation/density on the compact form domain; no sign of v is used. The exact form split gives A≥κΣ D_i−d. Since J≤Σ D_i and aκ=1/2, for ε+(4 C_k/τ)ε²≤1 the added weight is at most κΣ D_i. Thus ||exp(ε κ J) exp(−A)||≤e^d. The form argument is the standard [Davies exponential-weight method](https://www.cambridge.org/core/books/heat-kernels-and-spectral-theory/39DC7EE2A5DCCE9DEF581D2F52A73E1F) with a time derivative and the retained Wilson exterior floor. Factor exp(A)P_B, with norm at most e^B, to obtain the **rank-independent** estimate
```
||1_(J≥x) P_B|| ≤ min(1, exp(B+m δ_k(κ)−ε κ x)).
```
It does not multiply the ground-vector estimate by the dimension of the band. Both projections and multipliers preserve the original symmetry. For the event Q that every D_i≥τ, J≥(7τ/8)m; for sufficiently large κ, with c=7ετ/16, the upper bound is min(1, exp(B−cκm)). This pays exceptional weight even on all bands with B≤cκm/2, irrespective of the number of neutral states there.

## 3. Consequence for an unchanged Wilson source component

For any bounded gauge-invariant multiplication packet M, including (2κ/√V) times a fixed set of literal plaquette defects, it commutes with the event projection Q. For cutoffs B,B'≥0,
```
||P_(B') M Q P_B|| ≤ ||M|| · min(1,e^(B'−cκm)) · min(1,e^(B−cκm)).
```
Use Q²=Q and place the two factors on the two independently normalized physical vectors. In particular the original vacuum-to-band exceptional matrix element has two rare factors, one from each side; it is not obtained by assuming all low-band vectors are distributed like the vacuum. The same result for 0≤χ≤1 supported on Q follows by inserting χ between Q factors. With an independent multiplicative calibration Z_ℓ retain |Z_ℓ| explicitly in M, and for physical energy cutoff B_phys use B=ℓ B_phys if physical H=A/ℓ is the fixed conversion. For multiple patches one may apply this to any compatible subfamily; the expansion of ∏(1+t 1_(D_i≥τ)) gives the actual moment bound
```
⟨v, ∏(1+t 1_(D_i≥τ)) v⟩ ≤ 1 + e^(2B)[(1+t e^(−2cκ))^m−1]
```
for unit v in P_B and t≥0. It does not claim a conditional product ground law.

This is a bound on aggregate large conditional **excess**, not coherent fields that are near conditional minimizers. It can neither pay a small positive Bohr difference at unrestricted common thermal energy nor turn a κ-dependent absolute error into the inverse fifth as η→0 at fixed κ. There is no uniform bound here for an unqualified sum over all patch correlations, no comparison to the isotropic time-step transfer, and no result for ordinary neutral modes. Maxwell, log-soft and hidden-state controls remain: all can have small exceptional weight while the ordinary source fails the target. The gain is that a source argument may now remove specified excess events using the true **entire** low band; the next decisive problem is the ordinary interacting source, not sharper one-patch exceptional estimates. [Arithmetic checks](verify-wilson-collective-excess-low-band-2026-12-18.mjs) and [prior work](manuscript-partial-color/PAPER-I-WEIGHTED-EXCESS-PRIORITY-2026-12-18.md).
