# Nonuniform cube magnetic angles and a degenerate singlet packet limit

2026-12-02 UTC. This tests whether the actual thermal singlet magnetic interactions could supply a local energy floor. The leading magnetic face operator at a smooth profile has an exact signed rotation symbol. The calculated quadratic energy has no positive floor, but its null directions are not uniformly flat to higher order. These are regulator results, not a continuum spectral estimate.

## Exact angular symbol at frozen positive dimension ratios

Use the [actual cube spin-network geometry and one common Bargmann phase convention](2026-12-02-actual-cube-thermal-gauss-magnetic-sign-cycle.md). At a face vertex let its two positive dimension ratios be n,m and the spectator o; the trivalent half-differences a,b,c and half-sum J are as in the [previous packet calculation](2026-12-02-actual-cube-thermal-spin-coherent-magnetic-witness.md). Require strict triangle inequalities. The identity aJ+bc=nm normalizes the leading four local factors to cosθ/√2 for equal steps and the two signed values ±sinθ/√2 for unequal steps, where θ=atan sqrt(bc/(aJ)). This is the large common-degree limit at any fixed interior ratios, not an expansion about a flat field.

In cyclic face order these factors are real 2-by-2 rotations, divided by √2. Transposing the sorted entrance/exit order reverses θ, and a spectator in the middle slot reverses θ with an additional overall minus sign. The latter follows from the old/new Bargmann permutation phases, not from independent face rephasings. There are an even number of middle spectators on each actual cube face. Combining the four singlet normalizations and the common factor +2, the leading signed row sum is

    sum_s c_p(s) = (1/2) Tr product_(v∈p) Rot(τ_pv θ_v)
                 = cos Φ_p,   Φ_p=Σ_v τ_pv θ_v,

where τ is + for sorted entrance/exit, minus for reversed, times minus if the spectator is in the middle slot. In a Fourier symbol, insert diag(exp(i ξ_e),exp(−i ξ_e)) at each edge in the same cyclic trace. This gives a real normalized trace of a product in SU(2), not a sum of positive local weights. Angles may be simultaneously negated by orientation conventions; this leaves the row cosines and the ensuing constraints unchanged.

## The entire quadratic packet problem has no floor

At uniformly large even q, θ=π/6 and the signs τ on each face sum to zero. Writing n=m=o=q to leading order, the differential of θ is √3/(6q)(2 δo−δn−δm). Define integer row L_p=Σ_(v∈p)τ_pv(2 e_o−e_n−e_m). In the exact edge ordering of the prior cube note the rows are

    (−2,2,0,0,0,−2,0,0,2,−2,0,2)
    (−2,0,0,2,0,−2,0,0,2,0,−2,2)
    (0,2,0,−2,0,0,0,0,0,−2,2,0)
    (0,−2,0,2,0,0,0,0,0,2,−2,0)
    (0,2,−2,−2,2,0,−2,2,0,0,0,0)
    (0,0,−2,0,2,0,−2,2,0,2,−2,0).

Let D=Σ_p Σ_s c_p(s) ssᵀ with homogeneous coefficients and full-vector face steps. Each face matrix is nonnegative as a Hessian of 1 minus the SU(2) trace symbol at its value-1 maximum. Exact finite sums give D Lᵀ=0. Row rank of L is 3 (the first, third and fifth rows are independent, and the remaining rows are their linear combinations). The principal minor of 2D with 0-based indices (0,1,2,3,4,5,6,8,9) has determinant 14580. Thus rank D=9, and the mismatch directions im(Lᵀ) are **exactly** ker D, not a smaller subspace within a nondegenerate kinetic form.

For fixed smooth compact packet envelope f on the Gauss parity lattice at u/√q, normalized in L² for the limit, the true finite-degree quadratic form converges:

    q ⟨ψ_q, Σ_p(1−W_p) ψ_q⟩
      → (1/2) ∫ (∇f)ᵀ D (∇f) + (1/24) ∫ |Lx|² |f(x)|².

Here coefficients in the **actual** midpoint stencil differ from the leading coefficients at midpoint dimensions by O(q^−2), rather than an unknown q^−1. The exact squared numerator is simply a_mid J_mid or b_mid c_mid; the geometric mean edge denominator is √(d_mid²−1/4) and changes the leading coefficient by relative O(q^−2). Opposite shifts have equal coefficient at the same midpoint, so first centered differences in their row sum cancel and the residual is O(q^−2). The row loss is therefore 1−cosΦ plus O(q^−2), giving the potential in the limit. In the symmetric difference contribution, Taylor difference of f across an individual shift gives the derivative term with coefficient 1/2. These identities can be checked directly from the symmetric stencil form; Riemann sums act on bounded fixed packets only.

On U=ker D and U⊥ the limiting energy acts as multiplication by |Lx_U|²/24 in U and ordinary diffusion only in U⊥. Choose a product of smooth normalized compact packets, squeeze on U and spread on U⊥. The infimum of the entire displayed limiting quadratic form is zero. This is not an order-of-limits leap: use each fixed packet first and then choose a slowly changing diagonal sequence of q. In particular, some thermal-label singlet packets make the expectation o(1/q), so an inference of an order-1/q magnetic floor from harmonic confinement would be wrong. This is collective shape propagation, not the uncoupled one-edge estimate.

## A surviving higher-order obstruction

The quadratic null does **not** make the frozen symbol exactly flat. For ξ=t times the first row of L and face 4 (0-based), direct signed counting gives exactly

    w_4(ξ)=(36 cos(2t)−4 cos(6t))/32,
    1−w_4(ξ)=6t^4+O(t^6).

In the very same three-dimensional null space the third row of L gives a different exact line along which all six symbols are identically 1 at homogeneous ratios. Thus a uniform quartic cost on the whole null space also cannot be assumed. A genuine β-scaled bound when q≈c√β needs order q^−2, not merely o(1/q); it requires controlling the higher phase and variable-coefficient magnetic terms together with kinetic weights. No physical transfer state or normalized stress trace has been controlled by the present packet argument.

[Fixture](2026-12-02-verify-cube-magnetic-angle-harmonic-obstruction.mjs) checks 480 nonuniform face-angle comparisons, exact integer kernel/minor data, and the quartic polynomial. Independent internal review checked the geometry, degree cutoff, signs, midpoint cancellation and quadratic limit. No priority claim, elastic Gaussian substitution for the compact interaction, or resolution of the first inverse moment. The surviving neutral dynamics must be estimated beyond the degenerate quadratic form.
