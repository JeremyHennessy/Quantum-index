# The compact Wilson cubic carries an exterior hexagon through simultaneous three-link elimination

December 8 UTC · C/D1. After the [exact one-link staple-axis elimination](2026-12-08-compact-wilson-cubic-one-link-staple-axis.md), test whether the remaining component was an artifact of leaving the other two corner edges frozen. In the actual four-dimensional Wilson law the ordered cubic has, up to quartic error, an **explicit boundary-loop factor** held fixed by eliminating all three links. A coherent compact exterior preserves a nonzero leading conditional mean and variance even under joint, coupled elimination. This identifies the testable exterior quantity rather than removing it.

## Exact exterior loop and sign

Use the previous ordered corner with w=x+e_i. Let the active links W₁,W₂,W₃ emanate from w in directions −i,−j,+k. For ordered directions l,m let b_lm be the *exterior* two-step path from the end of W_l to the end of W_m round their square via its opposite vertex. The plaquette rooted at w is P_lm=W_l b_lm W_m^{-1}; it is not a free exterior input. Rotating the three original quaternions to w gives
```
A=P_31,  B=P_12,  C=B P_32 B^{-1}.
```
For example the first square at w traverses +k then −i, the second goes −i then −j, and the previous transported third square is the +k then −j square conjugated by B. This retains the original sign of −2 det(Im A,Im B,Im C). Since P_32=P_23^{-1}, cancellation of active paths in the ordered product gives the exact identity
```
H=A C^{-1} B = P_31 P_12 P_23
  = W₃ H_ext W₃^{-1},    H_ext=b_31 b_12 b_23.
```
H_ext is one six-edge closed boundary loop anchored at the end of W₃. It is independent of the three removed raw links, up to the displayed transport to w. This is compact path algebra related to the usual [lattice plaquette closure](https://arxiv.org/abs/hep-lat/0508003), not an ordinary vector-sum Bianchi identity.

Write a=Im A,b=Im B,c=Im C. Expanding the three factors in A C^{-1}B around 1 (using C^{-1}−1 whose imaginary part is −c), Im H=a+b−c plus terms bounded by a constant times the sum of products of two of the three chords. Dotting with a×b kills the first two terms exactly. Thus for the signed ordered contribution D_ord,
```
D_ord=−2 det(a,b,c)
     = 2 [Ad(W₃^{-1})(a×b)] · Im H_ext + O((|A−1|+|B−1|+|C−1|)^4).
```
This chord bound is global, including exceptional fields (chords at most two). By the actual original-law marked moments, the error is O_p(β^(-2)). Given the exterior ℋ of all three active links, at thermal scaling this gives the source-weighted identity
```
E[β^(3/2)D_ord | ℋ]
  = 2(√β Im H_ext) · E[Ad(W₃^{-1})((√β a)×(√β b)) | ℋ]
    + O_(L^p)(β^(-1/2)).
```
In particular, on an exterior-measurable event on which √β|Im H_ext|≤δ, the ambient L^p norm of the restricted conditional mean is at most C_p(δ+β^(-1/2)); the conditional product is bounded by Jensen and the real-price moments. No smallness of the other retained links, independence or conditional supremum bound is needed here. The scalar dot transforms gauge invariantly at the exterior basepoint. The previously paid quartic error between D_ord and the corresponding operator commutator contribution obeys the same thermal remainder bound. There is no claim that a typical H_ext is o(β^(-1/2)).

## Jointly fluctuating compact coherent test

Use a large enough periodic lattice with deterministic exterior inherited from constant links exp(t e_i), exp(t e_j), exp(t e_k) along mutually orthogonal colors e₁,e₂,e₃, and identity in direction four. Take t=γβ^(-1/4) for fixed γ≥0, and condition on this exterior only; the three active edges are jointly integrated under the true Wilson conditional law. Each edge touches six squares, with one common square for each pair and no square touching all three. This leaves four single-edge squares per edge and three shared squares. The exact action on these variable edges is a sum of twelve single staple prices 1−Re(W_l a_lr) and three pair prices 1−Re(W_l b_lm W_m^{-1}). Their flat Hessian in left log coordinates is (7I₃−11^t)⊗I₃, with eigenvalues 4 on the common mode and 7 on either contrast (per color). Here 11^t is the all-ones matrix on the three edges, not a multiple of the identity.

Center the active links at their coherent values W_l^t and put W_l=exp(ξ_l/√β)W_l^t. The exact first action derivatives at that configuration are O_γ(β^(-3/4)) from the [constant compact force](2026-12-08-compact-wilson-directional-gradient-split.md); the scaled linear term is O_γ(β^(-1/4)|ξ|). The Hessian differs from its flat value by O_γ(β^(-1/4)) by smoothness of the finite compact products. Third derivatives of the fixed finite product of group paths are bounded on the entire principal chart. Global domination follows already from the singleton terms: at the coherent base each single-face chord is O_γ(β^(-1/2)), so the single-face sum bounds cΣ_l|W_l−W_l^t|²−C_γ/β. The full base cost is O_γ(β^(-1)). In principal scaled logs the density relative to its base exponential is therefore bounded by C_γ exp(−c|ξ|²) up to the bounded Haar Jacobian, and its integral has a positive lower bound from the unit cap. The same bound and the Taylor approximation give convergence in all fixed polynomially weighted moments to the centered Gaussian with covariance (7I₃−11^t)^(-1)⊗I₃. More explicitly, compare exponents using |e^(−v)−e^(−u)|≤|v−u|(e^(−v)+e^(−u)); the exponent difference is O_γ(β^(-1/4)(1+|ξ|³)), and the Haar and omitted Gaussian tail costs are smaller. Thus this is a coupled compact conditional limit, not three independent heat baths.

For the scaled three input curvatures the limiting means are
```
a_* = −2γ² e₂, b_* = 2γ² e₃, c_* = 2γ² e₁.
```
The corresponding noises are X=ξ₃−ξ₁, Y=ξ₁−ξ₂ and X+Y, since the last square is P_32 and the root conjugation converges to identity. These expansions hold in every fixed power by the same domination and compact product Taylor bound. Each color has Var X=Var Y=2/7 and Cov(X,Y)=−1/7. Put K=c_*−a_*−b_*=2γ²(e₁+e₂−e₃); in particular K is the negative of the linearized scaled transported exterior hexagon curvature. The entire limiting scaled signed determinant is
```
−2 det(a_*+X,b_*+Y,K).
```
Both the pure cubic noise and the mixed terms with one surviving forced vector in its Taylor expectation have disappeared, by the exact contrast relation and isotropic color contraction. The mean is +16γ⁶. The linear and centered quadratic noise terms have zero mutual covariance. Before the exterior factor −2, the linear variance is 96γ⁸/7 from contracting b_*×K and K×a_*; the quadratic variance is 2[(2/7)²−(1/7)²]|K|²=72γ⁴/49. Thus the full limiting conditional variance is 384γ⁸/7+288γ⁴/49. At the literally flat exterior γ=0 both limits vanish; at γ=1 they are 16 and 2976/49. This falsifies a mechanism that joint finite-corner integration alone cancels the leading channel for every small exterior. It does **not** bound the occurrence of this coherent family in the actual exterior law, the covariance between distant boundary loops, or any physical stress response.

## Next necessary estimate

The one- and three-link mechanisms now leave a common obstruction: exact local elimination preserves a genuine exterior field. Further finite-corner enlargements without a model-specific long-distance suppression or a literal renormalized source cancellation will not close D1. The complete native stress coefficients, physical amplification, the inverse moment and mass gap remain open. The exact projected exterior mark may be useful if its signed overlap with the exterior hexagon can be controlled under the original ambient law, not by conditioning it away.

Verification: complete local incidence enumeration (12 singleton, 3 shared), 2,048 compact path/hexagon and quartic checks, 4,374 Gaussian cubature nodes on six independent coordinates, five coherent-scale checks. Exact path, Laplace and moment arguments above, not an ambient numerical experiment or separate mathematical referee review.
