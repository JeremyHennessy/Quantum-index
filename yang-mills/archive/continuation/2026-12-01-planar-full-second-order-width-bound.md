# Complete the uniform width bound for the planar second-order coefficient

**Scope:** the q²=1/β coefficient of the actual compact planar patch transfer log ratio at each fixed b. The coefficient is bounded uniformly across widths, but the higher perturbation remainder and the joint source weights are not addressed here. This closes the drift piece left by the [combined diffusion bound](./2026-12-01-combined-attached-diffusion-bound.md).

## Regroup the exact compact word before expanding

In comb gauge the right old chord is A_R=exp(q x_p) A_L, with A_L a product along the same row. Let G be the actual new tree gauge at the basepoint. With local raw temporal increments ζ, the exact regauged next face is

    G exp(qζ_b) exp(q x_p)
       [A_L exp(qζ_r) exp(−qζ_t) exp(−qζ_l) A_L⁻¹] G⁻¹.

The bracket is the product of three separately conjugated exponentials. Both A_L and G are path products of O(b) exponentials: input face vectors for one and tree increments for the other. For a path P, log P=q a+q² m+O(q³) with a=Σ z_i and m=Σ_(i<j) z_i×z_j. Hence

    Ad_P z = z+2q a×z+q²[2m×z+2a×(a×z)]+O(q³).

Apply this to the three inner increments, expand the resulting fixed five-factor product through cubic order in its log, then apply the outer G adjoint. In the q² coefficient S_p of the *scaled* output log this gives finitely many stencil types: three local factors, one long linear and two local, two long linear and one local, or one quadratic path area m and one local. The outer first variation acts on the inner quadratic displacement, which had at most one long linear factor. No pure triple-long term occurs, and no third-order path area is needed. This is exact jet order bookkeeping, not smallness of an O(b)-length word at finite q. Independently checked the reordered group product on 432 arbitrary noncommuting fixtures, maximum component discrepancy 2.34×10⁻¹⁵.

## Bound the needed Wick hits

Work in the Gaussian ground-tilted two-time law including the full raw increments. Each local field collection has scalar-color covariance operator O(1), while a path sum has L² norm O(sqrt b). For the path area, a cross component uses two independent Gaussian colors and an ordered-pair triangular matrix with squared HS norm O(b²). The covariance trace bound therefore gives ||m||₂=O(b), even with correlations between distinct path positions. Fixed-degree Gaussian moment bounds extend these to any fixed finite p.

A Wick hit by one component of the standardized lowest input or output Z,Z′ is a derivative with covariances of that component as shifts. Such shifts are O(b^(-3/2)) on a local face or increment; for increments the factor 1−ρ in the two-time covariance is essential. A path sum then shifts by O(b^(-1/2)). For one hit on its area, the coefficients of the remaining random local path entries are at most O(b^(-1/2)) (partial sums of at most b shifts). There are O(b) such entries, whose covariance operator is bounded, so its L² norm is O(1). Two hits on the area give O(b⁻¹) by the absolute pair count. Consequently for each S_p the uniform fixed-Lᵖ sizes with zero, one, two and three Wick hits are respectively

    O(b), O(1), O(b^(-1)), O(b^(-5/2)).

For instance two long fields plus one local give third-hit product b^(-1/2)·b^(-1/2)·b^(-3/2), and one area plus one local has the same bound. These hits are actual Gaussian covariances, not arbitrary difference-slot shifts.

## Attach the mode-one subtraction and finish the coefficient bound

The direct drift term is E[S·(∇_y W−Q_g W)] by the earlier [output formula](./2026-12-01-even-kernel-second-variation.md). Here Q_g=−∇log(M_0ψ_G) has per-face L² norm O(1) and a Wick hit of size O(b^(-1/2)). The normalized W has only degrees two and four with bounded coefficients. Four hits all must land three on S_p and one on Q_g. Two hits can either hit S twice or hit each factor once. The resulting per-face magnitude is O(b⁻³+b⁻¹+b^(-1/2)). In ∇_(y_p)W an ordinary derivative lowers degree to one or three, with prefactor |φ(p)|/sqrt(s)=O(b^(-1/2)). Its pairing with S_p is at most O(b^(-1/2)) per face. Summing b² faces, the attached drift contribution is therefore O(b^(3/2)).

Combining with exact Haar cancellation, the [O(b⁻¹) potential and heat terms](./2026-12-01-direct-variation-square-and-local-terms.md), O(b²) complete diffusion and [O(b³) attached virtual contribution](./2026-12-01-even-kernel-second-variation.md), the full fixed-b second-order excited/vacuum log-ratio coefficient has magnitude ≤C b³. The disconnected vacuum terms are already removed. Thus its contribution β⁻¹ times this coefficient is smaller than the Gaussian lattice-step rate of order 1/b if b⁴/β→0. This **does not** establish that joint regime for the actual spectrum: the higher-order uniform remainder still has its own b-dependence. Nor does an eigenvalue alone supply the source's normalized positive-time spectral weight. The next batch must demonstrate those two controls or state which fails; no fixed physical width or four-dimensional conclusion follows.