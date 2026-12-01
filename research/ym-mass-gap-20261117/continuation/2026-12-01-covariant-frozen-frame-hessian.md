# Source-weighted curvature control for covariant frozen-frame directions

**Scope:** weak (averaged) Hessian pairing in the true quotient law, not a pointwise infimum, auxiliary diffusion gap or physical spectrum. Unlike the [fixed-color average](./2026-12-01-gauge-averaged-quotient-hessian.md), this diagnostic can transport the color vectors with the configuration. It relies on the [quotient-density formula](./2026-12-01-actual-quotient-effective-hessian.md) and [periodic sign estimate](./2026-12-01-periodic-center-replica-cancellation.md).

## An exactly volume-preserving adaptive class

Split the links into frozen frame links and active links. Each active head may be assigned a color via a path of frozen links from an explicitly chosen frame, e.g. a common rooted tree using no active edges, with an auxiliary independent uniform root frame if desired. The right generator v_e transforms by adjoint rotation at the head under site gauges, with the corresponding root gauge action on the auxiliary frame. More generally, let the active v_e be any functions of frozen variables only, with Σ |v_e|²=1 and |v_e|≤b deterministic. Along their flow the frame stays fixed and the active links undergo product right translations. Thus conditional Haar is invariant under the flow, and its orbits are product geodesics. Denote its derivative by X.

For K the actual quotient log density and any real smooth mark F, conditional integration by parts in active Haar coordinates gives the exact identity

    E[F² Hess K(v,v)] = E[(XF)²] − E[(F XK + XF)²].

Indeed integrate X(F² XK exp K), then complete a square. This also holds after averaging the frozen links and any independent auxiliary frame. No gauge-rotation diagonalization is used; mixed terms of the transported colors are included. With product Ricci 2, the Bakry–Émery quadratic form along v weighted by F² is at least 2||F||₂²−||XF||₂².

## Small directional derivative for a spread frame and local curvature marks

Take the true quotient-projected plaquette energy F_p=β[1−E(w_p|Q)] (before or after subtracting its true unconditional mean). In a local smooth lift chart write S_p=(dσ)_p and t_p=Re B_p. Then w_p=S_p t_p, and differentiating the finite conditional sign sum yields

    XF_p = −β E[S_p|Q] Xt_p
           −β² t_p Σ_q (Xt_q) Cov(S_p,S_q|Q).

The pointwise bound |Xt_q|≤4b sqrt(1−t_q²) follows by differentiating each quaternion factor in the face: each tangent at the product lies in its three-dimensional orthogonal space, and the scalar projection has norm sqrt(1−t_q²) on that space. In particular |Xt_q|≤4b. Under the true law, sqrt(1−t_p²) has L² norm at most C sqrt(log(2+β)/β), since t_p²=w_p² and 1−w_p²≤2(1−w_p). In the second term, the L² norm of the sign covariance is bounded by the square root of its annealed absolute bound times an absolute constant (the covariance is uniformly bounded). Its sum over q is O(sqrt(τ_β)) for large β, by polynomial shell counts for a fixed root and the shared-cube graph diameter O(L). Local q=p is included. Hence uniformly in admissible volumes,

    ||XF_p||₂ ≤ C b [sqrt(β log(2+β)) + β² sqrt(τ_β)]
               ≤ C′ b sqrt(β log(2+β)).

For a deterministic linear combination F with coefficient ℓ¹ norm L_F (including any physical normalization), Minkowski gives ||XF||₂²≤C b² L_F² β log(2+β). For a direction spread over order L⁴ links, b=O(L⁻²); for marks with bounded L_F this directional penalty tends to zero on the logarithmic trajectory. This makes the earlier deterministic curvature obstruction nonoperative in **this one expected pairing** for these F and frozen-frame choices. It does not apply to arbitrary operators or modes with large physical normalization. The vector can be adapted to the frozen links, but cannot follow active-link curvature without introducing divergence and acceleration terms. It is not necessarily horizontal, and no supremum over configurations or over active adaptive vectors is controlled.

A separate periodic scalar fixture checked the completed-square identity on 18 smooth densities and weights with 4,096 quadrature points, maximum residual 4.09×10⁻¹⁴. The quotient derivative and physical measure bounds above are analytic.

**Decision:** the averaged test does not certify a lower curvature operator bound or any correlation decay. For a physical response the crucial missing step is an inequality that controls the induced evolution of curvature packets, including frame adaptation, without replacing genuine interacting modes by fixed or frozen generators. Another possible path is to bypass this Hessian family and address the blocked quotient observable directly.