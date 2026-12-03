# Extract positive-time source powers without a dense Wilson transfer

**December 1.** Source-only compression of the actual positive physical Wilson transfer, conditional on having qualified separated **vacuum** source moments or verified matrix-free applications. This does not compute those missing inputs. It responds to the [gauge-invariant dense rank obstruction](2026-12-01-wilson-character-partition-ratio-certificate.md).

## One source, not the full transfer

Let U be ground-normalized positive contraction at a fixed regulator. Take the normalized anchored vector v=U^(t₀/2)AΩ/sqrt(C(t₀)), with vacuum-centered A and exact positive anchor C(t₀)>0. Here t₀ is in lattice steps; a half integer is allowed spectrally, or take even t₀ for direct transfer insertion. Then m_j=⟨v,U^j v⟩ reports C(t₀+j)/C(t₀). It is a scalar moment of a probability ν on [0,1].

Use Krylov span K=span(v,Uv,…,U^r v) and J=P_K U|_K. J remains a positive contraction. Up to power r the vectors J^i v and U^i v are equal. Split even moments into a norm square and odd moments into one middle U between two such vectors: J therefore matches moments through 2r+1. Earlier rank breakdown gives an invariant span and all moments exactly. This determines a source representation from its short moments, with no access to most eigenvectors necessary. A periodic thermal Bohr curve does not justify these assumptions.

## A square-root-in-delay uniform polynomial budget

For x∈[0,1], write x=(1+cos θ)/2. The identity

    x^n = E cos(S_(2n) θ/2)
        = E T_(|S_(2n)|/2)(2x−1)

uses the length-2n independent fair sign walk S. Its displacement is even. The same polynomial results from the binomial characteristic function; T_k denotes the degree-k Chebyshev polynomial. Keep just degrees k≤m. Uniform error is at most q_(n,m)=Pr(|S_(2n)|>2m), ≤2 exp(−m²/n) by Hoeffding (and zero if m≥n). Since the Krylov and exact spectral measures are both probability and agree to degree m=2r+1,

    |⟨v,U^n v⟩−⟨v,J^n v⟩| ≤ 2 q_(n,2r+1).

The bound needs only O(sqrt(n log(1/target))) source-space dimension instead of the full spatial transfer dimension. At n∼τ/a it is not a fixed dimension, and says nothing without a source anchor. Direct signed evaluation from noisy monomial moments may be ill conditioned: T_k(2x−1) has roots in (0,1) with alternating coefficients, whose absolute sum is |T_k(−3)|=cosh(k arcosh 3). Binning the weighted Chebyshev terms gives a conservative propagated-error coefficient, not a lower bound on all stable algorithms. [Fixture](2026-12-01-source-krylov-fixtures.mjs) checked the uniform budget at n=32,128,512,2048: for a 0.01 exact-moment error bound the tested dimensions were 6,12,23,46; the last monomial-error triangle bound is of order 10⁶⁶. It is not a requirement for any other estimator.

## Signed lower/upper brackets from exact positive moments

A q-node Gaussian rule for ν (moments through 2q−1) gives a lower bound on ∫x^n dν. Interpolate x^n with its derivatives at the q nodes; the Hermite remainder is nonnegative because its order-2q derivative is nonnegative and all node factors are squared. For an upper bound, construct the q-node Gaussian rule for (1−x)ν from original moments through 2q. Divide the interior weights by 1−x_i and place the remaining mass at endpoint 1. Polynomial exactness through 2q follows by writing p(x)=p(1)+(1−x)g(x); the endpoint mass is nonnegative by exact integration of the square of the endpoint cardinal polynomial. Hermite interpolation at the interior nodes and once at 1 gives remainder with the factor (x−1), so the rule bounds ∫x^n dν from above. Finite support breakdown gives exact atoms; if the tilted measure vanishes, ν is the atom at 1. For one interior node the construction is explicit and [checked](2026-12-01-source-power-quadrature-fixtures.mjs) in 2,560 comparisons.

This is an application of standard [matrix moments/quadrature work by Golub–Meurant](https://web.stanford.edu/class/cme335/sccm93-07.pdf), not a claim of a new general method. The useful calculation here is the actual Wilson source requirement and exact binomial finite-step budget. Separate internal review checked both reductions. Neither rule may take uncertified, infeasible moments as exact. **Next:** obtain qualified positive-time vacuum inputs or direct certified matrix-free steps. The method bypasses *representation size* for one source but not thermal/boundary confusion or other invisible spectral sectors.
