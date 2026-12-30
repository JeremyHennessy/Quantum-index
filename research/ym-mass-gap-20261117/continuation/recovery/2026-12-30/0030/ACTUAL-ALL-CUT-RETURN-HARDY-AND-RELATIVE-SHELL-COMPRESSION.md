# Actual complete source as all proper-color returns; global Hardy current and inverse-fifth-preserving relative shell compression
2026-12-30 00:30 UTC cycle, base 1893aa39ce841ffdf92993971a2edecff1dd4058. Actual compact periodic cubic SU2 Wilson Hamiltonian H=T+V, T=Σ_e C_e/(2κ), C_e=n_e(n_e+2), V=κΣ_p h_p, h_p=1−a_p. True positive vacuum, D=H−E0; N sites, M=3N links, P=3N spatial plaquettes. Nondegenerate periodic side≥4. On Gauss physical subspace, prior R_e=√(1+C_e)=n_e+1. Complete homogeneous J=V−T. This result preserves original positive-frequency source and true common thermal energies, without global small heat trace.

## 1. Every proper local color cut gives the same exact complete return
At vertex x with six incident half-link SU2 generators J_i (quadratic Casimir normalized to n(n+2)), define C_{x,S}=(Σ_{i∈S} J_i)^2 on nonempty proper subsets S, R_{x,S}=√(1+C_{x,S}). These commute Gauss projection (Casimir is invariant under common rotation at x; other endpoints commute) and T. Complementary cut restriction agrees on physical vectors since disjoint sums commute and J_totalψ=0. Take one representative of each complementary pair (31). A crossing plaquette at corner x has exactly one of its two incident perpendicular half-links rotated by S; fundamental coefficient shifts partial color highest label by ±1. A noncrossing plaquette is invariant under that cut rotation (both or neither). Hence [R_{x,S},[H,R_{x,S}]]=κΣ_cross a_p. Each perpendicular pair is separated by 2·2⁴=32 ordered subsets, 16 complementary representatives. Each plaquette four distinct vertices ⇒ sum cut double commutators=64(κP−V).

Sum over all subsets of six gives 32Σ J_i² +16Σ_{i≠j}J_i·J_j =16Σ J_i²+16G_x²; halve on Gauss (empty and full Casimir zero). Summing x counts each edge twice, so
 Σ_(x,S) R_{x,S}²=32κ T+31N.
Positive B_cut=Σ R_cut D R_cut satisfies
 B_cut=16κ{T,D}+31N D+32(κP−V).
Compare link B_link=κ{T,D}+3N D+2(κP−V):
 B_cut/16=B_link−(17N/16)D.
Thus ALL proper cuts' positive neutral return, divided by16, has EXACTLY same offdiagonal complete original J as single-link return, including every distinct-energy pair and high common energy, with unchanged normalization. No simultaneous projector commutation, ambient color cutoff or assumption of surviving sector suppressed. Positivity‑smoothed return from 00:15 applies with diagonal correction only. In particular B_link≥(17N/16)D on physical form, not a lower bound on D or a connected source upper.

## 2. Exact local one-sided current representation (no common-energy denominator)
A_link=Σ R_e[H,R_e]=B_link−(2κT+3N)D.
Similarly A_cut=(1/16)Σ R_cut[H,R_cut] identical to A_link by diagonal cancellation of B, ΣR². Offdiag for signed ω=λ_i−λ_j,
 A_ij=−(1+κω/2)J_ij, independent common energy; for positive ω target denominator never zero. Also A+A*=4(κP−V), A−A*=[H,Σ R²]=−2κ[H,V], so literal A=2(κP−V)−κ[H,V], local (unbounded first-order in coordinates) on smooth finite regulator core. This is complete original source as neutral local electric-current product with no independent components, exact arithmetic all frequencies. Not a conclusion that centered A low weight is small. In thermal joint pair measure for positive ω, factor (1+κω/2)^−2 exactly with full original Gibbs and source calibration. For physical ω=aΩ this tends1, no extra IR factor.

A smooth relative spectral cutoff may be written A_g=Σ R_e g(ad_H)[H,R_e], or all-cut version, using bounded local Q_e=[H,R_e] and Fourier g to average actual real-time evolution. Hard column-specific cutoff not automatically norm-controlled; use fixed common bins below. Real-time locality of bounded Q can be applied before unbounded local R with kinetic form control, but low relative cutoffs h→0 require long times ∼1/h. At shell precisions below, κ/h can exceed physical length a^-1 enormously, so no physical locality from generic LR. Keep exact complete source and cancellations.

## 3. Elementary global round Hardy, and all-energy neutral current bound
Round S³ relative to arbitrary center u0, h=1−cos θ. ∆h=3(1−h), |∇h|²=h(2−h), ∆log h=1/h−2, |∇log h|²=2/h−1. For smooth complex g, expansion and Haar IBP, small singular sphere boundary O(r) vanishing in dim3:
 0≤∫|∇g+(1/4)g∇log h|²
   =∫|∇g|²+(7/16)∫|g|²−(1/8)∫h^-1 |g|².
