# Actual second-order Wilson kernel recipe and an all-mode bound on the odd term

**Scope:** expansion at q=β^(-1/2)=0 for each planar patch and source-weighted coefficient estimates. This continues the [attached odd sign identity](./2026-12-01-attached-odd-resolvent-sign.md). It does not yet give the value, sign or uniform cancellation of the complete second derivative.

## Audited unsmoothed odd bound

For k(x,y) the linear Gaussian kinetic density, let δ=y−x and Q_k=L^(-1)δ. Differentiate the actual kinetic update using the [regauged R](./2026-12-01-lowest-odd-wick-coupling.md), then integrate by parts in its output. The relative cubic is Σ_p E[R_p|x,y]·(Q_k)_p. The divergence of E[R|x,y] is zero: after Gaussian conditional averaging every summand of its color component is an alternating cross of color-diagonal linear fields, and a derivative in the matching color component of y annihilates it. Centered conditional increment contractions within a cross are zero. This is the kinetic score Q_k; it is not the ground-vector output score below.

For the normalized coefficients of the one-hit terms, set the standardized mode-1 pair to (Z,κ Z), κ=ρ or 1/ρ, and take its linear part. Both κ−1 are O(1/b). In a local face field or mean increment this insertion has coefficient O(b^(-3/2)); in a long path/chord or Q_k it has coefficient O(b^(-1/2)). These follow from s_1≈b⁻¹, λ_1≈b⁻², phi_1=O(b⁻¹), its derivative O(b⁻²), and path length O(b). The covariance operator of each fixed-shift local field/mean increment collection is O(1): Var(δ_i)=2s_i(1−ρ_i)≤Cλ_i and D*L^(-1/2) is an isometry. Each long field has pointwise variance O(b) by the bounded covariance operators and its path length. Q_k has covariance operator O(b²), and pointwise variance O(log(2+b)) by the sine basis bound and Σ_(i,j≤b) 1/(i²+j²).

For scalar-color Gaussian vector fields U,V with independent colors, ||Σ_p c_p U_p×V_p||₂² ≤ C||Cov U||op Σ_p c_p² Var(V_p). One cross component is a difference of products in two different colors; bound the two product terms by their exact trace covariance formula and Cauchy–Schwarz. U,V need not be independent in a single color. Every R cross has at most one long field. If the source insertion hits the score, take the bounded covariance of the local field and the long field's O(b) variance; coefficient O(b^(-1/2)) gives O(b²) on b² faces. If it hits the long field, use score variance O(log b) with local covariance O(1), giving O(b log b). If it hits the local field, use score operator norm O(b²) and long point variance O(b) with coefficient O(b^(-3/2)), giving O(b²). Crosses of only local fields satisfy at least as strong bounds. There are finitely many fixed stencil types; conditioning the spectator output on input can only decrease the squared norm. Thus in the standardized form of the virtual pair formula, ||a||²+||d||²≤Cb². Both denominators have lower bound c/b, hence the full unsmoothed attached virtual coefficient is ≤Cb³. This replaces the much coarser full-operator estimate, but by itself is not a controlled wide-patch perturbation or a cancellation.

## Direct even term as a fixed-degree Gaussian computation

In the scaled face chart let h_q(x) be the Haar correction (constant removed), M_q the spatial potential split, and use independent kinetic increment coordinates ζ. The transformed compact transfer is exactly, except null chart boundaries,

    h_q(x)^(1/2) M_q(x) E_q[ M_q(y_q) h_q(y_q)^(-1/2) f(y_q) ].

Here h_q^(1/2)=1−q² A+o(q²), A(x)=Σ_p|x_p|²/6; M_q=M_0(1+q² V+o(q²)), V(x)=Σ_p|x_p|⁴/48. The density of the rescaled normalized single-link heat law relative to its Gaussian is 1+q² ℓ(z)+o(q²), where ℓ(z)=|z|⁴/24−|z|²/3+3/8: the second term is the full Haar Jacobian and the constant centers using the three-dimensional moments 3 and 15. Let y_q=x+Dζ+qR+q²S+o(q²). The actual S is recoverable by polynomial multiplication: expand each quaternion exponential, inverse and comb gauge through q³ in the actual face word. If the resulting imaginary coefficients are I₁,I₂,I₃, then R=I₂ and S=I₃+|I₁|² I₁/6, by the local inverse sine in the principal logarithm. Inverses use quaternion conjugation coefficientwise. Thus all coefficients specified here are computable on the actual compact stencil, without assuming independent face increments.

Fix y=x+Dζ. Relative to k, the coefficient of q² in the symmetric transfer kernel is

    d(x,y) = V(x)+V(y)−A(x)+A(y)
           + E[Σ_e ℓ(ζ_e)|x,y]
           − div_y(k E[S|x,y])/k
           + Σ_(a,b) ∂_a∂_b(k E[R_a R_b|x,y])/(2k).

Indices run over all output face-color coordinates. This follows by expanding a test on the output, with S·∇+RR:∇²/2, and integrating by parts. Normalization of k is irrelevant to the derivative terms. Verified the output-pushforward signs and factors in 40 independent one-dimensional Gaussian test fixtures (integration by parts residual below 6.5×10⁻¹⁵). As with the first derivative, the expansion is justified at fixed b by polynomial weighted Gaussian integrability on cutoffs and arbitrarily small tails. This is a recipe for d, not a numerical evaluation on rectangles.

The normalized diagonal difference is E[d W] in the Gaussian ground-weighted two-time law, W=e(X)e(Y)/r−1 with r=ρ². In joint Wick ordering, writing Z,Z′ for the standardized mode-1 pair, W=[Σ_(i,j):Z_i² Z′_j²:+4ρ Σ_i :Z_i Z′_i:]/(6ρ²); the constant cancels. Thus after integrating spectators only degree-two and degree-four Wick coefficients of d contribute. Alternatively move the derivatives off the conditional moments and onto W times the output Gaussian ground amplitude and M_0. If Q_g=−∇ log(M_0ψ_G), replace the S term by S·(∇W−Q_g W), and the RR term by one half its contraction against

    ∇²W−Q_g⊗∇W−∇W⊗Q_g+(Q_g⊗Q_g−∇Q_g)W.

The remainder is the direct potential/Jacobian/heat term times W. All expectations in that expression are finite Wick calculations under the tilted joint Gaussian law of x,ζ and y=x+Dζ; no derivatives of a probability estimate are needed.

**Next:** actually evaluate this attached two-/four-leg coefficient and compare its width dependence against the positive O(b³) odd contribution. Do not report the algebraic recipe or odd bound as a complete second-order cancellation or as a physical-scale result.