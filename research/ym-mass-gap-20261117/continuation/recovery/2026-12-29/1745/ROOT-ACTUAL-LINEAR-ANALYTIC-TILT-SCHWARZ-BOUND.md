# Removal of the retained Poisson shot term by direct complex linear-source pressure

2026-12-29 17:45 UTC cycle; actual start 17:44:39, base c33f5fc232d9f51afa4f72ccb6b0d77a71e148be. Track A C/D1. Classical Schwarz–Pick analytic inequality used as such, no originality claim. Main new result: actual full continuous-time mean-zero bond source relative form on low spatial absolute band controlled by primitive pressure alone, no Poisson count variance and no independent-time Haar qmax. Second section translates the analytic method to genuine original temporal-H vacuum pulse and identifies exact remaining infrared scaling. No physical gap or external review.

## 1. Direct linear tilt of actual full retained bond

At fixed native B,κ, transverse area A, use full Gauss integrated transverse retained path transfer T≥0, actual Hilbert–Schmidt kernel Z(η,ξ), slice law ν. All source orientations and seams retained. Define A_x=A^-1/2∫_0^B χ(t) R_x(t)dt, R_x=all xy/xz plaquette action on bond plus half yz on neighboring slices, χ smooth real periodic mean-zero, g'=χ meanzero, I=∫g². A_x bounded at each fixed regulator. Full magnetic root L^-1/2 Σ_x A_x equals the actual homogeneous signed nonstatic operator response up to factor2 by H conservation only for the same zero-mean profile; this does not replace the conditioned local kinetic insertions. Real reflected bond mark yields symmetry in η,ξ. Exact mean zero of both ring and Perron marks follows from actual full-seam temporal shift, not a chosen artificial center.

Introduce the *full linear* complex tilt
 T_z(η,ξ)=Z(η,ξ) E[e^(−z A_x)|η,ξ].
No Poisson reweighting, no site/cross separate approximation. At fixed B,κ,A total heat prefactors bounded and A_x bounded, hence entire HS-valued in z by dominated kernel series. M=−T'_0 is exact original source, real selfadjoint. Pointwise |T_z(η,ξ)|≤ T_Re z(η,ξ), so for complex f,g, absolute bilinear norm domination gives ||T_z||≤||T_Re z||. Real tilt T_s is symmetric with strictly positive kernel; PSD when scaled real Wilson couplings positive, but for norm and even trace limit selfadjointness suffices. In particular linear tilt is not its exponential-in-coupling counterpart; no compensating marked count term arises.

At fixed transverse and B,κ, original even normal ring of length L gives
 Tr T_s^L / Tr T^L = E_original exp(−s Σ A_x)
 ≤ exp(K L s²), |s|≤s_*.
By prior actual joint oscillatory primitive pressure, K=C I, s_*=c√A/(√B||g||∞), in its named pressure regime and compatible normal lengths. Exact proof: each plaquette coefficient ≤|s|/√A including half-yz sums; Σ primitive squares ≤C L s² I; actual prior smallness B max primitive²≤c. Prior fallback with pointwise Γ bound K=Cκ I valid all real s and compatible finite geometry without named-pressure smallness. It follows that along unbounded even L with same retained operators and original applicable pressure, ||T_s||≤λ0 exp(Ks²), λ0=||T||. This uses even Schatten norm limit at fixed complete transverse/temporal regulator, not a physical volume interchange. κ fallback always has this fixed-cross-section even ring sequence.

For P=1_[λ0e^-d,λ0](T), d≥0, and any nonzero u∈P, form scalar entire
 F_u(z)=〈u,T_z u〉/〈u,T u〉, F_u(0)=1,
 |F_u(z)|≤exp(d+K (Re z)²).
On disk |z|≤r≤s_*, M_r=e^(d+K r²). Schwarz–Pick at z=0 for F_u(rζ)/M_r gives
 |F'_u(0)| ≤ (M_r−M_r^-1)/r = 2 sinh(d+K r²)/r.
