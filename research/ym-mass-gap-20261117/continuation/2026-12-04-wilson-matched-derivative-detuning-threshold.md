# Detuning the matched Wilson derivative restores a genuine soft vacuum transition

December 4, 2026 UTC · Track A / D1 · base `5d40e34242b02ca22e8cf002eb43b51202eb3cb3`. The [matched kinetic–magnetic derivative](2026-12-04-wilson-matched-weak-temporal-derivative-cancellation.md) had O(t²) two-low amplitudes for temporal coupling 1/t and spatial coupling κt. We now prove that at fixed sufficiently small **positive** κ, that cancellation has a sharp relative-tuning requirement on this same compact Wilson family. Fixed detuning supplies actual original-period vacuum weight of order t² instead of t⁴. This is a control for proposed source identifications, not a claim about the isotropic native stress combination.

## 1. True signed insertion

Fix a finite nonaliasing cubic spatial torus, spacing a>0, SU(2) physical gauge projection and S=Σ spatial fundamental half-traces, counting each spatial plaquette once. Set
```
T(t,s)=exp(sS/2) K_t exp(sS/2),     T=T(t,κt), Λ=||T||, A=T/Λ.
D=t(ξ∂_t|_s + ηκ∂_s)T(t,s)|_(s=κt),     δ=η−ξ.
```
This is the sum of two actual one-step action derivatives on the same page. In particular the signed operator identity is
```
D = ξ D_matched + (δκt/2)(ST+TS),
D_matched = t d[T(t,κt)]/dt .
```
Vacuum normalization of the insertion uses D/Λ and changes no order. Its derivative, if taken, adds only a scalar multiple of the transfer and cannot affect distinct-energy entries. No normalization by a hypothetical detached Hamiltonian is used.

## 2. A nonzero contractible excitation in the true low band

For each link let r_j=I_(j+1)(1/t)/I_1(1/t) (j highest weight). At κ=0 the constant is a simple vacuum. Each fundamental plaquette character is a normalized Haar eigenfunction with four highest-weight-one links, and eigenvalue r_1⁴=1−6t+O(t²). Distinct plaquette characters are Haar orthogonal because at least one link appears in only one of them, with zero Haar fundamental average. Thus S1 is a nonzero vector in this compact kinetic cluster, with ||S1||₂=√(#plaquettes)/2. No spatial winding observable is used.

Kinetic eigenvalues within 1−C t have all link labels bounded by the established uniform link bound, and their first orders are the discrete half-integer sums Σ j(j+2)/2. The rate-six cluster is separated from every other rate, including the vacuum, by a fixed positive multiple of t. Use a contour of radius ρt centered at 1−6t, with 0<ρ<1/4 small but fixed. At t small its distance from the kinetic spectrum is ≥c t. The magnetic sandwich satisfies ||T−K_t||≤C κ t (fixed torus, κ in a fixed interval). For κ sufficiently small the contour therefore still isolates a genuine transferred spectral projection P_6. The contour resolvent identity gives ||P_6−P_6^(0)||≤C κ and the same argument around the unperturbed vacuum gives ||φ−1||₂≤C κ for the normalized positive true vacuum φ. In particular
```
||P_6 Sφ||₂ >= ||S1||₂−Cκ ||S|| > c >0
```
after reducing the fixed upper range of κ. The eigenvalues in P_6 have energies bounded above and below by positive constants times t/a relative to Λ=1+O(κt). The vacuum remains gapped from the other A eigenvalues by at least c t in *lattice transfer units*, a finite-page input that vanishes along this sequence.

## 3. Sharp amplitude and true-period mass bounds

On that genuine excitation block
```
P_6(ST+TS)φ=(T+Λ) P_6 Sφ .
```
T+Λ is bounded above and below by constants there, so the detuned term has norm comparable to κt|δ|. The matched theorem independently gives ||P_6 D_matched φ||≤C t² on the same true band. Reverse and forward triangle give
```
max(0,c κ|δ| t − C |ξ| t²) ≤ ||P_6 D φ||
                              ≤ C'(κ|δ| t+|ξ| t²).
```
Thus for bounded ξ and fixed κ>0, a detuning δ=O(t) suffices for O(t²) two-low amplitude in each fixed band to which the earlier matched bound applies (by norm upper bounds), and is necessary for such an amplitude on the exhibited vacuum-to-rate-six block (by the lower bound). Fixed nonzero δ gives Θ(t) on that block. The signed coefficient claim, including opposite-sign rates, is not a statement about uniform estimates as κ→0.

Put the one-step source in its actual padded block h=1+2g with fixed genuine blank g≥1, P_D=A^g(D/Λ)A^g. On the cluster those fixed powers tend to 1. Take original periods N=h ceil(t^(−2)/h) from the start. The true λ₂(A)≤1−ct and unrestricted compact normalized kinetic diagonal bound imply Tr A≤C t^(−3m/2) for m spatial links; the gauge restriction and bounded sandwich preserve the bound. Hence Z_N=1+o(1) by (λ₂)^(N−1) Tr A. The measured two-orientation positive vacuum weight in the cluster is exactly 2||P_6 P_D φ||²/Z_N, not e^(−Na E_exc) times the vacuum transition. For fixed δ≠0 and bounded ξ this is Θ(t²). On these same original periods and the first four temporal Matsubara nodes the nonnegative four-frequency kernel is ≍a^7 t⁻⁷ on that cluster (1−r≍t, q_ℓ=O(t⁴), 1−r^M→1). The full positive response for such detuning is at least c a^7 t⁻⁵. This does not address arbitrary nodes, finite physical period, isotropic weak coupling, or extremely close transitions at high common energy.

## Decision

The earlier cancellation requires demonstrable matching precision, even with genuine magnetic interaction and a contractible source channel. An approximate “electric plus magnetic” narrative with order-one uncertainty in their relative coefficients does not supply it. This family uses fixed geometry, a fixed, small κ and a spatial coupling that goes to zero. There is no identification with the literal normalized stress trace, no inverse-moment estimate, and no mass-gap proof. The decisive next calculation should reconstruct the literal matched stress coefficients and support corrections on the actual isotropic physical pages; another detuning parameter study on this anisotropic family would not close D1.

[Exact and numeric fixture](verify-wilson-matched-derivative-detuning-threshold.mjs): 3,730 exact small-matrix detuning identities and 245 numerical Wilson character-product rate calibrations. No Wilson ensemble sampling. Separate internal review checked uniform-label exclusion, cluster perturbation, relative derivative, nonzero plaquette amplitude, and original-period spectral weighting. No external review, production change, or frozen manuscript edit.
