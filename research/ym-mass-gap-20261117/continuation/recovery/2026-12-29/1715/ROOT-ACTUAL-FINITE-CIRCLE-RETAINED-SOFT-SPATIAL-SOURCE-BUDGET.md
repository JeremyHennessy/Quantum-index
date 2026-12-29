# Actual finite-circle retained soft-spatial source budget from the original signed Matsubara f-sum

2026-12-29 17:15 UTC, base ef40874a65222f55ca227e230897a2e53df0f916. Track A C/D1. Follows the full Gauss integrated PSD transverse path transfer proved at 17:00, not a Perron-only approximation or seam identity conditioning. This supplies a new quantitative bound on the *actual source-weighted spatial detunings*, including all common spatial transfer levels and original thermal period. It does not establish the physical H gap or complete physical E_rest.

## 1. Actual global temporal response bound: all common physical energies

Use finite compatible rectangular nondegenerate periodic spatial box of normal length L≥4 and transverse area A (number of sites in a slice, N=AL); native time period B. Actual compact H=K/(2κ)+V, V=κΣ_p h_p, physical Gauss Gibbs state ρ=e^-BH/Z. Let χ(t) be real periodic smooth mean-zero time profile and g its mean-zero primitive g'=χ. Actual FK magnetic path is bounded at fixed regulator. Assign magnetic R_x(t) to x-bond as all xy/xz plaquettes within it plus half of adjacent slice yz terms, so Σ_x R_x(t)=V(t) exactly. F_x=A^-1/2 ∫χ R_x dt, F=L^-1/2 Σ_x F_x. F is the actual native magnetic-root time-profile source. For global J=V−Tkin=2V−H, ordered operator-defined two-point integrated against the same mean-zero χ has variance exactly 4 Var F (and physical factor |b_root|² if specified). H portions are time-independent by trace cyclicity, including cross terms. No assertion that conditioned local electric insertions equal V, no coupling-derivative contact from this operator covariance, no removal of thermally populated near-ties.

Write C(τ)=Trρ V(τ)V(0)−(TrρV)^2 for 0≤τ≤B with Euclidean time ordering; Ĉ_m=∫_0^B e^{iω_mτ} C(τ)dτ (unnormalized), ω_m=2πm/B. In true physical eigenbasis with p_i=Z^-1 e^-B E_i, d_ij=E_j−E_i, direct finite-regulator spectral formula for m≠0:
 Ĉ_m = Σ_ij (p_i−p_j) d_ij |V_ij|²/(d_ij²+ω_m²) ≥0.
Equal-energy terms vanish for nonzero harmonic. This may be proved first with bounded spectral cuts in positive terms, then monotone convergence; f-sum finite from bounded smooth compact magnetic insertion and trace smoothing. As each summand is nonnegative,
 Ĉ_m ≤ Trρ[V,[H,V]] / ω_m².
Exact double commutator on smooth core is κ^-1 Σ_e |D_e V|². A plaquette h=1−Re tr/2 has |D_e h|²≤2h on incident links, finite incidence Cauchy gives κ^-1 Σ_e |D_e V|²≤C V as a multiplication operator, independent κ and volume. Therefore Ĉ_m ≤ C〈V〉/ω_m², completely original law. For g and χ Fourier coefficients χ_m=B^-1∫χ e^-iωt, χ_m=iω_m g_m. By translation in Euclidean time, convolution and Parseval:
 Var F = (B/N) Σ_{m≠0}|χ_m|² Ĉ_m ≤ C〈V〉/N ∫_0^B |g|² dt =: P_χ.
