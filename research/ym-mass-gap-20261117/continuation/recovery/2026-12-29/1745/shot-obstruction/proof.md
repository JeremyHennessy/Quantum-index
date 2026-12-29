# Actual full-Gauss Poisson shot variance and continuum site-source Schur obstruction

Dec29 17:45 UTC, base c33f5fc. Additive Track A complement to root direct complex linear-tilt analytic estimate (which avoids Poisson). Fixed actual transverse transfer at finite spatial regulator and native period B with full Gauss seam integration and temporal continuum first. No remote writes.

## 1. Exact positive mark probability on one bond, not a presumed global Poisson path

Use 17:30 positive marked expansion T=integral T_omega dPi_Lambda on actual retained slice Hilbert L²(nu), with Lambda=κ dt per cross plaquette (2A cross xy/xz per transverse bond), arbitrary finite tuple of marked times/edges. Every T_omega PSD as operator by finite-grid central fundamental PD mark factors, positive heat path gauge average, seam integrated, then continuous-time dominated convergence; entries themselves may be signed. Keep exact original reference ν, all heat prefactors; no replacement by independent Haar path law.

At finite normal spatial circle L>=2, mark ONLY one bond; define probability
 dP_mark(omega)=Tr(T_omega T^(L-1))/Tr(T^L) dPi(omega).
Nonnegative because both factors PSD (two-factor trace), trace class by HS; normalization from marked integral T. This is actual full finite-circle path transfer mark statistics. Do NOT assume a joint positive probability for marks on every bond (trace of multiple noncommuting PSD operators need not nonnegative).

For bounded real chi, let Sχ=sum_marks χ(t_i), Cχ=∫χ dΛ, C2=∫χ² dΛ=2κ A∫χ², Aχ=∫chi V_cross(t)dt and Aχ²=∫chi² V_cross(t)dt (subscript χ², not square). Exact marked exponential tilting:
 E_mark exp[s(Sχ−Cχ)]
  =exp[∫(e^{sχ}−1−sχ)dΛ] Tr(T_{λ_s} T^{L−1})/Tr T^L
  =exp[A(s)] E_actual exp[−∫(e^{sχ(t)}−1) V_cross(t)dt],
 λ_s=e^{sχ}, where only THIS cross bond coupling is changed. Actual full original Gauss finite-circle path expectation, retained slice weights same. This follows by marked expansion, not a fictitious independent Poisson law given actual link paths. Differentiate log at s=0; all integrals finite at fixed regulator, bounded path source, count exponential moments. Exact first moment E_mark(Sχ−Cχ)=−E_actual Aχ. Exact second cumulant:
 Var_mark(Sχ)= C2 + Var_actual(Aχ) − E_actual Aχ²
             = Var_actual(Aχ)+κ sum_cross_p∫χ(t)^2 E_actual Re tr_avg U_p(t) dt.
Shot term is actual original Wilson magnetic trace expectation, not a generic artificial counting variance only in upper bounds.

At cold B>=log(2+κ) and compatible nondegenerate cubic lattice, actual mean plaquette pressure E h_p<=C/κ under ordinary full Gauss law. Self-contained mean bound suffices: H=K+V≥V, positive full ground gauge-invariant E0<=CN_links from narrow product trial; physical Z(B)>=e^-BE0; Z(B/2)<=kinematic heat trace with log<=C N_links log(2+κ/B). Convexity log Z gives E_H<=2E0+C N_links log(2+κ/B)/B, and EV<=EH. Translation and cubic orientation (or finitely many orientations and compatible rectangular dimensions each class extensive) give E κh_p<=C(1+log(2+κ/B)/B), stationary in time. Thus in the stated cold regime
 Var_mark(Sχ) >= (κ-C) 2 A∫χ².
No Poisson-independent path assumption. Valid meanzero χ too (then actual first mean zero by time translation), irrespective of whether actual low-frequency source covariance small. At fixed transverse regulator spatial Perron limit, finite-circle one-bond statistics converge to normalized Perron marked measure by positivity/HS spectral separation, with source moments bounded at fixed κ,B,A; pressure bound uniform normal length yields same shot lower. This is not a uniform physical mixing claim.

For native slice root normalization chi_base/√A, shot lower =2(κ-C)∫chi_base². For complete spatial root normalization 1/sqrt(N_links)=1/sqrt(3AL), per-bond shot lower 2(κ-C)/(3L)∫chi_base²; summing L same-bond contacts gives 2(κ-C)/3∫chi_base². The formal global second derivative with exponential global coupling tilt yields this same aggregate contact term even if global joint marked coefficients not probabilistic. Hence averaging spatial bonds does not remove shot at root scale. Multiply actual original signed nonstatic source factor 4|b|² only where globally valid. No inference of physical source lower from this shot variance: it is a feature-count artifact, not magnetic path variance. It proves that the raw positive-count mgf cannot simply have its κ∫chi² curvature replaced by the true source curvature from pressure; actual raw curvature is at least shot.

