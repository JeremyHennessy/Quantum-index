# The crossing-block signal has a long soft clock and a sharp inverse-power cost

December 6, 2026 UTC · Track A C/D1. Keep the [actual Wilson weak block](2026-12-06-isotropic-weak-crossing-block.md) and its original trace before taking limits. At every fixed m≥2, λ>0, first take the established compact weak-coupling limit and original period N→∞. Only then take λ→0 and rescale lag by √λ. The aim is to measure whether the tiny spatial covariance also means a tiny low-frequency contribution. It does not for all inverse powers.

## Dynamic covariance on the ordered limit

At each fixed λ the compact-to-Gaussian result for every fixed lattice lag follows from weighted HS convergence of the gauged transfer, fixed-λ norm gap and the same fixed-period trace argument as for the [ordinary interacting row](2026-12-05-wilson-interacting-open-strip-neutral-covariance.md). In this limit the one-color cross covariance at lag n is
```
K_λ(n) = [v(D) exp(−n e(D))]_(0,m+1),
v(z)=√(z/(z+4)), e(z)=2 asinh(√z/2).
```
The formulas follow by completing the square in the single-degree oscillator transfer and are for this declared lattice clock. The centered outer energy covariance is (3/2)K_λ(n)². At every finite β,N all of the analogous cross covariance lies in the retained means after conditioning on the complete crossing cylinder; the conditional covariance remains zero at any lag. There is no replacement of the compact measure by an unprojected or independent face measure before that exact conditional statement.

Write B=tridiag(−1,4,−1) on the m interior sites, E=e₁e₁ᵀ+e_me_mᵀ, L=B−E/4. Matrix D has two diagonal 4 end coordinates, m interior coordinates λB, and couplings −√λ to the interior endpoints. For small λ, its spectrum has m eigenvalues O(λ) and two near 4. The O(λ) upper bound follows by min–max on the interior and separation of the top two by norm convergence. For a unit soft eigenvector of eigenvalue z with interior part y, the end components are √λ(y₁,y_m)/(4−z). The interior equation is (B−E/(4−z))y=(z/λ)y. Gershgorin and the norm of its boundary component imply cλ≤z≤Cλ, and eigenvectors converge to those of L, which is positive and has simple tridiagonal spectrum. More explicitly the m projected soft eigenvectors converge along subsequences to an orthonormal eigenbasis of L, and its distinct eigenvalues fix the associated projections. Thus, with τ=n√λ fixed in the limit, the soft part obeys
```
λ^(-3/2) K_λ^soft(n) → (1/32) [√L exp(−τ√L)]_(1,m).
```
The coefficient contains λ from the two normalized end components and √λ from v(z). It also applies to the diagonal one-end soft term with (1,1) in place of (1,m).

For the two-ended cross term the high band is small even at zero lag. On |z−4|=1 the corner resolvent numerator has magnitude λ^m, the product of two √λ and m−1 factors λ, while |det(zI−D)| has a positive fixed-m lower bound. The analytic branch of ρ(z)=exp(−e(z)) has |ρ(z)|<1 uniformly on the contour, since its denominator (2+z+√z√(z+4))/2 has real part >1. Functional calculus therefore bounds the high corner term by C_m λ^m q^n for a fixed q<1. The real soft contribution is bounded by C_m λ^(3/2) exp(−c_m n√λ). Since m≥2, the full cross covariance has the same rescaled pointwise limit, including τ=0. At τ=0 the last displayed formula yields the prior negative cross entry (the energy covariance is positive). The scale of the long-time signal is n∼λ^(−1/2), not the fixed lattice time of a strong face.

## Inverse-energy powers: a soft benchmark, not the native stress measure

Write the soft restriction of K_λ as Σ_j a_j exp(−n e_j), where a_j=v(z_j) times the product of end components (or their square for a self probe). In the centered Gaussian energy-source two-point function the two-soft-quanta weights are (3/2)a_i a_j with positive energies e_i+e_j. The self weights are nonnegative, while cross weights may have either sign. These quadratic excitations are simultaneous color singlets because the energy source contracts the three color components. No individual colored one-quantum excitation is claimed to be a physical singlet.

For every real p>0 the exact two-soft-quanta inverse-power sum obeys
```
M_p^soft(λ) = (3/2) Σ_(i,j) a_i a_j/(e_i+e_j)^p
              ~ λ^(3−p/2) C_(m,p),
C_(m,p) = (3/(2 Γ(p))) ∫₀^∞ τ^(p−1) F_m(τ)^2 dτ > 0,
F_m(τ) = [√L exp(−τ√L)]_(1,m) / 32   (or self corner 1,1).
```
This follows by finite summation and scaling the explicitly identified eigenvalues. Strict positivity even at the cross corner follows from the prior c_m>0 at τ=0 and continuity; the self case is strictly positive by positive definiteness. The integral formula has no sign-cancellation assumption. **At p=5 the soft contribution vanishes only as √λ; at p=6 it approaches a nonzero constant; for p>6 it diverges as λ→0.** This prices a genuinely slow soft band rather than inferring suppression from the equal-time λ³ statistic alone. For example the m=2 cross coefficient at p=5 is about 4.3523947×10⁻⁷ and is independently positive in the exact Laplace-square representation.

The [numerical check](verify-isotropic-crossing-block-clock.mjs) uses independent Jacobi diagonalizations of D and L, reconstructs all empirical eigenpairs by residual checks, and compares 5,160 rescaled profile values, the fifth/sixth soft inverse sums and the previous exact m=2 static prefactor. This computes only the stated finite Gaussian transfer models. The order of limits intentionally does not control λ(β), growing width at finite β, common thermally occupied endpoints, near-degenerate physical differences or the actual normalized four-dimensional stress source. In particular M₅ here is not the project’s ∫s^(−5/2)σ(ds), nor is a cutoff defining σ supplied by the soft oscillator band. The estimate can coexist with gapless comparators. Its value is to quantify why a weak source covariance is not, on its own, a physical inverse-moment bound.
