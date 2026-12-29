# Actual dense all-cut sector compression preserves physically normalized positive-time and resolved-source response

20:30 UTC cycle, base 94ee15e562b54fbceb3b8f3f770ed286cfa2b42b. Track A D1. Uses companion all-cut concentration and actual compact Wilson Hκ. This is a reduction of complete homogeneous vacuum response at fixed physical positive time and smooth resolved spectral windows to one explicit dense-sector Hamiltonian, NOT existence, boundedness of its correlations, inverse-fifth moment or mass gap.

## 1. Exact local count displacement and coherent source norm

Let B=sum of commuting-across-sites positive B_x∈[0,1] (each averaged over 62 local proper-cut cap projectors). It commutes with original kinetic T and gauge/cubic/translation symmetries. Define Q=1_[0,ρN+4](B), ρ=sqrt(pκ), fixed native band P=P_b. All-cut concentration gives ε=||1_[ρN,∞)(B)P|| superpolynomial in mesh a on fixed physical volume, κ~log(1/a). Thus ||(I−Q)P||≤ε.

Plaquette multiplier a_p or h_p commutes every B_x outside the four vertices of p, since partial actions at other sites leave its variables untouched. Sum B_rest commutes with local sum B_touch, spectrum of B_touch in [0,4]. The multiplier preserves each spectral sector of B_rest. Consequently 1_(ρN+4,∞)(B) a_p 1_[0,ρN)(B)=0. Exact spectral displacement ≤4 needs no assumption that each averaged-cut spectrum integer or individual cuts commute. Any original homogeneous or signed-profile magnetic F satisfies (I−Q)F=(I−Q)F1_[ρN,∞)(B). Thus ||(I−Q)F P||≤||F|| ε and ||P(F−QFQ)P||≤2||F||ε. Homogeneous root F=(V−EV)/sqrt N has ||F||≤Cκ sqrt N and actual complete centered signed vacuum vector =2Fφ by exact Hφ identity. Squared physical source scale a^-5 times raw norm² O(κ²N) does not impede superpolynomial error. No arbitrary inverse-frequency weighting.

## 2. Positive dense-sector Hamiltonian, padded low-band polar block

At fixed compact regulator, Q strongly commutes T and preserves Gauss. Define H_Q=QTQ+QVQ on ran Q with inherited quadratic form, original E0, D_Q=H_Q−E0≥0. It has compact resolvent on ran Q since T does and V bounded. P finite-dimensional, Q maps operator domains because Q reduces T. QD(1−Q)=QV(1−Q) bounded. Exact intertwining
 D_Q QP−QP D_P=−Q V(1−Q)P, D_P=PDP,
residual norm≤||V||ε. Direct Duhamel on low inputs error t||V||ε, but not sufficient for full two-marker response acting on Fφ which can have high output.

Padded-band polar extension: A=PQP on ran P, A≥(1−ε²)I. For ε<1/2 define isometry J=QP A^-1/2 into Qℋ; range R=Q ran P. ||J−P||≤Cε (view P inclusion), ||A^-1/2−I||≤Cε². Compute
 D_QJ−JD_P=[D_Q QP−QP D_P] A^-1/2+QP[D_P,A^-1/2].
Since ||D_P||≤b, norm≤r=C(||V||ε+bε²). R finite-dimensional inside domain. For u∈Qℋ orthogonal R, <u,Qp>=<u,p>=0 for p∈ran P, hence u orthogonal to actual P and D_Q form there≥b. Restricted D_Q block on R-perpendicular in Qℋ selfadjoint semibounded by b; offdiagonal block between R and R-perpendicular bounded norm≤r from residual. Define positive block diagonal D_Q^0=J D_P J* plus D_Q restricted on R-perpendicular as form. Difference D_Q−D_Q^0 bounded norm≤C r (low block mismatch also residual). No invented gap below b for P or J blocks, no internal eigenvalue separation.

## 3. GLOBAL positive-time and smooth spectral comparison

Duhamel for positive contractive semigroups and block decomposition:
 || Q exp(−t D_Q) Q − exp(−t D)|| ≤C[t r+ε+e^(−tb)], t≥0,
