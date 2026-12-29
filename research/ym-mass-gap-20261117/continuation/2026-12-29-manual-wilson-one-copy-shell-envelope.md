# Same-law one-copy localization of the full Wilson vacuum and thermal shell

December 29, 2026 Atlantic · manual custodian continuation · Track A1/A2/C/D1 · base edc19bf35ec57d5ce4cc060e25188fcc0dc69996. The [December 27 weighted source modulus](2026-12-27-manual-wilson-weighted-block-source-modulus.md) still required the original vacuum cut source. This bounded study closes the *cut-to-original one-copy localization interface* and gives a second, temperature-independent spectral envelope. The actual vacuum infrared source weight and physical-scale cooling rate remain unpaid. This is not a Calvin completed-cycle receipt, a new scheduler, peer review or a mass-gap result.

## 1. The exact original and auxiliary dynamics

Keep the ordered-time compact spatial SU(2) Hamiltonian H=aK+κW, a=(2κ)^(-1), the original finite periodic Gauss Gibbs state ρ_B with B≥B0>0, and original vacuum ρ_∞. Use the full signed local source J_0 from [fixed physical block](2026-12-21-wilson-full-stress-fixed-block-purified-readout.md), including both electric and magnetic terms; its extensive sum is the original signed homogeneous stress (up to the prior common sign). Let F contain p≥1 links in the block of lattice radius R, including the fixed J_0 stencil, and E_F=Σ_e aN_e(N_e+2). Delete only magnetic terms crossing its boundary from the auxiliary evolution. The inside block generator H_F=E_F+V_F is autonomous, V_F=κΣ_{q⊂F} w_q≥0 with all inside plaquettes kept, ||V_F||≤Cκp. The total auxiliary generator H_R includes the exterior terms as in the prior report; inside source evolution under H_R equals that under H_F. Extend physical densities by zero on the ambient link tensor product. Neither original state is assumed stationary under H_R.

Let P_e=√a times an invariant self-adjoint link derivative in the Casimir normalization. In the original and cut evolutions put P=τ^H_t(P_e), Q=τ^R_t(P_e) and use the actual bounded difference δ_P(T) from the December 21 fixed-block report, for |t|≤T:

    ||P-Q||≤δ_P(T)≤C a^(3/2) κ² T³(1+R)³ exp(-μR+vT),
    ||τ^H_t(w_q)-τ^R_t(w_q)||≤δ_w(T)
        ≤C aκT²(1+R)³ exp(-μR+vT),   v=C_μ√(aκ).

These are bounded differences of unbounded self-adjoint derivatives on the common core, not bounds on the derivatives themselves. The right hand sides may be taken as zero if no crossing term is deleted. The prior proof pays the midpoint norm of P²-Q²; a one-copy vector norm requires a separate argument. In particular merely writing P²-Q²=P(P-Q)+(P-Q)Q does not bound the first term in a one-copy Gibbs norm by a local fourth moment and ||P-Q||, because the bounded difference need not commute with P or the density.

## 2. Uniform moments in the original state and a polynomial cut-graph debit

For either original state ρ=ρ_B or ρ_∞ write ||X||_{ρ,2}=||Xρ^(1/2)||_HS. The actual [singleton electric-label bound](2026-12-18-wilson-thermal-electric-label-exponential.md), including its finite-box vacuum limit, yields Tr ρ E_e^r≤C_r independently of link, volume, κ and B≥B0 for each fixed r. Since the E_e commute, convex Jensen on their joint labels gives Tr ρ E_F^r≤C_r p^r for r≥1. In particular

    ||E_F²||_{ρ,2}≤C p², ||E_F||_{ρ,2}≤C p,
    ||E_F^(1/2)||_{ρ,2}≤C√p.

Stationarity of the uncut state and P_e^4≤E_e² as commuting positive functional calculus imply ||P^4||_{ρ,2}≤C for every t. The corresponding Q estimate cannot use cut stationarity.

On the finite-block smooth core, multiplication V_F is smooth with bounded derivatives. By the actual plaquette incidence, each invariant link derivative of V_F is O(κ), the sum of its Laplacian derivatives is O(κp), and the sum of squares of first derivative sup norms is O(κ²p). The product rule for E_F=-aΔ_F (with the same fixed normalization) yields the explicit relative estimate

    ||[E_F,V_F]ψ|| ≤ C aκp ||ψ|| + C√a κ√p ||E_F^(1/2)ψ||.

