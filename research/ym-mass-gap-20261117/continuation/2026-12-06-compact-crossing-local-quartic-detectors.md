# Two local compact Wilson marks resolve the neutral doublet, with a bare inverse-fifth obstruction

December 6, 2026 UTC · Track A/D1 finite benchmark · base `0362cf95f1f0dff8308b5e05ead89922b206c0c8`. The [previously certified split](2026-12-06-compact-crossing-complete-doublet-splitting.md) is visible to bounded gauge-invariant spatial marks on the actual four-face rooted Wilson row, even though the [common coupling score](2026-12-06-compact-crossing-common-action-score.md) is dark at the leading split order. A fixed quartic mark already sees the pair, and a two-mark sum gives a bound independent of the rotation of its basis. One selected positive Bohr line has **bare mass Θ_λ(β⁻⁴)** at frequency **Θ_λ(β⁻¹)**. At any original fixed period N≥2 this makes its bare fifth inverse contribution grow at least as c_(λ,N) β. This is a selected bounded lattice observable, **not the native stress trace**, and does not decide the inverse moment in the four-dimensional construction.

## Actual compact operators and the weighted limit

Keep the actual rooted spatial face holonomies g_i, with the same common root and gauge projection as in the [compact chart](2026-12-06-joint-compact-crossing-block-bounds.md). Let f_i=Im(g_i)∈R³ (imaginary quaternion parts). Changing the gauge rotates all four f_i by the same adjoint rotation. For t=β⁻½ use the same fixed positive λ and real normal-mode coefficients as for the Gaussian transfer. If e_k is a Euclidean normalized eigenvector of W^½ C W^½, and v_k is its vacuum variance, set

    U = v_1^(-1/2) Σ_i (e_1)_i √w_i f_i,
    V = v_2^(-1/2) Σ_i (e_2)_i √w_i f_i,
    F_A = |U|⁴,
    F_C = (U·V)² + (7/9)|U|⁴.

The support is the fixed row and its original tree paths, not a claim of single-plaquette support. These real compact multiplication marks are bounded independently of β at fixed λ, gauge invariant, and do not modify the action. In scaled principal coordinates f_i=sin(t|x_i|)x_i/|x_i| (zero by continuity for x_i=0). Thus t⁻¹(U,V) tends to the standard soft coordinates (u,v) locally uniformly and is everywhere bounded by C_λ |x|. In particular t⁻⁴ F_A and t⁻⁴ F_C are dominated by a common quartic envelope on the whole principal chart; one does not need relative clipping bounds.

For completeness the actual transfer kernel has the uniform envelope |A_t(x,y)|≤C_λ exp(−c_λ(|x|²+|y|²)) at fixed λ on the zero-extended chart. Indeed its explicit normalized tree factors integrate to one, and the four private scalar densities each have sup norm O(t⁻³); the external change of Haar variables gives t¹², and its bounded Jacobians cannot increase this bound by a power of t. The two exact spatial half factors each have the stated Gaussian envelope by 1−cos θ≥2θ²/π² for |θ|≤π. Division by the compact top eigenvalue after the original normalization is uniformly bounded by Gaussian norm convergence. The Gauss projector can be left outside because it commutes with the transfer and marks; restriction to singlets does not worsen the operator or weighted bounds. Consequently ||⟨x⟩^ℓ A_t||₂≤C_(λ,ℓ) for any fixed ℓ≥0. Since the two target eigenvalues are bounded below at fixed λ, the split normalized eigenstates have the corresponding uniform weighted L² bounds. Their ordinary L² convergence to the K₂ eigenvectors, within the transported Gaussian eigenspace, is ensured by the nonzero second-order splitting. Local uniform mark convergence plus an arbitrarily small polynomial tail, uniformly in both eigenstates by Cauchy–Schwarz and the higher moments, now gives convergence of the divided matrix elements to those of the projected quartics. This also checks that t⁻⁴ scaling did not turn an ignored chart tail into a finite source contribution.

## Rotation-free bound and a fixed witness

Use S=[(|u|²−3)(|v|²−3)]/6 and T=[3 Tr H(u)H(v)−tr H(u) tr H(v)]/√180 with H(u)=uuᵗ−I. Exact independent Gaussian moments give

    P|u|⁴P = [[75, 0], [0, 63]],
    P(u·v)²P = [[49/3, 160/√180], [160/√180, 77/3]].

After subtracting scalar parts, the normalized A and C matrices are respectively the diagonal and off-diagonal real Pauli matrices, with norms 6 and 160/√180. This works because the diagonal differences are 12 and −28/3, and −28/3+(7/9)·12=0. In any real orthonormal doublet basis the sum of the squares of their off-diagonals is one. Hence for the actual ordered pair of compact eigenstates,

    |⟨−|F_A|+⟩|²/(36 t⁸) + |⟨−|F_C|+⟩|²/[(160/√180)² t⁸] → 1.

There is also one fixed mark, not just an adaptive choice: on the K₂ eigenbasis the A off-diagonal modulus is 12 |(K₂)_ST|/(k_+−k_−)>0 by the established full splitting coefficient. All statements allow fixed-λ constants; no uniform joint β,λ conclusion or (by this argument) lower bound independent of geometry.

## The selected line at the original period

Use vacuum-normalized positive compact transfer with all physical states in the denominator. At any fixed integer N≥2, 1≤Z_N≤||A_t||₂²≤C_λ, while the product of the pair's two midpoint Gibbs factors is bounded below for fixed λ,N, since both eigenvalues stay positive. If one first chooses N by a fixed-λ thermal prescription it is still fixed while taking t↓0. For the strict positive line at Δ=E_+−E_− in lattice log-energy units, this gives selected positive weight between c_(λ,N)t⁸ and C_(λ,N)t⁸ for F_A. Centering the mark changes no off-diagonal. The signed uniform score is a different observable and no cancellation between its spectral measure and this positive self measure is used. Since Δ=Θ_λ(t²), this one term of the original-period inverse fifth is bounded below by c_(λ,N)t⁻². The earlier √λ-rescaled clock only multiplies this by a fixed-λ factor.

There is also a variance-relative statement. Thermal variance of F_A is O_(λ,N)(t⁸), since for N≥2 the uncentered second moment is at most ||F_A A_t||₂²/Z_N, and the quartic and magnetic envelopes bound the Hilbert–Schmidt norm by C_λ t⁴. Variance is at least the selected off-diagonal contribution (the usual unsymmetrized Gibbs factor is comparable on this pair). Thus on this fixed benchmark the pair carries a positive fraction of the vanishing bare variance; normalizing by variance would not hide the line.

[Exact arithmetic checks](verify-compact-crossing-local-quartic-marks.mjs): 12 polynomial Gaussian moments and 6,560 two-by-two rotation identities. The compact passage above uses the actual kernel envelope, not a sampled eigenspectrum. Maxwell or other Gaussian models can have operator-dependent low packets; the interacting splitting was separately proved and supplies the specific detuning here. Hidden states, logarithmically soft weight, wider geometries, all common-energy tails and the physical source normalization remain unpaid. The next decisive task is to connect or separate the actual prescribed signed stress source from this local span; generic bounds for bounded local lattice marks cannot by themselves pay the physical inverse fifth.