One may use trivial 〈V〉≤2κ P (P=#plaquettes); in the established actual native electric/magnetic energy regime 〈V〉/N≤C, so P_χ≤C∫g² independent of spatial box and κ in that regime. This derivation needs no tilted pressure approximation, and the exact measured 〈V〉 remains in the bound if available.

## 2. Exact anchor measure for the retained full Gauss transverse spatial transfer

Let T be the actual positive semidefinite Hilbert-Schmidt transverse bond kernel on slice law ν, full seam variables included (17:00 proof). Z_L=Tr T^L>0; overall scalar factors cancel. M is the bounded symmetric bond kernel Z(η,ξ) times actual conditional expectation of F_x (normalization 1/√A already included), fix real χ. Center M0=M−(Tr(M T^(L−1))/Z_L)T. Let C_ret(r)=Cov(F_x,F_{x+r}) for distinct bonds r=1,...,L−1. Conditional x-bond path independence given all transverse paths/seam variables gives precisely the retained mean covariance for each distinct pair. The exact trace is
 C_ret(r)=Z_L^-1 Tr(M0 T^(r−1) M0 T^(L−r−1)) ≥0.
The r=0 term C_loc=Var F_x contains both retained-mean variance and genuine conditional path innovation; no omission. Spatial periodic translation implies Var F=C_loc+Σ_{r=1}^{L−1} C_ret(r). Thus no terms can be discarded by asserted cancellations at spatial distinct bonds.

Take eigenvalues λ_i≥0 of T, including any null space. If λ_i,λ_j>0 let d=|log λ_i−log λ_j|. Group symmetric pair contributions (the eigenbasis M0 satisfies Hermitian symmetry):
 at r=1 define finite positive anchor measure ν1 over d with total C_ret(1), weighting λ_i^(L−2)|M0_ij|²/Z_L summed over all i,j (convention i/j swapped harmless). For exactly one λ zero, assign d=∞; r=1 or L−1 potentially nonzero (T^0=identity, also on kernel). Both-zero term vanishes for L≥4. HS and positive T bound absolute trace sums. Then exactly
 C_ret(r)= ∫ K_{r,L}(d) ν1(dd),
 K_{r,L}(d)=cosh((L/2−r)d)/cosh((L/2−1)d)
 for finite d, including d=0 with ratio1; d=∞ has ratio1 at r=1,L−1, and0 at internal separations. This measure covers all spatial common transfer energies, not just ground-to-excited, and includes any equal log eigenvalue contribution; temporal nonstatic profile is not an assumption that spatial d=0 vanishes.

Sum all distinct separations:
 S_L(d)=Σ_{r=1}^{L−1} K_{r,L}(d)
       =sinh((L−1)d/2)/[sinh(d/2) cosh((L−2)d/2)]
       =1+coth(d/2) tanh((L−2)d/2),
 S_L(0)=L−1, S_L(∞)=2.
By elementary tanh bounds min(x,1), coth comparisons, uniformly for L≥4 and d≥0,
 c min(L−1,1+1/d) ≤ S_L(d) ≤ C min(L−1,1+1/d).
This is exact at every finite spatial period with no Perron or infinite-volume exchange.

Combining actual temporal f-sum with spatial positive transfer yields the new positive retained spatial inverse-detuning budget:
 ∫ S_L(d) ν1(dd) = Var F−C_loc ≤ P_χ−C_loc ≤ P_χ.
For any η≥0, the marked soft spatial weight obeys
 ν1([0,η]) ≤ C max(1/L,min(1,η)) P_χ.
The η=0 case is exact ν1({0}) ≤ (P_χ−C_loc)/(L−1). More generally subtract *actual measured* resolved spatial weight, without a signed comparison:
 ν1([0,η]) ≤ [P_χ−C_loc−∫_(η,∞] S_L(d)ν1(dd)] / inf_{0≤d≤η} S_L(d).
The bracket nonnegative for a valid upper and exact deductions. No independent-frame variance or replacement source may be used. This gives a genuine all-common spatial soft-weight upper at the original period, with an explicit residual interface. It may also bound C_ret(r)≤P_χ/min(r,L−r) from monotonicity of K through the center and nonnegative summands.

## 3. Fixed-cutoff spatial Perron limit and exact same-bond deduction

At fixed κ,B and fixed transverse size, the actual T and M are fixed as L increases through compatible periodic normal lengths, same orientation and slice normalization. Strictly positive bounded kernel gives a simple Perron eigenvalue λ0>0 and gap in *this regulated spatial transfer*, not a uniform gap. PSD assures all other eigenvalues in [0,λ0). Consequently for fixed r and L→∞ (HS trace and spectral gap at that fixed regulator),
 C_ret(r)→〈M_c φ0,(T/λ0)^(r−1) M_c φ0〉/λ0²,
 M_c=M−〈φ0,Mφ0〉T/λ0, φ0 normalized.
φ0 component vanishes. Conditional local variance limit follows similarly from bounded same-bond second moment kernel. The uniform bound in §2 plus Fatou of positive distinct r and mirror terms gives
 2∫_[0,1) (1−q)^−1 ν_P(dq) ≤ P_χ−C_loc,∞,
 ν_P(dq)=λ0^-2〈M_c φ0,E_(T/λ0)(dq) M_c φ0〉.
Here use a uniform upper for P_χ when taking L, e.g. the prior actual moment regime bound C∫g². No interchange of B→∞, transverse size growth, or physical continuum. This is a source-specific spatial susceptibility estimate with conditional innovation paid explicitly, not an operator norm gap/Doeblin argument. It is compatible with the crude actual transfer mixing and prior nonstatic retarded screening.

## 4. Physical price remains unpaid

For χ=√2 cos(ω_m t)/B, ∫g²=1/(B ω_m²). Thus native ν1([0,η])≤C max(1/L,min(1,η))/(B ω_m²) in the established moment regime. This controls the actual retained spatial detuning d=|log λ_i/λ_j|, not physical temporal Hamiltonian Bohr frequency. It includes all original thermal energies and temporal high-frequency response, and cannot turn into a temporal mass-gap bound just because T is positive or spatial eigenpairs separated. With conventional illustrative B∼h^-1, ω_m∼h Ω, L∼h^-1, η∼h Q, right hand side is order (max(1,Q))/Ω² in native root units, not o(1). The complete signed source physical factor 4|b_root|² must multiply (e.g. h^-5 engineering); actual running factors and arbitrary owner physical clock kept separate. No new physical near-zero source suppression, unweighted vacuum E_rest, inverse fifth or common threshold. The missing estimate is a stronger interacting upper on the residual P_χ−C_loc−resolved spatial contribution, or actual physical temporal low-weight estimate not obtained by this spatial detuning projection.

Preserve negative controls: massless Maxwell satisfies analogous local f-sum and nonnegative spatial representation; hidden temporal low-weight and gapped thermal near ties remain; an exact low spatial anchor bound does not identify temporal spectrum. No claim of original mathematical priority or external review.

## 5. Coupling-averaged actual weaker physical-scale cost (not canonical θ)

There is a stronger bound for the selected harmonic in a different, explicitly inherited averaging regime. For χ=√2 cos(ω_m t)/B, exact Var F=Ĉ_m^V/(BN). Conservation gives Ĉ_m^J=4 Ĉ_m^V for m≠0. The positive spectral summands imply Ĉ_m^J/N≤K_B(J/√N) for the centered signed Kubo covariance integrated at m=0: the nonzero-difference kernel d/(d²+ω_m²) is ≤1/d with appropriate signed p_i−p_j, and static centered covariance is nonnegative at m=0. Thus at each θ log-coupling shift,
 ν1,θ^V([0,η]) ≤ C max(1/L,min(1,η)) K_B,θ(centered J/√N)/(4B).
Prior actual Dec26 18:45 unweighted Kubo saturation (fixed physical spatial volume, B≫log κ and uniform nearby log shifts under its hypotheses) established ∫φ(θ) K_B,θ→e_M for nonnegative normalized smooth φ, including a suitable shrinking nearby average as stated there. Therefore
 ∫φ(θ) ν1,θ^V([0,η]) dθ ≤ C max(1/L,min(1,η)) (e_M+o(1))/(4B).
At L,B comparable h^-1 and η comparable h this is O(h²) in averaged native root units, genuinely stronger than the O(1) crude f-sum bound. It holds for the actual finite spatial circle and all common spatial transfer levels, source normalization unchanged before physical calibration. This is a direct consequence of a prior actual averaged Kubo estimate and new anchor geometry, not pointwise coupling bound or replacement of prescribed θ=0. The physical factor (e.g. engineering h^-5 for squared source) is not paid and the spatial detuning is not a physical temporal frequency. No proof of uniform θ pointwise control or stronger temporal inverse moment.

One can also use the exact positive temporal deduction without averaging. Ĉ_m^V=ω_m^-2(T_f−J_m) with T_f=Trρ[V,[H,V]], J_m=Σ_ij(p_i−p_j)d_ij |V_ij|² d_ij²/(d_ij²+ω_m²) ≥0. A literal measured high temporal contribution to J_m can be subtracted before the exact positive spatial deductions in §2. This is an explicit two-stage budget, not independence of the two spectral decompositions or a signed difference of spatial measures at different harmonics. Quantitative residual at physical units remains the missing input.

For clarity the complementary Kubo deduction is also exact and includes static signed weight, not just the V diagonal: writing J_c=J−TrρJ,
 K_B(J_c/√N)−Ĉ_m^J/N
 = (B/N)Σ_{d_ij=0}p_i |(J_c)_ij|²
   +(1/N)Σ_{d_ij≠0}[(p_i−p_j)/d_ij] [ω_m²/(d_ij²+ω_m²)] |J_ij|² .
All displayed terms nonnegative; static includes degeneracies as well as ordinary diagonal. This expresses precisely which additional independently paid temporal weight may be deducted from the coupling-averaged budget. It is not a license to identify spatial d with physical temporal d_ij.

The inherited log-coupling average is [December 26 18:45 actual weak-bare energy and unweighted coupling average](../../2026-12-26/1845/ROOT-ACTUAL-WEAK-BARE-ENERGY-AND-UNWEIGHTED-COUPLING-AVERAGE.md), relying on [the earlier native positive signed f-sum spectral limit](../../2026-12-26/1830/ROOT-ACTUAL-POSITIVE-SIGNED-STRESS-NATIVE-FSUM-SPECTRAL-LIMIT.md). These preserved prior local reports enter this synchronization as archived dependencies, not as new cycles or claims of physical continuum.
