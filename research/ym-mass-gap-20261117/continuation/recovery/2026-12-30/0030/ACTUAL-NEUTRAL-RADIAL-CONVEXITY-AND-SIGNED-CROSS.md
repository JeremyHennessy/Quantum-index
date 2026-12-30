# Actual SU2 neutral radial convexity, local third moment and complete electric–magnetic cross f-sum
00:30 cycle base 1893aa39ce841ffdf92993971a2edecff1dd4058. H=T+V, D=H−E0, R_e=n+1, true φ, low physical spectral Pδ. Fixed exterior of spatial link e, all incident potential V_e=κ(m−A(U)), A=C·U (sum of m=4 staples C), c=|C|∈[0,m]. V_out commutes R_e and J_e=[R_e,V] (J_e skew local). Work only in exterior-conditioned Haar harmonic geometry for operator identities, not actual density independence.

## 1. Exact PSD radial double commutator and local null sector
Q_e=[V,[R_e,V]]=κ²[A,[R_e,A]]. R shifts degree n±1; double comm diagonal in n (two-step ±2 contributions cancel arithmetic linear R, difference coefficient 2R_k−R_i−R_j). With polar axis C/c (if c=0 zero), branch round S³ harmonics degree n into ordinary S² angular l=0,...,n. Normalized basis sin^lθ C_(n−l)^(l+1)(cosθ)Y_lm. Gegenbauer coordinate multiplication normalized raising coefficient squared
 a_(n,l)^2=(c²/4)[(n−l+1)(n+l+2)/((n+1)(n+2))]=(c²/4)[1−l(l+1)/((n+1)(n+2))].
Lower a_(n−1,l) with absent branch zero. Therefore Q eigen 2κ²(a_up²−a_down²):
 q_(0,0)=κ² c²/2,
 q_(n,l)=κ² c² l(l+1)/[n(n+1)(n+2)] for n≥1.
In particular PSD at arbitrary field, c factor exterior only, exact radical grade convexity. All n≥1,l=0 local radial harmonics are EXACT null sector. Does not bound original low scalar or identify angular l with physical energy. Positive Q gives d²/dt²〈e^{itV}ψ,R_e e^{itV}ψ〉=〈Q_e〉_{e^{itV}ψ}≥0 via differentiating smooth core, global convex magnetic coordinate phase form. Gauge invariant because cut axis transforms with staple, no gauge choices used to change state.

## 2. Actual low-band and thermal radial coefficient bound
Prior actual inverse-grade current estimate and this cycle Hardy show ||J_e Pδ||≤C√κ for δ≤1. [T,J_e]=[R_e,[T,V]]. Since R commutes all invariant link derivatives, [R,F_f] and [R,Δ_f V] bounded Cκ by fundamental shift for finitely many f touching e plaquettes. Actual ||L_f Pδ||≤C√κ (raw local kinetic). Thus ||[T,J_e]Pδ||≤C√κ. [H,J_e]=[T,J_e]+Q_e; within Pδ, comm norm≤2δ ||Pδ J_e Pδ||. Hence
 0≤Pδ Q_e Pδ≤C√κ Pδ.
Therefore Eψ c²1_(n=0)≤Cκ^-3/2 and Eψ c² l(l+1)/R³ 1_(n≥1)≤Cκ^-3/2. Actual c≥m/2 outside exponentially small events (staple spread from actual incident curvature thermal tails), so prob ψ(n=0)≤Cκ^-3/2. On R≤M√κ and l≥L0, Q lower yields prob≤CM³/L0²; other grades R>M√κ probability≤C/M² by actual kinetic. Optimize M=L0^(2/5): P(l≥L0)≤C L0^-4/5+Ce^-cκ. This neutral angular occupation estimate uses actual interacting D commutator, not assumed independent angles. No useful physical gap and radial l=0 remains.

At actual Gibbs any β, stationarity Trρ[H,J]=0 (absolute finite heat trace and energy moments, finite regulator), so Trρ Q=−Trρ[T,J]≤C(1+sqrt(κ Trρ Σ_local T_f)). Translation/cubic symmetry gives local kinetic density controlled by Eρ H/N. At β physical native period~1/a, companion actual entropy bound gives Eρ H=O(N), hence Trρ Q≤C√κ. All common energies retained, not conditioned on low band.

## 3. Matching vacuum lower and rare-grade amplification
φ>0. Each exterior e fiber a=||φ_z||²₂, b=||φ_z||²_H1 (round). Sobolev interpolation ||f||₂≤||f||₁^(2/5)||f||₆^(3/5), H1→L6 gives constant grade weight (∫φ_z)^2≥c a^(5/2)/b^(3/2). Integrate good c≥m/2 exteriors of μ-mass≥1−e^-cκ; Jensen with ∫b≤Cκ, gives Eμ c²1_n0≥cκ^-3/2. Hence c√κ≤〈Q_e〉≤C√κ, and vacuum prob n=0=Θ(κ^-3/2). Although rare, n=0 contribution κ² c²/2 P_n0 has expectation Θ(√κ), nonvanishing fraction of Q. Thus chopping rare electric labels without source weights can erase O(1) fraction of this actual cross; not a statement about original J direct.

