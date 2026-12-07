# Matched kinetic–magnetic scaling leaves a noncommuting vacuum defect

December 7 UTC · Track A C/D1 · actual four-dimensional action derivative compared with a precisely defined thermal-power path. Builds on the [native temporal logarithmic bound](2026-12-07-wilson-kinetic-log-vacuum-floor.md). The result separates a Wilson-specific single-link error from an interacting noncommutativity error; it does not identify either with the fully normalized stress trace.

## Actual matched path and a source-weighted comparison

On the same finite gauge-invariant Wilson slice let β≥2, K be the normalized product Wilson convolution, M=exp(−β_s V/2), V the nonnegative spatial plaquette action sum, and T=MKM. Keep the same action stencils and consider s near one. The native uniform anisotropy path is
```
T_W(s) = M^s K_(β/s) M^s .
```
The exact power path using the original seam is T_P(s)=M^s K^s M^s. This second path is an operator comparator, not Wilson with a changed lattice spacing. Their derivatives at one have the identical spatial term {log M,T}; their difference is
```
T_W'(1)−T_P'(1) = M K E M,
E(n_e) = Σ_e [−β∂β log r_(n_e)(β) − log r_(n_e)(β)] .
```
Gauge constraints are kept and the magnetic factor has not been commuted through K.

For n≥1, the [all-label moment identity](2026-12-07-wilson-surface-full-area-source-tail.md) gives β∂β log r_n=λ_n/β+O((n+2)^3/β²), λ_n=n(n+2)/2. For k≤β/4 the same t_k estimate gives log t_k=−(k+1/2)/β+O((k+1)^2/β²), with uniform constants for β≥8 (bounded remaining range covered by the same coarse estimate below). Summing it gives −log r_n=λ_n/β+O((n+2)^3/β²) when n≤β/4. For n>β/4 the continued fraction lower bound t_k≥1/(1+2(k+1)/β) gives −log r_n≤n(n+3)/β; combine with β∂β log r_n≤n, and use n/β>1/4. Thus globally the single-link mismatch is bounded by
```
C min{ −log r_n, n(n+1)(n+2)/β² },     with exact zero for label zero.
```
The logarithmic side follows also from the preceding cycle's elasticity bound. This uses no cutoff. In the true eigenbasis v_i of T with eigenvalue λ_i>0, the electric seam vectors u_i=K^(1/2) M v_i / √λ_i are orthonormal. Dividing the difference matrix element by √(λ_i λ_j) gives precisely ⟨u_i,E u_j⟩. For vectors in spectral windows the same statement is a form comparison after conjugating with the true spectral factors. Cauchy–Schwarz charges only the actual seam label measures weighted by the displayed function on each side; no replacement of physical energies by bare labels is made. This useful reduction leaves paying that weight after physical normalization as an obligation.

## The matched power comparator does not automatically scale the complete transfer

Were K and M to commute, T_P(s)=T^s and the derivative would be T log T. Without commutation there is still an exact cumulative constraint: the log of the product of the j largest eigenvalues of T_P(s) is convex on s>0. To see this, apply the three-lines theorem to the j-th exterior power of K^(z/2)M^z. Imaginary powers act by exterior-power unitaries on its left and right on either vertical boundary. The squared norm of the real power is the product in question by singular value decomposition. On the imaginary axis that norm is one; by strong convergence and any fixed j-frame the log product tends to zero as s↓0, also when K is compact injective. Consequently at s=1 its right logarithmic derivative is at least the log product at s=1. This cumulative sign does not force individual equality, small off-diagonal source weight, or removal of the vacuum floor.

An exact counter-control already exists within the positive stochastic block construction of the previous cycle. Write B=[[3/4,1/4],[1/4,3/4]], K₀=B⊕B, M_A=√L I, M_B=diag(1,1/2), L=(15+√97)/32. Both blocks share top eigenvalue L, and all others are separated below. On block A the top normalized derivative of T_P(s) is log L. Let z=8(L−3/4); on block B the top vector is proportional to (1,z), and direct calculation gives
```
D_B/L = −log(2) [ (1−z/2)²/(4L(1+z²)) + 2z²/(1+z²) ] .
```
This includes both spatial multiplier derivatives. It differs from log L by more than 0.015: 0.7765<L<0.77675 and 0.212<z<0.214 bound the bracket above by 0.335; log 2<0.694 follows from the positive exponential series, while −log L≥(1−L)+(1−L)²/2. The numerically calibrated difference is 0.0225553. Replacing K₀ by (1−ε)K₀+εJ₄, J₄ uniform, gives strictly positive stochastic kinetic factors and a simple vacuum for ε>0. Both top levels approach L, the vacuum-relative splitting tends to zero, and the compressed matched mark retains a nonzero width after subtracting any scalar transfer multiple. Matrix continuity suffices; one need not identify which near-degenerate eigenvector has which mark.

## Decision

Matching temporal inverse-coupling scale and spatial action scale is not a general cancellation mechanism. The positive definite family passes the separated-band and noncommuting magnetic checks but defeats subtraction of a vacuum constant. The example does not rule out an action-specific Wilson cancellation. The actual path's additional, explicit mismatch and any native signed source renormalization must also be paid. Do not assume the real normalized trace equals either path derivative. Return next scientific batch to a specific magnetic/exterior identity (or the designated manuscript rank work), not a further bound on the unnormalized ground energy. No inverse-moment, decay, novelty, or mass-gap claim.

The verifier passed 8,196 all-label numerical and exact rational assertions, including an exact lower-bound certificate for the matched logarithmic comparator.
