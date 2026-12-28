# A dimension-free weighted local-state modulus for the actual full Wilson stress

December 27, 2026 Atlantic · manual custodian study · Track A1/A2/C/D1 · base commit 8edc9555a2d592cbfe10848240e099b52c6a2504. This is a bounded original-law analytical continuation while the existing research executor is inaccessible. It is **not** a Calvin cycle or peer review. Keep the genuine worker receipt, register, frozen manuscripts and production unchanged.

**Result.** In the ordered-time compact Wilson Hamiltonian of the December 18 and 21 reports, the uniform actual one-link electric-label exponential moment implies a uniform exponential tail of the square root of the **average block kinetic energy** for every nonempty block of p links, without independence or an exponential p cost. This yields a near-linear weighted trace modulus from any ordinary local trace-norm discrepancy, even for the full unbounded electric-plus-magnetic filtered local stress. It is a sufficient upper comparison of the original two-copy response, **not** identification or convergence of the two-copy state. The actual trace-norm cooling rate and vacuum block signal at physical scale are still unpaid.

## 1. A genuinely same-law average kinetic tail

Use the actual compact ordered-time Hamiltonian H=aK+κWmag, a=(2κ)^(-1), κ sufficiently large and B≥B0>0, and original gauge-invariant Gibbs density ρ_B. Extend it by zero into the ambient finite link Hilbert tensor product, as in [fixed-block purification](2026-12-21-wilson-full-stress-fixed-block-purified-readout.md). Let F be the p links supporting the cut block, E_e=aN_e(N_e+2) its positive link kinetic energy, E_F=Σ_{e∈F}E_e and A_F=E_F/p. The original [electric-label estimate](2026-12-18-wilson-thermal-electric-label-exponential.md) gives constants c0,C0 depending only on B0 with Tr ρ_B exp(c0 N_e/√κ)≤C0 for any one link, independently of box, coupling and B in that report's regime. The same singleton bound holds in the finite-volume vacuum ρ_∞ by finite-regulator convergence on bounded truncations and monotone convergence. All label multipliers commute.

For u_e=√E_e≤(N_e+1)/√(2κ) choose sufficiently small c>0 uniformly in this regime. The function x↦cosh(c√x)=Σ_{j≥0} c^(2j)x^j/(2j)! is convex on x≥0 by its nonnegative coefficients (in particular convexity, not the false assertion that exp(c√x) is globally convex). Apply scalar Jensen jointly to the commuting link Casimirs:
    
    cosh(c√A_F) ≤ p^(-1) Σ_e cosh(c√E_e).
    
Since exp(y)≤2cosh(y) for y≥0 and the singleton estimates apply, both actual reduced densities τ=ρ_{B,F},ρ_{∞,F} satisfy

    Tr τ exp(c√A_F) ≤ C.

Constants are independent of p, enclosing volume, κ and period in the stated regime. No claim about a Gibbs law for the isolated block, joint independence, or a physical frequency gap. This normalization is an **average**, not a total joint exponential tail with same rate. It uses the original singleton theorem on the same ordered-time Hamiltonian, not the separate native finite-step near-electric state result of December 22.

## 2. Dimension-independent polynomial-weight conversion

Write W_F=I+A_F, δ=||ρ_{B,F}-ρ_{∞,F}||_1∈[0,2], and Φ(δ)=δ[1+log_+(1/δ)]^4 for δ>0, Φ(0)=0. The exponential tail proves for either state that σ=W_F τ W_F is positive trace class (defined by W_F τ^(1/2) Hilbert–Schmidt), with Tr σ≤C. Let P_R be the spectral cutoff √A_F≤R, R≥0. Functional calculus gives

    Tr((I-P_R)σ) = Tr τ W_F²(I-P_R) ≤ C exp(-c R/2)

because (1+u²)^2 exp(-cu/2) is bounded uniformly for u≥0. There is no rank count or tensor-product cutoff. For a positive trace-class σ one has

    ||σ-P_R σ P_R||_1 ≤ 2√(Tr σ · Tr((I-P_R)σ)).

Indeed σ-PσP=(I-P)σ+Pσ(I-P); apply Hilbert–Schmidt Hölder to the two products through σ^(1/2). For the difference of the two retained compressed states, P_R W_F has norm ≤1+R², so

    ||W_F(ρ_{B,F}-ρ_{∞,F})W_F||_1
       ≤ (1+R²)^2 δ + C exp(-cR/4).

For 0<δ<1 select R=4 log(1/δ)/c; δ=0 is exact equality of the original reduced densities, and δ≥1 uses the uniform traces. Hence

    ||W_F(ρ_{B,F}-ρ_{∞,F})W_F||_1 ≤ C Φ(δ).

This is a dimension-independent, nearly linear ordinary-to-weighted trace-norm modulus. The fourth power is from polynomial energy weights, not a cut multiplicity or rank. All constants are uniform under the explicit same-law moment hypotheses. This elementary convexity/truncation/trace argument is an application of standard tools, not a claim of general originality.

## 3. Pay the unbounded cut source on that weight

Keep the full signed local J_0 of [positive two-leg fixed-block stress](2026-12-21-wilson-positive-two-leg-block-stress.md), including electric and magnetic terms. The actual state remains ρ_B; only the cut evolution is used for this auxiliary diagnostic. The autonomous inside block Hamiltonian is H_F=E_F+V_F, with nonnegative bounded V_F the retained whole magnetic plaquettes, ||V_F||≤C κ p by bounded incidence of the spatial link graph and w_p=1-tr(U_p)/2∈[0,2]. The support includes the fixed J_0 stencil. The electric components of J_0 are finite linear combinations of positive commuting link energies, and its magnetic multipliers have norm O(κ). On the common kinetic/operator domain,

    ||J_0 ψ|| ≤ C(||E_F ψ||+κ||ψ||)
              ≤ C(||H_F ψ||+(1+κ p)||ψ||).

