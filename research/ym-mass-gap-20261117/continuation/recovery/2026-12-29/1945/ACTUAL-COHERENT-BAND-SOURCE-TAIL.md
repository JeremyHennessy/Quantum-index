# Actual source-weighted exponential concentration on the entire coherent low physical transfer band

Independent Track A, 19:45 UTC cycle. Actual original periodic compact Wilson H=−hκ Δ/2+V with hκ=1/κ, V=κΣ h_p, h_p=1−Re tr U_p/2, round SU2 metric. Use actual 19:00 connected pressure for arbitrary signed plaquette profiles |r|∞ small (even compatible L; unit-bond result valid at all admitted even L), D(r)=EV_r−(E(r)−E0)≤C(||r||₂²+√η||r||₁), original physical vacuum φ. Here native energy, not lattice mesh h. This is an actual global source-weighted exceptional-field inequality, not a physical spectral gap.

For real q, V_q=κΣ q_p h_p, F=V_q−EV_q, S2=Σq_p², S1=Σ|q_p|, Q=||q||∞. If Q=0 trivial. For each plaquette/link, |∇_e h_p|²=1−(Re tr U_p/2)²≤2h_p. At most four plaquettes per link, four links per plaquette. Linkwise Cauchy gives exact pointwise
 hκ |∇V_q|² <=32 V_{q²}
for signed profiles too. EV_{q²}<=C S2 by homogeneous EV_p≤C (positive energy). This specific force-versus-potential bound allows extra signed q² tilt to pay the nonlinear derivative cost.

Normalize Q≤1, |s|≤1/16, set D=H−E0 and u(τ)=e^{sτF}e^{−τD}χ, 0≤τ≤1. Work on smooth dense domain first; both multipliers and their derivatives bounded at fixed compact regulator; heat smoothing justifies subsequent extension. For complex u, integration by parts shows
 Re<u,e^{σF}H e^{−σF}u>=<u,Hu>−(hκ/2)σ²<u,|∇V_q|²u>.
Expand −Δ of e^{−σF}u: first-order drift term's real part cancels exactly the ΔF term. Hence
 (1/2)dτ||u||²≤−<u,(H+V_r)u>+(E0−sEV_q)||u||²
where r=−s q−16(sτ)²q². ||r||∞≤1/8. By actual ground variational bound E(r), coefficient E0−E(r)−sEV_q=16(sτ)² EV_{q²}+D(r). Since ||r||₂²≤C s² S2, ||r||₁≤C |s| S1, this is ≤C(s²S2+√η|s| S1). No weighted eigenvector premise, no assumption that F commutes with H. Integrate Grönwall, then density:
 ||e^{sF}e^{−D}||<=exp[C(s²S2+√η|s| S1)].
Both H and F gauge invariant; works on original physical subspace. For entire actual coherent low band Pδ=1_[0,δ](D), use Pδ=e^{−D} e^D Pδ, ||e^D Pδ||≤e^δ. Restore Q by homogeneity:
 ||e^{sF}Pδ|| <= exp[δ+C(s² S2+√η|s|S1)], |s|Q≤1/16 .
This is uniform in volume, κ and rank, with explicit η; **all** coherent superpositions, not just fixed eigenvectors.

Let A=C'√η S1 and Ψ(u)=min(u²/S2,u/Q). Chernoff via multiplication and the preceding operator bound, for either sign, optimizing s=min(c u/S2,1/(16Q)) gives
 ||1_{±F≥A+u}Pδ||²<=exp[2δ−c Ψ(u)] for u≥0.
For any unit ψ in Pδ, integrate the two-sided tail by layer cake. In particular the actual source-weighted exceptional influence is
 ||F 1_{|F|≥A+u}Pδ||²<=C e^{2δ−c' Ψ(u)}[(A+u)²+S2].
Indeed Eψ[F²1_|F|≥a]=a² Pψ(|F|≥a)+∫_a^∞2v Pψ(|F|≥v)dv. Split exponential into halves, use Ψ nondecreasing and e^(−c min(x,y)) ≤e^(−cx)+e^(−cy); integrals bounded by C(A²+S2), using Q²≤S2 and AQ≤(A²+S2)/2. Sup over ψ gives operator norm. This pays rare field influence **weighted by the original actual source**, not merely probability or absolute clipping difference. It supplies a nonlinear dense-source input to multiscale refinement. At δ=0 the ground moment bound and centered variance ≤C(S2+η S1²) follow; for δ≤1 the same uniform state moment bound follows. For arbitrary event B (not tied to threshold) and a unit low-band ψ, p=||1_Bψ||², integration of quantile tail gives Eψ[F²1_B]≤Cp[ηS1²+S2(log(2/p)+δ)+Q²(log(2/p)+δ)²] by integrating upper quantiles of the same tail. This uses the probability in ψ, NOT automatically vacuum probability for every coherent state. For p=0 the contribution is zero.

Limits: homogeneous q=1 has S1~N, S2~N, so A~√η N and root A/√N~√(ηN); this is the unpaid typical coherent part, not excluded by an exponential exceptional estimate. High-frequency/rare influence control does not determine spectral mass at small frequency within typical fields. No relative physical source error, no physical normalization or inverse-fifth moment; preserving Maxwell and two-state soft coherent tests. Next use this genuine weighted full-band bound for actual source-specific nonlinear changes inside the typical set, or a Wilson-specific commutator/neutral mechanism. No external priority claim.

## Physical exceptional-source deletion (not typical-source control)

For homogeneous root q_p=1/sqrt(P), P=3L³, S2=1,Q=P^-1/2,S1=sqrt P. On mesh a with P~a^-3 and η bounded, bounded native δ, choose u=D0 sqrt(log(1/a)) with fixed sufficiently large D0. Then Ψ(u)=u² for small a and the explicit weighted exceptional norm is ≤C a^(c'D0²)[ηP+log(1/a)+1]. Hence for the independently prescribed homogeneous signed vacuum normalization whose squared multiplier is a^-5, choosing c'D0²>8 gives **vanishing omitted rare source norm squared after the physical multiplier**, uniform on bounded native coherent low bands (up to constant signed factor). For any additional fixed polynomial multiplier increase D0. This result pays only the threshold |F|>=C sqrt(ηP)+u. It does not show the retained threshold stays bounded (it may diverge), does not pay physical inverse-frequency moments of the omitted term, and does not establish full normalized source convergence. It explicitly avoids assuming small raw clipping loss implies small relative physical error.
