# Actual η-free off-band source transport and source-weighted exceptional energy norm

Independent Track A, 20:00 cycle. Work on original compact periodic SU(2) H=−hκ Δ/2+V, hκ=κ^-1, true strictly positive finite-regulator vacuum φ, D=H−E0. Real signed profile F=V_q−EV_q, S2=Σq², S1=Σ|q|, Q=||q||∞. Actual hκ|∇F|²≤32V_{q²} from 19:45. Actual centered connected pressure and EV_{q²}≤CS2; η bounded. No spectral gap assumption uniform in cutoff.

## 1. Actual full form bound and polarized ground current

For Q≤1, variational estimate on H−V_{q²}/4 with actual pressure lower E(−q²/4)≥E0−CS2 yields, for any vector in original form domain,
 V_{q²} ≼ C(S2 I+D).
General q by scaling gives C(S2 I+Q² D). No coherent support error S1². For ψ=φ gψ, χ=φ gχ, true ground transform conjugates D to Dirichlet form (hκ/2)∫φ² ∇gχ*·∇gψ. Since φ smooth strictly positive on compact regulator, all finite spectral vectors smooth and g in form domain, multiplication F bounded smooth for fixed cutoff. Polarize to obtain
 <χ,[D,F]ψ>=(hκ/2) ∫φ²[(∇gχ*·∇F)gψ−gχ*∇F·∇gψ].
Cauchy and pointwise force bound give
 |<χ,[D,F]ψ>|≤C[<χ,Dχ>^1/2<ψ,Vq²ψ>^1/2+<ψ,Dψ>^1/2<χ,Vq²χ>^1/2].
No derivative of potentially ill-controlled vacuum drift separately estimated.

## 2. Entire low coherent band to separated high-energy output

For Pδ true spectral band and Q_B=1_[B,2B)(D), B≥2δ and B>0, the preceding form bound (finite bands) gives norm
 ||Q_B[D,F]Pδ||≤C sqrt(B(S2+δQ²)).
Let X=Q_B F Pδ, Y=Q_B[D,F]Pδ. Exact Sylvester equation D_Q X−X D_P=Y, and inverse integral X=∫_0^∞ e^(−t D_Q)Y e^(t D_P)dt; norm≤||Y||/(B−δ). No eigenvalue-by-eigenvalue count, no internal gap requirement. Sum squared norms over orthogonal high dyadic output intervals:
 ||1_[B,∞)(D) F Pδ||²≤C(S2+δQ²)/B.
This removes the prior δ η S1² debit from naive source multiplication energy estimate. Actual whole-band native off-band transport no additive η floor. At fixed physical high-energy cutoff B=a Ω the explicit normalization and small B remain unpaid; no low-frequency suppression follows. In particular soft coherent modes entirely inside Pδ can retain arbitrary source weight subject to other estimates. Maxwell-compatible.

## 3. True-time semigroup transport

Duhamel [exp(−tD),F] as form integral between exp(−(t−s)D)χ and exp(−sD)ψ with ψ in Pδ. Test unit χ,ψ. Ground-current above and ||D^1/2 exp(−uD)||≤(2eu)^−1/2, ||Vq²^1/2 exp(−uD)||≤C(sqrt(S2)+Q/sqrt u) by actual form, while low-band side ≤sqrtδ and C sqrt(S2+δQ²). Endpoints integrable u^-1/2; first prove on smooth data and extend. Therefore
 ||[exp(−tD),F]Pδ||≤C[sqrt(t) sqrt(S2+δQ²)+t sqrt(δS2)+Q sqrt(tδ)].
For tδ≤1 this reduces to C sqrt(t) sqrt(S2+δQ²). This is actual native propagation of source through original temporal transfer, without additive η coherent error. Its small spectral-difference multiplier vanishes precisely on soft near-ties, so it cannot by itself pay inverse fifth.

## 4. Actual Lipschitz clipped rare error in first-moment form

Let R=A+u, A=C sqrtη S1, and f_R(F)=sgn(F)(|F|−R)_+. Its derivative supported on |F|>R, a.e. Lipschitz chain rule or smooth approximation. Prior coherent rare source tail gives ||f_R Pδ||²≤C exp(2δ−cΨ(u))[(A+u)²+S2], Ψ=min(u²/S2,u/Q). Actual ground multiplication identity
 <f_Rψ,D f_Rψ>=Re<f_Rψ,f_R Dψ>+(hκ/2)<ψ,|∇f_R|²ψ>