## 2. Factorial subtraction and exact limit of Schur moment argument

For two profiles chi,psi, perturb actual cross coupling LINEARLY 1+u chi+v psi. Mark series exact:
 T_{u,v}=integral exp[-u Cχ-v Cψ] product_marks(1+uχ(t_i)+vψ(t_i)) T_omega dPi.
First source insertion Mχ=−partial_u T =integral (Cχ-Sχ)T_omega dPi.
Mixed second derivative (true magnetic second moment kernel, NOT connected):
 P_{χ,ψ}=partial_uv T
 =integral [(Cχ-Sχ)(Cψ-Sψ)−S_{χψ}] T_omega dPi,
 since a single mark cannot be differentiated twice in the linear tilt. Exact factorial contact subtraction. For same χ, denote P2 and N2=integral S_{χ²} T_omega>=0 by PSD marks and nonnegative χ². Actual P2 pointwise kernel is Z E[Aχ²_square |η,ξ] with Aχ²_square=(Aχ)^2, not integrated χ² source.

The PSD mark block is exactly
 [[T,Mχ],[Mχ,P2+N2]]>=0
 by integrating positive scalar outer product (1,Cχ−Sχ) with PSD T_omega. Hence Mχ(T+ε I)^-1 Mχ <= P2+N2 for ε>0; monotone quadratic-form limit if desired, no unbounded inverse assumption. This explains the contact-noise factor in Poisson-relative mgf/Schur estimates. Dropping N2 would require actual NEW operator inequality, not scalar variance identity or factorial algebra. Next section proves a concrete continuous compact obstruction to universal shot-free true-second-moment Schur positivity, even without any Poisson feature.

## 3. Actual continuum low-Perron counterexample to true-second-moment Schur inequality

Take actual full-Gauss retained T, simple positive Perron φ, λ0, and genuine site-only source D(η)=∫chi V_yz slice(t)dt real bounded multiplication, with nonzero smooth meanzero chi (or any nonconstant such profile). Assign half of adjacent yz source to each bond. Then exact site tilt on fixed baseline slice law:
 T_s=e^{-sD/2} T e^{-sD/2}.
Source insertion M=(D T+T D)/2, and true bond second moment
 P2=(D² T+2D T D+T D²)/4
by second derivative. This is actual site-only path mark (D(η)+D(ξ))/2, no hidden conditional electric/source replacement, no Poisson shot at all. Kernel P2 has nonnegative entries (square times Z), but does not give a PSD Schur block.

Suppose [[T,M],[M,P2]] PSD. Then for all ε>0, M(T+ε)^-1 M<=P2. Choose complete real/complex orthonormal eigenbasis of compact PSD T, λ_j>=0, Perron j0. Compute
 M_{j0}=(λ_j+λ0) D_{j0}/2,
 <φ,P2 φ>=1/2 sum_j (λ0+λ_j)|D_{j0}|².
If any Dφ component in ker T, then corresponding Mφ component λ0 D_{j0}/2 nonzero, so <φ,M(T+ε)^-1 Mφ> diverges as ε->0, contradict finite P2. Otherwise monotone limit lies in [0,∞], subtract per nonzero eigenspace:
 <φ,P2 φ>−lim_{ε->0}<φ,M(T+ε)^-1 M φ>
   = (1/4) sum_{λ_j>0}(λ_j−λ0²/λ_j)|D_{j0}|².
This follows by exact coefficient 2(λ0+λ_j)−(λ0+λ_j)²/λ_j=λ_j−λ0²/λ_j. Each term ≤0, j0 zero, strictly negative whenever non-Perron positive-eigen component nonzero (possibly −infty).

Actual D nonconstant under ν: choose smooth retained periodic paths near all I with seam I support, giving D near0; versus one transverse link rotating on a small time interval where chi has strict nonzero sign, returning to identity (other links I), its incident yz deficits positive and zero elsewhere, giving nonzero D. Both have positive-support neighborhoods in Brownian twisted paths and strictly positive within-slice weight; seam near identity continuity. Perron φ strictly positive a.e. ⇒ Dφ not proportional φ. Hence at least one non-Perron component or kernel component, proving actual continuum compact Schur failure on LOW Perron test, no high-irrep label construction and no harmonic approximation. Centering by constant d0 does not change non-Perron terms. Scope precisely site-only component of original full source; it disproves any universal true-second-moment Schur inequality for retained source insertions, not a claim that cross+site full combined source necessarily fails in every instance. This is why factorial contact cancellation at scalar trace level cannot automatically become an operator-relative source estimate.

The separate direct complex linear-tilt Schwarz-Pick route (root current cycle) bypasses the marked shot noise rather than subtracting it under an invalid operator inequality: actual bounded path factors give complex kernel modulus dominated by real linear tilt, actual oscillatory pressure controls real norm, analytic disk near-saturation gives centered relative band estimate without Poisson contact. Its physical calibration still unpaid. None of the present shot/contact results implies actual physical low temporal source weight, E_rest/inverse fifth, or mass gap.