The zero case d=K=0 follows by limit; if I=0 source identically zero. Since F'_u(0)=−〈u,M u〉/〈u,Tu〉, and T^-1/2 on finite near-top band is legitimate, for 0<d≤1 choose r=min(sqrt(d/K),s_*) to obtain
 ||P T^-1/2 M T^-1/2 P|| ≤ C [√(K d)+d/s_*].
For d=0 let r→0 (actual meanzero). Universal fallback s_*=∞, K=CκI gives C√(κ I d); named pressure K=CI gives C√(I d)+C d√(B/A)||g||∞. For larger d a valid finite bound from any r is explicit above; one may use Cauchy M_r/r as alternative. No Poisson shot κ∫χ², no artificial e^(d/2) site anticommutator penalty, no reference-density factor. This is one complete actual source operator estimate. It improves the Dec29 17:30 positive marked pressure upper, and does not contradict the 17:15 actual high-irrep all-state relative-form obstruction: d is a selected low absolute spatial band. Analyticity, exact linear coupling and near-saturation F(0)=1 are indispensable. The improvement is independent of any raw count variance control.

### Finite normal circle retained penalty (do not substitute Perron)
For the actual fixed even L original period, complex kernel domination also gives
 ||T_z||_{S_L}^L=Tr[(T_z^* T_z)^{L/2}] ≤ Tr T_Re z^L ≤ Z_L exp(KL (Re z)²).
