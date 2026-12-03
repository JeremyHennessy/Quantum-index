# A uniform factorial bound for linked Wilson coefficients and the compressed bare source

Track A. The [linked grade-four construction](2026-12-03-isotropic-plaquette-linked-cluster-at-all-fixed-orders.md) admits volume-independent coefficient-growth estimates. They give a Gevrey-1 bound (factorial, not exponential), and transfer to the **actual isotropic bare derivative source** in the same analytic basis. A counterexample identifies what this method alone cannot prove.

## A relative contour on the original transfer

Restrict to even total electric-label parity on a cubic spatial torus with periods at least five. Keep complex temporal b near zero, vacuum-normalized one-link ratios r_n(b), and complex independent spatial couplings s_p, with M_s=exp((1/2)Σ s_p F_p), ||F_p||≤1. Use the original T=M_s K_b M_s, not an operator obtained by perturbing the stress source. The grade-four kinetic eigenvalue ρ(b)=r₁(b)^4 is isolated from the vacuum eigenvalue 1 and all other grade≥6 entries for small complex b≠0, uniformly in volume. Indeed the normalized Bessel series gives |r_n(b)|≤C(|b|/2)^n/(n+1)! for n≥1 on a fixed disk (r₀=1), and a product over occupied links is bounded by (C'|b|)^r in total grade r. There is no even physical grade two for these graphs. Both ρ and the relative grade cutoff scale like b⁴, with the other-grade ratios O(b²) uniformly.

On the relative contour z=ρw, |w−1|=1/4, one has ||(z−K_b)^−1||≤C/|ρ| and ||z(z−K_b)^−1||≤C; on a fixed contour about 1 both are O(1). The exact factorization
```
z−T = M_s [(z−K_b)+z(M_s^(−2)−I)] M_s
```
gives the same resolvent estimates by Neumann for Σ|s_p| below a sufficiently small constant, independent of volume and b. The two Riesz projections stay O(Σ|s_p|) from the kinetic ones, the first spectral moment on the relative contour is O(|ρ|), and the vacuum eigenvalue Λ remains near 1. The scaled Riesz parameterization makes these projections holomorphic away from b=0, and the bounds extend the plaquette projection and the divided spectral moment through b=0. Relative rescaling is essential: a perturbation estimate based on the absolute grade-four spacing would lose the entire b disk.

Use **joint radial** Kato parallel transport from the analytic origin along t↦(t b,t s), starting from the fixed bare grade-four space. The projection derivative along the path is volume-uniform by Cauchy on a slightly enlarged ball; the linear transport and its inverse are therefore bounded uniformly. For real parameters the transport is unitary onto the moving cluster; use its analytic inverse in complex estimates. Let H_eff be the transferred physical cluster of A=T/Λ and G=H_eff/ρ. Then G is bounded and holomorphic on a constant complex b disk × spatial ℓ¹ ball, uniformly in the graph. The [component horizontality proof](2026-12-03-isotropic-plaquette-linked-cluster-at-all-fixed-orders.md) still applies: each component follows the same temporal path tb, and its vacuum factor cancels exactly. Thus a coefficient with spatial support S vanishes unless S with both anchors is link-connected.

## Factorial is a genuine limitation of this input

For spatial multi-index of total degree r, at most r marked variables occur. Use Cauchy on radii c/r in only those coordinates (the rest zero). The coefficient bound is C(C'r)^r≤C₀ C₁^r r!. For each row, connected support/anchor choices and possible positive multiplicities at fixed degree have exponential counts, by bounded lattice incidence and encoding each connected set by a spanning-tree walk. Cauchy in b on the fixed b disk adds only an exponential factor. It follows that the coefficients of G on the isotropic ray s_p=b are **Gevrey-1 uniformly in volume**: the norm of the coefficient of degree m is ≤C₀ C₁^m m!. This does not give a nonzero volume-uniform convergence radius or remainder bound.

The limitation is not just pessimistic algebra. In an abstract diagonal model assign to each anchor a fixed simple connected m-step path C_m, truncated at system size, and its entry Σ_m m!∏_(e∈C_m)s_e. It is uniformly bounded and holomorphic on an ℓ¹ ball because each summand is bounded by (Σ|s|)^m; every coefficient is supported on a connected path. Yet at uniform s its isotropic coefficients are exactly m!, with zero radius in the growing limit. This is a structural countermodel, not evidence of divergence for Wilson. Sharper connected geometry, simplex factorial cancellations or a different norm are needed.

## The actual bare-action source inherits the formal bound

Along s_p=b=t, let U be the joint radial parallel isometry onto the cluster. Since U*U'=0 on that cluster and A preserves it, H_eff'=U* A' U exactly. The true one-strip combined temporal and magnetic mark is B=T'/Λ; A'=B−(Λ'/Λ)A. Because H_eff=ρG, both normalization derivative terms are diagonal in the current transported eigenbasis. Thus for any two states with a positive physical difference in the cluster,
```
(U* B U)_ij = ρ (G')_ij .
```
This retains the actual combined signed bare coupling derivative; it is not the derivative of a kinetic prototype. The fixed-basis G' has the same uniform connected factorial coefficient bound, since differentiation adds only a factor m+1 which can be absorbed in C₁^m. This is a **formal source** estimate at small lattice coupling, not a uniform finite-b estimate, not control of the moving eigenbasis in physical refinement, and not the complete physically normalized local stress scalar. It does not close the stress moment.

Independent internal review checked the contours, joint transport, scalar normalizations, growth count, countermodel and differentiated source identity. The broader linked-cluster principle is prior art, as noted in the preceding work. No publication or originality claim.