Indeed the commutator is the sum of multiplication by -aΔ_F V_F and first derivatives -2a(L_iV_F)L_i; Cauchy in the derivative index and the electric Dirichlet form give the displayed second term. Bounded smooth V_F preserves D(E_F); hence D(H_F)=D(E_F) and D(H_F²)=D(E_F²) at each finite block, with the product-rule identities continued from the smooth core. They do not assume commuting H_F,E_F:

    H_F² = E_F² + 2V_FE_F + [E_F,V_F] + V_F²,
    E_F² = H_F² - 2V_FH_F - [E_F,V_F] + V_F².

The first gives ||H_F²||_{ρ,2}≤C p²(1+κ)², and ||H_F||_{ρ,2}≤Cp(1+κ), from the proven original moment bounds. Also Tr ρ H_F≤Cp(1+κ). Apply the second identity to exp(-itH_F)ρ^(1/2), using preservation of the H_F graph norms by its own unitary and E_F≤H_F in quadratic forms (V_F≥0). In particular

    ||E_F^(1/2) exp(-itH_F)ρ^(1/2)||_HS²
       ≤ Tr ρ H_F ≤ Cp(1+κ).

With a=(2κ)^(-1), κ sufficiently large under the singleton estimate, all terms are bounded by C p²(1+κ)². This proves for all t

    ||Q^4||_{ρ,2} ≤ ||E_F² exp(-itH_F)ρ^(1/2)||_HS
                   ≤ C p²(1+κ)²=:M.

Here the first inequality uses |P_e|^4≤E_F² and commutation before conjugating by the cut unitary, not a pointwise comparison of evolved kinetic energies. The spectator exterior commutes with the local operator and cut unitary on F, so original joint correlations are retained. The finite-regulator domain and moment justification can be performed on finite smooth spectral sums in the original density, then passed to the Hilbert–Schmidt limit. No full-volume heat trace or independence of links enters this debit.

## 3. One-copy localization by a smooth spectral cutoff

Choose a fixed real even f∈C_c^∞(R) equal to x² for |x|≤1 and put f_L(x)=L² f(x/L), L>0. For self-adjoint P,Q with bounded difference, Duhamel for the unitary difference and Fourier inversion give

    ||f_L(P)-f_L(Q)|| ≤ C_f L ||P-Q||.

The bound follows from ∫ |s| |fhat_L(s)| ds=C_f L and is independent of Hilbert dimension. It is a smooth functional-calculus comparison, not a claim that hard truncation or x² itself is operator Lipschitz. The scalar tail |x²-f_L(x)|≤C_f L^(-2)|x|^4 holds for every x (zero inside |x|≤L). The moment bounds of §2 now give

    ||P²-Q²||_{ρ,2} ≤ C [L δ_P(T)+L^(-2) M].

For δ_P(T)>0 use L=(M/δ_P(T))^(1/3); for δ_P=0 equality of the derivative operators is sufficient. Thus, summing the fixed number of local marks (and the bounded magnetic errors),

    ||τ^H_t(J_0)-τ^R_t(J_0)||_{ρ,2}
       ≤ C [M^(1/3) δ_P(T)^(2/3)+κ δ_w(T)] =: D_1(T,R).

This is the missing **one-copy** localization bound for both original states, with only a polynomial p cost and exponential spatial localization at fixed positive physical resolution. It does not follow merely from the previous midpoint-norm estimate or from treating both densities as cut Gibbs states. This proof uses elementary product-rule, spectral functional calculus and compact dynamics; no assertion of priority for these methods.

## 4. Two original filters, exact thermal weight inequalities

Use m≥5 as in [positive two-leg block stress](2026-12-21-wilson-positive-two-leg-block-stress.md). Set x=ω/η, g_0(ω)=sinc(x/(4m))^m, g_1(ω)=x g_0(ω), h_η(ω)=x g_0(ω)^2. The previous compact kernels for g_0 and g_1 have support |t|≤T=1/(4η), with integral norms 1 and at most 4m respectively. Use the harmless phase in the odd kernel so both filtered marks can be taken Hermitian. Subtract only the constant c=Tr ρ_∞ J_0 from the source J=J_0-cI; |c|≤C(1+κ) by the existing local moments. It does not change any nonzero-frequency stress, commutator or cone. It ensures g_0 has no vacuum diagonal in the finite-box unique vacuum; g_1 annihilates stationary components already.

For j=0,1 let G_j^H,G_j^R be the original and cut filters of this same J, and define the actual positive one-copy norms U_{j,B}=||G_j^H||_{ρ_B,2}², Q_{j,B,R}=||G_j^R||_{ρ_B,2}², analogously for the vacuum. From §3 and kernel L¹ integration the two amplitudes in either original state differ by at most

    |√U_{j,B}-√Q_{j,B,R}| ≤ C_m D_1(T,R) =: e_1,