is valid for low-band ψ, by polarization/integration by parts of form. First term ≤δ||f_R Pδ||². Second ≤16<ψ,Vq²1_|F|>R ψ>. For δ≤1 prior entire-band source norm for profile q² and EVq²≤CS2 give ||Vq² Pδ||≤CS2 (Σq⁴≤S2², Σ|q²|=S2). Cauchy against rare indicator with its coherent probability bound makes that contribution ≤CS2 exp(δ−cΨ(u)). Consequently
 ||D^1/2 f_R Pδ||²≤C exp(2δ−c'Ψ(u))[δ((A+u)²+S2)+S2].
Actual omitted clipped source first positive spectral moment as well as norm is now paid at explicit threshold even on coherent states. For q homogeneous normalized, S2=1, Q=P^-1/2, A~sqrt(ηP), P~a^-3. For u=D0 sqrt(log(1/a)), choose c'D0²>9. After physical squared source multiplier a^-5 and temporal clock factor a^-1 for first moment, bound tends to zero. This is not inverse moments, not finite regulator arbitrary resolution, and typical retained source threshold may grow. It is a genuine dynamical rare-source control, not a mass-generation claim. 

## 5. Actual nonlinear plaquette correction transport, entire separated high output

For dense signed profile define G_q=κΣ q_p h_p². A center shift is irrelevant to separated-band matrix block. Its derivative bound is stronger than the generic magnetic force identity:
 hκ |∇G_q|² <=128 κ Σ q_p² h_p³ =128 κ^-2 Σ q_p² V_p³.
(Gradient link Cauchy, factor 2h_p derivative, four-link incidence.) The 19:45 single-plaquette coherent mgf with S1=S2=Q=1 and EV_p≤C gives scalar tail for every unit ψ in P_b with factor exp(2b) and fixed exponential rate past constant threshold. Split layer cake at C(1+b), then exponentially decaying remainder: <ψ,V_p^kψ>≤C_k(1+b)^k for any fixed k≥1, independently of volume/κ. Unlike taking a raw bound from global sum, this is genuinely local actual moment on whole spectral band. Thus the ground-current proof with G instead of F and gradient expectation yields, B≥2δ,
 ||1_[B,2B) G_q Pδ||²≤C κ^-2 S2[(1+δ)^3/B+δ(1+B)^3/B²].
For all B, the bounded derivative |(h²)'|≤4 on [0,2] instead yields generic η-free C(S2+δQ²)/B. For δ≤1, 2δ≤B0≤1, sum low intervals B≤1 by geometric series (δ/B²≤1/(2B)), giving Cκ^-2 S2/B0. For B≥1 use the min of Cκ^-2 S2[1/B+δB] and CS2/B. Split at B~κ/sqrtδ (δ=0 use first bound), sum both geometric tails. Result
 ||1_[B0,∞)(D) G_q Pδ||²≤C S2[κ^-2/B0+sqrtδ/κ].
At δ=0 the second term disappears and vacuum bound follows from actual cubic gradient moment. This is genuine dense nonlinear local curvature correction transport on actual arbitrary coherent low band, no additive ηS1², no volume loss beyond S2. It controls separated high output, not G within a soft or degenerate band. For logarithmic κ, κ powers do not pay the physical a^-5 source scaling. Nor does it establish the prescribed composed map's correction equals this plaquette-local function.

The clipped-excess bound in §4 can be sharpened directly: integrate tail for (|F|−R)_+² to remove the (A+u)² factor. Since Ψ(u+v)≥[Ψ(u)+Ψ(v)]/2 and ∫_0∞ 2v exp(-c Ψ(v))dv≤CS2, both ||f_R Pδ||² and ||D^1/2 f_R Pδ||²≤CS2 exp(2δ−c'Ψ(u)) for δ≤1. For homogeneous source, physical squared factor a^-6 can be paid by effective weakened exponent >6. This is Lipschitz amplitude clipping, NOT a sharp indicator on arbitrary rough-field geometry; derivative of an arbitrary event indicator not controlled.

## 6. Genuine non-Abelian transported curvature correction

Choose a fixed nearest-neighbor plaquette pair, parallel transport B=U_p' to common vertex with A=U_p along any prescribed bounded-length link path. Gauge-invariant r(A,B)=1−scalar(ABA^-1B^-1). For unit quaternions A=(a0,a), B=(b0,b), (AB)(BA)^-1 has scalar dot(AB,BA), and AB−BA=(0,2a×b). Thus exactly r=2|a×b|²; zero for commuting/Abelian fields, no approximation. Derivative dr=4(a×b)·(da×b+a×db), so squared derivative in independent holonomies ≤C(|a|²|b|⁴+|b|²|a|⁴)≤C(h_A³+h_B³). Product and transport link pullback costs only bounded path-length/multiplicity constants since all quaternion multiplications isometries. For fixed translated stencil with bounded link incidence, G=κΣ_x q_x r_x obeys hκ|∇G|²≤Cκ^-2 Σ_x q_x²(V_p³+V_p'³). Also hκ|∇G|²≤C Σ_x q_x²(V_p+V_p') by bounded deficits. The positive profile associated to this latter sum has ℓ1≤2S2, ℓ∞≤C Q², so the same pressure form applies. Single-face cubic moments and separated-band ground-current proof in §5 give precisely C S2[κ^-2/B0+sqrtδ/κ] for high output of this genuine non-Abelian local neutral correction. This result has no Abelian commutator analogue; it is not enough for mass generation because the unpaid interior low-band block may be coherent. Fixed stencil only, no growing physical path or claim of prescribed full composed source.
