# Local kinetic control by vacuum-relative energy and a quadratic mixed Ward bound

Track A C/D1 · base `cfd512a6b85f77cdf1840fa61a7cde409d10671f`. This removes the extensive-energy price from the [electric endpoint commutator cone](2026-12-17-wilson-electric-endpoint-retarded-cone.md) in the actual Wilson **vacuum**, and uses it to bound the **signed mixed** conservation debit quadratically in spatial momentum at fixed positive frequency resolution. The complete low-frequency physical stress estimate remains open.

## 1. Actual vacuum-relative local form

Use the finite periodic cubic [Hamiltonian Wilson model](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395), H=−aΣΔ+V, V=κΣw_p, a=(2κ)⁻¹, κ≥1, no spin cutoff. Each elementary link is incident to at most four faces and does not repeat in one face. Let Ω=e^u>0 be the normalized smooth unique vacuum, G=H−E₀, and μ=Ω²dHaar. Gauge invariance follows by uniqueness. Work upstairs in the compact link product when differentiating, because individual generators can produce charged vectors; all final local energy/stress forms preserve the physical Gauss space.

For a unit one-link left-invariant derivative D, the genuine [symmetric path shift](2026-12-20-wilson-weak-angle-first-front.md) gives u(exp(rn)g)+u(exp(−rn)g)−2u(g) ≥ −2r²[1/(4a)+mκ/6], m≤4. Let r→0 to get D²u≥−K, K=1/(2a)+4κ/3, hence aK≤7/6. The same bound holds for the opposite frame: at g a right-converted orbit is the left orbit with the conjugated fixed axis; along that very orbit the conjugation stays fixed. This is a lower Hessian bound, not a pointwise upper gradient claim.

For any smooth complex f, integration of D(|f|² Du e^(2u)) and Cauchy–Schwarz give, with X=∥f Du∥_μ and Y=∥Df∥_μ,

    2X² ≤ K∥f∥²_μ + 2YX,    X² ≤ K∥f∥²_μ + Y².

Similarly ∥Du∥²_μ ≤ K/2. The exact ground-state identity ⟨Ωf,GΩf⟩=a Σ_e ∥∇_e f∥²_μ follows from the eigen-equation and integration by parts on the full product; smooth functions are a form core. Setting ψ=Ωf, P_D=−i√a D,

    ∥P_D ψ∥² ≤ 4⟨ψ,Gψ⟩ + 2aK∥ψ∥².

Sum over the three frame directions and over any set A of links to get Σ_(e∈A)⟨ψ,T_e ψ⟩ ≤ 4⟨ψ,Gψ⟩+6aK|A|∥ψ∥², keeping the derivative square budget only once. The single-link and one-component constants are independent of volume and κ on this ray. The subtraction is exactly E₀ from **G**, not a different reference vacuum or the bare extensive energy H. This controls upper local kinetic energy, not a positive energy floor or a gap.

## 2. Pay all electric endpoints with the actual vacuum

Since the round Casimir commutes with D, [H,D]=−(DV). On Ω,

    ∥P_D Ω∥² ≤ aK/2,
    ⟨P_D Ω,G P_D Ω⟩ = −a Eμ[(Du) DV] = (a/2) Eμ[D²V] ≤ 2aκ.

The last estimate uses |D²w_p|≤1 on each incident face, including nonflat and exceptional fields. The equality is in the original smooth core. For X=P_D(t), XΩ=e^(itG)P_D Ω preserves both budgets. With Y any normalized invariant derivative at any other endpoint, the relative local form therefore gives ∥Y XΩ∥≤C uniformly in t, κ, volume, and choice of the two links. No product of two uncontrolled local energies is substituted for this mixed norm. This also gives ∥T_eΩ∥≤C by setting t=0, including the squared derivative. Similarly ∥V_pΩ∥≤C√κ, since w_p²≤2w_p and the actual weak-vacuum trial-energy bound gives Eμ w_p≤C/κ by translation invariance.

