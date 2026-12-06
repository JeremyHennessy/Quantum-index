# The growing Wilson theta graph transmits a mixed odd Gauss singlet

December 6, 2026 UTC · Track A C/D1 · base `03b2f7481f7f439ea75b979b9a40238be18d105d`. The [one-face compact clock theorem](2026-12-06-wilson-growing-cycle-physical-clock.md) extends to two faces with a **macroscopic shared branch**, without treating the two physical face states as separately invariant. This yields a nonzero mixed source line at the original thermal period, with a coupling-dependent physical detuning. It is an anisotropic two-face model, not the four-dimensional native stress trace.

## Geometry, actual coupling, and conclusion

Use three internally disjoint spatial paths between two common vertices. Their lengths ℓ₀,ℓ₁,ℓ₂ satisfy ℓᵢ/g→aᵢ∈(0,∞), with g→∞. The two Wilson magnetic faces are the loops U=P₀⁻¹P₁ and V=P₀⁻¹P₂ (oriented consistently); the third cycle has no independently inserted face. Both magnetic couplings are b_s at every slice of the original period N. Each spatial edge has a temporal Wilson plaquette with coupling b_t. Set
```
b_s = h s²,   b_t = g s²/h,
s→∞, h→0, Nh→τ∈(0,∞),     physical temporal spacing a=L/N.
```
In principal-quaternion logarithms scaled by s, the unshifted dimensionless transfer energies −log λ(T)/h converge to those of
```
H = −(1/2) Σ_(i,j=1,2) D_ij ∇_i·∇_j + (|u|²+|v|²)/2,
D = [[a₁+a₀, a₀], [a₀, a₂+a₀]],
```
on the subspace invariant under simultaneous SO(3) rotations of u,v∈R³. In particular the shared branch gives a nonzero mixed coefficient. For example, ℓᵢ=g=N, b_s=log(N+1), b_t=g b_s(N/τ)² keeps each branch at nonzero physical length with spacing L/N. The original normalized thermal traces converge, including two insertions of bounded face marks with either interior split fraction bounded away from zero. For equal branch lengths ℓᵢ=g, the signed difference of the two marks `exp[-2ρs²(1−Re U)]−exp[-2ρs²(1−Re V)]` has a nonzero ground-to-first-odd-singlet packet at physical frequency `(1+√3)τ/L` for every ρ>0. The first **odd** level need not be the lowest physical excited state. Its matrix element and normalization are given below.

## 1. Exact compact transfer and the gauge constraint

Product link Haar and the independent old-time temporal Wilson noises give a probability convolution after a field-independent scalar is removed. Fix each path orientation from the first vertex to the second. Under independent link increments the path changes to Hᵢ Pᵢ: rewrite the path product by conjugating each increment through the preceding old links. Conditional on the old slice those conjugations do not change any noise law because the one-link density is central. Distinct paths use disjoint edges, so the three Hᵢ are independent with ℓᵢ-fold central convolution. Upon forming U,V, conjugate these noises by the old P₀. The common H₀⁻¹ left multiplies both coordinates; the exclusive factors left multiply their own coordinates. The inverse in the common factor has the same distribution by central inversion symmetry. The same description in common left root gauge appears for [two fixed shared squares](2026-12-06-isotropic-two-square-soft-cluster-parity.md); here all three path lengths and both couplings participate in the continuum scaling.

Product Haar on the three path products pushes forward to product Haar on (U,V). After the Gauss projection the remaining identification is simultaneous conjugation, not independent conjugation of U and V. Write K=K₁K₂K₀, with the independent convolution powers K₁,K₂ on the two coordinates and K₀ the diagonal convolution. Each is a positive contraction since the normalized SU(2) Wilson Fourier multipliers I_n(b_t)/I_1(b_t) are positive, and the central exclusive convolutions commute with every common left translation. Thus all three commute and K^m≤(K₁K₂)^m for real m>0 as operators. This domination removes only K₀ in a **bound**, not in the effective generator. With
```
M=exp[-b_s(2−Re U−Re V)],  T=M^(1/2) K M^(1/2),
```
the true denominator is Tr_phys T^N. The symmetry projector commutes with T. No division by an unprojected Gibbs partition or independent two-face partitions is used.

A simple compact check that the diagonal kinetic convolution cannot generally be ignored uses the sector fundamental in each coordinate. The function χ₁(UV⁻¹) is strictly invariant under simultaneous left translation. The orthogonal shared-spin component χ₁(U)χ₁(V)−χ₁(UV⁻¹)/2 instead transforms in the adjoint under that motion: the quadratic scalar average of two unit-quaternion coordinates gives exactly the coefficient 1/2, and 1/2⊗1/2 splits into singlet and adjoint. The latter component is not zero. Both functions remain invariant under simultaneous **conjugation**, so the Gauss projection does not discard the distinction.

