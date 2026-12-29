# Native vacuum Hessian and mixed source covariance budget

Finite periodic compact SU(2) KS Hamiltonian H=−(1/2)Δ_g+V, g=κ times round product metric, V=κW=κ sum plaquette deficits. N proportional to link count. Full kinematic ground φ0 positive simple (compact elliptic/FK), gauge invariant, smooth; μ=φ0² Haar probability, l=log φ0, D=H−E0 ground transformed, L=−2D=Δ_g+2∇l·∇. Ground equation Δ_g l+|∇l|²=2(V−E0). All formulas on compact smooth manifold; physical invariant functions included. No continuum gap assumption.

## Uniform local derivative bounds
Earlier 12:45/13:30 actual bridge shift proof, restated: for arbitrary tangent profile A_e in round metric, shift native Brownian bridges on [−1,1] by exp(s h(t) A_e), h endpoints0 and h(0)=1. Biinvariant left-log Brownian Girsanov exponent has second derivative −κ sum |A_e|² ∫h'²; Wilson plaquette geodesic second derivative bounded Cκ sum_{e in plaquette}|A_e|²h², bounded incidence. Endpoint conditional density ratio is log-integral of exponent whose Hessian ≥−Cκ sum|A_e|²; Hölder preserves semiconvexity in bridge and endpoint mixture. Full kinematic periodic trace → smooth ground diagonal at fixed regulator, so Hess_g log μ≥−C I, Hess_g l≥−C I. Along closed unit-speed round geodesic length 2π, lower second derivative ≥−Cκ and periodicity imply |round ∇_e l|≤Cκ, hence |scaled ∇_e l|²≤Cκ. Product narrow width κ^-1/2 trial gives E0≤CN, translation invariance ⇒ E|∇_e l|²≤C (scaled kinetic).

## Global Bochner sum rule
Write G=|∇l|², B=||Hess l||²+Ric(∇l,∇l)≥0. Bochner:
½ LG=B+〈∇l,∇(Δl+G)〉=B+2〈∇l,∇V〉.
Integrating μ (L invariant, integration by parts) gives Eμ B=Eμ Δ_g V≤12 P≤CN, since round SU2 plaquette trace Laplacian −3 trace per incident link, Δ_g V=12(P−W)=12P−12V/κ. Thus actual full mixed Hessian square budget ∑_{ef}E||Hef||²≤CN, and each row sum ≤C by translation/orientation symmetry. Also B=½ L²l−2 LV+ΔV. For Lf=−2ω f, centered, 〈f,B〉=(4ω−12/κ)〈f,V〉+2ω²〈f,l〉; Ric=2G/κ gives 〈f,Hess²〉=(4ω−8/κ)〈f,V〉+(2ω²+4ω/κ)〈f,l〉. This relation is not a suppression bound.

## Mixed source covariance
s_e=∇_e l, G_e=|s_e|², A_e=Δ_e l+2G_e=div_μ s_e (mean0), B_e^loc=Δ_e l+G_e (−2 local kinetic ratio). Polarized weighted divergence identity:
E(div_μ X)(div_μ Y)=E tr(∇X∇Y)+E(Ric−2 Hess l)(X,Y).
For link-block fields s_e,s_f, tr term ||Hef||², mixed Ric zero except e=f. Also E A_e G_f=−E s_e·∇_e G_f=−2E Hess l(s_e,s_f). Subtraction gives Cov(A_e,B_f^loc)=E||Hef||²+δef E Ric(s_e,s_e)≥0, all pairs. Thus cross kernel nonnegative with row mass O1. For deterministic w_e, Var Σw_e A_e≤Σ w_e w_f E||Hef||²+CΣ w_e² E G_e ≤CΣw_e² using semiconvex Hess lower and row mass. A_total=L l=−2D l, B_total^loc=2(V−E0), so this cross Ward budget concerns divergence derivative and kinetic source, not B source autocovariance.

## True low-state weighted Hess
Normalized f in P_{D≤Λ}; use |f|² for complex. E|f|² B=½ E G L|f|²+E|f|² ΔV+2Re E f*∇f·∇V. G≤CκN, ||Df||≤Λ, E|∇f|²≤2Λ. |∇V|²≤Cκ V by bounded plaquette incidence and trace gradient; E|f|²V≤E0+Λ≤CN for Λ≤1/κ. Thus E|f|²B≤CN+CκNΛ+C√(κNΛ)≤CN. Positive multiplication gives ||PΛ B PΛ||≤CN and ||PΛ B φ0||≤CN; root and physical source scaling not paid (native κ√N possible).

## Posterior residual
On noncofacial active mark set, actual conditional bridge densities product given retained paths; unconditional mark density mixture. Differentiate posterior for distinct active e,f: mixed Hess log μ_ef=Cov_H(s_e^cond,s_f^cond | all marks), conditional Fisher score; no direct conditional mixed Hess. Same vacuum limit, log μ=2l. Thus actual global Hess HS² budget also controls aggregate squared offdiag posterior score covariance. But PSD rank-one matrix vv^T, v=uniform normalized, has HS²=1 yet full collective overlap1; squared summability alone cannot exclude coherent neutral residual.

## Scope
Actual interaction-specific uniform Hess/mixed cross/low-state bound, not equivalent physical source estimate. Complete signed source S (nonstatic 2bV) still needs centered Hess density connected decay or low spectral suppression. A_total derivative cannot substitute for S, and positivity only yields O(N) weighted form bound, not U0/U1 or inverse fifth. No physical mass gap, no weak continuum claim. No old-tree/Git writes.
