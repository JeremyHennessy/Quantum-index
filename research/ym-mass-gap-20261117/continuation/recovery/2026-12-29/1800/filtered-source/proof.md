# Universal raw-pulse obstruction and exact vacuum resolvent multiplication source filter

Dec29 18:00, recovered HEAD 9cd650de02e3626601b046a2d7966db7093f2f10. Track A, original-H source, high/native subtraction. Distinct from root multiharmonic signed curvature combination. Actual finite compact Wilson vacuum, no continuum claim or remote writes.

## 1. Universal actual raw-pulse curvature floor, not only cosine

Use actual native H=-Delta_g/2+V, g=κ round, positive vacuum φ, ground-transformed D=H-E0=-L/2 on L²(μ), μ=φ² Haar. Original centered magnetic root F=(V-EV)/sqrt N represents exact nonstatic original signed vacuum source with prescribed factor (carry 2b etc). Positive vacuum spectral measure ν_F. Actual prior uniform m1=∫E ν_F∈[c,C], m2=∫E² ν_F<=C: E|grad V|²/N∈[c,C] by ΔV=12(P-W), integration Cauchy with E|grad l|²≤CN; weighted Bochner + Hess l lower and sparse Hess V HS²<=CN. Hence choose fixed M0 with ∫_(0,M0] E ν_F>=m1_lower/2. No unweighted low mass upper or high-band convergence premise.

For arbitrary square-integrable complex profile χ on [0,B], actual stationary vacuum path quadratic variance
 Qχ(E)=∫_0^B∫_0^B barχ(t) exp[-E|t-v|] χ(v) dt dv>=0,
 ∫ Qχ(E) ν_F(dE)=E|∫χ(t)F(q_t)dt|².
For real χ this is the second derivative of the actual centered FK pulse vacuum diagonal (first derivative zero even if χ has nonzero mean since F centered). For complex profile, this is sum of variances of real/imaginary parts; their covariance cross cancels because symmetric real kernel.