## 2. Diffusion-scale form convergence on the genuine singlet space

Scale the two Lie-algebra logarithms by s, identifying the two SU(2) Haar Hilbert spaces with L² on the product of radius-πs balls by multiplication by the square roots of the Haar Jacobians, then extend by zero. These unitaries intertwine simultaneous conjugation with spatial rotation. The logarithm at the antipode may be dropped as a measure-zero point. For compactly supported smooth tests the rescaled left invariant fields s⁻¹X_j and their derivatives converge in these charts to the coordinate derivatives. The Haar Jacobian factor differs from a constant by O(s⁻²) with all derivatives on fixed compacts. A common translation differentiates as the sum of the two fields.

For each single-link convolution L_i on one of the three translation actions, the group element is exp(v) with v the principal imaginary quaternion vector. Its central law has E v=0, E v_j v_k=b_t⁻¹(1+o(1)) δ_jk and E|v|⁴=O(b_t⁻²). Indeed the radial density has weight sin²θ exp(b_t cos θ), so rescaling by √b_t gives the standard three-dimensional Gaussian, with Gaussian domination from the cosine deficit. On compact smooth scaled tests, Taylor expansion of the one-parameter translation in the group Hilbert space is valid globally; translation is unitary and the derivative of order r has norm O(s^r) for r≤4. Symmetry cancels the odd terms and the remainder is O(s⁴/b_t²). This argument needs no restriction of the operator to small increments at all intermediate slices. Likewise `||(L_i−I)^2 w||≤C(s²/b_t)^2` on the same core: central convolution commutes with its action's generators, and the second-order Taylor bound applies twice. Anti-Hermitian generator sign is the usual one, so the positive form uses the negative second derivative.