## 4. Exact complete source signed mixed f-sum (vacuum, coherent-band trace and Gibbs)
For actual eigenstate i, Vψ_i=(E_i−T)ψ_i, with R commuting T. 
 〈Q_e〉_i=2〈Vψ_i,R Vψ_i〉−2Re〈V²ψ_i,Rψ_i〉=2Re〈Vψ_i,J_eψ_i〉
          =−2Σ_j(λ_j−λ_i)Re(V_ij R_ji).
For coherent low band trace internal ordered pairs cancel exactly ⇒ signed upward cross beyond band ≤0, with no rank-normal lower assumed. For Gibbs pair symmetrization:
 Σ_{λ_j>λ_i}(p_i−p_j)(λ_j−λ_i) Re(V_ij R_ji)=−½ Trρ Q_e≤0.
Full actual common energies and original dissipative factor retained. No pointwise cross sign. For homogeneous vacuum normalized v=(V−EV)φ/√N, r=(Σ_e(R_e−ER_e))φ/√(κN),
 m1(v,r)=−(2N√κ)^−1 Σ_e〈Q_e〉∈[−C,−c].
This is genuine nonzero volume-independent signed overlap of the complete magnetic (hence full signed) source and neutral electric grade, mathematically tied to actual rare-weighted radial convexity. Both vacuum m1(r)≤C (prior exact grade f-sum) and m2(v)≤C (prior source moment) imply high cross tail ∫_{λ>Λ} λ|dμ_vr|≤CΛ^-1/2. Thus some nonzero cross in native bounded region, not a lower frequency threshold or inverse-five upper; low energies may carry it. Physical signed source full relation exactly uses J_cφ=2v√N.

## 5. Local coherent intermediate third moment
For n≥1,l≥1 adjacent nonzero q ratio q_(n+1,l)/q_(n,l)=n/(n+3)∈[1/4,1]. J_e shifts n±1 at fixed l with coeff Oκ; by comparability and 2ab bound, bulk |〈ψ,[J_e,Q_e]ψ〉|≤Cκ〈ψ,Qψ〉≤Cκ^1.5. Noncomparable boundary n=0,l=0 to n=1,l=0: exterior degree-1 zonal coefficient β1=2∫ a ψ, a=A/c, β0=∫ψ. On c≥m/2, β1−2β0=−2∫(1−a)ψ bounded in exterior L² by Cκ^-1 using actual V_e² moment and 1−a≤V_e/(κ c); bad exterior exponentially small. Both β norms≤Cκ^-3/4; boundary coeff≤Cκ³ gives Cκ^1.5. Adjacent l=0,n≥1 both zero. 
Also |〈ψ,[J,[T,J]]ψ〉|≤2||Jψ|| ||[T,J]ψ||≤Cκ. Exact skew form 〈Jψ,DJψ〉=−½〈ψ,[J,[H,J]]ψ〉+Re〈Jψ,J Dψ〉, last≤Cκδ. Hence ||D^1/2 J Pδ||²≤Cκ^1.5; D Rψ=R Dψ−Jψ and prior coherent R energy form yield ||D^1.5 R Pδ||²≤Cκ^1.5. So actual high intermediate contribution Pδ R D 1_{D>Λ}R Pδ≤min(Cκ/Λ,Cκ^1.5/Λ²). Summed e, source-normalized physical error improved extreme Λ≫κ^0.75 a^-2 fixed side (not bound moderate native/physical intermediate). No extension of this m3 to arbitrary common Gibbs state assumed; all-energy Hardy m2 used in companion.
Independent Track A derived exact Gegenbauer branch, compared q and checked 5,253 coefficient assertions, Nash lower and signed cross, local m3; root checked geometry, Gaussian-free Hardy proof dependency, signs, thermal weighting and phase convexity. This genuine electric–magnetic relation supplies bridge beyond mere positive return, but no original scalar inverse fifth or mass gap.

## 6. Matching cold original Gibbs lower without vacuum-first cooling
Actual positive gauge-projected heat kernel K=e^−βH/2 P_G (FK positivity and Haar gauge projection), physical ρ_β=KK*/Z. Its integral column decomposition consists of nonnegative f_W(U). Apply previous conditional one-link Nash to each column and exterior. Integrals over W and z with weight a/Z give total mass1; total H1 b/Z=1+Trρ ||L_e||²≤Cκ L_β' where L_β'=1+(N+log(eκ))/(N(β−1)) from entropy and uniform local thermal energy density. Good exterior c≥m/2 has mass≥1−C L_β'/κ by Markov V_e≥κ(m−c) and symmetry. Jensen restricted to good mass gives Trρ c² P_n0≥c(κL_β')^-3/2 for good mass≥1/2. Hence at actual physical β≫logκ, c√κ≤Trρ Q_e≤C√κ, no low-state restriction, no gap/cooling assumption. Full thermal v–r dissipative first cross normalized as above is strictly bounded negative away zero with all common energies retained. This is not sign on each near-tie nor inverse-five.

Maxwell negative control for CROSS sign: single transverse harmonic oscillator frequency ω>0 with kinetic T=p²/2, V=ω²q²/2, neutral normal-mode R=|p| (not literal local SU2 R). Vacuum p Gaussian variance ω/2, V_c=(ω/4−p²/2)φ, D V_c=2ωV_c. Then m1(V,R)=−ω Cov(p²,|p|)=−ω^(5/2)/(2√π)<0 exactly by Gaussian radial moments. Such negative cross sums coexist with critical Maxwell stress decay. This does not replace actual local SU2 radial Q proof; it falsifies using sign alone to infer mass generation.