Let C_E be integral operator exp[-E|t-v|] on [0,B], E>0. Exact Robin Green inverse: distribution derivative (-partial_t²+E²)e^-E|t-v|=2E delta_v, boundary derivative at0 is +E times value, atB is -E times value. Thus C_E is inverse of positive selfadjoint differential operator D_E=(-partial²+E²)/(2E) with these Robin boundary conditions. Standard integration by parts yields form on H¹:
 q_E(u)=||C_E^(-1/2)u||²=(1/(2E))∫(|u'|²+E²|u|²)+1/2(|u(0)|²+|u(B)|²).
This can be justified directly by form Lax-Milgram and Green identity; compact interval operator positive, dense range. For any u in H¹ and χ in L²,
 |<u,χ>|² <= q_E(u) Qχ(E)
 via spectral square-root Cauchy-Schwarz.

Take u_eta(t)=exp[-eta(B-t)] for target low temporal frequency eta>0. Vacuum-to-eta source pulse multiplier is L_eta(χ)=∫χ(t)e^-eta(B-t)dt; relative temporal derivative multiplier e^(B eta/2)L_eta. Compute exact
 q_E(u_eta)= (eta²+E²)/(2E) · (1-e^-2eta B)/(2eta) + (1+e^-2eta B)/2.
If B>=1 and B eta bounded above by c1 (target shell eta~1/B), then for 0<E<=M0
 E q_E(u_eta) <= (eta²+E²)B/2 + E <= C_(M0,c1) B.
Consequently
 Qχ(E) >= c |L_eta(χ)|² E/B,    0<E<=M0.
Integrate actual m1 lower below M0:
 ∫ Qχ dν_F >= c |L_eta(χ)|²/B.
Constants independent χ, κ,N,B in stated regime. If χ chosen to preserve any relative vacuum source response in low shell eta∈[a/B,b/B], |e^(B eta/2)L_eta|>=alpha_B then raw variance >=c alpha_B²/B. This includes all pulse profiles (not only cosine, not only fixed frequency count, any amplitude normalization), provided bounded B eta and genuine Laplace overlap. Real χ raw analytic norm pressure log||S_s||<=K_B s² on real neighborhood requires K_B>=variance/2, since actual vacuum diagonal S_s has positive expectation and centered derivative zero. Complex χ: if preserving complex multiplier magnitude alpha_B, either real or imaginary component has magnitude >=alpha_B/sqrt2 and same corresponding real positive pulse variance floor; no assertion of raw complex-source positivity. For any finite combination of pulses before taking a positive path variance, same proof. Thus any raw positive pressure budget divided by squared preserving multiplier has floor c/B, independent of pulse shaping. At B~1/delta, cannot get B^-5 physical shell from sharpening constants/profile alone. This is actual uniform source spectral *budget obstruction*, NOT a lower bound on true low shell nor high band at fixed E. Uses m1 lower without assuming where within (0,M0] it sits. A signed combination of distinct pulse curvatures after taking variance is not one raw positive variance, so can evade; see root resolved-pulse subtraction.

## 2. Actual vacuum resolvent multiplication filter: exact high-native subtraction preserving low signal

For eta>0, integer r>=1, define on actual ground-transformed configuration space
 G_r = (eta/(D+eta))^r F, G_0=F.
This is a REAL bounded gauge-invariant multiplication function (not simply a nonlocal operator source defined by energy-difference filter). Actual Markov positive semigroup P_t=e^-tD yields
 G_r(q)=integral_0^infty [eta^r t^(r-1)e^-eta t/(r-1)!] P_t F(q) dt.
Thus centered, ||G_r||∞<=M=||F||∞<=C κ sqrt N (worst actual bound). Fixed regulator smooth elliptic resolvent, f smooth; DG_r=eta(G_{r-1}-G_r), sup<=2eta M. This uses true original vacuum ground transform, no auxiliary local measure or conditional plane. On vacuum vector exactly G_r φ=f_eta(D_phys)Fφ with f_eta(E)=(eta/(eta+E))^r. Hence ν_G=f_eta(E)^2 ν_F, exact. In particular for shell E∈[delta,2delta] with eta=delta, f_eta>=3^-r, and
 ν_F(shell)<=3^(2r) ν_G(shell).
No distortion of original low source beyond known recoverable multiplier; actual signed source coefficient retained. This is ONLY vacuum-to-state source identity: multiplication G_r in full operator matrix has no assertion of multiplying every arbitrary Bohr pair by f_eta; no finite-temperature all-common replacement.

For fixed resolved native R>=eta:
 ν_G([R,infty)) <= (eta/R)^(2r) ∫_[R,infty)ν_F <= C eta^(2r)/R^(2r+1) using actual m1 upper. For normalized cosine pulse length B~1/eta, raw kernel Q_B(E)<=C/(B E) for E>0 (exact root formula), so high-native pulse curvature <=C eta^(2r+1)/R^(2r+2). This is a quantitative actual hard-line suppression beyond raw floor, no guessed subtraction. r>=3 and eta=h epsilon in conventional mesh pays h^-5 squared source normalization for resolved FIXED native R (carry any running physical coefficient separately), not uniform high physical cutoff R=h Ω. Low shell multiplier remains fixed constant for fixed r, cannot choose r growing without recovery cost. For eta<<delta further suppression also weakens desired low recovery.

Actual finite-time realization by truncating Markov integral at T:
 ||G_r-G_r^T||∞<=M exp(-eta T) sum_{k=0}^{r-1}(eta T)^k/k!.
Thus choose T~eta^-1 log(1/h) with factor enough to dominate actual polynomial calibration/desired error. Relative low-shell recovery can be checked with absolute source-vector error <=this bound (normalized φ). It uses actual ground path conditional means; original cold comparison can simulate finite window only with separately justified sufficiently large period, no uniform physical cooling substitution. This is an exact operator source filter within multiplication/FK framework, not simply relabeling filtered spectral measure.

## 3. Actual filtered-source real/complex pressure form bound and why insufficient

We can justify a direct analytic temporal pulse norm pressure for G_r using actual dynamics. Define Γ(G)=|grad_g G|²/2. For any u in ground form domain, normalized not assumed, D G²=2G DG−|grad G|² and weighted IBP yield, writing A=E|u|²|grad G|² and B_u=E|grad u|²=2<u,Du>,
 A=2 E|u|² G DG−E G grad|u|².grad G
 <=2 M||DG||∞ ||u||² +2M sqrt(A B_u)
 <=2M||DG||∞||u||² + A/2+2M² B_u.
Thus actual form inequality
 Γ(G_r) <=4 M²(D+eta I)
 (DG sup bound 2eta M). Approximation by smooth u/G justified compact fixed regulator; forms closed, no Hess l upper assumed. Unlike original force sparse form, this is global bounded-resolvent route (M large).

For real bounded periodic meanzero pulse χ with primitive g(0)=g(B)=0, exact tilted semigroup of D multiplication G_r has FK positive kernel in ground law. Gauge invariance preserved. Similarity by e^(s g G_r) removes direct source, Hermitian part D−s² g² Γ(G_r) since G multiplication and D second-order selfadjoint (higher commutators vanish). For |s| ||g||∞ M<=1/sqrt(8), this lower form >=(1/2)D−4s² g² eta M² I. Energy norm differential inequality yields actual
 log||S_s^{G_r}|| <=4 s² eta M² I, I=∫g²,
 and complex norm domination via kernel modulus against real tilt. Entire bounded perturbation analyticity at fixed regulator. Thus raw pressure curvature floor from unfiltered source may genuinely be avoided for this source; high band explicitly suppressed, not asserting relative clipping error.

Apply same prior Schwarz-Pick low temporal absolute-band argument with radius s0=1/(sqrt8 M||g||∞), d=B delta'<=1 and K=4 eta M² I:
 ||P e^(BD/2) M_tem^G e^(BD/2)P|| <= C(sqrt(K d)+d/s0).
For δ' =2δ, eta=delta, B=1/(2δ), normalized cosine chi as in root, I~B, ||g||∞~1, d=1; multiplier on G vacuum shell bounded below as before. Then recovered original shell upper <=C_r M² (not uniform physical), since filter recovery factor 3^r; radius cost same M. M² worst κ² N, enormous. No proof of small filtered sup or source-weighted relative form at physical refinement; actual soft covariance remains exactly unknown. This is explicit actual filtered source dynamics/error and nontrivial high-native removal, but pressure control too weak. Do not infer low weight from high removal or compare nonvacuum signed transitions.

## 4. Signed curvature combination and limits

Root 18:00 signed multiharmonic subtraction is a separate genuine exact method retaining positive residual q_k(BE) and removing high-native tails without constructing G. It is not contradicted by section1 (not a single positive raw pulse). Independent upper bounds on each raw curvature cannot bound its alternating combination at precision B^-5, because negative coefficients would require actual LOWER information on those curvatures or correlated absolute errors. Even m1,m2 only constrain hard tails, not actual low source. No interacting upper on signed combination established here. The resolvent filter avoids opposite-sign measurement cancellation but has an explicit nonlocal actual conditional regression and large pressure form/radius cost. Both preserve low spectral multiplier by known factor and remove resolved native contributions; neither establishes actual physical E_rest or inverse fifth after prescribed calibration. Need actual source-weighted filtered amplitude/pressure, not sharper unfiltered pulse constant. No remote changes.