For two electric endpoints use opposite frames and the cited bounded commutator K_(XY)=[X,Y]. In the four-term expansion of [X²,Y²], two terms cost ∥XΩ∥∥YΩ∥∥K_(XY)∥, and the other two cost ∥Y XΩ∥∥K_(XY)∥. Thus **all** retain the volume-uniform rate C |t| exp(−c d+c′|t|) for normalized electric components. For magnetic/electric use the bounded elementary [w_p(t),Q_f] estimate and the two-term squared-endpoint expansion, with constant C κ√a≤C√κ; the magnetic/magnetic cone costs Cκ² a |t|≤Cκ |t|. Summing the bounded number of terms per cell proves a joint vacuum signed-stress cone

    |⟨Ω,[A_x(t),B_y]Ω⟩| ≤ C κ(1+|t|) exp(−c d(x,y)+c′|t|),

for original local kinetic and magnetic cell terms and their fixed signed combinations. The product vacuum-vector bounds above also give the pointwise-in-t cap Cκ with no spatial factor. This is stronger than a finite-volume bound with E₀ extensive, but is still only a retarded bound; no decay inside the cone is asserted. The Gibbs claim with local state-relative estimates is not proved here.

## 3. Actual mixed comparison at positive resolution

Use the exact same-state [momentum definitions](2026-12-17-wilson-momentum-energy-subtraction.md): M_θ=2Σ V_p exp(iθ x_p)/√N, E_θ=(Σ V_p exp(iθ x_p)+Σ T_e exp(iθ x_e))/√N, and S=M−E. The local positions are link/plaquette centers. Translation and spatial inversion in the periodic vacuum make the centered mixed commutator row at displacement d even **after summing anchor types** (inversion carries each link/plaquette to the opposite center with the same energy). Fourier phases may therefore be written as cos(θ·d), with shortest periodic representatives. The mixed row summed at θ=0 is zero for every t: the second input is H and the vacuum expectation of [M(t),H] vanishes. Use this exact cancellation before testing a frequency window:

    |⟨Ω,[M_−θ(t),E_θ]Ω⟩|
      ≤ C |θ|² Σ_d |d|² |C_d(t)|
      ≤ C κ |θ|² (1+|t|)^5.

Here C_d contains the correctly normalized sum over bounded numbers of link/plaquette types per spatial anchor, not a spatial absolute-value approximation to the signed input. To pay the sum, use the Cκ cap inside a radius proportional to 1+|t| and the cone outside, choosing the radius slightly larger than the speed so that the outside polynomial is absorbed. The shell count is O(d²) in three dimensions; the d² weight gives the fifth power. All sums are finite on the torus with uniform radial counting; this proof does not assume positivity of cross terms.

For h_r(w)=(w/r)sinc(w/(4mr))^(2m), m≥5 and 0<r≤1, the prior compact-time odd kernel has bounded L¹ norm under rescaling and support |t|≤1/(2r). Spectral pairing on the vacuum gives the mixed real tested entry from the odd commutator; inversion and complex conjugation identify the ±θ entries (or sum the real quadratures). Hence

    |Re D_h(M_θ,E_θ)| ≤ C_m κ |θ|² r⁻⁵.

Also D_h(E_θ) ≤ C_m |θ|²/r by the established double-Ward first moment on the same vacuum, and D_h(M_θ) ≤ C_m/r by the original bounded local multiplication gradient cost, valid with the Fourier coefficients of modulus one. Consequently the original signed versus magnetic **squared** response obeys

    |D_h(S_θ)−D_h(M_θ)|
     ≤ C_m [ |θ|²/r + min{|θ|/r, κ |θ|² r⁻⁵} ].

The mixed term is explicit and the ordinary norm comparison is retained when it is better. The new statement has an extra momentum power at fixed positive r, without an extensive prefactor or a taken absolute mixing sign. At θ=0 conservation is exact and this comparison pays none of the absolute common stress signal. At shrinking r the estimate need not be relatively small (the improved branch requires sufficiently small |θ|/r⁴ relative to κ). In particular it does not imply the stronger Maxwell subcone behavior, resolve the light-cone edge, or establish fixed physical normalization. A massless comparator can obey a finite-window parity cancellation while its inverse fifth diverges. The original normalized absolute low-energy measure, interacting stress overlap, hidden states, common threshold and continuum construction remain open.

[Internal fixture](verify-wilson-vacuum-local-energy-and-quadratic-ward-2026-12-20.mjs): 595,887 checks in an exact analytic periodic ground-state family plus signed zero-sum/inversion kernel arrays. The actual Wilson relative form and spectral bound are analytic, not inferred from that fixture. Next move from the absolute Ward debit to a source-sensitive **relative** low-frequency bound on the unchanged stress, not a higher spatial Taylor power.
