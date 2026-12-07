# Source-local Wilson seam comparison at positive frequency resolution

December 7, 2026 UTC · Track A C/D1 · base `3283e0451685578626ee0ad3244f4fb512533e02`.

The [massive comparator](2026-12-07-scalar-thermal-scattering-gapped-control.md) prevents transferring the whole unregularized finite-period inverse-frequency moment. This result transfers **cutoff** positive-frequency weights instead, with an explicit error from local Euclidean comparison. In the previously qualified interacting anisotropic Wilson regime the error is spatial-volume-independent and permits slowly shrinking frequency resolution. It is not an estimate in the target isotropic regime and it does not remove the cutoff at a fixed period.

## Quantitative reflection-image lemma

At finite regulator use the same reflection-self-adjoint slice mark on the original thermal circle of length B and in the vacuum. Center separately. Group pairs by actual Hamiltonian energy difference (not by auxiliary quantum numbers). With initial-Boltzmann weights, write
```
C_B(t)=d_B+∫_(0,∞)[e^(−tω)+e^(−(B−t)ω)] μ_B(dω),
C_0(t)=d_0+∫_(0,∞) e^(−tω) μ_0(dω).
```
Here d is the nonnegative zero-frequency component of the connected self-pairing. The positive-frequency measure μ_B includes all pairs, including populated excited states; the second term follows from detailed balance. The following uses no cutoff on either endpoint energy and no assumption about the total Gibbs trace. Put (M≥ C_B(t_0),C_0(t_0)), (t_0>0); then each damped measure (e^{-t_0ω}μ) has mass ≤M. Fix stride a>0 and integer m≥1, let (t_j=t_0+ja), and assume (|C_B(t_j)-C_0(t_j)|≤ε) for j=0,…,m.

For a real (C^2) frequency test f supported in ([δ,\Omega]) with δ>0, define (g(e^{-aω})=e^{t_0ω}f(ω)), extended by zero. Set (ρ=1-e^{-aδ}), (L=⌈ρ m⌉), (D=B-2t_0-2ma>0). Then
```
|∫ f dμ_B − ∫ f dμ_0|
 ≤ M ||g''||∞/(4m) + ε 3^m ||g||∞ + M ||g||∞ (ma/D)^L .
```
Use the degree m Bernstein polynomial (P_m(x)=Σ_{k=0}^m g(k/m){m choose  k}x^k(1-x)^{m-k}). The binomial mean and variance give (|P_m-g|_infty≤|g''|_infty/(8m)) by Taylor, and its monomial coefficient ℓ¹ norm is ≤(3^m|g|_infty) by expansion. Its coefficients sum to zero since (P_m(1)=0), so the linear combination of paired Euclidean samples cancels both plateaus exactly. The two forward terms approximate the desired integrals. The thermal reflected image is evaluated at (x=e^{aω}) with weight (e^{-(B-2t_0)ω}) relative to the damped measure.

For that image, set (v=1-e^{-aω}) and use only j=m−k≥L terms:
```
|P_m(e^(aω))| ≤ ||g||∞ e^(maω) Σ_(j≥L) binom(m,j) v^j
              ≤ ||g||∞ e^(maω) binom(m,L) v^L (1+v)^(m−L).
```
The second bound counts subsets of size L among j successes at least once. Since (v≤ aω) and (1+v≤ e^{aω}), the damped image has sup at most (|g|_infty {m choose  L}(aL/(eD))^L≤ |g|_infty (ma/D)^L). This pays the entire backward term without assuming the original-period measure has a density. It works with same-period signed Euclidean coefficients, not positivity of each approximate test.

## Verified interacting application and resolution price

Apply the [local Wilson seam comparison](2026-12-06-wilson-local-thermal-vacuum-seam-transfer.md) to the same bounded, thermally normalized spatial slice signal (one fixed signed sum of local `beta_s`-weighted spatial plaquette deficits), on the same finite spatial regulator. Its self-pair Euclidean representation comes from the actual positive Wilson transfer. Use time measured in bridge blocks in that result, and take t0 and stride a fixed positive integers in those units (frequencies conjugate to this clock). Restrict to ((1+β_t)β_s≤ c_s), and keep the full marks on the retained arc. At all lags (t_0+ja≤ B/4) in those units the closing seam can be centered in the longer unmarked arc; full-support distances are ≥cB−O(1). The local moment bound and [Dobrushin comparison](https://arxiv.org/abs/1308.4117) of the cited seam theorem give M bounded and ε≤C exp(−c'B), uniformly in spatial volume. The positive spectra refer to the exact original periodic and exact projected vacuum transfer, not frozen exterior means. Choose m=⌊c₀B⌋ with c₀>0 sufficiently small for (3^mε≤ C e^{-c'B/2}) and (ma/D≤ 1/2). The total error for fixed smooth f is O(1/B). The calculation does not need to sharpen the seam theorem, extend it beyond this small-spatial-coupling domain or assume a gap to prove the comparison.

For example use a fixed smooth upper cutoff and lower cutoff (f_δ(ω)=ω^{-5}χ(ω/δ)χ_{hi}(ω)) where χ vanishes on [0,1], is 1 on [2,∞), and χ_hi has bounded support. On 0<δ≤δ₀ in the fixed clock, (|g|=O(δ^{-5})), (|g''|=O(δ^{-7})). Error is (O(B^{-1}δ^{-7}+δ^{-5}e^{-cB}+δ^{-5}e^{-cδ B})). In particular δ=B^(−γ) with 0<γ<1/7 gives a vanishing **comparison error**, not a bound on the vacuum integral. This `ω` is the transfer frequency, not the invariant-mass variable s until a separate physical reconstruction is proved.

## Falsifiers and next decisive step

The fixed-period massive thermal continuum still has a divergent uncut inverse contribution; the lower cutoff and period order are essential. Hidden states orthogonal to the mark are invisible. A vacuum gap or even a finite inverse moment is not inferred by the comparison, which is compatible with gapless spectra. Exponential *local* Euclidean comparison, not uniformly small global heat trace, pays the finite-degree coefficients. The result pays the spectral reconstruction dependency in a genuine interacting regime, but neither the near-isotropic seam estimate for the full normalized stress source nor any sufficiently strong cutoff vacuum bound is established. Next test whether a local comparison for a fully magnetized separator survives with normalized moments, instead of applying the current estimates outside their regime.

Separate diagnostics checked polynomial approximation, backward-image bound, coefficient amplification, exact plateau cancellation and the wrapped identity in 5,548 numerical cases. The proof is the binomial and positive-measure argument, not the fixtures.
