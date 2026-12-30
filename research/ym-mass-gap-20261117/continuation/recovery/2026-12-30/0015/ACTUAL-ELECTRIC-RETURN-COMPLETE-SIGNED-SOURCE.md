# Exact positive neutral electric return for the complete original signed scalar
2026-12-30 00:15 UTC cycle, base 508b51b99e2dcd98a3ac46da4689f6180ee54795. Original compact SU(2) Wilson Hamiltonian H=T+V (T=Σ_e n_e(n_e+2)/(2κ), V=κΣ_p(1−a_p), a_p normalized fundamental trace), true vacuum φ, E0, D=H−E0. P plaquettes and M links (M=O(N), N sites). All statements finite regulator, original physical gauge-invariant domain. This mechanism keeps complete signed J=V−T, no decomposition into angular conditional means.

## 1. Literal fundamental electric step and positive return
R_e=n_e+1=√(2κT_e+1), local gauge-invariant neutral observable. Fundamental plaquette changes highest weight on EACH incident distinct link by exactly ±1 (SU2 tensor with fundamental); zero allowed transitions within same grade. All R commute with T and each other. Consequently double commutator [R_e,[H,R_e]]=κΣ_(p∋e) a_p, independent of signs, exact multiplication. For any real profile r_q=Σ q_e R_e/√κ, split each plaquette into at most 16 signed grade-shift blocks via Fourier phase projections (each block norm≤||a_p||≤1). Then ||[r_q,[H,r_q]]||≤CΣ_p Σ_(e∈p)q_e²≤C||q||₂². Thus actual homogeneous or arbitrary electric-label scalar profile has vacuum m1≤C||q||₂², not a physical threshold. No deterministic profile lower assumed.

Define positive neutral return B=Σ_e R_e D R_e (form). Since Σ R_e²=2κT+M exactly,
 2B−{2κT+M,D}=4(κP−V).
Hence B=κ{D,T}+M D+2κP−2V. Vacuum F=(V−EV)φ, B_c=(B−〈B〉)φ obey
 (1+κD/2)F=−½ B_c,
 J_cφ=2F=−(1+κD/2)^−1 B_c.
Normalization a^-5/2/√N and physical frequency D/a can be retained exactly. On fixed physical low window λ=aω, (1+κλ/2)^−1→1 on logarithmic path. This is an exact positive neutral ELECTRIC return representation of original full scalar, not a separately paid derivative or conditional covariance. Connected return B_c still unresolved; its positive operator before centering is not a low spectral upper.

For ANY distinct energies λ_i,λ_j (relative to E0), including very high common thermal energies with arbitrarily small nonzero differences,
 J_ij=−B_ij/(1+κ(λ_i+λ_j)/2).
Proof substitute T=E0+D−V into B identity. Degenerate energy blocks use full block projectors and stationary component separate; no implication of gap from positivity. Let
 C=∫_0∞ e^-s e^−sκD/2 B e^−sκD/2 ds ≥0.
On smooth finite spectral vectors, B=κ{D,T}+M D+2κP−2V, and form B≤C_(κ,N)(1+D)^2. R maps Sobolev H²→H¹ in finite compact elliptic regulator. The integral is finite on Dom D^1/2 by (1+D)^2/(1+κD)≤Cκ(1+D). Exact form, extend by closure:
 C=[2κP+(2κE0+M)D+2κD²]/(1+κD)−2V,
 J=G(D)−C, G=[2κP+(2κE0+M)D+2κD²]/(1+κD)−(E0+D).
C positive; same-frequency diagonal polynomial removed for dissipative positive spectral weight. At ANY original Gibbs period, joint positive-frequency pair measure with difference ω=λ_i−λ_j>0 and midpoint E_c=(λ_i+λ_j)/2,
 dσ_J(ω,E_c)=(1+κE_c)^−2 dσ_B(ω,E_c).
This preserves actual Gibbs weights, signed source and all original physical factors. On E_c≥R there is explicit damping ≤(1+κR)^−2, including near ties; NOT a proven high common tail since dσ_B may grow. Basic positivity Cauchy of B is insufficient; extensive diagonal and exact offdiag growth matter. This is the concrete new full-source interface, not another independent component decay claim.

## 2. Actual local neutral electric current bounds
On low coherent ψ∈Pδ, prior local scaled kinetic budget gives ||R_e Pδ||≤C√κ. Form identity
 〈R_eψ,D R_eψ〉=κ/2 Σ_(p∋e)Eψ a_p+Re〈R_eψ,R_e Dψ〉
between cκ and Cκ for small fixed native δ (all true low states; Eψ a_p≥1−C/κ). No unsupported operator R_e² bound: both Dψ and ψ in Pδ. For vacuum local J_e=i[H,R_e], Robertson and Var R_e≤Cκ, double comm expectation ≥cκ give ||J_eφ||²≥cκ.
Upper matching order uses actual inverse electric moment on low states. For any incident plaquette cap with h_p≤B/κ, conditional reference Haar e fiber cap volume≤C(B/κ)^{3/2}. Local projector R_e≤r kernel diagonal Σ_(n+1≤r)(n+1)^2≤Cr³. HS estimate with cap and actual coherent thermal tail gives
 ||1_(R_e≤r)ψ||²≤C(r√(B/κ))³+Ce^−cB.
