# A block of weak Wilson faces does not multiply independent weak-face prices

December 6, 2026 UTC · Track A C/D1. The [one-crossing-face calculation](2026-12-06-isotropic-crossing-face-cusp.md) had energy covariance asymptotic to a constant times λ². This note checks whether several weak faces introduce one additional λ² price per face. They do not. A common soft block survives the full interaction: **for every fixed m≥2, the leading covariance is strictly positive of order λ³**, with a coefficient decaying exponentially in m. The limits are the actual compact weak-coupling and long-period limit at each fixed m and λ>0, followed by the small-λ limit. There is no uniform-in-m compact-to-Gaussian approximation here.

## Actual compact law and retained means

Use the edge-sharing open Wilson row of m+2 genuine squares. All temporal plaquettes have coefficient β, the two outer spatial squares have coefficient β, and the m intervening spatial squares have coefficient λβ, 0<λ≤1. As in the exact middle-cylinder conditioning of the preceding note, condition on the full intervening space-time cylinder (including its periodic seam and every temporal link at its vertices). The actual product-Haar density conditional on this information factors between the end squares. The complete energy covariance is precisely the covariance of the two retained conditional means. The earlier compact Gaussian chart applies at fixed m and λ>0 with unaltered incidence Gram, polynomial endpoint envelopes and actual Gauss projection. All constants before the limit may depend on m, λ. The projected spectral tail for N(β)→∞ follows from the fixed limiting oscillator norm gap and weighted HS argument of the one-face note.

Let V_m(λ) denote the limiting equal-time covariance between βh of the two outer plaquettes. In coordinates with the magnetic weight Euclidean, the one-color ground positional covariance is v(D), v(z)=√(z/(z+4)). The symmetric tridiagonal D has outer diagonals 4, interior diagonals 4λ, outer/inner off-diagonals −√λ and inner off-diagonals −λ. The energy covariance is (3/2) v(D)_(0,m+1)² by Wick, with no additional λ factor because the two energy marks are at the strong ends.

## Exact block elimination

Define B_m=tridiag(−1,4,−1), E_m=e₁e₁ᵀ+e_me_mᵀ and let R_m(u,a)=(uI+B_m−E_m/a)^(-1). In the resolvent of D eliminate the two end coordinates. Their block is aI₂, a=t+4. The interior Schur complement is tI+λ(B_m−E_m/a). The standard inverse formula, or two solves of the outer scalar equations, gives
```
[(t+D)^(-1)]_(0,m+1) = a^(-2) [R_m(t/λ,a)]_(1,m).
```
In particular the outside factors √λ·√λ cancel the λ^(-1) from the whole interior resolvent. There is no sequence of independent near-degenerate denominators. With the arcsine probability dμ(t)=dt/(π√(t(4−t))), write
```
−v(D)_(0,m+1) = ∫_[0,4] t/(t+4)^2 R_m(t/λ,t+4)_(1,m) dμ(t) .
```

For a≥4, the diagonal of uI+B_m−E_m/a lies in [u+15/4,u+4]. The adjacency is nonnegative with row sums ≤2. A diagonally normalized Neumann series bounds the corner entry above by (2/(u+15/4))^(m−1)/(u+7/4); its first shortest path bounds the same entry below by (u+4)^(-m). The endpoint case m=1 is deliberately excluded here: its E is 2 on one site, its path is empty, and the upcoming rescaled u-tail would not be integrable.

## Soft block asymptotic and width bound

On 0<t<2 substitute t=λu and divide by λ^(3/2). The bound just proved, after taking out (8/15)^(m−2), gives an integrable dominating function proportional to √u/((u+15/4)(u+7/4)). The t>2 part divided by λ^(3/2) tends to zero: save one ratio and one denominator to give O(λ² (8/15)^(m−2)) before the division. The resulting exact coefficient is
```
−v(D)_(0,m+1) / λ^(3/2) → c_m
  = (1/(32π)) ∫₀^∞ √u R_m(u,4)_(1,m) du
  = −(1/32) [√(B_m−E_m/4)]_(1,m).
```
The last equality is the matrix version of √z=(1/π)∫₀^∞ u^(-1/2) z/(u+z) du with the identity term deleted off diagonal. By the first-path term, c_m is strictly positive. More quantitatively the same upper estimates give 0<−v(D)_(0,m+1) ≤ C λ^(3/2)(8/15)^(m−2), uniformly over this **limiting** family. Integrating t∈(0,λ) using u∈(0,1) gives the lower bound c λ^(3/2)5^(−m), since (t+4)^(-2)≥1/25 and (4−t)^(-1/2)≥1/2 there. Thus
```
V_m(λ) ~ (3/2)c_m² λ³ for each fixed m≥2.
```
At m=2 the inner block has eigenvalues 11/4 and 19/4, giving c₂=(√19−√11)/128. In contrast, m=1 gives λ² with different scaling; setting m=1 in the λ^(3/2) formula is invalid (the large-u integral diverges). The constants in the comparison are not intended to optimize geometric decay. Multiplying independent weak-face prices would yield λ^(2m) for the energy covariance and contradicts the exact positive λ³ leading coefficient already at m=2.

## Verification and boundary

Two independent finite evaluators checked the resolvent by a full dense solve and a tridiagonal continuant at 15,872 inputs, including the first/upper path bounds. A separate quadrature with u=tan²θ checked the rescaled coefficient, the exact m=2 norming case and λ=10⁻⁶ at six widths (786,432 integration points; deterministic, no compact sampling). See the [reproducible check](verify-isotropic-weak-crossing-block.mjs). The physical-distance problem remains: no simultaneous m(a), β(a), λ(a) estimate, no non-Abelian interacting continuum estimate, and no claim on the complete stress trace, inverse moment or mass gap. The result constrains prospective methods: do not factor source-weighted weak transmission before integrating the block's collective low-frequency response.