This uses no claim that H_F and E_F commute. The bounded potential gives their common domain. Because exp(-itH_F) preserves its graph norm, the same estimate holds for ||τ^F_t(J_0) ψ|| with exactly the same right hand side for every real t.

Use the prior g_η filter and its compact time kernel k_η, with harmless phase making its output Hermitian, ||k_η||_1≤4m, integral zero. Let G_R=∫k_η(t)τ^F_t(J_0)dt. Interpret the integral on D(H_F); the time-dependent vector is strongly continuous there with the graph norm estimate, and the weighted extension is bounded. Since ||W_F^(-1)||≤1 and ||E_F W_F^(-1)||≤p,

    ||G_R W_F^(-1)|| ≤ C_m p(1+κ).

This is an **operator norm of the weighted local source**, not its state expectation, and holds without cut stationarity of either reduced state. In particular the positive quadratic form G_R†G_R admits exact weighted trace duality: for both τ, its expectation is ||(G_R W_F^(-1))(W_F τ^(1/2))||_2². With Q_{B,η,R}=Tr ρ_{B,F} G_R†G_R, the previous weighted modulus gives

    |Q_{B,η,R}-Q_{∞,η,R}| ≤ C_m p²(1+κ)² Φ(δ).

Here Q_{∞,η,R} is the **original vacuum's** one-copy expectation of the **cut** filtered operator, not an isolated-block Gibbs/vacuum expectation. All local source terms and any physical calibration factor are retained; if J_0 is rescaled by bphys, the quadratic bounds rescale by |bphys|². No comparison of anisotropic finite-step and ordered-time dynamics is silently used.

## 4. The exact two-copy diagnostic is bounded, not reconstructed

For a Hermitian G_R with this domain bound, the arithmetic-geometric mean inequality on the original full density eigenbasis proves

    P_{B,η,R}=||ρ_B^(1/4) G_R ρ_B^(1/4)||_2²
        = Σ_{i,j} √(p_i p_j) |(G_R)_{ij}|²
        ≤ Tr ρ_B G_R†G_R = Q_{B,η,R}.

For unbounded G_R, take finite sums of matrix elements in the eigenbasis and use the finite one-copy expectation established above; monotone convergence of the nonnegative sums justifies the inequalities. Do not change dynamics or weights. Thus

    P_{B,η,R} ≤ Q_{∞,η,R} + C_m p²(1+κ)² Φ(δ).

Insert this into the actual [positive two-leg](2026-12-21-wilson-positive-two-leg-block-stress.md) comparison at Bη≤1 with its amplitude error e_{η,R} (the prior cut-dynamics estimate in the original state). The original local positive dissipative diagnostic obeys

    d_η ≤ C Bη [√(Q_{∞,η,R} + C_m p²(1+κ)² Φ(δ)) + e_{η,R}]²
            + C_m(1+κ)²(Bη)^(2m-1).

Apply the original rest-shell spatial cone with its distinct causal summation radius L, multiplying this local term by C_m(1+L)^3 and adding the original exterior Tail_η(L). This is a sufficient one-copy upper route for the actual two-copy estimate, with no change to signed cross terms, Bη condition, physical calibration or high-frequency remainder. No need to assume what the exact two-copy *reduction* is; the one-copy upper may sacrifice essential cancellations. For a pure vacuum and an off-diagonal Hermitian two-state mark G, Tr ρG² can be 1 while ||ρ^(1/4)Gρ^(1/4)||² is 0. Thus equality or a reverse comparison cannot be used. Our earlier examples on equal one-copy marginals but distinct two-copy readouts remain valid.

## 5. What changed scientifically and what is still missing

The previous [joint spin weighted cooling](2026-12-22-wilson-joint-spin-weighted-cooling.md) was a finite anisotropic near-electric transfer result, with a cost exp(Cp-cd). The modulus here is instead on the actual ordered-time weak-Wilson Hamiltonian, conditional only on its **ordinary** local trace-norm discrepancy δ, using the already-established same-law uniform singleton label estimate. In particular, converting even a small trace-norm comparison to a comparison of an unbounded filtered stress does not inherently require an exponential in p or a dimension factor. This is a concrete missing interface, not an actual δ estimate. At fixed physical block size p can be O(mesh^-3), and the p² penalty, spatial causal-ball cost, physical normalization and Bη/high-frequency remainder still need to be paid. The vacuum cut one-copy response may itself contain the same critical Maxwell or softer signal. An upper estimate via it is only useful if it is quantitatively controlled; it must not be substituted for a proof about the retained response.

**Next substantive test:** obtain a native source-local cooling estimate for δ at the necessary physical scales (or directly bound the weighted Q term without paying the entire block), together with a quantitative vacuum cut source bound. Alternatively falsify the utility of this upper route for the original normalized infrared moment. Don't refine the weight modulus for its own sake. No inverse fifth, continuum existence, dense-family common positive threshold, novelty or external review has been established. This records a manual study, not resumed autonomous execution.

[Exact fixture](verify-manual-wilson-weighted-block-source-modulus-2026-12-27.mjs) passed 883,047 integer assertions for convex moment inequalities, the two-copy/one-copy positive-matrix identity, cutoff trace bound, and relative scalar weight. These are finite structural checks, not a simulation of Wilson dynamics or certification of the complete analytic argument. The proof uses the already-stated actual-law hypotheses and elementary spectral/trace tools.