For 1≤r≤√κ choose B proportional log(e√κ/r), integrate layer-cake => ||R_e^-1 ψ||²≤C/κ (more generally inverse moment p<3). This conditional reference cap estimation does not assume actual field independence.
Let Q=[R_e,V], exact Sylvester QR_e=κ[T_e,V]−½[R_e,Q], [R_e,Q]=−κΣ a_p bounded Cκ. Thus Qψ=κ[T_e,V]R_e^-1ψ−½[R_e,Q]R_e^-1ψ. In round invariant frame L_a,
 [T_e,V]=−(Δ_e V+2Σ_a F_a L_a)/(2κ), F_a=L_a V.
F_a finite fundamental shifts and ||F_a ψ||≤C√κ from actual curvature moments, Δ_e V bounded Cκ. L_a R_e^-1 bounded, commute R. Move F through L R^-1:
 F L R^-1=L R^-1 F+[F,L]R^-1+L[F,R^-1].
First bounded by C√κ on ψ, second by Cκ||R^-1ψ||. Third finite shifts; inverse difference O((n_in+1)^−1(n_out+1)^−1), outgoing L bound≤n_out+1, block coefficients ≤Cκ (Fourier shift projections), so ≤Cκ||R^-1ψ||. Hence ||Q Pδ||≤C√κ. Vacuum normalized local r_e=R_e/√κ m2 lies c..C. This is actual gauge-neutral electric return energy and local current, not uniform correlated global m2 or physical near-zero estimate.

## 3. Exact gauge physical phase averaging and variance obstruction
Independent symmetric phases σ_eθ_e give averaged U*HU=T+κΣ_p(1−a_p∏cos θ_e), U=e^{iΣ σ_e θ_e R_e}, because all four grades shift ±1. Independent Gaussian phases with variance2t give CP unital dephaser Φ_t=e^−tΣ ad_R². Exact
 Φ_t H=T+e^−4t V+κP(1−e^−4t)
      =e^−2t H_(κe^−2t)+κP(1−e^−4t).
This real gauge-neutral coupling flow is not physical Euclidean time and does not preserve low spectra. Shift property also holds for compact U(1) signed electric integer n, so double commutator/phase identity alone is not a non-Abelian mass generation mechanism (R² relation here specifically SU2).
On finite Peter-Weyl core product derivative with A=−Σad_R²:
 A(X²)−A(X)X−X A(X)=2Σ[R,X]^*[R,X] for selfadjoint X.
Differentiate Φ_s[(Φ_(t−s)H−E0)^2] and integrate; all [R,V] bounded at fixed regulator:
 Φ_t((H−E0)²)−(Φ_t H−E0)²=2∫_0^t e^−8(t−s) Φ_s Γ0 ds,
 Γ0=Σ_e [R_e,V]^*[R_e,V].
Actual dephased vacuum density ρ_t, exact
 Eρ_t D=(1−e^−4t)(κP−EV),
 Varρ_t D=(1−e^−4t)² Varμ(V)+2∫_0^t e^−8(t−s)〈φ,Φ_s Γ0φ〉ds.
Positive variance removes artificial cancellation. Each Uθ commutes R, preserving Var R_e. Robertson for J_e=i[H,R_e] in Uφ and Jensen, average double comm κe^-4s Σ μ a_p imply 〈Φ_s Γ0〉≥cκN e^-8s. Thus phase noise≥cκNt e^-8t. Trivial upper Cκ²N min(t,1). Local V L² uniform ⇒ Varμ V≤C N². Mean ≥cκN min(t,1), so relative variance ≤Cκ^-2+C/[N min(t,1)]. Fixed t and N,κ→∞, excitation concentrates near κN via Chebyshev; even t≥c/N for t≤1, Paley-Zygmund gives positive probability of native excitation ≥cκNt, outside δ=aΩ physical band. Therefore finite dephasing cannot be a coherent low-band-preserving RG method despite exact coupling relation; source preservation requires actual spectral controls.
Independent Track A derived full electric shift, R positive return, thermal Sylvester identity, phase channel, stronger local current; root checked exact identities, domains, source normalization and variance calculations. No original physical mass gap or continuum response bound.

Improved noise upper: for random phase Uθ at s, Var/inverse R unchanged. F_a=L_e V_p finitely many grade shifts d∈{±1}⁴, each phase Fourier block norm≤||F_a||≤Cκ. Since E|exp(iθ·d)−1|²=2(1−e^-4s)≤8min(s,1), sum fixed shifts and incident plaquettes gives E||F_a Uφ||²≤Cκ+Cκ²min(s,1), from vacuum actual force norm and commutator. Same Q estimate above on arbitrary Uφ with unchanged R^-1 moment yields 〈Φ_s Γ0〉≤CN(κ+κ² min(s,1)). Therefore phase noise ≤CN(κt+κ²t²) for t≤1, and relative variance≤C(κ^-2+1/(κNt)+1/N). Paley-Zygmund now gives fixed nonzero probability of energy ≥cκNt even for t≥c/(κN), mean ≥c (native O1). For t≥1 use general bounded upper as above. Physical δ=aΩ→0, so this exact phase flow leaks substantial probability even at very small phase time, not a low-band-preserving coupling transformation. Separate actual local current estimate and phase averaging reviewed independently.
