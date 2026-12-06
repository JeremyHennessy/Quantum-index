# A fully magnetized original-period Wilson connector can retain a scalar plateau

December 6, 2026 UTC · Track A C/D1 · base `7a26c552becf249c73af717e22dd8764f39b1c21`. The [restoration product bound](2026-12-06-wilson-dense-restoration-connected-product.md) needed clear kinetic subgaps. Can it be replaced by an assertion that a fully magnetized region, just by being strongly magnetized throughout its time history, suppresses scalar correlations? No, not uniformly over temporal-to-spatial coupling ratios. The following exact compact example has every slice magnetized, nevertheless retains a nonzero scaled scalar plateau at an explicitly quantified anisotropic clock. It does not counter the isotropic conjecture or imply nonzero positive-frequency weight in this limit.

## 1. Original periodic trace and one-step clock

Use a single spatial four-edge square and N≥2 periodic time steps, all with genuine temporal Wilson coupling b_t and all spatial slices with genuine magnetic coupling b_s>0 on the square. The exact [physical cycle reduction](2026-12-01-isotropic-wilson-single-plaquette-spectrum.md) gives class coordinate θ∈[0,π], B=χ₁=2cos θ, orthonormal characters χ_j, and one-step kinetic eigenvalues
```text
k_j = (I_(j+1)(b_t)/I₁(b_t))^4,   k_0=1.
```
The physical period law is the positive loop of these kernels with the factors exp(−b_s(1−B/2)) at **every** slice. This is the usual positive projected transfer trace, not an open path, and no vacuum substitution is made. To estimate it let E_0 denote the free periodic reference on the same N, whose normalizer is Z_0=Σ k_j^N. The angle marginal at one free slice is (2/π) Σ k_j^N sin²((j+1)θ)/Z_0 against dθ by class Haar and the character formula. The oscillatory factor in the diagonal is essential: the limiting angle reference here is Lebesgue, not class Haar.

The [integer-order Bessel monotonicity](https://arxiv.org/abs/1202.4853) gives k_j decreasing to zero. Uniformly in j one also has k_j−k_(j+1)≤C/√b_t for b_t≥1. By the [Fourier representation](https://dlmf.nist.gov/10.32.E3) the difference of adjacent I coefficients divided by I₀ is at most the normalized circular integral of |1−exp(iθ)|, which is O(b_t^−1/2) by Gaussian Laplace bounds. I₁/I₀ is bounded below for b_t≥1 (asymptotic by Laplace and positivity on compact parameter intervals), and fourth powers are Lipschitz on [0,1]. Furthermore κ_j=I_(j+1)/I₁≥1−C(j+1)²/b_t whenever the right side is positive: use cos((j+1)θ)≥1−(j+1)²θ²/2 under the angle density proportional to exp(b_t cos θ) dθ on the circle, E θ²≤C/b_t, and I₁≤I₀. Thus if b_t is a sufficiently large multiple of N, the terms j+1≤c₀√(b_t/N) have k_j^N bounded below, giving Z_0≥c₁√(b_t/N).

Multiplication by B is exactly tridiagonal in the character basis, joining j to j+1 and j−1. Use the original free trace:
```text
Z_0 E_0 (B₁−B₀)^2 / 2
  = Tr(B² K^N) − Tr(B K B K^(N−1))
  = Σ_(j≥0)(k_j−k_(j+1))(k_j^(N−1)−k_(j+1)^(N−1))
  ≤ C b_t^−1/2 .
```
The first diagonal coefficient of B² is one and the others are two, so the edge sum has no additional lower boundary term. Absolute trace convergence follows from the compact kernel's Fourier coefficient decay; the final inequality uses telescoping of the monotone (N−1)st powers. Consequently E_0 (B₁−B₀)²≤C√N/b_t. By stationarity of the finite loop and Cauchy–Schwarz along the temporal steps,
```text
E_0 max_(0≤j<N)|B_j−B₀| ≤ C N^(5/4)/√b_t .
```

## 2. Pay the full magnetic tilt uniformly at all pairs of times

Let c=N b_s, and set A_t=c(2−B_t). Use the actual magnetic weight W=exp(−b_s Σ_t(1−B_t/2)), and its constant-path counterpart W_0=exp(−c(1−B₀/2)). Both exponents are nonpositive, so |W−W_0|≤(c/2) max|B_t−B₀|. For moment numerators W, A_s W, A_s A_t W (any source times s,t), replacing all angle factors by time 0 and W by W_0 costs at most C(1+c)^3 N^(5/4)/√b_t in absolute expectation under E_0. This follows from |A_s|≤4c and |A_s−A₀|≤c max|B_t−B₀|. It does not compare unnormalized huge magnetic Boltzmann factors by a global maximum.

For a smooth angle test f with f′(0)=f′(π)=0, the free one-point comparison to uniform angle, from the exact diagonal above, is
```text
|E_0 f(θ₀) − ∫ f(θ)dθ/π| ≤ C ||f″||_1 / Z_0 .
```
Indeed expand sin², integrate by parts twice at frequencies 2(j+1), and sum using k_j^N≤1 and Σ(j+1)^−2<∞. The three constant-path tests f=A₀^k W_0, k=0,1,2, satisfy the endpoint condition and ||f″||₁≤C(1+c)^4 by differentiating the explicit cosine functions. The combined numerator error is therefore bounded by
```text
C [(1+c)^3 N^(5/4)+(1+c)^4 √N] / √b_t.
```
The reference normalizer (1/π)∫ exp(−c(1−cos θ))dθ is bounded below by C(1+c)^−1/2 from the small-angle interval. Its normalized first two moments of c(2−2cos θ) stay bounded by Gaussian Laplace bounds. Hence comparison of actual normalized moments uniformly in s,t is valid with error at most the preceding bound times C(1+c)^1/2, when this is small. For example b_t=(1+N+c)^16 pays every term, without a diagonal existence claim alone.

Under the reference normalized angle law exp(−c(1−cos θ))dθ, √c θ tends to the absolute value of a standard real Gaussian, with the requisite moments by 1−cos θ≥2θ²/π². Hence A tends to χ²₁ and its first two moments converge; its variance tends to 2. The fully filled actual law therefore satisfies Cov(A_s,A_t)→2 uniformly in the pair as N→∞ and c→∞ on the explicit clock. This is dimension one (the free original-period trace diagonal), not the variance 6 of the single face under separately tilted class Haar.

For a fixed physical period L=Na one can choose b_s=log(N+1), so b_s also tends to infinity, and any pair of sites approaching a nonzero physical time separation has the same limit. The scalar signal is static in this comparison; it is not a positive-frequency spectral lower bound after plateau subtraction. The spatial graph is fixed in edge count and b_t grows polynomially in N, far outside isotropic logarithmic refinement. The falsified mechanism is **suppression from fully filled strong magnetic action without control of the actual temporal clock and retained neutral sector**. No four-dimensional gap or stress moment is decided.

Separate internal adversarial review checked the positive original-period normalization, tridiagonal clock, scaling budget and variance. [Exact finite arithmetic](verify-wilson-fully-magnetized-cycle-freezing.mjs) tests 110 character-spectrum fixtures and 927 adjacent differences. These checks are separate from the analytic compact calculation.
