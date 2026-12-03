# Widen the compact perturbation check using colored attachment contractions

**Scope:** efficient deterministic evaluation of the finite-width Gaussian coefficients of the actual compact transfer. This extends the [two-by-two checker](./2026-12-01-two-by-two-compact-correction-check.md). Multi-face numbers use ordinary floating-point arithmetic, not interval certification.

## Avoid expanding the largest polynomials

Project every scalar-color Gaussian variable onto the standardized mode-one pair (Z,Z′) and leave an independent residual; use the same two-by-two covariance inverse separately in each color. A cubic determinant observable or a component of a quadratic cross-product field can be written

    K=K₀+Z·U+Z′·V+(Z×Z′)·B,

where the coefficients are now polynomials of the residual variables. Their degree is at most two in U,V for a cubic, at most one for a quadratic. Determinants use one factor of each color, so U,V for any given color are matrix coefficients of two different residual colors. Cross components similarly have only one remaining residual color after a hit. This property avoids a many-variable Wick expansion of the squared score.

For K and L of the same type and (for cross components) the same component color, polarize the [exact geometric attachment identity](./2026-12-01-geometric-score-attachment.md). For the direct factor W=e(Z)e(Z′)/ρ²−1, its conditional moment of KL is

    2/(3ρ) [(U_K+ρV_K)·(ρU_L+V_L)+(U_L+ρV_L)·(ρU_K+V_K)]
      + 4(1−ρ⁴)/(3ρ²) B_K·B_L.

For e(Z)=(|Z|²−3)/sqrt(6) alone the same calculation gives

    (2/sqrt(6))(U_K+ρV_K)·(U_L+ρV_L)
      + (4/sqrt(6))(1−ρ²) B_K·B_L.

The latter follows from two exposed Z legs for the linear part and E[(Z₁H₂−Z₂H₁)²(|Z|²−3)]=4 for the cross part, with independent H. All spectator-only and mixed terms vanish. In the two-color matrix contractions the expectation is tr-type multiplication by two copies of the residual scalar covariance, as the colors are independent. For a vector coefficient use its scalar covariance quadratic form. The fast virtual sum likewise obtains amplitudes by direct pair-factor contraction against the two chosen spectator eigenvectors instead of multiplying all Wick monomials.

The [checker](2026-12-01-fast-attached-wick-comparison.js) uses these routes for geometric diffusion and all virtual terms, retaining factorial quaternion jets and brute Wick for the actual second-order drift. Thus the comparison is still with the compact Wilson transfer's actual coefficients. Run `node 2026-12-01-fast-attached-wick-comparison.js 3`. The supplied routine is for small widths; it is not an asymptotic simulator.

## Verified diagnostics

| Width | Potential | Heat | Drift | Diffusion | Odd virtual | Combined log-ratio coefficient |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1.250000 | .076798 | −1.885618 | 1.414214 | 0 | .855393 |
| 2 | .734879 | .027825 | .743219 | −2.706967 | .767094 | −.433950 |
| 3 | .567045 | .026744 | −4.199056 | .216433 | 2.630629 | −.758204 |

For b=1 this agrees with the exact value to about 6×10⁻¹⁵. For b=2 it agrees with the fully expanded result to about 10⁻¹³. The b=2 raw Wick leaves decrease from 36,159,156 in the fully expanded checker (2,981,556 in the intermediate version) to 191,784; this count excludes the new covariance matrix work, so it is not an elapsed-time ratio. At b=3 the new path uses 1,409,712 leaves. Neither individual geometric term has a fixed sign across these widths; the positive odd term need not determine the net coefficient. Do not infer an asymptotic trend from the three fixtures.

**Next:** certify a bounded fixture or broaden width coverage and separate stable combined geometric behavior from coordinate-dependent partitions. The results supply no uniform large-b estimate, joint remainder at fixed physical width, or four-dimensional mass-gap result.