including B=∞. This compares the cut vacuum diagnostic directly to the **uncut original vacuum source**.

For actual original Gibbs weights p_i=exp(-BE_i)/Z_B, ω=E_j-E_i>0 (here i,j denote distinct eigenstate indices), let d_η be the original local positive dissipative response Σ_{E_i<E_j}(p_i-p_j) h_η(ω)|J_ij|²; any fixed convention factor is carried in the prior rest inequality. Then

    p_i-p_j=(p_i+p_j)tanh(Bω/2).

The norm U_{1,B} equals Σ_{E_i<E_j}(p_i+p_j) g_1(ω)² |J_ij|²; U_{0,B} similarly includes the nonnegative stationary entries. From tanh y≤min(y,1) for y≥0 and positive scalar Cauchy,

    d_η ≤ min( (Bη/2) U_{1,B},  √(U_{0,B} U_{1,B}) ).

Both inequalities hold for every B,η>0, with the *exact original period* and no high-frequency or absolute-energy cutoff. In the original convention in which the positive commutator measure has an extra factor two, multiply the whole right side by that same factor. The first bound uses the one-copy arithmetic Gibbs weights instead of the midpoint geometric weights, paying the factor Bη without the previous artificial high-frequency remainder but may be weak for large Bη. The second uses tanh≤1 and a second compact filter; it is independent of Bη and thus does not force a large prefactor when cooling first, though U_0 is susceptible to genuine thermal stationary and nonstationary weight. No assertion of equality with the midpoint quantity follows. At finite-box vacuum, U_{j,∞} has exactly the uncut source's positive vacuum spectral sum (g_0 vacuum diagonal removed, g_1 stationary zero). A gapless Maxwell or log-soft response remains a valid obstruction.

## 5. Combine with the same-law ordinary state modulus

Let δ=||ρ_{B,F}-ρ_{∞,F}||_1 and Φ(δ)=δ[1+log_+(1/δ)]^4, Φ(0)=0. The December 27 weighted modulus for W_F=I+E_F/p applies also to both G_j^R: the kernel norms are bounded and the added constant c is O(1+κ). In particular ||G_j^R W_F^(-1)||≤C_m p(1+κ) and

    |Q_{j,B,R}-Q_{j,∞,R}| ≤ C_m p²(1+κ)² Φ(δ).

Taking square roots and using §3 twice proves

    √U_{j,B} ≤ √U_{j,∞} + 2e_1 + C_m p(1+κ)√Φ(δ) =: A_j.

Consequently the original local diagnostic satisfies

    d_η ≤ min( (Bη/2) A_1², A_0 A_1 ).

The [original full-source retarded rest cone](2026-12-21-wilson-full-source-local-moment-retarded-cone.md) applies unchanged, bounding the specified original positive rest shell by C_m[(1+L)^3 d_η+Tail_η(L)] with its distinct spatial summation radius L. Keep all physical calibration factors and the entire exterior signed sum. Since p=O((1+R)^3), at η=ell ε fixed positive physical resolution and R=ceil(R_phys/ell) with μR_phys>v/(4ε) by a fixed margin, e_1 has a polynomial times exp(-cR) debit (the δ_P exponential is raised to 2/3). This is on the stated logarithmic-running ordered-time physical path; no extension to the actual isotropic finite-step Wilson transfer is established.

**Scientific decision.** Both the one-copy weighted conversion (Dec 27) and its cut-to-original vacuum source interface now have explicit bounds. The actual same-law δ at a block of fixed physical size and sufficient cooling, and the actual uncut vacuum source weights U_{0,∞},U_{1,∞}, are still the decisive missing inputs. The factor p(1+κ) in the amplitude and original spatial cone remain and must be paid after physical normalization. The second envelope does not establish any decay of U_0 or U_1 separately, and dropping stationary thermal terms from U_0 without a justified same-law estimate is not allowed. The known positive finite-volume thermal near-ties, actual populated Wilson neutral band, Maxwell and log-soft controls, and dense-family/common-threshold and continuum existence obligations are unchanged. No inverse moment or mass gap is proved. Stop refining the localization/filter normalization for its own sake; pursue actual interacting vacuum source suppression and source-weighted cooling, or explicitly falsify the proposed estimate under its physical limits.

[Exact fixture](verify-manual-wilson-one-copy-shell-envelope-2026-12-29.mjs) passed 80,630 integer assertions (finite KMS ratio bound via tanh addition, noncommuting graph identities, scalar tails, cutoff scaling and positive spectral-envelope Cauchy). This is finite structure checking, not a Wilson simulation, verification of all analytic domain arguments, originality certification, or external review.
