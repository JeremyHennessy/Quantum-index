# Uniform Wilson stress: a signed thermal gain within the actual first physical band

December 18 UTC · Track A C/D1. Following the [shared-clock strong-coupling benchmark](2026-12-18-wilson-shared-clock-physical-band.md), test the original scalar mark between excited states in the *same* physical band. A vacuum gap does not exclude these transitions. For a finite open three-dimensional cube, the unchanged homogeneous magnetic representative of vacuum-relative Hamiltonian rest stress has **fourth-order amplitude suppression** for every nonstationary transition wholly inside the first plaquette band, even at an arbitrarily small positive Bohr frequency. The evenness used here is exact on the actual interacting Gauss space; the range and bound below deliberately pay finite-volume constants.

## 1. A center flip and the actual first physical band

In the notation of the benchmark, set λ=κ/a and H(λ)/a=K+λV+λN with K=Σ_e(−Δ_e), V=−Σ_p Re U_p, and N the plaquette count. Discard the scalar λN in defining projections; it cannot affect any Bohr difference or off-diagonal mark. At λ=0 the whole E=12 eigenspace of the gauge-invariant K is the N-dimensional span of the elementary plaquette characters. Use the geometric cubical box, not a periodic torus with odd two-cycle flux.

Multiply the positive-direction link (x,i) by the center sign (−1)^(sum_(j<i) x_j). For i<j the product along the boundary of each ij plaquette is −1, including for inverse links. This defines a unitary involution Z; it commutes with K and Gauss projection and conjugates V to −V. On the entire free first physical band Z=−I. The shared-clock benchmark proves isolation of the band for volume-uniform sufficiently small real λ. For controlled analytic bounds here use only |λ|≤R/2 where R=c/(N+1) for a fixed sufficiently small c, e.g. c=1/32. The circular contour of radius 1/2 about 12 lies away from the rest of the free spectrum by ≥1/2, and ||λV||≤c there. This proves holomorphic rank-N projections P(λ) on |λ|≤R, without estimating any splitting or throwing away spins.

## 2. The leading derivative is a conserved block operator, not a transition

Use [Kato parallel transport for a differentiable projection](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf), with U′=[P′,P]U, U(0)=I, and denote P₀=P(0). U is unitary for real λ, conjugates P₀ to P(λ), and is holomorphic and invertible in the admitted disk. Differentiating P(−λ)=ZP(λ)Z and the transport ODE gives U(−λ)=ZU(λ)Z. Therefore the effective physical matrix
```
A(λ)=P₀ U(λ)^(-1)(K+λV) U(λ) P₀
```
is exactly even, since Z is scalar on P₀. The [P′,P] connection is block off-diagonal relative to P(λ), while the actual Hamiltonian is block diagonal. Hence A′(λ)=P₀U(λ)^(-1) V U(λ)P₀ **exactly**, with no unaccounted diagonal connection. On the full interacting band the original rest mark, after omitting a multiple of the complete H and scalar centering (both stationary), is therefore 2aλ A′/√N. No source-deformation knob is used in measurement.

Indeed ∥A(z)−12I∥≤C uniformly on |z|≤R: with the contour resolvent Neumann bound, ∥P′(z)∥≤C N and ∥(K+zV−12)P(z)∥≤C by the contour integral with numerator ζ−12. Integrating the transport along the radial segment shows ∥U(z)∥,∥U(z)^(-1)∥≤exp(CNR). Thus the even power coefficients satisfy ∥A₂ⱼ∥≤C R^(-2j) by Cauchy. Define
```
D(λ)= λ A′(λ)−2(A(λ)−12I).
```
All λ² terms cancel and ∥D(λ)∥≤C (|λ|/R)⁴ for |λ|≤R/2 by summing the even series with multipliers 2j−2. For any distinct-energy eigenvectors of A(λ), `D` has exactly the same matrix element as λA′. Neither choosing an eigenvector frame inside an unresolved cluster nor dividing by a small internal gap enters. Off-diagonal physical amplitude is therefore at most C a (|λ|/R)⁴/√N; this is an estimate for the same signed source on this class of transitions, not a bound for its raw unsigned local pieces.

## 3. Honest thermal estimate and limiting scope

Let p_i=exp(−T E_i)/Z_T, where E_i are the full vacuum-relative physical energies and Z_T the full physical trace. For the positive commutator spectral shell (0,η], keep only pairs with both states in the first plaquette band B. The KMS/detailed-balance factor is p_i−p_j=p_i(1−exp[−Tω]) when ω=E_j−E_i>0, so
```
μ_B((0,η]) ≤ C (a²/N) (|λ|/R)^8 min(1,Tη) Σ_(i∈B)p_i.
```
Sum the squared matrix elements using the restricted source operator norm, not N² times a pointwise bound. Complements remain in the actual thermal normalization, and no claim that the probability of B dominates the heat trace is made. For each fixed box this yields an eighth-order prefactor instead of the naive second-order squared amplitude. It does not give a better exponent in η than the one detailed-balance factor. It provides no uniform inverse fifth at λ near a putative further crossing, nor any bound on bands of mixed center-flip parity, high common energies, weak physical coupling, or the original isotropic finite-step transfer.

A sharp obstruction to extending the cancellation by parity alone is the even two-level analytic matrix K_eff=12I+λ²σ_z+λ⁴σ_x. It has ⟨+,λK_eff′−⟩ of magnitude 2λ⁴/√(1+λ⁴); subtracting the energy does not remove that order. This is an algebraic control, not a claim that the actual Wilson coefficient is nonzero. Compare the [isotropic two-square hot doublet](2026-12-11-isotropic-wilson-hot-doublet.md), which uses a different, mirror-odd local source and clock and is neither contradicted nor recovered by this estimate. The free massless Maxwell comparator has no separated compact plaquette band of this kind in its gapless limit. The [exact fixture](verify-wilson-first-band-thermal-reflection-2026-12-18.mjs) checks cubical signs and the sharp even-matrix control (35712 assertions); analytical bounds do not rely on truncated spins or sampled eigenvalue spacings.

**Next decisive test:** identify a physical symmetry or a genuinely local estimate on the retained fourth-order remainder, rather than adding more coupling powers by formal differentiation. The volume-uniform weak-physical all-common-energy bound, inverse fifth, threshold and continuum existence remain open.