For ℓ_i-fold powers, telescoping gives
```
L_i^(ℓ_i)w − w = ℓ_i(L_i−I)w + R_i,
||R_i|| ≤ ℓ_i(ℓ_i−1)|| (L_i−I)^2 w||/2 = O(h²).
```
On the core each branch difference is O(h), and mixed branch differences are O(h²) as well: apply the symmetric Taylor integral to two translation actions, bounding the four derivatives on the compact chart and using unitarity and bounded adjoint rotations under conjugation (or use the commutation of the central convolutions with both actions' generators). Thus (I−K)/h on the embedded smooth core converges strongly to the positive constant-coefficient operator with matrix D. This remains valid for varying core tests converging with their derivatives through order four on fixed support, including M^(1/2)w.

For compactness use
```
q_h(w)=⟨w,(I−T)w⟩/h
      = ⟨w,[(I−M)/h]w⟩ + ⟨M^(1/2)w,[(I−K)/h]M^(1/2)w⟩ .
```
The potential confines the zero-extended w, using (1−M)/h≥c min(|u|²+|v|²,h⁻¹), and tends locally uniformly to the claimed potential. Also ||M^(1/2)w−w||²≤h q_h(w). For each exclusive factor the [Bessel ratio bound and recurrence used in the cycle proof](2026-12-06-wilson-growing-cycle-physical-clock.md) give `(1−K_i)/h ≥ c min((n/s)²,h⁻¹)` on n≥2 (the n=1 mode is at vanishing momentum). Operator domination by the exclusive product makes the total kinetic form at least either of these individual bounds. For any fixed large P, the part of M^(1/2)w with n/s>P in either coordinate is therefore O(1/P) in norm on a bounded form ball, for h sufficiently small. The truncated Peter–Weyl modes have uniform rescaled H¹ bounds from the SU(2) Laplacian eigenvalues n²−1 in each coordinate. On each fixed pair of chart balls this supplies a uniform Euclidean H¹ bound after Haar conjugation. Local Rellich, the controllably small Fourier remainder, and spatial tightness give strong L² precompactness. This comparison does not replace the coupled operator on the retained low modes.

For the kinetic liminf, take w_h→w strongly along a bounded sequence and write z_h=M^(1/2)w_h, which converges to w. Positivity gives for every compact smooth rotation-invariant test f
```
⟨z_h,L_h z_h⟩ ≥ 2 Re ⟨z_h,L_h f_h⟩−⟨f_h,L_h f_h⟩,  L_h=(I−K)/h .
```
Pass by strong core consistency. The supremum of the right side for the limiting kinetic operator is exactly its quadratic form, including infinity outside its domain. One explicit justification is to take Fourier truncations of w away from zero and infinity; they belong to H² and recover the truncated quadratic form in the supremum. Approximate those tests in H² by compact smooth tests, then average over rotations, which commutes with the operator. Enlarge the truncation to recover the full form. Fatou on compact spatial windows pays the potential term. Conversely compact smooth tests, with M^(1/2) tending to one on their support and strong Taylor consistency, give the matching variational upper comparison. Rotation-averaged compact smooth tests are a form core of the confining matrix oscillator. Min–max in the **common invariant subspace** now gives convergence of all fixed levels and spectral subspaces at isolated level groups, by the same bounded-form compactness argument as for one face. Degenerate clusters can use subsequential orthonormal bases; trace quantities are basis independent inside a cluster. As before −log λ/h−(1−λ)/h→0 on bounded dimensionless levels.

## 3. Original-period normalized trace and a mixed physical source line

For m≥1 with mh≥c>0, positivity, the physical projection and [Araki's trace inequality](https://doi.org/10.1007/BF01045887) on the full compact space give
```
Tr_phys T^m ≤ Tr T^m ≤ Tr M^m K^m ≤ Tr M^m (K₁K₂)^m .
```
On a single coordinate the exclusive Haar diagonal is Σ_n n² (I_n/I₁)^(ℓ_i m) = O(s³), with constants uniform in mh≥c. For n≤b_t use the Gaussian bound on scale s from the Bessel product; beyond b_t use exp(−c ℓ_i m n). The product diagonal is O(s⁶). Meanwhile the exact M^m has Haar integral O(s⁻⁶) by radial Gaussian domination in both coordinates. The last trace is uniformly bounded. Thus the tail of Tr_phys T^N above dimensionless energy A is O(e^(−Nh A/2)); for a bounded mark and interior time splits the analogous paired trace bound uses half of each actual split length on the relevant high endpoint and the row-square sum of its matrix entries. The limit traces and connected subtraction use the actual partition, not a reduced singlet subset. At fixed physical duration L this pays all common energies for bounded Euclidean marks at interior fractions, not singular inverse-detuning multipliers.

At equal branches, diagonalize by x_±=(u±v)/√2. The diffusivities are 3 and 1 on the plus and minus coordinates; the oscillator frequencies are ω_+=√3 and ω_−=1. Swapping the two faces sends x_− to −x_−. In the invariant Hilbert space an odd state must have odd minus oscillator degree, and also odd plus degree: symmetric powers of one vector have angular labels of the same parity as their degree, and a scalar requires equal labels on the two modes. Thus the first odd state is the unique invariant of degree (1,1). The even radial minus excitation of gap 2 is lower. The product ground state ψ₀ has coordinate variances v_±=ω_±/2 under |ψ₀|², and the normalized odd mode is `(x_−·x_+)ψ₀/[√(3 v_− v_+)]`. At finite equal branch lengths, literal face interchange is an exact symmetry, and the contrast is exactly odd.

The actual face contrast tends to `exp(−ρ|u|²)−exp(−ρ|v|²)`. In a single color component, reweighting the two independent Gaussian coordinates by `exp[−ρ(X_−+X_+)²/2]` changes their cross covariance to `−ρv_−v_+/(1+ρ(v_−+v_+))` by a rank-one Gaussian precision update. The three-color normalization is `(1+ρ(v_−+v_+))^(−3/2)`. Combining both signs, and normalizing the dot product, gives the exact ground–odd mark entry
```
−2√3 ρ√(v_−v_+) / (1+ρ(v_−+v_+))^(5/2).
```
Its square is nonzero. The symmetric original-period paired weight of these two directed terms is twice that square times `exp[−τ(E₀+E_odd)/2]/Tr_phys exp(−τH)`. It is positive at physical frequency magnitude `(1+√3)τ/L`; an exact constant or zero-frequency subtraction cannot remove it. The two unequal normal frequencies show why separately Haar-projecting each face or dropping the common branch can give the wrong physical clock.

## Verification and limitations

Separate internal referee checked Gauss reduction, commuting contractions, rescaled strong core and dual limit, positive trace normalization, the odd representation count and the mark coefficient. The [fixture](verify-wilson-growing-theta-odd-singlet-clock.mjs) performs 587 checks: exact quaternion Haar second-moment identities in the compact shared branch, plus independent numerical Gaussian quadrature for the source entry at five ρ values and two quadrature resolutions. The integrals corroborate the proof; they do not certify an interacting four-dimensional limit.

This construction keeps increasing shared and exclusive paths, not increasing numbers of overlapping faces. The actual two faces may have macroscopic circumference and the clock is strongly anisotropic. The bounded odd diagnostic is not the physically normalized native scalar stress trace; in an exactly exchange-symmetric system an even source does not automatically see this odd packet. Neither a Maxwell comparison nor two oscillator frequencies control the ambient neutral sector of the full Wilson law. The next meaningful test is a growing number of coupled faces with a local signed source and a controlled original-period denominator, not another low-level coefficient on this two-face graph. No physical inverse stress moment or mass gap is established.
