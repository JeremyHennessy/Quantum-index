# Actual source-coupled scalar angular divergence and coherent low-band upward spectral escape
23:30 UTC cycle base f90e9408269d083949700edcbd41cd269f613138. Same compact Wilson model, complete V, real profile V_q=Σ_p q_p V_p, S2=Σ_p q_p². On physical δ≤1 use previous coherent local estimates. All operators on smooth finite-volume compact states, gauge preserved. Center F=V_q−EμV_q. Unlike single face-swap-odd currents, this construction retains the homogeneous scalar symmetry.

## Positive angular Gram on every signed profile
At each edge, set x_i=√κ imaginary part of staple in U frame; exact
 K_ij V_q=(a_j x_i−a_i x_j)·Σ_(r incident e) q_r x_r
(up to the common orientation sign, fixed consistently with K=(A_j A_iᵀ−A_i A_jᵀ)U). On cap the leading polynomial is (x_i−x_j)·Σ q_r x_r. For any normalized four-coefficient q, pick |q_r|≥1/2 and j≠r; setting x_r unit and the others zero gives nonzero coefficient ±q_r. Uniform sublevel volume of the sum of squared pair polynomials tends to zero on a fixed bounded cap by compactness: a contradictory subsequence converges in coefficients to a nonzero polynomial, whose zero set is null. Exact cap error O_R(κ^-1) uniform. Private-link 12D Sobolev on actual coherent low ψ gives probability bound C_R times sublevel volume^(1/6) in scaled coordinates; thermal tails choose fixed R so cap probability≥3/4. Consequently EψΣ_{pairs}(K V_q)²≥c||q_local||². Upper bound from actual thermal moments. Summing edges:
 c S2 ≤ EψΣ_(e,ij)(K_ij V_q)² ≤ C S2,
for **every** normalized coherent low ψ, any real signed q, with constants independent of volume. No inference that any partial color energy is physical.

## A scalar source-specific derivative dual
Define b_q,e=Σ_pairs (K_ij V_q)K_ij (vector), B_q=b_q·∇+½div_Haar b_q. Each K divergence free. B is skew, iB Hermitian in finite-state matrix elements. Covariant scalar geometry (sum all pairs and edges; constant q for homogeneous scalar) makes B preserve gauge and scalar symmetries. Local moments |K|²≤C(h_i+h_j), KV_q controlled by thermal x moments give EψΣ |b_q,e|²≤Cκ^-1 S2. Exact ground skew polarized identity
 〈φu,B_q φv〉=½ Eμ b_q·(bar u∇v−v∇bar u).
Global Dirichlet budget gives ||Pδ B_q Pδ||≤C sqrt(δ S2). For arbitrary form u, v=1 gives |〈φu,B_qφ〉|≤C sqrt(S2)||D^1/2(φu)||. Hence
 ||D^-1/2 B_qφ||² ≤ C S2.
The physical inverse fifth is paid for the genuine scalar vector D² B_qφ: native spectral integral ∫λ^-5 dμ_(D²Bφ)=∫λ^-1 dμ_(Bφ)≤CS2. At ||q||₂=1 under actual a^-5 squared normalization and physical λ/a, the factors a^-5 a^5 cancel. This does NOT pay inverse fifth for Bφ, (D/a)² Bφ, or the original complete signed homogeneous stress, whose off-diagonal vacuum source is 2Fφ.
Crucially, unlike the odd current, scalar Bφ has nonzero uniform actual source pairing:
 〈V_qφ,B_qφ〉 = ½∫V_q div(b_q φ²) = −½ Eμ Σ (K V_q)².
The Gram estimate gives magnitude ≥c S2. This is an integrated signed pairing, not positivity on each spectral interval; it can be carried by high native excitations. For scalar homogeneous q this genuinely connects to original magnetic source, but does not give an upper estimate on its low-frequency projection. No circular division by an unproved physical energy threshold.

## Coherent band escape: exact spectral cancellation of internal odd moments
Separately, the prior transported opposite-edge IBP works on every actual low ψ using local raw kinetic, without replacing ψ by vacuum. For each plaquette p, opposite edge f and marked edge e, transported frame gives 3κ q_p Eψ a_p = Eψ Σ_axis L̃_f B_e^q with B_e^q the magnetic force. Weighted Haar integration and Cauchy with local raw kinetic Oκ yield Eψ|B_e^q|²≥cκ q_p² because Eψ a_p≥1−C/κ. Finite cover and local upper moments imply c S2≤〈ψ,R ψ〉≤C S2, R=[F,[H,F]]=κ^-1|∇V_q|².
For finite-rank P=Pδ, X=(1−P)FP, A=PFP, D_P=PDP, exact
 PRP=[A,[D_P,A]]+2X* D_out X−{D_P,X*X}.
Trace internal double commutator vanishes. Therefore
 2Σ_(j∈P,k∉P)(λ_k−λ_j)|F_kj|²=Tr_P R≥c S2 rank(P).
No assumption that F restricted to low sector is small. Each eigenstate has positive total upward first moment ≥cS2/2, but only trace removes internal transitions.

Third odd relative moment has analogous strict outside positivity. C_q=[H,V_q] skew. R3=−[C_q,[H,C_q]], in eigenstate j expectation 2Σ_k(λ_k−λ_j)^3|F_kj|². Actual fixed-link derivative commutator estimate extends from vacuum to all coherent δ≤1: kinetic part order ≤2 with coefficient and first derivative bounded C κ^-1 r_i r_j (r_i local profile magnitudes, finite incidence); integrate by parts against ψ, local raw kinetic Oκ. Magnetic terms controlled by κ^-1 B_q² and κ^-2 B_q B^V Hess V_q with actual moments. Thus |〈ψ,R3ψ〉|≤C S2. Sum over P: internal terms cancel by antisymmetry, hence
 2Σ_(j∈P,k∉P)(λ_k−λ_j)^3|F_kj|²≤C S2 rank(P).
