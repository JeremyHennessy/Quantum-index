# A kinetic log-cost bound for native Wilson temporal derivatives, and the vacuum-floor obstruction

December 7 UTC · Track A C/D1 · full interacting compact Wilson transfer on a finite four-dimensional page. This returns from the exactly solvable surface to the true four-dimensional time seam. Temporal source insertion is bounded by **unnormalized** physical transfer energy. Removing the vacuum offset cannot follow from positivity and stochastic kinetic normalization alone.

## Uniform link bound and full magnetic assembly

On a finite spatial torus use the genuine gauge-invariant slice Hilbert space. The normalized Wilson temporal kinetic operator K is the product of central link convolutions with label eigenvalues r_n(β)=I_(n+1)(β)/I_1(β). The actual spatial magnetic multiplier M=exp(−(β_s/2)Σ_p H_p) is a positive contraction, with H_p=1−Re U_p; no parts of the spatial Wilson action are removed. At the physical gauge-invariant restriction write T=MKM. Gauge projection commutes with M and K. This kinetic normalization discards only the trivial single-link eigenvalue, and derivatives of that discarded scalar are contact constants, not separated connected marks.

For a signed profile |w_e|≤1 on the temporal seam, a logarithmic coupling derivative, with M fixed, is the actual operator
```
D_w = M K Γ_w M,       Γ_w = Σ_e w_e β∂β log r_(n_e)(β).
```
It inserts the literal weighted temporal plaquette score, apart from the above scalar subtraction and sign convention. It does not claim to be the complete native signed space/time stress trace. In contrast to [earlier quadratic finite-seam comparison](2026-12-07-local-reflected-wilson-kinetic-relative-loss.md), the charge here is the exact logarithmic kinetic cost. Uniformly on all link labels for β≥2,
```
0 ≤ β∂β log r_n ≤ 52 [−log r_n].
```
Indeed the earlier Bessel Riccati estimate gives min(n,3n(n+2)/β) as an upper bound. For n≥1 the tilted-coordinate Riccati root bound of the [surface calculation](2026-12-07-wilson-sphere-neutral-physical-source.md) implies
```
−log r_n ≥ Σ_(k=1)^n asinh((k+1/2)/β)
         ≥ (4√2)⁻¹ min(n,n²/β).
```
Use the upper half of the k range and asinh(x)≥min(x,1)/√2. Since n(n+2)≤3n² the claimed constant exceeds 36√2. At n=0 both sides vanish. Therefore as joint multiplication operators −52(−log K)≤Γ_w≤52(−log K); the bounded sandwiched operator is well defined even though the logarithm itself is unbounded.

Use operator Jensen for the continuous operator-concave function f(t)=−t log t on [0,1], f(0)=0, and the isometry v↦(Mv,√(1−M²)v) into the doubled space, compressing diag(K,0). Classical input: [Hansen–Pedersen, operator Jensen](https://arxiv.org/abs/math/0204049) and operator convexity of t log t. It follows exactly that
```
M K(−log K) M ≤ T(−log T),       −52 T(−log T) ≤ D_w ≤ 52 T(−log T).
```
No magnetic commutativity, replica independence, high-label hard deletion, or sign assumption on the signed source is needed. For reflection-matched one-mark amplitudes this bounds the marked form by the true transfer function, rather than by a bare electric cutoff. On physical spectral subspaces it also bounds cross matrix elements by the geometric mean of the two f(T) form charges: divide by f(T) on its support in form sense; the induced self-adjoint form has norm at most 52. The bound is finite at every cutoff. It loses the logarithmic vacuum floor.

## Why the vacuum floor cannot just be subtracted

With Perron radius Λ and physical dimensionless energy u=−log(λ/Λ), the normalized right side in a spectral vector is e^(−u)(u−log Λ), **not** e^(−u)u. Centering a source removes a scalar expectation, not a spectral-variation bound for the remainder. The following exact counter-control even has positive stochastic kinetic kernels and a diagonal positive magnetic contraction.

Let B=[[3/4,1/4],[1/4,3/4]], K₀=B⊕B. Take M_A=√L I in the first block, M_B=diag(1,1/2) in the second, and L=(15+√97)/32, the top eigenvalue of M_B B M_B. Both transfer blocks have top eigenvalue L and their other eigenvalues are strictly lower. In the first top vector, the mark M_A B(−log B) M_A has expectation zero. In the second top vector v, with v₂=8(L−3/4)v₁, its value is (log 2)/4 · (v₁−v₂/2)²>0. Therefore the two-dimensional top-band compression of this logarithmic kinetic mark has nonzero spectral width even after subtracting **any** scalar times T. The width divided by L is approximately 0.17063.

For ε>0 choose K_ε=(1−ε)K₀+ε J₄ with J₄ the uniform stochastic kernel. It is strictly positive entrywise, positive definite and stochastic for 0<ε<1. Keep M fixed. The positive Perron eigenvalue is simple, and the two highest levels converge to L with a gap from the rest. The second vacuum-relative energy converges to zero. The two-dimensional band and compressed mark converge in norm (ordinary finite-matrix spectral isolation and continuity of K log K), so the centered mark still has nonzero width. This is a bona fide stochastic kinetic/magnetic comparator, not a Wilson counterexample and not an assignment of an electric label to a Hamiltonian energy.

## Scope and next test

The inequality connects an actual temporal Wilson coupling derivative to the full interacting transfer **before** vacuum subtraction. To gain physical spectral smallness one must control sector-dependent changes of the kinetic/magnetic split relative to the actual vacuum, including off-diagonal matrix elements in the surviving neutral band. Absolute Jensen, ground-state centering, or positivity by themselves cannot pay this. A signed complete space/time source could cancel this residual by an action-specific identity; the argument neither supplies nor rules out that cancellation. Next test a physically normalized matched spatial-plus-temporal mark against the actual vacuum-relative magnetic split, not another stronger estimate of the unnormalized vacuum loss. There is no fixed-scale decay or inverse stress moment here.

The companion script passed 8,245 continued-fraction and matrix-comparator assertions. The all-label and operator estimates and the obstruction use the analytic proofs above; no scientific priority claim.
