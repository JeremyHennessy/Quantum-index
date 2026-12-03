# Isolate the leading geometric score square and its competing signs

**Scope:** the direct second-order coefficient of the planar compact Wilson transfer at fixed b, with exact formulas valid at any such width. This advances the [direct evaluation](./2026-12-01-direct-variation-square-and-local-terms.md) beyond the local factors, but does not bound the full geometric correction as b grows.

## A divergence-free rewriting that exposes the score square

Use the exact first-order regauged output R(x,y,ξ), with ξ the centered Gaussian link increments conditional on input and output (their covariance is independent of x,y). Let S be the second-order output, k the Gaussian kinetic density, C=L^(-1) acting separately on each color, and Q_k=C(y−x). Write J_y R for the output-coordinate Jacobian at fixed ξ and x. Because every quadratic summand in R is a cross product of color-diagonal linear forms, div_y R=0 for each ξ, not merely after averaging it. Therefore the differential parts of the direct relative kernel are exactly

    d_S = E[Q_k·S−div_y S |x,y],
    d_R = (1/2) E[(Q_k·R)²−Rᵀ C R−2 Q_k·(J_y R)R+
                   tr((J_y R)²) |x,y].

Expand the two output derivatives in k^(-1) Σ_ij ∂_i∂_j(k R_i R_j); the trace term follows by differentiating the divergence-free vector field. The same first-order integration by parts gives cubic B(x,y)=E[Q_k·R|x,y]. Thus the last expression includes the square of B **and its conditional fluctuation**. They cannot be interchanged. Even on one square B vanishes in the invariant holonomy space, but raw Q_k·R need not vanish: with x=0 and ordered increments i,j,k,0 in Lie coordinates, R=i−j+k, y=i+j+k, and Q_k·R=1/4. This explains why the direct second variation can be nonzero where the odd virtual term is identically zero.

## Exact attached projection of the full squared score

Let Z,Z′ be the standardized lowest Gaussian mode at the two times, with same-color correlation ρ; other modes and the centered conditional increment noise are independent of this standardized pair. Fix those spectator/noise coordinates. The cubic K=Q_k·R has decomposition

    K = K₀ + Z·U + Z′·V + (Z×Z′)·B₀

for spectator-dependent coefficients K₀,U,V,B₀. Indeed every invariant color cubic is an alternating product of three vector types; three occurrences of mode 1 vanish because only the two time types are available. This argument applies before integrating ξ, since its color covariances and its conditional means respect the same common rotations.

Let e(Z)=(|Z|²−3)/sqrt(6), and W=e(Z)e(Z′)/ρ²−1, the direct normalized excited-minus-vacuum multiplier. Conditioning on the fixed spectator variables, Wick pairing gives exactly

    E[K² W] =
       (4/(3ρ)) (U+ρ V)·(ρ U+V)
       + (4/3)(1−ρ⁴)/ρ² |B₀|².

Here E W=0 cancels the spectator-only square. The cross terms vanish either by parity of the Gaussian pair or by its simultaneous proper rotations and the alternating tensor. For the pure linear square, only the degree-two Wick term (2/(3ρ))Σ_i :Z_i Z′_i: of W contributes. For the cross-product square, rotate B₀ to the third axis and put Z′=ρZ+sqrt(1−ρ²)H with H independent standard. If D=Z₁ H₂−Z₂ H₁, then E D²=2; E[D²(|Z|²−3)²]=28 and E[D²(|Z|²−3)(|H|²−3)]=8 by elementary Gaussian moments. The odd mixed term from Z·H vanishes. Substituting gives the second coefficient above. Independently tested the formula by direct six-coordinate Wick recursion on 144 varied cubic reductions; maximum numerical residual 4.84×10⁻¹³.

Equivalently the contribution of (1/2)K² to the normalized diagonal difference is

    (1/(6ρ)) E[(1+ρ)² |U+V|² − (1−ρ)² |U−V|²]
       + (2/3)(1−ρ⁴)/ρ² E|B₀|²,

where the outer expectation now includes spectators and centered increment noise. It separates a positive symmetric linear response, a negative antisymmetric one with explicit suppression (1−ρ)²=O(b⁻²), and a nonnegative two-hit term. Unlike the [odd virtual shift](./2026-12-01-attached-odd-resolvent-sign.md), the two-hit term here need not vanish. The small negative coefficient is not a bound on its full product: U−V may grow with width. The other terms d_S, RᵀCR, J_yR and its trace cannot be dropped.

**First remaining blocker:** bound these attached conditional fluctuation and derivative terms with the correct large-width cancellation. This exact decomposition localizes the required comparison but gives neither a sign of the complete second-order coefficient nor a fixed physical-scale decay estimate.