Subtract >B tail by ≤C S2 rank/B² with fixed native B large gives upward energy-weighted escape above the top of P, with differences ≤B, at least c' S2 rank. For fixed local profile support we also have uniform ||FP||²≤C_support S2; remove differences <b by this mass bound to obtain nonzero intermediate native annulus [b,B]. For homogeneous normalized profile no such uniform m0 bound assumed; no b obtained. This is rank-averaged upward escape, not a lower bound on every transition or spectral threshold. The same budget can coexist with arbitrarily small scalar low-mode weights or hidden neutral states.

## Falsification and next target
In free transverse Maxwell oscillator modes H with ω² stiffness, for quadratic magnetic V the vacuum force-square off-diagonal amplitude is (2ω)²/2 times V's pair-creation amplitude. Thus the corresponding even return 128V−4R becomes (128−2(2ω)²)V in the quadratic leading regime, not an infrared suppression. Low ω response survives. The paid source derivative and large upward moments therefore cannot alone establish mass generation. The exact compact exterior V_6 identity from this cycle makes joint physical low spectral response of V and V_6 the decisive unresolved target, especially normalization of their difference and any actual sign-cancellation estimates, not another generic force moment. Gapless log-soft weights, hidden states and extensive near-ties remain admissible to the abstract moment inequalities.
Independent referee verified angular Gram and sign, coherent force and odd trace identities. Root exact-rational fixture verifies compact rotations/Gram, block-trace cancellation, and free-mode scaling. No continuum result or external review.

## Stronger nondegenerate susceptibility and coherent scalar cross-escape
The signed overlap and known m1(Fφ)≤CS2 give by spectral Cauchy:
 c S2≤|〈Fφ,Bφ〉|≤sqrt(m1(Fφ))||D^-1/2 Bφ||.
Hence c S2≤||D^-1/2 Bφ||²≤CS2 for all profiles, including homogeneous scalar. The derivative surrogate's full positive-frequency inverse fifth is nondegenerate; this lower bound need not lie in the physical interval (0,1], and cannot establish a gap.

Weighted divergence formula strengthens the actual B norm, including entire coherent band. In metric g=κg_round, b components scale √κ and derivatives of b have expected squared norm ≤CS2 (K thermal Lp=Oκ^-1/2, ∂K bounded; exact KV_q thermal Lp=O(q_local), ∂KV_q=O_Lp(√κ q_local); finite incidence). Also Eψ|b|_g²≤CS2, deterministic |b|_g²≤Cκ³S2. Since Bψ=φ[b·∇u+½u div_μ b], use weighted vector identity
 Eμ|div_μ(ub)|² = Eμ tr(∇(ub)∇(bar u b)) + Eμ(Ric_g−2Hess_g logφ)(ub,bar u b)
≤ Eμ||∇(ub)||²+C Eμ|ub|².
This uses prior actual semiconvex Hess, positive compact Ricci and integration by parts (split real and imaginary). Expanding both the divergence product and derivative product bounds ||(div_μ b)u||² by CS2+C Eμ|b|_g² |∇_g u|². Thus ||B Pδ||²≤CS2(1+κ³δ), uniformly for δ≤κ^-3, including δ=aΩ on logarithmic path. In particular vacuum norm ≤CS2.

Exact [V_q,B_q]=−Σ(KV_q)², so P[V,B]P≤−cS2P. With same P and X=(1−P)FP, Y=(1−P)BP, trace over P:
 −2 Re Tr(X*Y)=−Tr_P[V,B]≥cS2 rank(P).
Internal commutator trace is zero. The trace high-difference part (λ_k−λ_j>B0) has abs ≤ (Σ high |F_kj|²)^1/2 ||Y||_HS ≤ C S2 rank(P)/√B0 by first-moment escape bound and coherent B norm. Therefore for a fixed B0 large, scalar cross-overlap of F and B into outside low band with positive differences ≤B0 has a strict signed rank-averaged magnitude lower cS2 rank(P). For fixed local profile, the vacuum cross below b is at most ||Fφ|| ||P_b Bφ||=O(√b S2), giving real intermediate native cross; no uniform dense small-difference removal established. This is a true original source-coupled scalar mechanism, not merely current norm, but still wrong direction for the needed upper bound on low physical weight.

## Exact scalar mobility interpretation and relative-gradient issue
With g=κg_round define tensor M_e=κΣ_pairs K⊗_round K (as endomorphism on tangent vectors), so b=M∇_g V_q. Then Bφ/φ=½div_μ(M∇_g V_q)=−D_K V_q, D_K positive weighted-form mobility generator −½div_μ M∇_g. This makes the paid derivative explicitly source-specific. Pointwise M≤Cκ I, hence D_K≤Cκ D as ground forms. Exterior determinant bound from 23:15 supplies only very small good-frame stiffness and absolute kinetic exclusion of bad exteriors. The latter has a remainder of order δ in ground gradient energy, comparable to the ENTIRE low-band gradient budget; it does not establish a small relative bad-gradient portion. Neither form comparison nor replacing D_K by D inside spectral powers is justified. The comparison of original complete low source to this derivative surrogate is the exact next missing ingredient, not the mere existence of an inverse moment.