Just expand cyclic alternating kernel integral, take absolute values using real reflected symmetry; all bounded at finite regulator. Define ℓ=log(Z_L^(1/L)/λ0)≥0. Now disk bound for F becomes e^(d+ℓ+Kr²), and same argument with d'=d+ℓ, if d'≤1, yields C(√(K d')+d'/s_*). No uniform physical bound on ℓ given. This finite-circle inequality is independent of any unqualified long normal length limit. If using fixed transverse Perron pressure to bound norm, actual finite circle low-low source contribution at distinct distance r remains exact:
 Σ_(i,j∈P) |A_rel,ij|² λ_i^r λ_j^(L−r)/Tr T^L ≤ ||A_rel||² Tr_P T^L/Tr T^L
by weighted AM–GM of eigenvalue powers and row/column sums, same profile center zero. No control of ratio-only low detunings far below absolute top, same cell or high band. No physical spatial gap.

The improvement removes the Poisson shot term *mathematically from this bound*. This is not a claim the raw positive marked count has no shot variance; companion actual calculation shows why count route itself pays it. In physical example χ=√2 cos(ωt)/B, I=1/(Bω²), d∼h, B~h^-1, ω~h gives Kd∼κ (fallback) or O(1) named, not small relative to physical b. For ω native fixed, Kd∼κ h² or h², genuine native improvement. None implies low temporal physical Bohr suppression.

## 2. Original-H temporal pulse counterpart; exact mechanism still only gives weak scale

To avoid treating spatial detuning as physical energies, test the same analytic scheme directly on actual finite spatial Hamiltonian. Here N=#sites and A0=V/√N (distinct notation from transverse area). The full original centered signed vacuum source is ±2 b_root (A0−〈A0〉)ψ with prescribed b_root. Actual compact physical H=K/(2κ)+V, D=H−E0≥0. For smooth symmetric real profile χ(t)=χ(B−t), t∈[0,B], ∫χ=0, primitive g(t)=∫_0^t χ, so g(0)=g(B)=0 (do not subtract its mean here). Define
 S_z=e^(B E0) time-ordered exp[-∫_0^B(H+z χ(t) A0)dt].
Actual FK kernel (full positive kinematic semigroup and its gauge invariant physical restriction), entire norm analytic at fixed regulator since A0 bounded, complex |kernel| domination by real tilt. Real s similarity with u=e^(−s g A0)v cancels time-dependent source; v'=−H_g v with H_g=e^(s g A0)He^(−s g A0), hermitian part H−s²g² Γ(A0) on compact smooth core. Since κ^-1|∇V|²≤C V from actual plaquette local gradient, Γ(A0)≤ C V/N. Hence H−s² g²Γ(A0)≥(1−C s²g²/N)H for |s|≤s_0=c√N/||g||∞. Use actual E0/N≤C from established compact narrow trial (full kinematic positive vacuum gauge invariant). Time-dependent energy inequality and endpoints similarity identity show
 ||S_s|| ≤ exp(C s² I), I=∫g²,
 independently of volume and κ in the stated native vacuum energy regime, no thermal trace/cooling bound. Full gauge invariance of multiplier and dynamics preserved. For complex z norm bound follows from positive full kernel (restriction to physical by projection or invariance, not arbitrary signed kernel). Use bounded analytic Dyson perturbation, compact smooth core and parabolic form energy estimate to justify norm inequality without a finite spin truncation. Symmetric χ implies S'_0 selfadjoint by time reversal of the Duhamel integral.

For P'=1_[0,δ'](D), F_u(z)=〈u,S_z u〉/〈u,e^-BD u〉 and d=Bδ'. Same Schwarz–Pick as above gives for d≤1 relative derivative M_tem=−S'_0:
 ||P' e^(BD/2) M_tem e^(BD/2)P'|| ≤ C(√(I Bδ') + Bδ'/s_0).
This is a direct original temporal-H low absolute band estimate, no spatial transfer-to-temporal identification or Poisson features. However mean-zero temporal profile has a vanishing low-energy multiplier. For vacuum-to-E>0:
 〈j,M_tem ψ〉 = 〈j,A0ψ〉 ∫_0^B χ(t)e^{−(B−t)E}dt.
For χ(t)=√2 cos(2πt/B)/B, g(t)=√2 sin(2πt/B)/(2π), I=B/(4π²), ||g||∞=√2/(2π). Exact multiplier is √2 E(1−e^-BE)/[B(E²+(2π/B)²)], including sign and finite period. Relative operator includes e^(BE/2) multiplying it. On native shell E∈[δ,2δ], choose B=1/(2δ), δ'=2δ, so BE∈[1/2,1]. Relative multiplier ≥c>0 independent δ. Thus actual pure vacuum root source shell satisfies
 ||1_[δ,2δ](D) A0ψ||² ≤ C(δ^-1+N^-1)
in this native regime, no spectral-gap assumption. This is just weak first-moment scale; not desired physical low weight. Indeed for any such mean-zero χ, integration by parts with g endpoints0 gives |relative multiplier|≤C E√(B I) for Bδ'≤1. Hence the combination of this elementary pressure √(Bδ'I) bound and the best possible pulse coefficient at E∼δ cannot yield more than weak δ^-1 scale through scalar division alone. This is a diagnostic of the bound route, not an existence claim for saturating original Wilson states.

If a genuinely stronger *actual normalized temporal-pulse* quadratic exponent K(B) could replace C I at B∼1/δ, maintaining radius, exact analytic step would pay native shell ≤C K(B) plus radius cost. For physical energy c_n D and source factor 4|b_n|² N, where b_n is physical coefficient on total V not root, δ=ε/c_n and B=c_n/(2ε), an inverse-fifth dyadic target requires 4|b_n|² N K(B) ≤ε^5 times summable dyadic factor (and radius cost paid). Present K(B)∼B has opposite dependence. This explicit criterion is for an actual interacting pressure improvement, not permission to infer suppression from a finite-order Ward/commutator identity. No relative hard-line subtraction, no physical long-time decay, no continuum zero-atom exclusion; no mass gap. Established Maxwell and hidden low-weight controls apply. Keep actual local finite-cutoff physical-H derivative distinct from spatial analogue; no exchanging required volume and continuum limits.

## 3. Actual raw vacuum pulse pressure has a curvature floor — no reliance on a presumed high-band limit

