# Width bounds for two actual geometric parts of the planar direct variation

**Scope:** source-attached second-order **coefficients** at the Gaussian chart of the actual compact planar transfer. This extends the [exact projection of the geometric square](./2026-12-01-geometric-score-attachment.md). It is not a bound on the complete coefficient, or on the transfer at widths comparable to inverse physical spacing.

Write Q=L^(-1)(Y−X), C=L^(-1), and R for the actual first regauged displacement. The direct expression includes (1/2)(Q·R)² and −(1/2)Rᵀ C R. Use the normalized radial subtraction W=e(Z)e(Z′)/ρ²−1. For a b-by-b planar patch, the following partial bounds hold:

    |E[(Q·R)² W]| ≤ C₁ b²,
    |E[Rᵀ C R W]| ≤ C₂ b³.

Expectations include the conditional increment fluctuations, not just their means. The constants here are independent of b≥2.

## One and two low-mode insertions

Use the standardized mode-one variables Z,Z′; all other modes and conditional increment noise are independent of that pair. Each local base/face or raw increment field in the Gaussian law has covariance operator O(1), uniformly in b. For increments this follows from the conditional covariance I−D*L^(-1)D and the covariance of the conditional mean, together giving I−D*L^(-1/2) S L^(-1/2)D ≤ I, with S the diagonal modal ground variance. Jointly taking fixed shifts or sums of a fixed number of fields preserves this order. The long comb fields have pointwise variance O(b) by the covariance-operator bound and path length O(b). Q has covariance operator O(b²) and maximal point variance O(log(2+b)) as in the [odd coefficient bound](./2026-12-01-even-kernel-second-variation.md).

Use symmetric and difference insertions by writing Z′=Z+Δ, where Δ here is merely an algebraic slot, not an independent Gaussian. The linear response of the fields to Z with Δ fixed has size O(b^(-3/2)) for local fields and O(b^(-1/2)) for long ones; for Q it is zero. Indeed all δ=Y−X factors vanish under the insertion (Z,Z′)=(z,z); base and face modal coefficients are sqrt(s)φ with s≈1/b and φ=O(1/b). For the response to Δ alone the bounds are O(b^(-1/2)) for local, O(b^(1/2)) for long and Q. This uses L^(-1), mode-one gradient O(b⁻²), and the path length O(b) for sums. Multiplying this difference insertion by O(1−ρ)=O(1/b) gives the small respective sizes O(b^(-3/2)) and O(b^(-1/2)) again, now including Q. These deterministic response estimates also hold for raw ζ because the centered conditional noise is independent of the low pair.

The exact R is a finite sum per face of cross stencil terms with at most one long field. In each scalar cubic Q·R the two-hit alternating tensor uses **one symmetric and one difference** insertion, not two of either, since Z×Z′=Z×Δ. This eliminates the naive larger product of two unscaled difference insertions.

## The square of the kinetic score

Write K=Q·R=K₀+Z·U+Z′·V+(Z×Z′)·B. The exact formula reduces the bound to squared norms of U+V, (1−ρ)(U−V), and b^(-1/2)B. Each of the first two is a sum of quadratic crosses over faces. For weighted scalar-color vector fields A,B independent across colors, use ||Σ h_p A_p×B_p||₂²≤C||Cov A||op Σ h_p² Var(B_p), the distinct-color covariance trace bound. If the insertion hits Q the remaining fields are a bounded local covariance and an O(b) long variance, giving O(b²). If it hits the long field use the local covariance and Q pointwise variance O(log b), giving O(b log b). If it hits the local field use Q covariance operator O(b²) and long variance O(b) with coefficient O(b^(-3/2)), giving O(b²). Purely local crosses are no worse.

For B, use one symmetric and one unscaled difference hit. If Q is one of the hits it must be the difference slot. When the other hit is long the coefficient is O(1) and the remaining field has bounded covariance operator: squared norm of the sum O(b²). When the other hit is local the coefficient is O(1/b) and the remaining long field has pointwise variance O(b): even the triangle inequality gives squared norm O(b³). If Q is not hit, the other two coefficient product is O(1/b) and the Q operator covariance gives O(b²). Thus b⁻¹||B||₂²=O(b²), completing this square bound without assuming positivity of off-diagonal field covariances.

## The inverse-Laplacian piece

Now apply the polarized attachment identity to R as a vector-valued quadratic. Its one-hit coefficient fields (symmetric or difference scaled by 1−ρ) have per-face squared norm at most C/b: hit a long factor at size b^(-1/2) against a bounded local moment, or hit a local one at size b^(-3/2) against an O(b) long variance. Sum over b² faces and colors to get O(b). The two-hit vector coefficient is O(1/b) per face from the one symmetric/one difference rule, hence squared summed norm O(1). The polarized formula expresses E[Rᵀ C R W] as the corresponding positive or negative quadratic forms in these coefficient fields with C lifted over output colors, and an additional factor O(1−ρ⁴) on the double hit. Its magnitude is at most C(||C||op b + b⁻¹||C||op)=O(b³); no bound on a fixed configuration RᵀCR is substituted.

**What remains:** the signed output-score contraction involving J_yR, its trace, and the cubic drift S have not been summed against these two terms or the virtual correction. The analytic partial exponents are upper bounds, not asymptotic predictions for the small patches. The next useful batch must control those other terms or exhibit an exact joined cancellation. No four-dimensional spectral or continuum result follows.