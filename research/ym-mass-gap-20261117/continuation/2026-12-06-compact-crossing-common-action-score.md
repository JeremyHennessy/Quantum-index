# The common Wilson action score is dark to second order in the split neutral doublet

December 6, 2026 UTC · Track A/D1 · base `01263b09e9298d362c4a50e64c9055c301d96569`. The actual [four-face compact split](2026-12-06-compact-crossing-complete-doublet-splitting.md) does **not** produce an order-β⁻¹ transition under uniform differentiation of the very same Wilson action. At each sufficiently small fixed λ the normalized off-diagonal score is O_λ(β⁻²), so its positive Bohr weight is O_λ(β⁻⁴) at the nonzero frequency Θ_λ(β⁻¹). That upper bound does **not** pay the inverse fifth. This is a signed action insertion, not an identification of the native four-dimensional stress trace.

## The actual insertion and changing Gaussian chart

Use the rooted transfer T_β in the fixed Haar Hilbert space at temporal coefficient β and spatial coefficients β(1,λ,λ,1), with these ratios fixed under differentiation. Divide the transfer by its Gaussian-chart scalar normalizer or its true largest eigenvalue; its derivative contributes only a scalar on the normalized same-cluster score and vanishes between different eigenstates. The genuine uniform signed action derivative is β∂_β T_β derived under the compact link integrals, with both magnetic endpoints and the full conditional kinetic word differentiated. For normalized orthogonal eigenvectors i,j, its midpoint score is

    M_ij = (z_i z_j)^(-1/2) ⟨u_i, (β∂_β T_β) u_j⟩.

For the local chart let t=β⁻½, x be the logarithms divided by t, and let U_t identify the local compact space with flat Lebesgue measure: on a smooth chart f, U_t f(x)=t^(d/2) j(tx)^(1/2) f(tx), with d=12 and j the product rooted Haar Jacobian. The exact infinitesimal dilation in these coordinates is D=x·∇+d/2, skew symmetric on compactly supported smooth functions. Thus (∂_{log β}U)U* = −D/2 on the localized chart, and for A(t)=U_t T_β U_t* the physical derivative is

    U_t (β ∂_β T_β) U_t* = −(t/2) A'(t) + [D,A(t)]/2

up to the irrelevant scalar normalization and chart tails. This commutator is necessary: differentiating A(t) alone is not differentiation in the physical Haar space.

For fixed λ the stated tails, as well as their differentiated versions, are flat in t. To justify using the relation on the actual cluster, insert a fixed smooth radial angle cutoff, equal to one on a smaller ball, on both endpoints before taking the chart. Outside it the magnetic factors gain exp(−c_λ/t²); normalized kinetic factors and one derivative have at most polynomial t losses on the original compact space. All local derivatives needed below are finite-order. On the smaller scaled cap R=M√log(1/t) the analytic rooted product and Haar factors can be expanded to any fixed order as in the previous fixed-λ argument (each t-derivative or D costs at most a fixed polynomial in the endpoint and tree logs). Cap enlargement makes the excluded Gaussian envelope superpolynomial to any prescribed finite order; on the cap the Taylor remainder times any fixed log power can be paid by expanding an additional order. This gives asymptotic power expansions with differentiated remainder for A and DA in operator norm (or the same Gaussian integrable Schur bounds); derivatives of cutoff terms also have the tail bounds. The chart truncation perturbs this fixed isolated cluster by superpolynomially small amounts even after dividing by the Θ_λ(t²) split. This argument is not uniform as λ tends to zero. Negative t is a formal parity extension of the same expansion: simultaneous inversion J sends the coefficient of order n to (−1)^n times itself; the endpoint and tree changes x→−x, g→−g in the exact compact formulas justify the assertion.

## Two independent cancellations

Let P be the Gaussian rank-two eigenspace and W(t) its canonical direct isometry onto the nearby two-dimensional cluster (e.g. P_cP(PP_cP)^(-1/2)). Riesz expansion on the external fixed-λ contour gives W and its derivatives, also in the graph norm of D by the above DA expansion and the positive lower bound on cluster eigenvalues. Write

    W = P + t W₁ + t² W₂ + …,
    W* A W = z₀ I + t² K₂ + t⁴ K₄ + … .

P is even, W₁ is odd, W₂ is even, and P W₂=−W₁*W₁/2 by the positive compression condition on W. Accordingly W*W'=O(t³): the order-one-in-t coefficient W₁*W₁+2PW₂ cancels, and parity removes even powers. The certified nonzero off-diagonal in K₂ gives distinct eigenvalues k_i,k_j. In its real eigenbasis, the eigenvectors of the exact compressed transfer consequently rotate only by O(t²) with derivative O(t); differentiability follows by diagonalizing (W*AW−z₀I)/t² on its now separated finite pair with the differentiated expansion. For the moving actual eigenvectors x_i=Wv_i this gives ⟨x_i,x'_j⟩=O(t).

Separately P D P=0. The uniform Gaussian dilation in each of the normal coordinates is a sum of two-quantum creation and annihilation terms, and hence has no matrix elements at equal fixed occupations. Equivalently integration by parts gives no matrix within this pair. Since D is parity even, W*DW starts at order t². Both observations are needed: parity alone would not kill a nonzero P D P.

Differentiate the eigenvector equation in the chart. Between distinct eigenvectors the exact insertion reduces to

    M_ij = (z_j−z_i)/(2√(z_i z_j)) (−t ⟨x_i,x'_j⟩ + ⟨x_i,D x_j⟩),

up to flat tails. Each bracket is O_λ(t²); z_j−z_i=Θ_λ(t²). This proves the score bound. More precisely, in the K₂ eigenbasis the order-t⁴ coefficient is

    [−(K₄)_ij + (k_j−k_i) (D_eff,2)_ij/2] / z₀ ,
    D_eff,2 = P D W₂ + W₂* D P + W₁* D W₁.

The displayed D_eff,2 is viewed as a matrix on P, with real choice of oriented eigenvectors. Neither this coefficient's cancellation nor its nonvanishing follows from K₂. This extraction does not require fourth-order asymptotics uniform at a joint λ(β).

## Weight and negative control

On the original period, the paired Boltzmann factor divided by the full vacuum-normalized partition is ≤1 for the selected pair, so its positive score weight is O_λ(t⁸). At fixed λ the unscaled lattice frequency and the earlier √λ-rescaled frequency are both Θ_λ(t²), and this one-pair bound only gives O_λ(t⁻²) for inverse fifth. If the fourth-order coefficient is nonzero and the pair retains thermal occupancy, inverse-fifth divergence is compatible with the cancellation. A more accurate score or a justified change of order of limits would be needed. This does not compute an inverse moment of the physically normalized native source.

[Exact jet checks](verify-compact-crossing-common-action-score.mjs) differentiate real parity-symmetric finite models with an exterior odd pair and an even spectator, and separately apply the connection/commutator identity to compare coefficients: 735 cases of fourth-order suppression, 675 with actual nonzero fourth-order coefficient, and 735 controls in which nonzero projected dilation restores a second-order score. The fixtures exercise the mechanism, not the Wilson fourth coefficient. A parameter-independent eigenspace may give zero score even in a gapless comparator, and neither hidden states nor the Maxwell/log-soft controls are ruled out. The next decisive scope is an actual independent spatial profile or kinetically balanced signed source carrying the real native stencil; mere common-coupling cancellation cannot identify or pay the low-energy physical measure.