This sharpens the preceding limitation using actual interacting vacuum first/second spectral budgets. In scaled product metric g=κ times round metric, H=−Δ_g/2+V. μ=ψ² Haar, l=log ψ, L=Δ_g+2∇l·∇, D ground-transforms to −L/2. For κ large in prior actual native vacuum semiconvexity/energy regime, E0≤CN (narrow compact trial), EV≤CN and E|∇l|²=2ET≤CN; volume N=#sites, P=#plaquettes∼N. Let μ_A be unweighted original positive vacuum spectral measure of centered A0=(V−EV)/√N. Its first moment m1=(1/(2N))E|∇V|² is bounded above by C from |∇V|²≤C V. Lower: exact trace Laplacian identity Δ_g V=12(P−W), W=V/κ, so E Δ_g V≥c N for sufficiently large κ. Integration by parts against ψ² gives EΔ_g V=−2 E∇l·∇V. Cauchy with E|∇l|²≤CN then yields m1≥c>0. No physical gap, high-band limit or source variance upper assumed.

Second moment m2=(1/(4N))E(LV)^2≤C: weighted Bochner identity
 E(LV)^2 = E||Hess_g V||_{HS}² + E[(Ric_g−2 Hess_g l)(∇V,∇V)].
Actual semiconvex lower Hess_g l≥−C I from earlier compact shift proof (Dec29 15:00). Ric_g bounded for κ≥1; each local scaled plaquette second derivative is uniformly bounded, finite overlapping stencils imply deterministic ||Hess_g V||_{HS}²≤CN. E|∇V|²≤CN. Thus m2 upper uniform under that actual native regime. This uses the genuine vacuum ground form, not a classical Gibbs Hessian or iid approximation. Archived [actual prior compact Hessian proof](../1500/hessian/proof.md) gives semiconvexity and Laplacian identity. Select fixed M≥1 sufficiently large that m2_bound/M≤m1_lower/2; positivity gives ∫_(0,M] E μ_A(dE)≥c/2, even without bounding unweighted μ_A near zero.

The actual vacuum diagonal of S_s is FΩ(s)=〈ψ,S_s ψ〉, the stationary ground-transformed FK pulse mgf, FΩ(0)=1 and FΩ'(0)=0 (χ meanzero). For normalized cosine χ as above (pulse length B, distinct from any thermal cooling choice), ordered expansion gives
 FΩ''(0)=∫ Q_B(E) μ_A(dE),
 Q_B(E)=∫_0^B∫_0^B χ(t)χ(v)e^{−E|t−v|} dt dv
 =2E/[B(E²+ω²)]−4 E²(1−e^-BE)/[B²(E²+ω²)^2], ω=2π/B.
This follows by integrating the exact inner cosine convolution
 ∫_0^t cos(ωv)e^(−E(t−v))dv =
 [E cos(ωt)+ω sin(ωt)−E e^-Et]/(E²+ω²).
The kernel is nonnegative as the time covariance quadratic form, or directly by writing x=BE, a=2π:
 Q_B=2x/(x²+a²)[1−2x(1−e^-x)/(x²+a²)]≥c x/(1+x²),
 since sup_x 2x/(x²+a²)=1/a<1. Thus for B≥1 and 0<E≤M, Q_B(E)/E≥c B/(1+B²M²)≥c_M/B. The actual uniform energy-moment budget above yields FΩ''(0)≥c'/B.

Any proposed raw actual temporal-pulse pressure upper log||S_s||≤K_B s² valid in a real neighborhood of zero must satisfy
 K_B≥FΩ''(0)/2≥c'/B,
because ||S_s||≥FΩ(s)>0 and derivative at zero vanishes. On the shell δ~1/B, even an ideal raw pressure curvature bound cannot be O(B^-5 times a summable dyadic factor) in native units; true high/different-frequency pulse contributions remain and a use of the raw norm as the positive shell budget cannot distinguish them. This does NOT infer that actual low positive shell saturates this floor. It is an actual interacting lower bound on the *raw analytic proof input* with no artificial count variance, no high-band convergence premise, and no lower spectral gap assumed. Physics requires subtracting/resolving source components (or a different dynamical inequality), not merely proving a sharper estimate for the undifferentiated pulse norm. Physical source and clock calibration still carried separately.
