# Original-source linear bandpass supersolution and rare-tail martingale/entropy identity
2026-12-30 14:00 UTC. Root derivation, worker/referee independent review. Avoids fixed finite-s vacuum response and inverse-first denominator, but identifies actual missing weighted integrated-source moment. Valid for original compact Wilson under stated positive-delay assumptions, not just Gaussian.

Use physical generator L=D/a, G_phys=G/√a and physical heat f_t=P_(t/a) F_phys (complete original signed vacuum ratio), t>0. For physical finite S define v_{t,S}=∫_0^S f_(t+r) dr, B_t=f_t−f_(t+S)=L v_{t,S}. At each finite regulator v smooth bounded. Barta of exp(∓ε v) yields EXACT both signs:
 **L±ε M_{B_t} ≥−(ε²/2) M_{|G_phys v|²}**.
This direct original-source probe avoids all finite-s tilted vacua/denominators, no offlaw perturbation comparison. Physical mean penalty E|G_phys v|²=2∫ e^-2tE (1−e^-SE)²/E ν_phys≤C S ||f_t||². Hence no inverse-first needed for finite S at positive delay. If actual weighted gradient penalty ≤C(I+L) as form then absorb with small ε and obtain desired bandpass signed form, not yet established. Infinite S analog requires delayed inverse-first even for mean; cannot assert it.

## Rare-tail criterion with a moving bandpass and exact physical overlap
Assume bounded L² of B_t and earlier positive-delay original heat sources at fixed physical t,S, but NOT uniform L4. Let g=(σ B_t−K)_+, σ=±, r=||g||₂,m=Eg, h_s=P_(s/a)g. For any fixed 0<s0<s1<t, semigroup selfadjoint gives
 〈h_s,B_(t−s)〉=〈g,B_t〉 EXACT constant, no time derivative estimate or fixed t0 signed form used.
Quadratic form integration by parts gives
 |〈h_s,L v_(t−s,S)〉|≤sqrt(2 E_phys(√h_s)) sqrt(E h_s |G_phys v_(t−s,S)|²).
True diffusion entropy dissipation integrates E_phys(√h_s) ≤Ent(g)/4, Ent(g)=E g log(g/m)≤m log(r²/m²). Crucially forward density and backward observable satisfy exact moving carré-du-champ identity
 d_s Eμ[h_s v_(t−s,S)²] = Eμ[h_s |G_phys v_(t−s,S)|²].
Indeed ∂h=-Lh, ∂v=+Lv, chain rule L(v²)=2vLv−|G_phys v|². Integrate s0..s1 and use Cauchy in time:
 **(s1−s0)² |〈g,B_t〉|² ≤ C m log(r/m) Eμ[h_s1 v_(t−s1,S)²].**
No arbitrary density denominator, fixed-s coupling probe, inverse-first, gap, or squared UI assumption; uses actual finite-regulator diffusion. This is an actionable weighted integrated-source square test. If nonUI of B_t, r²≥c,m→0, RHS forces terminal weighted v² moment ≥c/[m log(C/m)], not merely failure of pointwise pressure. Any bound o(1/[m log(C/m)]) for these actual rare density endpoints pays bandpass UI.

If uniform L4 of v_(t−s1,S) provided, terminal ≤r ||v||4² by heat L² contraction. Since σ〈g,B_t〉=r²+K m, put x=m/r≤1 (zero g trivial): (r+Kx)²≤C x log(1/x). Then r≤C sqrt(x log(1/x))−Kx. If x≤K^-2, first term ≤C√log K/K; if x≥K^-2, log≤2 log K and optimizing quadratic in √x gives r≤C log K/K. Both signs:
 **E[B_t² 1_|B_t|>2K]≤C log² K/K²**, uniform Lp every p<4. Uniform L4 of finite integrated v not established; it is a narrower, time-integrated original-source estimate with explicit gradient-energy test. A special rare density suffices, not arbitrary polynomial state. For full f_t, if lim_(S→∞) sup_a||f_(t+S)||₂=0 (no uniform ultra-soft spectral residual at positive time) then approximate f_t by B_t in L² and conclude squared UI by taking S large; that boundary/atom condition remains separate. No mass gap or inverse fifth inferred. Worker checked all signs/factors and quantitative inequality. Actual fixed-s counter in this cycle motivates this direct-original-source route.