Thus h^-1≤8(1−Δ)=8 R² as forms; dual via weighted Cauchy, |〈f,g〉|²≤〈f,h f〉〈g,h^-1g〉≤8〈f,hf〉〈g,R²g〉, supremum gives R^-2≤8h as forms (exact global, no thermal probability or volume). Löwner-Heinz yields R^-p≤8^(p/2)h^(p/2), 0<p≤2. Apply fiberwise on each link with actual other-link staple center from an incident plaquette, arbitrary ψ. For every proper cut orbit, choose perpendicular crossing corner (K2,2,2 connected), orbit g↦rot_S(g)U makes its plaquette linear in fundamental g with translated center, pullback Casimir intertwines round Laplacian, average U,g invariant Haar and same orbit Hardy. Hence R_cut^-2≤8 h_{p(x,S)} as forms on full Hilbert space, preserving Gauss. No independence of actual law; bounded incidence selection over finite cuts/sites.
For R_e or R_cut, let X_a be invariant link/orbit generators commuting R. Q=[R,V]; exact anticommutator QR=½[R²,V]−½[R,Q]. R²=1−ΣX_a², so first term −½(Δ_orbit V+2 Σ (X_a V)X_a). Fundamental grade shifts ±1 give [R,Q] bounded Cκ, [X_a V,X_a] bounded Cκ and X_a[X_b V,R^-1] bounded in norm by Cκ||R^-1ψ|| via outgoing grade X_a norm≤R_out and inverse difference≤1/(R_out R_in). X_a R^-1 bounded. Thus same Sylvester smoothing as prior, but without restricting ψ to low band:
 ||Q ψ||² ≤ C[κ Σ_cross ⟨ψ,V_pψ⟩+κ²||R^-1ψ||²]
 ≤ Cκ Σ_incident/cross ⟨ψ,V_pψ⟩.
For link choose any incident; for cut actual crossing always exists. Each stencil finite, sum:
 Σ_e||[H,R_e]ψ||² ≤ Cκ 〈ψ,Vψ〉,
 Σ_cuts||[H,R_cut]ψ||² ≤ Cκ 〈ψ,Vψ〉.
True arbitrary energy, no global low-band or Gibbs assumption. In particular on external band λ∈[c−δ,c+δ], bound≤Cκ(E0+c+δ), and thermal average finite from actual energy. This extends previous local inverse-grade and current to all energies and actual partial-color family. For spectral P(R≤r) ≤ r² R^-2 ≤8 r² h in forms; no individual projector commutation needed, but this is low grade probability not physical energy gap.

## 4. Actual relative intermediate compression with arbitrary dyadic physical inverse-fifth error
Use either link return or normalized all-cut return B^*=B_cut/16, same offdiag. Denote weights w_r=1 or1/16 and R collection. Define
 B_c=Σ_r w_r R_r(D−c)R_r.
For λ_i,λ_j inside external window P_c=[c−δ,c+δ], nonzero transition J_ij=−(B_c)_ij/[1+κ(E_c−c)] (since ΣwR²=2κT+const). Choose δ≤min(1,1/(2κ)), c≥0. Positive inverse Sylvester on this finite-rank block S_c^-1 X=∫_0∞ e^-s e^−sκ(D−c)/2 X e^−sκ(D−c)/2 ds, norm≤(1−κδ)^−1≤2 even for signed X.

Replace B_c by B_c^win=Σw R(D−c)1_{h<|D−c|≤Λ}R. No external state removed. For outer signed relative intermediates use |lambda−c|1_{>Lambda}≤|lambda−c|²/Λ; inner ≤h. Exact compression form bound (all ψ∈P_c):
 ||P_c(B_c−B_c^win)P_c||≤C (h+Λ^-1) κ(E0+c+δ+N/κ)(1+δ²).
Indeed Σw||R(D−c)ψ||²≤δ²[2κ(E0+c+δ)+CN]||ψ||² by ΣwR² identity and T≤H; Σw||[H,R]ψ||²≤Cκ(E0+c+δ)||ψ||² by all-energy Hardy. Sum and sign both tails by absolute form. Constant independent of common energy and N. Divide by source root √N and apply inverse Sylvester: external J approximation, NOT assuming B and D commute.

For native Gibbs at inverse period β>1, partition LOWER energy λ_j into disjoint [mδ,(m+1)δ), take enlarged block [mδ,(m+2)δ] with center c=(m+1)δ for each positive ω≤δ. Every such pair fits the chosen block, no rank duplication in column weighting. For each lower eigenvector, sum over upper rows of squared matrix error ≤block norm²; multiply true p_j=e^-βλ_j/Z and dissipative 0≤1−e^-βω≤1. With exact physical root divisor and same source multiplier, native squared J error over any shell (δ/2,δ] (before a^-5) ≤
 C κ² N L_β² (h+Λ^-1)²,
 L_β=1+(N+log(eκ))/(N(β−1)),