compressed operator extended by zero on Q-perpendicular. Indeed compare D_Q and D_Q^0 by bounded perturbation, then J exp(−tD_P)J* against embedded P exp(−tD)P at O(ε); both remaining high blocks norm≤exp(−tb). This removes high-output obstruction of low-input Duhamel alone. At native t=τ/a with fixed physical τ>0 and b=1, r=O(κN ε), so error smaller than every power a at κ~log(1/a), N~a^-3. No actual physical gap assumed.

For fixed smooth compactly supported physical spectral test f∈C_c^∞(R), once b/a exceeds its support, both high blocks vanish EXACTLY under f(D/a). Fourier/unitary Duhamel for bounded perturbation yields
 || Q f(D_Q/a) Q − f(D/a)|| ≤ C_f (ε+r/a),
C_f finite depending on integral |t fhat(t)| and sup norm. Includes FIXED smooth cutoff of inverse-fifth weight supported away from zero, not discontinuous sharp interval boundaries without boundary control, all resolutions simultaneously or uncut inverse moment.

## 4. Complete actual homogeneous vacuum readout

Use original vacuum φ and actual signed nonstatic vector f0=2Fφ (physical multiplier separately). Compressed vector f_Q=2 Q F Qφ, ||f_Q−Q f0||≤2||F||ε; both norms bounded by Cκ√N. Thus for fixed τ>0,
 a^-5 |<f0,e^(−τ D/a) f0>−<f_Q,e^(−τ D_Q/a) f_Q>|
 ≤ C a^-5 κ² N [ε+(τ/a)r+e^(−τ b/a)]→0.
Same for fixed smooth spectral test replacing semigroup, bound C_f a^-5κ²N(ε+r/a)→0. This is full original positive-time homogeneous two-marker response (not just initially low source output), at stated physical clock D/a and calibration, no assumption original response already bounded. E_rest holds for original if and only if it holds for compressed dense readout using projected original vacuum/source with same normalization. Continuum inverse fifth still requires boundedness, limit identification, no stationary atom and long-time summability within dense sector. No decay proved.

Minmax each original eigenvalue λ≤b has corresponding restricted eigenvalue between λ and (λ+C||V||ε)/(1−ε²) using Q injective on spectral prefix and Rayleigh form; E_Q−E0≤C||V||ε. Can change compressed energy subtraction to E_Q without affecting fixed physical delay. DO NOT replace projected original vacuum by separately chosen compressed vacuum without demonstrated gap/overlap; near-zero states can mix. Q retains all dense neutral configurations and their surviving coherent response. Maxwell/hidden sectors may also admit such a reduction. No contact-time or inverse-frequency uniform control, all-group construction or mass gap.

## 5. Regulated low-band inverse moment and energy-form preservation

For unit ψ∈P_b, R0=I−Q, orthogonal kinetic split gives <R0ψ,D R0ψ>=Re<R0ψ,R0Dψ>−Re<R0ψ,R0 V Qψ>≤bε²+||V||ε. Thus discarded component small also in native energy-form norm; no assertion about sharp arbitrary indicator multiplication.

Direct low-input Duhamel (before padded-band block step) gives ||e^(-tD_Q) QP_b−e^(-tD)P_b||≤(1+t||V||)ε with compressed evolution embedded. Same bound for real-time e^(-itD) using unitary Duhamel. Integrate positive-time estimate by exact Laplace formula (D+s)^-5=(1/4!)∫_0^∞t^4 e^(-st)e^(-tD)dt, s>0:
 ||[(D_Q+s)^-5 Q−(D+s)^-5]P_b||≤ε[s^-5+5||V||s^-6].
For actual filtered source u=(P_b−Π0)Fφ, compare original inverse moment to that of Qu in compressed space (difference include output embedding/inner product, same bound). After any fixed polynomial physical multiplier and s=a^A for fixed A>0, errors vanish superpolynomially under fixed-side/logκ conditions. Here u uses original physical spectral filter and projected original vacuum. This is regulated low-band transfer only; cannot take s→0 uniformly or claim exclusion of stationary atom. The smooth full-source test result above avoids original low filter for fixed resolved windows.
