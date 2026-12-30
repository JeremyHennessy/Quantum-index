# Actual finite-slab positive probe and centered bandpass source response
2026-12-30 14:00 UTC. Track A worker, root review. Replaces infinite tilted vacuum overlap with finite preparation and no inverse-first requirement at linear order. Fixed-s original-source comparison still open and specifically falsified as a generic mechanism by related graph comparator in this cycle.

Original compact Wilson ground transform D, μ, P_t=e^-tD, F=V−EV. For s signed real (finite compact regulator), T>0 native preparation duration, K_s=e^-T(D+sF), h_s(t)=P_t K_s1>0 (constant normalization irrelevant). Exact positive transform yields D+s M_{U_s(t)}≥0 where U_s=−Dh_s/(s h_s). From commutation of K_s with D+sF:
 D K_s1=s(K_s F−F K_s1), so
 **U_s(t)=P_t(F K_s1−K_s F)/(P_t K_s1)**
 exactly. Feynman–Kac: U_s(t,x)=E_x^s[F(U_t)−F(U_(t+T))], tilt only L_s=exp(−s∫_t^(t+T) F(U_r)dr). This is actual original Wilson path, finite-s arc tilt, no infinite time vacuum overlap, no mixed vacuum plateau. Conditional discrepancy from unweighted endpoint difference A=F_t(path)−F_(t+T)(path) is Cov_x(A,L_s)/E_x L_s; derivative ∂_s U_s=−Cov_x^s(A,∫ F), not independent. Stationary path time reversal in tilted slab shows Eμ[h_s U_s]=0. More generally for real bounded w,
 Eμ[h_s U_s |w|²]=½ E_stat[L_s (F(U_t)−F(U_(t+T)))((P_t |w|²)(U_t)−(P_t |w|²)(U_(t+T)))].
This follows Markov stationarity to move initial weights to first endpoint then exchange the two endpoints under stationary reversible tilted path. Exact signed endpoint antisymmetry only in h_s-weighted law, not original unconditional mark.

Set u_s=(log h_s)/s, U_s=∂_t u_s. Same actual nonlinear heat PDE as 13:45; centered form cost ½ E|G log h_s|². At s=0, first derivative of K_s1=−∫_0^T P_r F dr, and U_0=P_t F−P_(t+T)F. Infinitesimal late score, with original calibration b=a^-5/2/√N and t=τ/a,T=Θ/a:
 E|G u_0(t)|²=2/(a b²)∫ e^-2τE (1−e^-ΘE)²/E ν_phys(dE)
 ≤ CΘ/(a b²) C_phys(2τ)=O(a)
 at fixed physical volume IF bounded original covariance at positive delay. This DOES NOT require inverse-first; bounded filter (1−e^-ΘE)²/E≤CΘ at every E even zero. Unlike infinite vacuum response, ultra-soft weights filtered, not removed from original source.
First nonlinear coefficient exact finite-regulator operator:
 (∂_s U_s)|0 =
 −∫_0^T (P_t−P_(t+T−r))(F P_r F)dr
 +(P_t F−P_(t+T)F)∫_0^T P_(t+r)F dr.
Derived direct Duhamel derivative of numerator and denominator. Common vacuum/disconnected component of F P_r F killed exactly by difference. Each external spectral λ receives 1−exp(−(T−r)λ) factor (ultrasoft debit), genuinely delayed products remain. No bound on this normalized connected three-point/OPE or higher conditional cumulants. Division by h_s still potentially severe; even finite preparation can select invisible phase, see comparator.

Maxwell finite oscillator: for native ω, r_s finite-slab Gaussian ratio with c_{s,T}=(ω_s−ω)(1−e^-2ω_s T)/(1+[(ω_s−ω)/(ω_s+ω)]e^-2ω_sT), ω_s=ω√(1+s), via Riccati dc/dT=sω²−2ωc−c². After P_t c_t=c_{s,T}e^-2ωt/[1+c_{s,T}(1−e^-2ωt)/(2ω)]. U_s amplitude (2ωc_t+c_t²)/(2s) relative to original bandpass ω²e^-2ωt(1−e^-2ωT)/2 equals 1+O(|s|), uniformly ω,t,T for |s| small by ratios of (1−e^-cx)/(1−e^-x) between min(1,c),max(1,c). Score cost summed over modes O(a) fixed physical volume and delay; gapless Maxwell inverse fifth still diverges. No Wilson comparison inferred from oscillator. 
Worker independent analytic verification and root exact sign/order, endpoint reversal and filter check. Fixed-s pressure/late score not assumed; no mass proof.
