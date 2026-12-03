# The trace-Jacobian part reduces to deterministic low-mode response matrices

**Scope:** one more term of the attached direct second-order coefficient in the actual compact planar expansion. This extends the [two previous width estimates](./2026-12-01-attached-geometric-width-bounds.md), not a combined bound or a four-dimensional estimate.

Retain the notation R(x,y,ξ), J=∂_y R at fixed x and centered conditional increment noise ξ, and W=e(Z)e(Z′)/ρ²−1 for the lowest standardized mode pair. The Jacobian J is linear in all Gaussian coordinates. Resolve it as J=J₀+Σ_a (Z_a A_a+Z′_a B_a), with J₀ independent of the lowest pair. A_a and B_a are deterministic matrices on the face-color output coordinates and may be nonsymmetric. Because W has only Wick degrees two and four and this trace is quadratic, the entire expectation is

    E[W tr(J²)] = (4/(3ρ)) Σ_a tr[(A_a+ρ B_a)(ρ A_a+B_a)].

In fact the degree-two part of W is (2/(3ρ))Σ_a :Z_a Z′_a:. Apply its two exposed legs to the two matrices in the trace. The spectator constant and one-hit terms vanish. Verified all contractions independently on 128 synthetic nonsymmetric matrix fixtures, max numerical residual 1.43×10⁻¹⁴. This is not tr(J*J), and there is no fixed sign.

## A better long-path derivative bound on the rectangle

At fixed x and ξ, a local derivative y↦ζ has matrix D*L^(-1), with squared Hilbert–Schmidt norm tr L^(-1)=O(b² log(2+b)) (Dirichlet face sine basis); local y derivatives themselves have HS norm O(b). The long base chords in R depend only on x so have zero y derivative. The long regauging field has y derivative P_tree D*L^(-1), where P_tree sums the temporal increment Lie vectors along the comb-root path to each face basepoint. A generic operator-norm estimate would cost O(b^(5/2)) in HS for this matrix. With the actual comb one gets O(b²).

For normalized sine mode φ_(k,l), the D* values on horizontal edges are differences in the vertical direction. Summing them along the horizontal path gives at most C l/(kb): the vertical factor differs by at most Cl/b, the normalized sine has prefactor O(1/b), and each horizontal partial sine sum is O(b/k) by the geometric series. The boundary vertical path has bound C k/(lb) since its first horizontal sine is O(k/b) and its vertical partial sums are O(b/l). Consequently ||P_tree D*φ_(k,l)||² ≤ C[(k/l)²+(l/k)²] after summing all face roots. Using λ_(k,l)≥c(k²+l²)/b²,

    ||P_tree D*L^(-1)||_HS² ≤ C b⁴ Σ_(k,l≥1)
                  [(k/l)²+(l/k)²]/(k²+l²)² ≤ C′ b⁴,

because each ratio summand is bounded by 1/(k²l²). Both boundaries use the same zero-extended sine convention. Checked the path-amplitude formula on 5,107 mode/root fixtures as a diagnostic.

## Consequence for the attached trace

Each R term is a cross of local fields or a long and a local field. In J, one factor is differentiated in y, leaving one linear factor that can receive a mode-one insertion. For a symmetric insertion or the difference insertion scaled by 1−ρ, a long field contributes at most C b^(-1/2) and a local one at most C b^(-3/2), by the prior slot bounds. Thus for each color

    ||A_a+B_a||_HS + (1−ρ)||A_a−B_a||_HS
         ≤ C (b^(-1/2)·b sqrt(log(2+b)) + b^(-3/2)·b²)
         ≤ C′ sqrt(b log(2+b)).

Terms with two local factors and terms differentiating a base chord are smaller or zero. Express the two matrices in the trace formula as symmetric and weighted difference combinations, and bound trace products by the HS norms. This gives

    |E[W tr((J_y R)²)]| ≤ C b log(2+b).

All masks and operators here are the actual first Lie variation with conditional noise retained; no worst-case bound on a particular unscaled Jacobian is used.

The connected mixed piece Q·(J_yR)R and the direct cubic drift S still need control, as does their cancellation against the attached virtual term. This result improves one explicit piece of that bookkeeping, not the complete coefficient, joint-width compact remainder or continuum mass-gap problem.