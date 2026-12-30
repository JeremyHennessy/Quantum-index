# Exact true Wilson mixed-electric moving-work operator, smooth staple mismatch and low-frequency equivalence
2026-12-30 09:00 UTC. Root plus independent Track A checks. Base 56fefc4f79ce9660104fb67a27dbb09c9bae767c. Removes the anticipative moving-frame derivative from the actual full homogeneous spectral target, not by claiming it negligible. New exact compact operator geometry, no mass gap or low-band upper estimate.

## 1. Exact finite-regulator differential identity on physical Hilbert space
H=T+V, V=κ W (W sum of round SU2 Wilson plaquette deficits), T_e=−Δ_e/(2κ), T=Σ T_e. Define W_e=Σ_(p∋e) V_p (four incident energies, scaled), quaternion C_e=sum oriented staples in fixed frame, c_e=|C_e|≤4, a_e(U)=C_e·U_e=4−W_e/κ. C_e independent of active link U_e. For each e let L_e=∇_e a_e·∇_e+½Δ_e a_e, Haar skew; ∇_e V=−κ∇_e a_e. Exact ∑ L_e=[H,V] (since [T_e,V]=L_e). Individual L_e gauge equivariant scalar; sum and full operators commute physical Gauss projector. All formulas on common smooth compact finite-regulator eigenfunctions, forms extend where justified; no state-independent comparison of unbounded spectra.

Set
 Ddiag=Σ_e [T_e+V,L_e],   Q=Σ_(f≠e) [T_f,L_e].
Both self-adjoint formal local forms; Q finite cofacial stencil. Exactly Ddiag+Q=[H,[H,V]]. Thus the exterior work is a genuine mixed-electric operator, not an adapted stochastic integral assumption. Define K_e[g] to be weighted kinetic form (1/(2κ))∫g ∇_eψ*·∇_eχ, i.e. −div_e(g∇_e)/(2κ), not g T_e. Since Hess_e a_e=−a_e g_round, Δ_e²a_e=9a_e,
 [T_e+V,L_e]=κ(c_e²−a_e²)−2 K_e[a_e]−9a_e/(4κ).
Derivation: principal commutator form Hess a/κ, scalar −Δ²a/(4κ), potential −∇ a·∇_e V positive. Conditional raw form agrees with previous radial virial using two message gradients.

Let M_e=κ(4−c_e) as prior. Remove non-smooth normalization entirely by using **smooth gauge invariant mismatch**
 Mtilde_e=κ(16−c_e²)/8 = κ/8 Σ_(i<j)|A_i−A_j|² = M_e−M_e²/(8κ).
This is true polynomial in staples, 0≤Mtilde≤M_e≤W_e pointwise. Exact local remainder
 Rtilde_e=W_e²/(8κ)−K_e[W_e]/(4κ)+9a_e/(32κ).
Then
 **W_e−T_e=Mtilde_e+[T_e+V,L_e]/8+Rtilde_e**
exactly, via κ(c²−a²)=8(W_e−M_e)−(W_e²−M_e²)/κ and −2K[a]=−8T_e+2K[W_e]/κ. Verified exact algebra and independent anticommutator form. Entire expression smooth, no cutoff for c near0. Thus I_total=4V−T=5V−H. At unequal actual physical energies with native ω=E_j−E_i,
 **(5−ω²/8) V_ij = (Σ Mtilde_e−Q/8+Σ Rtilde_e)_ij**.
For vacuum centered or thermal dissipative measure and finite B midpoint subtraction, original J_ij=2V_ij, so amplitude factor relative J is 5/2−ω²/16. On fixed physical window |ω|≤a Ω, bounded away from zero and differs from 5/2 only by O(a²), uniformly including arbitrarily small positive ω and all common energies. This is an exact source comparison, not an error estimate using small absolute source values. Any inverse-fifth bound for RHS on that window implies one for original J with bounded conversion, and conversely. Equal-energy/plateau parts not removed except by centered vacuum or legitimate positive-frequency/thermal midpoint subtraction. At larger native ω factor may vanish; don't invert globally. Ddiag+Q not a physical gap; central estimate is now connected covariance of exact Mtilde−Q/8+Rtilde, not an unknown moving-frame total derivative.