using actual thermal energy second bound from companion entropy estimate (or crude free kinetic trace with additional logκ). For prescribed β=period/a, κ logarithmic, L_β bounded; vacuum β∞ fine. No assumption of absolute common-energy cutoff or small full heat trace. At fixed physical resolution δ=aΩ, h≪a^4/κ and Λ≫κ a^-4 make squared physically normalized error vanish (N≈a^-3); extreme cutoffs only, not physically small intermediate window.

More precisely for all arbitrarily tiny dyadic shells δ_j=δ0 2^-j≤min(1,1/(2κ)), choose independent adaptive h_j and Λ_j with
 h_j+Λ_j^-1≤ε κ^-1 N^-1/2 L_β^-1 δ_j^(5/2) 2^-j/2.
Inverse-fifth physical weight a^-5 (ω/a)^−5=ω^-5; since ω≥δ_j/2, weighted squared amplitude error over full positive-frequency dyadic nest ≤C ε² Σ_j 2^-j. No lower energy threshold assumed, no singular zero stationary atom mixed in. This is an actual source-preserving relative intermediate compression at arbitrary positive infrared resolution including inverse-five error, not an upper on retained actual source amplitude. By Hilbert norm triangle, finiteness/unboundedness of the original weighted positive-frequency response is equivalent to that of retained-shell amplitudes up to bounded error. Shell-dependent windows broaden as δ→0, Λ_j huge and h_j tiny, so no finite rank uniform or physical gap. This avoids the previous generic high-common truncation singular inverse moment failure, but does not pay retained interacting neutral sector. 
Independent referee derived global Hardy, all-energy current, verified all-cut exact combinatorics and block cover/error including dyadic inverse-five sum. Root derived all-cut return, relative spectral shell construction and physical factors. No external review or mass-gap statement.

## 5. Cleaner smooth COLUMN-relative filter with the same shell error (actual locality interface)
Write ℒ=ad_D, Q_r=[D,R_r]. A=Σw R_r ℒ R_r. Smooth retained f(s)=s[Λ²/(Λ²+s²)−h²/(h²+s²)], 0<h<Λ, A_{h,Λ}=Σw R_r f(ℒ)R_r=Σw R_r [g_Λ(ℒ)−g_h(ℒ)]Q_r, g_b(s)=b²/(b²+s²). Exact Fourier g_b(s)=∫(b/2)e^-b|t| e^{its}dt. Erased inner f_h(s)=s g_h(s), Fourier L1 norm h. For external P_c, row/column Cauchy, D commutes P, gives ||P Σw R f_h(ℒ)R P||≤C h κ(E0+c+δ+N/κ). No domain issues on finite spectral vectors (R bounded relative H^1/2).
Erased outer f^out_Λ=s³/(Λ²+s²)=s² r_Λ(s), r_Λ=s/(Λ²+s²), Fourier L1=1/Λ. On matrix element i,j with s=λ_k−λ_j, ω=λ_i−λ_j, s R_ik=−Q_ik+ω R_ik. Therefore exact
 Σw R f^out_Λ(ℒ)R =−Σw Q r_Λ(ℒ)Q+[D,Σw R r_Λ(ℒ)Q].
Compressed norm first≤Cκ(E0+c+δ)/Λ by Hardy all-energy current and row/column Cauchy for bounded time automorphism. Second ≤2δ times compressed mixed norm≤Cδ κ(E0+c+δ+N/κ)/Λ. This supplies same block error O((h+Λ^-1)κ(N+c)) in small δ, for a COMMON smooth frequency-difference cutoff acting on column-relative intermediate energy, not frozen midpoint. Original J positive-frequency amplitudes from A divided by 1+κω/2≥1, error no amplified denominator. Same bin/Gibbs/dyadic inverse-five proof applies.

Actual local bounded Q (norm Cκ) permits real-time LR control of τ_t(Q) before unbounded left R; if restrict to |t|≤T, tail ≤Cκ exp(−hT), local radius R_loc truncation inside T error ≤Cκ exp(CκT−μR_loc); sum after external P Cauchy ≤C κ^(3/2) sqrt[N(E0+c+δ+N/κ)] times the dimensionless exponential precision factors (Q norm Cκ counted once). For required inverse-five h tiny ∝δ^(5/2)/(κ√N L_β), need T≥h^-1 log precision, R_loc≳κT greatly exceeds fixed physical length a^-1; no useful physical-scale locality from this smooth cutoff alone. Outer-only large Λ filtering short time is local but leaves low relative neutral returns. This exact smooth column-relative compression is an actual route preserving signed source under arbitrary common energies, not proof of physical propagation.

Summed Robertson on any unit ψ with actual ⟨H⟩≤C0N (not necessarily low or eigenstate): sum link double commutator 4(κP−EV)≥cκN for κ sufficiently large, Σ Var_ψ R_e≤2κET+M≤CκN; Cauchy Robertson gives Σ||[H,R_e]ψ||²≥cκN. Hardy upper ≤CκEV≤CκN. Exact same order up to cut constants for all proper cuts. Actual thermal density at physical β satisfies EρH=O(N), with exponentially small high energy beyond C0N by entropy cap. This proves electric-current activity persists uniformly on actual extensive-energy windows but no lower or upper on connected low Bohr weight; do not equate activity with mass gap.
