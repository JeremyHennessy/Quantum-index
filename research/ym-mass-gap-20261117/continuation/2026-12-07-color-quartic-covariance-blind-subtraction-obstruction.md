# Uniform quadratic subtraction fails for nonzero color-invariant quartic probes

December 7, 2026 UTC · Track A C/D1 · base `ecad30060a5b49924187706d2e5039a979f04484`. This is a conditional-Gaussian obstruction, not a Wilson spectral estimate. It strengthens the fixed-pair [commutator calculation](2026-12-01-commutator-wick-determinant-control.md): no choice of nonzero local color-invariant quartic polynomial and fixed quadratic subtraction removes the second Gaussian chaos uniformly over an open set of color-isotropic covariance matrices. Cancellation at a single free covariance remains possible.

## Setup and exact contraction

Let xₐ ∈ ℝᵈ for 1 ≤ a ≤ n, d ≥ 2, with centered joint Gaussian covariance `E[x_a^i x_b^j]=C_ab δ_ij`, with `C>0`. Use the Frobenius inner product, including both ordered entries of an off-diagonal pair. Write the homogeneous probe as
```
Q_T = Σ_abcd T_ab,cd (x_a·x_b)(x_c·x_d)
T_ab,cd = T_ba,cd = T_ab,dc = T_cd,ab.
```
For SU(2) adjoint colors take d=3. The color-invariant quartic tensors here include the entire scalar class: at degree four the color invariants are contractions by two Kronecker deltas (a single three-index ε cannot contract the fourth index). Define (S) as full index symmetrization of (T), so (3ST_{ab,cd}=T_{ab,cd}+T_{ac,bd}+T_{ad,bc}). Direct pairing of the four Gaussian slots gives
```
E_C Q_T = <C,A_T C>,
A_T = d(d−1) T + 3d ST .
```
This follows as the double within-dot pairing contributes (d^2), and each across-dot pairing contributes (d). Full symmetrization is an orthogonal projection on this tensor space. The map (T↦A_T) has eigenvalues (d(d+2)) on fully symmetric tensors and (d(d-1)) on their orthogonal complement, and is invertible. In particular this also proves that a nonzero tensor of the stated symmetry cannot represent the zero polynomial: if it did, its expectation would vanish on all positive matrices, forcing (A_T=0).

The second chaos of (Q_T) has the form (Σ B_{ab}(x_a·x_b-d C_{ab})). Its matrix is
```
B_C = (2/d) A_T C .
```
For an independent derivation, infinitesimally change the covariance by (D). The density derivative at (C) is the centered quadratic score with coefficient (C^{-1}DC^{-1}/2); its pairing with the second chaos is (d tr(B_C D)) by the two cross pairings. Orthogonality removes the other chaos degrees. The derivative of the exact expectation above equals (2 tr((A_T C)D)). This fixes the coefficient in every symmetric direction.

## A quantitative test for covariance-blind subtraction

Subtract any fixed color-invariant quadratic with coefficient (L), and any constants, which may even depend on (C). Suppose (C_0) is positive definite and (0<ε<λ_min(C_0)). For each symmetric Frobenius basis element (D_r), both (C_0 ± ε D_r) are positive. Write (m=n(n+1)/2). At one of these (2m) covariances,
```
||B_C−L||_F ≥ 2 ε (d−1) ||T||_F / sqrt(m).
```
Indeed the two coefficients for a direction differ by (4ε A_T D_r/d); half their distance lower bounds the worse error. The maximum of the direction norms is at least (||A_T||_F/sqrt m), and the projection formula gives (||A_T||_F≥d(d-1)||T||_F). The second-chaos squared (L^2) norm is (2d ||C^{1/2}(B_C-L)C^{1/2}||_F^2); the coefficient lower bound thus gives a strictly positive variance bound when multiplied in square by (2d(λ_min(C_0)-ε)^2).

The converse for a specified covariance family is precise: one fixed (L) cancels throughout if and only if the linear span of its covariance differences lies in the kernel of (A_T) as an operator on symmetric matrices. The positive eigenvalues above refer to the map *between tensors*; they do not make every individual (A_T) an invertible matrix. For example, the two-vector compact commutator (1-operatorname{Re}[P,Q]=2|operatorname{Im}P	imesoperatorname{Im}Q|^2) has (B_C=4[[b,-c],[-c,a]]) for (C=[[a,c],[c,b]]), agreeing with the earlier calculation. Distinct positive covariance matrices for these two vectors never have the same (B_C). In contrast, trajectories that vary only an unused component permit exact fixed subtraction at the active covariance.

## Meaning for the interacting target

The exact quaternion commutator's leading thermal-scale coefficient is a genuine quartic under the local chart, but exterior-dependent transported Gaussian diagrams need not have a fixed covariance. Removing a quadratic at one flat reference or formally Wick ordering a positive commutator square therefore does not, by algebra alone, remove all quadratic neutral channels in the retained exterior. A covariance-adapted subtraction is itself an exterior-dependent observable: its separated overlap must be charged, not put into a contact term by notation. The result supplies a kill test for covariance-blind quartic cancellation and a precise kernel test on the **actual** covariance image. It does not establish that the native source equals such a quartic, that actual Wilson exteriors explore the displayed positive neighborhood, that local Gaussian modes are physical soft states, or that the remaining quadratic has nonzero separated overlap. It neither pays the inverse moment nor establishes a mass gap. The two consecutive ansatz failures (generic local primitive and covariance-blind Gaussian subtraction) justify moving to exact compact-law source contractions rather than proposing another free-field cancellation. Exact coefficient and derivative checks are in the accompanying script; they support, not replace, the analytic argument.