## 2. Exact Q form and transported curvature geometry
For f≠e,
 [∇_{f,b},L_e]=Σ_a (∇_{f,b}∇_{e,a} a_e) ∇_{e,a} +½∇_{f,b}Δ_e a_e.
In round invariant frames on separate link factors, expand [T_f,L_e] through the adjoint form of ∇_f; principal symmetric cross terms (1/(2κ))∫(∇_fψ*·Hess_fe a_e ∇_eχ + ∇_eψ*·Hess_ef a_e∇_fχ), lower −Δ_fΔ_e a_e/(4κ). From a_e=4−W_e/κ, mixed Hess_fe a_e=−Hess_fe W for cofacial f≠e. Each face contains exactly three other links; Σ_(f≠e) Δ_fΔ_e a_e=27 a_e. Thus Q form exact:
 −(1/κ)Σ_(e≠f)∫ Hess_fe W(∇_fψ*,∇_eχ) −27/(4κ)Σ_e〈ψ,a_eχ〉.
Diag Hess_ee W=a_e g. Define transported linearized curl D(U)X for product tangent vector X: on an oriented plaquette P=U_1 U_2 U_3^-1 U_4^-1, geodesic variations give P(t)=exp(tY1)exp(tY2)exp(tY3)exp(tY4)P, Y_i signed transported imaginary quaternions (orthogonal transforms of corresponding X). Then exact quaternion identity
 Hess h_p(X,X)= Re(P)|Σ_i Y_i|² − Re[(Σ_(i<j)[Y_i,Y_j]) P].
Because sum squares of imaginary quaternion is minus norm squared; ordered derivative second differs from square of sum by commutators. So Hess W=D*D+E_curv where E_curv finite stencil, smooth coefficients linear combinations of (Re P−1) and Im P times orthogonal transports. On each plaquette |E_curv(X,X)|≤C√h_p Σ_i|Y_i|², no chosen global gauge/linearization assumption, actual local geometry. Define Kcurl form 1/(2κ)⟨D∇ψ,D∇χ〉, Kcurv similarly Hess error. Globally
 **Q=−2Kcurl−2Kcurv+8T−(2/κ)Σ_e K_e[W_e]−27/(4κ)Σ_e a_e.**
Exact. For the spectral source combination, weighted K_e[W_e] terms in −Q/8+Rtilde cancel EXACTLY, giving
 ΣMtilde+ΣW_e²/(8κ)+ (Kcurl+Kcurv)/4−T+9/(8κ)Σa_e.
Also Mtilde+W_e²/(8κ)=W_e−κ(c_e²−a_e²)/8, recovering global double-commutator Ward identity as consistency check. This reveals which mixed geometric kinetic term must be controlled; no magical gain from rearranging. On thermal cold law Kcurv local true operator/commutator norms of order κ^-1/2, Rtilde order κ^-1, proved in companion higher endpoint derivative report; physical a^-5/2 normalization cannot yet absorb these log-small errors.

## 3. Strong gapless check (exact harmonic transverse Maxwell)
Harmonic H=½(p²+xᵀ B x), B=d*d curl, B_ee=4. Full incident W_e=½Σincident(d_p·x)^2, conditional minimization mismatch M_e=W_e−(Bx)_e²/8, Σ M_e=4V−xᵀB²x/8. Q=8T−pᵀBp (mixed electric principal, no compact scalar). At one transverse Fourier oscillator λ>0, vacuum to its two-quanta line native ω=2√λ, T_ij=−V_ij:
 M_ij=(4−λ/4)V_ij, Q_ij=−(8−2λ)V_ij,
 M−Q/8=(5−λ/2)V=(5−ω²/8)V exact. At λ→0 M and −Q/8 ADD leading 4V+V. No low-frequency cancellation from taking conditional minima, no uniform positive gap from transported curl (flat B has small eigenvalues), no dropping mixed work as "only martingale noise". Critical physical E⁴ density still yields logarithmic inverse fifth. Actual Wilson-specific interacting long-distance effect remains needed to overcome this. Internal review only.
