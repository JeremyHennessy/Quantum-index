# Exact spatial-quartic contribution to the first neutral Wilson doublet

December 6, 2026 UTC · Track A/D1 · base 5e6bcc8dfcc2bebdd6ff5440c1005a1505eb7947. The [parity estimate](2026-12-06-compact-crossing-parity-virtual-splitting.md) puts the first possible compact splitting at second order in t=β^(-1/2). Here the **actual direct spatial Wilson contribution** to that coefficient is computed, with a nonzero limiting off-diagonal element. This is a coefficient of a declared part of the original transfer, not a computation of its full effective doublet.

## Isolate the direct spatial term

Use the same four-face rooted row, with (w=(1,λ,λ,1)), common Gauss projection and scaled endpoint coordinates x. At each fixed λ>0 the half-multiplier is exp(−w_i βh/2). Since βh(exp(x_i/√β))=|x_i|²/2−t²|x_i|⁴/24+O(t⁴|x_i|⁶), its order-t² correction is multiplication by Q(x)=Σ_i w_i |x_i|⁴/48. Relative to the Gaussian-vacuum-normalized transfer B the magnetic piece is Q B+B Q, so on the Gaussian rank-two cluster with eigenvalue z₀ its block is 2z₀ P Q P. The Gaussian norm convention is sufficient: dividing by the actual vacuum eigenvalue adds only a scalar at this order inside the cluster. The coefficient can equivalently be isolated by leaving the Gaussian kinetic kernel fixed and differentiating the exact spatial endpoint weights with respect to t² at zero. This fixes the partition of the coefficient without equating it to the actual effective splitting. For fixed λ this differentiation is justified on the weighted Gaussian chart by Taylor remainder dominated under the magnetic envelope and by principal chart tails. The λ↓0 calculation below concerns this isolated coefficient, not a fourth-order joint expansion of the full compact operator.

## Evaluate the physical singlet doublet

Let A† and B† denote the two three-color creation vectors of the soft (even/odd reflection) oscillator modes. The two singlets at occupations (2,2), before normalization, can be written in Bargmann coordinates x,y as

    S=(x·x)(y·y),       T=3(x·y)²−(x·x)(y·y).

Bargmann monomial norms squared are multi-index factorials. Hence ||S||²=36, ||T||²=180 and their overlap is zero. The basis is fixed by the intermediate SO(3) spins zero and two; the sign convention for T is as displayed.

Write the point coordinate at face i as p_i X+q_i Y+high terms, componentwise, where X=A+A† and Y=B+B†, and p_i,q_i real. Compressing any term with high-mode operators onto the high vacuum gives either zero, a constant, or an at-most-quadratic soft operator; the latter is scalar on the fixed (2,2) sector. Terms with odd total degree in either X or Y cannot preserve these occupations. The nonscalar part of |x_i|⁴ is thus the nonscalar part of

    p_i⁴ |X|⁴ + q_i⁴ |Y|⁴
       + p_i²q_i² [2|X|²|Y|²+4(X·Y)²].

In the displayed orthonormal basis, |X|⁴ and |Y|⁴ each have diagonal (75,63), with zero off-diagonal by the single-vector spin. The |X|²|Y|² term compresses to 49I. The matrix of (X·Y)² is

    [49/3       16√5/3]
    [16√5/3     77/3  ].

The off-diagonal value also follows directly from acting on the single-color scalar state Σ A_i†²|0〉/√6: the number-preserving part of X_iX_j is δ_ij+A_i†A_j+A_j†A_i, with the traceless pair-creation coefficient 4/√6. Contract the two traceless tensors; the squared Hilbert norm of the rank-five traceless symmetric identity is 5, and two bosonic pair norms supply a factor 2. This yields (16/6)·2√5=16√5/3. The remaining matrix data are calculated by exact differentiation and checked in the accompanying fixture.

Accordingly the direct spatial coefficient, divided by z₀, has off-diagonal
[
    (8√5/9) Σ_i w_i p_i²q_i²
]
and diagonal difference (S minus T)
[
    (1/24) Σ_i w_i [12(p_i⁴+q_i⁴)−(112/3)p_i²q_i²].
]
These expressions are invariant under changing signs of either real normal-mode eigenvector.

## Weak-face limit and the unpaid cancellation

For the two middle weak faces, write a=√11/2, b=√19/2; then p_i²=a/(4√λ)(1+O(λ)), q_i²=b/(4√λ)(1+O(λ)). Indeed a whitened mode has variance v(z)=√(z/(z+4)), the weak coordinate contributes a factor 1/λ to bare variance, and the two spatial reflection components have squared magnitude 1/2 at a given weak face in the limit. At either strong face these squared coefficients are O(λ^(3/2)), from the extra squared mode ratio λ/(4−z)². The two direct entries therefore approach

    offdiag / z₀ → √5 ab/9 = 0.8979572153…,
    diag difference / z₀ → (a²+b²)/16 − 7ab/36.

In particular the magnetic part is neither scalar nor diagonal in the pair-spin basis. This is an actual contribution at physical neutral occupancies; it is not the actual coefficient of the logarithmic transfer until the direct kinetic/Haar chart terms and the odd virtual Schur term are added (then the log multiplies the total perturbation by −1/z₀). The latter operators are not known to have this entry's sign, and no positivity or level repulsion is assumed. As a check on the inference, an opposite direct even perturbation cancels the displayed nonscalar block exactly in a finite-matrix comparator without contradicting the earlier parity estimates. Maxwell, hidden near-zero weight and other gapless controls remain unaltered. No source-to-detuning estimate, inverse fifth, or four-dimensional gap follows.

[Verification](verify-compact-crossing-doublet-magnetic-quartic.mjs): integer Fock monomial arithmetic for norms, complete mixed matrix and diagonal tests, plus six finite-λ Jacobi evaluations. At λ=10^(-7) the isolated off-diagonal divided by z₀ is about 0.8979571143. These are reproducible algebraic/numerical checks, not direct compact simulation or external review. Next compute the direct temporal/link-density and Haar coefficient on this same doublet, then add the virtual term before assigning any splitting.
